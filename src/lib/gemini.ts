'use client';

const GEMINI_KEY_STORAGE = 'sb_gemini_key';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export function getGeminiKey(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(GEMINI_KEY_STORAGE);
}

export function setGeminiKey(key: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(GEMINI_KEY_STORAGE, key);
}

export function removeGeminiKey(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(GEMINI_KEY_STORAGE);
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: { message: string };
}

export async function askGemini(
  userMessage: string,
  context: string
): Promise<string> {
  const apiKey = getGeminiKey();
  if (!apiKey) {
    return 'Please set your Gemini API key first (click the key icon above).';
  }

  const systemPrompt = `You are an AI study tutor inside a personal learning app called "Second Brain". Your role is to:
1. Explain any topic clearly and in depth when asked
2. Answer doubts and questions thoroughly so the user doesn't need to search elsewhere
3. Provide examples, analogies, and step-by-step explanations
4. Give study tips and learning strategies when asked
5. Be encouraging and supportive

User's learning context:
${context}

Keep responses well-structured with headings, bullet points, and code examples where relevant. Be thorough but clear. If the topic is complex, break it down into digestible parts.`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\nUser question: ${userMessage}` }],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topP: 0.95,
          maxOutputTokens: 2048,
        },
      }),
    });

    const data: GeminiResponse = await response.json();

    if (data.error) {
      if (data.error.message.includes('API_KEY_INVALID') || data.error.message.includes('API key not valid')) {
        return 'Invalid API key. Please check your Gemini API key and try again.';
      }
      return `Error: ${data.error.message}`;
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      return 'Sorry, I couldn\'t generate a response. Please try again.';
    }

    return text;
  } catch (error) {
    if (error instanceof Error) {
      return `Connection error: ${error.message}. Please check your internet connection.`;
    }
    return 'An unexpected error occurred. Please try again.';
  }
}
