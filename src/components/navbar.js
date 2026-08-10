'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Platform', href: '#pt' },
    { name: 'Dashboards', href: '#dashboards' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
    { name: 'Clients', href: '#clients' },
    { name: 'Media', href: '#media' },
  ]

  return (
    <nav className="w-full bg-[#E7E7E7] py-2 shadow-sm top-0 z-50 relative">
      <div className="w-full px-10 flex items-center">
        <Link href="/" className="flex items-center gap-2 no-underline mr-auto">
          <Image
            src="/assets/Unhis.jpeg"
            alt="UNHIS Logo"
            width={200}
            height={200}
            className="object-contain"
          />
        </Link>

        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-600 text-base font-medium transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[3px] after:bg-[#3BC0EC] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="bg-gradient-to-r from-[#3BC0EC] to-[#34AADC] text-white px-6 py-2 rounded-lg text-sm font-semibold border border-[#3BC0EC] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 no-underline"
          >
            Request A Demo
          </Link>
        </div>

        <button
          className="md:hidden flex flex-col gap-[6px] bg-transparent border-none cursor-pointer p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-[3px] bg-gray-800 transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-[9px]' : ''}`}></span>
          <span className={`block w-6 h-[3px] bg-gray-800 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-[3px] bg-gray-800 transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-[9px]' : ''}`}></span>
        </button>

        <div className={`md:hidden fixed top-[72px] left-0 right-0 bg-[#E7E7E7] flex flex-col items-center py-8 gap-5 shadow-lg transition-all duration-300 ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-600 text-base font-medium hover:text-teal-500 transition-colors no-underline"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="bg-gradient-to-r from-[#3BC0EC] to-[#34AADC] text-white px-7 py-3 rounded-lg text-base font-semibold border border-[#3BC0EC] shadow-md no-underline mt-3"
            onClick={() => setIsMenuOpen(false)}
          >
            Request A Demo
          </Link>
        </div>
      </div>
      {/* Tagline */}
      <div className="w-full text-center pt-2 ">
        <p className="text-[#0077B6] text-2xl md:text-3xl font-extrabold tracking-wide">
          Universal Health Information System
        </p>
      </div>
    </nav>
  )
}

export default Navbar
