
'use client'
import Link from 'next/link'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'
import ContactForm from '@/app/components/ContactForm'

export default function Page(){
  return (
    <div>
      <Header lang="en" />
      <main>
        {/* Hero */}
        <section className="container py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Integrated solutions to optimize your Human Capital</h1>
            <p className="text-lg text-slate-700 mb-6">We help you attract, retain and develop top talent with recruiting, payroll, assessments and IT staffing, powered by technology and expert consulting.</p>
            <div className="flex gap-3">
              <a href="#contact" className="btn btn-primary">Talk to a consultant</a>
              <a href="#services" className="btn btn-ghost">View services</a>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[var(--brand-blue)]/10 to-[var(--brand-wine)]/10 aspect-video"/>
        </section>

        {/* Vision */}
        <section className="container py-10">
          <h2 className="text-2xl font-semibold mb-3">Our value vision</h2>
          <p className="text-slate-700">At TASI Solutions we help companies optimize their human capital with integrated solutions in Recruiting, Payroll, Assessments and IT Staffing, supported by cutting-edge technology and a specialized consulting team. Our commitment: enabling your company to attract, retain and develop top talent with more efficient and strategic processes.</p>
        </section>

        {/* Why */}
        <section className="container py-12">
          <h2 className="text-2xl font-semibold mb-6">Why choose TASI Solutions?</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {[
              'National coverage (CDMX, Querétaro, Guadalajara, Monterrey, Mérida, Aguascalientes).',
              'Human + technology solutions.',
              'Flexible, scalable service models.',
              'Consultative, personalized support — not just software.'
            ].map((b, i) => (<li key={i} className="card">{b}</li>))}
          </ul>
        </section>

        {/* Services cards */}
        <section id="services" className="container py-14">
          <h2 className="text-2xl font-semibold mb-6">Services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesEn.map((s)=> (
              <Link key={s.href} href={s.href} className="card hover:-translate-y-1">
                <div className="text-xl font-semibold mb-2">{s.title}</div>
                <p className="text-sm text-slate-600">{s.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section className="container py-10">
          <h2 className="text-2xl font-semibold mb-6">Value Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card"><div className="text-3xl mb-2">🚀</div>Process optimization</div>
            <div className="card"><div className="text-3xl mb-2">🔐</div>Security & compliance</div>
            <div className="card"><div className="text-3xl mb-2">🤝</div>Attract & retain talent</div>
          </div>
        </section>

        {/* Promo */}
        <section className="container py-12">
          <div className="card bg-gradient-to-br from-[var(--brand-blue)]/5 to-[var(--brand-wine)]/5">
            We know people power your business. With integrated services, innovative technology and strategic consulting, we help you build happier, more productive and competitive organizations. Transform your talent management with TASI Solutions.
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="container py-16 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Contact us</h2>
            <p className="text-slate-700 mb-4">Send your message and a consultant will get back to you.</p>
            <ContactForm lang="en" />
          </div>
          <div className="rounded-2xl border p-6">
            <p className="mb-2">📧 informes@tasisoluciones.com</p>
            <p className="mb-2">📞 +52 55 4336 0577</p>
            <p>🌐 www.tasisoluciones.com</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

const servicesEn = [
  { href: '/en/services/recruitment', title: '👥 Recruitment & Headhunting', desc: 'Operational, administrative and executive roles; headhunting and assessments.' },
  { href: '/en/services/payroll', title: '💻 Payroll Administration', desc: 'Accurate, secure and compliant payroll BPO.' },
  { href: '/en/services/assessments', title: '📊 Psychometric Assessments', desc: 'Tests, references and background checks.' },
  { href: '/en/services/acq-talent', title: '🧩 ACQ Talent (HR software)', desc: 'ATS with smart filters, communication and candidate DB.' },
  { href: '/en/services/it-remote', title: '🌐 Remote IT Staffing', desc: 'Specialized IT teams: devs, QA, analysts.' },
  { href: '/en/services/culture-climate', title: '🎯 Culture & Work Climate', desc: 'Surveys, KPI dashboards, workshops and action plans.' },
  { href: '/en/services/digital-file-time', title: '📂 Digital File & Time Control', desc: 'Digital employee file, time tracking and compliance.' }
]
