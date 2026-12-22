'use client'

import { useState, useMemo } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { useStore } from '@/lib/store'
import { LEAGUES, PRICING } from '@/lib/constants'
import { TrophyRoad } from './TrophyRoad'
import { calculateBoostPrice, calculateLeaguePrice, getLeagueIndex, formatPrice } from '@/lib/utils'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

export function BoostCalculator() {
  const [activeTab, setActiveTab] = useState<'trophies' | 'ranked'>('trophies')
  const [currentTrophies, setCurrentTrophies] = useState(4000)
  const [targetTrophies, setTargetTrophies] = useState(6000)
  const [currentLeague, setCurrentLeague] = useState('Herald')
  const [targetLeague, setTargetLeague] = useState('Champion')
  const [express, setExpress] = useState(false)
  
  const { addToCart } = useStore()
  
  const boostPrice = useMemo(() => {
    if (activeTab === 'trophies') {
      return calculateBoostPrice(currentTrophies, targetTrophies)
    } else {
      const currentIndex = getLeagueIndex(currentLeague)
      const targetIndex = getLeagueIndex(targetLeague)
      return calculateLeaguePrice(currentIndex, targetIndex)
    }
  }, [activeTab, currentTrophies, targetTrophies, currentLeague, targetLeague])
  
  const finalPrice = useMemo(() => {
    const basePrice = boostPrice
    const expressFee = express ? basePrice * 0.3 : 0
    return basePrice + expressFee
  }, [boostPrice, express])
  
  const chartData = useMemo(() => {
    const labels = []
    const data = []
    
    if (activeTab === 'trophies') {
      for (let i = 0; i <= PRICING.maxTrophies; i += 500) {
        labels.push(i)
        data.push(calculateBoostPrice(currentTrophies, i))
      }
    } else {
      LEAGUES.forEach((league, index) => {
        labels.push(league)
        data.push(calculateLeaguePrice(getLeagueIndex(currentLeague), index))
      })
    }
    
    return {
      labels,
      datasets: [
        {
          label: 'Boost Price ($)',
          data,
          borderColor: '#f2b53c',
          tension: 0,
          stepped: activeTab === 'trophies',
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: '#f2b53c',
        },
      ],
    }
  }, [activeTab, currentTrophies, currentLeague])
  
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(238, 240, 245, 0.08)',
        },
        ticks: {
          color: '#7a8296',
        },
      },
      y: {
        grid: {
          color: 'rgba(238, 240, 245, 0.08)',
        },
        ticks: {
          color: '#7a8296',
          callback: (value: string | number) => `$${value}`,
        },
      },
    },
  }
  
  const handleAddToCart = () => {
    const boostConfig = {
      type: activeTab,
      currentTrophies,
      targetTrophies,
      currentLeague,
      targetLeague,
      express,
    }
    addToCart('boost', boostConfig, finalPrice)
  }
  
  return (
    <section id="calculator" className="section">
      <h2 className="title">Price a boost</h2>
      <p className="lead">Choose where you are and where you want to be</p>

      <div className="card mt-8 grid gap-8 p-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="inline-flex gap-1 rounded-xl border border-line p-1">
            <button className="seg" aria-pressed={activeTab === 'trophies'} onClick={() => setActiveTab('trophies')}>
              Trophies
            </button>
            <button className="seg" aria-pressed={activeTab === 'ranked'} onClick={() => setActiveTab('ranked')}>
              League
            </button>
          </div>

          {activeTab === 'trophies' ? (
            <>
              {[
                { label: 'Current trophies', value: currentTrophies, set: setCurrentTrophies },
                { label: 'Target trophies', value: targetTrophies, set: setTargetTrophies },
              ].map(({ label, value, set }) => (
                <label key={label} className="block">
                  <span className="flex justify-between text-sm">
                    <span className="text-soft">{label}</span>
                    <span className="tabular-nums">{value.toLocaleString('en-US')}</span>
                  </span>
                  <input type="range" min="0" max={PRICING.maxTrophies} step="100" value={value} onChange={(e) => set(Number(e.target.value))} />
                </label>
              ))}
              <TrophyRoad from={currentTrophies} to={targetTrophies} />
            </>
          ) : (
            [
              { label: 'Current league', value: currentLeague, set: setCurrentLeague },
              { label: 'Target league', value: targetLeague, set: setTargetLeague },
            ].map(({ label, value, set }) => (
              <label key={label} className="block">
                <span className="mb-2 block text-sm text-soft">{label}</span>
                <select className="field" value={value} onChange={(e) => set(e.target.value)}>
                  {LEAGUES.map((league) => (
                    <option key={league} value={league}>{league}</option>
                  ))}
                </select>
              </label>
            ))
          )}

          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" className="h-4 w-4 accent-accent" checked={express} onChange={(e) => setExpress(e.target.checked)} />
            Express, 24 hours (+30%)
          </label>

          <div className="flex items-end justify-between gap-4 border-t border-line pt-6">
            <div>
              <div className="label">Total</div>
              <div className="text-3xl font-medium tabular-nums text-accent">{formatPrice(finalPrice)}</div>
              {express && boostPrice > 0 && (
                <div className="label">Includes {formatPrice(boostPrice * 0.3)} express fee</div>
              )}
            </div>
            <button className="btn-primary" onClick={handleAddToCart} disabled={boostPrice === 0}>
              Add to cart
            </button>
          </div>
          {boostPrice === 0 && <p className="text-sm text-muted">Set a target above your current rank</p>}
        </div>

        <div>
          <h3 className="label mb-3">Price by target</h3>
          <div className="h-80">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </section>
  )
}
