import { Link, useSearchParams } from "react-router-dom";

export default function ProductPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") || "";
  const category = searchParams.get("q") || "";

  const handleFilter = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("category", "apple");
    setSearchParams(newParams);
  };
  return (
    <div>
      <h1>Product List:</h1>
      <p>Search:{q}</p>
      <p>Category:{category}</p>

      <button onClick={() => handleFilter()}>Filter by category: apple</button>
      <ul>
        <li>
          <Link to="/products/iphone-due">Iphone Due</Link>
        </li>
        <li>
          <Link to="/products/macbook">Macbook Air</Link>
        </li>
      </ul>
    </div>
  );
}
