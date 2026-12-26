//component 2
import { usePosts } from "../hooks/usePosts";

export default function PostCount() {
  const { data, isLoading, isError } = usePosts();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Không thể đếm bài viết</p>;
  if (!data) return null;

  return <h2>Total posts: {data.length}</h2>;
}
