"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import Link from "next/link"

interface CyberButtonProps {
  title: string
  href: string
  icon: React.ReactNode
  delay?: number
  variant?: "default" | "large"
}

export function CyberButton({
  title,
  href,
  icon,
  delay = 0,
  variant = "default",
}: CyberButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  const isLarge = variant === "large"

  return (
    <Link href={href}>
      <motion.div
        className="relative cursor-pointer"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Glow effect */}
        <motion.div
          className={`absolute inset-0 rounded-xl blur-lg ${isLarge ? "rounded-2xl" : ""}`}
          style={{
            background: "rgba(168, 85, 247, 0.3)",
          }}
          animate={{
            opacity: isHovered ? 0.6 : 0.2,
            scale: isHovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Main button */}
        <motion.div
          className={`relative overflow-hidden border border-primary/30 bg-card/60 backdrop-blur-lg flex items-center gap-4 ${
            isLarge ? "rounded-2xl p-6 md:p-8" : "rounded-xl p-4 md:p-5"
          }`}
          style={{
            boxShadow: isHovered
              ? "0 15px 30px -10px rgba(168, 85, 247, 0.4), inset 0 0 20px rgba(168, 85, 247, 0.1)"
              : "0 5px 20px -5px rgba(168, 85, 247, 0.2), inset 0 0 10px rgba(168, 85, 247, 0.05)",
          }}
        >
          {/* Icon container */}
          <motion.div
            className={`flex-shrink-0 flex items-center justify-center rounded-lg bg-primary/20 ${
              isLarge ? "w-14 h-14 md:w-16 md:h-16" : "w-10 h-10 md:w-12 md:h-12"
            }`}
            animate={{
              boxShadow: isHovered
                ? "0 0 20px rgba(168, 85, 247, 0.6)"
                : "0 0 0px transparent",
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className={`text-primary ${isLarge ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}
              animate={{
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              {icon}
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.span
            className={`font-semibold text-foreground ${
              isLarge ? "text-xl md:text-2xl" : "text-base md:text-lg"
            }`}
            animate={{
              textShadow: isHovered
                ? "0 0 10px rgba(168, 85, 247, 0.5)"
                : "0 0 0px transparent",
            }}
            transition={{ duration: 0.3 }}
          >
            {title}
          </motion.span>

          {/* Arrow - RTL aware */}
          <motion.div
            className="ms-auto text-primary"
            animate={{
              x: isHovered ? 5 : 0,
              opacity: isHovered ? 1 : 0.5,
            }}
            transition={{ duration: 0.3 }}
          >
            <svg
              className={`rtl:rotate-180 ${isLarge ? "w-6 h-6" : "w-5 h-5"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </motion.div>

          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 opacity-0"
            style={{
              background:
                "linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.1) 45%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0.1) 55%, transparent 60%)",
              backgroundSize: "200% 100%",
            }}
            animate={{
              opacity: isHovered ? 1 : 0,
              backgroundPosition: isHovered ? ["-100% 0%", "200% 0%"] : "-100% 0%",
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
          />
        </motion.div>
      </motion.div>
    </Link>
  )
}
