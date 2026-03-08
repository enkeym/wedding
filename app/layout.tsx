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

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL ??
      "https://wedding-igor-and-lubov.vercel.app/"
  ),
  title: "Свадьба Игоря и Любови — 27 июня 2026",
  description:
    "Приглашение на свадьбу. Мы будем счастливы разделить этот день с Вами!",
  openGraph: {
    title: "Вы приглашены на свадьбу Игоря & Любови!",
    description: "Присоединяйтесь к нашему торжеству 27 июня 2026 в Москве",
    type: "video.other",
    videos: [
      {
        url: "/videos/hero-bg.webm",
        width: 1280,
        height: 720,
        type: "video/webm"
      }
    ],
    images: ["/images/og-image.jpg"]
  },
  twitter: {
    card: "player",
    title: "Вы приглашены на свадьбу Игоря & Любови!",
    description: "Присоединяйтесь к нашему торжеству 27 июня 2026 в Москве"
  },
  other: {
    "og:video:url": "/videos/hero-bg.webm",
    "og:video:secure_url": "/videos/hero-bg.webm",
    "og:video:type": "video/webm",
    "og:video:width": "1280",
    "og:video:height": "720"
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
