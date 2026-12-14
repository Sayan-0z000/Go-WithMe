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
| **Styling & UI** | Tailwind CSS, Lucide Icons, ShadCn UI |
| **AI & LLM Routing** | OpenAI SDK + OpenRouter API (`meta/muse-ember-1.1:free`, `nvidia/nemotron-3.5-super-vl:free`, `google/gemma-4-26b-a4b-it:free`) |
| **Backend & Database** | Convex (Real-time serverless database & queries) |
| **Authentication** | Clerk |
| **Maps & Geolocation** | Leaflet / MapLibre GL, Google Places / Geoapify APIs |
| **Security & Rate Limiting** | Arcjet |
| **Deployment & CI/CD** | Vercel (Automatic GitHub-connected CI/CD pipeline) |

---

## Project Structure

ai-based-travel-planner
├── app
├── components
├── context
├── convex
├── hooks
├── lib
├── public
├── utils
├── .env
├── .env.local
├── .gitignore
├── components.json
├── eslint.config.mjs
├── middleware.tsx
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── README.md
├── tsconfig.json
  ├── (auth)
  ├── api
  ├── contact-us
  ├── create-new-trip
  ├── my-trips
  ├── pricing
  ├── view-trip
  ├── _components
  ├── ConvexClientProvider.tsx
  ├── favicon.ico
  ├── globals.css
  ├── layout.tsx
  ├── page.tsx
  ├── provider.tsx
    ├── sign-in
    ├── sign-up
      ├── [[...sign-in]]
      ├── [[...sign-up]]
    ├── arcjet
    ├── google-place-detail
      ├── aimodel
      ├── route.ts
      ├── route.tsx
    ├── page.tsx
    ├── _components
    ├── page.tsx
      ├── BudgetUi.tsx
      ├── ChatBox.tsx
      ├── EmptyBoxState.tsx
      ├── FinalUi.tsx
      ├── GlobalGlobe.tsx
      ├── GlobalMap.tsx
      ├── GroupSizeUi.tsx
      ├── HotelCardItem.tsx
      ├── Itinerary.tsx
      ├── PlaceCardItem.tsx
      ├── SelectDaysUi.tsx
    ├── _components
    ├── page.tsx
      ├── MyTripCardItem.tsx
    ├── page.tsx
    ├── [tripid]
      ├── page.tsx
    ├── Header.tsx
    ├── Hero.tsx
    ├── PopularCityList.tsx
  ├── ui
    ├── apple-cards-carousel.tsx
    ├── button.tsx
    ├── hero-video-dialog.tsx
    ├── input.tsx
    ├── textarea.tsx
    ├── timeline.tsx
  ├── TripDetailContext.tsx
  ├── UserDetailContext.tsx
  ├── _generated
  ├── schema.ts
  ├── tripDetail.ts
  ├── user.ts
    ├── api.d.ts
    ├── api.js
    ├── dataModel.d.ts
    ├── server.d.ts
    ├── server.js
  ├── use-outside-click.tsx
  ├── utils.ts
  ├── file.svg
  ├── globe.svg
  ├── logo.svg
  ├── next.svg
  ├── placeholder.jpg
  ├── trip.jpeg
  ├── vercel.svg
  ├── window.svg
  ├── arcjet.tsx
  ├── openai.tsx
