import { useReducer, useState } from "react";
import "./App.css";
import TodoList from "./components/TodoList";

const initialState = [];

function reducer(todos, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
          isEditing: false,
        },
        ...todos,
      ];

    case "TOGGLE_TODO":
      return todos.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    case "DELETE_TODO":
      return todos.filter((todo) => todo.id !== action.payload);

    case "START_EDITING":
      return todos.map((todo) =>
        todo.id === action.payload ? { ...todo, isEditing: true } : todo
      );

    case "SAVE_TODO":
      return todos.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text, isEditing: false }
          : todo
      );

    case "CANCEL_EDIT":
      return todos.map((todo) =>
        todo.id === action.payload ? { ...todo, isEditing: false } : todo
      );

    default:
      return todos;
  }
}

function App() {
  const [todos, dispatch] = useReducer(reducer, initialState);
  const [newTodo, setNewTodo] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodo) return;
    dispatch({ type: "ADD_TODO", payload: newTodo });
    setNewTodo("");
  };

  return (
    <div className="list">
      <h1> ToDo List</h1>

      <form onSubmit={handleAddTodo} className="add-form">
        <input
          type="text"
          placeholder="Add a task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <TodoList todos={todos} dispatch={dispatch} />
    </div>
  );
}

export default App;
