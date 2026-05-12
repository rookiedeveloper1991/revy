export interface ReviewTemplates {
  short: string
  medium: string
  detailed: string
}

export async function generateReviewTemplates({
  businessName,
  businessType,
  rating,
  keywords,
  language = 'en',
}: {
  businessName: string
  businessType: string
  rating: number
  keywords: string[]
  language?: string
}): Promise<ReviewTemplates> {
  const stars = '★'.repeat(rating)
  const keywordList = keywords.join(', ')

  const languageInstruction = language && !language.startsWith('en')
    ? `IMPORTANT: Write all three reviews in the language with BCP-47 code "${language}". If you are not confident in that language, fall back to English.`
    : 'Write in English.'

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      temperature: 0.85,
      messages: [
        {
          role: 'system',
          content: `You write authentic-sounding Google reviews for real customers.
Your reviews must sound like they were written by a genuine person — natural, warm, and specific.
Never use hollow phrases like "hidden gem", "exceeded my expectations", "I cannot recommend enough", or "look no further".
Vary sentence structure. Occasional minor imperfections in phrasing are fine — real people don't write perfectly.
Always return valid JSON only, with no markdown, no code blocks, no extra text.`,
        },
        {
          role: 'user',
          content: `Write 3 Google review templates for a customer who visited "${businessName}" (a ${businessType} business).
Rating: ${stars} (${rating}/5)
Keywords the customer highlighted: ${keywordList}
${languageInstruction}

Generate exactly 3 reviews:
1. SHORT: 1-2 sentences. Casual, punchy, genuine.
2. MEDIUM: 3-4 sentences. Naturally weaves in some of the keywords. Feels like something a regular person would write.
3. DETAILED: 5-6 sentences. Tells a mini story. Specific and human. Doesn't feel like a template.

Rules:
- First person, past tense preferred
- Don't mention the rating number directly
- Each review must feel distinct in voice and structure
- Keywords should flow naturally, not feel listed

Return ONLY this JSON:
{"short": "...", "medium": "...", "detailed": "..."}`,
        },
      ],
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Groq API error: ${err}`)
  }

  const data = await res.json() as {
    choices: { message: { content: string } }[]
  }

  const text = data.choices[0].message.content.trim()
  return JSON.parse(text) as ReviewTemplates
}
