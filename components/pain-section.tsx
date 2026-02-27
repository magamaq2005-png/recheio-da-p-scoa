"use client"

import { motion } from "framer-motion"
import { XCircle } from "lucide-react"

const painPoints = [
  "Recheio que nao da ponto",
  "Receita que desanda",
  "Ingredientes caros demais",
  "Medo de errar e nao vender",
]

export function PainSection() {
  return (
    <section className="bg-beige/60 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-2xl font-bold text-brown md:text-3xl lg:text-4xl"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Voce ja perdeu dinheiro tentando acertar o recheio?
        </motion.h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {painPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-3 rounded-xl bg-card p-5 shadow-sm"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              <XCircle className="h-6 w-6 shrink-0 text-destructive" />
              <span className="text-base text-brown md:text-lg">{point}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
