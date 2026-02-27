"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

const COUNTDOWN_KEY = "pascoa-countdown-end"
const DURATION_MINUTES = 15

function getEndTime(): number {
  if (typeof window === "undefined") return Date.now() + DURATION_MINUTES * 60 * 1000

  const stored = localStorage.getItem(COUNTDOWN_KEY)
  if (stored) {
    const end = parseInt(stored, 10)
    if (end > Date.now()) return end
  }

  const end = Date.now() + DURATION_MINUTES * 60 * 1000
  localStorage.setItem(COUNTDOWN_KEY, end.toString())
  return end
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<{ min: string; sec: string } | null>(null)

  useEffect(() => {
    const endTime = getEndTime()

    function update() {
      const diff = endTime - Date.now()
      if (diff <= 0) {
        setTimeLeft({ min: "00", sec: "00" })
        return
      }
      const min = Math.floor(diff / 60000)
      const sec = Math.floor((diff % 60000) / 1000)
      setTimeLeft({
        min: min.toString().padStart(2, "0"),
        sec: sec.toString().padStart(2, "0"),
      })
    }

    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="bg-brown px-4 py-12 md:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-2xl font-bold text-primary-foreground md:text-3xl"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Oferta Especial Expira Em:
        </motion.h2>
        <div className="flex items-center justify-center gap-4" style={{ fontFamily: "var(--font-inter)" }}>
          <div className="flex flex-col items-center">
            <span className="block rounded-xl bg-cream px-6 py-4 text-4xl font-bold text-brown md:px-8 md:py-5 md:text-6xl">
              {timeLeft?.min ?? "--"}
            </span>
            <span className="mt-2 text-sm text-cream/80">minutos</span>
          </div>
          <span className="text-4xl font-bold text-primary-foreground md:text-6xl">:</span>
          <div className="flex flex-col items-center">
            <span className="block rounded-xl bg-cream px-6 py-4 text-4xl font-bold text-brown md:px-8 md:py-5 md:text-6xl">
              {timeLeft?.sec ?? "--"}
            </span>
            <span className="mt-2 text-sm text-cream/80">segundos</span>
          </div>
        </div>
      </div>
    </section>
  )
}
