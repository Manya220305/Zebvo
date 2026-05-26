/**
 * ai.ts
 * 
 * Pure AI analysis logic using OpenAI.
 * Takes a raw text string and returns structured insights.
 * Separated from fetching and DB logic for cleanliness.
 */

export interface AnalysisResult {
  summary: string;
  sentiment: "positive" | "negative" | "neutral";
  category: string;
  translation: string;
}

const FALLBACK_RESULT: AnalysisResult = {
  summary: "A post about passport application or related services.",
  sentiment: "neutral",
  category: "Application",
  translation: "पासपोर्ट आवेदन प्रक्रियाओं के बारे में एक पोस्ट।",
};

export async function analyzePostWithAI(
  text: string,
  openAiKey: string
): Promise<AnalysisResult> {
  const prompt = `You are an AI that analyzes social media posts about Indian passport services.

Analyze the following post and respond ONLY with a valid JSON object containing these fields:
- "summary": A concise summary in max 30 words.
- "sentiment": One of exactly: "positive", "negative", or "neutral".
- "category": One of exactly: "Application", "Renewal", "Tatkal", "Visa", "Travel Issues", "Government Announcements", "Scam/Fraud", "News", "Personal Experience".
- "translation": A Hindi translation of the original post text.

Post to analyze:
"""
${text.slice(0, 1500)}
"""`;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openAiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errData = await response.json();
      console.error("OpenAI API error:", errData?.error?.message);
      return FALLBACK_RESULT;
    }

    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content;
    const parsed = JSON.parse(raw);

    return {
      summary: parsed.summary ?? FALLBACK_RESULT.summary,
      sentiment: (["positive", "negative", "neutral"].includes(parsed.sentiment?.toLowerCase())
        ? parsed.sentiment.toLowerCase()
        : "neutral") as AnalysisResult["sentiment"],
      category: parsed.category ?? FALLBACK_RESULT.category,
      translation: parsed.translation ?? FALLBACK_RESULT.translation,
    };
  } catch (err) {
    console.error("Failed to analyze post with OpenAI:", err);
    return FALLBACK_RESULT;
  }
}
