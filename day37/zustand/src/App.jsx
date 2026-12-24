import useStore from "./store";

function App() {
  const users = useStore((state) => state.users);
  const loading = useStore((state) => state.loading);
  const error = useStore((state) => state.error);
  const fetchUsers = useStore((state) => state.fetchUsers);

  return (
    <div>
      <h1>List Users</h1>
      <button onClick={fetchUsers}>Get data</button>
      {loading && <p>Getting data...</p>}
      {error && <p>{error}</p>}

      {users.map((user) => (
        <div key={user.id}>
          {user.name} - {user.email}
        </div>
      ))}
    </div>
  );
}

export default App;
