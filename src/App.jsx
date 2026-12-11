import { BrowserRouter, Routes, Route } from "react-router-dom";

import Accueil from "./pages/Acceuil";
import Bibliotheque from "./pages/Bibliotheque";
import Tarifs from "./pages/Tarifs";
import Devis from "./pages/Devis";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/bibliotheque" element={<Bibliotheque />} />
        <Route path="/tarifs" element={<Tarifs />} />
        <Route path="/devis" element={<Devis />} />
      </Routes>
    </BrowserRouter>
  );
}
