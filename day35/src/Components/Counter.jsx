import { useReducer, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return {
        ...state,
        count: state.count + Number(action.payload ?? 1),
      };

    case "decrement":
      return {
        ...state,
        count: state.count - Number(action.payload ?? 1),
      };

    case "reset":
      return {
        ...state,
        count: 0,
      };

    default:
      throw new Error("Invalid action type");
  }
};

export default function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  const [value, setValue] = useState("0");

  return (
    <div>
      <p>{state.count}</p>

      <button onClick={() => dispatch({ type: "increment" })}>+</button>

      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>

      <button onClick={() => dispatch({ type: "decrement" })}>-</button>

      <div>
        <button
          onClick={() =>
            dispatch({
              type: "increment",
              payload: value,
            })
          }
        >
          Add {value}
        </button>

        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter a value"
        />
      </div>
    </div>
  );
}
