const BASE_URL = "https://dummyjson.com";

// doc trang thai Like va luu trong LocalStorage

const getSavedLikes = () => {
  try {
    return JSON.parse(localStorage.getItem("threads-demo-likes") || "{}");
  } catch {
    return {};
  }
};

// ket hop du lieu API voi trang thai Like local

const decoratePost = (post) => {
  const saved = getSavedLikes()[post.id];

  return {
    ...post,
    reactions: {
      ...post.reactions,
      likes: saved?.likes ?? post.reactions?.likes ?? 0,
    },
    likedByMe: saved?.likedByMe ?? false,
  };
};

// lay danh sach bai viet

export const fetchPosts = async () => {
  const response = await fetch(`${BASE_URL}/posts?limit=20&skip=0`);
  if (!response.ok) {
    throw new Error("Failed tp fetch posts");
  }
  const result = await response.json();
  return result.posts.map(decoratePost);
};

// lay chi tiet mot bai viet
export const fetchPost = async (id) => {
  const response = await fetch(`${BASE_URL}/posts/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch post");
  }

  const post = await response.json();
  return decoratePost(post);
};

// API Like / Unlike
export const likePost = async ({ id, likedByMe, likes }) => {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      reactions: { likes },
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update Like");
  }

  const result = await response.json();

  // Lưu trạng thái Like ở trình duyệt
  const savedLikes = getSavedLikes();

  savedLikes[id] = {
    likedByMe,
    likes,
  };

  localStorage.setItem("threads-demo-likes", JSON.stringify(savedLikes));

  return result;
};
