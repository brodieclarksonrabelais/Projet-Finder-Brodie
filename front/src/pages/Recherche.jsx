import { useEffect, useState } from "react";
import { API } from "../config";
import { Link } from "react-router-dom";
import ListeChambres from "../composants/ListeChambres";
import FicheChambre from "../composants/FicheChambre";
import FicheHotel from "../composants/FicheHotel";

const CRITERES_VIDES = {
  hotel: "",
  dateDebut: "",
  dateFin: "",
  capacite: "",
  prixMax: "",
  categorie: "",
};

// Un champ vide ne part pas : sinon l'API filtrerait sur une chaîne vide.
// encodeURIComponent protège espaces et accents dans l'URL.
function construireQuery(criteres) {
  return Object.entries(criteres)
    .filter(([, valeur]) => valeur !== "")
    .map(([cle, valeur]) => `${cle}=${encodeURIComponent(valeur)}`)
    .join("&");
}

export default function Recherche() {
  const [criteres, setCriteres] = useState(CRITERES_VIDES);
  const [valides, setValides] = useState(CRITERES_VIDES);
  const [version, setVersion] = useState(0);

  const [chambres, setChambres] = useState([]);
  const [hotel, setHotel] = useState(null);
  const [enChargement, setEnChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  const [selection, setSelection] = useState(null);

  // Appel des chambres : au montage (critères vides = tout), puis à chaque soumission
  useEffect(() => {
    let annule = false;
    const q = construireQuery(valides);

    fetch(`${API}/chambres${q ? "?" + q : ""}`)
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
        return reponse.json();
      })
      .then((data) => {
        if (!annule) setChambres(data);
      })
      .catch(() => {
        if (!annule) setErreur("Service indisponible, réessayez plus tard.");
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
    if (valides.hotel === "") return; // vide : rien n'est appelé
    let annule = false;

    fetch(`${API}/hotels/${encodeURIComponent(valides.hotel)}`)
      .then((reponse) => {
        if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`); // un 404 devient une erreur
        return reponse.json();
      })
      .then((data) => {
        if (!annule) setHotel(data);
      })
      .catch(() => {
        if (!annule) setErreur("Hôtel introuvable ou service indisponible.");
      });

    return () => {
      annule = true;
    };
  }, [valides.hotel, version]);

  function modifier(e) {
    const { name, value } = e.target;
    setCriteres((c) => ({ ...c, [name]: value }));
  }

  function rechercher(e) {
    e.preventDefault();
    // Ce qui découle du clic se pose dans le gestionnaire, pas dans l'effet
    setEnChargement(true);
    setErreur(null);
    setSelection(null);
    setHotel(null);
    setValides(criteres);
    setVersion((v) => v + 1);
  }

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
          onChange={modifier}
        />
        <input
          type="date"
          name="dateFin"
          value={criteres.dateFin}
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
        <button type="submit">Rechercher</button>
      </form>

      {/* Pas de sortie anticipée : le formulaire reste affiché pendant le chargement et après une erreur */}
      {enChargement && <p>Chargement...</p>}
      {erreur && <p role="alert">{erreur}</p>}

      {hotel && <FicheHotel hotel={hotel} />}

      {!enChargement && !erreur && (
        <>
          <p>Nombre de chambres : {chambres.length}</p>
          <ListeChambres
            chambres={chambres}
            onChoix={setSelection}
            selection={selection}
          />
        </>
      )}

      {selection && (
        <>
          <FicheChambre
            chambre={selection}
            onFermer={() => setSelection(null)}
          />
          <row>
            <Link to={`/reservations/${selection.id}`}>Réserver</Link>
            <button onClick={() => setSelection(null)}>Fermer la fiche</button>
          </row>
        </>
      )}
    </>
  );
}
