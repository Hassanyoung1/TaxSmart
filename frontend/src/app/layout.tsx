import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import ConnectionStatus from '@/components/ConnectionStatus'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TaxSmart - Nigerian Tax Calculator & AI Assistant',
  description: 'Calculate PAYE, VAT, and get instant tax advice for Nigeria. AI-powered tax assistant available on WhatsApp and Web.',
  keywords: 'Nigerian tax, PAYE calculator, VAT calculator, tax assistant, Nigeria tax laws',
  other: {
    // Prevent browser extension injection errors
    'disable-metamask': 'true',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <ConnectionStatus />
      </body>
    </html>
  )
}
