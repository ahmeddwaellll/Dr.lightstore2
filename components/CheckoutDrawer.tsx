'use client'

import { Trash2, X } from 'lucide-react'
import { useStore } from '@/lib/store'
import { formatPrice } from '@/lib/utils'

export function CheckoutDrawer() {
  const { isCheckoutOpen, toggleCheckout, cart, removeFromCart, clearCart } = useStore()
  
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)
  
  const getItemName = (item: any) => {
    if (item.type === 'account') {
      return item.item.name
    } else {
      const boost = item.item
      if (boost.type === 'trophies') {
        return `Trophy Boost (${boost.currentTrophies}-${boost.targetTrophies})`
      } else {
        return `League Boost (${boost.currentLeague}-${boost.targetLeague})`
      }
    }
  }
  
  const getItemDetails = (item: any) => {
    if (item.type === 'account') {
      const account = item.item
      return `${account.trophies.toLocaleString()} trophies, ${account.champions} champions`
    } else {
      const boost = item.item
      if (boost.express) {
        return 'Express 24h delivery'
      }
      return 'Standard delivery'
    }
  }
  
  if (!isCheckoutOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70" onClick={toggleCheckout}>
      <aside className="flex h-full w-full max-w-md flex-col border-l border-line bg-card" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-line p-6">
          <h2 className="text-lg font-medium">Cart</h2>
          <button aria-label="Close" className="text-muted hover:text-ink" onClick={toggleCheckout}>
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-6">
          {cart.length === 0 && <li className="py-16 text-center text-soft">Your cart is empty</li>}
          {cart.map((item, index) => (
            <li key={index} className="flex items-start gap-4 border-b border-line py-4">
              <div className="flex-1">
                <div className="text-sm font-medium">{getItemName(item)}</div>
                <div className="label">{getItemDetails(item)}</div>
              </div>
              <span className="text-sm tabular-nums">{formatPrice(item.price)}</span>
              <button aria-label="Remove" className="text-muted hover:text-negative" onClick={() => removeFromCart(index)}>
                <Trash2 size={16} strokeWidth={1.5} />
              </button>
            </li>
          ))}
        </ul>

        {cart.length > 0 && (
          <div className="border-t border-line p-6">
            <div className="mb-4 flex justify-between text-lg">
              <span>Total</span>
              <span className="tabular-nums text-accent">{formatPrice(totalPrice)}</span>
            </div>
            <button className="btn-primary w-full">Continue to payment</button>
            <button className="mt-3 w-full text-sm text-muted hover:text-ink" onClick={clearCart}>Clear cart</button>
          </div>
        )}
      </aside>
    </div>
  )
}
