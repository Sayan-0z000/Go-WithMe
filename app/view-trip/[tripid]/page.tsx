"use client"
import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import { useConvex } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { useTripDetail, useUserDetail } from '@/app/provider'
import Itinerary from '@/app/create-new-trip/_components/Itinerary'

// Dynamic import for Leaflet Map to avoid SSR errors
const GlobalMap = dynamic(() => import('@/app/create-new-trip/_components/GlobalMap'), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-slate-100 animate-pulse rounded-3xl" />
});

function ViewTrip() {
    const { tripid } = useParams();
    const { userDetail } = useUserDetail();
    const convex = useConvex();
    
    // State for the specific trip record and map center
    const [tripData, setTripData] = useState<any>(null);
    const [coords, setCoords] = useState({ lat: 22.5726, lng: 88.3639 });
    
    //@ts-ignore
    const { setTripDetailInfo } = useTripDetail();

    useEffect(() => {
        if (userDetail && tripid) {
            GetTrip();
        }
    }, [userDetail, tripid])

    const GetTrip = async () => {
        const result = await convex.query(api.tripDetail.GetTripById, {
            uid: userDetail?._id,
            tripid: tripid + ''
        });
        
        if (result) {
            setTripData(result);
            setTripDetailInfo(result?.tripDetail);

            // Set initial map center to the first hotel
            const hotel = result?.tripDetail?.hotels?.[0];
            const lat = hotel?.geo_coordinates?.latitude || hotel?.geo_coordinates?.lattitude;
            const lng = hotel?.geo_coordinates?.longitude;

            if (lat && lng) {
                setCoords({ lat: parseFloat(lat), lng: parseFloat(lng) });
            }
        }
    }

    return (
        /* Layout locks the viewport to prevent whole-page scrolling */
        <div className='flex flex-col h-screen w-screen overflow-hidden bg-white'>
            <div className='grid grid-cols-1 md:grid-cols-10 h-full overflow-hidden'>
                
                {/* LEFT SIDE: Scrollable Itinerary (1/3 width) */}
                <div className='md:col-span-5 h-full overflow-y-auto p-4 md:p-10 custom-scrollbar border-r'>
                    <div className='w-full mx-auto'>
                        <h1 className='text-3xl font-extrabold mb-8 text-slate-900'>Trip Itinerary</h1>
                        
                        {/* Passing setCoords allows the itinerary to control the map */}
                        <Itinerary 
                            trip={tripData} 
                            setCoords={setCoords} 
                        />
                    </div>
                </div>

                {/* RIGHT SIDE: Fixed Map (2/3 width) */}
                <div className='md:col-span-5 h-full bg-slate-50 relative'>
                    {tripData && (
                        <GlobalMap 
                            posix={[coords.lat, coords.lng]} 
                            hotels={tripData?.tripDetail?.hotels}
                            itinerary={tripData?.tripDetail?.itinerary}
                        />
                    )}
                </div>

            </div>
        </div>
    )
}

export default ViewTrip;