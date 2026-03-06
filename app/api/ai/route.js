import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { remainingCalories, remainingProtein } = await request.json()

    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'ANTHROPIC_API_KEY not configured. Add it in your Vercel environment variables.' },
        { status: 500 }
      )
    }

    const prompt = `You are a nutrition assistant for a specific person:
- 34-year-old male, 5'10", 85kg, goal: lose fat and build muscle (especially abs)
- Eating window: 12pm–7pm (intermittent fasting)
- Lives in Dubai — loves Indian food, Korean BBQ, Dave's Hot Chicken, sushi (NO seafood — chicken/beef rolls only), hotpot
- Easy home options: Greek yogurt bowls, protein shakes (water only), Arabic protein bread + smoked turkey + mustard
- Hates seafood and most vegetables
- Loves dessert — always welcome healthy swaps
- Does NOT cook

They have ${remainingCalories} calories and ${remainingProtein}g protein remaining today.

Suggest exactly 3 practical meal ideas that fit. Be specific and realistic for Dubai. Focus on high protein.
Return ONLY a JSON array, no markdown, no explanation:
[{"name":"...", "calories":0, "protein":0, "carbs":0, "fat":0, "why":"1 sentence reason"}]`

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 600,
        messages: [{ role: 'user', content: prompt }],
      }),
    })

    const data = await res.json()
    const text = data.content?.[0]?.text?.trim() || '[]'

    // Strip any markdown fences just in case
    const clean = text.replace(/```json|```/g, '').trim()
    const suggestions = JSON.parse(clean)
    return NextResponse.json({ suggestions })
  } catch (err) {
    console.error('AI route error:', err)
    return NextResponse.json(
      { error: 'Failed to get suggestions', suggestions: [] },
      { status: 500 }
    )
  }
}
