
'use client'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'

export default function Page(){return (
  <div>
    <Header lang="en" />
    <main className="container py-14">
      <h1 className="text-3xl font-semibold mb-4">Culture & Work Climate</h1>
      <ul className="grid gap-3">
        <li className='card'>Digital surveys and focus groups.</li><li className='card'>Engagement & retention KPIs dashboards.</li><li className='card'>Workshops and action plans.</li>
      </ul>
    </main>
    <Footer />
  </div>
)}
