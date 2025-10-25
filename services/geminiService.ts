import { GoogleGenAI, Chat, Content } from "@google/genai";

let chat: Chat | null = null;

const formatSystemInstruction = (persona: string, knowledge: string[]): string => {
  let instruction = persona;
  if (knowledge.length > 0) {
    instruction += "\n\n--- KNOWLEDGE BASE ---\n";
    instruction += knowledge.map(k => `- ${k}`).join("\n");
  }
  return instruction;
};


export const initializeChat = (
  persona: string,
  knowledge: string[],
  useWebSearch: boolean
): void => {
  if (!process.env.API_KEY) {
    throw new Error("API key not found. Please set the API_KEY environment variable.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = formatSystemInstruction(persona, knowledge);
  
  const tools = useWebSearch ? [{ googleSearch: {} }] : undefined;

  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
      tools,
    },
  });
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chat) {
    throw new Error("Chat not initialized. Call initializeChat first.");
  }
  
  try {
    const response = await chat.sendMessage({ message });
    
    let responseText = response.text;

    // Handle grounded search results
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    if (groundingMetadata?.groundingChunks) {
        const sources = groundingMetadata.groundingChunks
            .map((chunk: any) => chunk.web?.uri)
            .filter(Boolean);
        
        if (sources.length > 0) {
            const uniqueSources = [...new Set(sources)];
            responseText += "\n\n---\n**منابع:**\n";
            responseText += uniqueSources.map((source, index) => `${index + 1}. ${source}`).join("\n");
        }
    }
    
    return responseText;

  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw new Error("Failed to get a response from the model.");
  }
};
