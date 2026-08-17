import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchPosts } from "../redux/postsSlice";
import Header from "../components/Header";
import PostCard from "../components/PostCard";

function Home() {
  const dispatch = useDispatch();

  const { posts, loading, error } = useSelector(
    (state) => state
  );

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts());
    }
  }, [dispatch, posts.length]);

  return (
    <>
      <Header />

      <main className="home">

        <h1>Home</h1>

        {loading && (
          <div className="loader">
            Loading...
          </div>
        )}

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="post-grid">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
              />
            ))}
          </div>
        )}

      </main>
    </>
  );
}

export default Home;