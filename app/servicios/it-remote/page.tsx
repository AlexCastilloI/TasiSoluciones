
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="es" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Remote IT Staffing</h1>
      <ul className="grid gap-3">
        <li className='card'>Outsourcing de equipos de TI.</li><li className='card'>Desarrolladores, QA, analistas y soporte.</li><li className='card'>Infraestructura y seguimiento.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
