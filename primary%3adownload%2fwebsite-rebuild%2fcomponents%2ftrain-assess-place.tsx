import Image from "next/image"

const cards = [
  {
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&auto=format&fit=crop&q=80",
    badge: "Step 1 — Train",
    title: "Cohort-Based Training",
    description: "Career direction, CV writing, LinkedIn optimisation, interview preparation, and role-specific skills. Covering every career path, not just tech.",
  },
  {
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80",
    badge: "Step 2 — Assess",
    title: "Real-World Assessment",
    description: "Before placement, every graduate is assessed on communication, reliability and professionalism. Organisations receive someone who is genuinely ready.",
  },
  {
    image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&auto=format&fit=crop&q=80",
    badge: "Step 3 — Place",
    title: "Active Placement",
    description: "We match trained graduates with Nigerian SMEs and international organisations. We do not leave placement to chance.",
  },
]

export function TrainAssessPlace() {
  return (
    <section className="py-18 bg-offwhite" id="tap">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="text-center max-w-[540px] mx-auto">
          <div className="flex items-center gap-2 mb-2.5 justify-center">
            <span className="w-[18px] h-0.5 bg-lime inline-block shrink-0" />
            <span className="text-[0.71rem] font-bold tracking-[0.1em] uppercase text-forest">
              Our Promise
            </span>
          </div>
          
          <h2 className="text-[clamp(1.55rem,2.8vw,2.1rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-dark mb-3 text-center">
            We Do Not Just Train You. <strong className="text-navy">We Place You.</strong>
          </h2>
          
          <p className="text-[0.94rem] text-body leading-[1.75] max-w-[540px] text-center mx-auto">
            Most platforms do one or the other. EcoInterns Hub walks with you through the entire journey.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5.5 mt-10">
          {cards.map((card, index) => (
            <div
              key={index}
              className="rounded-[14px] overflow-hidden border border-gray2 bg-white transition-all duration-300 hover:shadow-[0_8px_32px_rgba(26,10,75,0.14)] hover:-translate-y-1 group"
            >
              <div className="h-[190px] overflow-hidden relative">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <span className="absolute top-3 left-3 bg-navy text-lime text-[0.68rem] font-bold px-3 py-1 rounded-full uppercase tracking-[0.07em]">
                  {card.badge}
                </span>
              </div>
              <div className="px-5.5 py-5">
                <h3 className="text-[1rem] font-bold text-navy mb-2">{card.title}</h3>
                <p className="text-[0.84rem] text-body leading-[1.65]">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
