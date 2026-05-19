import Image from "next/image"

export function TrustSection() {
  return (
    <section className="py-18 bg-navy">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="rounded-[14px] overflow-hidden h-[300px] lg:h-[380px] relative hidden sm:block">
            <Image
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&auto=format&fit=crop&q=80"
              alt="Professional team at work"
              fill
              className="object-cover"
            />
          </div>
          
          {/* Content */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-[18px] h-0.5 bg-lime inline-block shrink-0" />
              <span className="text-[0.71rem] font-bold tracking-[0.1em] uppercase text-lime">
                Built on Real Expertise
              </span>
            </div>
            
            <h2 className="text-[clamp(1.55rem,2.8vw,2.1rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-white mb-3">
              Backed by VAC Consults. <strong className="text-lime">Built on Real Results.</strong>
            </h2>
            
            <p className="text-[0.94rem] text-white/65 leading-[1.75] max-w-[520px]">
              EcoInterns Hub is a VAC Consults initiative — a recruitment consultancy with deep experience connecting African talent with organisations locally and internationally. The relationships are already there. The trust is already there. We are simply opening the door wider for you.
            </p>
            
            <div className="bg-white/[0.06] border-l-4 border-lime rounded-r-[10px] px-6.5 py-5.5 mt-5.5">
              <blockquote className="text-[0.92rem] font-semibold text-white leading-[1.68] italic">
                We train graduates. We assess them. We place them. And we do it across all career paths, not just tech.
              </blockquote>
              <cite className="block mt-2 text-lime text-[0.8rem] font-bold not-italic">
                EcoInterns Hub — A VAC Consults Initiative
              </cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
