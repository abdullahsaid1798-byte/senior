"use client"

import { use } from "react"
import { CyberBackground } from "@/components/cyber-background"
import { CyberTitle } from "@/components/cyber-title"
import { CyberButton } from "@/components/cyber-button"
import { BackButton } from "@/components/back-button"
import { motion } from "framer-motion"
import { notFound } from "next/navigation"

const semesterNames: Record<string, string> = {
  "semester-1": "الفصل الأول",
  "semester-2": "الفصل الثاني",
  "semester-3": "الفصل الثالث",
}

const subjects = [
  {
    id: "chemistry",
    title: "الكيمياء",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-full h-full"
      >
        <path d="M7 2v2h1v6.5c0 .72-.18 1.41-.5 2L3.4 18.56a3 3 0 0 0 2.5 4.44h12.2a3 3 0 0 0 2.5-4.44L16.5 12.5c-.32-.59-.5-1.28-.5-2V4h1V2H7zm3 2h4v6.5c0 1.07.26 2.1.75 3L17.6 19H6.4l2.85-5.5c.5-.9.75-1.93.75-3V4z" />
      </svg>
    ),
  },
  {
    id: "physics",
    title: "الفيزياء",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-full h-full"
      >
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2c.5 0 1 .04 1.48.12-.28.38-.52.83-.7 1.34-.38 1.07-.51 2.33-.44 3.5-1.02-.23-1.92-.71-2.6-1.4a1 1 0 0 0-1.4 0 1 1 0 0 0 0 1.4c1.04 1.04 2.4 1.7 3.85 1.98.16 1.13.55 2.2 1.1 3.06H8v2h8v-2h-1.97c.6-.56 1.05-1.28 1.35-2.1.73.13 1.4.36 2 .67a1 1 0 1 0 .92-1.78 8.67 8.67 0 0 0-2.12-.77c.07-.68.09-1.41.04-2.16C17.8 5.78 18 7.84 18 10h2a8 8 0 0 0-8-8z" />
      </svg>
    ),
  },
  {
    id: "math",
    title: "الرياضيات",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-full h-full"
      >
        <path d="M5 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H5zm3 4h8v2H8V6zm0 4h4v2H8v-2zm0 4h6v2H8v-2zm8 0h2v2h-2v-2z" />
      </svg>
    ),
  },
  {
    id: "biology",
    title: "الأحياء",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-full h-full"
      >
        <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm2 14h-4v-1h4v1zm1.1-4.4-.6.4H9.5l-.6-.4A4.98 4.98 0 0 1 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.68-.83 3.16-2.1 4.1l-.8-.5zM9 19h6v2H9v-2z" />
      </svg>
    ),
  },
  {
    id: "social-studies",
    title: "الدراسات الاجتماعية",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-full h-full"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1a2 2 0 0 0 2 2v1.93zm6.9-2.54A1.99 1.99 0 0 0 16 16h-1v-3a1 1 0 0 0-1-1H8v-2h2a1 1 0 0 0 1-1V7h2a2 2 0 0 0 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
      </svg>
    ),
  },
  {
    id: "islamic-studies",
    title: "التربية الإسلامية",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-full h-full"
      >
        <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18l6.9 3.45L12 11.08 5.1 7.63 12 4.18zM4 8.81l7 3.5v7.37l-7-3.5V8.81zm9 10.87v-7.37l7-3.5v7.37l-7 3.5z" />
      </svg>
    ),
  },
]

export default function SemesterPage({
  params,
}: {
  params: Promise<{ semester: string }>
}) {
  const { semester } = use(params)

  if (!semesterNames[semester]) {
    notFound()
  }

  const semesterName = semesterNames[semester]

  return (
    <main className="relative min-h-screen overflow-hidden">
      <CyberBackground />

      <div className="relative z-10 min-h-screen px-4 py-8">
        {/* Header with back button */}
        <motion.div
          className="max-w-6xl mx-auto mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <BackButton href="/" label="الرئيسية" />
        </motion.div>

        {/* Title */}
        <div className="max-w-6xl mx-auto">
          <CyberTitle title={semesterName} subtitle="اختر المادة الدراسية" />
        </div>

        {/* Subjects Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {subjects.map((subject, index) => (
              <CyberButton
                key={subject.id}
                title={subject.title}
                href={`/${semester}/${subject.id}`}
                icon={subject.icon}
                delay={0.2 + index * 0.08}
                variant="large"
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
