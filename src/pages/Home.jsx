import { useState, useEffect } from 'react'
import { supabase } from '../client'
import PostList from '../components/PostList'
import './Home.css'

function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('created_at') // 'created_at' or 'upvotes'

  useEffect(() => {
    fetchPosts()
  }, [sortBy])

  async function fetchPosts() {
    setLoading(true)
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order(sortBy, { ascending: false })
    
    if (error) {
      console.error('Error fetching posts:', error)
    } else {
      setPosts(data)
    }
    setLoading(false)
  }

  // Filter posts by search term
  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="home-container">
      {/* Header */}
      <div className="home-header">
        <h1 className="home-title">
          Welcome to Smash Hub! 🎮
        </h1>
        <p className="home-subtitle">
          Share combos, ask questions, and discuss all things Smash Bros!
        </p>
      </div>

      {/* Search & Sort Controls */}
      <div className="search-sort-container">
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search posts by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        {/* Sort Dropdown */}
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
      {loading ? (
        <div className="loading-container">
          <div className="loading-icon">⏳</div>
          <p className="loading-text">Loading posts...</p>
        </div>
      ) : filteredPosts.length === 0 ? (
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