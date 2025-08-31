
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="en" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Psychometric Assessments</h1>
      <ul className="grid gap-3">
        <li className='card'>Psychometric tests.</li><li className='card'>Reference checks.</li><li className='card'>Background checks.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
