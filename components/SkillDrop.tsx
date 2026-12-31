'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Atom, Binary, Bot, Braces, BrainCircuit, ChartColumn, ChartNoAxesColumn, Cloud,
  CodeXml, Coffee, Cpu, Database, Diamond, FileCode, GitBranch, GitFork, Hand, Laptop,
  Layers, List, Monitor, Network, Package, Paintbrush, Palette, Play, RotateCcw, Route,
  Server, Sheet, Sparkles, SquareTerminal, Stars, Table2, Terminal, Wind, Zap, type LucideIcon,
} from 'lucide-react'

type Skill = [name:string, category:string, icon:LucideIcon]
const groups: Record<string,Skill[]> = {
  Languages: [
    ['Python','Programming language',Terminal], ['Java','Programming language',Coffee],
    ['JavaScript','Programming language',FileCode], ['TypeScript','Programming language',Braces],
    ['Dart','Programming language',Diamond],
  ],
  Frontend: [
    ['HTML5','Markup',CodeXml], ['CSS3','Styling',Paintbrush], ['React.js','Frontend framework',Atom],
    ['Vite','Build tool',Zap], ['Tailwind CSS','CSS framework',Wind],
  ],
  'Backend & cloud': [
    ['Node.js','Backend runtime',Server], ['Express.js','Backend framework',Route],
    ['PostgreSQL','Database',Database], ['Supabase','Backend as a service',Layers],
    ['MySQL','Database',Table2], ['Google Cloud','Cloud computing',Cloud],
  ],
  'Data analysis': [
    ['SQL','Database language',Database], ['Google Sheets','Data management',Sheet],
    ['Microsoft Excel','Data analytics',ChartColumn], ['Power BI','Data visualization',ChartNoAxesColumn],
  ],
  'AI & ML': [
    ['Ollama','Local AI runtime',Cpu], ['OpenRouter','AI model API platform',Network],
    ['OpenClaw','AI agent platform',Bot], ['ChatGPT','Generative AI',Sparkles],
    ['Google Gemini','Generative AI',Stars], ['TensorFlow','Machine learning',BrainCircuit],
    ['NumPy','Numerical computing',Binary],
  ],
  'Tools & design': [
    ['Git','Version control',GitBranch], ['GitHub','Code hosting',GitFork],
    ['VS Code','Code editor',SquareTerminal], ['npm','Package manager',Package],
    ['Ubuntu','Operating system',Laptop], ['Windows','Operating system',Monitor],
    ['Canva','Graphic design',Palette],
  ],
}
const filters: Record<string,Skill[]> = {'All tools': Object.values(groups).flat(), ...groups}

function Playground({skills,replay,onUnavailable}:{skills:Skill[],replay:number,onUnavailable:(list:boolean)=>void}){
  const stage = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const element = stage.current!
    let disposed = false
    let cleanup: (()=>void) | undefined
    const observer = new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return
      observer.disconnect()
      import('./skillPhysics').then(({startPlayground})=>{
        if(!disposed) cleanup = startPlayground(element)
      }).catch(()=>{if(!disposed) onUnavailable(true)})
    },{threshold:.1})
    observer.observe(element)
    return ()=>{
      disposed=true
      observer.disconnect()
      cleanup?.()
    }
  },[skills,replay,onUnavailable])

  return <div className="tool-stage" ref={stage} role="group" aria-label="Interactive tools" aria-describedby="tool-hint">
    {skills.map(([name,category,Icon],i)=>
      <button type="button" className={'tool tool-'+['red','ink','paper','ink','red','paper','ink'][i%7]}
        key={name} title={category} aria-label={`Toss ${name}, ${category}`}>
        <Icon aria-hidden="true"/>{name}
      </button>
    )}
  </div>
}

export function SkillDrop(){
  const [filter,setFilter] = useState('All tools')
  const [list,setList] = useState(true)
  const [replay,setReplay] = useState(0)
  const skills = filters[filter]
  useEffect(()=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>setList(reduced.matches)
    update()
    reduced.addEventListener('change',update)
    return ()=>reduced.removeEventListener('change',update)
  },[])

  return <>
    <div className="skills-index">
      <h2 id="skills-title">Skills<span>.</span></h2>
      <div className="skill-filters" role="group" aria-label="Filter skills">
        {Object.entries(filters).map(([name,items])=>
          <button key={name} type="button" aria-pressed={filter===name} onClick={()=>setFilter(name)}>
            {name}<span>{items.length}</span>
          </button>
        )}
      </div>
    </div>
    <div className="skills-area">
      <div className="skill-controls">
        <p id="tool-hint" aria-live="polite">{list ? `${skills.length} tools` : <><Hand aria-hidden="true"/>Drag and throw, or tap to toss</>}</p>
        {!list && <button type="button" onClick={()=>setReplay(n=>n+1)}><RotateCcw aria-hidden="true"/>Replay</button>}
        <button type="button" onClick={()=>setList(!list)}>
          {list ? <><Play aria-hidden="true"/>Play</> : <><List aria-hidden="true"/>List</>}
        </button>
      </div>
      {list ? <dl className="skill-list">
        {skills.map(([name,category,Icon])=>
          <div key={name}><dt><Icon aria-hidden="true"/>{name}</dt><dd>{category}</dd></div>
        )}
      </dl> : <>
        <a className="skip-tools" href="#contact">Skip to contact</a>
        <Playground skills={skills} replay={replay} onUnavailable={setList}/>
      </>}
    </div>
  </>

}
