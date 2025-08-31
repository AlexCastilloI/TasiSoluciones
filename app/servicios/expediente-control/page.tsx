
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="es" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Expediente Digital & Control Horario</h1>
      <ul className="grid gap-3">
        <li className='card'>Expediente electrónico del empleado.</li><li className='card'>Control horario digital.</li><li className='card'>Cumplimiento y auditoría.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
