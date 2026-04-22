import { useEffect, useState } from 'react'
import { getDashboardSummary } from '../lib/api'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'

export default function DashboardPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      setLoading(true)
      setError('')
      const res = await getDashboardSummary()
      setData(res)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Load summary failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of accounts and checked results"
        right={<button className="btn" onClick={loadData}>Refresh</button>}
      />

      {error ? <div className="mb-4 rounded-xl border border-rose-800 bg-rose-950/40 p-4 text-rose-300">{error}</div> : null}

      {loading ? (
        <div className="text-slate-400">Loading...</div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <StatCard label="Total Accounts" value={data?.stats?.totalAccounts ?? 0} />
            <StatCard label="Total Checked" value={data?.stats?.totalChecked ?? 0} />
            <StatCard label="Unchecked" value={data?.stats?.unchecked ?? 0} />
            <StatCard label="Success" value={data?.stats?.successCount ?? 0} />
            <StatCard label="Failed" value={data?.stats?.failedCount ?? 0} />
            <StatCard label="Total Balance" value={Number(data?.stats?.totalBalance ?? 0).toLocaleString()} />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <div className="card overflow-hidden">
              <div className="border-b border-slate-800 px-5 py-4">
                <h2 className="font-semibold text-white">Top Balance</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th className="th">Username</th>
                      <th className="th">Phone</th>
                      <th className="th">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.topBalance || []).map((item, idx) => (
                      <tr key={idx} className="border-t border-slate-800">
                        <td className="td">{item.username || '-'}</td>
                        <td className="td">{item.phone || '-'}</td>
                        <td className="td">{Number(item.balance || 0).toLocaleString()}</td>
                      </tr>
                    ))}
                    {!data?.topBalance?.length ? (
                      <tr>
                        <td className="td text-slate-500" colSpan="3">No data</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="border-b border-slate-800 px-5 py-4">
                <h2 className="font-semibold text-white">Recent Failed</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th className="th">Username</th>
                      <th className="th">Message</th>
                      <th className="th">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.recentFailed || []).map((item, idx) => (
                      <tr key={idx} className="border-t border-slate-800">
                        <td className="td">{item.username || '-'}</td>
                        <td className="td">{item.message || '-'}</td>
                        <td className="td">{item.updatedAt ? new Date(item.updatedAt).toLocaleString() : '-'}</td>
                      </tr>
                    ))}
                    {!data?.recentFailed?.length ? (
                      <tr>
                        <td className="td text-slate-500" colSpan="3">No failed records</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
