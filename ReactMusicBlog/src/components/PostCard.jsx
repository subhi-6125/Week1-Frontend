
function PostCard({ post }) {
  return (
    <article className="post-card">

      <div className="post-image">
        <img
          src={post.image}
          alt={post.artist}
        />
      </div>

      <div className="post-content">
        <div className="post-category">
          {post.category}
        </div>

        <h3>{post.title}</h3>

        <p className="post-artist">
          Artist: {post.artist}
        </p>

        <p className="post-description">
          {post.description}
        </p>

        <div className="post-footer">
          <span>{post.song}</span>
          <span>{post.date}</span>
        </div>
      </div>

    </article>
  )
}

export default PostCard
