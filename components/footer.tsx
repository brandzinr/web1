"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"

export function Footer() {
  const router = useRouter()

  return (
    <footer className="bg-[#2d4a47] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Left Column - Navigation */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="underline hover:opacity-80 transition-opacity">
              Home
            </Link>
            <Link href="/portfolio" className="underline hover:opacity-80 transition-opacity">
              Projects
            </Link>
            <Link href="#" className="underline hover:opacity-80 transition-opacity">
              Privacy Policy
            </Link>
          </div>

          {/* Center Column - CTA */}
          <div className="flex flex-col items-center justify-center gap-6">
            <h3 className="text-xl md:text-2xl font-bold text-center">Seen enough? Ready to get the ball rolling?</h3>
            <button
              onClick={() => router.push("/contact")}
              className="px-8 py-3 border-2 border-white text-white font-semibold hover:bg-white hover:text-[#2d4a47] transition-colors rounded-lg"
            >
              LET'S START A PROJECT
            </button>
          </div>

          {/* Right Column - Social Links */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <a href="#" className="underline hover:opacity-80 transition-opacity">
              Instagram
            </a>
            <a href="#" className="underline hover:opacity-80 transition-opacity">
              Behance
            </a>
            <a href="#" className="underline hover:opacity-80 transition-opacity">
              Linkedin
            </a>
            <a
              href="mailto:hello@adnanakif.com"
              className="underline hover:opacity-80 transition-opacity text-[#4ade80]"
            >
              Email Me Here
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8 flex justify-center">
          <div className="text-2xl font-bold text-[#4ade80]">ADNAN</div>
        </div>
      </div>
    </footer>
  )
}
