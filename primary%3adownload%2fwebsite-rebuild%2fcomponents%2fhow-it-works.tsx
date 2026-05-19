const steps = [
  {
    number: "01",
    title: "Join the Community",
    description: "Sign up free. Join our WhatsApp community and stay informed about upcoming cohorts.",
  },
  {
    number: "02",
    title: "Enter a Cohort",
    description: "Structured training covering career clarity, CV, LinkedIn, interviews and role-specific skills.",
  },
  {
    number: "03",
    title: "Get Assessed",
    description: "Assessed on knowledge, communication, reliability and professionalism.",
  },
  {
    number: "04",
    title: "Get Placed",
    description: "Matched with partner organisations in Nigeria or internationally.",
  },
  {
    number: "05",
    title: "Build Your Future",
    description: "Top performers feed into VAC Consults&apos; senior recruitment pipeline.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-18" id="how">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="text-center max-w-[520px] mx-auto">
          <div className="flex items-center gap-2 mb-2.5 justify-center">
            <span className="w-[18px] h-0.5 bg-lime inline-block shrink-0" />
            <span className="text-[0.71rem] font-bold tracking-[0.1em] uppercase text-forest">
              The Journey
            </span>
          </div>
          
          <h2 className="text-[clamp(1.55rem,2.8vw,2.1rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-dark mb-3 text-center">
            From Graduate to <strong className="text-navy">Placed</strong>
          </h2>
          
          <p className="text-[0.94rem] text-body leading-[1.75] max-w-[520px] text-center mx-auto">
            Five clear steps from where you are to where you want to be.
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-11 relative">
          {/* Connection Line (desktop only) */}
          <div className="hidden lg:block absolute top-[30px] left-[10%] right-[10%] h-0.5 bg-gray2 z-0" />
          
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center px-1.5 relative z-10 group"
            >
              <div className="w-15 h-15 rounded-full bg-white border-2 border-gray2 flex items-center justify-center text-[0.9rem] font-extrabold text-gray3 mb-3.5 transition-all duration-300 shadow-[0_0_0_5px_white] group-hover:bg-navy group-hover:border-lime group-hover:text-lime group-hover:shadow-[0_0_0_5px_white,0_0_0_7px_rgba(141,198,63,0.3)]">
                {step.number}
              </div>
              <h3 className="text-[0.82rem] font-bold text-dark mb-1">{step.title}</h3>
              <p className="text-[0.76rem] text-gray3 leading-[1.5]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
