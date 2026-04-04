'use client';

import { useState, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

interface UploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedCourseId: string | null;
  courseCode?: string;
}

export function UploadModal({
  open,
  onOpenChange,
  selectedCourseId,
  courseCode
}: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Validate file size (500MB)
      if (selectedFile.size > 500 * 1024 * 1024) {
        setError('File size exceeds 500MB limit');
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
        setError('File type not supported. Allowed: PDF, DOCX, PPTX, JPG, PNG, ZIP');
        return;
      }

      setFile(selectedFile);
      setError(null);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !file || !selectedCourseId) {
      setError('Please fill in all required fields');
      return;
    }

    setUploading(true);
    setError(null);
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append('password', password);
      formData.append('courseId', selectedCourseId);
      formData.append('file', file);

      const xhr = new XMLHttpRequest();

      // Track upload progress
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = (e.loaded / e.total) * 100;
          setProgress(percentComplete);
        }
      });

      // Handle completion
      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText);
          if (response.success) {
            setSuccess(true);
            // Reset form
            setTimeout(() => {
              setPassword('');
              setFile(null);
              setProgress(0);
              setSuccess(false);
              onOpenChange(false);
              // Refresh page to show new file
              window.location.reload();
            }, 1500);
          } else {
            setError(response.error || 'Upload failed');
          }
        } else {
          const response = JSON.parse(xhr.responseText);
          setError(response.error || 'Upload failed');
        }
        setUploading(false);
      });

      xhr.addEventListener('error', () => {
        setError('Network error. Please check your connection and try again.');
        setUploading(false);
      });

      xhr.open('POST', '/api/upload');
      xhr.send(formData);
    } catch (err) {
      setError('Upload failed. Please try again.');
      setUploading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-[#111111] border-[#2a2a2a]">
        <DialogHeader>
          <DialogTitle className="text-[#f0f0f0]">Upload Course Material</DialogTitle>
          <DialogDescription className="text-[#888888]">
            {courseCode ? `Uploading to ${courseCode}` : 'Select a course first to upload files'}
          </DialogDescription>
        </DialogHeader>

        {!selectedCourseId ? (
          <div className="py-8 text-center">
            <p className="text-[#888888]">Please select a course to upload files.</p>
          </div>
        ) : success ? (
          <div className="py-8 text-center">
            <p className="text-green-500 font-semibold mb-2">✓ File uploaded successfully!</p>
            <p className="text-[#888888] text-sm">The file will appear in the course grid shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleUpload} className="space-y-4">
            {/* File Input */}
            <div>
              <label className="block text-sm font-medium text-[#f0f0f0] mb-2">
                Choose File *
              </label>
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                disabled={uploading}
                accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.zip"
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="w-full justify-start text-[#888888]"
              >
                {file ? file.name : 'Select a file...'}
              </Button>
              {file && (
                <p className="text-xs text-[#888888] mt-2">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              )}
            </div>

            {/* Progress Bar */}
            {uploading && (
              <div>
                <div className="w-full bg-[#1c1c1c] rounded h-2 border border-[#2a2a2a]">
                  <div
                    className="bg-[#f0f0f0] h-full rounded transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-[#888888] mt-1">
                  Uploading... {Math.round(progress)}%
                </p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-900/20 border border-red-700/50 rounded">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#f0f0f0] mb-2">
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  disabled={uploading}
                  className="w-full px-3 py-2 pr-10 bg-[#1c1c1c] border border-[#2a2a2a] rounded text-[#f0f0f0] placeholder-[#555555] focus:outline-none focus:border-[#3a3a3a]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={uploading}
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

            {/* Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={uploading}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={uploading || !file}
                className="flex-1 bg-[#f0f0f0] text-[#111111] hover:bg-[#d0d0d0]"
              >
                {uploading ? 'Uploading...' : 'Upload'}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
