'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Dropdown } from '@/components/ui/Dropdown';
import { ToggleInput } from '@/components/ui/ToggleInput';
import { TextInput } from '@/components/ui/TextInput';
import { Button } from '@/components/ui/Button';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { STYLE_OPTIONS, PROCESSING_STEPS } from '@/lib/constants';
import { convertFileToBase64 } from '@/lib/utils/image';
import type { ProjectData } from '@/types';

export default function QuestionsPage() {
  const router = useRouter();
  const [projectData, setProjectData] = useState<ProjectData | null>(null);
  const [formData, setFormData] = useState({
    style: '',
    textOverlay: {
      enabled: false,
      text: ''
    }
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const savedData = localStorage.getItem('projectData');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setProjectData(parsed);
    } else {
      router.push('/upload');
    }
  }, [router]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.style) {
      newErrors.style = 'Please select a style for your image';
    }

    if (formData.textOverlay.enabled && !formData.textOverlay.text?.trim()) {
      newErrors.textOverlay = 'Please enter text for the overlay';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const processContent = async () => {
    if (!projectData) return;
    
    try {
      setIsProcessing(true);
      setCurrentStep(0);

      let profileInsights = null;
      
      // Step 1: Analyze profile (if URL provided)
      if (projectData.profileUrl) {
        const profileResponse = await fetch('/api/analyze-profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profileUrl: projectData.profileUrl })
        });
        
        if (!profileResponse.ok) {
          const errorText = await profileResponse.text();
          throw new Error(`Profile analysis failed (${profileResponse.status}): ${errorText}`);
        }
        
        const profileResult = await profileResponse.json();
        if (profileResult.success) {
          profileInsights = profileResult.data;
        }
      }
      setCurrentStep(1);

      // Step 2: Analyze competitors
      const competitorResponse = await fetch('/api/analyze-competitors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche: projectData.niche })
      });
      
      if (!competitorResponse.ok) {
        const errorText = await competitorResponse.text();
        throw new Error(`Competitor analysis failed (${competitorResponse.status}): ${errorText}`);
      }
      
      const competitorResult = await competitorResponse.json();
      if (!competitorResult.success) throw new Error('Competitor analysis failed');
      setCurrentStep(2);

      // Step 3: Generate enhanced image
      const imageBase64 = await convertFileToBase64(projectData.imageFile!);
      const imageResponse = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          style: formData.style,
          textOverlay: formData.textOverlay
        })
      });
      
      if (!imageResponse.ok) {
        const errorText = await imageResponse.text();
        throw new Error(`Image generation failed (${imageResponse.status}): ${errorText}`);
      }
      
      const imageResult = await imageResponse.json();
      if (!imageResult.success) throw new Error('Image generation failed');
      setCurrentStep(3);

      // Step 4: Generate caption and hashtags
      const captionResponse = await fetch('/api/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profileInsights,
          competitorTrends: competitorResult.data,
          niche: projectData.niche
        })
      });
      
      if (!captionResponse.ok) {
        const errorText = await captionResponse.text();
        throw new Error(`Caption generation failed (${captionResponse.status}): ${errorText}`);
      }
      
      const captionResult = await captionResponse.json();
      if (!captionResult.success) throw new Error('Caption generation failed');

      // Save complete project data
      const completeData = {
        ...projectData,
        ...formData,
        profileInsights,
        competitorTrends: competitorResult.data,
        generatedContent: {
          generatedImageBase64: imageResult.data.generatedImageBase64,
          caption: captionResult.data.caption,
          hashtags: captionResult.data.hashtags
        }
      };

      localStorage.setItem('projectResults', JSON.stringify(completeData));
      router.push('/results');

    } catch (error) {
      console.error('Processing error:', error);
      setIsProcessing(false);
      // Handle error - show error message
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      await processContent();
    }
  };

  if (!projectData) return null;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/upload')}
              className="mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Upload
            </Button>
            
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Customize Your Content
            </h1>
            <p className="text-lg text-gray-600">
              Choose how you want to enhance your image and generate viral content.
            </p>
          </motion.div>

          {/* Configuration Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Style Selection */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Choose Your Style
                </h3>
                <Dropdown
                  label="Image Style"
                  options={STYLE_OPTIONS}
                  value={formData.style}
                  onChange={(value) => setFormData({ ...formData, style: value })}
                  placeholder="Select a visual style"
                  error={errors.style}
                />
              </div>

              {/* Text Overlay Options */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Text Overlay
                </h3>
                <div className="space-y-4">
                  <ToggleInput
                    checked={formData.textOverlay.enabled}
                    onChange={(enabled) => setFormData({
                      ...formData,
                      textOverlay: { ...formData.textOverlay, enabled }
                    })}
                    label="Add text overlay to your image"
                    description="We'll add engaging text directly onto your image"
                  />
                  
                  {formData.textOverlay.enabled && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <TextInput
                        label="Overlay Text"
                        placeholder="Enter the text you want to appear on your image"
                        value={formData.textOverlay.text}
                        onChange={(e) => setFormData({
                          ...formData,
                          textOverlay: { ...formData.textOverlay, text: e.target.value }
                        })}
                        error={errors.textOverlay}
                        helperText="Keep it short and punchy for maximum impact"
                      />
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end pt-6">
                <Button
                  type="submit"
                  size="lg"
                  className="min-w-[200px]"
                  loading={isProcessing}
                >
                  {isProcessing ? 'Processing...' : 'Generate Content'}
                  {!isProcessing && <ArrowRight className="w-4 h-4 ml-2" />}
                </Button>
              </div>
            </form>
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
            <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
          </motion.div>
        </div>
      </div>

      {/* Loading Screen Overlay */}
      <LoadingScreen
        isVisible={isProcessing}
        currentStep={currentStep}
        steps={PROCESSING_STEPS}
      />
    </>
  );
}