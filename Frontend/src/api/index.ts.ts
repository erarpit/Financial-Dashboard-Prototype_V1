import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export const getDashboardData = async (tickers: string[]) => {
  const response = await axios.get(`${API_BASE}/dashboard`, {
    params: { tickers: tickers.join(',') }
  })
  return response.data
}

export const getStockData = async (ticker: string) => {
  const response = await axios.get(`${API_BASE}/stocks/${ticker}`)
  return response.data
}

export const getNews = async (limit: number = 10) => {
  const response = await axios.get(`${API_BASE}/news`, {
    params: { limit }
  })
  return response.data
}

export const getSignals = async (ticker: string) => {
  const response = await axios.get(`${API_BASE}/signals/${ticker}`)
  return response.data
}

export const healthCheck = async () => {
  const response = await axios.get(`${API_BASE}/health`)
  return response.data
}