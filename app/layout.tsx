import type { Metadata } from 'next'
import { JetBrains_Mono, Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display' })
const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'Amolo Washington — Full Stack Developer, AI Engineer & Technical Writer',
  description: 'Portfolio of Amolo Washington - AI/ML Engineer, Product Developer at NaviSmart AI. Building intelligent systems that solve real-world problems using machine learning, data engineering, and full-stack development.',
  generator: 'amolo.app',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    themeColor: '#F5F0E8',
  },
  openGraph: {
    type: 'website',
    url: 'https://amolo.dev',
    title: 'Amolo Washington — Full Stack Developer, AI Engineer & Technical Writer',
    description: 'AI/ML Engineer & Product Developer. Building intelligent systems at NaviSmart AI. Available for freelance & full-time roles.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Amolo Washington Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@DataNerdke',
    title: 'Amolo Washington — Full Stack Developer, AI Engineer & Technical Writer',
    description: 'AI/ML Engineer & Product Developer. Building intelligent systems.',
    images: ['/og-image.png'],
  },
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body antialiased bg-[#F5F0E8]">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
