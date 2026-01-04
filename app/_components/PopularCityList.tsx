"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { Star, MapPin, Heart } from "lucide-react";

// Move helper functions to the top to avoid referencing before declaration
const getSeason = (destination: string) => {
  const seasons: Record<string, string> = {
    "Italy": "Spring",
    "New Zealand": "Summer", 
    "Thailand": "Winter",
    "Maldives": "Year-round",
    "Paris": "Spring",
    "Bali": "Dry Season"
  };
  return seasons[destination] || "All Year";
};

const getDescription = (destination: string) => {
  const descriptions: Record<string, string> = {
    "Italy": "Experience la dolce vita with incredible cuisine, rich history, and breathtaking architecture. From the romantic canals of Venice to the ancient ruins of Rome, Italy offers an unforgettable journey through time and culture.",
    "New Zealand": "Adventure awaits in the land of the long white cloud. Discover dramatic landscapes, from majestic fjords to pristine beaches, and experience the warm Māori culture that makes this destination truly unique.",
    "Thailand": "Immerse yourself in the Land of Smiles, where golden temples meet turquoise waters. Enjoy world-class cuisine, vibrant night markets, and some of the most beautiful islands on earth.",
    "Maldives": "Escape to paradise with overwater bungalows, crystal-clear lagoons, and unparalleled luxury. The Maldives offers the ultimate romantic getaway and underwater adventures.",
    "Paris": "Fall under the spell of the City of Light, where art, fashion, and cuisine create an unforgettable atmosphere. Explore world-class museums, charming cafés, and iconic landmarks.",
    "Bali": "Find your balance in the Island of the Gods. From spiritual temples to lush rice terraces and vibrant culture, Bali offers the perfect blend of relaxation and adventure."
  };
  return descriptions[destination] || "A beautiful destination waiting to be explored.";
};

const getBestTime = (destination: string) => {
  const times: Record<string, string> = {
    "Italy": "Apr-Jun & Sep-Oct",
    "New Zealand": "Dec-Feb",
    "Thailand": "Nov-Feb", 
    "Maldives": "Nov-Apr",
    "Paris": "Mar-May & Sep-Oct",
    "Bali": "Apr-Oct"
  };
  return times[destination] || "Year-round";
};

const getTopExperience = (destination: string) => {
  const experiences: Record<string, string> = {
    "Italy": "Gondola Ride in Venice",
    "New Zealand": "Milford Sound Cruise",
    "Thailand": "Island Hopping",
    "Maldives": "Snorkeling with Manta Rays", 
    "Paris": "Eiffel Tower at Sunset",
    "Bali": "Sunrise at Mount Batur"
  };
  return experiences[destination] || "Local Culture";
};

const getPrice = (destination: string) => {
  const prices: Record<string, number> = {
    "Italy": 1299,
    "New Zealand": 1899,
    "Thailand": 899,
    "Maldives": 2499,
    "Paris": 1099,
    "Bali": 799
  };
  return prices[destination] || 999;
};

// Define the data type
interface DestinationData {
  category: string;
  title: string;
  src: string;
  content: React.ReactNode;
}

// Destination Content Component
const DestinationContent = ({ destination }: { destination: DestinationData }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/30 px-3 py-1 rounded-full">
            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
            <span className="text-sm font-medium text-yellow-700 dark:text-yellow-300">4.8</span>
          </div>
          <span className="text-sm text-neutral-500 dark:text-neutral-400">•</span>
          <span className="text-sm text-neutral-600 dark:text-neutral-300">Perfect for {getSeason(destination.category)}</span>
        </div>
        <button className="flex items-center gap-2 text-red-500 hover:text-red-600 transition-colors">
          <Heart className="w-5 h-5" />
          <span className="text-sm font-medium">Save</span>
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-neutral-800 dark:text-neutral-100">
          Why Visit {destination.category}?
        </h3>
        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
          {getDescription(destination.category)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4">
        <div className="space-y-2">
          <h4 className="font-semibold text-neutral-700 dark:text-neutral-200 text-sm">Best Time to Visit</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">{getBestTime(destination.category)}</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-semibold text-neutral-700 dark:text-neutral-200 text-sm">Top Experience</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">{getTopExperience(destination.category)}</p>
        </div>
      </div>

      <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Starting from</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">${getPrice(destination.category)}</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
            Explore Tours
          </button>
        </div>
      </div>
    </div>
  );
};

// Data array
const data: DestinationData[] = [
  {
    category: "Italy",
    title: "Explore the romantic canals of Venice",
    src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
    content: <DestinationContent destination={{
      category: "Italy",
      title: "Explore the romantic canals of Venice",
      src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
      content: null
    }} />,
  },
  {
    category: "New Zealand",
    title: "Discover the stunning Milford Sound",
    src: "https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=1200&q=80",
    content: <DestinationContent destination={{
      category: "New Zealand", 
      title: "Discover the stunning Milford Sound",
      src: "https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=1200&q=80",
      content: null
    }} />,
  },
  {
    category: "Thailand",
    title: "Relax at the beautiful Phi Phi Islands",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    content: <DestinationContent destination={{
      category: "Thailand",
      title: "Relax at the beautiful Phi Phi Islands", 
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      content: null
    }} />,
  },
  {
    category: "Maldives",
    title: "Relax in luxury by the blue ocean",
    src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    content: <DestinationContent destination={{
      category: "Maldives",
      title: "Relax in luxury by the blue ocean",
      src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80", 
      content: null
    }} />,
  },
  {
    category: "Paris",
    title: "Fall in love with the City of Lights",
    src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    content: <DestinationContent destination={{
      category: "Paris",
      title: "Fall in love with the City of Lights",
      src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
      content: null
    }} />,
  },
  {
    category: "Bali",
    title: "Find peace in Bali's serene temples",
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    content: <DestinationContent destination={{
      category: "Bali",
      title: "Find peace in Bali's serene temples",
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      content: null
    }} />,
  },
];

// Main Component
export function PopularCityList() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full py-20 bg-linear-to-br from-slate-50 to-blue-50 dark:from-neutral-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-sm font-medium mb-6">
            <MapPin className="w-4 h-4" />
            Top Destinations Worldwide
          </div>
          <h2 className="text-3xl md:text-6xl font-bold dark:text-neutral-100 font-sans mb-4 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Discover Your Next Adventure
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto font-light">
            Explore the world&apos;s most breathtaking destinations and create memories that last a lifetime
          </p>
        </div>
        <Carousel items={cards} />
      </div>
    </div>
  );
}