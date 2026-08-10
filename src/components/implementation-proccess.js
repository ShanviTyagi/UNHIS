

import React from 'react'
import Image from 'next/image'

export default function ImplementationProcess({ id }) {
  return (
    <section id={id} className="relative w-full overflow-hidden bg-gradient-to-b from-gray-100 to-gray-200 py-3 md:py-5 scroll-mt-20">
      {/* Subtle geometric background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1920 600" preserveAspectRatio="xMidYMid slice">
          <polygon points="0,0 500,0 400,600 0,500" fill="#9ca3af" />
          <polygon points="300,0 800,0 700,600 200,500" fill="#a1a1aa" />
          <polygon points="1100,0 1600,0 1500,600 1000,500" fill="#9ca3af" />
          <polygon points="1400,0 1920,0 1920,600 1300,500" fill="#a1a1aa" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-800 leading-tight mb-12 md:mb-20">
          <span className="font-normal text-gray-700">Implementation &</span>
          <br />
          Support Process
        </h2>

        {/* Process Image */}
        <div className="flex justify-center">
          <Image
            src="/assets/implemaintation_web.png"
            alt="Implementation & Support Process"
            width={1200}
            height={400}
            className="w-full max-w-5xl h-auto object-contain"
            priority
          />
        </div>
      </div>
    </section>
  )
}
