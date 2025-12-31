import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Our Love Story 💕 | Happy New Year 2026',
    description: 'A magical journey of love, laughter, and happily ever after',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
}
