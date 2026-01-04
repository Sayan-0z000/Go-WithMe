"use client";
import { Button } from '@/components/ui/button'
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog'
import { Textarea } from '@/components/ui/textarea'
import { useUser } from '@clerk/nextjs'
import { ArrowDown, Globe2, Landmark, Plane, Send } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'


export const suggestions=[
    {
        title:'Create New Trip',
        icon:<Globe2 className='text-blue-400 h-5 w-5' />
    },
    {
        title:'Inspire me where to go',
        icon:<Plane className='text-green-500 h-5 w-5' />
    },
    {
        title:'Discover Hidden gems',
        icon:<Landmark className='text-orange-500 h-5 w-5' />
    },
    {
        title:'Adventure Destination',
        icon:<Globe2 className='text-yellow-600 h-5 w-5' />
    }
]

function Hero() {

    const {user}=useUser();
    const router=useRouter();
    function onSend() {
        if (!user) {
            router.push('/sign-in')
            return
        }
        //Navigate to Create Trip Planner Web Page
        router.push('/create-new-trip')
    }

  return (
    <div className='mt-24 w-full flex justify-center'>
        {/* Content */}
        <div className='max-w-3xl w-full text-center space-y-6'>
            <h1 className='text-xl md:text-5xl font-bold'>Hey, I'm your <span className='text-primary'>Trip Planner</span></h1>
            <p className='text-lg'>Tell me where you want to go, & I'll handle the rest: Budget, Flights, Hotels, Trip Planner - all in seconds</p>
            {/* Input Box */}
            <div>
                <div className='border rounded-2xl p-4 relative'>
                    <Textarea placeholder='Create a trip for Delhi from Kolkata' 
                    className='w-full h-28 bg-blue-200 border-none focus-visible:ring-2 shadow-amber-200 resize-none'
                    />
                    <Button size={'icon'} className='absolute bottom-6 right-6' onClick={()=>onSend()}>
                        <Send className='h-4 w-4' />
                    </Button>
                </div>
            </div>
        {/* Suggestion List */}

        <div className='flex gap-5'>
            {suggestions.map((suggestions,index)=>(
                <div key={index} className='flex items-center gap-2 border rounded-full p-2 cursor-pointer hover:bg-primary hover:text-white'>
                    {suggestions.icon}
                    <h2 className='text-sm'>{suggestions.title}</h2>
                </div>
            ))}
        </div>

            <div className='flex items-center justify-center flex-col'>
        <h2 className='my-7 mt-14 flex gap-2 text-center'>Not sure where to start?  <strong>Let's see how it works</strong> <ArrowDown /> </h2>
        {/* Video Section */}
        <HeroVideoDialog
  className="block dark:hidden"
  animationStyle="from-center"
  videoSrc="https://www.youtube.com/embed/tigNiVHefck"
  thumbnailSrc="https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook"
  thumbnailAlt="Dummy Video Thumbnail"
/>
            </div>
        </div>
    </div>
)
}

export default Hero