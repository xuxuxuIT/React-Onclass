import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../services/products";

function ProductList() {
  const {
    data: products,
    isLoading,
    isFetching,
    isRefetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <div>
      <h2>Product List</h2>

      {isRefetching && <p>Refreshing products...</p>}

      <button onClick={() => refetch()}>Refresh products</button>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>

          <p>Price: ${product.price}</p>

          <img src={product.thumbnail} alt={product.title} width="100" />
        </div>
      ))}

      <p>Fetching: {isFetching ? "Yes" : "No"}</p>
    </div>
  );
}

export default ProductList;
