import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks", {
      headers: { Authorization: token },
    });

    setTasks(res.data);
  };

  const createTask = async () => {
    await axios.post(
      "http://localhost:5000/tasks",
      { title },
      { headers: { Authorization: token } }
    );

    setTitle("");
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={createTask}>Add Task</button>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;