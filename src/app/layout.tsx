import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vibecoding Snake - 炫酷贪吃蛇',
  description: 'A cool snake game built with Next.js and Tailwind CSS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="min-h-screen bg-gradient-to-br from-dark-bg via-gray-900 to-black">
          {children}
        </div>
      </body>
    </html>
  )
}