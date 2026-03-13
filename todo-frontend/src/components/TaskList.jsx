import { useEffect, useState } from "react";
import API from "../api";
import "../App.css";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const getTasks = async () => {
    try {
      const res = await API.get("");
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim() || !description.trim()) return;
    try {
      await API.post("", { title, description, status: "pending" });
      setTitle("");
      setDescription("");
      getTasks();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/${id}`);
      getTasks();
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  const completeTask = async (task) => {
    try {
      await API.put(`/${task.id}`, { ...task, status: "completed" });
      getTasks();
    } catch (error) {
      console.error("Update Error:", error);
    }
  };

  return (
    <div className="container">
      {/* Sidebar: Add Task Section */}
      <aside className="add-task-card">
        <h2>Create Task</h2>
        <p className="subtitle">Add a new item to your workflow</p>
        <div className="input-group">
          <input
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Add some details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
          />
          <button className="add-btn" onClick={addTask}>
            Add Task
          </button>
        </div>
      </aside>

      {/* Main Content: Task List Section */}
      <main className="task-list-section">
        <div className="list-header">
          <h2>Task Dashboard</h2>
          <span className="count-badge">{tasks.length} Total</span>
        </div>

        <div className="scroll-area">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Enjoy your day! ☕</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div className="task-card" key={task.id}>
                <div className="task-info">
                  <div className="task-top">
                    <h3>{task.title}</h3>
                    <span className={`status-pill ${task.status}`}>
                      {task.status}
                    </span>
                  </div>
                  <p>{task.description}</p>
                </div>
                <div className="button-group">
                  {task.status !== "completed" && (
                    <button className="complete-btn" onClick={() => completeTask(task)}>
                      Done
                    </button>
                  )}
                  <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default TaskList;