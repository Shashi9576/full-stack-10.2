import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function PostView({ post, token }) {
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')

  useEffect(()=>{
    axios.get('/api/comments/' + post._id).then(r=>setComments(r.data)).catch(()=>{})
  }, [post._id])

  const addComment = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/comments/' + post._id, { text }, { headers: { Authorization: 'Bearer ' + token } })
      setText('')
      const r = await axios.get('/api/comments/' + post._id)
      setComments(r.data)
    } catch (err) {
      alert('Failed to add comment')
    }
  }

  return (
    <div className="post">
      <h3>{post.title}</h3>
      <div className="meta">by {post.author?.username}</div>
      <p>{post.body}</p>
      <div className="comments">
        <h4>Comments</h4>
        {comments.map(c => <div key={c._id} className="comment"><strong>{c.author?.username}</strong>: {c.text}</div>)}
        {token ? (
          <form onSubmit={addComment} className="commentForm">
            <input value={text} onChange={e=>setText(e.target.value)} placeholder="Write a comment..." />
            <button type="submit">Add</button>
          </form>
        ) : <div>Login to comment</div>}
      </div>
    </div>
  )
}
