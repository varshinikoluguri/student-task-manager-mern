import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  // Fetch tasks from MongoDB
  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      alert("Could not load tasks. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update a task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, {
          title,
          description
        });
      } else {
        await axios.post(API_URL, {
          title,
          description
        });
      }

      setTitle("");
      setDescription("");
      setEditingId(null);
      fetchTasks();
    } catch (error) {
      console.error("Error saving task:", error);
      alert("Could not save task.");
    }
  };

  // Edit a task
  const handleEdit = (task) => {
    setTitle(task.title);
    setDescription(task.description || "");
    setEditingId(task._id);
  };

  // Toggle task completion
  const toggleComplete = async (task) => {
    try {
      await axios.put(`${API_URL}/${task._id}`, {
        completed: !task.completed
      });
      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
      alert("Could not update task.");
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("Could not delete task.");
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Student Task Manager</h1>
        <p className="subtitle">Organize your studies and stay productive.</p>

        <form onSubmit={handleSubmit} className="task-form">
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Enter task description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit">
            {editingId ? "Update Task" : "Add Task"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setTitle("");
                setDescription("");
              }}
            >
              Cancel Edit
            </button>
          )}
        </form>

        <h2>Your Tasks ({tasks.length})</h2>

        {loading ? (
          <p>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p>No tasks yet. Add your first task!</p>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <div className="task-card" key={task._id}>
                <div>
                  <h3 className={task.completed ? "completed" : ""}>
                    {task.title}
                  </h3>
                  <p>{task.description}</p>
                  <span>
                    {task.completed ? "Completed" : "Pending"}
                  </span>
                </div>

                <div className="task-actions">
                  <button onClick={() => toggleComplete(task)}>
                    {task.completed ? "Undo" : "Complete"}
                  </button>

                  <button onClick={() => handleEdit(task)}>
                    Edit
                  </button>

                  <button onClick={() => deleteTask(task._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;