'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { Button } from './Button';

interface CaptionBoxProps {
  caption: string;
  className?: string;
}

export function CaptionBox({ caption, className }: CaptionBoxProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy text: ', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-xl shadow-lg p-6 ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Your Viral Caption</h3>
        <Button
          size="sm"
          variant="outline"
          onClick={copyToClipboard}
          className={copied ? 'bg-green-50 border-green-500 text-green-700' : ''}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </>
          )}
        </Button>
      </div>
      
      <div className="bg-gray-50 rounded-lg p-4">
        <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
          {caption}
        </p>
      </div>
    </motion.div>
  );
}