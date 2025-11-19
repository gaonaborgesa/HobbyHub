import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../client'
import charactersData from '../data/characters.json'
import './CreatePost.css'

function CreatePost() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    character: '',
    post_type: 'Discussion',
    content: '',
    image: '',
  })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      alert('Please add a title!')
      return
    }

    setSubmitting(true)

    const { data, error } = await supabase
      .from('posts')
      .insert([
        {
          title: formData.title,
          character: formData.character || null,
          post_type: formData.post_type,
          content: formData.content || null,
          image: formData.image || null,
          upvotes: 0
        }
      ])
      .select()

    if (error) {
      console.error('Error creating post:', error)
      alert('Failed to create post. Please try again.')
    } else {
      console.log('Post created:', data)
      navigate('/') // Redirect to home
    }

    setSubmitting(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="create-post-container">
      <div className="create-post-card">
        <h1 className="create-post-title">Create a New Post</h1>
        
        <form onSubmit={handleSubmit} className="create-post-form">
          {/* Title (Required) */}
          <div className="form-group">
            <label className="form-label">
              Title <span className="required-asterisk">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., How do I counter Samus charge shot?"
              required
              className="form-input"
            />
          </div>

          {/* Character Dropdown */}
          <div className="form-group">
            <label className="form-label">
              Character (Optional)
            </label>
            <select
              name="character"
              value={formData.character}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">-- Select a character --</option>
              {charactersData.map((char) => (
                <option key={char.name} value={char.name}>
                  {char.name}
                </option>
              ))}
            </select>
          </div>

          {/* Post Type */}
          <div className="form-group">
            <label className="form-label">
              Post Type
            </label>
            <select
              name="post_type"
              value={formData.post_type}
              onChange={handleChange}
              className="form-select"
            >
              <option value="Discussion">Discussion</option>
              <option value="Question">Question</option>
              <option value="Combo">Combo</option>
              <option value="Guide">Guide</option>
            </select>
          </div>

          {/* Content */}
          <div className="form-group">
            <label className="form-label">
              Content (Optional)
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Share your thoughts, tips, or questions..."
              rows="6"
              className="form-textarea"
            />
          </div>

          {/* Submit Button */}
          <div className="submit-section">
            <button
              type="submit"
              disabled={submitting}
              className="submit-button"
            >
              {submitting ? 'Creating...' : 'Create Post 🚀'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePost