import { useState } from "react";
import "./App.css";
import { CLE, setJeton } from "./auth";
import FicheHotel from "./composants/FicheHotel";
import FicheChambre from "./composants/FicheChambre";
import ListeChambres from "./composants/ListeChambres";
import RouteProtegee from "./RouteProtegee";
import Recherche from "./pages/Recherche";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Accueil from "./pages/Accueil";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import Reservations from "./pages/Reservations";
import MesReservations from "./pages/MesReservations";

// interface Chambre {
//   id: number;
//   hotelId: number;
//   numero: string;
//   categorie: string;
//   capacite: number;
//   prixNuit: number;
//   description: string;
//   disponible: boolean;
//   etage: number;
// }

export default function App() {
  const [selection, setSelection] = useState(null);
  const [connexion, setConnexion] = useState(null);

  const newChambre = {
    id: 99,
    hotelId: 3,
    numero: "999",
    categorie: "Test",
    capacite: 2,
    prixNuit: 999,
    description: "Chambre de test",
    disponible: true,
    etage: 9,
  };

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
            element={
              <Connexion
                onConnexion={(e) => setConnexion(sessionStorage.getItem(CLE))}
              />
            }
          />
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
        </Routes>
      </BrowserRouter>
    </>
  );
}
