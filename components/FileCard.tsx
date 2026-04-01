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
      className="group flex flex-col gap-2 rounded-md border border-[#2a2a2a] bg-[#1c1c1c] p-3 text-left transition-all hover:border-[#333333] hover:bg-[#242424]"
    >
      <p className="line-clamp-1 text-xs font-medium text-[#f0f0f0]">
        {file.fileName}
      </p>
      <div className="flex items-center justify-between gap-2 text-xs text-[#888888]">
        <span>{file.size}</span>
        <span className="flex-shrink-0">{file.fileType.toUpperCase()}</span>
      </div>
    </button>
  )
}
