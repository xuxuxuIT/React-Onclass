import "./App.css";
import UserContext from "./Components/UserContext";
import Header from "./Components/Header";
import Counter from "./Components/Counter";
import UseRef from "./Components/UseRef";
import RefComponent from "./Components/RefComponent";
import Login from "./Components/Login";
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
      <Login />
    </>
  );
}

export default App;
