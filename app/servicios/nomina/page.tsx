
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="es" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Administración de Nómina</h1>
      <ul className="grid gap-3">
        <li className='card'>Externalización de nómina precisa y segura.</li><li className='card'>Cumplimiento legal y reportes.</li><li className='card'>Eficiencia operativa y control.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
