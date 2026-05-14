"use client"

import { motion } from "framer-motion"

interface CyberTitleProps {
  title: string
  subtitle?: string
}

// Check if text contains Arabic characters
function isArabic(text: string): boolean {
  const arabicPattern = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/
  return arabicPattern.test(text)
}

export function CyberTitle({ title, subtitle }: CyberTitleProps) {
  const hasArabic = isArabic(title)
  
  // For Arabic text, split by words to preserve letter connections
  // For Latin/mixed text, split by words to keep readable
  const segments = title.split(" ")

  return (
    <div className="text-center mb-16 md:mb-24">
      {/* Main title with 3D effect */}
      <motion.div
        className="relative inline-block"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Background glow */}
        <motion.div
          className="absolute inset-0 blur-3xl"
          style={{
            background: "radial-gradient(ellipse, rgba(168, 85, 247, 0.4) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Title text - force LTR for English text */}
        <h1 
          className="relative text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tight"
          style={{ direction: hasArabic ? "rtl" : "ltr" }}
        >
          {segments.map((segment, index) => (
            <motion.span
              key={index}
              className="inline-block"
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{
                scale: 1.05,
                color: "rgb(168, 85, 247)",
                textShadow: "0 0 30px rgba(168, 85, 247, 1), 0 0 60px rgba(168, 85, 247, 0.5)",
                transition: { duration: 0.2 },
              }}
              style={{
                textShadow:
                  "0 0 10px rgba(168, 85, 247, 0.5), 0 0 20px rgba(168, 85, 247, 0.3), 0 4px 0 rgba(88, 28, 135, 0.8), 0 8px 0 rgba(59, 7, 100, 0.6), 0 12px 20px rgba(0, 0, 0, 0.5)",
                marginLeft: !hasArabic && index > 0 ? "0.3em" : undefined,
                marginRight: hasArabic && index > 0 ? "0.3em" : undefined,
              }}
            >
              {segment}
            </motion.span>
          ))}
        </h1>

        {/* Underline accent */}
        <motion.div
          className="h-1 md:h-2 bg-gradient-to-l from-transparent via-primary to-transparent rounded-full mt-4"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        />
      </motion.div>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          className="text-lg md:text-xl text-muted-foreground mt-6 md:mt-8 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
