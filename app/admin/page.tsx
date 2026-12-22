'use client'

import { useState, useMemo } from 'react'
import { X } from 'lucide-react'
import { useStore } from '@/lib/store'
import { mockAccounts } from '@/lib/mockData'
import { formatPrice } from '@/lib/utils'

const mockOrders = [
  {
    id: 'ORD-001',
    buyer: 'john.doe@email.com',
    type: 'account' as const,
    price: 299.99,
    deckAvg: 14,
    status: 'waiting_review' as const,
    createdAt: new Date('2024-01-15'),
    item: mockAccounts[0]
  },
  {
    id: 'ORD-002',
    buyer: 'jane.smith@email.com',
    type: 'boost' as const,
    price: 45.99,
    deckAvg: 13.5,
    status: 'in_progress' as const,
    createdAt: new Date('2024-01-16'),
    item: {
      type: 'trophies',
      currentTrophies: 4000,
      targetTrophies: 5000,
      express: false
    }
  },
  {
    id: 'ORD-003',
    buyer: 'player123@email.com',
    type: 'boost' as const,
    price: 89.99,
    deckAvg: 14,
    status: 'completed' as const,
    createdAt: new Date('2024-01-14'),
    item: {
      type: 'ranked',
      currentLeague: 'Guardian',
      targetLeague: 'Champion',
      express: true
    }
  },
  {
    id: 'ORD-004',
    buyer: 'clash.king@email.com',
    type: 'account' as const,
    price: 199.99,
    deckAvg: 13,
    status: 'pending_payment' as const,
    createdAt: new Date('2024-01-17'),
    item: mockAccounts[1]
  }
]

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Array<Omit<(typeof mockOrders)[number], 'status'> & { status: string }>>(mockOrders)
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [filter, setFilter] = useState('all')
  
  const filteredOrders = useMemo(() => {
    if (filter === 'all') return orders
    return orders.filter(order => order.status === filter)
  }, [orders, filter])
  
  const statusColor: Record<string, string> = {
    completed: 'text-positive',
    refunded: 'text-negative',
    waiting_review: 'text-accent',
  }

  const getStatusColor = (status: string) => statusColor[status] ?? 'text-soft'

  const statusName = (status: string) => {
    const name = status.replace('_', ' ')
    return name.charAt(0).toUpperCase() + name.slice(1)
  }

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ))
  }
  
  const getTotalRevenue = () => {
    return orders.reduce((sum, order) => sum + order.price, 0)
  }
  
  const getOrderStats = () => {
    const stats = {
      total: orders.length,
      pending: orders.filter(o => o.status === 'waiting_review').length,
      inProgress: orders.filter(o => o.status === 'in_progress').length,
      completed: orders.filter(o => o.status === 'completed').length
    }
    return stats
  }
  
  const stats = getOrderStats()
  
  return (
    <main className="wrap py-12">
      <h1 className="title">Orders</h1>

      <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ['Total revenue', formatPrice(getTotalRevenue())],
          ['Orders', stats.total],
          ['In progress', stats.inProgress],
          ['Completed', stats.completed],
        ].map(([label, value]) => (
          <div key={label} className="card p-5">
            <dt className="label">{label}</dt>
            <dd className="mt-1 text-3xl font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap gap-1">
        {[['all', 'All'], ['waiting_review', 'Waiting review'], ['in_progress', 'In progress'], ['completed', 'Completed']].map(([value, label]) => (
          <button key={value} className="seg" aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {label}
          </button>
        ))}
      </div>

      <div className="card mt-4 overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="text-xs text-muted">
            <tr>
              {['Order', 'Buyer', 'Type', 'Price', 'Status', 'Date', 'Actions'].map((heading) => (
                <th key={heading} className="px-4 py-3 font-normal">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id} className="border-t border-line hover:bg-raised">
                <td className="px-4 py-3 tabular-nums">{order.id}</td>
                <td className="px-4 py-3 text-soft">{order.buyer}</td>
                <td className="px-4 py-3 capitalize text-soft">{order.type}</td>
                <td className="px-4 py-3 tabular-nums">{formatPrice(order.price)}</td>
                <td className={`px-4 py-3 ${getStatusColor(order.status)}`}>{statusName(order.status)}</td>
                <td className="px-4 py-3 tabular-nums text-muted">{order.createdAt.toLocaleDateString('en-GB')}</td>
                <td className="flex gap-2 px-4 py-2">
                  <button className="btn-secondary h-8 px-3" onClick={() => setSelectedOrder(order)}>View</button>
                  {order.status === 'waiting_review' && (
                    <>
                      <button className="btn-primary h-8 px-3" onClick={() => handleStatusChange(order.id, 'in_progress')}>Accept</button>
                      <button className="btn-secondary h-8 px-3 text-negative" onClick={() => handleStatusChange(order.id, 'refunded')}>Reject</button>
                    </>
                  )}
                  {order.status === 'in_progress' && (
                    <button className="btn-primary h-8 px-3" onClick={() => handleStatusChange(order.id, 'completed')}>Complete</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="overlay" onClick={() => setSelectedOrder(null)}>
          <div className="card w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-medium">{selectedOrder.id}</h2>
              <button aria-label="Close" className="text-muted hover:text-ink" onClick={() => setSelectedOrder(null)}>
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
            <dl className="space-y-2 text-sm">
              {[
                ['Buyer', selectedOrder.buyer],
                ['Type', selectedOrder.type],
                ['Price', formatPrice(selectedOrder.price)],
                ['Status', statusName(selectedOrder.status)],
                ['Date', selectedOrder.createdAt.toLocaleDateString('en-GB')],
                ['Average deck level', selectedOrder.deckAvg],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-muted">{label}</dt>
                  <dd className="tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            {selectedOrder.status === 'waiting_review' && (
              <button
                className="btn-primary mt-6 w-full"
                onClick={() => {
                  handleStatusChange(selectedOrder.id, 'in_progress')
                  setSelectedOrder(null)
                }}
              >
                Accept order
              </button>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
