import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../client'
import charactersData from '../data/characters.json'
import './PostDetail.css'

function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([]) // Array, not object
  const [newComment, setNewComment] = useState('') // For the comment form
  const [upvoting, setUpvoting] = useState(false)
  const [submittingComment, setSubmittingComment] = useState(false)

  useEffect(() => {
    fetchPost(), fetchComments()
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
  }

  async function fetchComments() {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('post_id', id)
      .order('created_at', { ascending: false }) // Newest first

    if (error) {
      console.error('Error fetching comments:', error)
    } else {
      setComments(data || []) // Set to empty array if no data
    }
  }

  // Add a new comment
  async function handleCommentSubmit(e) {
    e.preventDefault()

    if (!newComment.trim()) {
      alert('Please enter a comment!')
      return
    }

    setSubmittingComment(true)

    const { data, error } = await supabase
      .from('comments')
      .insert([
        {
          post_id: id,
          comment_text: newComment
        }
      ])
      .select()

    if (error) {
      console.error('Error adding comment:', error)
      alert('Failed to add comment. Please try again.')
    } else {
      // Add new comment to the list
      setComments([data[0], ...comments]) // Add to beginning
      setNewComment('') // Clear the input
    }

    setSubmittingComment(false)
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

        {/* Comments Section */}
        <div className="comments-section">
          <h3 className="comments-title">Comments ({comments.length})</h3>
          
          <form onSubmit={handleCommentSubmit} className="comment-form">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              rows="3"
              className="form-textarea"
            />
            <button
              type="submit"
              disabled={submittingComment}
              className="submit-button"
              style={{ marginTop: '12px' }}
            >
              {submittingComment ? 'Posting...' : 'Post Comment'}
            </button>
          </form>

          {/* Comments List */}
          <div className="comments-list">
            {comments.length === 0 ? (
              <p className="no-comments">No comments yet. Be the first to comment!</p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="comment-item">
                  <p className="comment-text">{comment.comment_text}</p>
                  <span className="comment-date">
                    {new Date(comment.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostDetail