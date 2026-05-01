import React, { useState } from 'react'
import { post } from '../api'

export default function Login({ onAuth }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    const res = await post('/auth/login', { email, password })
    if (res.token) onAuth(res.token)
    else setErr(res.message || 'Login failed')
  }

  return (
    <div>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div><input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <button>Login</button>
      </form>
      {err && <div style={{ color: 'red' }}>{err}</div>}
    </div>
  )
}
