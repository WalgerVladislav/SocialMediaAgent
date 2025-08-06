import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { profileInsights, competitorTrends, niche } = await request.json();

    if (!competitorTrends || !niche) {
      return NextResponse.json(
        { success: false, error: 'Competitor trends and niche are required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    const { caption, hashtags } = await generateViralContentWithAI(
      niche,
      profileInsights,
      competitorTrends
    );

    return NextResponse.json({
      success: true,
      data: {
        caption,
        hashtags,
      },
    });

  } catch (error) {
    console.error('Caption generation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate caption' },
      { status: 500 }
    );
  }
}

async function generateViralContentWithAI(
  niche: string,
  profileInsights?: any,
  competitorTrends?: any
): Promise<{ caption: string; hashtags: string[] }> {
  try {
    const systemPrompt = `You are a viral social media content creator and copywriter. Create engaging captions and hashtags that drive maximum engagement.

Guidelines:
- Write in a ${profileInsights?.tone || 'friendly and authentic'} tone
- Include emotional hooks and calls-to-action
- Use line breaks for readability
- Make it shareable and relatable
- Include relevant emojis naturally
- Keep captions between 100-200 words

Return a JSON object with:
- caption: string (the full caption text)
- hashtags: array of 10-15 relevant hashtags (without # symbols)`;

    const userPrompt = `Create viral social media content for the ${niche} niche.

${profileInsights ? `Profile insights: ${JSON.stringify(profileInsights)}` : ''}

${competitorTrends ? `Trending hashtags in this niche: ${competitorTrends.popularHashtags?.join(', ')}` : ''}

Create a caption that will get maximum engagement and go viral.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.8,
      max_tokens: 800,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    try {
      const parsed = JSON.parse(response);
      return {
        caption: parsed.caption,
        hashtags: parsed.hashtags || []
      };
    } catch {
      // Fallback if JSON parsing fails
      return generateFallbackContent(niche, competitorTrends);
    }

  } catch (error) {
    console.error('OpenAI caption generation error:', error);
    return generateFallbackContent(niche, competitorTrends);
  }
}

function generateFallbackContent(niche: string, competitorTrends?: any): { caption: string; hashtags: string[] } {
  const templates: Record<string, string> = {
    fitness: "💪 Every rep counts, every day matters! This transformation didn't happen overnight, but consistency made it possible.\n\nWhat's your fitness goal for this week? Drop it in the comments and let's crush it together! 🔥",
    food: "🍽️ Food is love made visible! This dish brings together all my favorite flavors in perfect harmony.\n\nThere's something magical about creating something delicious from simple ingredients. What's your comfort food? ✨",
    travel: "✈️ Wanderlust mode: ACTIVATED! Sometimes you need to get lost to find yourself.\n\nEvery journey teaches us something new about the world and ourselves. Where's your next adventure taking you? 🌍",
    fashion: "💫 Style is a way to say who you are without having to speak! Today's look is all about confidence and self-expression.\n\nFashion fades, but style is eternal. What's your signature style? Tell me in the comments! ✨",
    lifestyle: "🌟 Life is a collection of moments—make them count! Today's reminder: slow down and appreciate the little things.\n\nSometimes the most ordinary days create the most extraordinary memories. What moment made you smile today? ✨"
  };

  const lowerNiche = niche.toLowerCase();
  let caption = templates.lifestyle; // default

  for (const [key, template] of Object.entries(templates)) {
    if (lowerNiche.includes(key)) {
      caption = template;
      break;
    }
  }

  const hashtags = competitorTrends?.popularHashtags?.slice(0, 12) || [
    'lifestyle', 'inspiration', 'daily', 'motivation', 'life', 'growth',
    'mindset', 'success', 'goals', 'positivity', 'wellness', 'selfcare'
  ];

  return { caption, hashtags };
}