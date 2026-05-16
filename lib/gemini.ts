import { GoogleGenAI } from "@google/genai";

const getAI = () => {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_GEMINI_API_KEY is not set in environment variables');
  }
  return new GoogleGenAI({ apiKey });
};

export const generateBookSummary = async (title: string, author: string, length: string) => {
  const ai = getAI();
  const prompt = `Generate a ${length} summary of the book '${title}' by ${author}. 
Include: main theme, key plot points (no major spoilers), 
main characters, and what readers will learn. 
Format it in clean paragraphs with markdown.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
  });

  return response.text;
};

export const detectGenre = async (description: string) => {
  const ai = getAI();
  const prompt = `Analyze this book description and identify its genre: '${description}'
Respond in JSON format:
{
  "primaryGenre": "",
  "secondaryGenre": "",
  "confidence": 85,
  "explanation": "",
  "similarBooks": ["Book 1 by Author", "Book 2 by Author", "Book 3 by Author"]
}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateQuotes = async (topic: string, mood: string, count: number) => {
  const ai = getAI();
  const prompt = `Generate ${count} unique literary-style book quotes about ${topic} 
with a ${mood} mood. Make them sound like they could be from famous novels.
Return ONLY a JSON array: 
[{"quote": "", "author": "", "book": ""}]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};

export const generateBookNames = async (genre: string, themes: string, audience: string, tone: string, count: number) => {
  const ai = getAI();
  const prompt = `Generate ${count} creative and marketable book titles for a ${genre} book 
targeting ${audience} readers. Main theme/keywords: ${themes}. 
Tone should be ${tone}. 
Return ONLY a JSON array:
[{"title": "", "tagline": "", "explanation": ""}]`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text || '[]');
};
