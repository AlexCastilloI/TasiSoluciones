
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="en" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Digital File & Time Control</h1>
      <ul className="grid gap-3">
        <li className='card'>Digital employee file.</li><li className='card'>Time tracking.</li><li className='card'>Compliance and auditing.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
