import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../config";
import { setJeton } from "../auth";

export default function Connexion({
  onConnexion,
}: {
  onConnexion: () => void;
}) {
  const [email, setEmail] = useState("");
  const [motDePasseClair, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [afficherMdp, setAfficherMdp] = useState(false);

  const navigate = useNavigate();

  async function seConnecter(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur(null);

    try {
      const reponse = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, motDePasseClair }),
      });

      if (!reponse.ok) {
        throw new Error("Identifiants invalides");
      }

      const { token } = (await reponse.json()) as { token: string };
      setJeton(token);
      onConnexion();
      navigate("/accueil");
    } catch {
      setErreur("L'email ou le mot de passe incorrect.");
    }
  }

  return (
    <div>
      <h2>Connexion</h2>

      <form onSubmit={seConnecter} className="space-y-5">
        <div>
          <p>Email :</p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="example@email.com"
          />
        </div>

        <div>
          <p>Mot de passe :</p>
          <div className="champ-mdp">
            <input
              type={afficherMdp ? "text" : "password"}
              value={motDePasseClair}
              onChange={(e) => setMotDePasse(e.target.value)}
              required
              placeholder="mot de passe"
            />
            <button type="button" onClick={() => setAfficherMdp(!afficherMdp)}>
              {afficherMdp ? "Masquer" : "Afficher"}
            </button>
          </div>
        </div>

        <button type="submit">Se connecter</button>
      </form>

      {erreur && <p role="alert">{erreur}</p>}
    </div>
  );
}
