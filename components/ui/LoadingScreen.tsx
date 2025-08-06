'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface LoadingScreenProps {
  currentStep: number;
  steps: string[];
  isVisible: boolean;
}

export function LoadingScreen({ currentStep, steps, isVisible }: LoadingScreenProps) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="rounded-xl bg-white p-8 shadow-2xl max-w-md w-full mx-4"
      >
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="mx-auto mb-6 w-16 h-16 flex items-center justify-center rounded-full bg-blue-100"
          >
            <Loader2 className="h-8 w-8 text-blue-600" />
          </motion.div>
          
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Creating Your Viral Content
          </h3>
          
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: index <= currentStep ? 1 : 0.5,
                  x: 0 
                }}
                className="flex items-center space-x-3"
              >
                <div className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium',
                  index < currentStep 
                    ? 'bg-green-100 text-green-600' 
                    : index === currentStep
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-100 text-gray-400'
                )}>
                  {index < currentStep ? '✓' : index + 1}
                </div>
                <span className={cn(
                  'text-sm',
                  index <= currentStep ? 'text-gray-900' : 'text-gray-500'
                )}>
                  {step}
                </span>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-6 bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="bg-blue-600 h-2 rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}