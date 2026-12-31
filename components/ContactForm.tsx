'use client'

import { ArrowUpRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'

// Web3Forms routes submissions by a public, form-specific key.
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

export function ContactForm({email}:{email:string}){
  const [status,setStatus] = useState<'idle'|'sending'|'accepted'|'error'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>){
    event.preventDefault()
    const form = event.currentTarget
    if(status==='sending') return
    const data = new FormData(form)
    if(data.get('botcheck')) return
    for(const key of ['name','email','message']){
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement
      if(!field.value.trim()){
        field.setCustomValidity('Please fill in this field.')
        field.reportValidity()
        return
      }
      data.set(key,field.value.trim())
    }
    setStatus('sending')
    try {
      const response = await fetch(form.action,{
        method:'POST', body:data, headers:{Accept:'application/json'}, signal:AbortSignal.timeout(15000)
      })
      if(!response.ok || (await response.json()).success!==true) throw new Error('Submission failed')
      form.reset()
      setStatus('accepted')
    } catch {
      setStatus('error')
    }
  }

  if(!accessKey) return <div className="contact-invite">
    <p>I’m open to internships, project collaborations and teaching opportunities.</p>
    <a className="pill primary" href={'mailto:'+email}>Email me <ArrowUpRight aria-hidden="true"/></a>
  </div>

  return <form className="contact-form" aria-label="Send a message" action="https://api.web3forms.com/submit" method="post"
    onSubmit={submit} onInput={event=>{
      const field = event.target as HTMLInputElement | HTMLTextAreaElement
      field.setCustomValidity('')
      if(status!=='sending') setStatus('idle')
    }}>
    <input type="hidden" name="access_key" value={accessKey}/>
    <input type="hidden" name="subject" value="New portfolio message for Hari Harsha"/>
    <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off"/>
    <fieldset disabled={status==='sending'}>
      <label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label>
      <label>Your email<input type="email" name="email" autoComplete="email" required maxLength={254}/></label>
      <label>Message<textarea name="message" rows={4} maxLength={3000} required data-lenis-prevent=""/></label>
      <div className="submit-row">
        <button className="pill primary" type="submit">
          {status==='sending'?'Sending…':'Send message'} <ArrowUpRight aria-hidden="true"/>
        </button>
        <small>Delivered by <a href="https://web3forms.com/privacy" target="_blank" rel="noreferrer">Web3Forms</a></small>
      </div>
    </fieldset>
    <p role="status">
      {status==='accepted' && 'Thanks! Your message was submitted.'}
      {status==='error' && <>Submission unconfirmed. Try again or <a href={'mailto:'+email}>email me directly</a>.</>}
    </p>
  </form>
}
