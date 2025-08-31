
'use client'
import Link from 'next/link'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'
import ContactForm from '@/app/components/ContactForm'

export default function Page(){
  return (
    <div>
      <Header lang="es" />
      <main>
        {/* Hero */}
        <section className="container py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Soluciones integrales para optimizar tu Capital Humano</h1>
            <p className="text-lg text-slate-700 mb-6">Ayudamos a atraer, retener y desarrollar al mejor talento con reclutamiento, nómina, evaluaciones y staffing IT, impulsados por tecnología y consultoría especializada.</p>
            <div className="flex gap-3">
              <a href="#contacto" className="btn btn-primary">Habla con un consultor</a>
              <a href="#servicios" className="btn btn-ghost">Ver servicios</a>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[var(--brand-blue)]/10 to-[var(--brand-wine)]/10 aspect-video"/>
        </section>

        {/* Vision */}
        <section className="container py-10">
          <h2 className="text-2xl font-semibold mb-3">Nuestra visión de valor</h2>
          <p className="text-slate-700">En TASI Soluciones ayudamos a las empresas a optimizar su capital humano con soluciones integrales de Reclutamiento, Nómina, Evaluaciones y Staffing IT, apoyándonos en tecnología de vanguardia y un equipo consultor especializado. Nuestro compromiso: que tu empresa atraiga, retenga y desarrolle al mejor talento, con procesos más eficientes y estratégicos.</p>
        </section>

        {/* Why */}
        <section className="container py-12">
          <h2 className="text-2xl font-semibold mb-6">¿Por qué elegir TASI Soluciones?</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {[
              'Cobertura nacional (CDMX, Querétaro, Guadalajara, Monterrey, Mérida, Aguascalientes).',
              'Soluciones humanas + tecnológicas.',
              'Modelos de servicio flexibles y escalables.',
              'Acompañamiento consultivo personalizado, no solo software.'
            ].map((b, i) => (<li key={i} className="card">{b}</li>))}
          </ul>
        </section>

        {/* Services cards */}
        <section id="servicios" className="container py-14">
          <h2 className="text-2xl font-semibold mb-6">Servicios</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesEs.map((s)=> (
              <Link key={s.href} href={s.href} className="card hover:-translate-y-1">
                <div className="text-xl font-semibold mb-2">{s.title}</div>
                <p className="text-sm text-slate-600">{s.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section className="container py-10">
          <h2 className="text-2xl font-semibold mb-6">Paquetes de valor</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card"><div className="text-3xl mb-2">🚀</div>Optimización de procesos</div>
            <div className="card"><div className="text-3xl mb-2">🔐</div>Seguridad y cumplimiento</div>
            <div className="card"><div className="text-3xl mb-2">🤝</div>Atracción y retención de talento</div>
          </div>
        </section>

        {/* Promo */}
        <section className="container py-12">
          <div className="card bg-gradient-to-br from-[var(--brand-blue)]/5 to-[var(--brand-wine)]/5">
            En TASI Soluciones sabemos que el talento humano es el motor de tu empresa. Con nuestros servicios integrales, tecnología innovadora y consultoría estratégica, te ayudamos a construir organizaciones más productivas, felices y competitivas. 👉 Atrévete a transformar la gestión de tu talento con TASI Soluciones.
          </div>
        </section>

        {/* Contact */}
        <section id="contacto" className="container py-16 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Contáctanos</h2>
            <p className="text-slate-700 mb-4">Envíanos tu mensaje y un consultor te contactará.</p>
            <ContactForm lang="es" />
          </div>
          <div className="rounded-2xl border p-6">
            <p className="mb-2">📧 informes@tasisoluciones.com</p>
            <p className="mb-2">📞 55 4336 0577</p>
            <p>🌐 www.tasisoluciones.com</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

const servicesEs = [
  { href: '/servicios/reclutamiento', title: '👥 Reclutamiento & Headhunting', desc: 'Perfiles operativos, administrativos y ejecutivos; headhunting y evaluaciones.' },
  { href: '/servicios/nomina', title: '💻 Administración de Nómina', desc: 'Externalización de nómina precisa, segura y en cumplimiento.' },
  { href: '/servicios/evaluaciones', title: '📊 Evaluaciones Psicométricas', desc: 'Pruebas, referencias y estudios.' },
  { href: '/servicios/acq-talent', title: '🧩 ACQ Talent (software de RH)', desc: 'ATS con filtros inteligentes, comunicación y base de candidatos.' },
  { href: '/servicios/it-remote', title: '🌐 Remote IT Staffing', desc: 'Equipos de TI especializados: devs, QA, analistas.' },
  { href: '/servicios/cultura-clima', title: '🎯 Cultura & Clima Organizacional', desc: 'Encuestas, dashboards KPIs, talleres y planes de acción.' },
  { href: '/servicios/expediente-control', title: '📂 Expediente Digital & Control Horario', desc: 'Expediente electrónico, time tracking y cumplimiento.' }
]
