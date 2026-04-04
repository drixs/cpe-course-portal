'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

interface UploadViewProps {
  onUpload: (file: File, password: string) => Promise<void>;
  isUploading: boolean;
  error: string | null;
}

export function UploadView({
  onUpload,
  isUploading,
  error,
}: UploadViewProps) {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Validate file size (500MB)
      if (selectedFile.size > 500 * 1024 * 1024) {
        return;
      }

      // Validate file type
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'image/jpeg',
        'image/png',
        'application/zip',
      ];

      if (!allowedTypes.includes(selectedFile.type)) {
        return;
      }

      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (file && password && !isUploading) {
      await onUpload(file, password);
    }
  };

  return (
    <div className="flex flex-col gap-4 p-4">
      <div>
        <p className="text-sm text-[#888888] mb-4">Add files to this course</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* File Input */}
        <div>
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            disabled={isUploading}
            accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.zip"
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="w-full justify-between text-[#888888] bg-[#1c1c1c] border-[#2a2a2a] hover:bg-[#1c1c1c]"
          >
            <span className="text-left">{file ? file.name : 'Select a file...'}</span>
            <span className="text-xs text-[#888888]">Choose File</span>
          </Button>
          {file && (
            <p className="text-xs text-[#888888] mt-2">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-3 bg-red-900/20 border border-red-700/50 rounded">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {/* Password Field */}
        <div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={isUploading}
              className="w-full px-3 py-2 pr-10 bg-[#1c1c1c] border border-[#2a2a2a] rounded text-[#f0f0f0] placeholder-[#555555] focus:outline-none focus:border-[#3a3a3a]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isUploading}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#888888] hover:text-[#f0f0f0]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isUploading || !file || !password}
          className="w-full bg-[#f0f0f0] text-[#111111] hover:bg-[#d0d0d0] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? 'Uploading...' : 'Upload'}
        </Button>
      </form>
    </div>
  );
}
