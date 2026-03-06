import './globals.css'
import Nav from '@/components/Nav'

export const metadata = {
  title: 'Vredz Health Hub',
  description: 'Personal health, fitness & nutrition tracker',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-bg text-white min-h-screen">
        <div className="flex min-h-screen">
          <Nav />
          <main className="flex-1 pb-24 md:pb-8 md:pl-60">
            <div className="max-w-xl mx-auto px-4 pt-6">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  )
}
