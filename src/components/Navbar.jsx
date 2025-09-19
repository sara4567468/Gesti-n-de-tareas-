import { Link } from "react-router-dom";
import "../index.css";

function Navbar() {
  return (
    <nav>
      <Link to="/">Inicio</Link>
      <Link to="/estudiantes">Estudiantes</Link>
      <Link to="/tareas">Tareas</Link>
    </nav>
  );
}

export default Navbar;
