import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="pt-[66px] grid grid-cols-1 lg:grid-cols-2 min-h-screen" id="home">
      {/* Left Side */}
      <div className="bg-navy px-6 sm:px-8 lg:px-12 xl:px-15 py-16 lg:py-16 flex flex-col justify-center relative overflow-hidden">
        {/* Decorative Circle */}
        <div className="absolute w-[280px] h-[280px] rounded-full bg-lime/[0.07] -bottom-20 -left-20 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-lime/[0.13] border border-lime/[0.28] text-lime text-[0.73rem] font-bold px-3.5 py-1.5 rounded-full tracking-[0.06em] uppercase mb-6 w-fit">
            <span className="w-1.5 h-1.5 bg-lime rounded-full animate-blink shrink-0" />
            A VAC Consults Initiative
          </div>
          
          <h1 className="text-[clamp(2rem,3.5vw,2.8rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-white mb-4">
            You Graduated.
            <br />
            <strong className="text-lime">Now What?</strong>
          </h1>
          
          <p className="text-[clamp(0.88rem,1.3vw,0.98rem)] text-white/[0.68] leading-[1.72] max-w-[420px] mb-8">
            EcoInterns Hub is the ecosystem that takes you from confused graduate to confident, job-ready professional and connects you with organisations ready to hire.
          </p>
          
          <div className="flex gap-3 flex-wrap mb-10">
            <Link
              href="#join"
              className="bg-lime text-navy px-6 py-3 rounded-full font-bold text-[0.88rem] transition-all duration-200 hover:bg-lime2 hover:shadow-[0_6px_18px_rgba(141,198,63,0.42)]"
            >
              Join the Community Free
            </Link>
            <Link
              href="#organisations"
              className="bg-white/[0.09] text-white px-6 py-3 rounded-full font-semibold text-[0.88rem] border-[1.5px] border-white/20 transition-all duration-200 hover:bg-white/[0.16] hover:border-white/[0.38]"
            >
              Partner With Us
            </Link>
          </div>
          
          <div className="flex border border-white/10 rounded-[10px] overflow-hidden flex-wrap">
            <div className="flex-1 min-w-[50%] sm:min-w-0 px-2.5 py-3.5 text-center border-r border-white/10">
              <div className="text-2xl font-extrabold text-lime leading-none">5</div>
              <div className="text-[0.68rem] text-white/45 mt-1 uppercase tracking-[0.04em]">Steps to Placement</div>
            </div>
            <div className="flex-1 min-w-[50%] sm:min-w-0 px-2.5 py-3.5 text-center">
              <div className="text-2xl font-extrabold text-lime leading-none">3</div>
              <div className="text-[0.68rem] text-white/45 mt-1 uppercase tracking-[0.04em]">Audience Types</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right Side */}
      <div className="relative h-[300px] sm:h-[400px] lg:h-auto overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&auto=format&fit=crop&q=80"
          alt="Graduates in training session"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/25 to-transparent" />
        
        {/* Hero Card */}
        <div className="absolute bottom-7 left-6 right-6 bg-white/[0.96] rounded-[10px] p-5 shadow-[0_8px_32px_rgba(26,10,75,0.14)]">
          <strong className="text-[0.88rem] font-bold text-navy block mb-1">Train. Assess. Place.</strong>
          <p className="text-[0.8rem] text-body leading-[1.5]">
            We walk with you through the entire journey — from career clarity to your first paid internship and beyond.
          </p>
        </div>
      </div>
    </section>
  )
}
