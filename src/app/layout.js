import '@fontsource-variable/inter'
import './globals.css'
import { themeScript } from '@/lib/themeScript'

export const metadata = {
  title: 'Apply: Frontend Developer | Northwind Labs',
  description: 'An accessible multi-step job application form with validation, save and resume, and a review step.',
  icons: { icon: '/favicon.svg' },
}

export const viewport = {
  themeColor: '#1d4ed8',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript('apply:theme') }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
