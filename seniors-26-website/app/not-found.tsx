"use client"

import { CyberBackground } from "@/components/cyber-background"
import { CyberTitle } from "@/components/cyber-title"
import { BackButton } from "@/components/back-button"
import { motion } from "framer-motion"

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <CyberBackground />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <motion.div
          className="text-9xl md:text-[12rem] font-black text-primary/20 mb-8"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            textShadow: "0 0 60px rgba(168, 85, 247, 0.3)",
          }}
        >
          404
        </motion.div>

        <CyberTitle
          title="الصفحة غير موجودة"
          subtitle="عذراً، الصفحة التي تبحث عنها غير متوفرة"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <BackButton href="/" label="العودة للرئيسية" />
        </motion.div>
      </div>
    </main>
  )
}
