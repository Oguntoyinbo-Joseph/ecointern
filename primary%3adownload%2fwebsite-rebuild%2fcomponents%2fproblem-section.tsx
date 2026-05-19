import Image from "next/image"

const problems = [
  { icon: "📄", text: "Your CV does not reflect your actual value" },
  { icon: "📤", text: "You have sent applications and heard nothing back" },
  { icon: "🧭", text: "You do not know which direction to go" },
  { icon: "💵", text: "Internships are hard to find and the ones you find do not pay" },
  { icon: "👀", text: "You are watching others succeed and wondering what you are missing" },
]

export function ProblemSection() {
  return (
    <section className="py-18 bg-offwhite" id="problem">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-13 items-center">
          {/* Left Column */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-[18px] h-0.5 bg-lime inline-block shrink-0" />
              <span className="text-[0.71rem] font-bold tracking-[0.1em] uppercase text-forest">
                The Problem
              </span>
            </div>
            
            <h2 className="text-[clamp(1.55rem,2.8vw,2.1rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-dark mb-3">
              The System Was Not Built For You. <strong className="text-navy">We Are.</strong>
            </h2>
            
            <p className="text-[0.94rem] text-body leading-[1.75] max-w-[520px]">
              Every year, thousands of Nigerian graduates enter the job market — qualified, eager, and completely unprepared. Not because they are not smart. Because nobody trained them for the real world.
            </p>
            
            <div className="mt-6 flex flex-col gap-2.5">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 px-3.5 py-3 rounded-[9px] bg-white border border-gray2 transition-all duration-200 hover:border-lime hover:translate-x-[3px]"
                >
                  <div className="w-[30px] h-[30px] rounded-[7px] bg-gray1 flex items-center justify-center shrink-0 text-[0.88rem] mt-0.5">
                    {problem.icon}
                  </div>
                  <p className="text-[0.86rem] text-body pt-1">{problem.text}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Column */}
          <div>
            <div className="bg-navy rounded-[14px] px-8 py-9 text-center">
              <blockquote className="text-[clamp(1rem,1.8vw,1.22rem)] font-bold leading-[1.4] text-white mb-3">
                You are not behind. You are just missing the right system.
              </blockquote>
              <p className="text-lime text-[0.88rem] font-semibold">
                EcoInterns Hub is that system.
              </p>
            </div>
            
            <div className="rounded-[14px] overflow-hidden h-[220px] mt-5 relative">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80"
                alt="Graduate searching for jobs"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
