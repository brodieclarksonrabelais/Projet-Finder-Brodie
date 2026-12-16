import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API } from "../config";
import { jeton } from "../auth";
import FicheChambre from "../composants/FicheChambre";
import type { Chambre } from "../types";

const FORM_VIDE = {
  dateArrivee: "",
  dateDepart: "",
  nbPersonnes: "",
  demandeSpeciale: "",
};

export default function Reservation() {
  const { id } = useParams() as { id: string };
  const navigate = useNavigate();

  const [chambre, setChambre] = useState<Chambre | null>(null);
  const [enChargement, setEnChargement] = useState(true);
  const [erreurChambre, setErreurChambre] = useState<string | null>(null);

  const [form, setForm] = useState(FORM_VIDE);
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    let annule = false;

    fetch(`${API}/chambres/${encodeURIComponent(id)}`)
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`); // un 404 devient une erreur
        return reponse.json();
      })
      .then((data) => {
        if (!annule) setChambre(data);
      })
      .catch(() => {
        if (!annule)
          setErreurChambre("Chambre introuvable ou service indisponible.");
      })
      .finally(() => {
        if (!annule) setEnChargement(false);
      });

    return () => {
      annule = true;
    };
  }, [id]);

  function lendemain(date: string) {
    const d = new Date(date);
    d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10);
  }

  function modifier(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function modifierArrivee(e: ChangeEvent<HTMLInputElement>) {
    const dateArrivee = e.target.value;
    setForm((f) => ({
      ...f,
      dateArrivee,
      dateDepart:
        dateArrivee && f.dateDepart <= dateArrivee
          ? lendemain(dateArrivee)
          : f.dateDepart,
    }));
  }

  async function reserver(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEnvoi(true);
    setErreur(null);
    try {
      const reponse = await fetch(`${API}/reservations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jeton()}`,
        },
        body: JSON.stringify({
          chambreId: Number(id),
          dateArrivee: form.dateArrivee,
          dateDepart: form.dateDepart,
          nbPersonnes: Number(form.nbPersonnes),
          demandeSpeciale: form.demandeSpeciale || null,
        }),
      });
      if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
      navigate("/mes-reservations");
    } catch {
      setErreur("Réservation refusée.");
    } finally {
      setEnvoi(false);
    }
  }

  if (enChargement) return <p>Chargement...</p>;
  if (erreurChambre || !chambre) return <p role="alert">{erreurChambre}</p>;

  return (
    <>
      <FicheChambre chambre={chambre} />

      <form onSubmit={reserver}>
        <input
          type="date"
          name="dateArrivee"
          min={new Date().toLocaleDateString("sv-SE")}
          value={form.dateArrivee}
          onChange={modifierArrivee}
          required
        />
        <input
          type="date"
          name="dateDepart"
          value={form.dateDepart}
          onChange={modifier}
          min={form.dateArrivee || undefined}
          required
        />
        <input
          type="number"
          name="nbPersonnes"
          value={form.nbPersonnes}
          onChange={modifier}
          placeholder="Nombre de personnes"
          min="1"
          max={chambre.capacite}
          required
        />
        <textarea
          name="demandeSpeciale"
          value={form.demandeSpeciale}
          cols={150}
          rows={5}
          onChange={modifier}
          placeholder="Demande spéciale (facultatif)"
        />

        {erreur && <p role="alert">{erreur}</p>}

        <button type="submit" disabled={envoi}>
          Réserver
        </button>
      </form>
    </>
  );
}
