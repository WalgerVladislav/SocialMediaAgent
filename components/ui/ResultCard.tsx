'use client';

import { motion } from 'framer-motion';
import { Download, Share } from 'lucide-react';
import { Button } from './Button';
import { downloadImage } from '@/lib/utils/image';

interface ResultCardProps {
  imageBase64: string;
  title: string;
  className?: string;
}

export function ResultCard({ imageBase64, title, className }: ResultCardProps) {
  const handleDownload = () => {
    downloadImage(imageBase64, `viral-image-${Date.now()}.png`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`bg-white rounded-xl shadow-lg overflow-hidden ${className}`}
    >
      <div className="relative">
        <img
          src={`data:image/png;base64,${imageBase64}`}
          alt={title}
          className="w-full h-64 sm:h-80 object-cover"
        />
        <div className="absolute top-4 right-4 flex space-x-2">
          <Button
            size="sm"
            onClick={handleDownload}
            className="bg-white/90 text-gray-900 hover:bg-white"
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600">
          Right-click and save, or use the download button above
        </p>
      </div>
    </motion.div>
  );
}