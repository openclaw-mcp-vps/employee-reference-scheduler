import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RefCheck AI — Automate Reference Check Scheduling for HR',
  description: 'Automatically schedule and conduct reference checks via phone/video, record calls, and generate structured reports for hiring managers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2366c32f-1e9f-4d31-9e3c-2f20e02a4b74"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
