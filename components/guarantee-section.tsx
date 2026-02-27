"use client"

import { motion } from "framer-motion"
import { ShieldCheck } from "lucide-react"

export function GuaranteeSection() {
  return (
    <section className="bg-beige/60 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <ShieldCheck className="h-16 w-16 text-rose" />
          <h2 className="text-2xl font-bold text-brown md:text-3xl lg:text-4xl" style={{ fontFamily: "var(--font-playfair)" }}>
            Garantia Total de 7 Dias
          </h2>
          <p className="text-lg leading-relaxed text-brown-light" style={{ fontFamily: "var(--font-inter)" }}>
            Se por qualquer motivo voce nao gostar, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
