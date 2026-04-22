import { useEffect, useState } from 'react'
import { getChecked } from '../lib/api'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import StatusBadge from '../components/StatusBadge'

const initialFilters = {
  search: '',
  status: '',
  minBalance: '',
  maxBalance: '',
  sortOrder: 'desc',
}

export default function CheckedPage() {
  const [filters, setFilters] = useState(initialFilters)
  const [page, setPage] = useState(1)
  const [data, setData] = useState({ items: [], pagination: { page: 1, totalPages: 1, total: 0, limit: 20 } })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadData()
  }, [page])

  async function loadData(customPage = page, customFilters = filters) {
    try {
      setLoading(true)
      setError('')
      const res = await getChecked({
        page: customPage,
        limit: 20,
        ...customFilters,
      })
      setData(res)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Load checked results failed')
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    setPage(1)
    loadData(1, filters)
  }

  return (
    <div>
      <PageHeader title="Checked Results" description="Track checked account results and balances" />

      <form onSubmit={handleSubmit} className="card mb-6 grid gap-4 p-4 md:grid-cols-6">
        <input
          className="input md:col-span-2"
          placeholder="Search username or phone"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <select
          className="select"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All status</option>
          <option value="SUCCESS">SUCCESS</option>
          <option value="FAILED">FAILED</option>
        </select>

        <input
          className="input"
          placeholder="Min balance"
          value={filters.minBalance}
          onChange={(e) => setFilters({ ...filters, minBalance: e.target.value })}
        />

        <input
          className="input"
          placeholder="Max balance"
          value={filters.maxBalance}
          onChange={(e) => setFilters({ ...filters, maxBalance: e.target.value })}
        />

        <div className="flex gap-2">
          <select
            className="select flex-1"
            value={filters.sortOrder}
            onChange={(e) => setFilters({ ...filters, sortOrder: e.target.value })}
          >
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>

          <button className="btn" type="submit">Apply</button>
        </div>
      </form>

      {error ? <div className="mb-4 rounded-xl border border-rose-800 bg-rose-950/40 p-4 text-rose-300">{error}</div> : null}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="th">Username</th>
                <th className="th">Display Name</th>
                <th className="th">Phone</th>
                <th className="th">Balance</th>
                <th className="th">Safe</th>
                <th className="th">Status</th>
                <th className="th">Message</th>
                <th className="th">Updated</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="td text-slate-500" colSpan="8">Loading...</td></tr>
              ) : data.items.length ? data.items.map((item) => (
                <tr key={item._id} className="border-t border-slate-800">
                  <td className="td">{item.username || '-'}</td>
                  <td className="td">{item.displayName || '-'}</td>
                  <td className="td">{item.phone || '-'}</td>
                  <td className="td">{Number(item.balance || 0).toLocaleString()}</td>
                  <td className="td">{Number(item.safe || 0).toLocaleString()}</td>
                  <td className="td"><StatusBadge status={item.status} /></td>
                  <td className="td">{item.message || '-'}</td>
                  <td className="td">{item.updatedAt ? new Date(item.updatedAt).toLocaleString() : '-'}</td>
                </tr>
              )) : (
                <tr><td className="td text-slate-500" colSpan="8">No checked results found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-4 pb-4">
          <Pagination
            page={data.pagination?.page || 1}
            totalPages={data.pagination?.totalPages || 1}
            onChange={(nextPage) => {
              setPage(nextPage)
              loadData(nextPage)
            }}
          />
        </div>
      </div>
    </div>
  )
}
