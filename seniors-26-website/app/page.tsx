"use client"

import { CyberBackground } from "@/components/cyber-background"
import { CyberTitle } from "@/components/cyber-title"
import { CyberCard } from "@/components/cyber-card"
import { motion } from "framer-motion"

const semesters = [
  {
    id: "semester-1",
    title: "الفصل الأول",
    icon: "📚",
  },
  {
    id: "semester-2",
    title: "الفصل الثاني",
    icon: "📖",
  },
  {
    id: "semester-3",
    title: "الفصل الثالث",
    icon: "🎓",
  },
]

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <CyberBackground />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* Main Title */}
        <CyberTitle title="Seniors 26" />

        {/* Arabic Blessing */}
        <motion.div
          className="mb-16 md:mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p 
            className="text-2xl md:text-3xl lg:text-4xl font-semibold"
            style={{
              fontFamily: "'Cairo', 'Tajawal', sans-serif",
              background: "linear-gradient(135deg, rgba(216, 180, 254, 1) 0%, rgba(168, 85, 247, 1) 50%, rgba(139, 92, 246, 1) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 40px rgba(168, 85, 247, 0.4), 0 0 80px rgba(168, 85, 247, 0.2)",
              filter: "drop-shadow(0 0 20px rgba(168, 85, 247, 0.3))",
            }}
          >
            وما توفيقي إلا بالله
          </p>
        </motion.div>

        {/* Semester Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-5xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {semesters.map((semester, index) => (
            <CyberCard
              key={semester.id}
              title={semester.title}
              href={`/${semester.id}`}
              icon={<span className="text-5xl">{semester.icon}</span>}
              delay={0.4 + index * 0.1}
            />
          ))}
        </motion.div>

      </div>
    </main>
  )
}
