'use client'

import { useState, useCallback } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useDropzone } from 'react-dropzone'
import { Upload, X, Image, Video, Loader2, Trash2 } from 'lucide-react'

type Photo = {
  id: string
  created_at: string
  url: string
  caption: string | null
  date: string | null
  is_video: boolean
}

export default function AdminPanel() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [uploading, setUploading] = useState(false)
  const [caption, setCaption] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const supabase = createClient()

  useState(() => {
    fetchPhotos()
  })

  const fetchPhotos = async () => {
    const { data } = await supabase
      .from('photos')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) setPhotos(data)
  }

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setUploading(true)
    const supabase = createClient()

    for (const file of acceptedFiles) {
      const isVideo = file.type.startsWith('video/')
      const bucket = isVideo ? 'videos' : 'photos'
      const ext = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random()}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(fileName, file)

      if (uploadError) {
        alert('上传失败')
        continue
      }

      const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(fileName)

      const { error: dbError } = await supabase.from('photos').insert({
        url: publicUrl,
        caption,
        date,
        is_video: isVideo,
      })

      if (dbError) {
        alert('保存失败')
      }
    }

    setUploading(false)
    setCaption('')
    fetchPhotos()
  }, [caption, date])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
      'video/*': ['.mp4', '.webm', '.mov']
    },
    maxFiles: 9,
    maxSize: 200 * 1024 * 1024
  })

  const deletePhoto = async (id: string) => {
    if (!confirm('确定删除这张照片吗？')) return

    await supabase.from('photos').delete().eq('id', id)
    fetchPhotos()
  }

  return (
    <div className="min-h-screen bg-warm-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-warm-700 mb-8 text-center">
          📤 上传和管理照片
        </h1>

        {/* 上传区域 */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">日期</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 border-2 border-warm-200 rounded-xl focus:border-warm-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">描述（选填）</label>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="例如：第一次叫爸爸"
                className="w-full px-4 py-3 border-2 border-warm-200 rounded-xl focus:border-warm-400 focus:outline-none"
              />
            </div>
          </div>

          <div
            {...getRootProps()}
            className={`border-3 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${
              isDragActive ? 'border-warm-400 bg-warm-50' : 'border-warm-200 hover:border-warm-300'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="w-16 h-16 mx-auto text-warm-300 mb-4" />
            {isDragActive ? (
              <p className="text-warm-500 text-lg">放下文件...</p>
            ) : (
              <>
                <p className="text-gray-600 text-lg">拖拽照片/视频到此处</p>
                <p className="text-gray-400 text-sm mt-2">或点击选择文件</p>
                <p className="text-gray-400 text-xs mt-1">支持 JPG, PNG, GIF, WEBP, MP4 (最多9个)</p>
              </>
            )}
          </div>

          {uploading && (
            <div className="mt-4 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-warm-500 mx-auto" />
              <p className="text-warm-600 mt-2">上传中...</p>
            </div>
          )}
        </div>

        {/* 照片列表 */}
        <h2 className="text-xl font-bold text-warm-700 mb-4">
          已上传 ({photos.length})
        </h2>

        {photos.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p>还没有照片</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo) => (
              <div key={photo.id} className="relative group bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="aspect-square">
                  {photo.is_video ? (
                    <video src={photo.url} className="w-full h-full object-cover" />
                  ) : (
                    <img src={photo.url} alt={photo.caption || ''} className="w-full h-full object-cover" />
                  )}
                </div>
                
                {photo.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <p className="text-white text-sm truncate">{photo.caption}</p>
                  </div>
                )}

                <button
                  onClick={() => deletePhoto(photo.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
