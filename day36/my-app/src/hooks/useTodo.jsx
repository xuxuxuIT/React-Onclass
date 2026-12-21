import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [
        ...state,
        {
          id: Date.now(),
          title: action.payload,
        },
      ];

    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);

    default:
      return state;
  }
}

function useTodo() {
  const [todos, dispatch] = useReducer(reducer, []);

  const addTodo = (title) => {
    dispatch({
      type: "ADD_TODO",
      payload: title,
    });
  };

  const deleteTodo = (id) => {
    dispatch({
      type: "DELETE_TODO",
      payload: id,
    });
  };

  return {
    todos,
    addTodo,
    deleteTodo,
  };
}

export default useTodo;
