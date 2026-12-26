// component 1
import { usePosts } from "../hooks/usePosts";
export default function PostList() {
  const { data, isLoading, isError, error } = usePosts();

  if (isLoading) return <p>Loading....</p>;
  if (isError) return <p>Không thể tải danh sách bài viết: {error.message}</p>;
  if (!data) return null;

  return (
    <div>
      <h2>Posts List</h2>
      {data.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  );
}
