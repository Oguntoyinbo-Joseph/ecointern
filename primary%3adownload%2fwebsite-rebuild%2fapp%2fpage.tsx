import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ProblemSection } from "@/components/problem-section"
import { HowItWorks } from "@/components/how-it-works"
import { TrainAssessPlace } from "@/components/train-assess-place"
import { ForGraduates } from "@/components/for-graduates"
import { ForOrganisations } from "@/components/for-organisations"
import { RevenueModel } from "@/components/revenue-model"
import { WhyDifferent } from "@/components/why-different"
import { TrustSection } from "@/components/trust-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <TrainAssessPlace />
      <ForGraduates />
      <ForOrganisations />
      <RevenueModel />
      <WhyDifferent />
      <TrustSection />
      <CTASection />
      <Footer />
    </main>
  )
}
