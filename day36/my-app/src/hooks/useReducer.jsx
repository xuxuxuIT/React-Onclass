import { useState } from "react";

//reducer:ham xu li logic cap nhat state, initValue: gia tri khoi tao
export const useReducer = (reducer, initValue) => {
  const [state, setState] = useState(initValue);

  function dispatch(action) {
    const newState = reducer(state, action);
    setState(newState);
  }
  return [state, dispatch];
};
