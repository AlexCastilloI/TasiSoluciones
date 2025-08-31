
'use client'
import { useState } from 'react'

declare global {
  interface Window { grecaptcha:any; gtag?:any; dataLayer?:any[] }
}

export default function ContactForm({ lang='es' }: { lang?: 'es'|'en' }){
  const [loading,setLoading]=useState(false)
  const [ok,setOk]=useState(false)
  const [err,setErr]=useState<string|null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErr(null)
    const form = new FormData(e.currentTarget)
    const payload: any = Object.fromEntries(form.entries())

    try{
      setLoading(true)

      // reCAPTCHA v3 token
      const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
      if(siteKey && window.grecaptcha){
        await new Promise<void>(resolve => window.grecaptcha.ready(()=>resolve()))
        const token = await window.grecaptcha.execute(siteKey, { action: 'submit' })
        payload.token = token
      }

      const res = await fetch('/api/contact', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      })
      const j = await res.json()
      if(!res.ok) throw new Error(j.error || 'Error')

      // Conversion events
      if (typeof window !== 'undefined') {
        if (window.gtag) {
          window.gtag('event','conversion', { event_category:'lead', event_label:'contact_form' })
        }
        if (window.dataLayer) {
          window.dataLayer.push({ event:'formSubmission', form:'contact_home' })
        }
      }

      setOk(true)
      ;(e.target as HTMLFormElement).reset()
    }catch(e:any){
      setErr(e.message)
    }finally{ setLoading(false) }
  }

  if(ok) return <div className="p-6 border rounded-2xl bg-green-50">¡Gracias! / Thank you. Te contactaremos pronto.</div>

  return (
    <form onSubmit={onSubmit} className="grid gap-4" id={lang==='es'?'contacto':'contact'}>
      <input name="name" placeholder={lang==='es'?'Nombre':'Name'} className="border rounded-xl p-3" required />
      <input name="email" placeholder="Email" type="email" className="border rounded-xl p-3" required />
      <input name="company" placeholder={lang==='es'?'Empresa':'Company'} className="border rounded-xl p-3" required />
      <textarea name="message" placeholder={lang==='es'?'Mensaje':'Message'} rows={5} className="border rounded-xl p-3" required />
      {err && <div className="text-red-600 text-sm">{err}</div>}
      <button disabled={loading} className="btn btn-primary">{loading?(lang==='es'?'Enviando...':'Sending...'):(lang==='es'?'Enviar':'Send')}</button>
    </form>
  )
}
