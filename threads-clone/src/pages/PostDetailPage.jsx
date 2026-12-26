import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";

import { fetchPost } from "../api/postApi";

import Header from "../components/Header";

function PostDetailPage() {
  const { id } = useParams();

  const postId = Number(id);

  const {
    data: post,
    isLoading,
    isFetching,
    error,
  } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPost(postId),
  });

  if (isLoading) {
    return <h2>Loading post...</h2>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <>
      <Header />

      <main className="detail-container">
        <Link to="/">← Back to feed</Link>

        {isFetching && <p className="refreshing">Updating post...</p>}

        <article className="post-card detail-card">
          <div className="post-user">
            <div className="avatar">{post.userId}</div>

            <div>
              <strong>User {post.userId}</strong>
              <span className="muted">@user{post.userId}</span>
            </div>
          </div>

          <h1>{post.title}</h1>

          <p>{post.body}</p>

          <div className="tags">
            {post.tags?.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>

          <div className="detail-stats">
            <span>♥ {post.reactions?.likes ?? 0} likes</span>

            <span>👁 {post.views ?? 0} views</span>
          </div>
        </article>
      </main>
    </>
  );
}

export default PostDetailPage;
