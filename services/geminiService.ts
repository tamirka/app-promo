import { GoogleGenAI } from "@google/genai";
import type { PromptOptions } from '../types';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error('Failed to read file as base64 string.'));
      }
    };
    reader.onerror = (error) => reject(error);
  });
};

const fileToGenerativePart = async (file: File) => {
  const base64Data = await fileToBase64(file);
  return {
    inlineData: {
      data: base64Data,
      mimeType: file.type,
    },
  };
};

export const generateVideoPrompt = async (
  imageFile: File,
  options: PromptOptions
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("The API_KEY environment variable is not set.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = await fileToGenerativePart(imageFile);

  const textPromptForGemini = `You are an expert prompt engineer for AI video generation tools like Runway, Pika, and Kaiber. Your task is to generate a detailed, imaginative, and highly effective prompt based on the attached UI screenshot and the user's desired style preferences. The goal is to create a short, cinematic app promo video clip.

The user's preferences are:
- Device: ${options.device}
- Animation: ${options.animation}
- Scene: ${options.scene}
- Mood: ${options.mood}

Craft a single, ready-to-use text prompt. This prompt should instruct an AI video generator to display the user's UI screenshot (which is what I've attached for your context) seamlessly on the screen of a photorealistic 3D mockup of the specified device.

The prompt MUST be highly descriptive. Include details about:
- Camera Movement: Be specific (e.g., "slow dolly zoom out," "gentle orbiting pan right").
- Lighting: Describe the lighting (e.g., "soft cinematic lighting," "dramatic volumetric light rays," "subtle screen glare").
- Environment: Detail the background scene.
- Realism: Add elements that make it feel real, like "subtle parallax effect on the UI," "faint depth of field," "soft shadows grounding the device."

Output ONLY the generated prompt text, without any preambles, explanations, or markdown formatting like backticks.`;

  const textPart = { text: textPromptForGemini };

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [textPart, imagePart] },
        config: {
            temperature: 0.8,
        }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    throw new Error("Failed to generate prompt. Please check the console for details.");
  }
};

export const generateVideo = async (
  prompt: string,
  imageFile: File,
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("The API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const imagePart = {
    imageBytes: await fileToBase64(imageFile),
    mimeType: imageFile.type,
  };

  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-2.0-generate-001',
      prompt: prompt,
      image: imagePart,
      config: {
        numberOfVideos: 1
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10s
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
        throw new Error("Video generation failed or did not return a video URI.");
    }
    
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to fetch video file: ${response.status} ${response.statusText}. Details: ${errorText}`);
    }
    
    const videoBlob = await response.blob();
    return URL.createObjectURL(videoBlob);

  } catch (error) {
    console.error("Error generating video from Gemini API:", error);
    const message = error instanceof Error ? error.message : "An unknown error occurred.";
    throw new Error(`Failed to generate video. ${message}`);
  }
};
