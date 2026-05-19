import Link from "next/link"
import { Check } from "lucide-react"

const checkItems = [
  "You are a final year student who wants to start early",
  "You have graduated but do not know where to begin",
  "You have been applying and getting no responses",
  "Your CV is not opening doors",
  "You want real paid work experience, not just theory",
  "You are ready to invest seriously in your career",
]

const benefits = [
  { icon: "🧭", title: "Career Clarity Sessions", subtitle: "Find your direction before you take a step" },
  { icon: "📄", title: "CV Revamp", subtitle: "A CV that actually reflects your value" },
  { icon: "💼", title: "LinkedIn Optimisation", subtitle: "So the right people find you" },
  { icon: "🎤", title: "Interview Preparation", subtitle: "Walk in with confidence, not fear" },
  { icon: "🔧", title: "Role-Specific Training", subtitle: "Skills matched to your actual career path" },
  { icon: "🤝", title: "Active Placement", subtitle: "Real organisations, real opportunities" },
  { icon: "👥", title: "Community Access", subtitle: "Peers who are taking this seriously" },
]

export function ForGraduates() {
  return (
    <section className="py-18" id="graduates">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-13 items-center">
          {/* Left Column */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-[18px] h-0.5 bg-lime inline-block shrink-0" />
              <span className="text-[0.71rem] font-bold tracking-[0.1em] uppercase text-forest">
                For Graduates
              </span>
            </div>
            
            <h2 className="text-[clamp(1.55rem,2.8vw,2.1rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-dark mb-3">
              Built For Every Graduate. <strong className="text-navy">Not Just Tech People.</strong>
            </h2>
            
            <p className="text-[0.94rem] text-body leading-[1.75] max-w-[520px]">
              We train and place graduates across all career paths including operations, HR, finance, marketing, sales, and communications.
            </p>
            
            <div className="flex flex-col gap-2.5 my-5.5">
              {checkItems.map((item, index) => (
                <div key={index} className="flex items-start gap-2.5 text-[0.87rem] text-body">
                  <div className="w-[19px] h-[19px] rounded-full bg-lime flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 text-navy" strokeWidth={3} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
            
            <Link
              href="#join"
              className="inline-flex items-center gap-2 bg-lime text-navy px-6.5 py-3 rounded-full text-[0.88rem] font-bold transition-all duration-200 hover:bg-lime2 hover:shadow-[0_6px_18px_rgba(141,198,63,0.38)]"
            >
              Register Your Interest Free
            </Link>
          </div>
          
          {/* Right Column - Benefits Box */}
          <div className="bg-navy rounded-[14px] overflow-hidden">
            <div className="px-5.5 py-4 bg-white/[0.06] border-b border-white/[0.08]">
              <h3 className="text-[0.75rem] font-bold text-lime uppercase tracking-[0.08em]">
                What You Get Inside EcoInterns Hub
              </h3>
            </div>
            
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-3 px-5.5 py-3.5 border-b border-white/[0.06] last:border-b-0 transition-colors duration-150 hover:bg-white/[0.04]"
              >
                <div className="w-8 h-8 rounded-lg bg-lime/[0.12] flex items-center justify-center shrink-0 text-[0.9rem]">
                  {benefit.icon}
                </div>
                <div>
                  <strong className="text-[0.84rem] text-white block mb-0.5">{benefit.title}</strong>
                  <span className="text-[0.76rem] text-white/48">{benefit.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
