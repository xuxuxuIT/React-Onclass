const BASE_URL = "https://dummyjson.com";
// lay danh sach don hang tu api
export const fetchOrders = async () => {
  console.log("Fetching orders from API...");

  const response = await fetch(`${BASE_URL}/carts`);

  if (!response.ok) {
    throw new Error("Cannot fetch orders");
  }

  const result = await response.json();

  return result.carts;
};

// gui request put de minh hoa thao tac cap nhat don hang
export const updateOrder = async ({ id, total }) => {
  const response = await fetch(`${BASE_URL}/carts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ total }),
  });

  if (!response.ok) {
    throw new Error("Cannot update order");
  }

  return response.json();
};
