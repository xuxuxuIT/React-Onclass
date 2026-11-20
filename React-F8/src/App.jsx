import Menu from "./Components/Menu/Menu";

function App() {
  const products = [
    { name: "iPhone 18 Pro Max", price: 1299, color: "Red" },
    { name: "Mac Mimi M6", price: 999, color: "Silver" },
    { name: "Macbook Pro M6 Pro", price: 1999, color: "Space Gray" },
  ];

  const users = [
    { name: "John Doe", age: 30 },
    { name: "Jane Smith", age: 26 },
    { name: "Jack Ma", age: 45 },
  ];

  return (
    <div className="flex flex-col gap-3">
      <Menu items={products} />
      <Menu items={users} />
    </div>
  );
}

export default App;
