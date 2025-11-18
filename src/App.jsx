import { useState, useEffect } from 'react'
import { supabase } from './client'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetchPosts()
  }, [])

  async function fetchPosts() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')

    if (error) console.log('error', error)
    else setPosts(data)
  }


  return (
    <div>
      <h1>Smash Bros Hub</h1>
      <p>Posts: {posts.length}</p>
    </div>
  )
}

export default App
