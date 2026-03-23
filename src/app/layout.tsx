import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'AdNexus — Meta Ads Intelligence Platform',
  description: '統一管理您的 Facebook & Instagram 廣告數據，即時分析、深度洞察',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%233B5BDB'/><text y='23' x='5' font-size='20' font-weight='900' fill='white' font-family='sans-serif'>A</text></svg>",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
