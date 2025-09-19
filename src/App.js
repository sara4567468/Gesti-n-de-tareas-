import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Estudiantes from "./pages/Estudiantes.jsx";
import Tareas from "./pages/Tareas.jsx";
import Navbar from "./components/Navbar.jsx";
import Main from "./components/Main.jsx";

function App() {
  return (
    <Router>
      <Navbar />
      <Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/estudiantes" element={<Estudiantes />} />
          <Route path="/tareas" element={<Tareas />} />
        </Routes>
      </Main>
    </Router>
  );
}

export default App;
