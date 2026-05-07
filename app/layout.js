import './globals.css'

export const metadata = {
  title: 'BOC Bank 2026 | Reimagined Digital Banking',
  description: 'A bold vision for Bank of Ceylon\'s next-generation mobile banking experience — faster, smarter, trilingual.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}