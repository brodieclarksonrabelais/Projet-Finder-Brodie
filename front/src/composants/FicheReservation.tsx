import type { Reservation } from "../types";

export default function FicheReservation({ reservation }: { reservation: Reservation }) {
  return (
    <article className="carte">
      <h2>Réservation n°{reservation.id}</h2>
      <p>Chambre n°{reservation.chambre?.numero || reservation.chambreId}</p>
      <p>
        Date d'arrivée:{" "}
        {new Date(reservation.dateArrivee).toLocaleDateString("fr-FR")}
      </p>
      <p>
        Date de départ:{" "}
        {new Date(reservation.dateDepart).toLocaleDateString("fr-FR")}
      </p>
      <p>Statut: {reservation.statut}</p>
      <p>
        Demande spéciale:{" "}
        {reservation.demandeSpeciale || "Aucune demande spéciale"}
      </p>
    </article>
  );
}
