import './globals.css'

export const metadata = {
  title: 'PORTI AI Studio',
  description: 'Editor de vídeo, imagem e conteúdo imobiliário com IA',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
