import { useState } from "react";

function App() {
  const [project, setProject] = useState("");
  const [task, setTask] = useState("");
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const addProject = () => {
    if(project){
      setProjects([...projects, project]);
      setProject("");
    }
  };

  const addTask = () => {
    if(task){
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Team Task Manager</h1>

      <h2>Projects</h2>
      <input
        value={project}
        onChange={(e)=>setProject(e.target.value)}
        placeholder="Project name"
      />
      <button onClick={addProject}>Add</button>

      <ul>
        {projects.map((p,i)=><li key={i}>{p}</li>)}
      </ul>

      <h2>Tasks</h2>
      <input
        value={task}
        onChange={(e)=>setTask(e.target.value)}
        placeholder="Task name"
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t,i)=><li key={i}>{t}</li>)}
      </ul>
    </div>
  );
}

export default App;
