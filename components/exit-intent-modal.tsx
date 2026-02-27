"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { goToCheckout } from "@/lib/checkout"

export function ExitIntentModal() {
  const [show, setShow] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (dismissed) return

    function handleMouseLeave(e: MouseEvent) {
      if (e.clientY <= 0) {
        setShow(true)
      }
    }

    document.addEventListener("mouseleave", handleMouseLeave)
    return () => document.removeEventListener("mouseleave", handleMouseLeave)
  }, [dismissed])

  useEffect(() => {
    if (dismissed) return

    function handlePopState() {
      setShow(true)
      window.history.pushState(null, "", window.location.href)
    }

    window.history.pushState(null, "", window.location.href)
    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [dismissed])

  function handleDismiss() {
    setShow(false)
    setDismissed(true)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brown/60 px-4 backdrop-blur-sm"
          onClick={handleDismiss}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-md rounded-2xl bg-card p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleDismiss}
              className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-brown"
              aria-label="Fechar"
            >
              <X className="h-6 w-6" />
            </button>

            <h3 className="mb-3 text-2xl font-bold text-brown" style={{ fontFamily: "var(--font-playfair)" }}>
              Espere! Voce vai perder essa oportunidade?
            </h3>
            <p className="mb-6 text-brown-light" style={{ fontFamily: "var(--font-inter)" }}>
              Voce ainda pode garantir os recheios por apenas{" "}
              <strong className="text-brown">R$ 8,90</strong> antes que o valor aumente.
            </p>
            <button
              onClick={goToCheckout}
              className="w-full animate-pulse-cta cursor-pointer rounded-full bg-brown px-6 py-4 text-base font-bold text-primary-foreground shadow-lg transition-all hover:shadow-xl hover:brightness-110"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              SIM, QUERO GARANTIR AGORA
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
