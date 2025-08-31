
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="es" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">ACQ Talent (software de RH)</h1>
      <ul className="grid gap-3">
        <li className='card'>ATS con filtros inteligentes y automatizaciones.</li><li className='card'>Parser con Machine Learning.</li><li className='card'>Base masiva de candidatos.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
