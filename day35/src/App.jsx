import "./App.css";
import UserContext from "./Components/UserContext";
import Header from "./Components/Header";
import Counter from "./Components/Counter";
import UseRef from "./Components/UseRef";
import RefComponent from "./Components/RefComponent";
function App() {
  const userName = "Linh";
  return (
    <>
      <Counter />
      <UserContext.Provider value={userName}>
        <Header />
      </UserContext.Provider>

      <UseRef />
      <RefComponent />
    </>
  );
}

export default App;
