import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Jost } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import "./carta.css"

const jost = Jost({ subsets: ["latin"] })
const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Para Mi Niña Linda 💕 - Feliz Mes 33",
  description: "Una carta de amor especial de Pochocle",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${jost.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
