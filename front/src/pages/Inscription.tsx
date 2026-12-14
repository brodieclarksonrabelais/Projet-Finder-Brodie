import { useState } from "react";
import type { FormEvent } from "react";
import { API } from "../config";

export default function Inscription() {
  const [newCompte, setNewCompte] = useState({
    email: "",
    motDePasseClair: "",
    nom: "",
    prenom: "",
  });
  const [succes, setSucces] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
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
    } catch (erreur) {
      setErreur(erreur instanceof Error ? erreur.message : String(erreur));
    }
  }

  return (
    <div>
      <h1>Inscription</h1>

      {erreur && <p>Erreur : {erreur}</p>}

      {succes ? (
        <p className="succes">Votre compte a été créé avec succès !</p>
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
