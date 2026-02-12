import { RomanticSecret } from './types';

const API_KEY = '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';

export async function generateRomanticMessage(secret: RomanticSecret): Promise<string[]> {
  try {
    const prompt = `
      You are a modern romantic novelist and relationship expert. 
      Your task is to rewrite a message into a deeply emotional, step-by-step love letter experience.
      
      Sender: ${secret.senderName} (${secret.senderGender})
      Receiver: ${secret.receiverName}
      Language: ${secret.language}
      Sender's Opinion: ${secret.senderOpinion}
      Core Message: ${secret.message}

      Create a 4-part love letter in ${secret.language}. Each part should reveal a deeper layer of emotion.
      1. The Opening: Acknowledge them and set a romantic mood.
      2. The Appreciation: Expand on the sender's opinion of them. Why are they special?
      3. The Confession: Deliver the core message with passion.
      4. The Promise: A closing thought or promise for the future.

      IMPORTANT: 
      - The output MUST be in ${secret.language}.
      - If the language is Myanmar, USE UNICODE STANDARD ONLY. DO NOT USE ZAWGYI.
      - Return ONLY a raw JSON array of 4 strings. 
      - Do not include markdown formatting (like \`\`\`json), explanations, or "json" tags.
      - Ensure the tone is modern, emotional, and effective.
      
      Example format: ["Part 1 text", "Part 2 text", "Part 3 text", "Part 4 text"]
    `;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "HTTP-Referer": "https://romantic-ai.demo", 
        "X-Title": "Romantic AI",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "openai/gpt-3.5-turbo",
        "messages": [
          {
            "role": "user",
            "content": prompt
          }
        ]
      })
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    try {
      // Clean up if the AI adds markdown code blocks
      const cleanContent = content.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanContent);
      if (Array.isArray(parsed)) {
        return parsed;
      }
      return [content];
    } catch (e) {
      console.warn("Failed to parse JSON response, falling back to split", e);
      return content.split('\n\n').filter((s: string) => s.trim().length > 0);
    }

  } catch (error) {
    console.error("Error generating message:", error);
    return [
      `Dearest ${secret.receiverName},`,
      secret.senderOpinion || "You are special to me.",
      secret.message,
      `With all my love, ${secret.senderName}`
    ];
  }
}
