'use client'

import { ShoppingCart } from 'lucide-react'
import { useStore } from '@/lib/store'
import { Logo } from './Logo'

const links = [
  { name: 'Accounts', href: '#marketplace' },
  { name: 'Boost', href: '#calculator' },
  { name: 'Deck builder', href: '#deck-builder' },
]

export function Navigation() {
  const { cart, toggleCheckout } = useStore()

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <nav className="wrap flex h-16 items-center justify-between">
        <a href="#hero">
          <Logo />
        </a>
        <div className="hidden gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-soft transition-colors hover:text-ink">
              {link.name}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button className="text-sm text-soft transition-colors hover:text-ink">Sign in</button>
          <button onClick={toggleCheckout} className="btn-secondary h-9 px-3" aria-label="Open cart">
            <ShoppingCart size={16} strokeWidth={1.5} />
            <span className="tabular-nums">{cart.length}</span>
          </button>
        </div>
      </nav>
    </header>
  )
}
