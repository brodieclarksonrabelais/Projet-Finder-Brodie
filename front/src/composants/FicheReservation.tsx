import type { ReactNode } from "react";
import type { Reservation } from "../types";

type Props = {
  reservation: Reservation;
  children?: ReactNode;
};

export default function FicheReservation({ reservation, children }: Props) {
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
      {children}
    </article>
  );
}
