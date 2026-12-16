// App.jsx: Componente raíz con rutas
import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { stop as stopAudio } from "./lib/player";
import Home from "./screens/Home";
import Phrases from "./screens/Phrases";
import Study from "./screens/Study";
import Tricks from "./screens/Tricks";
import ConversationCourse from "./screens/ConversationCourse";
import Exam from "./screens/Exam";
import Favorites from "./screens/Favorites";
import Path from "./screens/Path";
import Talk from "./screens/Talk";
import Songs from "./screens/Songs";
import SongPractice from "./screens/SongPractice";
import { FavoritesProvider } from "./context/FavoritesContext";
import { ProgressProvider } from "./context/ProgressContext";

// Al cambiar de pantalla se corta cualquier audio que esté sonando
function StopAudioOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => stopAudio, [pathname]);
  return null;
}

export default function App() {
  return (
    <ProgressProvider>
      <FavoritesProvider>
        <Router>
          <StopAudioOnNavigate />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ruta" element={<Path />} />
            <Route path="/hablar" element={<Talk />} />
            <Route path="/canciones" element={<Songs />} />
            <Route path="/canciones/:id" element={<SongPractice />} />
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
