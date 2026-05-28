import './globals.css'

export const metadata = {
  title: 'Fynveda — Future of Technology',
  description: 'Custom websites, web apps & digital solutions crafted with modern technology — fast, secure, and built to scale.',
  keywords: 'web development, PHP, React, Next.js, WordPress, ecommerce, India',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
