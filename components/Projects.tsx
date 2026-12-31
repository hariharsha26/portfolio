'use client'
import {useRef,useState, type MouseEvent} from 'react'
import {ArrowUpRight,ArrowLeft,ArrowRight,Maximize2,Minimize2,X} from 'lucide-react'
import Image from 'next/image'
import './projects.css'
import { assetPath } from '../lib/assetPath'

const projects = [
  {
    title:'PromptShield', repo:'PromptShield', category:'AI security',
    tech:'Python · TensorFlow · NumPy',
    story:'At Andhra University’s ELEXCENTRA hackathon, my team built the first PromptShield prototype in 4½ hours. It checks incoming prompts for instructions that could override an AI system’s rules.',
    detail:'The scanner compares the meaning of a prompt with known attack patterns and flags close matches for review.',
    images:['promptshield/image1.jpg','promptshield/20261231-1237-04.0096079.mp4','promptshield/image2.jpg','promptshield/image3.jpg'],
    captions:['Prompt scanner','Project video','Detection history','ELEXCENTRA team']
  },
  {
    title:'SnapToSolve', repo:'SnaptoSolve-', category:'Civic technology',
    tech:'React · Firebase · Gemini',
    story:'Residents can report a leaking pipe or damaged road by taking a photo and marking the location. AI helps categorize each report.',
    detail:'A timeline shows when a complaint was submitted, who received it and what happens next.',
    images:[3,7,2,5,6,8,10,11,1].map(n=>'snap'+n),
    captions:['Dashboard','Complaint history','Light theme','Reported issues','Civic assistant','Status timeline','Achievements','Rewards','Launch screen']
  },
  {
    title:'VoteGuard', repo:'voteguard', category:'Campus elections',
    tech:'React · Supabase · Vite', live:'https://voteguard-gilt.vercel.app/',
    story:'Students cast private ballots online. Organizers can set up elections, track participation and review the results.',
    detail:'The community project dashboard also lets visitors compare student survey responses on learning formats, college support and readiness for work.',
    images:['vote1','vote3','vote2','vote4'], captions:['Election platform','Survey analysis','Community dashboard','Fieldwork and documentation']
  }
]
const upcoming=['January','February','March','April','May','June','July','August','September','October','November','December']
const src=(id:string)=>assetPath('/media/projects/'+id+(id.includes('.')?'':'.webp'))

export function Projects(){
  const dialog=useRef<HTMLDialogElement>(null)
  const [selected,select]=useState(0)
  const [slide,setSlide]=useState(0)
  const [large,expand]=useState(false)
  const item=projects[selected]
  const count=item.images.length
  function change(delta:number){setSlide(s=>(s+delta+count)%count)}
  function open(i:number,e:MouseEvent<HTMLButtonElement>){
    const box=e.currentTarget.getBoundingClientRect()
    const el=dialog.current!
    select(i);setSlide(0);expand(false)
    el.showModal()
    el.scrollTop=0
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      el.animate([{transform:'translate('+(box.x+box.width/2-innerWidth/2)+'px,'+(box.y+box.height/2-innerHeight/2)+'px) scale(.38)',opacity:.2},{transform:'none',opacity:1}],{duration:390,easing:'cubic-bezier(.16,1,.3,1)'})
  }
  return <section id="projects" className="index cream gallery">
    <div className="gallery-heading">
      <h2>Selected projects<span>.</span></h2>
      <a href="https://github.com/hariharsha26?tab=repositories" target="_blank" rel="noreferrer">View all projects <ArrowUpRight/></a>
    </div>
    <div className="cards">
      {projects.map((p,i)=><button key={p.repo} className="project-card" aria-haspopup="dialog" onClick={e=>open(i,e)}
        onPointerMove={e=>{
          if(e.pointerType!=='mouse') return
          const el=e.currentTarget,r=el.getBoundingClientRect()
          el.style.setProperty('--rx',(0.5-(e.clientY-r.top)/r.height)*10+'deg')
          el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg')
        }}>
        <span className={'cover cover-'+i}>
          {(i===1?['snap2','snap7','snap3']:[p.images[0]]).map(id=><Image key={id} unoptimized src={src(id)} width={900} height={600} alt=""/>)}

        </span>
        <span className="caption"><span><strong>{p.title}</strong>{p.category}</span><ArrowUpRight/></span>
      </button>)}
    </div>
    <section className="roadmap" aria-labelledby="roadmap-title">
      <h3 id="roadmap-title">2027 project calendar<span>.</span></h3>
      <p>My goal is to complete at least one project every month.</p>
      <ol className="upcoming">
        {upcoming.map((month,index)=><li key={month}>
          <span>Project {String(index+1).padStart(2,'0')}</span>
          <time dateTime={'2027-'+String(index+1).padStart(2,'0')}>Coming in {month} 2027</time>
        </li>)}
      </ol>
    </section>
    <dialog ref={dialog} data-lenis-prevent="" aria-labelledby="project-title" className={large?'expanded':''}
      onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}
      onClose={()=>setSlide(0)}
      onKeyDown={e=>{if(e.target instanceof HTMLVideoElement)return; if(e.key==='ArrowRight')change(1);if(e.key==='ArrowLeft')change(-1)}}
      onCancel={e=>{if(large){e.preventDefault();expand(false)}}}>
      <div className="project-body">
        <button className="dismiss" aria-label="Close project" onClick={()=>dialog.current?.close()}><X/></button>
        <div className="preview">
          <button className="expand" aria-label={large?'Restore preview':'Expand preview'} onClick={()=>expand(!large)}>{large?<Minimize2/>:<Maximize2/>}</button>
          {item.images[slide].endsWith('.mp4') ?
            <video controls playsInline preload="none" src={src(item.images[slide])} aria-label="PromptShield project video"/> :
            <Image key={item.images[slide]} unoptimized src={src(item.images[slide])} width={1400} height={840} alt={item.title+' — '+item.captions[slide]}/>}
          <div className="controls">
            {count>1&&<button aria-label="Previous slide" onClick={()=>change(-1)}><ArrowLeft/></button>}
            <span aria-live="polite">{item.captions[slide]} {count>1&&<span className="slide-count">· {slide+1} / {count}</span>}</span>
            {count>1&&<button aria-label="Next slide" onClick={()=>change(1)}><ArrowRight/></button>}
          </div>
        </div>
        <div className="project-info">
          <h3 id="project-title">{item.title}</h3>
          <strong>{item.tech}</strong><p>{item.story}</p><p>{item.detail}</p>
          <div className="flex flex-wrap gap-3">
            {item.live&&<a className="pill primary" target="_blank" rel="noreferrer" href={item.live}>Live demo <ArrowUpRight/></a>}
            <a className="pill secondary" target="_blank" rel="noreferrer" href={'https://github.com/hariharsha26/'+item.repo}>GitHub <ArrowUpRight/></a>
          </div>
        </div>
      </div>
    </dialog>
  </section>
}

