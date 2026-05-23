import {
  companies,
  departments,
  employees,
  businessTypes,
  cities,
  projects,
  listRecords,
  getDefaultDetail
} from '../mock/data'

const store = new Map()

function filterList(query) {
  let rows = [...listRecords]
  const q = query || {}
  if (q.reimbursementNo) rows = rows.filter(r => r.id.includes(q.reimbursementNo))
  if (q.title) rows = rows.filter(r => r.reimbursementTitle?.includes(q.title))
  if (q.reason) rows = rows.filter(r => r.businessTripReason?.includes(q.reason))
  if (q.reimCompanyId) rows = rows.filter(r => r.reimCompanyId === q.reimCompanyId)
  if (q.reimDepartmentId) rows = rows.filter(r => r.reimDepartmentId === q.reimDepartmentId)
  if (q.reimburserId) rows = rows.filter(r => r.reimburserId === q.reimburserId)
  const current = q.current || 1
  const size = q.size || 10
  const start = (current - 1) * size
  return { records: rows.slice(start, start + size), total: rows.length }
}

export const mockReimApi = {
  list: (query) => Promise.resolve(filterList(query)),
  detail: (id) => {
    if (store.has(id)) return Promise.resolve(store.get(id))
    const d = getDefaultDetail(id)
    store.set(id, JSON.parse(JSON.stringify(d)))
    return Promise.resolve(JSON.parse(JSON.stringify(d)))
  },
  save: (data) => {
    const id = data.main?.id || `RCBX${Date.now()}`
    data.main.id = id
    store.set(id, JSON.parse(JSON.stringify(data)))
    return Promise.resolve(id)
  },
  delete: (id) => {
    store.delete(id)
    return Promise.resolve(true)
  },
  submit: (id) => Promise.resolve(id),
  invalidate: (id) => {
    const d = store.get(id)
    if (d) {
      d.main.status = '2'
      store.set(id, d)
    }
    return Promise.resolve(id)
  }
}

export const mockDictApi = {
  companies: () => Promise.resolve(companies),
  departments: () => Promise.resolve(departments),
  employees: () => Promise.resolve(employees),
  businessTypes: () => Promise.resolve(businessTypes),
  cities: () => Promise.resolve(cities),
  projects: () => Promise.resolve(projects)
}
