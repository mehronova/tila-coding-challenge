import { useQuery } from '@apollo/client/react'
import { GET_SEAPORTS } from './graphql/queries'
import type { Seaport } from './types/seaport'
import './App.css'

function App() {
  const { loading, error, data } = useQuery<{ seaports: Seaport[] }>(GET_SEAPORTS)

  return (
    <div className="container">
      <header>
        <h1>Seaport Dashboard</h1>
        <p className="subtitle">Review seaport data for correctness</p>
      </header>

      {loading && <p className="status">Loading seaports...</p>}
      {error && <p className="status error">Error: {error.message}</p>}

      {data?.seaports && (
        <>
          <p className="count">{data.seaports.length} seaport{data.seaports.length !== 1 ? 's' : ''} found</p>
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
                {data.seaports.map((seaport) => (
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
