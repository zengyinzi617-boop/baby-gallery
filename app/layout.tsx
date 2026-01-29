import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '👶 宝宝成长相册',
  description: '记录每一刻美好',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="h-full bg-warm-50">{children}</body>
    </html>
  )
}
