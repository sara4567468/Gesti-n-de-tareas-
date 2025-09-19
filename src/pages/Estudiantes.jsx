import { useState } from "react";
import { estudiantesMock } from "../mock";
import "../index.css";

function Estudiantes() {
  const [estudiantes] = useState(estudiantesMock);

  return (
    <div className="main-container">
      <h1>Gestión de Estudiantes</h1>
      <ul>
        {estudiantes.map((e) => (
          <li key={e.id} className="card">
            <div>
              <strong>{e.nombre}</strong>
              <p>Grado: {e.grado}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Estudiantes;
