import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all | completed | pending

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a task
  const addTask = () => {
    if (task.trim() === "") return;
    const newTask = { text: task, completed: false, editable: false };
    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Delete a task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // Toggle completed
  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  // Enable edit mode
  const editTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].editable = true;
    setTasks(newTasks);
  };

  // Save edited task
  const saveTask = (index, newText) => {
    const newTasks = [...tasks];
    newTasks[index].text = newText;
    newTasks[index].editable = false;
    setTasks(newTasks);
  };

  // Filtered tasks
  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true; // all
  });

  return (
    <div className="app">
      <h1>✅ To-Do List Manager</h1>

      {/* Input box */}
      <input
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTask()}
      />
      <button onClick={addTask}>Add</button>

      {/* Task counter */}
      <p>
        Tasks left: {tasks.filter((t) => !t.completed).length} / {tasks.length}
      </p>

      {/* Filters */}
      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      {/* Task list */}
      <ul>
        {filteredTasks.map((t, index) => (
          <li key={index} className={t.completed ? "completed" : ""}>
            {t.editable ? (
              <>
                <input
                  type="text"
                  defaultValue={t.text}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveTask(index, e.target.value);
                  }}
                />
                <button onClick={() => saveTask(index, t.text)}>Save</button>
              </>
            ) : (
              <>
                <span onClick={() => toggleComplete(index)}>{t.text}</span>
                <div>
                  <button onClick={() => editTask(index)}>✏️</button>
                  <button onClick={() => deleteTask(index)}>❌</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
