'use client'

import React, { useRef } from 'react'
import Image from 'next/image'

const clients = [
  { name: 'Medical Associates Hospital', logo: '/assets/medical-associates.png' },
  { name: 'Alexandra Hospital', logo: '/assets/alexandra-hospital.png' },
  { name: 'NWRHA', logo: '/assets/nwrha-logo.png' },
  { name: 'Amplia', logo: '/assets/amplia-logo.png' },
  { name: 'TSTT', logo: '/assets/tstt-logo.png' },
  { name: 'St. James Medical Center', logo: '/assets/sjmc-logo.png' },
]

export default function MajorClients({ id }) {
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id={id} className="w-full bg-gradient-to-b from-[#e8eef3] to-[#d6eaf8] py-12 md:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-10">
          Major Clients
        </h2>

        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg cursor-pointer"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Client Logos */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide px-10 py-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {clients.map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[180px] h-[120px] bg-white rounded-xl shadow-md flex items-center justify-center p-4 hover:shadow-lg transition-shadow"
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={150}
                  height={90}
                  className="object-contain"
                />
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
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
