"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"

interface BackButtonProps {
  href: string
  label?: string
}

export function BackButton({ href, label = "العودة" }: BackButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={href}>
      <motion.div
        className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-primary/30 bg-card/40 backdrop-blur-lg cursor-pointer"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        style={{
          boxShadow: isHovered
            ? "0 10px 25px -5px rgba(168, 85, 247, 0.3)"
            : "0 5px 15px -3px rgba(168, 85, 247, 0.15)",
        }}
      >
        <motion.svg
          className="w-5 h-5 text-primary rtl:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{ x: isHovered ? -5 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </motion.svg>
        <span className="font-semibold text-foreground">{label}</span>
      </motion.div>
    </Link>
  )
}
