"use client";

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import ChatBox from './_components/ChatBox';
import Itinerary from './_components/Itinerary';

const GlobalGlobe = dynamic(
  () => import('./_components/GlobalGlobe'),
  { 
    ssr: false, 
    loading: () => <div className='h-full w-full bg-slate-900 animate-pulse rounded-3xl' />
  }
);

function CreateNewTrip() {
  const [coords, setCoords] = useState({ lat: 22.5726, lng: 88.3639 });
  const [showGlobe, setShowGlobe] = useState(true); // Toggle state

  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-6 p-6 md:p-10 bg-slate-50 min-h-screen'>
      
      {/* LEFT COLUMN: Chat Interface */}
      <div className='md:col-span-1'>
        <ChatBox setCoords={setCoords} />
      </div>

      {/* RIGHT COLUMN: Interactive Display */}
      <div className='md:col-span-2 flex flex-col gap-4'>
        
        {/* Toggle Button Container */}
        <div className='flex bg-slate-200 p-1 rounded-xl w-fit self-end'>
          <button 
            onClick={() => setShowGlobe(false)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${!showGlobe ? 'bg-white shadow text-blue-600' : 'text-slate-600'}`}
          >
            Itinerary
          </button>
          <button 
            onClick={() => setShowGlobe(true)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${showGlobe ? 'bg-white shadow text-blue-600' : 'text-slate-600'}`}
          >
            3D Globe
          </button>
        </div>
        <div className='relative h-[75vh] w-full rounded-[2rm] shadow-2xl border border-slate-200 overflow-hidden'>
          {showGlobe ? (
            /* CENTERED GLOBE WITH NEW BACKGROUND */
            <div className='flex items-center justify-center w-full h-full bg-linear-to-b from-[#253b73] via-[#1e293b] to-[#0f172a]'>
                <GlobalGlobe lat={coords.lat} lng={coords.lng} />
            </div>
          ) : (
            /* ITINERARY VIEW */
            <div className='h-full w-full bg-white p-5 overflow-auto'>
              <Itinerary trip={null} setCoords={setCoords}/>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateNewTrip;