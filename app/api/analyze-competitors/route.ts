import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import type { CompetitorTrends } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { niche } = await request.json();

    if (!niche) {
      return NextResponse.json(
        { success: false, error: 'Niche is required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    const competitorTrends = await analyzeCompetitorsWithAI(niche);

    return NextResponse.json({
      success: true,
      data: competitorTrends,
    });

  } catch (error) {
    console.error('Competitor analysis error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to analyze competitors' },
      { status: 500 }
    );
  }
}

async function analyzeCompetitorsWithAI(niche: string): Promise<CompetitorTrends> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a social media trend analyst. Analyze trending styles, hashtags, and colors for a given niche. Return a JSON object with topStyles (array), popularHashtags (array of 10-15 hashtags), and commonColors (array of hex colors)."
        },
        {
          role: "user",
          content: `Analyze current trends in the ${niche} niche for social media content. What are the top visual styles, most popular hashtags, and common color schemes being used?`
        }
      ],
      temperature: 0.7,
      max_tokens: 600,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    try {
      return JSON.parse(response);
    } catch {
      return generateFallbackTrends(niche);
    }
  } catch (error) {
    console.error('OpenAI competitor analysis error:', error);
    return generateFallbackTrends(niche);
  }
}

function generateFallbackTrends(niche: string): CompetitorTrends {
  const nicheData: Record<string, CompetitorTrends> = {
    fitness: {
      topStyles: ['high-contrast', 'action-shots', 'before-after'],
      popularHashtags: ['fitness', 'workout', 'gym', 'health', 'motivation', 'fitlife', 'training', 'bodybuilding', 'cardio', 'strength', 'wellness', 'exercise', 'muscle', 'gains', 'transformation'],
      commonColors: ['#FF6B35', '#2E86AB', '#A23B72', '#F18F01', '#C73E1D'],
    },
    food: {
      topStyles: ['overhead-shots', 'close-up', 'natural-lighting'],
      popularHashtags: ['food', 'foodie', 'recipe', 'cooking', 'delicious', 'yummy', 'instafood', 'homemade', 'chef', 'cuisine', 'foodporn', 'tasty', 'dinner', 'lunch', 'breakfast'],
      commonColors: ['#FF8C42', '#6D9DC5', '#80DED9', '#F4A261', '#E76F51'],
    },
    travel: {
      topStyles: ['landscape', 'golden-hour', 'adventure'],
      popularHashtags: ['travel', 'wanderlust', 'explore', 'adventure', 'vacation', 'travelphotography', 'backpacking', 'culture', 'discover', 'journey', 'traveling', 'trip', 'holiday', 'tourism', 'wanderer'],
      commonColors: ['#264653', '#2A9D8F', '#E9C46A', '#F4A261', '#E76F51'],
    },
    fashion: {
      topStyles: ['editorial', 'street-style', 'minimalist'],
      popularHashtags: ['fashion', 'style', 'ootd', 'outfit', 'trendy', 'fashionista', 'styleinspo', 'look', 'wear', 'fashionblogger', 'clothing', 'designer', 'trend', 'chic', 'stylish'],
      commonColors: ['#E63946', '#F77F00', '#FCBF49', '#003566', '#0D1B2A'],
    },
  };

  const lowerNiche = niche.toLowerCase();
  for (const [key, data] of Object.entries(nicheData)) {
    if (lowerNiche.includes(key)) {
      return data;
    }
  }

  // Default fallback
  return {
    topStyles: ['minimalist', 'colorful', 'natural'],
    popularHashtags: ['lifestyle', 'inspiration', 'daily', 'motivation', 'life', 'growth', 'mindset', 'success', 'goals', 'positivity', 'wellness', 'selfcare', 'mindfulness', 'balance', 'happiness'],
    commonColors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'],
  };
}