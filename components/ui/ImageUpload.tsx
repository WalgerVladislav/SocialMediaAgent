'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { validateImageFile } from '@/lib/utils/image';
import { cn } from '@/lib/utils';

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  selectedImage?: File;
  error?: string;
  className?: string;
}

export function ImageUpload({ onImageSelect, selectedImage, error, className }: ImageUploadProps) {
  const [preview, setPreview] = useState<string>('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const validationError = validateImageFile(file);
    if (validationError) return;

    onImageSelect(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const clearImage = () => {
    setPreview('');
    onImageSelect(null as any);
  };

  return (
    <div className={cn('w-full', className)}>
      <AnimatePresence mode="wait">
        {!selectedImage ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div
              {...getRootProps()}
              className={cn(
                'relative cursor-pointer rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center transition-all hover:border-blue-500 hover:bg-blue-50',
                isDragActive && 'border-blue-500 bg-blue-50',
                error && 'border-red-500 bg-red-50'
              )}
            >
              <input {...getInputProps()} />
              <motion.div
                animate={{ y: isDragActive ? -5 : 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center justify-center space-y-4"
              >
                <div className="rounded-full bg-white p-6 shadow-sm">
                  <Upload className="h-8 w-8 text-blue-500" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {isDragActive ? 'Drop your image here' : 'Upload your image'}
                  </p>
                  <p className="text-sm text-gray-500">
                    Drag and drop or click to select • Max 10MB
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    Supports JPEG, PNG, WebP
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-xl bg-gray-100">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="h-64 w-full object-cover"
                />
              ) : (
                <div className="flex h-64 items-center justify-center">
                  <ImageIcon className="h-12 w-12 text-gray-400" />
                </div>
              )}
              <button
                onClick={clearImage}
                className="absolute right-2 top-2 rounded-full bg-white p-2 shadow-lg hover:bg-gray-50"
              >
                <X className="h-4 w-4 text-gray-600" />
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {selectedImage?.name}
                </p>
                <p className="text-xs text-gray-500">
                  {selectedImage && (selectedImage.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-red-600"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}