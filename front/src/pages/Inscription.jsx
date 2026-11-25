import { useState } from "react";
import { API } from "../config";

export default function Inscription() {
  const [newCompte, setNewCompte] = useState({
    email: "",
    motDePasseClair: "", // ← nom attendu par le backend
    nom: "",
    prenom: "",
  });
  const [succes, setSucces] = useState(false);
  const [erreur, setErreur] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErreur(null);

    try {
      const r = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCompte),
      });

      if (!r.ok) throw new Error(`HTTP ${r.status}`);

      setSucces(true);
    } catch (err) {
      setErreur(err.message);
    }
  }

  return (
    <div>
      <h1>Inscription</h1>

      {erreur && <p style={{ color: "red" }}>Erreur : {erreur}</p>}

      {succes ? (
        <p>Votre compte a été créé avec succès !</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={newCompte.email}
            onChange={(e) =>
              setNewCompte({ ...newCompte, email: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={newCompte.motDePasseClair}
            onChange={(e) =>
              setNewCompte({ ...newCompte, motDePasseClair: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Nom"
            value={newCompte.nom}
            onChange={(e) =>
              setNewCompte({ ...newCompte, nom: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Prénom"
            value={newCompte.prenom}
            onChange={(e) =>
              setNewCompte({ ...newCompte, prenom: e.target.value })
            }
          />
          <button type="submit">S'inscrire</button>
        </form>
      )}
    </div>
  );
}
