import { useEffect, useState } from "react";

function BlogPage() {
  // state de chua danh sach bai viet

  const [posts, setPosts] = useState([]);

  // state loading de biet dang fetch hay chua
  const [loading, setLoading] = useState(true);

  // state error de bat loi neu api fail
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API error");
        }
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // neu co loi, hien tbao loi
  if (error) {
    return <p>Có lỗi xảy ra, thử lại sau</p>;
  }

  // neu dang loading, hien spinner
  if (loading) {
    return <p>Loading....</p>;
  }
  return (
    <div>
      <h1>Blog</h1>
      {posts.map((post) => (
        <ul key={post.id}>
          <li>{post.title}</li>
        </ul>
      ))}
    </div>
  );
}
export default BlogPage;
