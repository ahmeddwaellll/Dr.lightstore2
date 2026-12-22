import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="label mt-2">© 2024 Clash Royale Store</p>
        </div>
        <div className="flex flex-wrap gap-6">
          {['Terms of service', 'Privacy policy', 'Support', 'Discord'].map((name) => (
            <a key={name} href="#" className="text-sm text-soft transition-colors hover:text-ink">{name}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
