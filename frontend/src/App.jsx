import React, { useState, useEffect } from 'react'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  if (!token) return (
    <div style={{ padding: 20 }}>
      <h2>TeamTaskManager</h2>
      <Signup onAuth={setToken} />
      <hr />
      <Login onAuth={setToken} />
    </div>
  )

  return <Dashboard token={token} onLogout={() => setToken(null)} />
}
