import React, { useState } from 'react'
import axios from 'axios'

export default function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      if (isRegister) {
        await axios.post('/api/auth/register', { username, password, name })
        setIsRegister(false)
      } else {
        const res = await axios.post('/api/auth/login', { username, password })
        onLogin(res.data.user, res.data.token)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Auth failed')
    }
  }

  return (
    <form onSubmit={submit} className="authForm">
      {isRegister && <input placeholder='Name' value={name} onChange={e=>setName(e.target.value)} />}
      <input placeholder='Username' value={username} onChange={e=>setUsername(e.target.value)} />
      <input type="password" placeholder='Password' value={password} onChange={e=>setPassword(e.target.value)} />
      {error && <div className="error">{error}</div>}
      <div className="actions">
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
        <button type="button" onClick={()=>setIsRegister(s=>!s)}>{isRegister ? 'Switch to Login' : 'Switch to Register'}</button>
      </div>
    </form>
  )
}
