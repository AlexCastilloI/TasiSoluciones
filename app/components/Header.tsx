
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Header({ lang='es' }: { lang?: 'es' | 'en' }) {
  const pathname = usePathname()
  const switchLocale = () => {
    if (lang==='es') return '/en' + (pathname==='/'?'':pathname)
    if (pathname?.startsWith('/en')) return pathname.replace('/en','') || '/'
    return '/'
  }
  return (
    <header className="border-b bg-white/70 backdrop-blur sticky top-0 z-40">
      <div className="container flex items-center justify-between py-4">
        <Link href={lang==='es'?'/':'/en'} className="flex items-center gap-3">
          <img src="/logo-tasi.jpg" alt="TASI" className="h-8 w-auto rounded" />
          <span className="font-semibold text-[var(--brand-wine)]">TASI</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <a href={lang==='es'?'/#servicios':'/en#services'}>Servicios</a>
          <a href={lang==='es'?'/#contacto':'/en#contact'} className="btn btn-primary">{lang==='es'?'Contacto':'Contact'}</a>
          <Link href={switchLocale()} className="btn btn-ghost">{lang==='es'?'EN':'ES'}</Link>
        </nav>
      </div>
    </header>
  )
}
