import React, { useState } from 'react'
import axios from 'axios'

export default function CreatePost({ token }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/posts', { title, body }, { headers: { Authorization: 'Bearer ' + token } })
      setTitle(''); setBody('')
      window.location.reload()
    } catch (err) {
      setError('Failed to create post')
    }
  }

  return (
    <form onSubmit={submit} className="createPost">
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea placeholder="Body" value={body} onChange={e=>setBody(e.target.value)} />
      {error && <div className="error">{error}</div>}
      <button type="submit">Create Post</button>
    </form>
  )
}
