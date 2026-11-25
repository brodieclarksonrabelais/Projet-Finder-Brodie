export default function Connexion() {
  useEffect(() => {
    let annule = false;
    fetch(`http://localhost:3000/livres?auteur=${encodeURIComponent(critere)}`);
    // … les .then / .catch / .finally de CatalogueLivres, avec le
    test`annule`;
    return () => {
      annule = true;
    };
  }, [critere]);
  const rechercher = (e) => {
    e.preventDefault();
    if (auteur === critere) return;
    setEnChargement(true);
    setErreur(null);
    setCritere(auteur);
  };
  return (
    <>
      <form onSubmit={rechercher}>
        <input
          value={auteur}
          onChange={(e) => setAuteur(e.target.value)}
          placeholder="Auteur"
        />
        <button type="submit">Rechercher</button>
      </form>
      {enChargement && <p>Recherche en cours...</p>}
      {erreur && <p>Erreur : {erreur}</p>}
      {!enChargement && !erreur && <ListeLivres livres={livres} />}
    </>
  );
}
