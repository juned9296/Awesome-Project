import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "WebXAI - AI-Powered Web Solutions for India | 2025",
  description:
    "Transform your business with WebXAI's cutting-edge AI solutions. Leading web development and AI integration services across India. Built for the future of digital transformation.",
  generator: "WebXAI",
  keywords:
    "AI solutions India, web development, artificial intelligence, digital transformation, machine learning, automation, Indian businesses",
  authors: [{ name: "WebXAI Team" }],
  openGraph: {
    title: "WebXAI - AI-Powered Web Solutions for India",
    description:
      "Leading AI and web development company transforming Indian businesses with cutting-edge technology solutions.",
    type: "website",
    locale: "en_IN",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
