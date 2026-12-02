export default function ListeChambres({ chambres, onChoix }) {
  if (chambres.length === 0) {
    return <p>Aucune chambre</p>;
  }
  return (
    <ul className="grille-chambres">
      {chambres.map((c) => (
        <li key={c.id} onClick={() => onChoix(c)}>
          Hôtel {c.hotelId} - Chambre {c.numero}
        </li>
      ))}
    </ul>
  );
}
