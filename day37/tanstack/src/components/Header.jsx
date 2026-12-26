import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../services/products";

export default function Header() {
  const {
    data: products,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
  if (isLoading) {
    return <p>Loading....</p>;
  }
  return (
    <header>
      <h2>My Shopping Website</h2>
      <p>Total products: {products.length}</p>
      {isFetching && <small>Updating product data...</small>}
    </header>
  );
}
