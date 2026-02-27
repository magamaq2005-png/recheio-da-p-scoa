"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import { CtaButton } from "./cta-button"

const benefits = [
  "Textura cremosa e consistente",
  "Sabor equilibrado e profissional",
  "Custo baixo e alta margem",
  "Receitas explicadas passo a passo",
]

export function TransformationSection() {
  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-2xl font-bold text-brown md:text-3xl lg:text-4xl"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Imagine produzir recheios perfeitos ja na primeira tentativa
        </motion.h2>
        <div className="mb-10 grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-3 rounded-xl border border-rose/30 bg-card p-5 shadow-sm"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              <Sparkles className="h-6 w-6 shrink-0 text-rose" />
              <span className="text-base text-brown md:text-lg">{benefit}</span>
            </motion.div>
          ))}
        </div>
        <CtaButton text="EU QUERO ESSA FACILIDADE" />
      </div>
    </section>
  )
}
