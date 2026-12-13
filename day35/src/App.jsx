import "./App.css";
import UserContext from "./Components/UserContext";
import Header from "./Components/Header";
import Counter from "./Components/Counter";
import UseRef from "./Components/UseRef";
function App() {
  const userName = "Linh";
  return (
    <>
      <Counter />
      <UserContext.Provider value={userName}>
        <Header />
      </UserContext.Provider>

      <UseRef />
    </>
  );
}

export default App;
