// export default function Reservations() {
//   return <h2>Réservations</h2>;
// }

const { id } = useParams();
const navigate = useNavigate();
const [erreur, setErreur] = useState(null);
const [envoi, setEnvoi] = useState(false);

export default async function reserver() {
  const [criteres, setCriteres] = useState({
    dateArrivee: "",
    dateDepart: "",
    nbPersonnes: "",
    demandeSpeciale: "",
  });

  setEnvoi(true);
  try {
    const reponse = await fetch(`${API}/reservations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer
${jeton()}`,
      },
      body: JSON.stringify({
        chambreId: Number(id),
        dateArrivee: criteres.dateArrivee,
        dateDepart: criteres.dateDepart,
        nbPersonnes: Number(criteres.nbPersonnes),
        demandeSpeciale: criteres.demandeSpeciale || undefined,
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
<>
  <form>
    <input
      type="number"
      name="nbPersonnes"
      value={criteres.nbPersonnes}
      min="1"
      required
    />
    <input
      type="date"
      name="dateArrivee"
      value={criteres.dateArrivee}
      required
    />
    <input type="date" name="dateDepart" value={criteres.dateDepart} required />
    <input
      type="text"
      name="demandeSpeciale"
      value={criteres.demandeSpeciale}
      placeholder="Demande spéciale (facultatif)"
    />
    <button type="submit" onClick={reserver} disabled={envoi}>
      Confirmer la réservation
    </button>
  </form>
  ;
</>;
