"use client"

import { goToCheckout } from "@/lib/checkout"

interface CtaButtonProps {
  text: string
  pulse?: boolean
  className?: string
}

export function CtaButton({ text, pulse = false, className = "" }: CtaButtonProps) {
  return (
    <button
      onClick={goToCheckout}
      className={`
        inline-flex w-full cursor-pointer items-center justify-center 
        rounded-full bg-brown px-8 py-5 text-base font-bold 
        text-primary-foreground shadow-lg transition-all 
        hover:shadow-xl hover:brightness-110
        md:w-auto md:text-lg
        ${pulse ? "animate-pulse-cta" : ""}
        ${className}
      `}
      style={{ fontFamily: "var(--font-inter)" }}
    >
      {text}
    </button>
  )
}
