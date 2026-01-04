"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";
import { useEffect } from "react";
import L from 'leaflet'; // Import Leaflet for custom icons

// 🎨 Custom Hotel Icon
const hotelIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

// 🎨 Custom Activity Icon
const activityIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (center[0] && center[1] && !isNaN(center[0]) && !isNaN(center[1])) {
      map.setView(center, 13);
    }
  }, [center, map]);
  return null;
}

const GlobalMap = ({ posix, hotels = [], itinerary = [] }: any) => {
  const apiKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;

  return (
    <MapContainer center={posix} zoom={13} style={{ height: "100%", width: "100%" }}>
      <ChangeView center={posix} />
      <TileLayer url={`https://maps.geoapify.com/v1/tile/osm-bright/{z}/{x}/{y}.png?apiKey=${apiKey}`} />

      {/* 🏨 Render Hotels with Gold Icon */}
      {hotels?.map((hotel: any, index: number) => {
        const lat = hotel?.geo_coordinates?.latitude || hotel?.geo_coordinates?.lattitude;
        const lng = hotel?.geo_coordinates?.longitude;
        if (!lat || !lng) return null;
        return (
          <Marker key={`h-${index}`} position={[parseFloat(lat), parseFloat(lng)]} icon={hotelIcon}>
            <Popup>🏨 {hotel.hotel_name}</Popup>
          </Marker>
        );
      })}

      {/* 📍 Render Activities with Green Icon */}
      {itinerary?.flatMap((day: any) => day.activities || []).map((act: any, index: number) => {
        const lat = act?.geo_coordinates?.latitude || act?.geo_coordinates?.lattitude;
        const lng = act?.geo_coordinates?.longitude;
        if (!lat || !lng) return null;
        return (
          <Marker key={`a-${index}`} position={[parseFloat(lat), parseFloat(lng)]} icon={activityIcon}>
            <Popup>📍 {act.place_name}</Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
};

export default GlobalMap;