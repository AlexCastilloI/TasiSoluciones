
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="es" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Reclutamiento & Headhunting</h1>
      <ul className="grid gap-3">
        <li className='card'>Perfiles operativos, administrativos y ejecutivos.</li><li className='card'>Headhunting especializado.</li><li className='card'>Evaluaciones psicométricas y referencias.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
