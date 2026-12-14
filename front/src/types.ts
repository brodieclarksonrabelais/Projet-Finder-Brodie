export interface Chambre {
  id: number;
  hotelId: number;
  hotel?: {
    nom: string;
  };
  numero: string;
  categorie: string;
  capacite: number;
  prixNuit: number;
  description: string;
  disponible: boolean;
  etage: number;
}

export interface Hotel {
  id: number;
  nom: string;
  adresse: string;
  codePostal: string;
  ville: string;
  etoiles: number;
  telephone: string;
  email: string;
  gerant: string;
  description: string;
}

export interface Criteres {
  hotel: string;
  dateDebut: string;
  dateFin: string;
  capacite: string;
  prixMax: string;
  categorie: string;
}

export interface Reservation {
  id: number;
  chambreId: number;
  chambre?: Pick<Chambre, "numero">;
  dateArrivee: string;
  dateDepart: string;
  statut: string;
  demandeSpeciale: string | null;
}

export interface Utilisateur {
  id: number;
  email: string;
  nom: string;
  prenom: string;
}
