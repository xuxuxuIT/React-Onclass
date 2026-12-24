import { useState, useCallback, useEffect } from "react";
import useStore from "./store";

function App() {
  //lay ra cac ham ben store
  const countStore = useStore((state) => state.count);
  const increment = useStore((state) => state.increment);
  const decrement = useStore((state) => state.decrement);
  const fetch = useStore((state) => state.fetch);

  const [inputCount, setInputCount] = useState(1);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((data) => {
        console.log(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleChangeCount = useCallback((e) => {
    setInputCount(() => parseInt(e.target.value));
  }, []);
  // const [countState, setCountState] = useState(0);

  const handleIncreaseCount = useCallback(() => {
    setInputCount((prevState) => {
      increment(prevState);
      return prevState;
    });
  }, []);

  const handleDecreaseCount = useCallback(() => {
    setInputCount((prevState) => {
      decrement(prevState);
      return prevState;
    });
  }, []);

  return (
    <>
      <h1>Counter</h1>
      <p>{`Count: ${countStore}`}</p>
      <input type="number" value={inputCount} onChange={handleChangeCount} />
      <button onClick={handleIncreaseCount}>Increment</button>
      <button onClick={handleDecreaseCount}>Decrement</button>

      {/* <button onClick={handleIncreaseCount}>Increase</button>
      <button onClick={handleDecreaseCount}>Decrease</button> */}
    </>
  );
}
export default App;
