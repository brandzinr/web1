"use client"

import { Header } from "@/components/header"
import { useParams } from "next/navigation"

const projectsData = [
  {
    slug: "virtox",
    title: "Virtox",
    category: "Brand Identity",
    image: "/modern-tech-brand-identity-design.jpg",
    gallery: [
      "/virtox-brand-identity-showcase-1.jpg",
      "/virtox-brand-identity-showcase-2.jpg",
      "/virtox-brand-identity-showcase-3.jpg",
      "/virtox-brand-identity-showcase-4.jpg",
    ],
    description: "A comprehensive brand identity system for a modern tech company.",
  },
  {
    slug: "minimal-studio",
    title: "Minimal Studio",
    category: "Logo Design",
    image: "/minimal-studio-logo-design.jpg",
    gallery: [
      "/minimal-studio-logo-showcase-1.jpg",
      "/minimal-studio-logo-showcase-2.jpg",
      "/minimal-studio-logo-showcase-3.jpg",
    ],
    description: "Minimalist logo design for a creative studio.",
  },
  {
    slug: "eco-pack",
    title: "Eco Pack",
    category: "Packaging",
    image: "/eco-friendly-packaging.png",
    gallery: [
      "/eco-pack-packaging-showcase-1.jpg",
      "/eco-pack-packaging-showcase-2.jpg",
      "/eco-pack-packaging-showcase-3.jpg",
      "/eco-pack-packaging-showcase-4.jpg",
    ],
    description: "Sustainable packaging design for eco-friendly products.",
  },
  {
    slug: "urban-cafe",
    title: "Urban Cafe",
    category: "Brand Identity",
    image: "/urban-cafe-brand-identity.jpg",
    gallery: [
      "/urban-cafe-brand-showcase-1.jpg",
      "/placeholder.svg?height=800&width=1200",
      "/placeholder.svg?height=800&width=1200",
    ],
    description: "Brand identity for a modern urban cafe.",
  },
  {
    slug: "tech-startup",
    title: "Tech Startup",
    category: "Logo Design",
    image: "/tech-startup-logo.png",
    gallery: ["/tech-startup-showcase-1.jpg", "/tech-startup-showcase-2.jpg"],
    description: "Logo design for an innovative tech startup.",
  },
  {
    slug: "luxury-brand",
    title: "Luxury Brand",
    category: "Brand Identity",
    image: "/luxury-brand-identity.png",
    gallery: ["/luxury-brand-showcase.jpg"],
    description: "Premium brand identity for luxury market.",
  },
  {
    slug: "food-packaging",
    title: "Food Packaging",
    category: "Packaging",
    image: "/food-packaging-design.jpg",
    gallery: ["/food-packaging-showcase.jpg"],
    description: "Creative packaging design for food products.",
  },
  {
    slug: "fashion-brand",
    title: "Fashion Brand",
    category: "Brand Identity",
    image: "/abstract-fashion-logo.png",
    gallery: ["/fashion-brand-showcase.png"],
    description: "Fashion brand identity and visual system.",
  },
  {
    slug: "creative-agency",
    title: "Creative Agency",
    category: "Logo Design",
    image: "/creative-agency-logo.png",
    gallery: ["/creative-agency-showcase.jpg"],
    description: "Logo design for a creative agency.",
  },
]

export default function ProjectPage() {
  const params = useParams()
  const slug = params.slug as string
  const project = projectsData.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-3 py-24">
          <h1 className="text-3xl font-bold text-white">Project not found</h1>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-3 py-6 md:py-24 max-w-full">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{project.title}</h1>
          <p className="text-lg text-gray-400">{project.category}</p>
          <p className="text-base text-gray-500 mt-4">{project.description}</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {project.gallery.map((image, index) => (
            <img
              key={index}
              src={image || "/placeholder.svg"}
              alt={`${project.title} ${index + 1}`}
              loading="lazy"
              className="w-full rounded-lg"
            />
          ))}
        </div>
      </main>
    </div>
  )
}
