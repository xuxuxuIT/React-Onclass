import { useRef } from "react";
// useRef cho phep luu tru mot gia tri va giu nguyen gia tri do qua cac lan render
function UseRef() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Nhập tên của bạn..." />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
}

export default UseRef;
