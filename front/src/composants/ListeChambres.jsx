export default function ListeChambres({ chambres, onChoix, selection }) {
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
            Hôtel {c.hotelId} - Chambre {c.numero}
          </span>
        </li>
      ))}
    </ul>
  );
}
