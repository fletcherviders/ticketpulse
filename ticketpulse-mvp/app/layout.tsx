
import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'TicketPulse – Concert Ticket Intelligence',
  description: 'Track live pricing, get smart alerts, and find the perfect time to buy tickets.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  )
}
