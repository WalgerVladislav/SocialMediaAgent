# 🚀 Viral Image Generator

A comprehensive social media viral image generator web application that analyzes user profiles, competitor trends, and generates AI-enhanced images with viral-ready captions.

## ✨ Features

- **AI-Powered Image Enhancement**: Transform images using OpenAI DALL-E and Stable Diffusion APIs
- **Profile Analysis**: Analyze social media profiles for audience insights and personalization
- **Competitor Research**: Automatically discover trending styles and hashtags in your niche
- **Viral Caption Generation**: Create engaging captions optimized for social media engagement
- **Real-time Processing**: Beautiful loading states with step-by-step progress indicators
- **Download & Share**: One-click download and copy-to-clipboard functionality
- **Responsive Design**: Mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience

## 🛠️ Tech Stack

- **Frontend**: Next.js 14+ with App Router, TypeScript
- **Styling**: TailwindCSS with custom design system
- **Animations**: Framer Motion
- **AI Integration**: OpenAI GPT-4, DALL-E, Stable Diffusion
- **Web Scraping**: Puppeteer for social media analysis
- **File Handling**: React Dropzone for image uploads
- **State Management**: React hooks with localStorage persistence

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key
- Replicate API token (optional, for additional AI models)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd viral-image-generator
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your API keys:
```bash
OPENAI_API_KEY=your_openai_api_key_here
REPLICATE_API_TOKEN=your_replicate_api_token_here
NEXT_PUBLIC_APP_URL=https://your-app-name.vercel.app
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment to Vercel

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy to Vercel**
```bash
vercel
```

3. **Set Environment Variables**
In your Vercel dashboard, add these environment variables:
- `OPENAI_API_KEY`: Your OpenAI API key
- `REPLICATE_API_TOKEN`: Your Replicate API token (optional)
- `NEXT_PUBLIC_APP_URL`: Your Vercel app URL

4. **Redeploy**
```bash
vercel --prod
```

## 📱 User Journey

1. **Landing Page**: Hero section with compelling value proposition
2. **Upload**: Drag-and-drop image upload with niche and profile URL input
3. **Configuration**: Style selection and text overlay options
4. **Processing**: Real-time progress with animated loading states
5. **Results**: Enhanced image with viral caption and trending hashtags

## 🔧 API Endpoints

### POST /api/analyze-profile
Analyzes social media profiles for audience insights.
```typescript
Request: { profileUrl: string }
Response: { success: boolean, data: ProfileInsights }
```

### POST /api/analyze-competitors
Discovers trending styles and hashtags in the specified niche.
```typescript
Request: { niche: string }
Response: { success: boolean, data: CompetitorTrends }
```

### POST /api/generate-image
Enhances images using AI with style and text overlay options.
```typescript
Request: { imageBase64: string, style: string, textOverlay: object }
Response: { success: boolean, data: { generatedImageBase64: string } }
```

### POST /api/generate-caption
Creates viral captions and hashtags based on analysis.
```typescript
Request: { profileInsights?: object, competitorTrends: object, niche: string }
Response: { success: boolean, data: { caption: string, hashtags: string[] } }
```

## 🎨 Design System

- **Colors**: Primary blue (#3B82F6), secondary purple (#8B5CF6), accent orange (#F97316)
- **Typography**: Inter font with responsive sizing
- **Spacing**: 8px grid system with consistent margins and padding
- **Animations**: Subtle micro-interactions using Framer Motion
- **Components**: Reusable UI components with consistent styling

## 🔒 Security & Performance

- Input validation and sanitization
- Error boundaries for graceful error handling
- Image optimization and lazy loading
- API rate limiting and error handling
- TypeScript for type safety
- Responsive design with mobile optimization

## 📦 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── upload/            # Upload page
│   ├── questions/         # Configuration page
│   ├── results/           # Results page
│   └── page.tsx           # Landing page
├── components/
│   └── ui/                # Reusable UI components
├── lib/
│   ├── constants.ts       # App constants
│   └── utils/             # Utility functions
└── types/
    └── index.ts           # TypeScript definitions
```

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
```bash
npx vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload the `out` folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- Create an [issue](../../issues) for bug reports or feature requests
- Check the [documentation](README.md) for setup and usage instructions
- Review [API documentation](#-api-endpoints) for integration details

## 🔮 Future Enhancements

- [ ] Video content generation
- [ ] Multi-platform optimization (Instagram, TikTok, Twitter)
- [ ] Advanced analytics dashboard
- [ ] Team collaboration features
- [ ] Content scheduling integration
- [ ] A/B testing for captions
- [ ] Brand voice customization
- [ ] Bulk processing capabilities

---

**Made with ❤️ using Next.js, TailwindCSS, and AI**