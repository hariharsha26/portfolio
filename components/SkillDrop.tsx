'use client'

import { useEffect, useRef, useState } from 'react'
import { Atom, Binary, Braces, ChartColumn, Coffee, Database, GitBranch, Network, RotateCcw, Sheet, Table2, Terminal } from 'lucide-react'

// All positions and physics use the same SVG coordinates at every screen size.
const tools = [
  {name:'Python', icon:Terminal, width:220, x:392, angle:0.13, rest:[442,471,0], tone:'red'},
  {name:'SQL', icon:Database, width:164, x:356, angle:0.06, rest:[634,471,0], tone:'ink'},
  {name:'React', icon:Atom, width:200, x:302, angle:-0.23, rest:[240,454,-17], tone:'paper'},
  {name:'Git', icon:GitBranch, width:144, x:139, angle:0.16, rest:[71,471,0], tone:'ink'},
  {name:'Power BI', icon:ChartColumn, width:254, x:448, angle:0.11, rest:[548,393,0], tone:'paper'},
  {name:'Java', icon:Coffee, width:174, x:97, angle:-0.06, rest:[87,393,1], tone:'red'},
  {name:'TypeScript', icon:Braces, width:282, x:223, angle:-0.09, rest:[284,354,13], tone:'ink'},
  {name:'Excel', icon:Sheet, width:185, x:356, angle:-0.07, rest:[409,301,12], tone:'red'},
  {name:'NumPy', icon:Binary, width:220, x:583, angle:0.18, rest:[610,315,-1], tone:'ink'},
  {name:'MySQL', icon:Table2, width:220, x:545, angle:-0.22, rest:[580,235,0], tone:'paper'},
  {name:'GitHub', icon:GitBranch, width:217, x:321, angle:0.18, rest:[309,225,-34], tone:'red'},
  {name:'TensorFlow', icon:Network, width:295, x:336, angle:-0.18, rest:[130,251,-34], tone:'ink'},
]

const height = 80
const floor = 510
const step = 1000/60
const atRest = ([x,y,angle]:number[])=>`translate(${x} ${y}) rotate(${angle})`

async function drop(nodes: SVGGElement[], signal: AbortSignal) {
  const {Engine, Bodies, Composite} = await import('matter-js')
  if (signal.aborted) return
  const engine = Engine.create({enableSleeping:true})
  engine.gravity.y = 4.4
  const wall = {isStatic:true}
  Composite.add(engine.world, [
    Bodies.rectangle(360, floor+50, 920, 100, wall),
    Bodies.rectangle(-50, 0, 100, 1300, wall),
    Bodies.rectangle(770, 0, 100, 1300, wall)
  ])
  const labels = tools.map(({x, width, angle})=>Bodies.rectangle(x,-90,width,height,{
    angle, chamfer:{radius:36}, restitution:.35, friction:.65, frictionAir:.007
  }))
  let frame = 0
  const start = performance.now() + 200
  const tick = (now:number)=>{
    if(signal.aborted) return
    // Fixed steps keep collisions consistent on high-refresh and slow displays.
    while(frame*step < now-start && frame < 210){
      if(frame%8===0 && labels[frame/8]) Composite.add(engine.world,labels[frame/8])
      Engine.update(engine, step)
      frame++
    }
    labels.forEach(({position,angle},i)=>{
      nodes[i].setAttribute('transform',`translate(${position.x} ${position.y}) rotate(${angle*180/Math.PI})`)
    })
    if(frame < 210 && !labels.every(body=>body.isSleeping)) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

export function SkillDrop(){
  const stage = useRef<SVGSVGElement>(null)
  const [replay,setReplay] = useState(0)
  useEffect(()=>{
    const svg = stage.current!
    const nodes = Array.from(svg.querySelectorAll<SVGGElement>(':scope > g'))
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const controller = new AbortController()
    const restore = ()=>nodes.forEach((node,i)=>node.setAttribute('transform',atRest(tools[i].rest)))
    const observer = new IntersectionObserver(([entry])=>{
      if(entry.intersectionRatio < .3) return
      observer.disconnect()
      drop(nodes,controller.signal).catch(restore)
    },{threshold:.3})
    function stop(){
      observer.disconnect()
      controller.abort()
      restore()
    }
    if(!reduced.matches){
      for(const node of nodes) node.setAttribute('transform','translate(0 -100)')
      observer.observe(svg)
    }
    reduced.addEventListener('change',stop)
    return ()=>{
      reduced.removeEventListener('change',stop)
      stop()
    }
  },[replay])

  return <div className="tool-stage">
    <button type="button" className="replay" onClick={()=>setReplay(n=>n+1)} aria-label="Replay falling skills">
      <RotateCcw size={18} aria-hidden="true"/> Replay
    </button>
    <svg ref={stage} viewBox={`0 0 720 ${floor}`} aria-hidden="true">
      {tools.map(({name,icon:Icon,width,tone,rest})=>
        <g key={name} className={'tool tool-'+tone} transform={atRest(rest)}>
          <g transform={`translate(${-width/2} -40)`}>
            <rect width={width} height={height} rx="40" fill="var(--edge)"/>
            <rect x="1.5" y="1.5" width={width-3} height={height-8} rx="37" stroke="var(--edge)" strokeWidth="3" fill="var(--face)"/>
            <Icon x="24" y="19" width="36" height="36" strokeWidth={2.3}/>
            <text x={(width+48)/2} y="50" textAnchor="middle" fill="currentColor">{name}</text>
          </g>
        </g>
      )}
    </svg>
  </div>
}
