/* ===================================================
   MangaVerse — Logique principale (app.js)
   ===================================================

   POUR AJOUTER / MODIFIER UN MANGA :
   → Edite le tableau `mangas` ci-dessous.
   → Chaque objet représente une fiche manga.
   → Champs disponibles :
       id        : identifiant unique (entier)
       titre     : nom du manga (string)
       auteur    : nom de l'auteur (string)
       genre     : catégorie — "shonen" | "shojo" | "seinen" | "isekai" | "action" | "fantasy"
       prix      : prix en FCFA (entier)
       tomes     : nombre de tomes disponibles (entier)
       statut    : "En cours" | "Terminé" | "Pause"
       editeur   : maison d'édition (string)
       annee     : année de parution (entier)
       description : courte présentation (string)
       couverture: URL d'une image (string) — laisser "" pour un placeholder auto
       nouveau   : true si c'est une sortie récente, sinon false
*/

// ─── ① DONNÉES : MODIFIE CE TABLEAU POUR AJOUTER TES MANGAS ─────────────────

const mangas = [
  {
    id: 1,
    titre: "Demon Slayer",
    auteur: "Koyoharu Gotouge",
    genre: "shonen",
    prix: 3500,
    tomes: 23,
    statut: "Terminé",
    editeur: "Panini Manga",
    annee: 2016,
    description: "Tanjiro Kamado devient chasseur de démons après que sa famille a été massacrée par l'un d'eux, sa sœur Nezuko ayant survécu mais été transformée. Une épopée magnifique sur la famille et le sacrifice.",
    couverture: "https://covers.openlibrary.org/b/isbn/9781974700523-L.jpg",
    nouveau: false
  },
  {
    id: 2,
    titre: "Jujutsu Kaisen",
    auteur: "Gege Akutami",
    genre: "shonen",
    prix: 3800,
    tomes: 26,
    statut: "En cours",
    editeur: "Ki-oon",
    annee: 2018,
    description: "Yuji Itadori avale un doigt maudit et se retrouve possédé par le puissant fléau Sukuna. Il intègre l'école des sorciers pour apprendre à maîtriser ce pouvoir dévastateur.",
    couverture: "https://covers.openlibrary.org/b/isbn/9781974710027-L.jpg",
    nouveau: true
  },
  {
    id: 3,
    titre: "One Piece",
    auteur: "Eiichiro Oda",
    genre: "shonen",
    prix: 3200,
    tomes: 108,
    statut: "En cours",
    editeur: "Glénat",
    annee: 1997,
    description: "Monkey D. Luffy rêve de devenir Roi des Pirates et de trouver le trésor légendaire One Piece. Une aventure épique à travers les mers avec un équipage de pirates inoubliables.",
    couverture: "https://covers.openlibrary.org/b/isbn/9781569319017-L.jpg",
    nouveau: false
  },
  {
    id: 4,
    titre: "Vinland Saga",
    auteur: "Makoto Yukimura",
    genre: "seinen",
    prix: 4200,
    tomes: 27,
    statut: "En cours",
    editeur: "Kurokawa",
    annee: 2005,
    description: "Thorfinn, fils d'un guerrier légendaire, cherche à venger la mort de son père dans l'Angleterre viking du XIe siècle. Un récit intense sur la guerre, la paix et la rédemption.",
    couverture: "https://covers.openlibrary.org/b/isbn/9781612624204-L.jpg",
    nouveau: false
  },
  {
    id: 5,
    titre: "Spy × Family",
    auteur: "Tatsuya Endo",
    genre: "action",
    prix: 3600,
    tomes: 14,
    statut: "En cours",
    editeur: "Kazé Manga",
    annee: 2019,
    description: "Un espion, une tueuse et une petite fille télépathe forment une famille fictive. Chacun cache ses secrets mais tous apprennent à s'aimer. Humour, action et tendresse au programme.",
    couverture: "https://covers.openlibrary.org/b/isbn/9781974715466-L.jpg",
    nouveau: true
  },
  {
    id: 6,
    titre: "Berserk",
    auteur: "Kentaro Miura",
    genre: "seinen",
    prix: 4500,
    tomes: 41,
    statut: "En cours",
    editeur: "Glénat",
    annee: 1989,
    description: "Guts, mercenaire solitaire à l'épée titanesque, erre dans un monde sombre et brutal, hanté par des démons et animé par sa soif de vengeance contre Griffith. Un chef-d'œuvre du dark fantasy.",
    couverture: "https://covers.openlibrary.org/b/isbn/9781593070212-L.jpg",
    nouveau: false
  },
  {
    id: 7,
    titre: "Sword Art Online",
    auteur: "Reki Kawahara",
    genre: "isekai",
    prix: 3900,
    tomes: 27,
    statut: "En cours",
    editeur: "Ototo",
    annee: 2009,
    description: "Kirito est piégé dans un jeu de réalité virtuelle où mourir signifie mourir pour de vrai. Il doit atteindre le sommet du château Aincrad pour libérer tous les joueurs.",
    couverture: "https://covers.openlibrary.org/b/isbn/9780316259378-L.jpg",
    nouveau: false
  },
  {
    id: 8,
    titre: "Frieren",
    auteur: "Kanehito Yamada",
    genre: "fantasy",
    prix: 4000,
    tomes: 12,
    statut: "En cours",
    editeur: "Sakka",
    annee: 2020,
    description: "Frieren l'elfe, sorcière aux oreilles pointues, continue sa route des siècles après la victoire contre le Roi Démon. Une réflexion douce-amère sur le temps, la perte et ce que signifie vivre.",
    couverture: "https://covers.openlibrary.org/b/isbn/9781974725762-L.jpg",
    nouveau: true
  },
  {
    id: 9,
    titre: "Sailor Moon",
    auteur: "Naoko Takeuchi",
    genre: "shojo",
    prix: 3300,
    tomes: 18,
    statut: "Terminé",
    editeur: "Glénat",
    annee: 1991,
    description: "Usagi Tsukino est une collégienne ordinaire jusqu'à ce qu'elle découvre être la réincarnation de la Princesse Séléné. Elle devient Sailor Moon pour défendre la Terre contre les forces du mal.",
    couverture: "https://covers.openlibrary.org/b/isbn/9781892213150-L.jpg",
    nouveau: false
  },
  {
    id: 10,
    titre: "Re:Zero",
    auteur: "Tappei Nagatsuki",
    genre: "isekai",
    prix: 4100,
    tomes: 35,
    statut: "En cours",
    editeur: "Ototo",
    annee: 2014,
    description: "Subaru Natsuki est transporté dans un monde fantastique avec un seul pouvoir : revenir en arrière à sa mort. Il devra mourir encore et encore pour protéger ceux qu'il aime.",
    couverture: "https://covers.openlibrary.org/b/isbn/9780316315319-L.jpg",
    nouveau: false
  },
  {
    id: 11,
    titre: "Fullmetal Alchemist",
    auteur: "Hiromu Arakawa",
    genre: "action",
    prix: 3700,
    tomes: 27,
    statut: "Terminé",
    editeur: "Glénat",
    annee: 2001,
    description: "Edward et Alphonse Elric tentent de retrouver la Pierre Philosophale pour récupérer leurs corps perdus lors d'une transmutation alchimique interdite. Un classique absolu.",
    couverture: "https://covers.openlibrary.org/b/isbn/9781591169208-L.jpg",
    nouveau: false
  },
  {
    id: 12,
    titre: "Overlord",
    auteur: "Kugane Maruyama",
    genre: "isekai",
    prix: 4300,
    tomes: 15,
    statut: "En cours",
    editeur: "Ofelbe",
    annee: 2012,
    description: "Un joueur est coincé dans son jeu favori sous la forme de son avatar, un squelette liche tout-puissant. Il décide alors de conquérir ce nouveau monde en tant que Seigneur Ainz Ooal Gown.",
    couverture: "https://covers.openlibrary.org/b/isbn/9780316272247-L.jpg",
    nouveau: false
  }
];


