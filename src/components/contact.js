'use client'

import React, { useState } from 'react'

export default function Contact({ id }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    countryCode: '+1',
    phone: '',
    query: '',
    organization: '',
    description: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <section id={id} className="relative w-full overflow-hidden bg-gradient-to-b from-[#4aa8d8] to-[#5bb8e8] py-5 md:py-8 scroll-mt-20">
      {/* Subtle network pattern background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1920 600" preserveAspectRatio="xMidYMid slice">
          <circle cx="100" cy="100" r="2" fill="white" />
          <circle cx="300" cy="200" r="2" fill="white" />
          <circle cx="500" cy="80" r="2" fill="white" />
          <circle cx="700" cy="250" r="2" fill="white" />
          <circle cx="900" cy="120" r="2" fill="white" />
          <circle cx="1100" cy="300" r="2" fill="white" />
          <circle cx="1300" cy="150" r="2" fill="white" />
          <circle cx="1500" cy="280" r="2" fill="white" />
          <circle cx="1700" cy="100" r="2" fill="white" />
          <line x1="100" y1="100" x2="300" y2="200" stroke="white" strokeWidth="0.5" />
          <line x1="300" y1="200" x2="500" y2="80" stroke="white" strokeWidth="0.5" />
          <line x1="500" y1="80" x2="700" y2="250" stroke="white" strokeWidth="0.5" />
          <line x1="700" y1="250" x2="900" y2="120" stroke="white" strokeWidth="0.5" />
          <line x1="900" y1="120" x2="1100" y2="300" stroke="white" strokeWidth="0.5" />
          <line x1="1100" y1="300" x2="1300" y2="150" stroke="white" strokeWidth="0.5" />
          <line x1="1300" y1="150" x2="1500" y2="280" stroke="white" strokeWidth="0.5" />
          <line x1="1500" y1="280" x2="1700" y2="100" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Left Side - Content */}
            <div className="lg:w-2/5 p-5 lg:p-8flex flex-col justify-center">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-800 leading-tight mb-4">
                Lets Get
                <br />
                Started
              </h2>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed">
                Contact us to arrange a demo
                <br />
                and inquire about pricing
              </p>
            </div>

            {/* Right Side - Form */}
            <div className="lg:w-3/5 p-5 lg:p-8">
              <form onSubmit={handleSubmit} className="space-y-2">
                {/* First Name & Last Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name*"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4aa8d8] transition-colors"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name*"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4aa8d8] transition-colors"
                    required
                  />
                </div>

                {/* Email */}
                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4aa8d8] transition-colors"
                  required
                />

                {/* Phone */}
                <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:border-[#4aa8d8] transition-colors"
                  >
                    <option value="+1">USA (+1)</option>
                    <option value="+91">India (+91)</option>
                    <option value="+44">UK (+44)</option>
                    <option value="+61">Australia (+61)</option>
                    <option value="+81">Japan (+81)</option>
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone*"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4aa8d8] transition-colors"
                    required
                  />
                </div>

                {/* Query */}
                <input
                  type="text"
                  name="query"
                  placeholder="Your Query*"
                  value={formData.query}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4aa8d8] transition-colors"
                  required
                />

                {/* Organization */}
                <input
                  type="text"
                  name="organization"
                  placeholder="Organization*"
                  value={formData.organization}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4aa8d8] transition-colors"
                  required
                />

                {/* Description */}
                <textarea
                  name="description"
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4aa8d8] transition-colors resize-none"
                />

                {/* Submit Button */}
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#4aa8d8] to-[#5bb8e8] text-white px-8 py-3 rounded-lg font-semibold text-base hover:from-[#3a98c8] hover:to-[#4aa8d8] transition-all duration-300 shadow-lg"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
