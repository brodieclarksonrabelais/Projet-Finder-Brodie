import { useEffect, useState } from "react";
import { API } from "../config";
import { jeton } from "../auth";
import FicheReservation from "../composants/FicheReservation";
import type { Reservation } from "../types";

// Libellés affichés. Un statut absent de cette liste s'affiche tel quel.
const LIBELLES: Record<string, string> = {
  en_attente: "En attente",
  confirmee: "Confirmée",
  annulee: "Annulée",
};

// Statuts toujours proposés, même quand leur compteur est à 0.
const STATUTS_DE_BASE = ["en_attente", "confirmee"];

export default function MesReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const [version, setVersion] = useState(0);
  const [filtre, setFiltre] = useState("toutes");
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

  // Nombre de réservations pour chaque statut reçu de l'API.
  const compteurs: Record<string, number> = {};
  for (const r of reservations) {
    compteurs[r.statut] = (compteurs[r.statut] ?? 0) + 1;
  }

  const statuts = Array.from(
    new Set<string>([...STATUTS_DE_BASE, ...Object.keys(compteurs)]),
  );
  // Garde le bouton du filtre actif, même s'il ne reste plus rien dedans.
  if (filtre !== "toutes" && !statuts.includes(filtre)) statuts.push(filtre);

  const visibles =
    filtre === "toutes"
      ? reservations
      : reservations.filter((r) => r.statut === filtre);

  const boutonFiltre = (valeur: string, libelle: string, nombre: number) => (
    <button
      key={valeur}
      type="button"
      aria-pressed={filtre === valeur}
      onClick={() => setFiltre(valeur)}
      style={{ fontWeight: filtre === valeur ? "bold" : "normal" }}
    >
      {libelle} ({nombre})
    </button>
  );

  return (
    <div>
      <h1>Mes réservations</h1>

      {chargement && <p>Chargement…</p>}
      {erreur && <p role="alert">{erreur}</p>}

      {reservations.length > 0 && (
        <div
          role="group"
          aria-label="Filtrer par statut"
          style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
        >
          {boutonFiltre("toutes", "Toutes", reservations.length)}
          {statuts.map((s) =>
            boutonFiltre(s, LIBELLES[s] ?? s, compteurs[s] ?? 0),
          )}
        </div>
      )}

      {!chargement && !erreur && reservations.length === 0 && (
        <p>Aucune réservation trouvée.</p>
      )}
      {reservations.length > 0 && visibles.length === 0 && (
        <p>Aucune réservation avec ce statut.</p>
      )}

      {visibles.map((r) => (
        <FicheReservation key={r.id} reservation={r}>
          {annulable(r.statut) && (
            <button type="button" onClick={() => annuler(r.id)}>
              Annuler
            </button>
          )}
        </FicheReservation>
      ))}
    </div>
  );
}
