// ham nay de goi lay data
export async function getPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!response.ok) {
    throw new Error("Cannot get list of posts");
  }
  return response.json();
}
