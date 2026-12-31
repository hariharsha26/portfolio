'use client'

import {useEffect, useRef, useState} from 'react'
import {ArrowUpRight, Menu, X} from 'lucide-react'
import {Signature} from './Signature'

const pages = ['Home','About','Projects','Journey','Skills']

export function Header(){
  const [open,setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(()=>{
    if(!open) return
    const desktop = matchMedia('(min-width: 961px)')
    const close = ()=>setOpen(false)
    const escape = (event:KeyboardEvent)=>{
      if(event.key!=='Escape') return
      close()
      toggle.current?.focus({preventScroll:true})
    }
    desktop.addEventListener('change',close)
    window.addEventListener('keydown',escape)
    window.addEventListener('hashchange',close)
    return ()=>{
      desktop.removeEventListener('change',close)
      window.removeEventListener('keydown',escape)
      window.removeEventListener('hashchange',close)
    }
  },[open])

  return <header className="site-header flex items-center justify-between" data-open={open}
    onBlur={event=>{
      if(event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
    {open && <div className="menu-shade" aria-hidden="true" onClick={()=>setOpen(false)} data-lenis-prevent=""/>}
    <a className="logo" href="#home" aria-label="Hari Harsha home" onClick={()=>setOpen(false)}><Signature/></a>
    <button className="menu-toggle" ref={toggle} type="button" aria-controls="site-nav" aria-expanded={open}
      aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(value=>!value)}>
      {open ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}
    </button>
    <nav id="site-nav" aria-label="Main menu" data-lenis-prevent=""
      onClick={event=>{if((event.target as Element).closest('a')) setOpen(false)}}>
      <div className="nav-pages">
        {pages.map((page,i)=><a href={'#'+page.toLowerCase()} key={page} aria-current={i===0?'location':undefined}>{page}</a>)}
      </div>
      <a className="pill primary contact" href="#contact">Contact <ArrowUpRight aria-hidden="true"/></a>
    </nav>
  </header>
}
