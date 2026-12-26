import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div>
      <Header />

      <div style={{ display: "flex", gap: "40px" }}>
        <main>
          <ProductList />
        </main>

        <Sidebar />
      </div>
    </div>
  );
}

export default App;
