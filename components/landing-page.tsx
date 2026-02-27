"use client"

import { HeroSection } from "./hero-section"
import { PainSection } from "./pain-section"
import { TransformationSection } from "./transformation-section"
import { CountdownSection } from "./countdown-section"
import { OfferSection } from "./offer-section"
import { GuaranteeSection } from "./guarantee-section"
import { FinalCtaSection } from "./final-cta-section"
import { ExitIntentModal } from "./exit-intent-modal"
import { StickyCta } from "./sticky-cta"

export function LandingPage() {
  return (
    <>
      <main className="min-h-screen">
        <HeroSection />
        <PainSection />
        <TransformationSection />
        <CountdownSection />
        <OfferSection />
        <GuaranteeSection />
        <FinalCtaSection />
        <footer className="bg-brown px-4 py-6 text-center">
          <p className="text-sm text-cream/70" style={{ fontFamily: "var(--font-inter)" }}>
            Todos os direitos reservados. Este produto e vendido pela plataforma Kiwify.
          </p>
        </footer>
      </main>
      <ExitIntentModal />
      <StickyCta />
    </>
  )
}
