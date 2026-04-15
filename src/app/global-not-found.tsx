import './globals.css'
import { Inter } from 'next/font/google'
import type { Metadata } from 'next'
 
const inter = Inter({ subsets: ['latin'] })
 
export const metadata: Metadata = {
  title: 'oneway - 404 not found',
  description: 'A página não foi encontrada.',
}
 
export default function GlobalNotFound() {
  return (
    <html lang="pt-br" className={inter.className}>
      <body className="flex flex-col items-center justify-center min-h-screen bg-background dark:bg-black">
        <div className="flex flex-col gap-4 text-center">
            <h1 className="text-4xl font-bold">OOPS...</h1>
            <p className="text-2xl font-bold">A página que você está procurando não foi encontrada.</p>
            <a href="/" className="relative flex w-full items-center justify-center rounded-full bg-foreground p-4 text-primaria">
              Voltar à página inicial
            </a>
        </div>
      </body>
    </html>
  )
}