export const STYLE_OPTIONS: { value: string; label: string; description: string }[] = [
  { value: 'minimalistic', label: 'Minimalistic', description: 'Clean, simple, modern aesthetic' },
  { value: 'colorful', label: 'Colorful', description: 'Vibrant, eye-catching colors' },
  { value: 'cinematic', label: 'Cinematic', description: 'Movie-like, dramatic lighting' },
  { value: 'cartoon', label: 'Cartoon', description: 'Fun, animated style' },
  { value: 'retro', label: 'Retro', description: 'Vintage, nostalgic feel' },
];

export const PROCESSING_STEPS = [
  'Analyzing profile...',
  'Analyzing competitors...',
  'Enhancing image...',
  'Generating caption & hashtags...',
];

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];