import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight, ChartNoAxesCombined, FileCheck2, GraduationCap, PenTool, Terminal } from 'lucide-react'
import { teamPhoto } from './credentials'
import './journey.css'

const milestones = [
  {
    date:'2022 — 2025', heading:'Computer Engineering', icon:GraduationCap,
    place:'Sai Ganapathi Engineering College',
    text:'I earned my diploma with 82.56% and explored computer vision through hands-on projects.'
  },
  {
    date:'2025 · One month', heading:'Teaching programming', icon:Terminal,
    place:'MIST · Gajuwaka',
    text:'I taught programming to 15–20 degree and B.Tech students in Gajuwaka.'
  },
  {
    date:'2025 — 2028', heading:'B.Tech in CSE', icon:ChartNoAxesCombined,
    place:'VIIT · Duvvada',
    text:'I’m specializing in Data Science at Vignan’s Institute of Information Technology. My current CGPA is 8.2.'
  },
  {
    date:'March 2026', heading:'ELEXCENTRA', image:teamPhoto,
    place:'Andhra University',
    text:'My team built a working prototype of PromptShield in 4½ hours at the hackathon.'
  },
  {
    date:'August 2026 — Present', heading:'Designing Lead', icon:PenTool,
    place:'SkillForge Club · VIIT',
    text:'I design posters and merchandise for SkillForge and advise the team on social media and club activities.',
    href:'https://www.skillforge.net.in/'
  },
  {
    date:'August 2026 · Offer', heading:'Technical trainer offer', icon:FileCheck2,
    place:'PR Clean Energy',
    text:'I received an offer to teach Python, Excel, data analysis and web development for Project Mahathi.'
  }
]

export function Journey(){
  return <section id="journey" aria-labelledby="journey-title">
    <div className="journey-stage">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <path id="journey-line" pathLength="1" strokeDasharray="1" strokeDashoffset="0"
          d="M1327 -2V53C1327 148 864 58 864 198V466C864 667 576 539 576 754V904"
          fill="none" stroke="var(--red)" strokeWidth="24" strokeLinecap="round"/>
      </svg>
      <h2 id="journey-title">Journey<span>.</span></h2>
    </div>
    <ol className="milestones">
      {milestones.map(({heading,place,text,icon:Icon,image,date,href})=>
        <li key={heading}>
          <article tabIndex={0}>
            <div className="milestone-meta">
              {Icon && <Icon aria-hidden="true" strokeWidth={1.7}/>}
              <span>{date}</span>
            </div>
            {image && <Image src={image} width={400} height={200} alt="Our hackathon team at Andhra University" unoptimized/>}
            <h3>{heading}</h3>
            {href ? <a href={href} target="_blank" rel="noreferrer">{place} <ArrowUpRight size={19}/></a> : <strong>{place}</strong>}
            <p>{text}</p>
          </article>
        </li>
      )}
    </ol>
    <a href="#achievements" className="journey-next">Achievements &amp; certifications <ArrowDownRight aria-hidden="true"/></a>
  </section>
}
