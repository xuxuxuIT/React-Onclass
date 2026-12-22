import "./App.css";
import { useTheme } from "./store/store";

function App() {
  const theme = useTheme((state) => state.theme);
  const toggleTheme = useTheme((state) => state.toggleTheme);

  return (
    <div>
      <h1>My Theme App</h1>

      <h2>Current theme: {theme}</h2>

      <button onClick={toggleTheme}>Toggle theme</button>
    </div>
  );
}

export default App;
