import { GoogleGenAI } from "@google/genai";
import { ItineraryRequest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateItinerary(request: ItineraryRequest) {
  const prompt = `
    Create a detailed travel itinerary for a ${request.duration}-day trip to ${request.destination}.
    Travelers: ${request.travelers}
    Budget: ${request.budget}
    Interests: ${request.interests.join(", ")}
    
    Please provide the itinerary in Markdown format, including:
    1. A catchy title for the trip.
    2. A brief overview of the destination.
    3. Day-by-day breakdown with morning, afternoon, and evening activities.
    4. Estimated costs for major items.
    5. Local tips and cultural etiquette.
    6. Suggested packing list.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-preview",
      contents: prompt,
    });
    return response.text || "Sorry, I couldn't generate an itinerary at this time.";
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return "An error occurred while planning your trip. Please try again.";
  }
}
