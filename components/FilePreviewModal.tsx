"use client"

import { CourseFile } from "@/app/data/files"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download } from "lucide-react"

interface FilePreviewModalProps {
  file: CourseFile | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function FilePreviewModal({
  file,
  open,
  onOpenChange,
}: FilePreviewModalProps) {
  if (!file) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="break-words text-base">
            {file.fileName}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <div>
              <p className="text-xs font-medium text-[#888888]">File Type</p>
              <Badge variant="secondary" className="mt-1">
                {file.fileType.toUpperCase()}
              </Badge>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#888888]">Size</p>
            <p className="text-sm text-[#f0f0f0]">{file.size}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#888888]">Uploaded</p>
            <p className="text-sm text-[#f0f0f0]">{file.uploadedDate}</p>
          </div>
          <Button
            className="mt-6 w-full gap-2"
            variant="default"
            disabled
          >
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
