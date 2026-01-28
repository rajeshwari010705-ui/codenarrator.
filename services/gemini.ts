
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { CodeAnalysis, Difficulty, Style, Role, Language } from "../types";

const PROMPT_TEMPLATE = (code: string, metadata: any, style: Style, role: Role, language: Language) => `
You are a code interpretation and learning assistant. 
Input Code:
\`\`\`
${code}
\`\`\`
Detected Constructs: ${metadata.constructs.join(', ')}
Detected Variables: ${JSON.stringify(metadata.variables)}

Task:
Generate a structured analysis based on this code.
Language: ${language}
Storytelling Style: ${style}
Perspective/Role: ${role}

Requirements:
1. One-line summary of what the code does.
2. Difficulty classification (Easy, Medium, Hard).
3. A real-world story explaining the logic strictly matching the code flow.
4. Line-by-line explanation for each line.
5. What-if analysis: Explain what happens if values or conditions change.
6. Failure analysis: Explain what happens if a specific step (like a variable update or a condition check) is missing.
7. Visual Logic Map: A list of 3-5 logical blocks (storage, decision, loop, output).

Rules:
- Strictly follow the deterministic metadata provided.
- Do not invent logic not present in the code.
- If Language is Tamil, translate all text EXCEPT variable names and code snippets to Tamil.
- Use simple analogies.
`;

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    difficulty: { type: Type.STRING, description: 'Easy, Medium, or Hard' },
    summary: { type: Type.STRING },
    variables: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          value: { type: Type.STRING }
        }
      }
    },
    constructs: { type: Type.ARRAY, items: { type: Type.STRING } },
    story: { type: Type.STRING },
    lineByLine: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          line: { type: Type.NUMBER },
          code: { type: Type.STRING },
          explanation: { type: Type.STRING }
        }
      }
    },
    whatIf: { type: Type.STRING },
    failureAnalysis: { type: Type.STRING },
    visualLogic: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, description: 'storage, decision, loop, output' },
          description: { type: Type.STRING }
        }
      }
    }
  },
  required: ['difficulty', 'summary', 'story', 'lineByLine', 'whatIf', 'failureAnalysis', 'visualLogic']
};

export const getAnalysis = async (
  code: string, 
  metadata: any, 
  style: Style, 
  role: Role, 
  language: Language
): Promise<CodeAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: PROMPT_TEMPLATE(code, metadata, style, role, language),
    config: {
      responseMimeType: "application/json",
      responseSchema: analysisSchema
    }
  });

  return JSON.parse(response.text) as CodeAnalysis;
};

export const generateTTS = async (text: string): Promise<ArrayBuffer> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) throw new Error("Audio generation failed");
  
  return decodeBase64(base64Audio);
};

// Utilities for audio
const decodeBase64 = (base64: string): ArrayBuffer => {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
};

export const decodeAudioData = async (
  data: ArrayBuffer,
  ctx: AudioContext,
  sampleRate: number = 24000,
  numChannels: number = 1
): Promise<AudioBuffer> => {
  const dataInt16 = new Int16Array(data);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
};
