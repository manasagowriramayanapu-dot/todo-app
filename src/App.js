import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, done: false }]);
    setInput("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial", maxWidth: "500px", margin: "auto" }}>
      <h1>📝 TODO App</h1>
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="Enter a task..."
          style={{ flex: 1, padding: "8px", fontSize: "16px" }}
        />
        <button
          onClick={addTodo}
          style={{ padding: "8px 16px", backgroundColor: "blue", color: "white", border: "none", cursor: "pointer" }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px", borderBottom: "1px solid #ccc" }}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{ cursor: "pointer", textDecoration: todo.done ? "line-through" : "none", color: todo.done ? "gray" : "black" }}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)} style={{ background: "none", border: "none", cursor: "pointer" }}>❌</button>
          </li>
        ))}
      </ul>

      <p style={{ color: "gray" }}>{todos.filter(t => !t.done).length} tasks remaining</p>
    </div>
  );
}

export default App;