import type { Metadata } from "next"
import { Playfair_Display, Great_Vibes, Cormorant_Garamond } from "next/font/google"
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

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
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
    images: [
      {
        url: `${BASE_URL}/images/og-preview.jpg`,
        width: 480,
        height: 854,
        alt: "Свадьба Игоря и Любови"
      }
    ]
  },
  twitter: {
    card: "player",
    title: "Вы приглашены на свадьбу Игоря & Любови!",
    description: "Присоединяйтесь к нашему торжеству 27 июня 2026 в Москве",
    images: [`${BASE_URL}/images/og-preview.jpg`]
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
        className={`${playfair.variable} ${greatVibes.variable} ${cormorant.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
