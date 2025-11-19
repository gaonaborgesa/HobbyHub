import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import CreatePost from './pages/CreatePost'
import PostDetail from './pages/PostDetail'

function App() {
  // const [posts, setPosts] = useState([])

  // useEffect(() => {
  //   fetchPosts()
  // }, [])

  // async function fetchPosts() {
  //   const { data, error } = await supabase
  //     .from('posts')
  //     .select('*')

  //   if (error) console.log('error', error)
  //   else setPosts(data)
  // }


  return (
    // <div>
    //   <h1>Smash Bros Hub</h1>
    //   <p>Posts: {posts.length}</p>
    // </div>

    <Router>
      <div>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/post/:id" element={<PostDetail />} />
        </Routes>
      </div>
    </Router>


  )
}

export default App
