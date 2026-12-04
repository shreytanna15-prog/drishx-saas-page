import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { ProductSection } from "@/components/product-section"
import { WhiteLabelSection } from "@/components/white-label-section"
import { PlatformSection } from "@/components/platform-section"
import { RolloutSection } from "@/components/rollout-section"
import { AudienceSection } from "@/components/audience-section"
import { FaqSection } from "@/components/faq-section"
import { DemoSection } from "@/components/demo-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0F14] text-[#EAF0FA]">
      <Navbar />
      <main className="w-full pt-14">
        <HeroSection />
        <ProblemSection />
        <ProductSection />
        <WhiteLabelSection />
        <PlatformSection />
        <RolloutSection />
        <AudienceSection />
        <FaqSection />
        <DemoSection />
      </main>
      <Footer />
    </div>
  )
}
