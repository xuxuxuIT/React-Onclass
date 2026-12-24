import useCartStore from "./components/useCartStore";
import "./App.css";

function App() {
  // Lấy state
  const products = useCartStore((state) => state.products);
  const cart = useCartStore((state) => state.cart);

  // Lấy các action
  const addToCart = useCartStore((state) => state.addToCart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  // Lấy các hàm tính toán sử dụng get()
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  return (
    <div className="container">
      <h1>My Shopping Store</h1>

      {/* Danh sách sản phẩm */}
      <section>
        <h2>Sản phẩm</h2>

        <div className="products">
          {products.map((product) => (
            <div className="product" key={product.id}>
              <h3>{product.name}</h3>

              <p>{product.price.toLocaleString("vi-VN")}đ</p>

              <button onClick={() => addToCart(product)}>Thêm vào giỏ</button>
            </div>
          ))}
        </div>
      </section>

      {/* Giỏ hàng */}
      <section>
        <h2>Giỏ hàng ({getTotalItems()})</h2>

        {cart.length === 0 ? (
          <p>Giỏ hàng đang trống</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>

                  <p>{item.price.toLocaleString("vi-VN")}đ</p>
                </div>

                <div className="quantity">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>

                <button
                  className="delete"
                  onClick={() => removeFromCart(item.id)}
                >
                  Xóa
                </button>
              </div>
            ))}

            <h2>Tổng tiền: {getTotalPrice().toLocaleString("vi-VN")}đ</h2>

            <button onClick={clearCart}>Xóa toàn bộ giỏ hàng</button>
          </>
        )}
      </section>
    </div>
  );
}

export default App;
