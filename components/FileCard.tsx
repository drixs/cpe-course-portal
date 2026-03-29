"use client"

import { CourseFile } from "@/app/data/files"
import { Badge } from "@/components/ui/badge"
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
      return <FileText className="h-8 w-8 text-red-400" />
    case "docx":
      return <FileCode className="h-8 w-8 text-blue-400" />
    case "zip":
      return <Archive className="h-8 w-8 text-yellow-500" />
    case "pptx":
      return <File className="h-8 w-8 text-orange-400" />
    case "png":
    case "jpg":
      return <Image className="h-8 w-8 text-purple-400" />
    case "xlsx":
      return <Sheet className="h-8 w-8 text-green-400" />
    default:
      return <File className="h-8 w-8 text-gray-400" />
  }
}

export function FileCard({ file, onClick }: FileCardProps) {
  return (
    <button
      onClick={onClick}
      className="group flex h-full flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 text-left transition-all hover:border-gray-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div>{getFileIcon(file.fileType)}</div>
        <Badge variant="secondary" className="text-xs uppercase">
          {file.fileType}
        </Badge>
      </div>
      <div className="flex-1">
        <p className="line-clamp-2 text-sm font-medium text-gray-900">
          {file.fileName}
        </p>
      </div>
      <div className="flex flex-col gap-1 text-xs text-gray-500">
        <span>{file.size}</span>
        <span>{file.uploadedDate}</span>
      </div>
    </button>
  )
}
