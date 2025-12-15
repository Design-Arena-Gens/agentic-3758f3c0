import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lotofácil - Gerador de Apostas',
  description: 'Sistema completo de geração de apostas da Lotofácil com fechamentos, desdobramentos e filtros',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
