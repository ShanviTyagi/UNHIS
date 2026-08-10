'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const videos = [
  {
    title: 'Media news coverage of the implementation at SJMC',
    src: 'https://www.youtube.com/embed/nKm-OBYoZOk?si=WADdePp7Bf6Rv20q',
  },
  {
    title: 'The Platform is having a huge impact with the NWRHA Be Well TT App',
    src: 'https://www.youtube.com/embed/kmHhPa4dMZ4?si=SdkSuGYnBJhTuiwC',
  },
  {
    title: 'Modernisation of Health Information System at NWRHA',
    src: 'https://www.youtube.com/embed/mGkbgo8-JoA?si=jbS7YAp5bHmwlnOE',
  },
  {
    title: 'NWRHA launches an EHR platform for the National Cancer Center',
    src: 'https://www.youtube.com/embed/nKm-OBYoZOk?si=WADdePp7Bf6Rv20q',
  },
  {
    title: 'Launch of the NWRHA Be Well TT App at the Health Fair',
    src: 'https://www.youtube.com/embed/kmHhPa4dMZ4?si=SdkSuGYnBJhTuiwC',
  },
  {
    title: 'Implementation of Digitized Pharmacy pilot project',
    src: 'https://www.youtube.com/embed/mGkbgo8-JoA?si=jbS7YAp5bHmwlnOE',
  },
  {
    title: 'Interview with Dr. Rajiv Kissoon regarding the platform',
    src: 'https://www.youtube.com/embed/nKm-OBYoZOk?si=WADdePp7Bf6Rv20q',
  },
  {
    title: 'SJMC Pharmacy has moved from a completely paper based system',
    src: 'https://www.youtube.com/embed/kmHhPa4dMZ4?si=SdkSuGYnBJhTuiwC',
  },
]

function getYouTubeThumbnail(url) {
  const match = url.match(/\/embed\/([^?]+)/)
  return match ? `https://img.youtube.com/vi/${match[1]}/mqdefault.jpg` : '/assets/thumbnail.jpg'
}

const testimonials = [
  { src: 'https://www.youtube.com/embed/rfKhFXljf9c?si=NSedDJg-vE1CkVFp' },
  { src: 'https://www.youtube.com/embed/1AdRaxDenOk?si=Ry7b4mWxrixI0-Oe' },
  { src: 'https://www.youtube.com/embed/lRBCjfV5aWY?si=j1m95yGERmo5-x6W' },
  { src: 'https://www.youtube.com/embed/pRNQXolD2B8?si=kcXYwV0UMpKhMp_x' },
  { src: 'https://www.youtube.com/embed/GFCDaYzzdIU?si=vMBozuRFVf11tHbN' },
  { src: 'https://www.youtube.com/embed/Dn9n70xxj8E?si=-8R6xibCyI2wt6Ga' },
  { src: 'https://www.youtube.com/embed/csJVH0lAtfw?si=9AsQACYb1MEaZ4oC' },
  { src: 'https://www.youtube.com/embed/rgsJkt5K7Ck?si=YzpRzKX5HObU3oBr' },
  { src: 'https://www.youtube.com/embed/19Um8S0IGJw?si=SC4BubatmgrJnWR2' },
  { src: 'https://www.youtube.com/embed/gzcTVPNbqCU?si=6U15VsHFComTz7hk' },
  { src: 'https://www.youtube.com/embed/qf1J8jyC9cc?si=0LmWsJYQjNXeINMF' },
]

export default function Media({ id }) {
  const testimonialScrollRef = useRef(null)

  const scrollTestimonials = (direction) => {
    if (testimonialScrollRef.current) {
      const scrollAmount = 300
      testimonialScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id={id} className="w-full bg-gradient-to-b from-[#d6eaf8] to-[#eaf2f8] py-12 md:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Media */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-10">
          Media
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.slice(0, 3).map((video, index) => (
            <Link
              href={`/media/${index}`}
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow block group"
            >
              <div className="relative aspect-video">
                <img
                  src={getYouTubeThumbnail(video.src)}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-700 font-medium leading-snug">
                  {video.title}
                </p>
              </div>
            </Link>
          ))}
          {/* 4th card - News Link */}
          <a
            href="https://newsday.co.tt/2019/07/25/1-3-billion-for-nwrha/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow block group"
          >
            <div className="relative aspect-video">
              <Image
                src="/assets/thumbnail.jpg"
                alt="NWRHA News"
                width={400}
                height={225}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-700 font-medium leading-snug">
                NWRHA launches an EHR platform for the National Cancer Center
              </p>
            </div>
          </a>
          {videos.slice(4, 5).map((video, index) => (
            <Link
              href={`/media/${index + 4}`}
              key={index + 4}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow block group"
            >
              <div className="relative aspect-video">
                <img
                  src={getYouTubeThumbnail(video.src)}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-700 font-medium leading-snug">
                  {video.title}
                </p>
              </div>
            </Link>
          ))}
          {/* 6th card - News Link */}
          <a
            href="https://www.nwrha.co.tt/implementation-of-digitized-pharmacy-pilot-project-at-national-radiotherapy-centre/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow block group"
          >
            <div className="relative aspect-video">
              <Image
                src="/assets/Screenshot 2026-08-06 173319.png"
                alt="Digitized Pharmacy pilot project"
                width={400}
                height={225}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-700 font-medium leading-snug">
                Implementation of Digitized Pharmacy pilot project at National Radiotherapy Centre
              </p>
            </div>
          </a>
          {videos.slice(6, 7).map((video, index) => (
            <Link
              href={`/media/${index + 6}`}
              key={index + 6}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow block group"
            >
              <div className="relative aspect-video">
                <img
                  src={getYouTubeThumbnail(video.src)}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-700 font-medium leading-snug">
                  {video.title}
                </p>
              </div>
            </Link>
          ))}
          {/* 8th card - Facebook Video Link */}
          <a
            href="https://www.facebook.com/nwrha.co.tt/videos/449883485585843/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow block group"
          >
            <div className="relative aspect-video">
              <Image
                src="/assets/thumbnail.jpg"
                alt="SJMC Pharmacy"
                width={400}
                height={225}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-gray-800 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-700 font-medium leading-snug">
                SJMC Pharmacy has moved from a completely paper based system
              </p>
            </div>
          </a>
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-6 mt-16">
        <h2 className="text-2xl md:text-3xl font-bold text-teal-600 mb-6">
          Testimonials
        </h2>

        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scrollTestimonials('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg cursor-pointer"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Testimonial Videos */}
          <div
            ref={testimonialScrollRef}
            className="flex gap-4 overflow-x-auto px-10 py-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((item, index) => (
              <Link
                href={`/media/${index}`}
                key={index}
                className="flex-shrink-0 w-[200px] md:w-[240px] h-[130px] md:h-[150px] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow block group relative"
              >
                <img
                  src={getYouTubeThumbnail(item.src)}
                  alt={`Testimonial ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                  <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-gray-800 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scrollTestimonials('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg cursor-pointer"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
