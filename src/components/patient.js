
import React from 'react'
import Image from 'next/image'

export default function Patient() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0b1d35]">
      {/* Geometric polygon background */}
      <div className="absolute inset-0 opacity-40">
        <svg className="w-full h-full" viewBox="0 0 1920 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#0e2a4a', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#164570', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#0e2a4a', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grad1)" />
          {/* Polygon shapes */}
          <polygon points="0,0 400,0 300,400 0,300" fill="#113055" opacity="0.6" />
          <polygon points="200,0 600,0 500,500 100,400" fill="#1a4a7a" opacity="0.5" />
          <polygon points="400,0 800,0 700,600 300,500" fill="#1e5585" opacity="0.4" />
          <polygon points="600,0 1000,0 900,500 500,400" fill="#113055" opacity="0.6" />
          <polygon points="800,0 1200,0 1100,600 700,500" fill="#1a4a7a" opacity="0.5" />
          <polygon points="1000,0 1400,0 1300,500 900,400" fill="#1e5585" opacity="0.4" />
          <polygon points="1200,0 1600,0 1500,600 1100,500" fill="#113055" opacity="0.6" />
          <polygon points="1400,0 1920,0 1820,500 1300,400" fill="#1a4a7a" opacity="0.5" />
          <polygon points="0,300 400,200 350,600 0,700" fill="#1e5585" opacity="0.4" />
          <polygon points="200,400 600,300 550,700 150,800" fill="#113055" opacity="0.6" />
          <polygon points="400,500 800,400 750,800 350,800" fill="#1a4a7a" opacity="0.5" />
          <polygon points="600,400 1000,300 950,700 550,800" fill="#1e5585" opacity="0.4" />
          <polygon points="800,500 1200,400 1150,800 750,800" fill="#113055" opacity="0.6" />
          <polygon points="1000,400 1400,300 1350,700 950,800" fill="#1a4a7a" opacity="0.5" />
          <polygon points="1200,500 1600,400 1550,800 1150,800" fill="#1e5585" opacity="0.4" />
          <polygon points="1400,400 1920,300 1870,700 1350,800" fill="#113055" opacity="0.6" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left side - Phone mockup */}
          <div className="relative w-full lg:w-2/5 flex justify-center">
            <div className="relative">
              {/* Phone shadow */}
              <div className="absolute inset-0 bg-cyan-400/15 blur-3xl rounded-full scale-75"></div>
              <Image
                src="/assets/Phone resize image.avif"
                alt="Patient Mobile App"
                width={280}
                height={560}
                className="relative z-10 drop-shadow-2xl w-[220px] md:w-[260px] h-auto"
                priority
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div className="w-full lg:w-3/5 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Patient Centric
              <br />
              Mobile App
            </h2>
          </div>
        </div>
      </div>
    </section>
  )
}
