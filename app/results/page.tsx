'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ResultCard } from '@/components/ui/ResultCard';
import { CaptionBox } from '@/components/ui/CaptionBox';
import { HashtagBox } from '@/components/ui/HashtagBox';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import type { ProjectData } from '@/types';

export default function ResultsPage() {
  const router = useRouter();
  const [projectData, setProjectData] = useState<ProjectData | null>(null);

  useEffect(() => {
    const savedResults = localStorage.getItem('projectResults');
    if (savedResults) {
      const parsed = JSON.parse(savedResults);
      setProjectData(parsed);
    } else {
      router.push('/upload');
    }
  }, [router]);

  const startNewProject = () => {
    localStorage.removeItem('projectData');
    localStorage.removeItem('projectResults');
    router.push('/upload');
  };

  if (!projectData?.generatedContent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your results...</p>
        </div>
      </div>
    );
  }

  const { generatedContent } = projectData;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Your Viral Content is Ready! 🎉
              </h1>
              <p className="text-lg text-gray-600">
                Your AI-enhanced image with viral-ready caption and hashtags.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={startNewProject}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Start New Project
            </Button>
          </div>
        </motion.div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Enhanced Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <ResultCard
              imageBase64={generatedContent.generatedImageBase64}
              title="Your Enhanced Image"
            />
          </motion.div>

          {/* Caption and Hashtags */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <CaptionBox caption={generatedContent.caption} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <HashtagBox hashtags={generatedContent.hashtags} />
            </motion.div>
          </div>
        </div>

        {/* Project Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Niche:</span>
              <p className="text-gray-600 capitalize">{projectData.niche}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Style:</span>
              <p className="text-gray-600 capitalize">{projectData.style}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Text Overlay:</span>
              <p className="text-gray-600">
                {projectData.textOverlay.enabled ? 'Enabled' : 'Disabled'}
              </p>
            </div>
          </div>
          
          {projectData.profileUrl && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <span className="font-medium text-gray-700">Profile Analyzed:</span>
              <p className="text-gray-600 text-xs break-all">{projectData.profileUrl}</p>
            </div>
          )}
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-center text-white"
        >
          <h3 className="text-xl font-semibold mb-4">Ready to Go Viral?</h3>
          <p className="mb-6 opacity-90">
            Your content is optimized for maximum engagement. Post it across your social media platforms and watch your engagement soar!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="outline"
              onClick={startNewProject}
              className="bg-white text-blue-600 hover:bg-gray-100 border-white"
            >
              Create Another
            </Button>
            <Button
              variant="ghost"
              onClick={() => router.push('/')}
              className="text-white border-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </motion.div>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex items-center justify-center space-x-2"
        >
          <div className="w-8 h-2 bg-blue-600 rounded-full"></div>
          <div className="w-8 h-2 bg-blue-600 rounded-full"></div>
          <div className="w-8 h-2 bg-blue-600 rounded-full"></div>
        </motion.div>
      </div>
    </div>
  );
}