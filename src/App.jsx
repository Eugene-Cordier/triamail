import { BrowserRouter, Routes, Route } from "react-router-dom";

import Accueil from "./pages/Acceuil";
import Bibliotheque from "./pages/Bibliotheque";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/bibliotheque" element={<Bibliotheque />} />
      </Routes>
    </BrowserRouter>
  );
}
