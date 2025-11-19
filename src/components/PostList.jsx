import PostCard from './PostCard'

function PostList({ posts }) {
    return (
        <div className="posts-grid">
            {posts.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    )
}


export default PostList