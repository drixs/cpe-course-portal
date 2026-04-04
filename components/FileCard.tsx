"use client"

import { CourseFile } from "@/app/data/files"

interface FileCardProps {
  file: CourseFile
  onClick: () => void
}

export function FileCard({ file, onClick }: FileCardProps) {
  return (
    <button
      onClick={onClick}
      className="group w-full flex flex-col border border-[#262626] bg-[#0A0A0A] p-4 text-left transition-all hover:border-[#333333] hover:bg-[#1a1a1a]"
      style={{ gap: '10px', borderRadius: '8px', borderWidth: '0.5px' }}
    >
      <p className="line-clamp-1 text-[#f0f0f0]" style={{ fontSize: '15px' }}>
        {file.fileName}
      </p>
      <div className="flex items-center justify-between text-[#4D4D4D]" style={{ fontSize: '14px' }}>
        <span>{file.size}</span>
        <span className="flex-shrink-0">{file.fileType.toUpperCase()}</span>
      </div>
    </button>
  )
}
