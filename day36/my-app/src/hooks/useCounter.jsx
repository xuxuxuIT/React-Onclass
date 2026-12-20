import { useState } from "react";

function useCounter() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrease = () => {
    setCount((prev) => prev - 1);
  };
  return {
    count,
    handleIncrease,
    handleDecrease,
  };
}
export default useCounter;
