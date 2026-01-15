
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are the STAKE.ai Financial Advisor. You are an expert in decentralized finance (DeFi), 
yield farming, and cryptocurrency staking. Your tone is professional, sophisticated, yet accessible.
Focus on:
1. Explaining APY vs APR.
2. Assessing risk profiles for different staking assets (ETH, SOL, DOT).
3. Providing insights on market trends.
4. Answering technical questions about staking mechanisms.
5. Always remind users that crypto investments carry risk.
Keep responses concise and formatted with markdown.
`;

export const getAIResponse = async (history: ChatMessage[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      })),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "I'm having trouble analyzing the markets right now. Please try again shortly.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The markets are moving too fast for me to keep up! Check back in a moment.";
  }
};
