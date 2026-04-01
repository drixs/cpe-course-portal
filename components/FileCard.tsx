"use client"

import { CourseFile } from "@/app/data/files"
import {
  FileText,
  File,
  Archive,
  Image,
  Sheet,
  FileCode,
} from "lucide-react"

interface FileCardProps {
  file: CourseFile
  onClick: () => void
}

function getFileIcon(fileType: string) {
  switch (fileType) {
    case "pdf":
      return <FileText className="h-5 w-5 text-[#666666]" />
    case "docx":
      return <FileCode className="h-5 w-5 text-[#666666]" />
    case "zip":
      return <Archive className="h-5 w-5 text-[#666666]" />
    case "pptx":
      return <File className="h-5 w-5 text-[#666666]" />
    case "png":
    case "jpg":
      return <Image className="h-5 w-5 text-[#666666]" />
    case "xlsx":
      return <Sheet className="h-5 w-5 text-[#666666]" />
    default:
      return <File className="h-5 w-5 text-[#666666]" />
  }
}

export function FileCard({ file, onClick }: FileCardProps) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col gap-2 rounded-md border border-[#2a2a2a] bg-[#1c1c1c] p-3 text-left transition-all hover:border-[#333333] hover:bg-[#242424]"
    >
      <div className="flex items-start gap-2">
        <div className="flex-shrink-0">{getFileIcon(file.fileType)}</div>
        <div className="flex-1 min-w-0">
          <p className="line-clamp-1 text-xs font-medium text-[#f0f0f0]">
            {file.fileName}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 text-xs text-[#888888]">
        <span>{file.size}</span>
        <span className="flex-shrink-0">{file.fileType.toUpperCase()}</span>
      </div>
    </button>
  )
}
