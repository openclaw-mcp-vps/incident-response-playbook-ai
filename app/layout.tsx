import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Incident Response Playbook AI — AI-guided incident response',
  description: 'AI-guided incident response with automated playbooks for DevOps and SRE teams. Analyze patterns, get step-by-step guidance, and communicate faster.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="87bd64cd-f03b-4c7d-8a48-22e42bce23eb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
