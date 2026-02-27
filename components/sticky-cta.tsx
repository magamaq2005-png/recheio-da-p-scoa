"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { goToCheckout } from "@/lib/checkout"

export function StickyCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 400)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-beige bg-card/95 px-4 py-3 shadow-2xl backdrop-blur-md md:hidden"
        >
          <button
            onClick={goToCheckout}
            className="w-full cursor-pointer rounded-full bg-brown px-6 py-4 text-sm font-bold text-primary-foreground shadow-lg"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            GARANTIR POR R$ 8,90
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
