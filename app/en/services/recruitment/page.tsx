
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="en" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Recruitment & Headhunting</h1>
      <ul className="grid gap-3">
        <li className='card'>Operational, admin and executive roles.</li><li className='card'>Specialized headhunting.</li><li className='card'>Psychometric tests and references.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
