export const fetchProducts = async () => {
  console.log("API CALLED: Fetching products...");

  const response = await fetch("https://dummyjson.com/products");

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }
  const result = await response.json();
  return result.products;
};