// ─── ② ÉTAT GLOBAL ────────────────────────────────────────────────────────────

let panier   = [];           // articles dans le panier
let filtre   = 'tous';       // genre actif
let recherche = '';          // texte de recherche

// ─── ③ INITIALISATION ─────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderCatalogue();

  // Recherche en temps réel (touche Entrée ou bouton)
  const input = document.getElementById('searchInput');
  input.addEventListener('keyup', e => {
    if (e.key === 'Enter') filtrerMangas();
  });
});

// ─── ④ RENDU DU CATALOGUE ─────────────────────────────────────────────────────

function renderCatalogue() {
  const grille  = document.getElementById('mangaGrid');
  const noResult = document.getElementById('noResult');

  // Filtrage par genre + recherche texte
  const liste = mangas.filter(m => {
    const okGenre    = filtre === 'tous' || m.genre === filtre;
    const texte      = recherche.toLowerCase();
    const okRecherche = !texte
      || m.titre.toLowerCase().includes(texte)
      || m.auteur.toLowerCase().includes(texte)
      || m.genre.toLowerCase().includes(texte);
    return okGenre && okRecherche;
  });

  if (liste.length === 0) {
    grille.innerHTML = '';
    noResult.style.display = 'block';
    return;
  }

  noResult.style.display = 'none';
  grille.innerHTML = liste.map((m, i) => creerCarteHTML(m, i)).join('');
}

