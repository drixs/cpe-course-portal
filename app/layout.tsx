import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Course Portal",
  description: "Manage and browse your course materials",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        {children}
      </body>
    </html>
  )
}
