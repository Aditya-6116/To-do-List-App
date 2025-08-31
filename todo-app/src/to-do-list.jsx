/*
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Modal from "react-modal";
import "./App.css";

Modal.setAppElement("#root"); // required for accessibility

function App() {
  const [tasks, setTasks] = useState(() => {
    // load from localStorage
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [taskName, setTaskName] = useState("");
  const [deadline, setDeadline] = useState("");

  // Save tasks whenever updated
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  const addTask = () => {
    if (!taskName || !deadline) return;
    const newTask = {
      id: Date.now(),
      name: taskName,
      deadline: new Date(deadline),
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTaskName("");
    setDeadline("");
    setModalOpen(false);
  };

  // Mark task as done
  const markDone = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: true } : task
    ));
    // Here trigger fireworks animation 🎆
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
    // Here trigger breaking animation 💥
  };

  // Sort tasks by timeDiff
  const sortedTasks = tasks
    .filter(t => !t.completed)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  return (
    <div className="app">
      <h1>📝 To Do List</h1>
      <button onClick={() => setModalOpen(true)} className="add-btn">Add New Task</button>

      <h2>Tasks to be Completed</h2>
      <ul>
        {sortedTasks.map(task => {
          const timeDiff = new Date(task.deadline) - new Date();
          const urgent = timeDiff < 60000; // < 1 min
          return (
            <motion.li
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`task ${urgent ? "urgent" : ""}`}
              onClick={() => alert(`Task: ${task.name}\nDeadline: ${task.deadline}`)}
            >
              {task.name} (Due: {new Date(task.deadline).toLocaleString()})
              <div>
                <button onClick={() => markDone(task.id)}>Done</button>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </div>
            </motion.li>
          );
        })}
      </ul>
*/

      {/* Modal for adding task */}
/*
      <Modal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        className="modal"
      >
        <h2>Add Task</h2>
        <input
          type="text"
          placeholder="Task name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <input
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <button onClick={addTask}>Submit</button>
      </Modal>
    </div>
  );
}

export default App;
*/