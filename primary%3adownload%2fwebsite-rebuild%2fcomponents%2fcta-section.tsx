import Link from "next/link"
import { ArrowRight } from "lucide-react"

const ctaCards = [
  {
    title: "For Graduates",
    description: "Stop waiting. Start building. Register your interest today. It is free to join and the first step costs you nothing.",
    link: "https://chat.whatsapp.com/HX9irD2XHmj7b6dfvYItEC?mode=gi_t",
    linkText: "Join the Community",
  },
  {
    title: "For Organisations",
    description: "Skip the sourcing stress. Get talent that is trained, assessed, and ready from day one. Zero placement, zero fee risk.",
    link: "mailto:hello@vacconsults.com",
    linkText: "Partner With Us",
  },
  {
    title: "For Sponsors",
    description: "Invest in the next generation. Get first access to top graduates before they hit the open market. Sponsor a cohort.",
    link: "mailto:hello@vacconsults.com",
    linkText: "Sponsor a Cohort",
  },
]

export function CTASection() {
  return (
    <section className="py-20 bg-offwhite" id="join">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="text-center max-w-[620px] mx-auto mb-11">
          <div className="flex items-center gap-2 mb-2.5 justify-center">
            <span className="w-[18px] h-0.5 bg-lime inline-block shrink-0" />
            <span className="text-[0.71rem] font-bold tracking-[0.1em] uppercase text-forest">
              Get Started
            </span>
          </div>
          
          <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold text-navy mb-2.5 tracking-[-0.02em]">
            Let Us Build This Together.
          </h2>
          
          <p className="text-[0.94rem] text-body leading-[1.7]">
            Whether you are a graduate ready to invest in your future, an organisation looking for trained talent, or a partner who wants to be part of something meaningful — EcoInterns Hub is where it starts.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4.5">
          {ctaCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-[13px] border border-gray2 px-5.5 py-6.5 text-left transition-all duration-300 hover:shadow-[0_8px_32px_rgba(26,10,75,0.14)] hover:border-lime hover:-translate-y-[3px]"
            >
              <h3 className="text-[0.94rem] font-bold text-navy mb-2">{card.title}</h3>
              <p className="text-[0.82rem] text-body leading-[1.6] mb-4">{card.description}</p>
              <Link
                href={card.link}
                className="text-[0.82rem] font-bold text-forest inline-flex items-center gap-1.5 transition-all duration-150 hover:gap-2.5"
              >
                {card.linkText}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
