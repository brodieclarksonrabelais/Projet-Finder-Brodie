import { useEffect, useState } from "react";
import { API } from "../config";
import { jeton } from "../auth";
import FicheReservation from "../composants/FicheReservation";

export default function MesReservations() {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    fetch(`${API}/reservations/mine`, {
      headers: { Authorization: `Bearer ${jeton()}` },
    })
      .then((response) => response.json())
      .then((data) => setReservations(data));
  }, []);

  return (
    <div>
      <h1>Mes réservations</h1>
      {reservations.map((r) => (
        <FicheReservation key={r.id} reservation={r} />
      ))}
    </div>
  );
}
