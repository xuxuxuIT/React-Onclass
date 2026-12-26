import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Link } from "react-router-dom";

import { fetchPost, likePost } from "../api/postApi";

function PostCard({ post }) {
  const queryClient = useQueryClient();

  // Mutation Like / Unlike
  const mutation = useMutation({
    mutationFn: likePost,

    // 1. OPTIMISTIC UI
    onMutate: async (variables) => {
      // Hủy query đang chạy để tránh ghi đè cache
      await queryClient.cancelQueries({
        queryKey: ["posts"],
      });

      await queryClient.cancelQueries({
        queryKey: ["post", variables.id],
      });

      // Lưu cache cũ để rollback nếu API lỗi
      const previousPosts = queryClient.getQueryData(["posts"]);

      const previousPost = queryClient.getQueryData(["post", variables.id]);

      // Cập nhật danh sách bài viết ngay lập tức
      queryClient.setQueryData(["posts"], (oldPosts) =>
        oldPosts?.map((item) =>
          item.id === variables.id
            ? {
                ...item,
                likedByMe: variables.likedByMe,
                reactions: {
                  ...item.reactions,
                  likes: variables.likes,
                },
              }
            : item,
        ),
      );

      // Cập nhật cache chi tiết bài viết nếu đã tồn tại
      queryClient.setQueryData(["post", variables.id], (oldPost) =>
        oldPost
          ? {
              ...oldPost,
              likedByMe: variables.likedByMe,
              reactions: {
                ...oldPost.reactions,
                likes: variables.likes,
              },
            }
          : oldPost,
      );

      // Trả dữ liệu cũ cho onError
      return {
        previousPosts,
        previousPost,
      };
    },

    // 2. ROLLBACK NẾU API THẤT BẠI
    onError: (error, variables, context) => {
      if (context?.previousPosts !== undefined) {
        queryClient.setQueryData(["posts"], context.previousPosts);
      }

      if (context?.previousPost !== undefined) {
        queryClient.setQueryData(["post", variables.id], context.previousPost);
      }

      console.error("Like failed:", error);
    },

    // 3. ĐỒNG BỘ LẠI DỮ LIỆU
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });

      queryClient.invalidateQueries({
        queryKey: ["post", variables.id],
      });
    },
  });

  // 4. PREFETCHING
  const handlePrefetch = (id) => {
    queryClient.prefetchQuery({
      queryKey: ["post", id],
      queryFn: () => fetchPost(id),
      staleTime: 15000,
    });
  };

  // 5. XỬ LÝ LIKE
  const handleLike = () => {
    const nextLiked = !post.likedByMe;

    const nextLikes = (post.reactions?.likes ?? 0) + (nextLiked ? 1 : -1);

    mutation.mutate({
      id: post.id,
      likedByMe: nextLiked,
      likes: nextLikes,
    });
  };

  return (
    <article className="post-card">
      <div className="post-user">
        <div className="avatar">{post.userId}</div>

        <div>
          <strong>User {post.userId}</strong>
          <span className="muted">@user{post.userId}</span>
        </div>
      </div>

      <h3>{post.title}</h3>

      <p>{post.body}</p>

      <div className="tags">
        {post.tags?.map((tag) => (
          <span key={tag}>#{tag}</span>
        ))}
      </div>

      <div className="post-actions">
        <button
          className={post.likedByMe ? "liked" : ""}
          disabled={mutation.isPending}
          onClick={handleLike}
        >
          {post.likedByMe ? "♥ Liked" : "♡ Like"} {post.reactions?.likes ?? 0}
        </button>

        <Link
          to={`/post/${post.id}`}
          onMouseEnter={() => handlePrefetch(post.id)}
          onFocus={() => handlePrefetch(post.id)}
        >
          View details →
        </Link>
      </div>
    </article>
  );
}

export default PostCard;
