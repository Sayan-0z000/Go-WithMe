"use client"
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import axios from 'axios'
import { Loader, Send } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import EmptyBoxState from './EmptyBoxState'
import GroupSizeUi from './GroupSizeUi'
import BudgetUi from './BudgetUi'
import SelectDaysUi from './SelectDaysUi'
import FinalUi from './FinalUi'
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { useTripDetail, useUserDetail } from '@/app/provider'
import { v4 as uuidv4 } from 'uuid';

// Types for the coordinates passed to the globe
interface ChatBoxProps {
    setCoords: React.Dispatch<React.SetStateAction<{ lat: number; lng: number }>>;
}

type FinalUiProps = {
    disableButton: boolean;
    tripId: string;
}

type Message={
    role:string,
    content:string,
    ui?: string,
}

export type TripInfo={
    budget:string,
    destination:string,
    duration:string,
    group_size:string,
    origin:string,
    hotels:Hotel[],
    itinerary:DayPlan[];
}

export type Hotel={
    hotel_name: string;
    hotel_address: string;
    price_per_night: string;
    hotel_image_url: string;
    geo_coordinates: {
        lattitude: number;
        longitude: number;
    };
    rating: number;
    description: string;
};

export type Activity = {
    place_name: string;
    place_details: string;
    place_image_url: string;
    geo_coordinates: {
        lattitude: number;
        longitude: number;
    };
    place_address: string;
    ticket_pricing: string;
    time_travel_each_location: string;
    best_time_to_visit: string;
};

export type DayPlan = {
    day: number;
    day_plan: string;
    best_time_to_visit_day: string;
    activities: Activity[];
};

// 🎯 FIX: Added setCoords to the function parameters
function ChatBox({ setCoords }: ChatBoxProps) {

    const [messages,setMessages]=useState<Message[]>([]);
    const [userInput,setUserInput]=useState<string>("");
    const [loading,setLoading]=useState(false);
    const[isFinal,setIsFinal]=useState(false);
    
    const [finalUiProps, setFinalUiProps] = useState<FinalUiProps>({ disableButton: true, tripId: 'placeholder-id' });
    const[tripDetail,setTripDetail]=useState<TripInfo>()
    
    const SaveTripDetail=useMutation(api.tripDetail.CreateTripDetail)
    const{userDetail}=useUserDetail();
    //@ts-ignore
    const{setTripDetailInfo}=useTripDetail();

    const onSend=async(msgContent?: string)=> {
        const messageToSend = msgContent || userInput.trim();

        if(!messageToSend) return;

        setLoading(true);
        setUserInput(''); 
        
        const newMsg:Message={
            role:'user',
            content:messageToSend
        }
        
        const messagesForApi = [...messages, newMsg];
        setMessages((prev:Message[])=>[...prev,newMsg]);

        try {
            const result=await axios.post('/api/arcjet/aimodel',{ 
                messages: messagesForApi,
                isFinal: isFinal
            });

            if(result?.data?.ui === 'final') {
                const isGenerated = result.data.isGenerated ?? false;
                const tripId = result.data.tripId ?? finalUiProps.tripId; 
                
                setFinalUiProps({ 
                    disableButton: !isGenerated, 
                    tripId: tripId 
                });
            }

            !isFinal && setMessages((prev:Message[])=>[...prev, {
                role:'assistant',
                content:result?.data?.resp,
                ui:result?.data.ui
            }]);

            if(isFinal && result.data?.trip_plan) {
                const plan = result.data.trip_plan;
                setTripDetail(plan);
                setTripDetailInfo(plan);

                // 🎯 NEW: Extract coordinates for the 3D Globe
                // We check if the first hotel has coordinates to center the map there
                const firstHotelCoords = plan?.hotels?.[0]?.geo_coordinates;
                if (firstHotelCoords) {
                    setCoords({
                        lat: firstHotelCoords.lattitude,
                        lng: firstHotelCoords.longitude
                    });
                }

                const tripId=uuidv4();
                await SaveTripDetail({
                    tripDetail:plan,
                    tripId:tripId,
                    uid:userDetail?._id
                });
            }
        } catch (error) {
            console.error("Error in onSend:", error);
        } finally {
            setLoading(false);
        }
    }

    const RenderGenerativeUi=(ui:string)=>{
        if(ui=='budget') return <BudgetUi onSelectedOption={(v:string)=>{onSend(v)}} />
        if(ui=='groupSize') return <GroupSizeUi onSelectedOption={(v:string)=>{onSend(v)}} />
        if(ui=='tripDuration') return <SelectDaysUi onSelectedOption={(v:string)=>{onSend(v)}} />
        if(ui=='final') return <FinalUi {...finalUiProps} disable={!tripDetail} />
        return null
    }

    useEffect(()=>{
        const lastMsg=messages[messages.length-1];
        if(lastMsg?.ui=='final') {
            setIsFinal(true);
            setUserInput('Ok, Great')
        }
    },[messages])

  return (
    <div className='h-[85vh] flex flex-col bg-secondary border shadow rounded-2xl p-5'>
        {messages?.length==0 && (
            <EmptyBoxState onSelectOption={(v:string)=>{onSend(v)}}/>
        )}

        <section className='flex-1 overflow-y-auto p-4'>
            {messages.map((msg:Message, index)=>(
                msg.role=='user'?
                    <div className='flex justify-end mt-2' key={index}>
                        <div className='max-w bg-primary text-white px-4 py-2 rounded-lg'>
                            {msg.content}
                        </div>
                    </div> :
                    <div className='flex justify-start mt-2' key={index}>
                        <div className='max-w bg-gray-300 text-black px-4 py-2 rounded-lg'>
                            {msg.ui !== 'final' && msg.content} 
                            {msg.ui === 'final' && 
                                <p className="text-gray-900">
                                    Thanks for the details! I'll prepare a well-rounded itinerary for your trip.
                                </p>
                            }
                            {RenderGenerativeUi(msg.ui??'')}
                        </div>
                    </div>
            ))}

            {loading && (
                <div className='flex justify-start mt-2'>
                    <div className='max-w bg-gray-300 text-black px-4 py-2 rounded-lg'>
                        <Loader className='animate-spin' />
                    </div>
                </div>
            )}
        </section>

        <section>
            <div className='border rounded-2xl p-4 relative'>
                <Textarea 
                    placeholder='Start typing here to create a trip...' 
                    className='w-full h-28 bg-blue-100 border-none focus-visible:ring-2 resize-none'
                    onChange={(event)=>setUserInput(event.target.value)}
                    value = {userInput}
                />
                <Button size={'icon'} className='absolute bottom-6 right-6' onClick={()=>onSend()}> 
                    <Send className='h-4 w-4' />
                </Button>
            </div>
        </section>
    </div>
  )
}

export default ChatBox