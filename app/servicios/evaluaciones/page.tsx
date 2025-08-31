
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="es" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Evaluaciones Psicométricas</h1>
      <ul className="grid gap-3">
        <li className='card'>Pruebas psicométricas.</li><li className='card'>Verificación de referencias.</li><li className='card'>Estudios socioeconómicos.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
