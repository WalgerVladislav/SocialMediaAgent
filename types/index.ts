export interface ProfileInsights {
  tone: string;
  audienceInterests: string[];
  engagementPatterns: {
    bestPostingTimes: string[];
    averageLikes: number;
    averageComments: number;
  };
}

export interface CompetitorTrends {
  topStyles: string[];
  popularHashtags: string[];
  commonColors: string[];
}

export interface GeneratedContent {
  generatedImageBase64: string;
  caption: string;
  hashtags: string[];
}

export interface ProjectData {
  imageFile?: File;
  imageBase64?: string;
  niche: string;
  profileUrl?: string;
  style: string;
  textOverlay: {
    enabled: boolean;
    text?: string;
  };
  profileInsights?: ProfileInsights;
  competitorTrends?: CompetitorTrends;
  generatedContent?: GeneratedContent;
}

export type StyleOption = 'minimalistic' | 'colorful' | 'cinematic' | 'cartoon' | 'retro';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}