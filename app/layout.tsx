import type { Metadata } from 'next'
import { Open_Sans } from 'next/font/google'
import './globals.css'

const openSans = Open_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'GrowthHub - Premier Affiliate Marketing Agency',
  description: 'Transform your digital presence with data-driven affiliate marketing strategies. Expert SEO, content creation, and PPC management to maximize your ROI.',
  keywords: 'affiliate marketing, SEO, PPC, content creation, digital marketing agency',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={openSans.className}>{children}</body>
    </html>
  )
}
