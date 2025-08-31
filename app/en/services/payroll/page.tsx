
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="en" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Payroll Administration</h1>
      <ul className="grid gap-3">
        <li className='card'>Accurate, secure payroll outsourcing.</li><li className='card'>Legal compliance and reporting.</li><li className='card'>Operational efficiency and control.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
