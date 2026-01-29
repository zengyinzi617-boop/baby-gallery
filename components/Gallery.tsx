'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectCoverflow, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { format, differenceInYears, differenceInMonths } from 'date-fns'
import { zhCN } from 'date-fns/locale'

type Photo = {
  id: string
  created_at: string
  url: string
  caption: string | null
  date: string | null
  is_video: boolean
}

export default function Gallery() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchPhotos()
    // 定时刷新（每60秒）
    const interval = setInterval(fetchPhotos, 60000)
    return () => clearInterval(interval)
  }, [])

  const fetchPhotos = async () => {
    const { data } = await supabase
      .from('photos')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) {
      setPhotos(data)
    }
    setLoading(false)
  }

  const calculateAge = (date: string) => {
    if (!date) return null
    const birthDate = new Date('2024-01-01') // 默认生日，可配置
    const targetDate = new Date(date)
    const years = differenceInYears(targetDate, birthDate)
    const months = differenceInMonths(targetDate, birthDate) % 12

    if (years > 0) return `${years}岁${months}个月`
    return `${months}个月`
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center gallery-gradient">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">💕</div>
          <p className="text-warm-600 text-lg">正在加载美好回忆...</p>
        </div>
      </div>
    )
  }

  if (photos.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center gallery-gradient">
        <div className="text-center">
          <div className="text-8xl mb-6 animate-float">📸</div>
          <h2 className="text-2xl font-bold text-warm-700 mb-2">还没有照片</h2>
          <p className="text-warm-600">点击右上角「管理上传」添加第一张照片</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen gallery-gradient overflow-hidden">
      {/* 温馨标题 */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-warm-700 drop-shadow-lg">
          👶 宝宝成长记
        </h1>
        <p className="text-warm-600 mt-2 text-lg">
          {photos.length} 个美好瞬间
        </p>
      </div>

      {/* 爱心装饰 */}
      <div className="absolute top-20 left-10 z-20 opacity-30">
        <span className="text-4xl heart-float inline-block">💖</span>
      </div>
      <div className="absolute top-32 right-16 z-20 opacity-30">
        <span className="text-3xl heart-float inline-block" style={{ animationDelay: '0.5s' }}>🌸</span>
      </div>

      <Swiper
        modules={[Autoplay, EffectCoverflow, Pagination, Navigation]}
        effect="coverflow"
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 1,
          slideShadows: false,
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        speed={800}
        loop={photos.length > 1}
        navigation
        pagination={{ clickable: true, el: '.custom-pagination' }}
        className="h-full pt-32"
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 0 },
          768: { slidesPerView: 1.5, spaceBetween: 50 },
          1024: { slidesPerView: 2, spaceBetween: 100 },
        }}
      >
        {photos.map((photo, index) => (
          <SwiperSlide key={photo.id} className="flex items-center justify-center">
            {({ isActive }) => (
              <div className={`relative transition-all duration-700 ${
                isActive ? 'scale-110 z-10' : 'scale-90 opacity-60'
              }`}>
                {/* 相框效果 */}
                <div className="relative bg-white rounded-3xl shadow-2xl p-4 transform transition-all">
                  {/* 照片/视频 */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] max-w-4xl">
                    {photo.is_video ? (
                      <video
                        src={photo.url}
                        className="w-full h-full object-cover"
                        autoPlay={isActive}
                        muted={isActive}
                        loop
                        playsInline
                      />
                    ) : (
                      <img
                        src={photo.url}
                        alt={photo.caption || '宝宝照片'}
                        className="w-full h-full object-cover"
                      />
                    )}
                    
                    {/* 渐变遮罩 */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity" />
                  </div>

                  {/* 文字说明 */}
                  <div className="mt-4 text-center caption-fade">
                    {photo.caption && (
                      <p className="text-xl font-medium text-gray-700 mb-1">{photo.caption}</p>
                    )}
                    <div className="flex items-center justify-center gap-4 text-warm-600">
                      {photo.date && (
                        <span className="text-sm">
                          {format(new Date(photo.date), 'yyyy年M月d日', { locale: zhCN })}
                        </span>
                      )}
                      {calculateAge(photo.date || '') && (
                        <>
                          <span className="text-warm-400">|</span>
                          <span className="text-sm bg-warm-100 px-3 py-1 rounded-full">
                            {calculateAge(photo.date || '')}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* 装饰爱心 */}
                {isActive && (
                  <div className="absolute -top-4 -right-4 text-4xl heart-float z-20">
                    💕
                  </div>
                )}
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 自定义分页 */}
      <div className="custom-pagination absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2" />

      {/* 底部装饰 */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-warm-200/50 to-transparent pointer-events-none" />
    </div>
  )
}
