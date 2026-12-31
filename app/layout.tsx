import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { assetPath } from '../lib/assetPath'
import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/dm-sans/wght.css'
import 'lenis/dist/lenis.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hari Harsha — Data Analyst & Web Developer',
  description: 'Hari Harsha Ummidi, a data science student at VIIT. Selected work in data analysis, machine learning and web development.',
}

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  const cursor = {'--cursor': `url("${assetPath('/cursor.svg')}")`} as CSSProperties
  return <html lang="en"><body style={cursor}>{children}</body></html>
}
