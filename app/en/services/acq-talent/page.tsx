
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="en" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">ACQ Talent</h1>
      <ul className="grid gap-3">
        <li className='card'>ATS with smart filters and automation.</li><li className='card'>Machine Learning resume parser.</li><li className='card'>Large candidate database.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
