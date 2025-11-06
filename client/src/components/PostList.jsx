import React, { useEffect, useState } from 'react'
import axios from 'axios'
import PostView from './PostView'

export default function PostList({ token }) {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    axios.get('/api/posts').then(r=>setPosts(r.data)).catch(()=>{})
  }, [])

  return (
    <div className="posts">
      {posts.map(p => <PostView key={p._id} post={p} token={token} />)}
    </div>
  )
}
