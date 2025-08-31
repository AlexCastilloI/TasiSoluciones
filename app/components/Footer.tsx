
export function Footer() {
  return (
    <footer className="mt-16 border-t bg-slate-50">
      <div className="container py-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 items-start">
        <div>
          <div className="font-semibold text-[var(--brand-wine)] mb-2">TASI Soluciones y Servicio e IT</div>
          <p className="text-sm text-slate-600">Innovación en Capital Humano</p>
        </div>
        <div className="text-sm">
          <p>📧 informes@tasisoluciones.com</p>
          <p>📞 55 4336 0577</p>
          <p>🌐 www.tasisoluciones.com</p>
        </div>
        <div className="text-sm">
          <p>🔗 LinkedIn: TASI Soluciones SC</p>
          <p>🔗 Facebook: TASI Soluciones</p>
        </div>
      </div>
      <div className="text-xs text-center text-slate-500 pb-6">© {new Date().getFullYear()} TASI Soluciones</div>
    </footer>
  )
}
