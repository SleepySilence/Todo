import { useEffect, useState } from "react";

const BASE = "http://localhost:8080";

const getToken = () => localStorage.getItem("token");

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // REGISTER
  const register = async () => {
    const res = await fetch(`${BASE}/auth/register.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    console.log(data);
  };

  // LOGIN
  const login = async () => {
    const res = await fetch(`${BASE}/auth/login.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem("token", data.token);
    }

    console.log(data);
  };

  // GET TODOS (FIXED CORS)
  const getTodos = async () => {
    const res = await fetch(`${BASE}/api/getTodos.php`, {
      headers: {
        Authorization: "Bearer " + getToken(),
      },
    });

    const data = await res.json();
    setTodos(data);
  };

  // ADD TODO
  const addTodo = async () => {
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify({ "text":text }),
      
    };
    console.log(options);
    const  respoonse = await fetch(`${BASE}/api/addTodo.php`, options);
    const data = await respoonse.text();
    console.log(data);
    setText("");
    getTodos();
  };

  // EDIT TODO
  const editTodo = async (id, status) => {
    await fetch(`${BASE}/api_sec/editTodo.php`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify({ id, status }),
    });

    getTodos();
  };

  useEffect(() => {
    if (getToken()) getTodos();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Auth</h2>

      <input
        placeholder="username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>


      <h2>Todos</h2>

      <input
        placeholder="new todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            {t.text} - {t.status}
            <button onClick={() => editTodo(t.id, "done")}>Done</button>
          </li>
        ))}
      </ul>
    </div>
  );
}