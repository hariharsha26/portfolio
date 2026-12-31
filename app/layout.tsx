import type { Metadata } from 'next'
import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/dm-sans/wght.css'
import 'lenis/dist/lenis.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hari Harsha — Data Analyst & Web Developer',
  description: 'Hari Harsha Ummidi, a data science student at VIIT. Selected work in data analysis, machine learning and web development.',
}

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>
}
