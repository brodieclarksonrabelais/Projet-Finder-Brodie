import type { Chambre } from "../types";

interface Props {
  chambres: Chambre[];
  onChoix: (chambre: Chambre) => void;
  selection: Chambre | null;
}

export default function ListeChambres({ chambres, onChoix, selection }: Props) {
  if (chambres.length === 0) {
    return <p>Aucune chambre</p>;
  }
  return (
    <ul className="grille-chambres">
      {chambres.map((c) => (
        <li
          key={c.id}
          onClick={() => onChoix(c)}
          className={`chambre-item ${selection?.id === c.id ? "selectionnee" : ""}`}
        >
          <span className="numero-chambre">
            {c.hotel?.nom} - Chambre {c.numero} : {c.prixNuit} €
          </span>
        </li>
      ))}
    </ul>
  );
}
