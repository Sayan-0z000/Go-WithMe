# Go WithMe — AI-Powered Travel Itinerary Planner

**Go WithMe** is a full-stack, AI-powered travel planning web application that generates personalized, day-by-day travel itineraries, hotel recommendations, and interactive map visualizations based on user preferences such as destination, trip duration, budget, and travel group size.

🔗 **Live Application:** [https://go-with-me-seven.vercel.app](https://go-with-me-seven.vercel.app)

---

## Key Features

- **Conversational AI Trip Assistant:** Interactive chat interface powered by OpenRouter LLM APIs with automatic multi-model fallback routing and resilient JSON parsing to gather trip parameters naturally.
- **Personalized Day-by-Day Itineraries:** Generates structured travel plans complete with daily schedules, sightseeing attractions, estimated ticket pricing, best times to visit, and travel durations.
- **Smart Hotel Recommendations:** Suggests curated accommodation options tailored to the user's budget tier (Cheap, Moderate, Luxury) with addresses, ratings, pricing, and geo-coordinates.
- **Interactive Map & 3D Globe Visualization:** Displays a 3D interactive globe on the trip creation screen and a split-screen interactive map on the itinerary view with distinct color-coded pins (**Yellow** for Recommended Hotels, **Green** for Visiting Places) and a floating map legend.
- **Real-Time Cloud Persistence & Authentication:** Uses Clerk for secure user authentication and Convex as a real-time backend database so users can save, revisit, and manage all past trips under **My Trips**.
- **API Rate Limiting & Abuse Protection:** Integrated with Arcjet to protect AI endpoints from spam and manage free-tier request quotas cleanly.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | Next.js (App Router), React, TypeScript |
| **Styling & UI** | Tailwind CSS, Lucide Icons, Aceternity UI |
| **AI & LLM Routing** | OpenAI SDK + OpenRouter API (`openrouter/free` & multi-model fallback) |
| **Backend & Database** | Convex (Real-time serverless database & queries) |
| **Authentication** | Clerk |
| **Maps & Geolocation** | Leaflet / MapLibre GL, Google Places / Geoapify APIs |
| **Security & Rate Limiting** | Arcjet |
| **Deployment & CI/CD** | Vercel (Automatic GitHub-connected CI/CD pipeline) |

---

## Project Structure

```text
├── app/
│   ├── api/
│   │   └── arcjet/aimodel/    # Serverless API route for OpenRouter AI & Arcjet rate limiting
│   ├── create-new-trip/       # Conversational ChatBox & 3D GlobalMap trip builder
│   ├── view-trip/[tripid]/    # Split-screen Itinerary details & interactive Map with legend
│   ├── my-trips/              # Saved user trips dashboard
│   └── provider.tsx           # Global user & trip context providers
├── convex/
│   ├── schema.ts              # Convex database schema (UserTable, TripDetailTable)
│   └── tripDetail.ts          # Queries & mutations for storing/fetching itineraries
└── public/                    # Static assets and logos
