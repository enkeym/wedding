import type { Metadata } from "next"
import { Playfair_Display, Great_Vibes } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap"
})

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap"
})

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ??
  "https://wedding-igor-and-lubov.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Свадьба Игоря и Любови — 27 июня 2026",
  description:
    "Приглашение на свадьбу. Мы будем счастливы разделить этот день с Вами!",
  openGraph: {
    title: "Вы приглашены на свадьбу Игоря & Любови!",
    description: "Присоединяйтесь к нашему торжеству 27 июня 2026 в Москве",
    type: "video.other",
    videos: [
      {
        url: `${BASE_URL}/videos/og-preview.mp4`,
        secureUrl: `${BASE_URL}/videos/og-preview.mp4`,
        width: 480,
        height: 854,
        type: "video/mp4"
      }
    ],
    images: [
      {
        url: `${BASE_URL}/images/hero-bg.jpg`,
        width: 1280,
        height: 2276,
        alt: "Свадьба Игоря и Любови"
      }
    ]
  },
  twitter: {
    card: "player",
    title: "Вы приглашены на свадьбу Игоря & Любови!",
    description: "Присоединяйтесь к нашему торжеству 27 июня 2026 в Москве",
    players: [
      {
        playerUrl: `${BASE_URL}/videos/og-preview.mp4`,
        streamUrl: `${BASE_URL}/videos/og-preview.mp4`,
        width: 480,
        height: 854
      }
    ]
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body
        className={`${playfair.variable} ${greatVibes.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
