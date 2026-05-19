const revenueItems = [
  {
    number: "01",
    title: "Cohort Training Fees",
    description: "Graduates pay to join each cohort. Accessible but not free — because people invest more when they have invested financially.",
    price: "Join the next cohort",
  },
  {
    number: "02",
    title: "Placement Fees (Nigeria)",
    description: "Nigerian SMEs pay a flat placement fee per intern placed. Simpler and lower than traditional senior recruitment.",
    price: "Flat fee per placement",
  },
  {
    number: "03",
    title: "International Placement",
    description: "International companies pay a fixed rate for access to pre-trained, remote-ready Nigerian interns. Premium service.",
    price: "Premium fee per placement",
  },
  {
    number: "04",
    title: "Corporate Sponsorship",
    description: "Companies sponsor an entire cohort in exchange for first access to top graduates. Pay upfront, get trained talent delivered.",
    price: "Custom sponsorship packages",
  },
]

export function RevenueModel() {
  return (
    <section className="py-18" id="revenue">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[560px]">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-[18px] h-0.5 bg-lime inline-block shrink-0" />
            <span className="text-[0.71rem] font-bold tracking-[0.1em] uppercase text-forest">
              Business Model
            </span>
          </div>
          
          <h2 className="text-[clamp(1.55rem,2.8vw,2.1rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-dark mb-3">
            Two Sides.<strong className="text-navy">One Ecosystem.</strong>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4.5 mt-9">
          {revenueItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[13px] border border-gray2 p-5.5 relative overflow-hidden transition-all duration-300 hover:border-lime hover:shadow-[0_2px_16px_rgba(26,10,75,0.08)] hover:-translate-y-[3px]"
            >
              <div className="absolute top-2.5 right-3 text-[2.8rem] font-black text-gray1 leading-none pointer-events-none">
                {item.number}
              </div>
              <h3 className="text-[0.9rem] font-bold text-navy mb-2 relative">{item.title}</h3>
              <p className="text-[0.8rem] text-body leading-[1.6] mb-3.5 relative">{item.description}</p>
              <span className="inline-block bg-lime/[0.11] text-forest text-[0.76rem] font-bold px-3 py-1 rounded-full border border-forest/20 relative">
                {item.price}
              </span>
            </div>
          ))}
        </div>
        
        <p className="text-center mt-8 text-[0.96rem] font-semibold text-gray3 italic">
          Two sides. One ecosystem.
          <br />
          <strong className="text-navy not-italic">All feeding each other.</strong>
        </p>
      </div>
    </section>
  )
}
