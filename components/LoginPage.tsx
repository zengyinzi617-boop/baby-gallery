'use client'

import { useState } from 'react'

interface LoginPageProps {
  onLogin: () => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === process.env.NEXT_PUBLIC_SITE_PASSWORD) {
      sessionStorage.setItem('site_password', password)
      onLogin()
    } else {
      setError('密码错误，请重试')
    }
  }

  return (
    <div className="h-screen flex items-center justify-center gallery-gradient">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <div className="text-7xl mb-4 animate-float">👶</div>
          <h1 className="text-3xl font-bold text-warm-700">宝宝成长相册</h1>
          <p className="text-warm-500 mt-2">输入密码查看</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              placeholder="请输入访问密码"
              className="w-full px-6 py-4 border-2 border-warm-200 rounded-2xl text-center text-xl focus:border-warm-400 focus:outline-none transition-colors"
            />
          </div>

          {error && (
            <p className="text-red-500 text-center text-sm">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-warm-400 to-warm-500 text-white py-4 rounded-2xl font-medium text-lg hover:from-warm-500 hover:to-warm-600 transition-all transform hover:scale-105 shadow-lg"
          >
            进入相册
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-warm-400 text-sm">💕 记录每一个美好瞬间</p>
        </div>
      </div>
    </div>
  )
}
