"use client"

import { motion } from "framer-motion"
import { CtaButton } from "./cta-button"

export function FinalCtaSection() {
  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <h2 className="text-2xl font-bold text-brown md:text-3xl lg:text-4xl" style={{ fontFamily: "var(--font-playfair)" }}>
            Comece hoje e aproveite a Pascoa para vender mais.
          </h2>
          <p className="text-lg text-brown-light" style={{ fontFamily: "var(--font-inter)" }}>
            Nao perca essa oportunidade. Invista apenas R$ 8,90 e transforme sua Pascoa.
          </p>
          <CtaButton text="QUERO ACESSO IMEDIATO AGORA" pulse />
        </motion.div>
      </div>
    </section>
  )
}
