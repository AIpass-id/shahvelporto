import type { Metadata } from 'next'
import { Courier_Prime } from 'next/font/google'
import './globals.css'

const courierPrime = Courier_Prime({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-courier-prime',
})

export const metadata: Metadata = {
  title: 'Shahvel — Portfolio',
  description: 'Software engineering student, AI product builder, and content creator.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`scroll-smooth ${courierPrime.variable}`}>
      <body className="bg-[#f1ebe1] font-sans text-[#1f1b16] antialiased">
        {children}
      </body>
    </html>
  )
}