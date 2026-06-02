import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

export const predictCashback = async (payload) => {
  const { data } = await api.post('/predict', payload)
  return data
}

export const fetchHistory = async () => {
  const { data } = await api.get('/history')
  return data
}

export const fetchStats = async () => {
  const { data } = await api.get('/stats')
  return data
}
