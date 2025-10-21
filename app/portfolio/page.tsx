"use client"

import { Header } from "@/components/header"
import Link from "next/link"
import { useState } from "react"

export default function PortfolioPage() {
  const [activeGallery, setActiveGallery] = useState<number | null>(null)

  const projects = [
    {
      title: "Virtox",
      category: "Brand Identity",
      image: "/modern-tech-brand-identity-design.jpg",
      slug: "virtox",
      gallery: [
        "/virtox-brand-identity-showcase-1.jpg",
        "/virtox-brand-identity-showcase-2.jpg",
        "/virtox-brand-identity-showcase-3.jpg",
        "/virtox-brand-identity-showcase-4.jpg",
      ],
    },
    {
      title: "Minimal Studio",
      category: "Logo Design",
      image: "/minimal-studio-logo-design.jpg",
      slug: "minimal-studio",
      gallery: [
        "/minimal-studio-logo-showcase-1.jpg",
        "/minimal-studio-logo-showcase-2.jpg",
        "/minimal-studio-logo-showcase-3.jpg",
      ],
    },
    {
      title: "Eco Pack",
      category: "Packaging",
      image: "/eco-friendly-packaging.png",
      slug: "eco-pack",
      gallery: [
        "/eco-pack-packaging-showcase-1.jpg",
        "/eco-pack-packaging-showcase-2.jpg",
        "/eco-pack-packaging-showcase-3.jpg",
        "/eco-pack-packaging-showcase-4.jpg",
      ],
    },
    {
      title: "Urban Cafe",
      category: "Brand Identity",
      image: "/urban-cafe-brand-identity.jpg",
      slug: "urban-cafe",
      gallery: [
        "/urban-cafe-brand-showcase-1.jpg",
        "/placeholder.svg?height=800&width=1200",
        "/placeholder.svg?height=800&width=1200",
      ],
    },
    {
      title: "Tech Startup",
      category: "Logo Design",
      image: "/tech-startup-logo.png",
      slug: "tech-startup",
      gallery: ["/tech-startup-showcase-1.jpg", "/tech-startup-showcase-2.jpg"],
    },
    {
      title: "Luxury Brand",
      category: "Brand Identity",
      image: "/luxury-brand-identity.png",
      slug: "luxury-brand",
      gallery: ["/luxury-brand-showcase.jpg"],
    },
    {
      title: "Food Packaging",
      category: "Packaging",
      image: "/food-packaging-design.jpg",
      slug: "food-packaging",
      gallery: ["/food-packaging-showcase.jpg"],
    },
    {
      title: "Fashion Brand",
      category: "Brand Identity",
      image: "/abstract-fashion-logo.png",
      slug: "fashion-brand",
      gallery: ["/fashion-brand-showcase.png"],
    },
    {
      title: "Creative Agency",
      category: "Logo Design",
      image: "/creative-agency-logo.png",
      slug: "creative-agency",
      gallery: ["/creative-agency-showcase.jpg"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-3 py-6 md:py-24 max-w-full">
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
      </main>

      {/* Gallery Modal */}
      {activeGallery !== null && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setActiveGallery(null)}
        >
          <div
            className="bg-white rounded-3xl w-[96%] h-[96vh] p-6 md:p-8 overflow-y-auto animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6 md:mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">{projects[activeGallery].title}</h2>
                <p className="text-muted-foreground text-base md:text-lg">{projects[activeGallery].category}</p>
              </div>
              <button
                onClick={() => setActiveGallery(null)}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black text-white flex items-center justify-center hover:bg-black/90 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:gap-8">
              {projects[activeGallery].gallery.map((image, index) => (
                <img
                  key={index}
                  src={image || "/placeholder.svg"}
                  alt={`${projects[activeGallery].title} ${index + 1}`}
                  loading="lazy"
                  className="w-full rounded-2xl"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-up {
          0% {
            opacity: 0;
            transform: translateY(100%);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        :global(.animate-slide-up) {
          animation: slide-up 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          animation-fill-mode: both;
        }
      `}</style>
    </div>
  )
}
