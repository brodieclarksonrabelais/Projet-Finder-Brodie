import { useEffect, useState } from "react";
import { API } from "../config";
import { jeton } from "../auth";
import FicheReservation from "../composants/FicheReservation";

export default function MesReservations() {
  const [reservations, setReservations] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [version, setVersion] = useState(0);
  const [enCours, setEnCours] = useState(null);

  useEffect(() => {
    let annule = false;

    fetch(`${API}/reservations/mine`, {
      headers: { Authorization: `Bearer ${jeton()}` },
    })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!annule) setReservations(Array.isArray(data) ? data : []);
      })
      .catch((e) => {
        if (!annule) setErreur(e.message);
      })
      .finally(() => {
        if (!annule) setChargement(false);
      });

    return () => {
      annule = true;
    };
  }, [version]);

  const recharger = () => {
    setChargement(true);
    setErreur(null);
    setVersion((v) => v + 1);
  };

  async function annuler(id) {
    setEnCours(id);
    try {
      const reponse = await fetch(`${API}/reservations/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${jeton()}` },
      });

      if (!reponse.ok) {
        setErreur("Annulation refusée.");
        setVersion((v) => v + 1);
        return;
      }

      recharger();
    } catch {
      setErreur("Service indisponible, réessayez plus tard.");
    } finally {
      setEnCours(null);
    }
  }

  return (
    <div>
      <h1>Mes réservations</h1>

      {chargement && <p className="chargement">Chargement…</p>}
      {erreur && <p role="alert">{erreur}</p>}

      <div className="liste-reservations">
        {reservations.map((r) => (
          <FicheReservation
            key={r.id}
            reservation={r}
            onAnnuler={annuler}
            annulationEnCours={enCours === r.id}
          />
        ))}
      </div>
    </div>
  );
}
