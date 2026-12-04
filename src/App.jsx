// App.jsx: Componente raíz con rutas
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./screens/Home";
import Phrases from "./screens/Phrases";
import Study from "./screens/Study";
import Tricks from "./screens/Tricks";
import ConversationCourse from "./screens/ConversationCourse";
import Exam from "./screens/Exam";
import Favorites from "./screens/Favorites";
import Path from "./screens/Path";
import { FavoritesProvider } from "./context/FavoritesContext";
import { ProgressProvider } from "./context/ProgressContext";

export default function App() {
  return (
    <ProgressProvider>
      <FavoritesProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ruta" element={<Path />} />
            <Route path="/phrases" element={<Phrases />} />
            <Route path="/study" element={<Study />} />
            <Route path="/tricks" element={<Tricks />} />
            <Route path="/conversation-course" element={<ConversationCourse />} />
            <Route path="/exam" element={<Exam />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </Router>
      </FavoritesProvider>
    </ProgressProvider>
  );
}
