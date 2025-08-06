'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Hash } from 'lucide-react';
import { Button } from './Button';

interface HashtagBoxProps {
  hashtags: string[];
  className?: string;
}

export function HashtagBox({ hashtags, className }: HashtagBoxProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      const hashtagText = hashtags.map(tag => `#${tag}`).join(' ');
      await navigator.clipboard.writeText(hashtagText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy hashtags: ', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-xl shadow-lg p-6 ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Trending Hashtags</h3>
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
              Copy All
            </>
          )}
        </Button>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {hashtags.map((hashtag, index) => (
          <motion.span
            key={hashtag}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium"
          >
            <Hash className="w-3 h-3 mr-1" />
            {hashtag}
          </motion.span>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-600 mb-2">Copy-ready format:</p>
        <p className="text-sm text-gray-800 font-mono">
          {hashtags.map(tag => `#${tag}`).join(' ')}
        </p>
      </div>
    </motion.div>
  );
}