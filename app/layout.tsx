import type { Viewport } from 'next'
import type { CSSProperties } from 'react'
import { assetPath } from '../lib/assetPath'
import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/dm-sans/wght.css'
import 'lenis/dist/lenis.css'
import './globals.css'

export const viewport: Viewport = {themeColor:'#0d0c0e'}

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  const cursor = {'--cursor': `url("${assetPath('/cursor.svg')}")`} as CSSProperties
  return <html lang="en"><body style={cursor}>{children}</body></html>
}
