import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../api/postApi";

function Sidebar() {
  const { data: posts } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const popularPosts = posts
    ?.slice()
    .sort((a, b) => (b.reactions?.likes ?? 0) - (a.reactions?.likes ?? 0))
    .slice(0, 5);

  return (
    <aside className="sidebar">
      <h3>Trending posts</h3>

      {popularPosts?.map((post) => (
        <div key={post.id} className="trending">
          <strong>{post.title}</strong>

          <span>{post.reactions?.likes ?? 0} likes</span>
        </div>
      ))}
    </aside>
  );
}

export default Sidebar;
