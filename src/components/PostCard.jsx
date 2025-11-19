import { Link } from 'react-router-dom'
import charactersData from '../data/characters.json'
import './PostCard.css'

function PostCard({ post }) {
  // Find character data from JSON
  const character = charactersData.find(
    char => char.name.toLowerCase() === post.character?.toLowerCase()
  )

  // Format timestamp - just show the date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString() // Shows like "11/18/2025"
  }

  return (
    <Link to={`/post/${post.id}`} className="post-card-link">
      <div className="post-card">
        <div className="post-content">
          {/* Character Icon */}
          {character && (
            <img 
              src={character.thumb} 
              alt={character.name}
              className="character-icon"
            />
          )}

          {/* Post Content */}
          <div className="post-info">
            {/* Title & Post Type */}
            <div className="post-header">
              <h2 className="post-title">
                {post.title}
              </h2>
              {post.post_type && (
                <span className="post-type-badge">
                  {post.post_type}
                </span>
              )}
            </div>

            {/* Character Name */}
            {post.character && (
              <p className="character-info">
                💬 About: <span className="character-name">{post.character}</span>
              </p>
            )}

            {/* Footer: Time & Upvotes */}
            <div className="post-footer">
              <span>🕐 {formatDate(post.created_at)}</span>
              <span className="upvotes">
                ⬆️ <span className="upvote-count">{post.upvotes}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default PostCard