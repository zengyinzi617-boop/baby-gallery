'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import Gallery from '@/components/Gallery'
import LoginPage from '@/components/LoginPage'
import AdminPanel from '@/components/AdminPanel'

export const dynamic = 'force-dynamic'

type View = 'gallery' | 'admin'

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [view, setView] = useState<View>('gallery')

  useEffect(() => {
    const password = sessionStorage.getItem('site_password')
    if (password === process.env.NEXT_PUBLIC_SITE_PASSWORD) {
      setIsAuthenticated(true)
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-warm-100 to-warm-300">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">👶</div>
          <div className="w-12 h-12 border-4 border-warm-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />
  }

  return (
    <div className="h-screen relative">
      {/* 右上角管理按钮 */}
      <button
        onClick={() => setView(view === 'gallery' ? 'admin' : 'gallery')}
        className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg hover:bg-white transition-all"
      >
        {view === 'gallery' ? '📤 管理上传' : '🏠 返回相册'}
      </button>

      {view === 'gallery' ? <Gallery /> : <AdminPanel />}
    </div>
  )
}
