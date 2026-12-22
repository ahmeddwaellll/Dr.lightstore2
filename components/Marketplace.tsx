'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { useStore } from '@/lib/store'
import { mockAccounts } from '@/lib/mockData'
import { formatPrice } from '@/lib/utils'
import { Account } from '@/lib/constants'
import { Deck } from './Deck'
import { TrophyRoad } from './TrophyRoad'

function stats(account: Account) {
  return [
    ['Arena', account.arena],
    ['League', account.league],
    ['Best', account.maxTrophies.toLocaleString('en-US')],
    ['Champions', account.champions],
    ['Emotes', account.emotes],
    ['Tower skins', account.towerSkins],
  ]
}

function Stats({ account }: { account: Account }) {
  return (
    <dl className="space-y-2 text-sm">
      {stats(account).map(([label, value]) => (
        <div key={label} className="flex justify-between gap-4">
          <dt className="text-muted">{label}</dt>
          <dd className="tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Marketplace() {
  const [arena, setArena] = useState('all')
  const [champions, setChampions] = useState(0)
  const [emotes, setEmotes] = useState(0)
  const [skins, setSkins] = useState(0)
  const [maxPrice, setMaxPrice] = useState(500)
  const [selected, setSelected] = useState<Account | null>(null)
  const { addToCart } = useStore()

  const accounts = mockAccounts.filter(
    (account) =>
      (arena === 'all' || account.arena === Number(arena)) &&
      account.champions >= champions &&
      account.emotes >= emotes &&
      account.towerSkins >= skins &&
      account.price <= maxPrice
  )

  const buy = (account: Account) => addToCart('account', account, account.price)

  return (
    <section id="marketplace" className="section">
      <h2 className="title">Accounts</h2>
      <p className="lead">Open an account to see its full deck before you buy</p>

      <div className="mt-8 grid grid-cols-2 items-end gap-3 md:grid-cols-5">
        <select aria-label="Arena" className="field" value={arena} onChange={(e) => setArena(e.target.value)}>
          <option value="all">All arenas</option>
          {Array.from({ length: 15 }, (_, i) => (
            <option key={i} value={i + 1}>Arena {i + 1}</option>
          ))}
        </select>
        <select aria-label="Champions" className="field" value={champions} onChange={(e) => setChampions(Number(e.target.value))}>
          <option value={0}>Any champions</option>
          <option value={1}>1+ champions</option>
          <option value={2}>2+ champions</option>
          <option value={4}>4 champions</option>
        </select>
        <select aria-label="Emotes" className="field" value={emotes} onChange={(e) => setEmotes(Number(e.target.value))}>
          <option value={0}>Any emotes</option>
          <option value={50}>50+ emotes</option>
          <option value={100}>100+ emotes</option>
        </select>
        <select aria-label="Tower skins" className="field" value={skins} onChange={(e) => setSkins(Number(e.target.value))}>
          <option value={0}>Any tower skins</option>
          <option value={10}>10+ skins</option>
          <option value={20}>20+ skins</option>
        </select>
        <label className="col-span-2 md:col-span-1">
          <span className="label tabular-nums">Up to {formatPrice(maxPrice)}</span>
          <input type="range" min="0" max="500" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
        </label>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {accounts.map((account) => (
          <article key={account.id} className="card flex flex-col p-6">
            <h3 className="font-medium">{account.name}</h3>
            <div className="mb-3 mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-medium tabular-nums">{account.trophies.toLocaleString('en-US')}</span>
              <span className="label">trophies</span>
            </div>
            <TrophyRoad to={account.trophies} />
            <div className="my-6">
              <Stats account={account} />
            </div>
            <div className="mt-auto flex items-center justify-between gap-2">
              <span className="text-lg tabular-nums text-accent">{formatPrice(account.price)}</span>
              <div className="flex gap-2">
                <button className="btn-secondary h-9 px-3" onClick={() => setSelected(account)}>Details</button>
                <button className="btn-primary h-9 px-3" onClick={() => buy(account)}>Add to cart</button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {accounts.length === 0 && <p className="py-16 text-center text-soft">No accounts match these filters</p>}

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="card max-h-[90vh] w-full max-w-lg overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-medium">{selected.name}</h3>
              <button aria-label="Close" className="text-muted hover:text-ink" onClick={() => setSelected(null)}>
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
            <Stats account={selected} />
            <div className="my-6">
              <Deck cards={selected.cards} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xl tabular-nums text-accent">{formatPrice(selected.price)}</span>
              <button
                className="btn-primary"
                onClick={() => {
                  buy(selected)
                  setSelected(null)
                }}
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
