'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { courses } from '@/app/data/courses';

interface UploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UploadModal({ open, onOpenChange }: UploadModalProps) {
  const [password, setPassword] = useState('');
  const [courseId, setCourseId] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [customFileName, setCustomFileName] = useState('');
  const [description, setDescription] = useState('');
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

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

    if (!password || !courseId || !file) {
      setError('Please fill in all required fields');
      return;
    }

    setUploading(true);
    setError(null);
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append('password', password);
      formData.append('courseId', courseId);
      formData.append('file', file);
      if (customFileName) formData.append('customFileName', customFileName);
      if (description) formData.append('description', description);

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
              setCourseId('');
              setFile(null);
              setCustomFileName('');
              setDescription('');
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
            Add files to a course. Only instructors can upload.
          </DialogDescription>
        </DialogHeader>

        {success ? (
          <div className="py-8 text-center">
            <p className="text-green-500 font-semibold mb-2">✓ File uploaded successfully!</p>
            <p className="text-[#888888] text-sm">The file will appear in the course grid shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleUpload} className="space-y-4">
            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#f0f0f0] mb-2">
                Password *
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                disabled={uploading}
                className="w-full px-3 py-2 bg-[#1c1c1c] border border-[#2a2a2a] rounded text-[#f0f0f0] placeholder-[#555555] focus:outline-none focus:border-[#3a3a3a]"
              />
            </div>

            {/* Course Selection */}
            <div>
              <label className="block text-sm font-medium text-[#f0f0f0] mb-2">
                Course *
              </label>
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                disabled={uploading}
                className="w-full px-3 py-2 bg-[#1c1c1c] border border-[#2a2a2a] rounded text-[#f0f0f0] focus:outline-none focus:border-[#3a3a3a]"
              >
                <option value="">Select a course</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.code} - {course.title}
                  </option>
                ))}
              </select>
            </div>

            {/* File Input */}
            <div>
              <label className="block text-sm font-medium text-[#f0f0f0] mb-2">
                File *
              </label>
              <input
                type="file"
                onChange={handleFileChange}
                disabled={uploading}
                accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.zip"
                className="w-full px-3 py-2 bg-[#1c1c1c] border border-[#2a2a2a] rounded text-[#f0f0f0] focus:outline-none focus:border-[#3a3a3a]"
              />
              {file && (
                <p className="text-xs text-[#888888] mt-1">
                  {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              )}
            </div>

            {/* Custom File Name (Optional) */}
            <div>
              <label className="block text-sm font-medium text-[#f0f0f0] mb-2">
                Custom filename (optional)
              </label>
              <input
                type="text"
                value={customFileName}
                onChange={(e) => setCustomFileName(e.target.value)}
                placeholder="Leave blank to use original filename"
                disabled={uploading}
                className="w-full px-3 py-2 bg-[#1c1c1c] border border-[#2a2a2a] rounded text-[#f0f0f0] placeholder-[#555555] focus:outline-none focus:border-[#3a3a3a]"
              />
            </div>

            {/* Description (Optional) */}
            <div>
              <label className="block text-sm font-medium text-[#f0f0f0] mb-2">
                Description (optional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add a brief description"
                disabled={uploading}
                rows={3}
                className="w-full px-3 py-2 bg-[#1c1c1c] border border-[#2a2a2a] rounded text-[#f0f0f0] placeholder-[#555555] focus:outline-none focus:border-[#3a3a3a]"
              />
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
