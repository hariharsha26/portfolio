import type { Metadata } from 'next'
import Image from 'next/image'
import { assetPath } from '../lib/assetPath'
import { profiles, siteUrl } from '../lib/site'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { BackRibbon, FrontRibbon } from '../components/Ribbon'
import { Badges } from '../components/Badges'
import { Header } from '../components/Header'
import { Motion } from '../components/Motion'
import { Directory } from '../components/Directory'
import { internshalaScore } from '../components/credentials'

const title = 'Hari Harsha — Data Analyst & Web Developer'
const description = 'Explore Hari Harsha Ummidi’s work in data analysis, machine learning and web development, including PromptShield, SnapToSolve and VoteGuard.'
const preview = {
  url: siteUrl+'portfolio-preview.jpg', width:1200, height:630,
  alt: 'Hari Harsha’s portfolio with his portrait, signature and crimson ribbon',
}

export const metadata: Metadata = {
  title, description,
  alternates: {canonical:siteUrl},
  openGraph: {title, description, type:'website', url:siteUrl, images:[preview]},
  twitter: {title, description, card:'summary_large_image', images:[preview]},
}

const profile = {
  '@context':'https://schema.org',
  '@type':'ProfilePage',
  url:siteUrl,
  mainEntity:{
    '@type':'Person', name:'Hari Harsha Ummidi', alternateName:'Hari Harsha',
    url:siteUrl, image:siteUrl+'hari.webp', sameAs:profiles.map(([,url])=>url),
  },
}

function Wordmark(){
  return <h1 className="wordmark" aria-label="Hari Harsha">
    <svg viewBox="0 0 1440 225" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <text id="name" x="53" y="187" textLength="1327" lengthAdjust="spacingAndGlyphs">HARI HARSHA</text>
        <linearGradient id="depth">
          <stop stopColor="#73021d"/><stop offset=".33" stopColor="#ce1036"/>
          <stop offset=".6" stopColor="#7a001d"/><stop offset="1" stopColor="#de123b"/>
        </linearGradient>
      </defs>
      {Array.from({length:12},(_,i)=><use key={i} href="#name" x={12-i} y={14-i*1.16} fill="url(#depth)"/>)}
      <use href="#name" fill="currentColor"/>
    </svg>
  </h1>
}

function Hero(){
  return <section id="home" aria-label="Introduction">
    <Wordmark/>
    <div className="art" aria-hidden="true">
      <BackRibbon/>
      <div className="photo"><Image src={assetPath('/hari.webp')} alt="" width={1151} height={1366} preload unoptimized /></div>
      <FrontRibbon/>
      <Badges/>
    </div>
    <div className="intro">
      <div className="available flex items-center"><i/> Open to opportunities</div>
      <div className="role" role="group" aria-label="Data Analyst, AI/ML Enthusiast and Web Developer">
        {['Data Analyst','AI/ML Enthusiast','Web Developer'].map(role=>
         <span key={role} aria-hidden="true">{role}<b>.</b></span>)}
      </div>
      <p>I use Python, SQL and Power BI to find patterns in data and explain what they mean.</p>
      <div className="actions flex items-center gap-3">
        <a className="pill primary" href="#projects">View projects <ArrowUpRight/></a>
        <a className="pill secondary" href={assetPath('/hari-harsha-resume.pdf')} download>Résumé <Download/></a>
      </div>
    </div>
    <a className="explore flex items-center gap-3" href="#about"><ArrowDown size={20}/> Scroll to explore</a>
  </section>
}

function Score(){
  return <>
      <div className="bio">
        <h2>About me<span>.</span></h2>
        <p>I’m studying Computer Science with a focus on Data Science at VIIT. I build web apps and explore how machine learning can solve everyday problems.</p>
      </div>
      <div className="grade">
        <h3>AI in Data Science<br/><span>Internshala Trainings</span></h3>
        <span className="sr-only">Final assessment score {internshalaScore}%</span>
        <div className="digits" aria-hidden="true">{internshalaScore}%</div>
      </div>
  </>
}

function About(){
  return <section className="story" data-section="about" aria-label="About Hari Harsha">
    <div id="about" aria-hidden="true"/>
    <div className="results">
      <div className="score"><Score/></div>
      <div className="paper score" aria-hidden="true"><Score/></div>
      <svg className="chart" viewBox="0 0 1440 810" preserveAspectRatio="none" aria-hidden="true">
        <path id="line" d="M86 0V645Q86 703 139 703C289 703 399 590 471 560S513 459 558 415C616 359 812 397 1034 366S1110 299 1310 294L1450 293" fill="none" stroke="var(--red)" strokeWidth="24" strokeLinecap="round"/>
      </svg>
    </div>
  </section>
}

export default function Page(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profile).replace(/</g,'\\u003c')}}/>
    <a className="skip" href="#projects">Skip to work</a>
    <Header/>
    <main><Hero/><About/><Directory/></main>
    <Motion/>
  </>
}
