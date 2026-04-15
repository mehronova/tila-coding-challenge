import { useQuery } from '@apollo/client/react'
import { GET_SEAPORTS } from './graphql/queries'
import type { Seaport } from './types/seaport'
import { useState } from 'react'
import './App.css'

function App() {
  const { loading, error, data, refetch } = useQuery<{ seaports: Seaport[] }>(GET_SEAPORTS)
  const [search, setSearch] = useState('')

  const filtered = data?.seaports.filter((s) => {
    const q = search.toLowerCase()
    return (
      s.portName.toLowerCase().includes(q) ||
      s.locode.toLowerCase().includes(q) ||
      (s.countryIso && s.countryIso.toLowerCase().includes(q))
    )
  })

  return (
    <div className="container">
      <header>
        <h1>Seaport Dashboard</h1>
        <p className="subtitle">Review seaport data for correctness</p>
      </header>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search by port name, locode, or country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <button onClick={() => refetch()} className="refresh-btn">
          Refresh
        </button>
      </div>

      {loading && <p className="status">Loading seaports...</p>}
      {error && <p className="status error">Error: {error.message}</p>}

      {filtered && (
        <>
          <p className="count">{filtered.length} seaport{filtered.length !== 1 ? 's' : ''} found</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Port Name</th>
                  <th>Locode</th>
                  <th>Latitude</th>
                  <th>Longitude</th>
                  <th>Timezone</th>
                  <th>Country</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((seaport) => (
                  <tr key={seaport.id}>
                    <td>{seaport.portName}</td>
                    <td><code>{seaport.locode}</code></td>
                    <td>{seaport.latitude.toFixed(4)}</td>
                    <td>{seaport.longitude.toFixed(4)}</td>
                    <td>{seaport.timezoneOlson ?? '—'}</td>
                    <td>{seaport.countryIso ?? '—'}</td>
                    <td>{new Date(seaport.updatedAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}

export default App
