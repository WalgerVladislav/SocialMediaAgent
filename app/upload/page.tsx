'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { TextInput } from '@/components/ui/TextInput';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function UploadPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    image: null as File | null,
    niche: '',
    profileUrl: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.image) {
      newErrors.image = 'Please select an image to upload';
    }

    if (!formData.niche.trim()) {
      newErrors.niche = 'Please specify your niche';
    } else if (formData.niche.trim().length < 2) {
      newErrors.niche = 'Niche must be at least 2 characters';
    }

    if (formData.profileUrl && !isValidUrl(formData.profileUrl)) {
      newErrors.profileUrl = 'Please enter a valid URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Store form data in localStorage for persistence across pages
      localStorage.setItem('projectData', JSON.stringify({
        imageFile: formData.image,
        niche: formData.niche,
        profileUrl: formData.profileUrl || undefined
      }));
      
      router.push('/questions');
    }
  };

  return (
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
            onClick={() => router.push('/')}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Upload Your Image
          </h1>
          <p className="text-lg text-gray-600">
            Start by uploading the image you want to transform and tell us about your niche.
          </p>
        </motion.div>

        {/* Upload Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Image Upload */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Choose Your Image
              </h3>
              <ImageUpload
                onImageSelect={(file) => setFormData({ ...formData, image: file })}
                selectedImage={formData.image}
                error={errors.image}
              />
            </div>

            {/* Niche Input */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Tell Us About Your Content
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TextInput
                  label="Your Niche"
                  placeholder="e.g. Fitness, Food, Travel, Fashion..."
                  value={formData.niche}
                  onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                  error={errors.niche}
                  required
                  helperText="This helps us understand your target audience and competition"
                />
                
                <TextInput
                  label="Social Media Profile URL (Optional)"
                  placeholder="https://instagram.com/yourprofile"
                  value={formData.profileUrl}
                  onChange={(e) => setFormData({ ...formData, profileUrl: e.target.value })}
                  error={errors.profileUrl}
                  helperText="We'll analyze your profile to personalize recommendations"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-6">
              <Button
                type="submit"
                size="lg"
                className="min-w-[200px]"
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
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
          <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
          <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
        </motion.div>
      </div>
    </div>
  );
}