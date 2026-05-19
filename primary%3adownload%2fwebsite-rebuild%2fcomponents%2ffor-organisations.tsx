import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const orgCards = [
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&fit=crop&q=80",
    tag: "Nigerian SMEs",
    title: "Nigerian SMEs",
    description: "Pre-trained, job-ready interns without the sourcing headache. Lower cost. Higher quality. Faster onboarding.",
  },
  {
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&auto=format&fit=crop&q=80",
    tag: "International Companies",
    title: "International Companies",
    description: "Skilled, English-speaking Nigerian interns at a fraction of local hire cost. Fully remote-ready and professionally assessed.",
  },
  {
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&auto=format&fit=crop&q=80",
    tag: "Corporate Sponsors",
    title: "Corporate Sponsors",
    description: "Sponsor a cohort and get first access to top graduates before they hit the open market. Build your talent pipeline.",
  },
]

const whyReasons = [
  "Candidates are trained before they reach you",
  "We assess reliability, not just qualifications",
  "Placement support and follow-up included",
  "Backed by VAC Consults&apos; recruitment expertise",
  "No placement, no fee — zero risk",
  "All career paths covered, not just tech",
]

export function ForOrganisations() {
  return (
    <section className="py-18 bg-offwhite" id="organisations">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[540px]">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-[18px] h-0.5 bg-lime inline-block shrink-0" />
            <span className="text-[0.71rem] font-bold tracking-[0.1em] uppercase text-forest">
              For Organisations
            </span>
          </div>
          
          <h2 className="text-[clamp(1.55rem,2.8vw,2.1rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-dark mb-3">
            Stop Sorting Through CVs. Get Interns Who Are <strong className="text-navy">Already Ready.</strong>
          </h2>
          
          <p className="text-[0.94rem] text-body leading-[1.75] max-w-[520px]">
            Every graduate we send you has been trained, assessed, and matched to your organisation&apos;s specific needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4.5 mt-8">
          {orgCards.map((card, index) => (
            <div
              key={index}
              className="rounded-[13px] overflow-hidden border border-gray2 bg-white transition-all duration-300 hover:shadow-[0_8px_32px_rgba(26,10,75,0.14)] hover:-translate-y-1 hover:border-lime group"
            >
              <div className="h-[150px] overflow-hidden relative">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-400 group-hover:scale-[1.06]"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-white text-navy text-[0.68rem] font-bold px-2.5 py-1 rounded-full">
                  {card.tag}
                </span>
              </div>
              <div className="p-4.5">
                <h3 className="text-[0.92rem] font-bold text-navy mb-1">{card.title}</h3>
                <p className="text-[0.82rem] text-body leading-[1.6]">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8">
          <h3 className="text-[0.88rem] font-bold text-dark mb-3.5">Why Organisations Choose EcoInterns Hub</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {whyReasons.map((reason, index) => (
              <div key={index} className="flex items-start gap-2 text-[0.84rem] text-body leading-[1.5]">
                <ArrowRight className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <span dangerouslySetInnerHTML={{ __html: reason }} />
              </div>
            ))}
          </div>
          
          <Link
            href="mailto:hello@vacconsults.com"
            className="inline-flex items-center gap-2 bg-lime text-navy px-6.5 py-3 rounded-full text-[0.88rem] font-bold transition-all duration-200 hover:bg-lime2 hover:shadow-[0_6px_18px_rgba(141,198,63,0.38)] mt-6"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </section>
  )
}
