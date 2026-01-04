"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import { Timeline } from "@/components/ui/timeline";
import { ArrowLeft } from 'lucide-react';
import HotelCardItem from './HotelCardItem';
import PlaceCardItem from './PlaceCardItem';
import { useTripDetail } from '@/app/provider';
import { TripInfo } from './ChatBox';

interface ItineraryProps {
  trip: any;
  /** * setCoords updates the map center
   * setActiveId tracks which item is being hovered to trigger map popups
   */
  setCoords?: React.Dispatch<React.SetStateAction<{lat:number; lng:number}>>;
  setActiveId?: React.Dispatch<React.SetStateAction<string | null>>;
}

function Itinerary({trip, setCoords, setActiveId}: ItineraryProps) {
  //@ts-ignore
  const {tripDetailInfo} = useTripDetail();
  const [tripData, setTripData] = useState<TripInfo|null>(null)

  useEffect(() => {
    tripDetailInfo && setTripData(tripDetailInfo)
  }, [tripDetailInfo])

  /**
   * 🎯 Safe Location Handler:
   * Prevents "Invalid LatLng" by checking both spellings.
   */
  const handleLocationClick = (item: any) => {
    const lat = item?.geo_coordinates?.latitude || item?.geo_coordinates?.lattitude;
    const lng = item?.geo_coordinates?.longitude;
    
    if (lat && lng && setCoords) {
      setCoords({ lat: parseFloat(lat), lng: parseFloat(lng) });
    }
  };

  const data = tripData ? [
    {
      title: "Recommended Hotels",
      content: (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {tripData?.hotels.map((hotel, index) => (
            <div 
              key={index} 
              className="cursor-pointer transition-all hover:scale-[1.02]"
              /** Syncing hover and click with the Map component */
              onMouseEnter={() => setActiveId && setActiveId(hotel?.hotel_name)}
              onMouseLeave={() => setActiveId && setActiveId(null)}
              onClick={() => handleLocationClick(hotel)}
            >
              <HotelCardItem hotel={hotel} />
            </div>
          ))}
        </div>
      ),
    },

    ...tripData?.itinerary.map((dayData) => ({
      title: `Day ${dayData?.day}`,
      content: (
        <div>
          <p className='mb-2 font-bold text-xl text-primary'>Best Time: {dayData?.best_time_to_visit_day}</p>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {dayData?.activities.map((activity, index) => (
              <div 
                key={index} 
                className="cursor-pointer transition-all hover:scale-[1.02]"
                onMouseEnter={() => setActiveId && setActiveId(activity?.place_name)}
                onMouseLeave={() => setActiveId && setActiveId(null)}
                onClick={() => handleLocationClick(activity)}
              >
                <PlaceCardItem activity={activity} />
              </div>
            ))}
          </div>
        </div>
      )
    }))
  ] : [];

  return (
    /**
     * 🎯 Layout Fix: h-full and overflow-y-auto ensures scrolling stays inside this panel.
     * We removed fixed h-[83vh] to let the parent flex container manage the height.
     */
    <div className="relative w-full h-full overflow-y-auto custom-scrollbar pr-2">
      {tripData ? (
        <Timeline data={data} tripData={tripData} />
      ) : (
        <div className="relative w-full h-full min-h-[400px]">
          <Image 
            src={'/trip.jpeg'} 
            alt='travel' 
            width={700} 
            height={700} 
            className='w-full h-full object-cover rounded-3xl absolute inset-0 z-0' 
          />
          <div className="relative z-10 w-full h-full flex flex-col justify-end p-8">
            <h2 className='flex gap-2 text-3xl text-white font-bold items-center absolute bottom-10 left-10 drop-shadow-lg'> 
              <ArrowLeft/> Building your perfect trip...
            </h2>
          </div>
        </div>
      )}
    </div>
  );
}

export default Itinerary;