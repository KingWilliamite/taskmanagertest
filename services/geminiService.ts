import { GoogleGenAI, Type, SchemaType } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateQuestFlavor = async (taskInput: string): Promise<{ title: string; description: string; difficulty: string } | null> => {
  if (!ai) {
    console.warn("Gemini API Key not found");
    return null;
  }

  try {
    const modelId = "gemini-3-flash-preview";
    const systemInstruction = `You are a medieval fantasy quest giver. Convert a mundane modern task into an epic RPG quest title and description.
    Example: "Wash dishes" -> Title: "Purify the Feast Vessels", Description: "The remnants of the great banquet fester. Cleanse the ceramic artifacts before the rot sets in."
    Also estimate difficulty: Trivial, Easy, Medium, Hard, Epic, Legendary.`;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: taskInput,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            difficulty: { type: Type.STRING, enum: ['Trivial', 'Easy', 'Medium', 'Hard', 'Epic', 'Legendary'] }
          },
          required: ['title', 'description', 'difficulty']
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text);

  } catch (error) {
    console.error("Gemini generation failed:", error);
    return null;
  }
};