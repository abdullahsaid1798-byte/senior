"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import Link from "next/link"

interface CyberCardProps {
  title: string
  href: string
  icon?: React.ReactNode
  delay?: number
}

export function CyberCard({ title, href, icon, delay = 0 }: CyberCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={href}>
      <motion.div
        className="relative group cursor-pointer"
        initial={{ opacity: 0, y: 50, rotateX: -15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.6, delay, ease: "easeOut" }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.05, y: -10 }}
        whileTap={{ scale: 0.98 }}
        style={{ perspective: "1000px" }}
      >
        {/* Glow effect behind card */}
        <motion.div
          className="absolute inset-0 rounded-2xl blur-xl"
          style={{
            background: "linear-gradient(135deg, rgba(168, 85, 247, 0.4) 0%, rgba(139, 92, 246, 0.2) 100%)",
          }}
          animate={{
            opacity: isHovered ? 0.8 : 0.3,
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Main card */}
        <motion.div
          className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card/80 backdrop-blur-xl p-8 md:p-10"
          style={{
            boxShadow: isHovered
              ? "0 25px 50px -12px rgba(168, 85, 247, 0.4), inset 0 0 30px rgba(168, 85, 247, 0.1)"
              : "0 10px 40px -10px rgba(168, 85, 247, 0.2), inset 0 0 20px rgba(168, 85, 247, 0.05)",
            transformStyle: "preserve-3d",
          }}
          animate={{
            rotateY: isHovered ? 5 : 0,
            rotateX: isHovered ? -5 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Corner accents - RTL aware */}
          <div className="absolute top-0 end-0 w-20 h-20 border-t-2 border-e-2 border-primary/50 rounded-te-2xl" />
          <div className="absolute bottom-0 start-0 w-20 h-20 border-b-2 border-s-2 border-primary/50 rounded-bs-2xl" />

          {/* Animated border */}
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.5), transparent)",
              backgroundSize: "200% 100%",
            }}
            animate={{
              backgroundPosition: isHovered ? ["0% 0%", "200% 0%"] : "0% 0%",
            }}
            transition={{
              duration: 1.5,
              repeat: isHovered ? Infinity : 0,
              ease: "linear",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center gap-6">
            {icon && (
              <motion.div
                className="text-5xl md:text-6xl"
                animate={{
                  y: isHovered ? -5 : 0,
                  scale: isHovered ? 1.1 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                {icon}
              </motion.div>
            )}
            <motion.h2
              className="text-2xl md:text-3xl font-bold text-foreground text-center"
              animate={{
                textShadow: isHovered
                  ? "0 0 20px rgba(168, 85, 247, 0.8), 0 0 40px rgba(168, 85, 247, 0.4)"
                  : "0 0 0px transparent",
              }}
              transition={{ duration: 0.3 }}
            >
              {title}
            </motion.h2>

            {/* Arrow indicator - RTL aware */}
            <motion.div
              className="flex items-center gap-2 text-primary"
              animate={{
                opacity: isHovered ? 1 : 0.5,
                x: isHovered ? 10 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-sm">استكشف</span>
              <svg
                className="w-5 h-5 rtl:rotate-180"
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
          </div>

          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.1) 45%, rgba(255, 255, 255, 0.2) 50%, rgba(255, 255, 255, 0.1) 55%, transparent 60%)",
              backgroundSize: "200% 100%",
            }}
            animate={{
              backgroundPosition: isHovered ? ["-100% 0%", "200% 0%"] : "-100% 0%",
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          />
        </motion.div>
      </motion.div>
    </Link>
  )
}
