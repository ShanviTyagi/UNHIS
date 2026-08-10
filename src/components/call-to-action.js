'use client'

import React from 'react'

export default function CallToAction() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Blue gradient background with wave */}
      <div className="absolute inset-0">
        <svg className="w-full h-full" viewBox="0 0 1920 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="ctaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#5ba3d9', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#2d7cc4', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#1a5dab', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#ctaGrad)" />
          {/* Wave shape */}
          <path d="M0,80 Q480,150 960,60 T1920,80 L1920,200 L0,200 Z" fill="#1a6cb5" opacity="0.5" />
          <path d="M0,100 Q480,170 960,80 T1920,100 L1920,200 L0,200 Z" fill="#1565a8" opacity="0.4" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl  pl-12 py-6 md:py-8">
        <div className="flex flex-col md:flex-row items-center justify-start gap-21">
          {/* Left side - Text */}
          <h3 className="text-white text-base md:text-xl lg:text-2xl font-bold text-center md:text-left whitespace-nowrap">
            Truly Transformational Data Analytics to Support Data Driven Decision Making
          </h3>

          {/* Right side - Button */}
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-white text-[#2d7cc4] px-8 py-4 rounded-lg font-semibold text-base md:text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg whitespace-nowrap"
          >
            Download Sample Dashboard
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
