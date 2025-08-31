
import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

async function verifyRecaptcha(token?: string) {
  try{
    if(!process.env.RECAPTCHA_SECRET_KEY) return true // allow if not configured
    if(!token) return false
    const params = new URLSearchParams({
      secret: process.env.RECAPTCHA_SECRET_KEY!,
      response: token
    })
    const resp = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method:'POST',
      headers:{ 'Content-Type':'application/x-www-form-urlencoded' },
      body: params.toString()
    })
    const data = await resp.json()
    return !!data.success && (data.score ?? 0) >= 0.5
  }catch{
    return false
  }
}

export async function POST(req: NextRequest) {
  try{
    const { name, email, company, message, token } = await req.json()

    const human = await verifyRecaptcha(token)
    if(!human){
      return NextResponse.json({ error:'reCAPTCHA failed' }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    })

    const info = await transporter.sendMail({
      from: `Website <no-reply@${process.env.MAIL_DOMAIN || 'example.com'}>`,
      to: 'informes@tasisoluciones.com',
      subject: `Nuevo lead - ${name} (${company})`,
      replyTo: email,
      text: `Nombre: ${name}\nEmail: ${email}\nEmpresa: ${company}\nMensaje: ${message}`
    })

    return NextResponse.json({ ok:true, id: info.messageId })
  }catch(e:any){
    console.error(e)
    return NextResponse.json({ error: e.message || 'Mail error' }, { status: 500 })
  }
}
