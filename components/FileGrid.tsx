"use client"

import { useMemo } from "react"
import { CourseFile } from "@/app/data/files"
import { FileCard } from "@/components/FileCard"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

type FileSortType = "date-newest" | "name-az" | "type" | "size-largest"

interface FileGridProps {
  files: CourseFile[]
  currentSort: FileSortType
  onSortChange: (sort: FileSortType) => void
  onFileClick: (file: CourseFile) => void
}

export function FileGrid({
  files,
  currentSort,
  onSortChange,
  onFileClick,
}: FileGridProps) {
  const sortedFiles = useMemo(() => {
    const sorted = [...files]

    switch (currentSort) {
      case "date-newest":
        return sorted.sort(
          (a, b) =>
            new Date(b.uploadedDate).getTime() -
            new Date(a.uploadedDate).getTime()
        )
      case "name-az":
        return sorted.sort((a, b) => a.fileName.localeCompare(b.fileName))
      case "type":
        return sorted.sort((a, b) => {
          if (a.fileType === b.fileType) {
            return a.fileName.localeCompare(b.fileName)
          }
          return a.fileType.localeCompare(b.fileType)
        })
      case "size-largest":
        return sorted.sort((a, b) => {
          const sizeA = parseInt(a.size)
          const sizeB = parseInt(b.size)
          return sizeB - sizeA
        })
      default:
        return sorted
    }
  }, [files, currentSort])

  const sortLabels: Record<FileSortType, string> = {
    "date-newest": "Date (Newest)",
    "name-az": "Name (A-Z)",
    type: "Type",
    "size-largest": "Size (Largest)",
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <div className="sticky top-0 mb-4 flex items-center justify-between bg-[#111111] py-2">
          <h2 className="text-sm font-semibold text-[#f0f0f0]">Files</h2>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <span className="text-xs">{sortLabels[currentSort]}</span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onSortChange("date-newest")}>
                Date (Newest)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSortChange("name-az")}>
                Name (A-Z)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSortChange("type")}>
                Type
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onSortChange("size-largest")}>
                Size (Largest)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {sortedFiles.length === 0 ? (
          <div className="flex h-32 items-center justify-center">
            <p className="text-sm text-[#888888]">
              No files available for this course
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {sortedFiles.map((file) => (
              <div key={file.id} className="file-item">
                <FileCard
                  file={file}
                  onClick={() => onFileClick(file)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </ScrollArea>
  )
}
