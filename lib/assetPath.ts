export const assetPath = (path: string) => {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? (process.env.NODE_ENV === 'production' ? '/portfolio' : '')
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}
