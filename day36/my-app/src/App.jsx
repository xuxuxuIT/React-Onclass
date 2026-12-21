import { useState } from "react";
import useTodo from "./hooks/useTodo";

function App() {
  const [input, setInput] = useState("");

  const { todos, addTodo, deleteTodo } = useTodo();

  const handleAdd = () => {
    if (!input.trim()) return;

    addTodo(input);
    setInput("");
  };

  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />

      <button onClick={handleAdd}>Add</button>

      {todos.map((todo) => (
        <div key={todo.id}>
          {todo.title}

          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
