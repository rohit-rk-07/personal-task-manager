import { useState, useContext } from "react";
// import icon3D from "./assets/tasks-3d-icon.png";
import icon3D from "../assets/icon3D.png";
import { TodoContext } from "../context/TodoContextProvider";

export default function TaskForm() {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("");
  const [dueDate, setDueDate] = useState("");

  const { dispatch } = useContext(TodoContext);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) {
      alert("Enter the task!");
    } else {
      dispatch({
        type: "ADD_TASK",
        payload: { text, priority, dueDate },
      });
    }

    setText("");
    setPriority("");
    setDueDate("");
  }

  return (
    <div className="task-form">
      <div className="task-title-3dIcon-container">
        <div className="task-title-container">
          {/* <i class="fa-solid fa-list"></i> */}
          <div>
            <h3 className="task-title">Add New Task</h3>
            <p className="task-text">Create and organize your tasks</p>
          </div>
        </div>
        <div className="icon-3d">
          <img src={icon3D} alt="3D icon of tasks" className="icon-3d-image" />
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          id="text"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter Task..."
          autoComplete="off"
        />

        <select
          name="priority-dropdown"
          id="priority-dropdown"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <input
          type="date"
          id="due-date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <button id="submit-btn" type="submit">
          <i class="fa-solid fa-plus"></i> Add
        </button>
      </form>
    </div>
  );
}
