import type { Metadata } from 'next'
import './globals.css'
import { AppProvider } from '@/hooks/useAppStore'
import { Onboarding } from '@/components/ui/Onboarding'

export const metadata: Metadata = {
  title: 'Paisa — Apna Paisa, Apni Zindagi',
  description: 'Indian personal finance app — track expenses, calculate EMI, manage debt and plan goals with advice from Ramit Sethi, Dave Ramsey, Warren Buffett, Suze Orman and Morgan Housel.',
  keywords: ['personal finance india', 'expense tracker', 'EMI calculator', 'SIP calculator', 'budget app india'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Onboarding />
          {children}
        </AppProvider>
      </body>
    </html>
  )
}
