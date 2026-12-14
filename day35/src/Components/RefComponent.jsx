import { useState, useRef } from "react";
export default function RefComponent() {
  const ref = useRef(0);
  let number = 0;
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <button
          onClick={() => {
            setCount(count + 1);
            number++;
            ref.current++;
            console.log(number);
            console.log(ref.current);
          }}
        >
          Increment {count}
        </button>
      </div>
    </>
  );
}
