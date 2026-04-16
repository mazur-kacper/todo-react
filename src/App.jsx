import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  function addTodo() {
    if (input === "") {
      return;
    }
    setTodos([...todos, { text: input, completed: false }]);
    setInput("");
  }
  function removeTodo(index) {
    setTodos(todos.filter((todo, i) => i !== index));
  }

  function toggleTodo(index) {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-blue-500">Todo App</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add todo..."
      />
      <button onClick={addTodo} className="bg-green-400 px-5 py-2 rounded-lg">
        Add
      </button>

      {todos.map((todo, index) => (
        <div
          key={index}
          className="flex items-center justify-between w-full max-w-md bg-white p-3 rounded-lg shadow"
        >
          <p
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
            onClick={() => toggleTodo(index)}
          >
            {todo.text}
          </p>
          <button
            className="bg-red-400 px-3 py-1 rounded-lg"
            onClick={() => removeTodo(index)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
