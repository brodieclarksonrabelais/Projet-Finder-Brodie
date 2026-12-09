# 0002 - Rafraîchissement des données par le client

## Contexte

Un voyageur laisse sa page « Mes réservations » ouverte. Pendant ce temps,
l'hôtelier confirme ou refuse une de ses réservations (`PATCH /reservations/:id`).
Le statut change en base, mais l'écran du voyageur continue d'afficher l'ancien
statut.

La cause est simple : rien n'a redemandé les données. Le client tire, le serveur
ne pousse pas. La page n'appelle `GET /reservations/mine` qu'au montage du
composant et après une action du voyageur. Tant qu'aucun de ces deux événements
ne se produit, le state React garde les données reçues la dernière fois.

Le test d'acceptation TA-006 passe pourtant : dès que le voyageur revient sur
la page, le composant est monté de nouveau, l'effet s'exécute, la liste est
redemandée et le nouveau statut s'affiche.

## Décision

Le client redemande lui-même les données au moment où l'utilisateur agit :
au montage de la page, et après chaque action (annulation, réservation), y
compris après un refus de l'API, pour que l'écran reste cohérent avec l'état
réel du serveur.

Il n'y a pas de mécanisme de rafraîchissement automatique en arrière-plan.
C'est la première stratégie du chapitre.

## Alternatives écartées

- **Polling (appel périodique de `GET /reservations/mine`)** : écarté, car il
  génère des requêtes inutiles pour chaque voyageur connecté, même quand rien
  ne change, et le statut reste faux jusqu'au prochain tour.
- **Poussée par le serveur (WebSocket ou Server-Sent Events)** : écartée, car
  elle demande une connexion permanente et une infrastructure que l'API Express
  actuelle n'a pas, ce qui est disproportionné pour un changement de statut
  rare.
- **Bibliothèque de cache et de revalidation (type React Query)** : écartée,
  car elle ajoute une dépendance et un modèle à apprendre pour un besoin que
  deux appels `fetch` couvrent déjà.

## Conséquences

- Une page laissée ouverte peut afficher un statut périmé jusqu'au prochain
  retour sur la page ou à la prochaine action. Ce comportement est accepté.
- Le code reste simple : un `fetch` dans un `useEffect`, rappelé après chaque
  action.
- Si le besoin d'information en temps réel devient central, cette décision
  sera réexaminée et une nouvelle ADR la remplacera.
