import type React from "react"
import type { Metadata } from "next"
import { GeistSans, GeistMono } from "geist/font"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteFooter } from "@/components/site-footer"
import { GuestProvider } from "@/components/guest-provider"
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <GuestProvider>
        <div className="min-h-dvh flex flex-col">
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </div>
        {/* Add Sonner Toaster here */}
        <Toaster richColors />
      </GuestProvider>
    </ThemeProvider>
      </body>
    </html>
  )
}
