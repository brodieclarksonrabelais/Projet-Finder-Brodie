import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { API } from "../config";
import { Link } from "react-router-dom";
import ListeChambres from "../composants/ListeChambres";
import FicheChambre from "../composants/FicheChambre";
import FicheHotel from "../composants/FicheHotel";
import type { Chambre, Hotel } from "../types";
import type { Criteres } from "../types";

const CRITERES_VIDES: Criteres = {
  hotel: "",
  dateDebut: "",
  dateFin: "",
  capacite: "",
  prixMax: "",
  categorie: "",
};

// Correspondance nom du champ du formulaire -> nom du paramètre attendu par l'API.
// Sans ce mapping, le backend ignore silencieusement dateDebut/dateFin.
const CLE_API: Record<keyof Criteres, string> = {
  hotel: "hotel",
  dateDebut: "date_debut",
  dateFin: "date_fin",
  capacite: "capacite",
  prixMax: "prixMax",
  categorie: "categorie",
};

// Un champ vide ne part pas : sinon l'API filtrerait sur une chaîne vide.
// encodeURIComponent protège espaces et accents dans l'URL.
function construireQuery(criteres: Criteres) {
  return Object.entries(criteres)
    .filter(([, valeur]) => valeur !== "")
    .map(
      ([cle, valeur]) =>
        `${CLE_API[cle as keyof Criteres]}=${encodeURIComponent(valeur)}`,
    )
    .join("&");
}

export default function Recherche() {
  const [criteres, setCriteres] = useState<Criteres>(CRITERES_VIDES);
  const [valides, setValides] = useState<Criteres>(CRITERES_VIDES);
  const [version, setVersion] = useState(0);

  const [chambres, setChambres] = useState<Chambre[]>([]);
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [enChargement, setEnChargement] = useState(true);
  const [erreurChambres, setErreurChambres] = useState<string | null>(null);
  const [erreurHotel, setErreurHotel] = useState<string | null>(null);

  const [selection, setSelection] = useState<Chambre | null>(null);
  const [page, setPage] = useState(1);

  // Appel des chambres : au montage (critères vides = tout), puis à chaque soumission
  useEffect(() => {
    let annule = false;
    const q = construireQuery(valides);
    const url = `${API}/chambres${q ? "?" + q : ""}`;

    fetch(url)
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
        return reponse.json();
      })
      .then((data) => {
        if (!annule) setChambres(data);
      })
      .catch((err: Error) => {
        if (!annule) {
          console.error("[Recherche] GET", url, "→", err.message);
          setErreurChambres("Service indisponible, réessayez plus tard.");
        }
      })
      .finally(() => {
        if (!annule) setEnChargement(false);
      });

    return () => {
      annule = true;
    };
  }, [valides, version]);

  // Fiche de l'hôtel : seulement si le critère hotel est renseigné
  useEffect(() => {
    if (valides.hotel === "") {
      setHotel(null);
      setErreurHotel(null);
      return;
    }
    let annule = false;
    const url = `${API}/hotels/${encodeURIComponent(valides.hotel)}`;

    fetch(url)
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
        return reponse.json();
      })
      .then((data) => {
        if (!annule) setHotel(data);
      })
      .catch((err: Error) => {
        if (!annule) {
          console.error("[Recherche] GET", url, "→", err.message);
          setHotel(null);
          setErreurHotel("Hôtel introuvable ou service indisponible.");
        }
      });

    return () => {
      annule = true;
    };
  }, [valides.hotel, version]);

  function modifier(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setCriteres((c) => ({ ...c, [name]: value }));
  }

  function rechercher(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Tout ce qui découle du clic se pose ici, pas dans les effets.
    setEnChargement(true);
    setErreurChambres(null);
    setErreurHotel(null);
    setSelection(null);
    setHotel(null);
    setPage(1);
    setValides(criteres);
    setVersion((v) => v + 1);
  }

  const totalPages = Math.ceil(chambres.length / 10);

  return (
    <>
      <form onSubmit={rechercher}>
        <input
          type="number"
          name="hotel"
          value={criteres.hotel}
          onChange={modifier}
          placeholder="Hôtel (id)"
          min="1"
        />
        <input
          type="date"
          name="dateDebut"
          value={criteres.dateDebut}
          min={new Date().toLocaleDateString("sv-SE")}
          onChange={(e) => {
            const fin = e.target.valueAsDate; // la date saisie, ou null si vide
            fin?.setUTCDate(fin.getUTCDate() + 1); // + 1 jour
            setCriteres({
              ...criteres,
              dateDebut: e.target.value,
              dateFin: fin ? fin.toISOString().slice(0, 10) : "",
            });
          }}
        />
        <input
          type="date"
          name="dateFin"
          value={criteres.dateFin}
          min={criteres.dateDebut || undefined}
          onChange={modifier}
        />
        <input
          type="number"
          name="capacite"
          value={criteres.capacite}
          onChange={modifier}
          placeholder="Capacité"
          min="1"
        />
        <input
          type="number"
          name="prixMax"
          value={criteres.prixMax}
          onChange={modifier}
          placeholder="Prix max (€)"
          min="0"
        />
        <select name="categorie" value={criteres.categorie} onChange={modifier}>
          <option value="">Toutes catégories</option>
          <option value="simple">Simple</option>
          <option value="double">Double</option>
          <option value="familiale">Familiale</option>
          <option value="suite">Suite</option>
        </select>
        <button type="submit" disabled={enChargement}>
          Rechercher
        </button>
      </form>

      {erreurHotel && <p role="alert">{erreurHotel}</p>}
      {hotel && <FicheHotel hotel={hotel} />}

      {enChargement && <p>Chargement...</p>}
      {erreurChambres && <p role="alert">{erreurChambres}</p>}

      {!enChargement && !erreurChambres && (
        <>
          <p>Nombre de chambres : {chambres.length}</p>
          <ListeChambres
            chambres={chambres.slice((page - 1) * 10, page * 10)}
            onChoix={setSelection}
            selection={selection}
          />

          {totalPages > 1 && (
            <div>
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                Précédent
              </button>{" "}
              Page {page}/{totalPages}{" "}
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
              >
                Suivant
              </button>
            </div>
          )}
        </>
      )}

      {selection && (
        <>
          <FicheChambre chambre={selection} />
          <div className="actions-chambre">
            <Link to={`/reservations/${selection.id}`}>Réserver</Link>{" "}
            <button onClick={() => setSelection(null)}>Fermer la fiche</button>
          </div>
        </>
      )}
    </>
  );
}
