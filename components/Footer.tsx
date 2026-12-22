import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-12 md:flex-row md:items-center md:justify-between">
        <Logo />
        <p className="label">© 2024 Clash Royale Store</p>
      </div>
    </footer>
  )
}
