
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="en" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Remote IT Staffing</h1>
      <ul className="grid gap-3">
        <li className='card'>Outsourced IT teams.</li><li className='card'>Developers, QA, analysts and support.</li><li className='card'>Infrastructure and oversight.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
