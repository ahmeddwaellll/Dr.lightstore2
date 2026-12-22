import { PRICING } from '@/lib/constants'

export function TrophyRoad({ from = 0, to }: { from?: number; to: number }) {
  const percent = (value: number) => (value / PRICING.maxTrophies) * 100

  return (
    <div className="relative h-1 rounded-full bg-raised" aria-hidden>
      <div
        className="absolute inset-y-0 rounded-full bg-accent"
        style={{ left: `${percent(from)}%`, width: `${percent(Math.max(to - from, 0))}%` }}
      />
      <div
        className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-accent"
        style={{ left: `${percent(to)}%` }}
      />
    </div>
  )
}
