import { allCards } from '@/lib/mockData'

export const rarityDot: Record<string, string> = {
  common: 'bg-[#9aa3b5]',
  rare: 'bg-[#e8944a]',
  epic: 'bg-[#b77bd8]',
  legendary: 'bg-[#5fd0c5]',
  champion: 'bg-accent',
}

export function findCard(id: string) {
  return allCards.find((card) => card.id === id)
}

export function cardName(id: string) {
  return findCard(id)?.name ?? id.replace(/-/g, ' ')
}

export function Deck({ cards }: { cards: { cardId: string; level: number; evolution?: boolean }[] }) {
  return (
    <ul className="grid grid-cols-4 gap-2">
      {cards.map((card) => (
        <li key={card.cardId} className="flex h-20 flex-col justify-between rounded-lg bg-raised p-2">
          <span className={`h-1.5 w-1.5 rounded-full ${rarityDot[findCard(card.cardId)?.rarity ?? 'common']}`} />
          <span className="text-xs capitalize leading-4">{cardName(card.cardId)}</span>
          <span className="text-xs tabular-nums text-muted">
            {card.level}
            {card.evolution && ' · Evo'}
          </span>
        </li>
      ))}
    </ul>
  )
}
