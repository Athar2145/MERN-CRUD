import { useEffect, useState } from "react";
import "./App.css";


function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5000/api/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const addUser = async () => {
    await fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email })
    });
    fetchUsers();
  };

  const deleteUser = async (id) => {
    await fetch(`http://localhost:5000/api/users/${id}`, {
      method: "DELETE"
    });
    fetchUsers();
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">User CRUD</h1>

      <input
        className="border p-2 mr-2"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="border p-2 mr-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button className="bg-blue-500 text-white px-4 py-2" onClick={addUser}>
        Add
      </button>

      <ul className="mt-5">
        {users.map((user) => (
          <li key={user._id} className="flex justify-between border p-2 mt-2">
            {user.name} - {user.email}
            <button
              className="bg-red-500 text-white px-2"
              onClick={() => deleteUser(user._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;