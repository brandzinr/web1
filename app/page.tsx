"use client"

import { Header } from "@/components/header"
import Link from "next/link"
import React, { useState, useRef, useEffect } from "react"
import { HeroSvg } from "@/components/hero-svg"
import { countries } from "@/lib/countries"

export default function Home() {
  const [viewMode, setViewMode] = React.useState("grid")
  const [selectedCountry, setSelectedCountry] = useState({ flag: "🇺🇸", code: "+1", name: "United States" })
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false)
  const [countrySearchQuery, setCountrySearchQuery] = useState("")

  const countryDropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setIsCountryDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const projects = [
    {
      title: "Virtox",
      category: "Brand Identity",
      image: "/modern-tech-brand-identity-design.jpg",
      slug: "virtox",
    },
    {
      title: "Minimal Studio",
      category: "Logo Design",
      image: "/minimal-studio-logo-design.jpg",
      slug: "minimal-studio",
    },
    {
      title: "Eco Pack",
      category: "Packaging",
      image: "/eco-friendly-packaging.png",
      slug: "eco-pack",
    },
    {
      title: "Urban Cafe",
      category: "Brand Identity",
      image: "/urban-cafe-brand-identity.jpg",
      slug: "urban-cafe",
    },
    {
      title: "Tech Startup",
      category: "Brand Identity",
      image: "/modern-tech-brand-identity-design.jpg",
      slug: "tech-startup",
    },
    {
      title: "Creative Agency",
      category: "Logo Design",
      image: "/minimal-studio-logo-design.jpg",
      slug: "creative-agency",
    },
  ]

  const filteredCountries = countries.filter(
    (country) =>
      country.name.toLowerCase().includes(countrySearchQuery.toLowerCase()) ||
      country.code.includes(countrySearchQuery),
  )

  const handleCountrySelect = (country: (typeof countries)[0]) => {
    setSelectedCountry(country)
    setIsCountryDropdownOpen(false)
    setCountrySearchQuery("")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-3 py-6 md:py-24 max-w-full">
        <section className="mb-4 md:mb-6 flex justify-center">
          <HeroSvg />
        </section>

        <section className="mb-16 md:mb-32 px-0">
          <p className="text-left text-[14px] lg:text-[24px] md:text-lg text-gray-300 max-w-2xl leading-tight">
            Help brands stand out and become
            <br />
            memorable with motion identities —<br />
            where static gets skipped, motion speaks.
          </p>
        </section>

        <section className="mb-8 md:mb-6 flex items-center justify-between px-0">
          <h2 className="text-lg md:text-xl font-medium text-white">Works</h2>
          <button className="text-white" aria-label="Add more works">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </section>

        {/* Projects Section */}
        <section className="mb-24 md:mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-3 md:gap-3">
            {projects.map((project, index) => (
              <Link
                key={index}
                href={`/projects/${project.slug}`}
                className="group bg-[#1c1c1c] overflow-hidden transition-all duration-300 flex flex-col"
              >
                <div className="w-full aspect-[16/10] overflow-hidden relative bg-[#1c1c1c] scale-96">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="bg-[#1c1c1c] p-4 flex justify-between items-end">
                  <div>
                    <h3 className="text-white font-medium text-base">{project.title}</h3>
                    <p className="text-gray-400 text-sm">{project.category}</p>
                  </div>
                  <p className="text-gray-400 text-sm">by adnan akif</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
