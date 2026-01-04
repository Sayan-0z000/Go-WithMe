// route.ts - Full Code with Conditional Arcjet Protection

import arcjet, { tokenBucket } from "@arcjet/next";
import { NextResponse } from "next/server";

// --- 1. ARCJET INITIALIZATION ---
// Capacity: 5, Refill: 5 per 24 hours
export const aj = arcjet({
  key: process.env.ARCJET_KEY!,
  rules: [
    tokenBucket({
      mode: "LIVE",
      characteristics: ["userId"],
      refillRate: 5,
      interval: 86400, // 24 hours in seconds
      capacity: 5,
    }),
  ],
});


// ------------------------
// POST Method (Required for Chatbot)
// ------------------------
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages = body.messages;
    
    // Check for the 'is_final' flag sent from the frontend/client.
    // This flag determines if the request is a standard chat or a trip generation.
    const isFinal = body.is_final || false; 

    if (!messages) {
      return NextResponse.json(
        { error: "No messages provided" },
        { status: 400 }
      );
    }
    
    // NOTE: Replace "user123" with the actual user ID or session ID from your auth system
    const userId = "user123"; 
    
    // --- 2. CONDITIONAL TOKEN DEDUCTION LOGIC ---
    // Standard chat (isFinal=false) costs 0 tokens.
    // Final trip generation (isFinal=true) costs 5 tokens.
    const tokenCost = isFinal ? 5 : 0; 
    
    let decision;

    if (tokenCost > 0) {
      // Only run the heavy protection check if we are deducting tokens
      decision = await aj.protect(req, { userId, requested: tokenCost });

      if (decision.isDenied()) {
        // --- 3. RETURN DENIAL MESSAGE (This is what you want to see) ---
        console.warn(`Arcjet Denied Request for ${userId}. Reason: ${decision.reason}`);
        return NextResponse.json(
          { 
            error: "No free credit remaining. Please wait 24 hours for your tokens to reset.", 
            reason: decision.reason 
          },
          { status: 429 },
        );
      }
    }
    
    // --- 4. SUCCESSFUL AI RESPONSE (Only reached if allowed or if tokenCost was 0) ---
    // In a real app, you would call your AI model here (e.g., OpenAI or Gemini)
    const reply = `This is the AI agent response. Final status: ${isFinal}. Tokens requested: ${tokenCost}.`;

    return NextResponse.json({
      resp: reply,
    });

  } catch (error) {
    console.error("Server Error in POST:", error);
    return NextResponse.json(
      { error: "Server Error", details: String(error) },
      { status: 500 }
    );
  }
}

// Optional GET method can be removed or left as is
export async function GET(req: Request) {
  return NextResponse.json({ message: "Hello world" });
}