'use client'

import { useRouter } from 'next/navigation'
import { useEffect, use } from 'react'

const videos = [
  {
    title: 'Media news coverage of the implementation at SJMC',
    src: 'https://www.youtube.com/embed/nKm-OBYoZOk?si=WADdePp7Bf6Rv20q&autoplay=1',
  },
  {
    title: 'The Platform is having a huge impact with the NWRHA Be Well TT App',
    src: 'https://www.youtube.com/embed/kmHhPa4dMZ4?si=SdkSuGYnBJhTuiwC&autoplay=1',
  },
  {
    title: 'Modernisation of Health Information System at NWRHA',
    src: 'https://www.youtube.com/embed/mGkbgo8-JoA?si=jbS7YAp5bHmwlnOE&autoplay=1',
  },
  {
    title: 'NWRHA launches an EHR platform for the National Cancer Center',
    src: 'https://www.youtube.com/embed/nKm-OBYoZOk?si=WADdePp7Bf6Rv20q&autoplay=1',
  },
  {
    title: 'Launch of the NWRHA Be Well TT App at the Health Fair',
    src: 'https://www.youtube.com/embed/kmHhPa4dMZ4?si=SdkSuGYnBJhTuiwC&autoplay=1',
  },
  {
    title: 'Implementation of Digitized Pharmacy pilot project',
    src: 'https://www.youtube.com/embed/mGkbgo8-JoA?si=jbS7YAp5bHmwlnOE&autoplay=1',
  },
  {
    title: 'Interview with Dr. Rajiv Kissoon regarding the platform',
    src: 'https://www.youtube.com/embed/nKm-OBYoZOk?si=WADdePp7Bf6Rv20q&autoplay=1',
  },
  {
    title: 'SJMC Pharmacy has moved from a completely paper based system',
    src: 'https://www.youtube.com/embed/kmHhPa4dMZ4?si=SdkSuGYnBJhTuiwC&autoplay=1',
  },
]

export default function VideoModal({ params }) {
  const router = useRouter()
  const resolvedParams = use(params)
  const videoIndex = parseInt(resolvedParams.videoId)
  const video = videos[videoIndex]

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') router.back()
    }
    document.addEventListener('keydown', handleEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [router])

  if (!video) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) router.back()
      }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="relative z-10 w-full max-w-4xl mx-4">
        <button
          onClick={() => router.back()}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors cursor-pointer"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h3 className="text-white text-lg font-semibold mb-3 px-1">
          {video.title}
        </h3>

        <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
          <iframe
            className="w-full h-full"
            src={video.src}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        {videoIndex > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              router.push(`/media/${videoIndex - 1}`)
            }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 text-white hover:text-gray-300 transition-colors cursor-pointer hidden lg:block"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        {videoIndex < videos.length - 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              router.push(`/media/${videoIndex + 1}`)
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 text-white hover:text-gray-300 transition-colors cursor-pointer hidden lg:block"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
