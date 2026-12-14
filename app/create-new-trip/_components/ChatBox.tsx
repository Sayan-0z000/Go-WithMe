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

interface ChatBoxProps {
    setCoords: React.Dispatch<React.SetStateAction<{ lat: number; lng: number }>>;
}

type FinalUiProps = {
    disableButton: boolean;
    tripId: string;
}

type Message = {
    role: string,
    content: string,
    ui?: string,
}

export type TripInfo = {
    budget: string,
    destination: string,
    duration: string,
    group_size: string,
    origin: string,
    hotels: Hotel[],
    itinerary: DayPlan[];
}

export type Hotel = {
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

function ChatBox({ setCoords }: ChatBoxProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const [isFinal, setIsFinal] = useState(false);
    
    const [finalUiProps, setFinalUiProps] = useState<FinalUiProps>({ disableButton: true, tripId: 'placeholder-id' });
    const [tripDetail, setTripDetail] = useState<TripInfo>()
    
    const SaveTripDetail = useMutation(api.tripDetail.CreateTripDetail)
    const { userDetail } = useUserDetail();
    //@ts-ignore
    const { setTripDetailInfo } = useTripDetail();

    /**
     * 🎯 FIX: Added forceFinal parameter.
     * This ensures that when the user clicks the "Final" button, 
     * the credit deduction (tokenCost) is calculated correctly in route.ts.
     */
    const[isLocked, setIsLocked] = useState(false);

    const onSend = async (msgContent?: string, forceFinal: boolean = false) => {
        const messageToSend = msgContent || userInput.trim();
        if (!messageToSend) return;

        // Use the override or the state
        const finalStatus = forceFinal || isFinal;

        setLoading(true);
        setUserInput(''); 
        
        const newMsg: Message = { role: 'user', content: messageToSend }
        const messagesForApi = [...messages, newMsg];
        setMessages((prev: Message[]) => [...prev, newMsg]);

        try {
            const result = await axios.post('/api/arcjet/aimodel', { 
                messages: messagesForApi,
                isFinal: finalStatus // 🎯 This triggers the credit limit check in route.ts
            });

            if (result?.data?.ui === 'final') {
                const isGenerated = result.data.isGenerated ?? false;
                const tripId = result.data.tripId ?? finalUiProps.tripId; 
                setFinalUiProps({ disableButton: !isGenerated, tripId: tripId });
            }

            if (!finalStatus) {
                setMessages((prev: Message[]) => [...prev, {
                    role: 'assistant',
                    content: result?.data?.resp,
                    ui: result?.data.ui
                }]);
            }

            if (finalStatus && result.data?.trip_plan) {
                setIsFinal(false);
                const plan = result.data.trip_plan;
                setTripDetail(plan);
                setTripDetailInfo(plan);

                const firstHotelCoords = plan?.hotels?.[0]?.geo_coordinates;
                if (firstHotelCoords) {
                    setCoords({ lat: firstHotelCoords.lattitude, lng: firstHotelCoords.longitude });
                }

                const tripId = uuidv4();
                await SaveTripDetail({
                    tripDetail: plan,
                    tripId: tripId,
                    uid: userDetail?._id
                });
            }
        } catch (error: any) { 
            /** 🎯 FIX: Explicitly typing error as 'any' to remove the IDE red line */
            if (error.response?.status === 429) {
                setIsLocked(true);
                setMessages((prev) => prev.slice(0, -1));
            }
            alert(error.response.data.error || "You have already used your free trip for today!");
            return;
        } finally {
            setLoading(false);
        }
    }

    const RenderGenerativeUi = (ui: string) => {
        if (ui == 'budget') return <BudgetUi onSelectedOption={(v: string) => { onSend(v) }} />
        if (ui == 'groupSize') return <GroupSizeUi onSelectedOption={(v: string) => { onSend(v) }} />
        if (ui == 'tripDuration') return <SelectDaysUi onSelectedOption={(v: string) => { onSend(v) }} />
        /** 🎯 FIX: We pass 'true' to force the final credit check immediately when clicking the final button */
        if (ui == 'final') return (
            <FinalUi 
                {...finalUiProps} 
                disable={!tripDetail} 
                onFinalClick={() => onSend('Ok, Great', true)} />
        )
        return null
    }

    useEffect(() => {
        const lastMsg = messages[messages.length - 1];
        if (lastMsg?.ui == 'final') {
            setIsFinal(true);
            setUserInput('Ok, Great')
        }
    }, [messages])

  return (
    <div className='h-[85vh] flex flex-col bg-secondary border shadow rounded-2xl p-5'>
        {messages?.length == 0 && (
            <EmptyBoxState onSelectOption={(v: string) => { onSend(v) }} />
        )}

        <section className='flex-1 overflow-y-auto p-4'>
            {messages.map((msg: Message, index) => (
                msg.role == 'user' ?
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
                            {RenderGenerativeUi(msg.ui ?? '')}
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
                    disabled={isLocked}
                    placeholder={isLocked ? 'Limit reached. Upgrade for more trips.' : 'Start typing here to create a trip...' }
                    className='w-full h-28 bg-blue-100 border-none focus-visible:ring-2 resize-none'
                    onChange={(event) => setUserInput(event.target.value)}
                    value={userInput}
                    onKeyDown={(e) => {
                        if(e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            onSend();
                        }
                    }}
                />
                <Button size={'icon'} className='absolute bottom-6 right-6' onClick={() => onSend(userInput, isFinal)}> 
                    <Send className='h-4 w-4' />
                </Button>
            </div>
        </section>
    </div>
  )
}

export default ChatBox