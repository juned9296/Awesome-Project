"use client"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation";

export function CTASection() {
   const router = useRouter();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="bg-gradient-to-r from-black-900 to-slate-900 rounded-2xl p-12 text-center border border-slate-700">
          <div className="inline-block bg-gradient-to-r from-[#002252]/20 to-blue-600/20 text-blue-400 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-[#002252]/20 backdrop-blur-sm">
            CTA
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto text-balance mb-8">
            Empower your business with cutting-edge AI technology that transforms raw data into actionable insights.
          </p>
          <Button 
         onClick={() => router.push("/contact")}
          className="bg-gradient-to-r from-[#002252] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-full text-lg shadow-lg shadow-[#002252]/25 hover:shadow-blue-600/25 transition-all duration-300 hover:scale-105">
            <span className="mr-2">→</span>
            Book a Demo
          </Button>
        </div>
      </div>
    </section>
  )
}