// Construit le HTML d'une carte manga
function creerCarteHTML(m, index) {
  const delai   = index * 50;   // décalage animation par carte
  const imgHTML = m.couverture
    ? `<img src="${m.couverture}" alt="${m.titre}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\\'cover-placeholder\\'>漫</div>'" />`
    : `<div class="cover-placeholder">漫</div>`;

  const badgeNouveau = m.nouveau ? `<span class="badge-nouveau">NEW</span>` : '';
  const prixFormatte = m.prix.toLocaleString('fr-FR') + ' FCFA';

  return `
    <article class="manga-card" onclick="ouvrirDetail(${m.id})" style="animation-delay:${delai}ms">
      <div class="manga-cover">
        ${imgHTML}
        <span class="badge-genre">${m.genre}</span>
        ${badgeNouveau}
      </div>
      <div class="manga-infos">
        <p class="manga-titre">${m.titre}</p>
        <p class="manga-auteur">${m.auteur}</p>
        <div class="manga-bas">
          <span class="manga-prix">${prixFormatte}</span>
          <button class="ajouter-panier"
            onclick="event.stopPropagation(); ajouterAuPanier(${m.id})"
            title="Ajouter au panier">+</button>
        </div>
      </div>
    </article>`;
}

// ─── ⑤ FILTRES ────────────────────────────────────────────────────────────────

function filtrerParGenre(genre, bouton) {
  filtre = genre;
  // Mise à jour visuelle des boutons
  document.querySelectorAll('.filtre-btn').forEach(b => b.classList.remove('active'));
  bouton.classList.add('active');
  renderCatalogue();
}

function filtrerMangas() {
  recherche = document.getElementById('searchInput').value;
  renderCatalogue();
}

// ─── ⑥ PANIER ─────────────────────────────────────────────────────────────────

function ajouterAuPanier(id) {
  const manga = mangas.find(m => m.id === id);
  if (!manga) return;

  const existant = panier.find(p => p.id === id);
  if (existant) {
    existant.quantite++;
  } else {
    panier.push({ ...manga, quantite: 1 });
  }

  mettreAJourPanier();
  afficherToast(`"${manga.titre}" ajouté au panier 🛒`);
}

function supprimerDuPanier(id) {
  panier = panier.filter(p => p.id !== id);
  mettreAJourPanier();
}

