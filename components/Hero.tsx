import { mockAccounts } from '@/lib/mockData'
import { formatPrice } from '@/lib/utils'
import { Deck } from './Deck'
import { TrophyRoad } from './TrophyRoad'

export function Hero() {
  const account = mockAccounts[0]

  return (
    <section id="hero" className="wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
          Clash Royale accounts and trophy boosting
        </h1>
        <p className="mt-6 max-w-md text-lg text-soft">
          Pick an account by its deck and trophies, or price a boost from where you are now
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#marketplace" className="btn-primary">Browse accounts</a>
          <a href="#calculator" className="btn-secondary">Price a boost</a>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-baseline justify-between">
          <span className="font-medium">{account.name}</span>
          <span className="tabular-nums text-accent">{formatPrice(account.price)}</span>
        </div>
        <div className="mb-3 mt-6 flex items-baseline gap-2">
          <span className="text-3xl font-medium tabular-nums">{account.trophies.toLocaleString('en-US')}</span>
          <span className="label">trophies</span>
        </div>
        <TrophyRoad to={account.trophies} />
        <div className="mt-6">
          <Deck cards={account.cards} />
        </div>
      </div>
    </section>
  )
}
