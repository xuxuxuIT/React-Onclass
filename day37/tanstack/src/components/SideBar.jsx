import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../services/products";

function Sidebar() {
  const { data: products, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) {
    return <p>Loading sidebar...</p>;
  }

  const totalPrice = products.reduce(
    (total, product) => total + product.price,
    0,
  );

  return (
    <aside>
      <h3>Shopping Statistics</h3>

      <p>Total products: {products.length}</p>

      <p>Total price: ${totalPrice.toFixed(2)}</p>
    </aside>
  );
}

export default Sidebar;
