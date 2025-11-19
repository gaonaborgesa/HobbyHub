import { useState, useEffect } from 'react'
import { supabase } from '../client'
import PostList from '../components/PostList'
import './Home.css'

function Home() {
  const [posts, setPosts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('created_at') // by timestamp or upvotes

  useEffect(() => {
    fetchPosts()
  }, [sortBy])

  async function fetchPosts() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order(sortBy, { ascending: false })

    if (error) {
      console.error('Error fetching posts:', error)
    } else {
      setPosts(data)
    }
  }

  // Filter posts by search term
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="home-container">

      <div className="home-header">
        <h1 className="home-title">
          Welcome to Smash Bros Hub! 🎮
        </h1>
        <p className="home-subtitle">
          Share combos, ask questions, and discuss all things Smash Bros!
        </p>
      </div>

      {/* Search & Sort */}
      <div className="search-sort-container">
        <input
          type="text"
          placeholder="Search posts by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="sort-select"
        >
          <option value="created_at">Sort by: Newest</option>
          <option value="upvotes">Sort by: Most Upvotes</option>
        </select>
      </div>

      {/* Posts List */}
      {filteredPosts.length === 0 ? (
        <div className="no-posts-container">
          <p className="no-posts-title">No posts found</p>
          <p className="no-posts-text">Be the first to create one!</p>
        </div>
      ) : (
        <PostList posts={filteredPosts} />
      )}
    </div>
  )
}

export default Home