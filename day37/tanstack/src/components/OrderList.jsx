import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchOrders, updateOrder } from "../api/orderApi";

function OrderList() {
  const queryClient = useQueryClient();

  // 1. Lấy danh sách đơn hàng
  const {
    data: orders,
    isLoading,
    isFetching,
    isRefetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,

    staleTime: 10000,

    refetchOnWindowFocus: true,

    refetchOnMount: true,

    refetchOnReconnect: true,

    refetchInterval: 10000,
  });

  // 2. Mutation cập nhật đơn hàng
  const mutation = useMutation({
    mutationFn: updateOrder,

    onSuccess: () => {
      // 3. Invalidate cache
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    },
  });

  // 4. Loading lần đầu
  if (isLoading) {
    return <h2>Loading orders...</h2>;
  }

  if (error) {
    return <p>{error.message}</p>;
  }

  return (
    <div>
      <h2>Order Management</h2>

      {/* 5. Thông báo background refetch */}
      {isRefetching && <p>Updating order data...</p>}

      <button onClick={() => refetch()}>Refresh orders</button>

      <p>Fetching: {isFetching ? "Yes" : "No"}</p>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            margin: "10px 0",
          }}
        >
          <h3>Order #{order.id}</h3>

          <p>Products: {order.totalProducts}</p>

          <p>Total: ${order.total}</p>

          <button
            disabled={mutation.isPending}
            onClick={() =>
              mutation.mutate({
                id: order.id,
                total: order.total + 10,
              })
            }
          >
            Increase total by $10
          </button>
        </div>
      ))}
    </div>
  );
}

export default OrderList;
