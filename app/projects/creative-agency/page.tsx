import { Header } from "@/components/header"
import Link from "next/link"

export default function CreativeAgencyProject() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-3 py-6 md:py-24 max-w-full">
        <Link href="/" className="text-gray-400 hover:text-white mb-8 inline-block">
          ← Back to Works
        </Link>
        <div className="max-w-full">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Fashion Brand</h1>
          <p className="text-gray-400 text-lg mb-8">Packaging Design</p>
          <div className="bg-[#1c1c1c] rounded-lg overflow-hidden mb-8">
            <img src="/eco-friendly-packaging.png" alt="Fashion Brand" className="w-full h-auto" />
          </div>
          <div className="prose prose-invert max-w-none">
            <p className="text-gray-300 text-lg leading-relaxed">
              Fashion Brand is an elegant packaging design project that elevates the unboxing experience. The design
              reflects luxury, sophistication, and attention to detail.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
