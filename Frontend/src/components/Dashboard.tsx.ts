import React, { useState, useEffect } from 'react'
import StockChart from './StockChart'
import NewsFeed from './NewsFeed'
import Signals from './Signals'
import LoadingSpinner from './LoadingSpinner'
import { getDashboardData } from '../api'
import { DashboardData } from '../types'

interface DashboardProps {
  tickers: string[]
}

const Dashboard: React.FC<DashboardProps> = ({ tickers }) => {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const dashboardData = await getDashboardData(tickers)
        setData(dashboardData)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()

    // Refresh data every 60 seconds
    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [tickers])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="medium" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">{error || 'No data available'}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        {tickers.map(ticker => (
          <StockChart
            key={ticker}
            ticker={ticker}
            data={data.stocks.find(s => s.ticker === ticker)}
          />
        ))}
      </div>
      
      <div className="space-y-6">
        <Signals signals={data.signals} />
        <NewsFeed news={data.news} />
      </div>
    </div>
  )
}

export default Dashboard