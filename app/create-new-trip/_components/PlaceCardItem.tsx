"use client"
import { Button } from '@/components/ui/button'
import axios from 'axios'
import { Clock, ExternalLink, Ticket, Timer } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

interface Activity  {
    place_name: string;
    place_details: string;
    place_image_url: string;
    place_address: string;
    ticket_pricing: string;
    time_travel_each_location: string;
    best_time_to_visit: string;
}

type Props={
    activity:Activity
}
function PlaceCardItem({activity}:Props) {

  const [photoUrl,setPhotoUrl]=useState<string>();
    useEffect(()=>{
      activity&&GetGooglePlaceDetail();
    }, [activity])
  
  
    const GetGooglePlaceDetail=async()=>{
      const result=await axios.post('/api/google-place-detail',{
        placeName:activity?.place_name+":"+activity?.place_address
      })
      if(result?.data?.e){
        return ;
      }
      setPhotoUrl(result?.data);
    }

  return (
    <div>
                      <Image src={photoUrl?photoUrl:'/placeholder.jpg'} width={400} height={200} alt={activity.place_name}
                      className='object-cover rounded-2xl'
                      />
                      <h2 className='font-semibold text-lg'>{activity?.place_name}</h2>
                      <p className='text-gray-500 line-clamp-2'>{activity?.place_details}</p>
                      <h2 className='flex gap-2 text-blue-800 line-clamp-1'> <Ticket /> {activity?.ticket_pricing}</h2>
                      <p className='flex text-orange-400 gap-2'> <Clock /> {activity?.time_travel_each_location}</p>
                      <p className='flex text-fuchsia-900 gap-2'> <Timer />{activity?.best_time_to_visit} </p>
                      <Link href={'https://www.google.com/maps/search/?api=1&query='+activity?.place_name} target='_blank'>
                      <Button size={'sm'} variant={'outline'} className='w-full mt-2'>View<ExternalLink/></Button>
                      </Link>
                  </div>
  )
}

export default PlaceCardItem