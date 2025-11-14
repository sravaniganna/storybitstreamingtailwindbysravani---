import './globals.css'
import type { ReactNode } from 'react'
import Header from '../components/Header'

export const metadata = {
  title: 'StoryBit Streaming',
  description: 'A simplified streaming dashboard clone'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen">
        <Header />
        <main className="max-w-6xl mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  )
}
