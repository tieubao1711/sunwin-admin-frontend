import { useEffect, useState } from 'react'
import { getAccounts } from '../lib/api'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import StatusBadge from '../components/StatusBadge'

const initialFilters = {
  search: '',
  fileName: '',
  checked: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
}

export default function AccountsPage() {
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
      const res = await getAccounts({
        page: customPage,
        limit: 20,
        ...customFilters,
      })
      setData(res)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Load accounts failed')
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
      <PageHeader title="Accounts" description="Manage imported account data" />

      <form onSubmit={handleSubmit} className="card mb-6 grid gap-4 p-4 md:grid-cols-6">
        <input
          className="input md:col-span-2"
          placeholder="Search username or password"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <input
          className="input"
          placeholder="File name"
          value={filters.fileName}
          onChange={(e) => setFilters({ ...filters, fileName: e.target.value })}
        />

        <select
          className="select"
          value={filters.checked}
          onChange={(e) => setFilters({ ...filters, checked: e.target.value })}
        >
          <option value="">All</option>
          <option value="true">Checked</option>
          <option value="false">Unchecked</option>
        </select>

        <select
          className="select"
          value={filters.sortBy}
          onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
        >
          <option value="createdAt">Created At</option>
          <option value="updatedAt">Updated At</option>
          <option value="fileName">File Name</option>
          <option value="username">Username</option>
        </select>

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
                <th className="th">File Name</th>
                <th className="th">Username</th>
                <th className="th">Password</th>
                <th className="th">Checked</th>
                <th className="th">Status</th>
                <th className="th">Balance</th>
                <th className="th">Created</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="td text-slate-500" colSpan="7">Loading...</td></tr>
              ) : data.items.length ? data.items.map((item) => (
                <tr key={item._id} className="border-t border-slate-800">
                  <td className="td">{item.fileName || '-'}</td>
                  <td className="td">{item.username}</td>
                  <td className="td">{item.password}</td>
                  <td className="td">{item.isChecked ? 'Yes' : 'No'}</td>
                  <td className="td"><StatusBadge status={item.checkedStatus} /></td>
                  <td className="td">{Number(item.checkedBalance || 0).toLocaleString()}</td>
                  <td className="td">{item.createdAt ? new Date(item.createdAt).toLocaleString() : '-'}</td>
                </tr>
              )) : (
                <tr><td className="td text-slate-500" colSpan="7">No accounts found</td></tr>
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
