import { Link } from "react-router-dom";

function PostCard({ post }) {
  const shortTitle =
    post.title.length > 35
      ? post.title.slice(0, 35) + "..."
      : post.title;

  const shortBody =
    post.body.length > 75
      ? post.body.slice(0, 75) + "..."
      : post.body;

  return (
    <Link to={`/item/${post.id}`} className="post-card">

      <img
        src={`https://picsum.photos/200?random=${post.id}`}
        alt={post.title}
      />

      <div className="post-content">

        <h3>{shortTitle}</h3>

        <p>{shortBody}</p>

        {post.body.length > 75 && (
          <span className="read-more">
            Read More...
          </span>
        )}

      </div>

    </Link>
  );
}

export default PostCard;