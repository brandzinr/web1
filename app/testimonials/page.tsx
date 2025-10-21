"use client"

import { Header } from "@/components/header"

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Tech Startup",
      text: "Adnan's design work transformed our brand identity. His attention to detail and creative approach exceeded our expectations.",
      image: "/abstract-profile.png",
    },
    {
      name: "Michael Chen",
      company: "E-commerce Brand",
      text: "Working with Adnan was seamless. He understood our vision immediately and delivered designs that perfectly captured our brand essence.",
      image: "/abstract-profile.png",
    },
    {
      name: "Emma Davis",
      company: "Design Agency",
      text: "Adnan is a true professional. His design skills and communication throughout the project were outstanding. Highly recommended!",
      image: "/abstract-profile.png",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-24 md:py-32">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">Testimonials</h1>
        <p className="text-xl text-muted-foreground mb-12">What clients say about working with me.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-border p-8 transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-bold text-foreground">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
