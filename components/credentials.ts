import { aiFundamentals, communication, problemSolving } from './credly'
import { assetPath } from '../lib/assetPath'

export const internshalaScore = 94
export const categories = ['Highlights', 'Events', 'Certificates', 'Badges'] as const
export type Category = typeof categories[number]

export type Credential = {
  title: string
  issuer: string
  date: string
  group: Exclude<Category, 'Highlights'>
  highlight?: boolean
  description: string
  media: {src: string, label: string, photo?: boolean}[]
  verify?: {url: string, label: string}
}

const certificate = (index: number) => [{src:assetPath('/media/journey/certificate-'+index+'.webp'),label:'Certificate'}]
const credly = (url: string) => ({url,label:'View on Credly'})
export const teamPhoto = assetPath('/media/projects/promptshield/image3.jpg')

export const credentials: Credential[] = [
  {
    title:'AI in Data Science', issuer:'Internshala Trainings', date:'12 July 2026',
    group:'Certificates', highlight:true, media:certificate(0),
    description:`I earned Top Performer with ${internshalaScore}% on the final assessment. The six-week course covered AI-assisted Excel and SQL workflows, Python analysis and storytelling in Power BI. Certificate ID 8h00grxnoio.`,
    verify:{url:'https://trainings.internshala.com/verify_certificate',label:'Verify certificate'}
  },
  {
    title:'ELEXCENTRA Hackathon', issuer:'Andhra University', date:'March 2026',
    group:'Events', highlight:true,
    description:'My team built the first version of PromptShield in 4½ hours. Our prototype screened AI prompts for attempts to override the model’s instructions.',
    media:[
      {src:teamPhoto,label:'Team photo',photo:true},
      {src:assetPath('/media/journey/elexcentra.jpg'),label:'Participation certificate'}
    ]
  },
  {
    title:'Artificial Intelligence Fundamentals', issuer:'IBM SkillsBuild', date:'18 December 2025',
    group:'Badges', highlight:true, media:certificate(5),
    description:'I studied how machine learning, computer vision and natural language processing work, along with the ethical questions that come up when building AI systems.',
    verify:credly(aiFundamentals.url)
  },
  {
    title:'Google Cloud & DevOps', issuer:'Google Skills', date:'15–16 May 2026',
    group:'Badges', media:[{src:assetPath('/media/journey/cloud.jpg'),label:'Eight Google Skills badges'}],
    description:'I earned five skill badges covering BigQuery, Kubernetes, DevOps workflows, cloud security and machine learning APIs, plus three Google Skills Arcade badges.'
  },
  {
    title:'Cloud infrastructure & apps', issuer:'Google Skills', date:'12–14 May 2026',
    group:'Badges', media:[{src:assetPath('/media/journey/cloud-foundations.jpg'),label:'Eight Google Skills badges'}],
    description:'These six skill badges cover Google Cloud networking, compute, websites, Kubernetes deployments and App Engine. I also earned two Arcade badges.'
  },
  {
    title:'Open Campus Day', issuer:'IIM Visakhapatnam', date:'14 March 2026',
    group:'Events', media:certificate(11),
    description:'I attended Open Campus Day at the Indian Institute of Management Visakhapatnam as an audience member.'
  },
  {
    title:'AI Tools and ChatGPT', issuer:'Be10x', date:'8 March 2026',
    group:'Events', media:certificate(8), description:'I attended a workshop on using ChatGPT and other AI tools.'
  },
  {
    title:'Networking Fundamentals', issuer:'PyNet Labs & VIIT', date:'25 February 2026',
    group:'Events', media:certificate(4), description:'I participated in a one-day networking workshop at VIIT with PyNet Labs.'
  },
  {
    title:'Power BI for Beginners', issuer:'Simplilearn SkillUp', date:'4 February 2026',
    group:'Certificates', media:certificate(3), description:'I completed Simplilearn’s introductory course on working with data in Power BI.'
  },
  {
    title:'Data Analytics Masterclass', issuer:'NoviTech R&D', date:'December 2025 – January 2026',
    group:'Certificates', media:certificate(9), description:'I completed a 30-day masterclass in data analytics with NoviTech R&D.'
  },
  {
    title:'Communication and Personality Dynamics', issuer:'IBM SkillsBuild', date:'18 December 2025',
    group:'Badges', media:certificate(6), description:'This customer engagement badge covers adapting communication to different personalities.',
    verify:credly(communication.url)
  },
  {
    title:'Problem Solving and Process Controls', issuer:'IBM SkillsBuild', date:'18 December 2025',
    group:'Badges', media:certificate(7), description:'This customer engagement badge covers finding relevant information and following a process to resolve client issues.',
    verify:credly(problemSolving.url)
  },
  {
    title:'Data Science Essentials with Python', issuer:'Cisco Networking Academy', date:'14 December 2025',
    group:'Certificates', media:certificate(10), description:'I completed Cisco Networking Academy’s course on the foundations of data science in Python.'
  },
  {
    title:'Data Visualization', issuer:'Kaggle Learn', date:'13 December 2025',
    group:'Certificates', media:certificate(1), description:'I completed Kaggle’s practical course on communicating patterns in data through charts.'
  },
  {
    title:'GenAI Powered Data Analytics', issuer:'Tata · Forage', date:'19 October 2025',
    group:'Certificates', media:certificate(2), description:'I completed Tata’s virtual job simulation on Forage, exploring how generative AI can support data analysis.'
  },
  {
    title:'Supersus Hackathon 4.0', issuer:'VIIT · VISTA 2K25', date:'September 2025',
    group:'Events', media:[{src:assetPath('/media/journey/supersus.jpg'),label:'Participation certificate'}],
    description:'I took part in the Supersus Hackathon at VIIT. We split responsibilities across the team and coordinated our work during the event.'
  },
  {
    title:'Government Polytechnic Colleges Fest', issuer:'Polytech Fest', date:'December 2024',
    group:'Events', description:'We showed visitors how a camera can turn hand gestures into mouse clicks and how a model can spot disease in leaf photos. A few students told us they wanted to become software engineers after the demo.',
    media:[
      {src:assetPath('/media/journey/polytech.jpg'),label:'Plant disease project',photo:true},
      {src:assetPath('/media/journey/demo.jpg'),label:'Live demonstration',photo:true}
    ]
  }
]
