import { useEffect, useState } from 'react'
import Login from './components/Login';

function App() {
  const [serverStatus, setServerStatus] = useState('Checking backend...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((res) => res.json())
      .then((data) => setServerStatus(data.message))
      .catch(() => setServerStatus('Backend offline or unreachable'))
  }, [])

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem', textAlign: 'center' }}>
      <h1>Smart City Mobility Platform</h1>
      <p>Phase 1 Setup Verification</p>
      <div style={{ marginTop: '1.5rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
        <strong>Backend Health Check:</strong> {serverStatus}
      </div>
    </div>
  )
}

export default App