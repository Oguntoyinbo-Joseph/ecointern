const differences = [
  {
    title: "Not Just Tech",
    description: "We train and place graduates across all career paths, not just developers.",
  },
  {
    title: "We Train AND Place",
    description: "We take graduates through the full journey and actively place them. Not a job board. Not just a bootcamp.",
  },
  {
    title: "We Know Our Graduates Personally",
    description: "We have spent weeks in a cohort with them. We know who shows up and who communicates well.",
  },
  {
    title: "Backed by VAC Consults",
    description: "Real corporate relationships, real hiring experience, real credibility. The trust is already there.",
  },
  {
    title: "Global Positioning for Nigerian Talent",
    description: "We package Nigerian interns for international companies — a gap no platform is filling properly.",
  },
  {
    title: "The Pipeline Effect",
    description: "Interns we place today become senior candidates tomorrow, feeding directly into VAC Consults&apos; recruitment network.",
  },
]

export function WhyDifferent() {
  return (
    <section className="py-18 bg-offwhite" id="different">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-13">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-[18px] h-0.5 bg-lime inline-block shrink-0" />
              <span className="text-[0.71rem] font-bold tracking-[0.1em] uppercase text-forest">
                Why EcoInterns Hub
              </span>
            </div>
            
            <h2 className="text-[clamp(1.55rem,2.8vw,2.1rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-dark mb-3">
              What Makes Us <strong className="text-navy">Different</strong>
            </h2>
            
            <p className="text-[0.94rem] text-body leading-[1.75] max-w-[520px] mb-6">
              There are job boards. There are bootcamps. There are LinkedIn courses. None of them do what we do.
            </p>
            
            <div className="flex flex-col">
              {differences.map((diff, index) => (
                <div
                  key={index}
                  className="py-4 border-b border-gray2 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <h3 className="text-[0.9rem] font-bold text-navy mb-1">{diff.title}</h3>
                  <p className="text-[0.83rem] text-body leading-[1.6]" dangerouslySetInnerHTML={{ __html: diff.description }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
