
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="es" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Cultura & Clima Organizacional</h1>
      <ul className="grid gap-3">
        <li className='card'>Encuestas digitales y focus groups.</li><li className='card'>Dashboards de engagement y retención.</li><li className='card'>Talleres y planes de acción.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
