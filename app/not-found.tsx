import { ArrowLeft } from 'lucide-react'
import { Signature } from '../components/Signature'
import { BackRibbon, FrontRibbon } from '../components/Ribbon'
import { assetPath } from '../lib/assetPath'
import './not-found.css'

export const metadata = {title:'Page not found — Hari Harsha'}

export default function NotFound(){
  return <main className="missing">
    <div className="logo"><Signature/></div>
    <div className="missing-art" aria-hidden="true">
      <BackRibbon/>
      <strong>404</strong>
      <FrontRibbon/>
    </div>
    <div className="missing-message">
      <h1>Page not found<span>.</span></h1>
      <a className="pill primary" href={assetPath('/')}><ArrowLeft/>Back to portfolio</a>
    </div>
  </main>
}
