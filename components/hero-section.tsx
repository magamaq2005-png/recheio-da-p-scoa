"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { CheckCircle } from "lucide-react"
import { CtaButton } from "./cta-button"

const bullets = [
  "Prontos em minutos",
  "Ingredientes faceis de encontrar",
  "Ideais para vender na Pascoa",
  "Com e sem cozimento",
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-12 md:py-20 lg:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 lg:flex-row lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 text-center lg:text-left"
        >
          <h1 className="mb-6 text-3xl font-bold leading-tight text-brown md:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-playfair)" }}>
            Os Recheios de Pascoa Que Realmente Dao Certo — Simples, Cremosos e Economicos
          </h1>
          <p className="mb-8 text-lg text-brown-light md:text-xl" style={{ fontFamily: "var(--font-inter)" }}>
            Aprenda receitas praticas e lucrativas mesmo que voce esteja comecando agora.
          </p>
          <ul className="mb-8 flex flex-col gap-3" style={{ fontFamily: "var(--font-inter)" }}>
            {bullets.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="flex items-center gap-3 text-brown"
              >
                <CheckCircle className="h-5 w-5 shrink-0 text-rose" />
                <span className="text-base md:text-lg">{item}</span>
              </motion.li>
            ))}
          </ul>
          <CtaButton text="QUERO MEUS RECHEIOS AGORA" pulse />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex-1"
        >
          <div className="animate-float relative">
            <Image
              src="/images/hero-mockup.jpg"
              alt="Ovos de Pascoa com recheios cremosos e gourmet"
              width={600}
              height={450}
              className="rounded-2xl shadow-2xl"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
