
import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const generateAvatar = async (
  base64Image: string,
  stylePrompt: string,
  customInstruction: string = ""
): Promise<string> => {
  const ai = getAIClient();
  
  // Using gemini-2.5-flash-image for image-to-image editing
  const model = 'gemini-2.5-flash-image';
  
  const prompt = `
    TASK: Avatar Generation
    INSTRUCTION: ${stylePrompt}
    ADDITIONAL PREFERENCES: ${customInstruction}
    RULES: 
    1. Maintain the core facial features and identity of the person in the original image.
    2. Focus on a head-and-shoulders portrait composition.
    3. Ensure the output is a single, clear image.
    4. Provide only the image output.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image.split(',')[1] || base64Image,
          },
        },
        {
          text: prompt,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
      }
    }
  });

  // Find the image part in the response
  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("Failed to generate an image part from Gemini.");
};
