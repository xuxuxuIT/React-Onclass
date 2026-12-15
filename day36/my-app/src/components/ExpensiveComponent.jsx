import { useState } from "react";
import ChildComponent from "./ChildComponent";

function expensiveCalculation() {
  console.log("Render expensiveCalculation");
  let sum = 0;
  for (let i = 0; i < 1e9; i++) {
    sum += i;
  }
  return sum;
}
export default function ExpensiveComponent() {
  const [count, setCount] = useState(0);
  const result = expensiveCalculation();

  return (
    <>
      <div>Count:{count}</div>
      <div>Result: {result}</div>
      <div>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
      <ChildComponent />
    </>
  );
}
