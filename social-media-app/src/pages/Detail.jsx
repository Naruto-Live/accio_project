import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import Header from "../components/Header";

function Detail() {
  const { id } = useParams();

  const posts = useSelector(
    (state) => state.posts
  );

  const post = posts.find(
    (post) => post.id === Number(id)
  );

  if (!post) {
    return (
      <>
        <Header />

        <main className="detail">
          <h1>Post not found</h1>

          <Link to="/">
            Go back Home
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="detail">

        <div className="detail-top">

          <img
            src={`https://picsum.photos/200?random=${post.id}`}
            alt={post.title}
          />

          <div>
            <p>
              Post Number #{post.id}
            </p>

            <h1>{post.title}</h1>
          </div>

        </div>

        <p className="user-id">
          User ID: {post.userId}
        </p>

        <p className="post-body">
          {post.body}
        </p>

        <h2>More Posts</h2>

        <Link to="/">
          Back to Home
        </Link>

      </main>
    </>
  );
}

export default Detail;