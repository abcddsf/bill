import axios from 'axios'
import { mockReimApi, mockDictApi } from './mock'

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000
})

api.interceptors.response.use(
  response => {
    const res = response.data
    if (res.code === 200) {
      return res.data
    }
    return Promise.reject(new Error(res.message || 'Error'))
  },
  error => Promise.reject(error)
)

async function withFallback(mockFn, apiFn) {
  if (USE_MOCK) return mockFn()
  try {
    return await apiFn()
  } catch {
    return mockFn()
  }
}

export const reimApi = {
  list: (query) => withFallback(() => mockReimApi.list(query), () => api.post('/reim/list', query)),
  detail: (id) => withFallback(() => mockReimApi.detail(id), () => api.get(`/reim/detail/${id}`)),
  save: (data) => withFallback(() => mockReimApi.save(data), () => api.post('/reim/save', data)),
  delete: (id) => withFallback(() => mockReimApi.delete(id), () => api.delete(`/reim/delete/${id}`)),
  submit: (id) => withFallback(() => mockReimApi.submit(id), () => api.post(`/reim/submit/${id}`)),
  invalidate: (id) => withFallback(() => mockReimApi.invalidate(id), () => api.post(`/reim/invalidate/${id}`))
}

export const dictApi = {
  companies: () => withFallback(mockDictApi.companies, () => api.get('/dict/companies')),
  departments: () => withFallback(mockDictApi.departments, () => api.get('/dict/departments')),
  employees: () => withFallback(mockDictApi.employees, () => api.get('/dict/employees')),
  businessTypes: () => withFallback(mockDictApi.businessTypes, () => api.get('/dict/businessTypes')),
  cities: () => withFallback(mockDictApi.cities, () => api.get('/dict/cities')),
  projects: () => withFallback(mockDictApi.projects, () => api.get('/dict/projects'))
}
