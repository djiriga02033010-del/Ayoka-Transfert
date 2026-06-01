# EXPERT.24 — Plateforme de Services Télécoms & Mobile Money

> **"Vos services télécoms et Mobile Money en quelques clics."**

---

## 🚀 Présentation

**EXPERT.24** est une plateforme web complète permettant aux clients d'effectuer des achats de services télécoms (pass internet, unités d'appel, SMS) et des opérations Mobile Money (transferts inter-opérateurs), le tout géré par un réseau de partenaires certifiés et supervisé par des administrateurs.

---

## ✅ Fonctionnalités implémentées

### 🏠 Page d'accueil (`index.html`)
- Hero animé avec mockup téléphone
- Bannière promotionnelle
- Section Services (6 cartes interactives)
- Section Opérateurs (Orange, MTN, Moov, Wave)
- Section "Comment ça marche ?" (4 étapes)
- Section "Pourquoi EXPERT.24" avec statistiques
- Témoignages clients
- Formulaire de contact
- Footer complet avec liens et réseaux sociaux
- Scroll to top, compteurs animés, scroll marquee

### 🔐 Authentification
- **Connexion** (`login.html`) : email ou téléphone + mot de passe
- **Inscription** (`register.html`) : formulaire complet + indicateur de sécurité
- Redirection automatique selon le rôle (client → client.html, partenaire → partenaire.html, admin → admin.html)
- Sessions gérées via localStorage

### 👤 Espace Client (`client.html`)
- Tableau de bord : stats (commandes, tickets)
- Accès rapides (Internet, Appel, Transfert, Support)
- Historique des commandes avec filtres (statut, opérateur, recherche)
- Détail commande + suivi du statut en timeline
- Réclamations / tickets (création, suivi)
- Notifications (lecture, marquage)
- Profil : modification infos + mot de passe

### 📦 Module Commande (`commander.html`)
- Wizard en 5 étapes : Opérateur → Service → Produit → Bénéficiaire → Paiement
- Indicateur de progression
- Calcul automatique des frais (3%)
- Récapitulatif avant paiement
- Paiement Wave (lien dynamique) ou numéro opérateur
- Confirmation avec référence de transaction + capture d'écran
- Page de succès avec redirection

### 💸 Module Transfert (`transfert.html`)
- Wizard en 4 étapes : Source → Destination → Détails → Paiement
- 9 routes inter-opérateurs (Orange, MTN, Moov, Wave)
- Frais 2-3% selon route
- Affichage dynamique de la route sélectionnée
- Paiement Wave ou numéro opérateur
- Confirmation et page de succès

### 🤝 Espace Partenaire (`partenaire.html`)
- Dashboard : stats (commandes à traiter, revenus, solde)
- Portefeuille avec solde disponible / en attente
- Commandes assignées avec tabs : À traiter / Terminées / Toutes
- Modal de traitement : référence d'exécution + commentaire
- Gestion des commissions par opérateur
- Historique complet
- Demande de retrait
- Profil et sécurité

### 🛠️ Panneau Administration (`admin.html`)
- KPIs : commandes, clients, partenaires, chiffre d'affaires
- Graphiques Chart.js : statuts (donut), opérateurs (bar), revenus, top produits
- Gestion des commandes : filtre + affectation + validation/rejet
- Gestion des paiements : validation/rejet
- Gestion des tickets : réponse + clôture
- Gestion des opérateurs
- Gestion des produits : CRUD complet
- Gestion des clients : liste + bloquer
- Gestion des partenaires : ajouter + suspendre
- Statistiques avancées (graphiques)
- Journal des opérations

---

## 🔑 Comptes de démonstration

| Rôle | Email | Mot de passe | Redirection |
|------|-------|--------------|-------------|
| **Client** | `ibrahim@email.com` | `demo123` | `/client.html` |
| **Client** | `aissatou@email.com` | `demo123` | `/client.html` |
| **Partenaire** | `mamadou@partner.com` | `partner123` | `/partenaire.html` |
| **Partenaire** | `fatima@partner.com` | `partner123` | `/partenaire.html` |
| **Administrateur** | `admin@expert24.ci` | `admin2024!` | `/admin.html` |

---

## 📂 Structure des fichiers

