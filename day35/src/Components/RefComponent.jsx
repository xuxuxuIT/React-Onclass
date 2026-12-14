import { useEffect, useRef } from "react";
export default function RefComponent() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);
  return (
    <>
      <h1>Login</h1>
      <input ref={inputRef} type="text" placeholder="Enter email..." />
    </>
  );
}
