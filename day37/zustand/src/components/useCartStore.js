import { create } from "zustand";

const useCartStore = create((set, get) => ({
  products: [
    {
      id: 1,
      name: "Laptop Dell",
      price: 15000000,
    },
    {
      id: 2,
      name: "iPhone 15",
      price: 18000000,
    },
    {
      id: 3,
      name: "Tai nghe Sony",
      price: 2000000,
    },
    {
      id: 4,
      name: "Bàn phím cơ",
      price: 1200000,
    },
  ],

  cart: [],

  //1.them sp vao gio
  addToCart: (product) => {
    const currentCart = get().cart;
    const existingProduct = currentCart.find((item) => item.id === product.id);
    if (existingProduct) {
      set({
        cart: currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      });
    } else {
      set({
        cart: [
          ...currentCart,
          {
            ...product,
            quantity: 1,
          },
        ],
      });
    }
  },

  //2. tang so luong san pham
  increaseQuantity: (id) => {
    const currentCart = get().cart;
    set({
      cart: currentCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    });
  },

  decreaseQuantity: (id) => {
    const currentCart = get().cart;

    set({
      cart: currentCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    });
  },

  //4 xoa sp khoi gio hang
  removeFromCart: (id) => {
    const currentCart = get().cart;
    set({
      cart: currentCart.filter((item) => item.id !== id),
    });
  },
  // 5 tinh tong so luong sp
  getTotalItems: () => {
    return get().cart.reduce((total, item) => total + item.quantity, 0);
  },

  getTotalPrice: () => {
    return get().cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  },
  //7 xoa toan bo gio hang
  clearCart: () => {
    set({ cart: [] });
  },
}));

export default useCartStore;
