import { useEffect, useState } from "react";
import { API } from "../config";
import { jeton } from "../auth";
import FicheReservation from "../composants/FicheReservation";
import type { Reservation } from "../types";

export default function MesReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const [version, setVersion] = useState(0);
  const annulable = (statut: string) =>
    statut === "en_attente" || statut === "confirmee";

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
      .catch((e: Error) => {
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

  async function annuler(id: number) {
    console.log("1. Fonction annuler appelée pour l'ID :", id);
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
    }
  }

  return (
    <div>
      <h1>Mes réservations</h1>

      {chargement && <p>Chargement…</p>}
      {erreur && <p role="alert">{erreur}</p>}

      {reservations.length === 0 && (
        <p>Aucune réservation trouvée.</p>
      )}
      {reservations.length > 0 && (
        reservations.map((r) => (
          <FicheReservation key={r.id} reservation={r}>
            {annulable(r.statut) && (
              <button type="button" onClick={() => annuler(r.id)}>
                Annuler
              </button>
            )}
          </FicheReservation>
        ))
      )}
    </div>
  );
}