function mettreAJourPanier() {
  const total   = panier.reduce((acc, p) => acc + p.prix * p.quantite, 0);
  const quantite = panier.reduce((acc, p) => acc + p.quantite, 0);

  document.getElementById('panierCount').textContent = quantite;
  document.getElementById('panierTotal').textContent = total.toLocaleString('fr-FR') + ' FCFA';

  const conteneur = document.getElementById('panierItems');
  if (panier.length === 0) {
    conteneur.innerHTML = '<p class="panier-vide">Ton panier est vide.</p>';
    return;
  }

  conteneur.innerHTML = panier.map(item => {
    const imgHTML = item.couverture
      ? `<img class="item-panier-cover" src="${item.couverture}" alt="${item.titre}" onerror="this.outerHTML='<div class=\\'item-panier-cover\\'>漫</div>'" />`
      : `<div class="item-panier-cover">漫</div>`;

    return `
      <div class="item-panier">
        ${imgHTML}
        <div class="item-panier-info">
          <p class="item-panier-titre">${item.titre}</p>
          <p class="item-panier-prix">${(item.prix * item.quantite).toLocaleString('fr-FR')} FCFA × ${item.quantite}</p>
        </div>
        <button class="item-panier-supp" onclick="supprimerDuPanier(${item.id})" title="Retirer">🗑</button>
      </div>`;
  }).join('');
}

function ouvrirPanier() {
  document.getElementById('panierPanel').classList.add('ouvert');
  document.getElementById('panierOverlay').classList.add('visible');
}

function fermerPanier() {
  document.getElementById('panierPanel').classList.remove('ouvert');
  document.getElementById('panierOverlay').classList.remove('visible');
}

function validerCommande() {
  if (panier.length === 0) {
    afficherToast("Ton panier est vide !");
    return;
  }
  afficherToast("Commande passée avec succès ! Merci 🎉");
  panier = [];
  mettreAJourPanier();
  fermerPanier();
}

// ─── ⑦ MODAL DÉTAIL ───────────────────────────────────────────────────────────

function ouvrirDetail(id) {
  const m = mangas.find(m => m.id === id);
  if (!m) return;

  const imgHTML = m.couverture
    ? `<img src="${m.couverture}" alt="${m.titre}" onerror="this.outerHTML='<span class=\\'modal-cover-jp\\'>漫</span>'" />`
    : `<span class="modal-cover-jp">漫</span>`;

  document.getElementById('modalContenu').innerHTML = `
    <div class="modal-cover-wrap">${imgHTML}</div>
    <div class="modal-infos">
      <span class="modal-badge">${m.genre}</span>
      <h2 class="modal-titre">${m.titre}</h2>
      <p class="modal-auteur">par <strong>${m.auteur}</strong></p>
      <p class="modal-desc">${m.description}</p>
      <div class="modal-meta">
        <div class="meta-tag">Tomes : <span>${m.tomes}</span></div>
        <div class="meta-tag">Statut : <span>${m.statut}</span></div>
        <div class="meta-tag">Éditeur : <span>${m.editeur}</span></div>
        <div class="meta-tag">Année : <span>${m.annee}</span></div>
      </div>
      <div class="modal-prix-ligne">
        <span class="modal-prix">${m.prix.toLocaleString('fr-FR')} FCFA</span>
        <button class="modal-ajouter-btn" onclick="ajouterAuPanier(${m.id}); fermerModal()">
          Ajouter au panier
        </button>
      </div>
    </div>`;

  document.getElementById('modalOverlay').classList.add('visible');
  document.getElementById('modalDetail').classList.add('visible');
}

function fermerModal() {
  document.getElementById('modalOverlay').classList.remove('visible');
  document.getElementById('modalDetail').classList.remove('visible');
}

// ─── ⑧ TOAST (notification) ───────────────────────────────────────────────────

let toastTimer = null;

function afficherToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ─── ⑨ SCROLL : lien nav actif ────────────────────────────────────────────────

window.addEventListener('scroll', () => {
  const sections = ['accueil', 'catalogue'];
  const navLinks = document.querySelectorAll('.nav-link');

  sections.forEach(id => {
    const section = document.getElementById(id);
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.top <= 80 && rect.bottom > 80) {
      navLinks.forEach(l => l.classList.remove('active'));
      const lien = document.querySelector(`.nav-link[href="#${id}"]`);
      if (lien) lien.classList.add('active');
    }
  });
});
