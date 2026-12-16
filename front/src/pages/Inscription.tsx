import { useState } from "react";
import type { FormEvent } from "react";
import { API } from "../config";

export default function Inscription() {
  const [newCompte, setNewCompte] = useState({
    email: "",
    motDePasseClair: "",
    nom: "",
    prenom: "",
    telephone: "",
    note: "",
  });
  const [succes, setSucces] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur(null);

    // Les champs facultatifs laissés vides ne sont pas envoyés
    // (JSON.stringify ignore les valeurs undefined)
    const donnees = {
      ...newCompte,
      note: newCompte.note || undefined,
    };

    try {
      const r = await fetch(`${API}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(donnees),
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
            required
            value={newCompte.email}
            onChange={(e) =>
              setNewCompte({ ...newCompte, email: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="Mot de passe"
            required
            value={newCompte.motDePasseClair}
            onChange={(e) =>
              setNewCompte({ ...newCompte, motDePasseClair: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Nom"
            required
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
          <input
            type="tel"
            placeholder="Téléphone"
            value={newCompte.telephone}
            onChange={(e) =>
              setNewCompte({ ...newCompte, telephone: e.target.value })
            }
          />
          <button type="submit">S'inscrire</button>
        </form>
      )}
    </div>
  );
}
