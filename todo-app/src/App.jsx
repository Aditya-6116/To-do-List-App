import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [deadline, setDeadline] = useState("");
  const [showModal, setShowModal] = useState(false);

  const now = new Date();

  // Add Task
  const addTask = () => {
    if (input.trim() === "" || deadline === "") return;

    setTasks([
      ...tasks,
      { id: Date.now(), text: input, deadline, completed: false }
    ]);

    setInput("");
    setDeadline("");
    setShowModal(false);
  };

  // Mark as Done
  const markDone = (id) => {
    const task = document.getElementById(`task-${id}`);
    if (task) {
      task.classList.add("fireworks");
      setTimeout(() => {
        setTasks(
          tasks.map((t) =>
            t.id === id ? { ...t, completed: true } : t
          )
        );
      }, 1500);
    }
  };

  // Delete Task
  const deleteTask = (id) => {
    const task = document.getElementById(`task-${id}`);
    if (task) {
      task.classList.add("shatter");
      setTimeout(() => {
        setTasks(tasks.filter((t) => t.id !== id));
      }, 800);
    }
  };

  // Sort tasks by deadline
  const sortedTasks = [...tasks].sort((a, b) => {
    const deadlineA = new Date(a.deadline);
    const deadlineB = new Date(b.deadline);
    return deadlineA - deadlineB;
  });

  return (
    <div className="app-container">
      <h1>📝 To-Do List</h1>
      <div className="add-task">
        <button className="add-task-btn" onClick={() => setShowModal(true)}>
          ➕ Add New Task
        </button>
      </div>

      <h2>📌 Tasks to Complete</h2>
      <ul className="task-list">
        {sortedTasks.map((task) => {
          const deadlineDate = new Date(task.deadline);
          const timeDiff =
            (deadlineDate - now) / (1000 * 60 * 60 * 24); // in days

          let taskClass = "task";
          if (timeDiff < 3) {
            taskClass += " urgent";
          } else {
            taskClass += " relaxed";
          }

          return (
            <li key={task.id} id={`task-${task.id}`} className={taskClass}>
              <div>
                <span>{task.text}</span>
                <small className="deadline">
                  <svg  xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill={"currentColor"} viewBox="0 0 24 24">{/* Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free */}<path d="M3 13c0 4.88 4.12 9 9 9s9-4.12 9-9-4.12-9-9-9-9 4.12-9 9m9-7c3.79 0 7 3.21 7 7s-3.21 7-7 7-7-3.21-7-7 3.21-7 7-7M18.7 2.29l-.71.71-.71.71 1.51 1.5 1.5 1.5L21 6l.71-.71-1.51-1.5zM3.71 6.71l1.49-1.5 1.5-1.5L5.99 3l-.71-.71-1.49 1.5-1.5 1.5L3 6z"></path><path d="M11 8h2v7h-2zM11 16h2v2h-2z"></path></svg>
                  <i class='bx  bx-alarm-exclamation'  ></i>  {deadlineDate.toLocaleString()}
                </small>
              </div>
              {!task.completed && (
                <div className="actions">
                  <button onClick={() => markDone(task.id)}>
                    <svg  xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill={"currentColor"} viewBox="0 0 24 24">{/* Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free */}<path d="M20 8h-5.61l1.12-3.37c.2-.61.1-1.28-.27-1.8-.38-.52-.98-.83-1.62-.83h-1.61c-.3 0-.58.13-.77.36L6.54 8H4.01c-1.1 0-2 .9-2 2v9c0 1.1.9 2 2 2h13.31a2 2 0 0 0 1.87-1.3l2.76-7.35c.04-.11.06-.23.06-.35v-2c0-1.1-.9-2-2-2ZM6 19H4v-9h2zm14-7.18L17.31 19H8V9.36L12.47 4h1.15l-1.56 4.68a1.01 1.01 0 0 0 .95 1.32h7v1.82Z"></path></svg>
                    
                  </button>
                  <button onClick={() => deleteTask(task.id)}>
                    <svg  xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill={"currentColor"} viewBox="0 0 24 24">{/* Boxicons v3.0 https://boxicons.com | License  https://docs.boxicons.com/free */}<path d="m17,6v-2c0-1.1-.9-2-2-2h-6c-1.1,0-2,.9-2,2v2H2v2h2v12c0,1.1.9,2,2,2h12c1.1,0,2-.9,2-2v-12h2v-2h-5Zm-8-2h6v2h-6v-2Zm9,16H6v-12h12v12Z"></path><path d="M14.29 10.29 12 12.59 9.71 10.29 8.29 11.71 10.59 14 8.29 16.29 9.71 17.71 12 15.41 14.29 17.71 15.71 16.29 13.41 14 15.71 11.71 14.29 10.29z"></path></svg>
                    <i class='bx  bx-trash-x'  ></i> 
                  </button>
                </div>
              )}
              {task.completed && <span className="completed">✔ Completed</span>}
            </li>
          );
        })}
      </ul>

      {/* Modal for Adding Task */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Add New Task</h3>
            <input
              type="text"
              placeholder="Task name"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <input
              type="datetime-local"
              className="datetime-picker"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
            <div className="modal-buttons">
              <button className="submit-btn" onClick={addTask}>Submit</button>
              <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
