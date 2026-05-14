import type { Metadata, Viewport } from 'next'
import { Cairo, Aref_Ruqaa } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cairo = Cairo({ 
  subsets: ["arabic", "latin"],
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-cairo',
  display: 'swap',
})

const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ['400', '700'],
  variable: '--font-ruqaa',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Seniors 26 | منصة طلاب الثاني عشر',
  description: 'المنصة التعليمية الأولى لطلاب الصف الثاني عشر في الإمارات - الفصول الدراسية والمواد والامتحانات الوزارية',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a0a2e',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <head>
        <meta charSet="utf-8" />
      </head>
      <body className={`${cairo.className} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
