import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/context/AuthContext'

const siteUrl = 'https://kivviq.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Kivviq — AI Agent Observability',
    template: '%s | Kivviq',
  },
  description:
    'Trace every step your AI agent takes. Inspect LLM calls, tool calls, execution events, and errors in one clear timeline.',
  applicationName: 'Kivviq',
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Kivviq',
    title: 'Kivviq — See exactly what happened inside your AI agent',
    description:
      'Execution traces for AI agents. Inspect LLM calls, tool calls, events, and errors in one timeline.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Kivviq — AI Agent Observability',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kivviq — AI Agent Observability',
    description:
      'Trace every step your AI agent takes. Inspect calls, tools, events, and errors in one timeline.',
    images: ['/opengraph-image'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: [{ url: '/favicon-180.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon-32.png',
  },
  verification: {
    google: '65GU7LkvzAUUHdieVqkEkGkgjFfLwDJhYiiwu0nxWCM',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-stone-900 antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
