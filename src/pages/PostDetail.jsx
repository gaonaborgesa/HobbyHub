import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../client'
import charactersData from '../data/characters.json'
import './PostDetail.css'

function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [upvoting, setUpvoting] = useState(false)

  useEffect(() => {
    fetchPost()
  }, [id])

  async function fetchPost() {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('Error fetching post:', error)
    } else {
      setPost(data)
    }
    setLoading(false)
  }

  // Upvote function
  async function handleUpvote() {
    if (upvoting) return // Prevent multiple clicks
    
    setUpvoting(true)
    
    // Update the database
    const { data, error } = await supabase
      .from('posts')
      .update({ upvotes: post.upvotes + 1 })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error upvoting:', error)
      alert('Failed to upvote. Please try again.')
    } else {
      // Update the local state with new upvote count
      setPost(data)
    }
    
    setUpvoting(false)
  }

  // Find character data
  const character = post ? charactersData.find(
    char => char.name.toLowerCase() === post.character?.toLowerCase()
  ) : null

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-icon">⏳</div>
        <p>Loading post...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="not-found-container">
        <div className="not-found-card">
          <p className="not-found-text">Post not found</p>
          <Link to="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="post-detail-container">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>
      
      <div className="post-card">
        {/* Header Section */}
        <div className="post-header">
          <div className="post-header-content">
            {/* Character Icon */}
            {character && (
              <img 
                src={character.thumb} 
                alt={character.name}
                className="character-icon"
              />
            )}
            
            <div className="post-info">
              <h1 className="post-title">{post.title}</h1>
              
              <div className="post-meta">
                {post.character && (
                  <span className="character-meta">
                    💬 <span className="character-name">{post.character}</span>
                  </span>
                )}
                {post.post_type && (
                  <span className="post-type-badge">
                    {post.post_type}
                  </span>
                )}
                <span className="post-date">
                  🕐 {new Date(post.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Upvote Button */}
          <button
            onClick={handleUpvote}
            disabled={upvoting}
            className="upvote-button"
          >
            <span className="upvote-icon">⬆️</span>
            <span>Upvote</span>
            <span className="upvote-count">
              {post.upvotes}
            </span>
          </button>
        </div>

        {/* Content Section */}
        <div className="post-content-section">
          {post.content && (
            <div className="content-block">
              <h3 className="content-title">Post Content</h3>
              <p className="content-text">{post.content}</p>
            </div>
          )}

          {/* Image */}
          {post.image_url && (
            <div className="content-block">
              <h3 className="content-title">Image</h3>
              <img 
                src={post.image_url} 
                alt="Post image"
                className="post-image"
              />
            </div>
          )}
        </div>

        {/* Comments Section Placeholder */}
        <div className="comments-section">
          <h3 className="comments-title">Comments</h3>
          <div className="comments-placeholder">
            💬 Comments section coming soon!
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostDetail