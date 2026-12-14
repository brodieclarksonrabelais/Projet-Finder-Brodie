import { useState } from "react";
import "./App.css";
import { CLE, jeton } from "./auth";
import RouteProtegee from "./RouteProtegee";
import Recherche from "./pages/Recherche";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import Accueil from "./pages/Accueil";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import Reservations from "./pages/Reservations";
import MesReservations from "./pages/MesReservations";
import PageIntrouvable from "./pages/PageIntrouvable";

export default function App() {
  const [connexion, setConnexion] = useState<string | null>(null);

  const supprimerJeton = () => {
    sessionStorage.removeItem(CLE);
    setConnexion(null);
  };

  return (
    <>
      <h1>Finder</h1>
      <BrowserRouter>
        <nav>
          <Link to="/accueil">Accueil</Link>
          <br />
          <br />
          <Link to="/recherche">Recherche</Link>
          <br />
          {!connexion && <Link to="/inscription">Inscription</Link>}
          <br />
          <Link to="/mes-reservations">Mes réservations</Link>
          <br />
          {connexion ? (
            <button onClick={supprimerJeton}>Déconnexion</button>
          ) : (
            <Link to="/connexion">Connexion</Link>
          )}
        </nav>

        <Routes>
          <Route
            path="/connexion"
            element={<Connexion onConnexion={() => setConnexion(jeton())} />}
          />
          <Route path="/" element={<Navigate to="/accueil" replace />} />
          <Route path="/accueil" element={<Accueil />} />
          <Route path="/recherche" element={<Recherche />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route
            path="/reservations/:id"
            element={
              <RouteProtegee>
                <Reservations />
              </RouteProtegee>
            }
          />
          <Route
            path="/mes-reservations"
            element={
              <RouteProtegee>
                <MesReservations />
              </RouteProtegee>
            }
          />
          <Route path="*" element={<PageIntrouvable />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
