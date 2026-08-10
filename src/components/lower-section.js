'use client'

import React from 'react'
import Image from 'next/image'

const solutions = [
  {
    title: 'EHR Platform',
    description: 'Streamlined electronic health records for hospitals & clinics.',
    image: '/assets/card1.jpge.png',
    span: 'col-span-1',
    link: 'https://www.newfieldstech.com/nft/projects/ehr-his-platform',
  },
  {
    title: 'Patient Portal',
    description: 'A secure portal for managing records, prescriptions, appointments, and diagnostic reports.',
    image: '/assets/card2.png',
    span: 'col-span-1',
    link: 'https://www.newfieldstech.com/nft/projects/unhis-client-web',
  },
  {
    title: 'UNHIS Scribe App',
    description: 'AI-powered medical scribing for accurate, real-time documentation.',
    image: '/assets/scribe-app.png',
    span: 'col-span-1',
    link: 'https://www.newfieldstech.com/nft-unhis-scribe-app',
  },
  {
    title: 'Patient App',
    description: 'Empowering patients with easy access to records, appointments, and care services.',
    image: '/assets/patient-app.png',
    span: 'col-span-1',
    buttonText: 'Click to know more',
    link: 'https://www.newfieldstech.com/nft/projects/unhis-client-app',
  },
  {
    title: 'Ambulance App',
    description: 'Quick, safe medical transport with faster response and smarter coordination.',
    image: '/assets/ambulance-app.png',
    span: 'col-span-1',
    link: 'https://www.newfieldstech.com/nft/home',
  },
]

export default function LowerSection() {
  return (
    <section className="w-full bg-[#89CFF0] pt-16">
      <div className="max-w-7xl mx-auto px-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-700 text-center tracking-wide">
          COMPREHENSIVE DIGITAL
        </h2>

        <h3 className="text-3xl md:text-4xl font-bold text-white text-center mt-6">
          Solutions
        </h3>

        <p className="text-center text-[#1e3a5f] text-xl md:text-2xl max-w-5xl mx-auto mt-6 leading-relaxed">
          A unified healthcare ecosystem connecting patients and providers through innovative
          technology. From patient apps and portals to physician scribe tools and an advanced EHR, our
          platform streamlines care delivery, improves efficiency, and supports better outcomes for
          everyone involved.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
          {solutions.slice(0, 2).map((item, index) => {
            const card = (
              <div
                className="bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col"
              >
                <div className="relative w-full h-72 flex items-end justify-center pb-4 overflow-hidden">
                  <div className="absolute inset-0 opacity-30">
                    <svg viewBox="0 0 500 300" className="w-full h-full">
                      <path d="M-50,100 Q100,20 250,120 T550,80" fill="none" stroke="#f59e0b" strokeWidth="3" opacity="0.7" />
                      <path d="M-50,160 Q120,60 280,160 T580,120" fill="none" stroke="#22d3ee" strokeWidth="3" opacity="0.7" />
                    </svg>
                  </div>
                  <div className="relative z-10" style={{ perspective: '800px' }}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={320}
                      height={200}
                      className="object-contain drop-shadow-2xl"
                      style={{
                        transform: index === 0 ? 'rotateY(-10deg) rotateX(5deg)' : 'rotateY(10deg) rotateX(5deg)',
                        transformStyle: 'preserve-3d',
                      }}
                    />
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-white text-2xl font-bold">{item.title}</h4>
                  <p className="text-gray-300 text-base mt-3 leading-relaxed">{item.description}</p>
                </div>
              </div>
            )

            if (item.link) {
              return (
                <a key={index} href={item.link} target="_blank" rel="noopener noreferrer" className="block">
                  {card}
                </a>
              )
            }
            return <div key={index}>{card}</div>
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {solutions.slice(2).map((item, index) => {
            const card = (
              <div
                className="bg-gradient-to-br from-teal-700 via-teal-800 to-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col"
              >
                <div className="relative w-full h-72 flex items-center justify-center p-6">
                  <div className="absolute inset-0 opacity-20">
                    <svg viewBox="0 0 400 300" className="w-full h-full">
                      <path d="M0,150 Q100,50 200,150 T400,150" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <path d="M0,180 Q100,80 200,180 T400,180" fill="none" stroke="#22d3ee" strokeWidth="2" />
                    </svg>
                  </div>
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={350}
                    height={280}
                    className="object-contain relative z-10 drop-shadow-2xl"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-white text-xl font-bold">{item.title}</h4>
                  <p className="text-gray-300 text-sm mt-2 leading-relaxed flex-1">{item.description}</p>
                  {item.buttonText && (
                    <button className="mt-4 w-full py-3 bg-white text-gray-800 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300">
                      {item.buttonText}
                    </button>
                  )}
                </div>
              </div>
            )

            if (item.link) {
              return (
                <a key={index} href={item.link} target="_blank" rel="noopener noreferrer" className="block">
                  {card}
                </a>
              )
            }
            return <div key={index}>{card}</div>
          })}
        </div>
      </div>

    
    </section>
  )
}
