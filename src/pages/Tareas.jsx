import { useState } from "react";
import { tareasMock } from "../mock";
import "../index.css";

function Tareas() {
  const [tareas, setTareas] = useState(tareasMock);
  const [newTask, setNewTask] = useState("");

  const marcarHecha = (id) => {
    setTareas(
      tareas.map((t) => (t.id === id ? { ...t, done: true } : t))
    );
  };

  const agregarTarea = () => {
    if (newTask.trim() === "") return;
    const nueva = { id: tareas.length + 1, title: newTask, done: false };
    setTareas([...tareas, nueva]);
    setNewTask("");
  };

  return (
    <div className="main-container">
      <h2>Lista de Tareas</h2>

      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <input
          type="text"
          value={newTask}
          placeholder="Nueva tarea..."
          onChange={(e) => setNewTask(e.target.value)}
          style={{ padding: "8px", borderRadius: "8px", width: "60%" }}
        />
        <button onClick={agregarTarea} style={{ marginLeft: "10px" }}>
          Agregar
        </button>
      </div>

      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id} className={`card ${tarea.done ? "done" : ""}`}>
            <span>
              {tarea.title} - {tarea.done ? "Hecha ✅" : "Pendiente ⏳"}
            </span>
            {!tarea.done && (
              <button onClick={() => marcarHecha(tarea.id)}>Marcar hecha</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tareas;
