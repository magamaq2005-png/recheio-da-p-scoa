"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Check, Flame } from "lucide-react"
import { CtaButton } from "./cta-button"

const benefits = [
  "Acesso imediato",
  "20 receitas lucrativas",
  "Garantia de 7 dias",
  "Pode vender livremente",
]

export function OfferSection() {
  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-3xl border-2 border-rose/40 bg-card shadow-2xl"
        >
          <div className="flex items-center justify-center gap-2 bg-rose/20 px-4 py-3">
            <Flame className="h-5 w-5 text-brown" />
            <span className="text-sm font-semibold text-brown md:text-base" style={{ fontFamily: "var(--font-inter)" }}>
              Oferta Especial por Tempo Limitado
            </span>
            <Flame className="h-5 w-5 text-brown" />
          </div>

          <div className="flex flex-col items-center gap-8 p-8 md:flex-row md:p-12">
            <div className="flex-shrink-0">
              <Image
                src="/images/ebook-mockup.jpg"
                alt="Ebook Recheios de Pascoa"
                width={280}
                height={350}
                className="rounded-xl shadow-lg"
              />
            </div>

            <div className="flex-1 text-center md:text-left">
              <h3 className="mb-2 text-2xl font-bold text-brown md:text-3xl" style={{ fontFamily: "var(--font-playfair)" }}>
                Recheios de Pascoa Que Dao Certo
              </h3>
              
              <div className="mb-6 flex flex-col items-center gap-1 md:items-start" style={{ fontFamily: "var(--font-inter)" }}>
                <span className="text-lg text-muted-foreground line-through">
                  De R$ 29,90
                </span>
                <span className="text-4xl font-bold text-brown md:text-5xl">
                  R$ 8,90
                </span>
                <span className="text-sm text-muted-foreground">
                  Pagamento unico
                </span>
              </div>

              <ul className="mb-8 flex flex-col gap-3" style={{ fontFamily: "var(--font-inter)" }}>
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-center gap-2 text-brown">
                    <Check className="h-5 w-5 shrink-0 text-rose" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <CtaButton text="GARANTIR MEU ACESSO AGORA" pulse />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
