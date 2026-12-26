import { useQuery } from "@tanstack/react-query";

import { fetchPosts } from "../api/postApi";
import Header from "../components/Header";
import LeftSidebar from "../components/LeftSidebar";
import PostCard from "../components/PostCard";
import Sidebar from "../components/Sidebar";

function FeedPage() {
  // Lấy danh sách bài viết từ API
  const {
    data: posts,
    isLoading,
    isFetching,
    isRefetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  // Trạng thái tải dữ liệu lần đầu
  if (isLoading) {
    return (
      <>
        <Header />

        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading your feed...</p>
        </div>
      </>
    );
  }

  // Nếu tải dữ liệu thất bại và không có dữ liệu cache
  if (error && !posts) {
    return (
      <>
        <Header />

        <div className="error-container">
          <h2>Something went wrong!</h2>
          <p>{error.message}</p>

          <button onClick={() => refetch()}>Try again</button>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Header */}
      <Header />

      <main className="layout">
        {/* Sidebar bên trái */}
        <LeftSidebar />

        {/* Khu vực bảng tin chính */}
        <section className="feed">
          {/* Tiêu đề bảng tin */}
          <div className="feed-heading">
            <div>
              <span className="eyebrow">YOUR COMMUNITY</span>
              <h1>Home</h1>
              <p className="feed-subtitle">
                See what people are talking about.
              </p>
            </div>

            <button
              className="refresh-button"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              <span
                className={
                  isFetching ? "refresh-icon spinning" : "refresh-icon"
                }
              >
                ↻
              </span>
              Refresh
            </button>
          </div>

          {/* Composer - giao diện tạo bài viết */}
          <div className="composer">
            <div className="avatar composer-avatar">NL</div>

            <div className="composer-content">
              <textarea placeholder="What's new?" rows={2} />

              <div className="composer-footer">
                <span>Share your thoughts with the community.</span>

                <button
                  className="post-button"
                  disabled
                  title="Chức năng đăng bài chưa được triển khai"
                >
                  Post
                </button>
              </div>
            </div>
          </div>

          {/* Trạng thái cập nhật dữ liệu nền */}
          {isRefetching && (
            <div className="refreshing">
              <span className="refresh-dot"></span>
              Updating your feed...
            </div>
          )}

          {/* Nếu refetch lỗi nhưng vẫn còn dữ liệu cache */}
          {error && posts && (
            <div className="error-message">
              Unable to refresh. Showing previously loaded posts.
            </div>
          )}

          {/* Thông tin trạng thái */}
          <div className="feed-status">
            <span>
              {isFetching ? "Syncing posts..." : "You're all caught up"}
            </span>

            <span className="post-count">{posts?.length ?? 0} posts</span>
          </div>

          {/* Danh sách bài viết */}
          <div className="posts-list">
            {posts?.length > 0 ? (
              posts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <div className="empty-feed">
                <h3>No posts yet</h3>
                <p>Be the first to share something!</p>
              </div>
            )}
          </div>
        </section>

        {/* Sidebar bên phải */}
        <Sidebar />
      </main>
    </>
  );
}

export default FeedPage;
