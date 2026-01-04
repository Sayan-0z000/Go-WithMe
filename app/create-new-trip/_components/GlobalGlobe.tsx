"use client";

import React, { useRef, useEffect, useState } from 'react';
import Globe from 'react-globe.gl';
import { LocateFixed } from 'lucide-react'; // Make sure to have lucide-react installed

interface GlobalGlobeProps {
  lat: number;
  lng: number;
}

const GlobalGlobe = ({ lat, lng }: GlobalGlobeProps) => {
  //@ts-ignore
  const globeEl = useRef<any>();
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 500, height: 500 });
  const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;

  // Track container size for a perfect fit
  useEffect(() => {
    if (containerRef.current) {
      setDimensions({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight
      });
    }
  }, []);

  // Fly to destination when props change
  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.pointOfView({ lat, lng, altitude: 2 }, 2000);
    }
  }, [lat, lng]);

  // 🎯 NEW: Function to Fly to User's GPS Location
  const handleFlyToMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        if (globeEl.current) {
          // Altitude 2 is a good zoom level to see the city/region
          globeEl.current.pointOfView({ lat: latitude, lng: longitude, altitude: 2 }, 2500);
        }
      }, (error) => {
        alert("Unable to retrieve your location. Please check your browser permissions.");
      });
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const getTileUrl = (x: number, y: number, z: number) => {
    return `https://maps.geoapify.com/v1/tile/osm-bright/${z}/${x}/${y}.png?apiKey=${apiKey}`;
  };

  return (
    <div ref={containerRef} className="w-full h-full relative flex items-center justify-center">
      
      {/* 🎯 NEW: Fly to My Location Button */}
      <button 
        onClick={handleFlyToMe}
        className="absolute top-6 right-6 z-20 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full border border-white/20 transition-all shadow-xl group"
        title="Fly to My Location"
      >
        <LocateFixed className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </button>

      <Globe
        ref={globeEl}
        globeTileEngineUrl={getTileUrl}
        backgroundColor="rgba(0,0,0,0)"
        width={dimensions.width}
        height={dimensions.height}
        enablePointerInteraction={true}
        animateIn={true}
        
        // 🎯 FIX: Changed "Stick" to a "Small Dot"
        // Setting pointAltitude to 0 flattens the marker
        pointsData={[{ lat, lng, color: '#ef4444' }]} 
        pointAltitude={0} 
        pointRadius={0.7} // Adjust this for dot size
        
        showAtmosphere={true}
        atmosphereColor="#3a7bd5"
      />
    </div>
  );
};

export default GlobalGlobe;