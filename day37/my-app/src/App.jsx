import { useCartStore } from "./store/cartSrore";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 15000000,
  },
  {
    id: 2,
    name: "iPhone",
    price: 20000000,
  },
  {
    id: 3,
    name: "Headphone",
    price: 1500000,
  },
  {
    id: 4,
    name: "Keyboard",
    price: 800000,
  },
];

function App() {
  // Lấy state và actions từ Zustand
  const cart = useCartStore((state) => state.cart);

  const addToCart = useCartStore((state) => state.addToCart);

  const increaseQuantity = useCartStore((state) => state.increaseQuantity);

  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);

  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const clearCart = useCartStore((state) => state.clearCart);

  // Tổng số lượng sản phẩm
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  // Tổng tiền
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Format tiền Việt Nam
  const formatPrice = (price) => {
    return price.toLocaleString("vi-VN") + " đ";
  };

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {/* DANH SÁCH SẢN PHẨM */}
      <section>
        <h2>Products</h2>

        <div className="product-list">
          {products.map((product) => (
            <div className="product" key={product.id}>
              <h3>{product.name}</h3>

              <p>{formatPrice(product.price)}</p>

              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      <hr />

      {/* GIỎ HÀNG */}
      <section>
        <h2>Cart ({totalQuantity} sản phẩm)</h2>

        {cart.length === 0 ? (
          <p>Giỏ hàng đang trống!</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>

                  <p>{formatPrice(item.price)}</p>
                </div>

                <div className="quantity">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>

                  <span>{item.quantity}</span>

                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>

                <p>{formatPrice(item.price * item.quantity)}</p>

                <button
                  className="delete"
                  onClick={() => removeFromCart(item.id)}
                >
                  Delete
                </button>
              </div>
            ))}

            <div className="cart-total">
              <h3>Total: {formatPrice(totalPrice)}</h3>

              <button className="clear" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export default App;
