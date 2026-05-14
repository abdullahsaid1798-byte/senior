"use client"

import { use } from "react"
import { CyberBackground } from "@/components/cyber-background"
import { CyberTitle } from "@/components/cyber-title"
import { BackButton } from "@/components/back-button"
import { motion } from "framer-motion"
import { notFound } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

const semesterNames: Record<string, string> = {
  "semester-1": "الفصل الأول",
  "semester-2": "الفصل الثاني",
  "semester-3": "الفصل الثالث",
}

const subjectNames: Record<string, string> = {
  chemistry: "الكيمياء",
  physics: "الفيزياء",
  math: "الرياضيات",
  biology: "الأحياء",
  "social-studies": "الدراسات الاجتماعية",
  "islamic-studies": "التربية الإسلامية",
}

const resources = [
  {
    id: "book",
    title: "الكتاب",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-12 h-12 md:w-16 md:h-16"
      >
        <path d="M21 4H3a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1zM4 18V6h7v12H4zm9 0V6h7v12h-7zM6 8h3v2H6V8zm0 4h3v2H6v-2zm9-4h3v2h-3V8zm0 4h3v2h-3v-2z" />
      </svg>
    ),
    color: "from-purple-500/20 to-violet-600/20",
  },
  {
    id: "files",
    title: "الملفات",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-12 h-12 md:w-16 md:h-16"
      >
        <path d="M20 6h-8l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm0 12H4V8h16v10z" />
      </svg>
    ),
    color: "from-fuchsia-500/20 to-pink-600/20",
  },
  {
    id: "ministry-exams",
    title: "الامتحانات الوزارية",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-12 h-12 md:w-16 md:h-16"
      >
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V5h14v14zM7 7h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" />
      </svg>
    ),
    color: "from-indigo-500/20 to-blue-600/20",
  },
  {
    id: "final-reviews",
    title: "المراجعات النهائية",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-12 h-12 md:w-16 md:h-16"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2zm0 3.33L9.9 9.06l-4.24.61 3.07 2.99-.72 4.22L12 14.9l3.99 2.1-.72-4.24 3.07-2.99-4.24-.61L12 5.33z" />
      </svg>
    ),
    color: "from-violet-500/20 to-purple-600/20",
  },
]

function ResourceCard({
  title,
  icon,
  color,
  delay,
  href,
}: {
  title: string
  icon: React.ReactNode
  color: string
  delay: number
  href: string
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={href}>
      <motion.div
        className="relative cursor-pointer"
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.05, y: -8 }}
        whileTap={{ scale: 0.98 }}
      >
      {/* Glow effect */}
      <motion.div
        className={`absolute inset-0 rounded-2xl blur-xl bg-gradient-to-br ${color}`}
        animate={{
          opacity: isHovered ? 0.8 : 0.3,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Main card */}
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card/70 backdrop-blur-xl p-8 md:p-10 flex flex-col items-center justify-center aspect-square"
        style={{
          boxShadow: isHovered
            ? "0 30px 60px -15px rgba(168, 85, 247, 0.5), inset 0 0 40px rgba(168, 85, 247, 0.15)"
            : "0 15px 40px -10px rgba(168, 85, 247, 0.25), inset 0 0 20px rgba(168, 85, 247, 0.08)",
        }}
      >
        {/* Decorative corners - RTL aware */}
        <div className="absolute top-0 end-0 w-16 h-16 border-t-2 border-e-2 border-primary/40 rounded-te-2xl" />
        <div className="absolute bottom-0 start-0 w-16 h-16 border-b-2 border-s-2 border-primary/40 rounded-bs-2xl" />

        {/* Animated lines */}
        <motion.div
          className="absolute top-0 start-0 w-full h-0.5 bg-gradient-to-l from-transparent via-primary to-transparent"
          animate={{
            x: isHovered ? ["100%", "-100%"] : "100%",
          }}
          transition={{
            duration: 1,
            repeat: isHovered ? Infinity : 0,
            ease: "linear",
          }}
        />

        {/* Icon */}
        <motion.div
          className="text-primary mb-6"
          animate={{
            scale: isHovered ? 1.15 : 1,
            filter: isHovered
              ? "drop-shadow(0 0 15px rgba(168, 85, 247, 0.8))"
              : "drop-shadow(0 0 0px transparent)",
          }}
          transition={{ duration: 0.3 }}
        >
          {icon}
        </motion.div>

        {/* Title */}
        <motion.h3
          className="text-xl md:text-2xl font-bold text-foreground text-center"
          animate={{
            textShadow: isHovered
              ? "0 0 20px rgba(168, 85, 247, 0.7)"
              : "0 0 0px transparent",
          }}
          transition={{ duration: 0.3 }}
        >
          {title}
        </motion.h3>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 opacity-0"
          style={{
            background:
              "linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.12) 45%, rgba(255, 255, 255, 0.2) 50%, rgba(255, 255, 255, 0.12) 55%, transparent 60%)",
            backgroundSize: "200% 100%",
          }}
          animate={{
            opacity: isHovered ? 1 : 0,
            backgroundPosition: isHovered ? ["-100% 0%", "200% 0%"] : "-100% 0%",
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
        />

        {/* Hexagon pattern overlay */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%23a855f7' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "30px 30px",
          }}
        />
      </motion.div>
      </motion.div>
    </Link>
  )
}

export default function SubjectPage({
  params,
}: {
  params: Promise<{ semester: string; subject: string }>
}) {
  const { semester, subject } = use(params)

  if (!semesterNames[semester] || !subjectNames[subject]) {
    notFound()
  }

  const semesterName = semesterNames[semester]
  const subjectName = subjectNames[subject]

  return (
    <main className="relative min-h-screen overflow-hidden">
      <CyberBackground />

      <div className="relative z-10 min-h-screen px-4 py-8">
        {/* Header with back button */}
        <motion.div
          className="max-w-6xl mx-auto mb-8 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <BackButton href={`/${semester}`} label={semesterName} />
          <span className="text-muted-foreground">|</span>
          <BackButton href="/" label="الرئيسية" />
        </motion.div>

        {/* Title */}
        <div className="max-w-6xl mx-auto">
          <CyberTitle title={subjectName} subtitle="اختر المحتوى المطلوب" />
        </div>

        {/* Resources Grid */}
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {resources.map((resource, index) => (
              <ResourceCard
                key={resource.id}
                title={resource.title}
                icon={resource.icon}
                color={resource.color}
                delay={0.2 + index * 0.1}
                href={`/${semester}/${subject}/${resource.id}`}
              />
            ))}
          </div>
        </div>

        {/* Coming soon note */}
        <motion.div
          className="max-w-3xl mx-auto mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-card/30 backdrop-blur-lg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm text-muted-foreground">
              المحتوى قيد الإضافة - ترقبوا التحديثات
            </span>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
