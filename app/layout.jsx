import './globals.css'

export const metadata = {
  title: 'Я тебя люблю, Кристина ✨',
  description: 'Сделано с любовью',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}