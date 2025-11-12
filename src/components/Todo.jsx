import React, { useState } from "react";

function Todo({ todo, dispatch }) {
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText === "") return;
    dispatch({ type: "SAVE_TODO", payload: { id: todo.id, text: editText } });
  };

  return (
    <li className="todo">
      {!todo.isEditing ? (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
          />

          <span className={todo.completed ? "completed" : ""}>{todo.text}</span>

          <div className="buttons">
            <button
              onClick={() =>
                dispatch({ type: "START_EDITING", payload: todo.id })
              }
            >
              Edit
            </button>
            <button
              onClick={() =>
                dispatch({ type: "DELETE_TODO", payload: todo.id })
              }
              disabled={!todo.completed}
            >
              Delete
            </button>
          </div>
        </>
      ) : (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <div className="buttons">
            <button onClick={handleSave}> Save</button>
            <button
              onClick={() =>
                dispatch({ type: "CANCEL_EDIT", payload: todo.id })
              }
            >
              Cancel
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default Todo;
