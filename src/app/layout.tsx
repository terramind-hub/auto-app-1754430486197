import './globals.css'
import { Inter } from 'next/font/google'
import { MusicProvider } from '@/contexts/MusicContext'
import Sidebar from '@/components/Sidebar'
import MusicPlayer from '@/components/MusicPlayer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Spotify Clone',
  description: 'A comprehensive Spotify clone built with Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MusicProvider>
          <div className="h-screen flex flex-col bg-spotify-black">
            <div className="flex flex-1 overflow-hidden">
              <Sidebar />
              <main className="flex-1 overflow-y-auto bg-gradient-to-b from-spotify-dark to-spotify-black">
                {children}
              </main>
            </div>
            <MusicPlayer />
          </div>
        </MusicProvider>
      </body>
    </html>
  )
}