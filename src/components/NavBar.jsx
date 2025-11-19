import { Link } from 'react-router-dom'
import './NavBar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">
            <span className="navbar-logo-icon">🎮</span>
            <span className="navbar-logo-text">Smash Bros Hub</span>
          </Link>
          <div className="navbar-links">
            <Link to="/" className="navbar-link">
              Home
            </Link>
            <Link to="/create" className="navbar-link navbar-link-primary">
              Create Post
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar