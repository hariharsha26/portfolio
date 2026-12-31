'use client'

import {useLayoutEffect} from 'react'
import Lenis from 'lenis'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Signature} from './Signature'
import {internshalaScore} from './credentials'

const get = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T>(selector)!

function portraitParallax(){
  const driftX = gsap.quickTo('.badges','x',{duration:.8,ease:'power2.out'})
  const driftY = gsap.quickTo('.badges','y',{duration:.8,ease:'power2.out'})
  const pan = gsap.quickTo('.photo','x',{duration:.8,ease:'power2.out'})
  function move(e: PointerEvent){
    if(e.pointerType!=='mouse'||window.scrollY>=window.innerHeight) return
    const u=e.clientX/innerWidth-.5
    const v=e.clientY/innerHeight-.5
    driftX(20*u)
    driftY(16*v)
    pan(-12*u)
  }
  document.addEventListener('pointermove',move)
  return ()=>document.removeEventListener('pointermove',move)
}

function resultMotion(compact:boolean){
  const line = get<SVGPathElement>('#line')
  const digits = Array.from(document.querySelectorAll('.digits'))
  const paper = get('.paper')
  const chart = get<SVGElement>('.chart')
  const original = line.getAttribute('d')!
  if(compact) line.setAttribute('d','M86 0V645Q86 703 139 703C233 703 218 534 332 512S675 516 942 479S1112 445 1230 445H1450')
  // Sample the same path for the clip and the stroke, keeping their edges together.
  const length = line.getTotalLength()
  const elbow = Math.round(730/length*240)
  const points = Array.from({length:241},(_,i)=>{
    const {x,y}=line.getPointAtLength(length*i/240)
    return [x/14.4,y/8.1]
  })
  let oldScore = -1
  const clamp = gsap.utils.clamp(0,1)
  gsap.set(line,{strokeDasharray:length,strokeDashoffset:length})
  const render = (progress:number)=>{
    // The end of the vertical stem and start of the count line up at the pin.
    const pinned=clamp((progress-.31)/.69)
    const pos=progress<.31 ? progress/.31*elbow/240 : (elbow+(240-elbow)*clamp(pinned/.90))/240
    const end=Math.round(pos*240)
    const wipe=clamp((pinned-.90)/.06)
    const score=Math.round(internshalaScore*clamp((pinned-.04)/.79))
    chart.style.clipPath='inset('+clamp((progress-.24)/.07)*12+'% 0 0 0)'
    if(oldScore!==score){
      digits.forEach(d=>d.textContent=score+'%')
      oldScore=score
    }
    line.style.strokeDashoffset=String(length*(1-pos))
    // The first leg is vertical. Only fill once the bottom elbow is reached.
    if(end<elbow){paper.style.clipPath='inset(100% 0 0 0)';return}
    const first=points[elbow]
    const polygon=['0% 100%', '0% '+(first[1]-wipe*100)+'%']
    for(let i=elbow;i<=end;i++){
      const [x,y]=points[i]
      polygon.push(x.toFixed(2)+'% '+(y-wipe*100).toFixed(2)+'%')
    }
    polygon.push(points[end][0]+'% 100%')
    paper.style.clipPath='polygon('+polygon.join(',')+')'
  }
  render(0)
  const trigger=ScrollTrigger.create({
    trigger:'.story', start:'top 63%',end:'bottom bottom',
    onUpdate:self=>render(self.progress),
    onRefresh:self=>render(self.progress),
  })
  return ()=>{
    trigger.kill()
    digits.forEach(d=>d.textContent=internshalaScore+'%')
    chart.style.clipPath=''
    line.setAttribute('d',original)
    line.style.strokeDashoffset='0'
    paper.style.clipPath=''
  }
}

function journeyMotion(){
  const travel = {trigger:'#journey',start:'top bottom',end:'bottom top',scrub:true}
  gsap.fromTo('#journey-line',{attr:{'stroke-dashoffset':1}},{
    attr:{'stroke-dashoffset':0},ease:'none',scrollTrigger:{...travel,end:'bottom bottom'}
  })
  // Offset each row in normal document flow so the links remain keyboard reachable.
  const speeds = [9,-7,5,-8,6,-4]
  gsap.utils.toArray<HTMLElement>('.milestones li').forEach((card,i)=>{
    gsap.fromTo(card,{y:()=>innerHeight*speeds[i]/100},{
      y:()=>-innerHeight*speeds[i]/100,ease:'none',
      scrollTrigger:{trigger:card,start:'top bottom',end:'bottom top',scrub:true,invalidateOnRefresh:true}
    })
  })
}

function entrance(){
  const cover=get('.loader')
  // Storage may be disabled in a private or embedded browser.
  let storage:Storage | undefined
  try {
    if(sessionStorage.getItem('intro-seen')) return
    storage=sessionStorage
  } catch {
    return
  }
  if(window.scrollY>10 || location.hash){
    cover.hidden=true
    return
  }
  cover.hidden=false
  const tl=gsap.timeline({onComplete:()=>{
    cover.hidden=true
    try {storage?.setItem('intro-seen','yes')} catch { /* A full quota only affects replay. */ }
  }})
  tl.set(cover,{autoAlpha:1})
    .fromTo('.ink-0',{attr:{'stroke-dashoffset':1}},{attr:{'stroke-dashoffset':0},duration:.82,ease:'power2.inOut'})
    .fromTo('.ink-1',{attr:{'stroke-dashoffset':1}},{attr:{'stroke-dashoffset':0},duration:.37},.5)
    .fromTo('.loader-band',{xPercent:-120},{xPercent:115,duration:.94,ease:'power3.inOut'},.7)
    .to(cover,{clipPath:'inset(0 0 0 100%)',duration:.72,ease:'power3.inOut'},.8)
    .from('.wordmark svg',{y:20,autoAlpha:0,duration:.52},.92)
    .from('.photo img',{y:35,autoAlpha:0,duration:.63},1.02)
    .from('.intro > *',{y:15,autoAlpha:0,duration:.38,stagger:.05},1.04)
  const finish=()=>tl.progress(1)
  cover.addEventListener('click',finish)
  window.addEventListener('keydown',finish,{once:true})
  window.addEventListener('wheel',finish,{once:true,passive:true})
  window.addEventListener('touchstart',finish,{once:true,passive:true})
  return ()=>{
    cover.removeEventListener('click',finish)
    window.removeEventListener('keydown',finish)
    window.removeEventListener('wheel',finish)
    window.removeEventListener('touchstart',finish)
    cover.hidden=true
  }
}

export function Motion(){
  useLayoutEffect(()=>{
    gsap.registerPlugin(ScrollTrigger)
    const mm=gsap.matchMedia()
    const header=get('.site-header')
    const links=Array.from(header.querySelectorAll('nav a'))
    const sections=Array.from(document.querySelectorAll<HTMLElement>('main > section,main > footer'))
    function updateHeader(){
      const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-2
      const active=atEnd ? sections.at(-1) : sections.findLast(section=>section.getBoundingClientRect().top<=innerHeight*.35)
      for(const link of links){
        if(link.getAttribute('href')==='#'+(active?.dataset.section||active?.id)) link.setAttribute('aria-current','location')
        else link.removeAttribute('aria-current')
      }
      const surface=sections.findLast(section=>section.getBoundingClientRect().top<65)
      const bright=surface?.classList.contains('cream') ||
        (surface?.dataset.section==='about' && (surface.getBoundingClientRect().bottom<=innerHeight*1.1 ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches))
      header.classList.toggle('bright',!!bright)
      header.classList.toggle('scrolled',scrollY>30)
    }
    updateHeader()
    window.addEventListener('scroll',updateHeader,{passive:true})
    window.addEventListener('resize',updateHeader)
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const scroll=new Lenis({anchors:true,lerp:.105})
      const step=(s:number)=>scroll.raf(s*1000)
      gsap.ticker.add(step)
      scroll.on('scroll',ScrollTrigger.update)
      const stopIntro=entrance()
      gsap.to('.wordmark',{yPercent:-28,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'60% top',scrub:true}})
      // pathLength is normalized to 1. Animate the SVG attribute to retain
      // fractional positions along the curve on both forward and reverse scroll.
      gsap.fromTo('#trail',{attr:{'stroke-dashoffset':.90}},{attr:{'stroke-dashoffset':0},ease:'none',scrollTrigger:{trigger:'#home',start:'top top', end:'bottom 30%',scrub:true}})
      const roles=gsap.utils.toArray<HTMLElement>('.role > span')
      const cycle=gsap.timeline({repeat:-1})
      for(let i=0;i<roles.length;i++){
        cycle.to(roles[i],{autoAlpha:0,yPercent:-22,duration:.22,ease:'power2.in'},'+=2.6')
        cycle.fromTo(roles[(i+1)%roles.length],{autoAlpha:0,yPercent:25},{autoAlpha:1,yPercent:0,duration:.26,ease:'power2.out',immediateRender:false})
      }
      ScrollTrigger.create({trigger:'#home', start:'top top', end:'bottom top',
        onLeave:()=>cycle.pause(), onEnterBack:()=>cycle.resume()})
      return ()=>{
        stopIntro?.()
        gsap.ticker.remove(step)
        scroll.destroy()
      }
    })
    mm.add({normal:'(prefers-reduced-motion: no-preference)', compact:'(max-width:960px), (max-aspect-ratio:11/10)'},ctx=>{
      if(ctx.conditions?.normal) return resultMotion(!!ctx.conditions.compact)
    })
    mm.add('(hover:hover) and (pointer:fine) and (min-width:961px) and (prefers-reduced-motion: no-preference)',portraitParallax)
    mm.add('(min-width:960px) and (min-height:640px) and (prefers-reduced-motion: no-preference)',journeyMotion)
    return ()=>{
      mm.revert()
      window.removeEventListener('scroll',updateHeader)
      window.removeEventListener('resize',updateHeader)
    }
  },[])
  return <div className="loader" hidden><Signature draw/><div className="loader-band"/></div>
}
