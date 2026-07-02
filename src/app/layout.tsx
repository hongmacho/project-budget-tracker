import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { seedDatabase } from '@/db/seed'
import { Navigation } from '@/components/Navigation'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'ProjectBudget - 프로젝트 예산 추적',
  description: '프로젝트별 예산 vs 실비용 추적 웹앱',
  authors: [{ name: 'ProjectBudget' }],
  keywords: ['예산', '추적', '프로젝트', '비용관리']
}

if (process.env.NODE_ENV === 'development') {
  seedDatabase()
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang="ko" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-screen bg-white antialiased">
        <Navigation />
        {children}
      </body>
    </html>
  )
}
