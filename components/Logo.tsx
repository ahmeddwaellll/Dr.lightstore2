import { Crown } from 'lucide-react'

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 text-base font-semibold">
      <Crown size={18} strokeWidth={1.5} className="text-accent" />
      CR Store
    </span>
  )
}
