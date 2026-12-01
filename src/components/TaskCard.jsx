import { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContextProvider";
import EditTask from "./EditTask";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function TaskCard() {
  const { todos, dispatch } = useContext(TodoContext);

  const todosList = todos.filter((todo) => todo.completed === false);

  const [editingTodo, setEditingTodo] = useState(null);
  function handleSaveEdit(updatedFields) {
    dispatch({
      type: "EDIT_TASK",
      payload: updatedFields,
    });
    setEditingTodo(null);
  }

  function completeTask(id) {
    dispatch({
      type: "COMPLETE_TASK",
      payload: id,
    });
  }

  function deleteTask(id) {
    dispatch({
      type: "DELETE_TASK",
      payload: id,
    });
  }

  return (
    <div className="task-card">
      <div className="task-card-title">
        <div className="task-card-title-icon">
          <i class="fa-solid fa-list"></i>
          <h3>Tasks</h3>
        </div>
        <span>1 Task</span>
      </div>
      <ul id="un-list">
        {todosList.map((todo) => (
          <li className="list" key={todo.id}>
            <span id="span-1">
              <input
                id="check-task"
                type="checkbox"
                onChange={() => completeTask(todo.id)}
              />
              <p className="todo-text">{todo.text}</p>
              <p className={`priority-box ${todo.priority} priority`}>
                {todo.priority}
              </p>
              <p className="todo-date">{todo.due_date}</p>
            </span>

            <span id="span-2">
              <button className="edit-btn" onClick={() => setEditingTodo(todo)}>
                Edit
              </button>
              <button className="dlt-btn" onClick={() => deleteTask(todo.id)}>
                Delete
              </button>
            </span>
          </li>
        ))}
      </ul>

      {editingTodo && (
        <EditTask
          todo={editingTodo}
          onSave={handleSaveEdit}
          onClose={() => setEditingTodo(null)}
        />
      )}
    </div>
  );
}
