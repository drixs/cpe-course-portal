import { FolderOpen } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-8">
      <FolderOpen className="h-16 w-16 text-[#333333]" />
      <div className="text-center">
        <p className="text-lg font-medium text-[#888888]">
          Select a course to get started
        </p>
        <p className="mt-1 text-sm text-[#555555]">
          Choose a course from the sidebar to view its files
        </p>
      </div>
    </div>
  )
}
