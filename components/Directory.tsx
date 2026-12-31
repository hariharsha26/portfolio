import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { Signature } from './Signature'

import { Projects } from './Projects'
import { Journey } from './Journey'
import { Achievements } from './Achievements'

const profiles = [
  ['GitHub','https://github.com/hariharsha26'],
  ['LinkedIn','https://www.linkedin.com/in/hari-harsha-ummidi-9329a7382/'],
  ['CodeChef','https://www.codechef.com/users/dynamaxgamer26'],
  ['LeetCode','https://leetcode.com/u/hariharsha56/']
]


export function Directory(){
  return <>
    <Projects/>
    <Journey/>
    <Achievements/>
    <section id="skills" className="index">
      <h2>Skills<span>.</span></h2>
      <div className="skill-list">
        <p><b>Data analysis</b>Excel · Power BI · SQL · MySQL</p>
        <p><b>Programming</b>Python · Java · TypeScript</p>
        <p><b>Development</b>React · Git · GitHub</p>
      </div>
    </section>
    <footer id="contact" className="index cream">
      <h2>Get in touch<span>.</span></h2>
      <a href="mailto:hariharshahello@gmail.com" className="email">hariharshahello@gmail.com <ArrowUpRight/></a>
      <div className="links flex gap-6 flex-wrap">
        <a href="tel:+919346293891">+91 93462 93891</a>
        <a href="https://wa.me/919346293891">WhatsApp ↗</a>
        {profiles.map(([name,url])=><a href={url} key={name}>{name} ↗</a>)}
      </div>
      <div className="end flex items-center justify-between">
        <Signature/><a className="flex items-center gap-2" href="#home">Back to top <ArrowUp size={20}/></a>
      </div>
    </footer>
  </>
}

