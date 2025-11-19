import { Link } from 'react-router-dom'
import charactersData from '../data/characters.json'
import './PostCard.css'

function PostCard({ post }) {
  const character = charactersData.find(
    char => char.name.toLowerCase() === post.character?.toLowerCase()
  )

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
              <span>🕐 {new Date(post.created_at).toLocaleDateString()}</span>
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