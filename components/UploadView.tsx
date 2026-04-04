'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { IconEye, IconEyeOff, IconTrash } from '@tabler/icons-react';
import styles from './UploadView.module.css';

interface UploadViewProps {
  onUpload: (files: File[], password: string) => Promise<void>;
  isUploading: boolean;
  error: string | null;
  courseCode?: string;
}

export function UploadView({
  onUpload,
  isUploading,
  error,
  courseCode,
}: UploadViewProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clear files and password after successful upload
  useEffect(() => {
    if (!isUploading && files.length > 0 && !error) {
      setFiles([]);
      setPassword('');
    }
  }, [isUploading, error]);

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

      // Check for duplicates
      const isDuplicate = files.some((f) => f.name === selectedFile.name);
      if (isDuplicate) {
        return;
      }

      // Add file to staged list
      setFiles((prev) => [...prev, selectedFile]);
    }

    // Reset input so same file can be selected again
    e.target.value = '';
  };

  const handleDeleteFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length > 0 && password && !isUploading) {
      await onUpload(files, password);
      // Clear files after successful upload (handled by parent)
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-5 flex flex-col gap-1" style={{ borderBottom: '0.5px solid #262626' }}>
        <p style={{ fontSize: '16px', color: '#ffffff', lineHeight: '130%' }}>
          Upload Course Files to {courseCode || 'Course'}
        </p>
        <p style={{ fontSize: '13px', color: '#5D5D5D' }}>Add files to this course</p>
      </div>

      <div className="flex flex-col gap-4 p-4 flex-1 overflow-hidden">

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1 overflow-hidden">
        {/* File Input - Hidden */}
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          disabled={isUploading}
          accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.zip"
          className="hidden"
        />

        {/* File List Section */}
        <div>
          {/* File Header */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-normal text-[#888888]">File</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="text-xs h-8 px-3 bg-[#1c1c1c] border-[#2a2a2a] hover:bg-[#2a2a2a] text-[#f0f0f0]"
            >
              Add File
            </Button>
          </div>

          {/* File List - Scrollable Container */}
          <div className={`${styles.scrollableContainer} overflow-y-auto border border-[#262626] rounded-lg p-2`} style={{ maxHeight: '264px' }}>
            <div className="space-y-2">
              {files.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-xs text-[#555555]">No files selected</p>
                </div>
              ) : (
                files.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-[#2a2a2a] border border-[#262626] rounded-lg overflow-hidden"
                    style={{ height: '61px' }}
                  >
                    {/* File Info */}
                    <div className="flex-1 min-w-0 mr-3 overflow-hidden">
                      <p className="text-sm font-medium text-[#f0f0f0] truncate overflow-ellipsis">
                        {file.name}
                      </p>
                      <p className="text-xs font-normal text-[#888888] mt-1">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>

                    {/* Delete Button */}
                    <button
                      type="button"
                      onClick={() => handleDeleteFile(index)}
                      disabled={isUploading}
                      className="flex-shrink-0 p-1 text-[#888888] hover:text-[#f0f0f0] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      aria-label="Delete file"
                    >
                      <IconTrash className="h-6 w-6" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-3 bg-red-900/20 border border-red-700/50 rounded">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {/* Password Section */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-normal text-[#888888]">Password</label>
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
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#888888] hover:text-[#f0f0f0] disabled:opacity-50"
            >
              {showPassword ? (
                <IconEyeOff className="h-4 w-4" />
              ) : (
                <IconEye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isUploading || files.length === 0 || !password}
          className="w-full text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          style={{
            backgroundColor: '#042BCA',
          }}
        >
          {isUploading ? 'Uploading...' : 'Upload'}
        </Button>
      </form>
      </div>
    </div>
  );
}
