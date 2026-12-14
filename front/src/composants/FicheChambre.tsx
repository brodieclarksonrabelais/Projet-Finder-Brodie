import type { Chambre } from "../types";

export default function FicheChambre({ chambre }: { chambre: Chambre }) {
  return (
    <article className="carte">
      <h2>Chambre {chambre.numero}</h2>
      <p>Hôtel {chambre.hotel?.nom}</p>
      <p>Catégorie: {chambre.categorie}</p>
      <p>Capacité: {chambre.capacite}</p>
      <p>Prix par nuit: {chambre.prixNuit} €</p>
      <p>Description: {chambre.description}</p>
      <p>Étage: {chambre.etage}</p>
    </article>
  );
}
