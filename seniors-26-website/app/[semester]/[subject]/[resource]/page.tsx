"use client"

import { use } from "react"
import { CyberBackground } from "@/components/cyber-background"
import { CyberTitle } from "@/components/cyber-title"
import { BackButton } from "@/components/back-button"
import { motion } from "framer-motion"
import { notFound } from "next/navigation"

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

const resourceNames: Record<string, string> = {
  book: "الكتاب",
  files: "الملفات",
  "ministry-exams": "الامتحانات الوزارية",
  "final-reviews": "المراجعات النهائية",
}

const resourceIcons: Record<string, React.ReactNode> = {
  book: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-16 h-16"
    >
      <path d="M21 4H3a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1zM4 18V6h7v12H4zm9 0V6h7v12h-7zM6 8h3v2H6V8zm0 4h3v2H6v-2zm9-4h3v2h-3V8zm0 4h3v2h-3v-2z" />
    </svg>
  ),
  files: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-16 h-16"
    >
      <path d="M20 6h-8l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm0 12H4V8h16v10z" />
    </svg>
  ),
  "ministry-exams": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-16 h-16"
    >
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V5h14v14zM7 7h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z" />
    </svg>
  ),
  "final-reviews": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-16 h-16"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2zm0 3.33L9.9 9.06l-4.24.61 3.07 2.99-.72 4.22L12 14.9l3.99 2.1-.72-4.24 3.07-2.99-4.24-.61L12 5.33z" />
    </svg>
  ),
}

export default function ResourcePage({
  params,
}: {
  params: Promise<{ semester: string; subject: string; resource: string }>
}) {
  const { semester, subject, resource } = use(params)

  if (
    !semesterNames[semester] ||
    !subjectNames[subject] ||
    !resourceNames[resource]
  ) {
    notFound()
  }

  const semesterName = semesterNames[semester]
  const subjectName = subjectNames[subject]
  const resourceName = resourceNames[resource]
  const resourceIcon = resourceIcons[resource]

  return (
    <main className="relative min-h-screen overflow-hidden">
      <CyberBackground />

      <div className="relative z-10 min-h-screen px-4 py-8">
        {/* Header with back buttons */}
        <motion.div
          className="max-w-6xl mx-auto mb-8 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <BackButton href={`/${semester}/${subject}`} label={subjectName} />
          <span className="text-muted-foreground">|</span>
          <BackButton href={`/${semester}`} label={semesterName} />
          <span className="text-muted-foreground">|</span>
          <BackButton href="/" label="الرئيسية" />
        </motion.div>

        {/* Title */}
        <div className="max-w-6xl mx-auto">
          <CyberTitle
            title={resourceName}
            subtitle={`${subjectName} - ${semesterName}`}
          />
        </div>

        {/* Upload Section Placeholder */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {/* Upload Card */}
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card/50 backdrop-blur-xl p-8 mb-8">
            {/* Corner accents */}
            <div className="absolute top-0 end-0 w-20 h-20 border-t-2 border-e-2 border-primary/40 rounded-te-2xl" />
            <div className="absolute bottom-0 start-0 w-20 h-20 border-b-2 border-s-2 border-primary/40 rounded-bs-2xl" />

            <div className="flex flex-col items-center justify-center py-8">
              {/* Icon */}
              <motion.div
                className="text-primary mb-6"
                animate={{
                  filter: [
                    "drop-shadow(0 0 10px rgba(168, 85, 247, 0.5))",
                    "drop-shadow(0 0 20px rgba(168, 85, 247, 0.8))",
                    "drop-shadow(0 0 10px rgba(168, 85, 247, 0.5))",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {resourceIcon}
              </motion.div>

              {/* Upload Area */}
              <div className="w-full max-w-md">
                <motion.div
                  className="border-2 border-dashed border-primary/40 rounded-xl p-8 text-center cursor-pointer hover:border-primary/60 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <svg
                    className="w-12 h-12 mx-auto text-primary/60 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <p className="text-foreground font-semibold mb-2">
                    منطقة رفع الملفات
                  </p>
                  <p className="text-muted-foreground text-sm">
                    اسحب الملفات هنا أو انقر للاختيار
                  </p>
                  <p className="text-muted-foreground/60 text-xs mt-2">
                    PDF, DOC, DOCX, PPT, PPTX
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Resources Section */}
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card/50 backdrop-blur-xl p-8">
            {/* Corner accents */}
            <div className="absolute top-0 end-0 w-20 h-20 border-t-2 border-e-2 border-primary/40 rounded-te-2xl" />
            <div className="absolute bottom-0 start-0 w-20 h-20 border-b-2 border-s-2 border-primary/40 rounded-bs-2xl" />

            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              الملفات المتاحة
            </h2>

            {/* Empty State */}
            <motion.div
              className="flex flex-col items-center justify-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <svg
                className="w-20 h-20 text-muted-foreground/30 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p className="text-muted-foreground text-lg mb-2">
                لا توجد ملفات حالياً
              </p>
              <p className="text-muted-foreground/60 text-sm">
                سيتم إضافة الملفات قريباً
              </p>
            </motion.div>

            {/* Placeholder for future PDF files grid */}
            <div className="hidden">
              {/* This will be used for displaying uploaded PDFs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* PDF Card Template */}
                <div className="p-4 rounded-xl border border-primary/20 bg-card/30 hover:bg-card/50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-10 h-10 text-red-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4zM8.5 13h2v5h-2v-5zm3.5 0h2v5h-2v-5zm3.5 0h2v5h-2v-5z" />
                    </svg>
                    <div>
                      <p className="font-medium text-foreground">
                        اسم الملف.pdf
                      </p>
                      <p className="text-xs text-muted-foreground">2.5 MB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Status indicator */}
        <motion.div
          className="max-w-4xl mx-auto mt-8 text-center"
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
              هذه الصفحة قيد التطوير - ترقبوا التحديثات
            </span>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
