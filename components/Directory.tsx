import { ArrowUpRight, ArrowUp, MessageCircle, Phone } from 'lucide-react'
import { Signature } from './Signature'
import { SkillDrop } from './SkillDrop'
import { ContactForm } from './ContactForm'
import { Projects } from './Projects'
import { Journey } from './Journey'
import { Achievements } from './Achievements'
import './directory.css'

const profiles = [
  ['GitHub','https://github.com/hariharsha26'],
  ['LinkedIn','https://www.linkedin.com/in/hari-harsha-ummidi-9329a7382/'],
  ['CodeChef','https://www.codechef.com/users/dynamaxgamer26'],
  ['LeetCode','https://leetcode.com/u/hariharsha56/']
]
const email = 'hariharshahello@gmail.com'

export function Directory(){
  return <>
    <Projects/>
    <Journey/>
    <Achievements/>
    <section id="skills" className="cream" aria-labelledby="skills-title">
      <div>
        <h2 id="skills-title">Skills<span>.</span></h2>
        <dl className="skill-list">
          <div><dt>Data analysis</dt><dd>Excel, Power BI, SQL and MySQL</dd></div>
          <div><dt>Programming</dt><dd>Python, Java and TypeScript</dd></div>
          <div><dt>Machine learning</dt><dd>TensorFlow and NumPy</dd></div>
          <div><dt>Web development</dt><dd>React, Git and GitHub</dd></div>
        </dl>
      </div>
      <SkillDrop/>
    </section>
    <footer id="contact" aria-labelledby="contact-title">
      <div className="contact-info">
        <h2 id="contact-title">Get in touch<span>.</span></h2>
        <a href={'mailto:'+email} className="email">{email} <ArrowUpRight aria-hidden="true"/></a>
        <div className="direct-links">
          <a href="tel:+919346293891"><Phone aria-hidden="true"/>+91 93462 93891</a>
          <a href="https://wa.me/919346293891"><MessageCircle aria-hidden="true"/>WhatsApp</a>
        </div>
        <nav aria-label="Social and coding profiles" className="profiles">
          {profiles.map(([name,url])=><a href={url} key={name} target="_blank" rel="noreferrer">
            {name} <ArrowUpRight aria-hidden="true"/>
          </a>)}
        </nav>
      </div>
      <ContactForm email={email}/>
      <div className="end flex items-center justify-between">
        <Signature/><a className="flex items-center gap-2" href="#home">Back to top <ArrowUp size={20} aria-hidden="true"/></a>
      </div>
    </footer>
  </>
}

