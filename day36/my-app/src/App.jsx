import { useEffect } from "react";
import { useReducer } from "./hooks/useReducer";

// Reducer: state hiện tại + action => state mới
function fetchReducer(state, action) {
  switch (action.type) {
    // Bắt đầu gọi API
    case "fetchAPI/request":
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    // Gọi API thành công
    case "fetchAPI/success":
      return {
        ...state,
        isLoading: false,
        data: action.data,
        error: null,
      };

    // Gọi API thất bại
    case "fetchAPI/error":
      return {
        ...state,
        isLoading: false,
        data: [],
        error: action.error,
      };

    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(fetchReducer, {
    data: [],
    isLoading: false,
    error: null,
  });

  const { data: users, isLoading, error } = state;

  const fetchUsers = async () => {
    // 1. Báo hiệu bắt đầu gọi API
    dispatch({
      type: "fetchAPI/request",
    });

    try {
      // 2. Gọi API
      const res = await fetch("https://reqres.in/api/users");

      if (!res.ok) {
        throw new Error("HTTP Error: " + res.status);
      }

      const { data } = await res.json();

      // 3. Gọi API thành công
      dispatch({
        type: "fetchAPI/success",
        data: data,
      });
    } catch (err) {
      // 4. Gọi API thất bại
      dispatch({
        type: "fetchAPI/error",
        error: err.message,
      });
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (error) {
    return <p>Something went wrong: {error}</p>;
  }

  return isLoading ? (
    <p>Loading...</p>
  ) : (
    users.map((user) => (
      <p key={user.id}>
        {user.first_name} {user.last_name}
      </p>
    ))
  );
}

export default App;
