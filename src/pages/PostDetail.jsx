import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../client'
import charactersData from '../data/characters.json'
import './PostDetail.css'

function PostDetail() {
  const { id } = useParams()
  // const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [upvoting, setUpvoting] = useState(false)
  const [submittingComment, setSubmittingComment] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editFormData, setEditFormData] = useState({})
  const [updating, setUpdating] = useState(false)
  const [deleting, setDeleting] = useState(false)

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

  // Edit post
  function handleEditClick() {
    setIsEditing(true)
  }

  function handleCancelEdit() {
    setIsEditing(false)
    setEditFormData(post)    // Reset form data
  }

  function handleEditChange(e) {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    })
  }

  async function handleUpdatePost(e) {
    e.preventDefault()

    if (!editFormData.title.trim()) {
      alert('Title is required!')
      return
    }
    setUpdating(true)

    const { data, error } = await supabase
      .from('posts')
      .update({
        title: editFormData.title,
        character: editFormData.character || null,
        post_type: editFormData.post_type,
        content: editFormData.content || null,
        image: editFormData.image || null,
      })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating post:', error)
      alert('Failed to update post. Please try again.')
    } else {
      setPost(data)
      setIsEditing(false)
      alert('Post updated successfully!')
    }

    setUpdating(false)
  }

  // Delete post
  async function handleDeletePost() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this post? This action cannot be undone.'
    )

    if (!confirmed) return

    setDeleting(true)

    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting post:', error)
      alert('Failed to delete post. Please try again.')
      setDeleting(false)
    } else {
      alert('Post deleted successfully!')
      // navigate('/') // Redirect to home
    }
  }


  // Find character data
  const character = post ? charactersData.find(
    char => char.name.toLowerCase() === post.character?.toLowerCase()
  ) : null

  if (!post) {
    return <div>Loading...</div>
  }

  return (
      <div className="post-detail-container">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>

        <div className="post-card">
          {/* Edit/Delete Buttons */}
          {!isEditing && (
            <div className="post-actions">
              <button onClick={handleEditClick} className="edit-button">
                ✏️ Edit Post
              </button>
              <button
                onClick={handleDeletePost}
                disabled={deleting}
                className="delete-button"
              >
                {deleting ? 'Deleting...' : '🗑️ Delete Post'}
              </button>
            </div>
          )}

          {/* VIEW MODE */}
          {!isEditing ? (
            <>
              <div className="post-header">
                <div className="post-header-content">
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

              <div className="post-content-section">
                {post.content && (
                  <div className="content-block">
                    <h3 className="content-title">Post Content</h3>
                    <p className="content-text">{post.content}</p>
                  </div>
                )}

                {post.image && (
                  <div className="content-block">
                    <h3 className="content-title">Image</h3>
                    <img
                      src={post.image}
                      alt="Post image"
                      className="post-image"
                    />
                  </div>
                )}
              </div>
            </>
          ) : (
            /* EDIT MODE */
            <div className="edit-form-container">
              <h2 className="edit-title">Edit Post</h2>
              <form onSubmit={handleUpdatePost} className="edit-form">
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={editFormData.title}
                    onChange={handleEditChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Character</label>
                  <select
                    name="character"
                    value={editFormData.character || ''}
                    onChange={handleEditChange}
                    className="form-input"
                  >
                    <option value="">-- Select a character --</option>
                    {charactersData.map((char) => (
                      <option key={char.name} value={char.name}>
                        {char.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Post Type</label>
                  <select
                    name="post_type"
                    value={editFormData.post_type}
                    onChange={handleEditChange}
                    className="form-input"
                  >
                    <option value="Discussion">Discussion</option>
                    <option value="Question">Question</option>
                    <option value="Combo">Combo</option>
                    <option value="Guide">Guide</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Content</label>
                  <textarea
                    name="content"
                    value={editFormData.content || ''}
                    onChange={handleEditChange}
                    rows="6"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label>Image URL</label>
                  <input
                    type="url"
                    name="image"
                    value={editFormData.image || ''}
                    onChange={handleEditChange}
                    className="form-input"
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    disabled={updating}
                    className="save-button"
                  >
                    {updating ? 'Saving...' : '💾 Save Changes'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="cancel-button"
                  >
                    ✖️ Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Comments Section */}
          <div className="comments-section">
            <h3 className="comments-title">Comments ({comments.length})</h3>

            <form onSubmit={handleCommentSubmit} className="comment-form">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                rows="3"
                className="comment-input"
              />
              <button
                type="submit"
                disabled={submittingComment}
                className="submit-comment-button"
              >
                {submittingComment ? 'Posting...' : 'Post Comment'}
              </button>
            </form>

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