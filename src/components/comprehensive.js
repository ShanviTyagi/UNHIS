'use client'

import React from 'react'
import Image from 'next/image'

const dashboards = [
  {
    src: '/assets/a1-unhis.png',
    alt: 'Comprehensive Decision Board - Treatment',
    className: 'absolute top-[25%] left-[0%] w-[280px] md:w-[320px] -rotate-6 z-10',
  },
  {
    src: '/assets/b1-unhis.png',
    alt: 'Comprehensive Decision Board - Patient Journey',
    className: 'absolute top-[-5%] left-[18%] w-[320px] md:w-[370px] rotate-3 z-20',
  },
  {
    src: '/assets/c1-unhis.png',
    alt: 'Comprehensive Decision Board - Heat Map',
    className: 'absolute top-[30%] left-[38%] w-[320px] md:w-[370px] -rotate-2 z-30',
  },
  {
    src: '/assets/d1-unhis.png',
    alt: 'Comprehensive Decision Board - Gender Distribution',
    className: 'absolute top-[-5%] left-[55%] w-[300px] md:w-[340px] rotate-4 z-20',
  },
  {
    src: '/assets/e1-new.png',
    alt: 'Comprehensive Decision Board - Monitor',
    className: 'absolute top-[25%] right-[-2%] w-[340px] md:w-[400px] -rotate-3 z-10',
  },
]

export default function Comprehensive({ id }) {
  return (
    <section id={id} className="relative w-full overflow-hidden bg-[#EAF2F5] py-16 md:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-800 leading-tight mb-16 md:mb-24 max-w-4xl">
          Comprehensive Analytics
          <br />
          <span className="text-gray-700">and Predictive Modeling</span>
        </h2>

        {/* Dashboard images container */}
        <div className="relative w-full h-100 md:h-125 lg:h-137.5">
          {dashboards.map((item, index) => (
            <div key={index} className={item.className}>
              <div className="relative group cursor-pointer">
                <div className="absolute inset-0 bg-black/10 blur-xl rounded-xl group-hover:bg-black/20 transition-all duration-300"></div>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={380}
                  height={280}
                  className="relative z-10 rounded-lg shadow-2xl object-cover w-full h-auto"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
