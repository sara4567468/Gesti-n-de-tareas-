import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Estudiantes from "./pages/Estudiantes";
import Tareas from "./pages/Tareas";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/estudiantes" element={<Estudiantes />} />
        <Route path="/tareas" element={<Tareas />} />
      </Routes>
    </Router>
  );
}

export default App;
