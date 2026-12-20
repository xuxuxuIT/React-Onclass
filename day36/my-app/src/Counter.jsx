import useCounter from "./hooks/useCounter";

function Counter() {
  const { count, handleIncrease, handleDecrease } = useCounter;
  return (
    <div>
      <h2>{count}</h2>

      <button onClick={handleIncrease}>Increase</button>

      <button onClick={handleDecrease}>Decrease</button>
    </div>
  );
}

export default Counter;
