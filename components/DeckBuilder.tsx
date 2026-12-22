'use client'

import { useState, useMemo } from 'react'
import { Plus, X } from 'lucide-react'
import { useStore } from '@/lib/store'
import { allCards } from '@/lib/mockData'
import { Card } from '@/lib/constants'
import { cardName, rarityDot } from './Deck'

export function DeckBuilder() {
  const [filter, setFilter] = useState<'all' | 'non-evo' | 'evo'>('all')
  const [selectedCard, setSelectedCard] = useState<Card | null>(null)
  const [cardLevel, setCardLevel] = useState(14)
  const [hasEvolution, setHasEvolution] = useState(false)
  
  const { selectedCards, addCardToDeck, removeCardFromDeck, clearDeck } = useStore()
  
  const filteredCards = useMemo(() => {
    return allCards.filter(card => {
      if (filter === 'non-evo' && card.hasEvolution) return false
      if (filter === 'evo' && !card.hasEvolution) return false
      return true
    })
  }, [filter])
  
  const handleAddCard = (card: Card) => {
    if (selectedCards.length >= 8) return
    const exists = selectedCards.find(c => c.cardId === card.id)
    if (exists) return
    
    setSelectedCard(card)
    setCardLevel(14)
    setHasEvolution(card.hasEvolution)
  }
  
  const confirmAddCard = () => {
    if (selectedCard) {
      addCardToDeck(selectedCard.id, cardLevel, hasEvolution)
      setSelectedCard(null)
    }
  }
  
  return (
    <section id="deck-builder" className="section">
      <h2 className="title">Deck builder</h2>
      <p className="lead">Pick 8 cards, then set each one's level and evolution</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="card self-start p-6">
          <div className="mb-4 flex items-baseline justify-between">
            <h3 className="font-medium">Your deck</h3>
            <span className="label tabular-nums">{selectedCards.length} of 8</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }, (_, index) => {
              const card = selectedCards[index]
              if (!card) {
                return (
                  <div key={index} className="flex h-20 items-center justify-center rounded-lg border border-dashed border-line text-muted">
                    <Plus size={16} strokeWidth={1.5} />
                  </div>
                )
              }
              return (
                <button
                  key={index}
                  onClick={() => removeCardFromDeck(card.cardId)}
                  title="Remove"
                  className="flex h-20 flex-col justify-between rounded-lg bg-raised p-2 text-left hover:bg-[#232836]"
                >
                  <X size={12} strokeWidth={1.5} className="self-end text-muted" />
                  <span className="text-xs leading-4">{cardName(card.cardId)}</span>
                  <span className="text-xs tabular-nums text-muted">
                    {card.level}
                    {card.evo && ' · Evo'}
                  </span>
                </button>
              )
            })}
          </div>

          {selectedCards.length > 0 && (
            <p className="label mt-4 tabular-nums">
              Average level {(selectedCards.reduce((sum, card) => sum + card.level, 0) / selectedCards.length).toFixed(1)},
              evolutions {selectedCards.filter((card) => card.evo).length}
            </p>
          )}

          <div className="mt-6 flex gap-2">
            <button className="btn-primary flex-1" disabled={selectedCards.length === 0}>Submit deck</button>
            <button className="btn-secondary" onClick={clearDeck}>Clear</button>
          </div>
        </div>

        <div className="card p-6 lg:col-span-2">
          <div className="mb-4 flex gap-1">
            {([['all', 'All cards'], ['evo', 'Evolutions'], ['non-evo', 'No evolution']] as const).map(([value, label]) => (
              <button key={value} className="seg" aria-pressed={filter === value} onClick={() => setFilter(value)}>
                {label}
              </button>
            ))}
          </div>

          <div className="grid max-h-96 grid-cols-2 gap-2 overflow-y-auto pr-1 md:grid-cols-4">
            {filteredCards.map((card) => {
              const inDeck = selectedCards.some((c) => c.cardId === card.id)
              return (
                <button
                  key={card.id}
                  disabled={inDeck || selectedCards.length >= 8}
                  onClick={() => handleAddCard(card)}
                  className="rounded-lg bg-raised p-3 text-left transition-colors hover:bg-[#232836] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${rarityDot[card.rarity]}`} />
                    <span className="truncate text-sm">{card.name}</span>
                  </span>
                  <span className="label mt-1 block">
                    {inDeck ? 'In deck' : `${card.elixir} elixir${card.hasEvolution ? ' · Evo' : ''}`}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {selectedCard && (
        <div className="overlay" onClick={() => setSelectedCard(null)}>
          <div className="card w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-medium">{selectedCard.name}</h3>
            <div className="mt-4 text-sm text-soft">Card level</div>
            <div className="mt-2 flex gap-1">
              {[11, 12, 13, 14].map((level) => (
                <button key={level} className="seg tabular-nums" aria-pressed={cardLevel === level} onClick={() => setCardLevel(level)}>
                  {level}
                </button>
              ))}
            </div>
            {selectedCard.hasEvolution && (
              <label className="mt-4 flex items-center gap-3 text-sm">
                <input type="checkbox" className="h-4 w-4 accent-accent" checked={hasEvolution} onChange={(e) => setHasEvolution(e.target.checked)} />
                Evolution unlocked
              </label>
            )}
            <div className="mt-6 flex gap-2">
              <button className="btn-secondary flex-1" onClick={() => setSelectedCard(null)}>Cancel</button>
              <button className="btn-primary flex-1" onClick={confirmAddCard}>Add to deck</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
