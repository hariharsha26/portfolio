'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Maximize2, X } from 'lucide-react'
import { categories, credentials, type Category } from './credentials'
import { credlyProfile, issuers } from './credly'
import './achievements.css'

function BadgeIndex(){
  const total = issuers.reduce((count,issuer)=>count+issuer.badges.length,0)
  return <div className="badge-index">
    <h3>{total} public badges</h3>
    {issuers.map(({name,badges})=>
      <details key={name}>
        <summary>{name} <span>{badges.length}</span><ChevronDown aria-hidden="true"/></summary>
        <ul>
          {badges.map(({title,url,date})=>
            <li key={url}>
              <a href={url} target="_blank" rel="noreferrer">
                <strong>{title}</strong><span>{date}</span><ArrowUpRight aria-hidden="true" size={19}/>
              </a>
            </li>
          )}
        </ul>
      </details>
    )}
    <h3>Badge gallery</h3>
  </div>
}

export function Achievements(){
  const [category, setCategory] = useState<Category>('Highlights')
  const [selected, setSelected] = useState(0)
  const [slide, setSlide] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const entries = credentials.filter(entry=>category==='Highlights' ? entry.highlight : entry.group===category)
  const item = entries[selected]
  const media = item.media[slide]

  function select(index:number){
    setSelected((index+entries.length)%entries.length)
    setSlide(0)
    if(dialog.current?.open){
      // Slide and verification buttons can disappear when the next entry opens.
      if(document.activeElement?.closest('.credential-slides,.credential-detail a')){
        close.current?.focus({preventScroll:true})
      }
      dialog.current.scrollTop=0
    }
  }

  return <section id="achievements" className="cream" data-section="journey" aria-labelledby="achievements-title">
    <h2 id="achievements-title">Achievements <span>&amp;</span><br/>Certifications<span>.</span></h2>
    <div className="collection-filters" role="group" aria-label="Filter achievements">
      {categories.map(name=>
        <button key={name} aria-pressed={category===name} onClick={()=>{
          setCategory(name)
          select(0)
        }}>{name}</button>
      )}
      <a href={credlyProfile} target="_blank" rel="noreferrer">Credly profile <ArrowUpRight size={19}/></a>
    </div>
    <p className="sr-only" role="status">{category} · {entries.length} gallery entries</p>
    {category==='Badges' && <BadgeIndex/>}
    <div className="collection-items">
      {entries.map(({title,issuer,media,date},i)=>
        <button key={title} className="credential" aria-haspopup="dialog"
          onClick={()=>{
            select(i)
            const viewer=dialog.current!
            viewer.showModal()
            viewer.scrollTop=0
          }}>
          <span className={'credential-cover'+(media[0].photo?' event-photo':'')}>
            <Image src={media[0].src} width={600} height={400} alt="" unoptimized/>
            <span><ArrowUpRight aria-hidden="true"/></span>
          </span>
          <span className="credential-caption">{issuer} · {date}</span>
          <strong>{title}</strong>
        </button>
      )}
    </div>

    <dialog ref={dialog} data-lenis-prevent="" aria-labelledby="credential-title"
      onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close()}}
      onKeyDown={e=>{
        if(e.key==='ArrowLeft') select(selected-1)
        if(e.key==='ArrowRight') select(selected+1)
      }}>
      <div className="credential-view">
        <button ref={close} className="credential-close" aria-label="Close viewer" onClick={()=>dialog.current?.close()}><X/></button>
        <div className="credential-image">
          <Image key={media.src} src={media.src} alt={media.label+' · '+item.title} width={1600} height={1200} unoptimized/>
          <a href={media.src} target="_blank" rel="noreferrer" aria-label="Open full-size image in a new tab"><Maximize2 size={20}/></a>
        </div>
        <div className="credential-detail">
          <div aria-live="polite">
            <span>{item.issuer} · {item.date}</span>
            <h3 id="credential-title">{item.title}</h3>
            <p>{item.description}</p>
          </div>
          {item.verify && <a className="pill primary" href={item.verify.url} target="_blank" rel="noreferrer">
            {item.verify.label} <ArrowUpRight/>
          </a>}
          {item.media.length>1 && <div className="credential-slides">
            {item.media.map(({label},index)=>
              <button key={label} aria-pressed={slide===index} onClick={()=>setSlide(index)}>{label}</button>
            )}
          </div>}
          <div className="credential-paging">
            <button aria-label="Previous entry" onClick={()=>select(selected-1)}><ArrowLeft/></button>
            <span>{selected+1} / {entries.length}</span>
            <button aria-label="Next entry" onClick={()=>select(selected+1)}><ArrowRight/></button>
          </div>
        </div>
      </div>
    </dialog>
  </section>
}
