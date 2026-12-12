import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Agroelho Pet Center | Pet shop em Vitória desde 1994',
  description:
    'Pet shop, banho e tosa, farmácia pet e consultório veterinário na Avenida Maruípe, em Vitória. Fale com a Agroelho pelo WhatsApp.',
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
