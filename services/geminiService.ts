import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { AspectRatio, ImageSize } from "../types";

// Helper to ensure key is selected for premium models
export const ensureApiKey = async (): Promise<boolean> => {
  if (window.aistudio?.hasSelectedApiKey) {
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      return await window.aistudio.hasSelectedApiKey();
    }
    return hasKey;
  }
  return !!process.env.API_KEY;
};

const getClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateImage = async (
  prompt: string,
  aspectRatio: AspectRatio,
  size: ImageSize
): Promise<string> => {
  const ai = getClient();
  
  // Model upgrade for high quality images as per instructions
  const model = 'gemini-3-pro-image-preview';
  
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio,
        imageSize: size,
      },
    },
  });

  // Extract image from response
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("No image data received from Gemini.");
};

export const editImage = async (
  prompt: string,
  base64Image: string,
  mimeType: string
): Promise<string> => {
  const ai = getClient();
  const model = 'gemini-3-pro-image-preview';

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          }
        },
        { text: prompt }
      ]
    },
    config: {
      imageConfig: {
         // Defaulting strictly to 1:1 for edits if not specified, 
         // though user could technically request others. 
         // We keep it simple for style transfer.
         aspectRatio: "1:1" 
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No edited image received.");
};

export const generateVideo = async (
  prompt: string,
  onProgress?: (msg: string) => void
): Promise<string> => {
  const ai = getClient();
  const model = 'veo-3.1-fast-generate-preview'; // Fast model as per user preference for speed/demo

  if (onProgress) onProgress("Initializing video generation...");

  let operation = await ai.models.generateVideos({
    model,
    prompt,
    config: {
      numberOfVideos: 1,
      resolution: '720p', // Fast generation default
      aspectRatio: '16:9'
    }
  });

  if (onProgress) onProgress("Video is processing. This may take a minute...");

  // Poll for completion
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
    operation = await ai.operations.getVideosOperation({ operation });
    if (onProgress) onProgress("Still processing...");
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!videoUri) {
    throw new Error("Video generation failed or returned no URI.");
  }

  // Fetch the actual video bytes using the key
  if (onProgress) onProgress("Downloading video...");
  const fetchResponse = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
  if (!fetchResponse.ok) {
    throw new Error("Failed to download generated video.");
  }

  const blob = await fetchResponse.blob();
  return URL.createObjectURL(blob);
};

export const chatWithGemini = async (
  history: { role: string; parts: { text: string }[] }[],
  message: string
): Promise<string> => {
  const ai = getClient();
  const model = 'gemini-3-pro-preview';

  const chat = ai.chats.create({
    model,
    history: history,
  });

  const result = await chat.sendMessage({ message });
  return result.text || "I couldn't generate a text response.";
};
