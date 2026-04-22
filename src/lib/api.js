import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://103.82.135.143:3001',
  timeout: 15000,
})

export async function getDashboardSummary() {
  const { data } = await api.get('/dashboard/summary')
  return data
}

export async function getAccounts(params) {
  const { data } = await api.get('/accounts', { params })
  return data
}

export async function getChecked(params) {
  const { data } = await api.get('/account-checked', { params })
  return data
}

export default api
