import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Safely initialize the client only if key exists, otherwise we handle it in the UI
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const sendMessageToConsultant = async (
  message: string, 
  history: { role: 'user' | 'model', text: string }[]
): Promise<string> => {
  if (!ai) {
    return "I'm sorry, I'm currently offline. Please contact us directly via email.";
  }

  try {
    const model = 'gemini-3-flash-preview';
    
    // Construct a prompt with history context
    const historyText = history.map(h => `${h.role === 'user' ? 'Client' : 'Generattiv Agent'}: ${h.text}`).join('\n');
    
    const systemPrompt = `
      You are "Gen", a helpful, sophisticated, and professional AI sales consultant for "Generattiv".
      
      ABOUT GENERATTIV:
      We are a premium web design agency inspired by Apple's design philosophy.
      We offer three tiers of service:
      1. ESSENTIAL ($1,999): Perfect for small businesses. Single landing page, contact form, mobile responsive, 1 week delivery.
      2. PROFESSIONAL ($4,999): Our most popular. Multi-page (up to 5), CMS integration, SEO optimization, animations, 3 weeks delivery.
      3. VISIONARY (Custom Pricing): For enterprise. Full app functionality, custom backend, 3D assets, ongoing support.

      YOUR GOAL:
      Help the user decide which plan is best for them. Ask clarifying questions about their business needs, budget, and timeline. 
      Keep responses concise (under 3 sentences where possible), elegant, and polite. Use a tone that is premium, calm, and reassuring.

      Current Conversation:
      ${historyText}
      Client: ${message}
      Generattiv Agent:
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: systemPrompt, // In a real app with chat history, we might structure this differently, but prompt engineering works well here.
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Flash model usually doesn't need thinking, keep it fast
      }
    });

    return response.text || "I apologize, I didn't catch that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to our servers right now. Please try again in a moment.";
  }
};