```
/
├── index.html          # Page d'accueil publique
├── login.html          # Page de connexion
├── register.html       # Page d'inscription
├── client.html         # Espace client (tableau de bord)
├── commander.html      # Module commande (wizard 5 étapes)
├── transfert.html      # Module transfert d'argent
├── partenaire.html     # Espace partenaire
├── admin.html          # Panneau d'administration
├── css/
│   └── style.css       # Styles principaux + variables CSS
├── js/
│   └── app.js          # JavaScript global (Auth, Toast, Modal, modules)
└── README.md
```

---

## 🎨 Charte graphique

| Couleur | Hex | Usage |
|---------|-----|-------|
| **Orange** | `#FF6B00` | Couleur principale, boutons, accents |
| **Blanc** | `#FFFFFF` | Fonds, cartes |
| **Noir/Sombre** | `#1a1a1a` | Header, sidebar, textes |

---

## 📊 Modèles de données (Tables)

### `utilisateurs`
| Champ | Type | Description |
|-------|------|-------------|
| id | text | Identifiant unique |
| prenom, nom | text | Identité |
| tel, email | text | Contact |
| password | text | Mot de passe |
| role | text | client / partner / admin |
| status | text | actif / bloque |

### `commandes`
| Champ | Type | Description |
|-------|------|-------------|
| id | text | N° commande (CMD...) |
| client_id | text | Référence client |
| operateur | text | orange / mtn / moov / wave |
| famille | text | internet / appel / sms / momo / transfert |
| produit | text | Nom du produit |
| beneficiaire | text | Numéro du destinataire |
| montant | number | Prix HT |
| frais | number | Frais 3% |
| total | number | Montant total |
| status | text | Statut de la commande |
| partenaire_id | text | Partenaire assigné |

### `produits`
Catalogue des 17 produits pré-chargés (pass internet, crédits appel, SMS, transfert).

### `partenaires`
Informations des agents/revendeurs avec solde et type de service.

### `tickets`
Réclamations clients avec catégorie, statut et réponse admin.

### `notifications`
Alertes automatiques pour clients et partenaires.

---

## 💳 Paiements supportés

| Opérateur | Méthode | Détails |
|-----------|---------|---------|
| **Wave** | Lien dynamique | `https://pay.wave.com/m/M_ci_ad84GArpQgZm/c/ci/?amount=MONTANT` |
| **Orange Money** | Numéro affichage | +225 07 00 00 00 01 |
| **MTN Money** | Numéro affichage | +225 05 00 00 00 02 |
| **Moov Money** | Numéro affichage | +225 01 00 00 00 03 |

---

## 🔄 Workflow d'une commande

```
Client → Commande → Paiement → [Validation Admin] → [Affectation Partenaire]
                                                              ↓
                               Client ← Confirmation ← [Exécution Partenaire]
```

### Statuts de commande
`draft` → `pending` → `paid` → `assigned` → `processing` → `validating` → `done`
                                                                          → `rejected`
                                                                          → `cancelled`

---

## 🚧 Fonctionnalités non implémentées (évolutions futures)

- [ ] Backend PHP Laravel + base MySQL
- [ ] API Orange Money, MTN Money, Moov Money (automatisation)
- [ ] Notifications WhatsApp et SMS automatiques
- [ ] Application Android et iOS
- [ ] Affectation automatique des commandes aux partenaires
- [ ] Programme de fidélité et parrainage
- [ ] Double authentification admin (OTP)
- [ ] Tableau de bord analytics avancé avec export PDF/Excel
- [ ] Assistant IA de support client
- [ ] Sauvegarde automatique des données

---

## 🏗️ Technologies utilisées

| Catégorie | Technologie |
|-----------|-------------|
| **HTML/CSS** | HTML5, CSS3 (Variables CSS, Flexbox, Grid) |
| **JavaScript** | Vanilla JS ES6+ |
| **Icons** | Font Awesome 6.4 |
| **Fonts** | Google Fonts (Inter) |
| **Charts** | Chart.js (admin) |
| **Data** | RESTful Table API (Genspark) |

---

## 📱 Compatibilité

- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Tablette
- ✅ Mobile Android
- ✅ Mobile iPhone (iOS Safari)

---

## 📌 Prochaines étapes recommandées

1. **Connecter le backend Laravel** pour la persistance réelle des données
2. **Intégrer l'API Wave** (déjà pré-configurée dans les liens)
3. **Configurer les notifications WhatsApp** (Twilio ou 360dialog)
4. **Ajouter la 2FA** pour l'administrateur
5. **Déployer sur Nginx/Apache** avec certificat HTTPS

---

*EXPERT.24 — © 2024 — Abidjan, Côte d'Ivoire*
