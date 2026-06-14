import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SATSET - Jasa Antar Makanan, Barang & Print',
  description: 'Aplikasi all-in-one untuk jasa antar makanan, pengiriman paket, dan jasa print.',
  keywords: ['delivery', 'food', 'package', 'print', 'jasa antar'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}