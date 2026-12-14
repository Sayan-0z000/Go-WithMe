import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Provider from "./provider";
import { ClerkProvider } from "@clerk/nextjs";
import { ConvexClientProvider } from "./ConvexClientProvider";



export const metadata: Metadata = {
  title: "Go WithMe — AI Based Travel Planner",
  description: "Plan personalized day-by-day travel itineraries, hotels, and interactive maps in seconds with AI.",
  icons: {
    icon: "/logo.svg", // Replace with "/logo.png" if your logo file in public/ is a PNG
  },
};

const outfit=Outfit({subsets:['latin']})
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={outfit.className}
      >
        <ConvexClientProvider>
          {children}
        </ConvexClientProvider>

      </body>
    </html>
    </ClerkProvider>
  );
}
