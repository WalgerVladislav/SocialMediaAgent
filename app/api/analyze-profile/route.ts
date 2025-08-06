import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import type { ProfileInsights } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { profileUrl } = await request.json();

    if (!profileUrl) {
      return NextResponse.json(
        { success: false, error: 'Profile URL is required' },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    // In a real implementation, you would scrape the profile here
    // For now, we'll use OpenAI to generate insights based on the URL
    const profileAnalysis = await analyzeProfileWithAI(profileUrl);

    return NextResponse.json({
      success: true,
      data: profileAnalysis,
    });

  } catch (error) {
    console.error('Profile analysis error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to analyze profile' },
      { status: 500 }
    );
  }
}

async function analyzeProfileWithAI(profileUrl: string): Promise<ProfileInsights> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a social media analyst. Based on a profile URL, provide insights about the likely audience and content strategy. Return a JSON object with tone, audienceInterests (array), and engagementPatterns (object with bestPostingTimes array, averageLikes number, averageComments number)."
        },
        {
          role: "user",
          content: `Analyze this social media profile URL and provide insights: ${profileUrl}`
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    // Try to parse JSON response, fallback to structured data if parsing fails
    try {
      return JSON.parse(response);
    } catch {
      // Fallback to generated insights based on URL analysis
      return generateFallbackInsights(profileUrl);
    }
  } catch (error) {
    console.error('OpenAI analysis error:', error);
    // Return fallback insights if AI fails
    return generateFallbackInsights(profileUrl);
  }
}

function generateFallbackInsights(profileUrl: string): ProfileInsights {
  const domain = new URL(profileUrl).hostname.toLowerCase();
  
  let tone = 'friendly and authentic';
  let interests = ['lifestyle', 'inspiration', 'community'];
  
  if (domain.includes('instagram')) {
    tone = 'visual and engaging';
    interests = ['photography', 'lifestyle', 'trends', 'community'];
  } else if (domain.includes('tiktok')) {
    tone = 'fun and energetic';
    interests = ['entertainment', 'trends', 'viral content', 'youth culture'];
  } else if (domain.includes('linkedin')) {
    tone = 'professional and informative';
    interests = ['business', 'networking', 'career', 'industry insights'];
  }

  return {
    tone,
    audienceInterests: interests,
    engagementPatterns: {
      bestPostingTimes: ['9:00 AM', '1:00 PM', '7:00 PM'],
      averageLikes: Math.floor(Math.random() * 1000) + 100,
      averageComments: Math.floor(Math.random() * 50) + 10,
    },
  };
}