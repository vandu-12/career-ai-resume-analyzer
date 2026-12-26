import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

// Gemini se JSON jawab lena
export async function askGemini(prompt) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL,
    contents: prompt,
    config: { responseMimeType: 'application/json' },
  });
  return JSON.parse(response.text);
}
