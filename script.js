/*****************************
 * DONNÉES
 *****************************/

// Tableau des produits de la boutique.
// Catégories disponibles : "audio", "périphériques", "écrans"
// Le paramètre ?random=X permet d'obtenir une image différente par produit.
const products = [
  {
    id: 1,
    name: "Casque Audio Pro",
    price: 199.99,
    category: "audio",
    description: "Casque audio professionnel avec réduction de bruit active",
    image: "https://picsum.photos/600/400?random=1",
  },
  {
    id: 2,
    name: "Clavier Mécanique",
    price: 129.99,
    category: "périphériques",
    description: "Clavier mécanique rétroéclairé RGB avec switchs tactiles",
    image: "https://picsum.photos/600/400?random=2",
  },
  {
    id: 3,
    name: "Souris Gaming",
    price: 79.99,
    category: "périphériques",
    description: "Souris ergonomique 16 000 DPI avec 6 boutons programmables",
    image: "https://picsum.photos/600/400?random=3",
  },
  {
    id: 4,
    name: "Écran 27\"",
    price: 299.99,
    category: "écrans",
    description: "Écran IPS 27 pouces QHD, fréquence de rafraîchissement 144 Hz",
    image: "https://picsum.photos/600/400?random=4",
  },
  {
    id: 5,
    name: "Microphone USB",
    price: 89.99,
    category: "audio",
    description: "Microphone à condensateur USB, idéal pour le streaming et les podcasts",
    image: "https://picsum.photos/600/400?random=5",
  },
  {
    id: 6,
    name: "Webcam HD",
    price: 99.99,
    category: "périphériques",
    description: "Webcam 1080p avec micro intégré et correction automatique de la lumière",
    image: "https://picsum.photos/600/400?random=6",
  },
];

/*****************************
 * ÉTAT DE L'APPLICATION
 *****************************/

// Filtre actuellement sélectionné ("all" = tous les produits)
let currentFilter = "all";

// Taille de base de la police (en rem) appliquée sur <html>
let currentFontSize = 1;
const MIN_FONT_SIZE = 0.8;
const MAX_FONT_SIZE = 1.5;

/*****************************
 * FONCTIONS PRINCIPALES
 *****************************/

/**
 * Affiche les produits dans la page
 * Appelée au chargement de la page et à chaque changement de filtre
 *
 * @param {string} category - Catégorie à filtrer ('all' pour tous les produits)
 */
function displayProducts(category = "all") {
  // 1. Filtrer les produits selon la catégorie avec .filter()
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((product) => product.category === category);

  // 2. Récupérer le conteneur des produits
  const productList = document.querySelector(".product-list");

  // 3. Créer le HTML de chaque carte avec .map()
  const productsHTML = filteredProducts
    .map(
      (product) => `
        <article class="product-card" data-product-id="${product.id}">
          <div
            class="img-placeholder"
            style="background-image: url('${product.image}')"
          ></div>
          <div class="product-info">
            <div class="product-info-top">
              <h2>${product.name}</h2>
              <span>${product.category}</span>
            </div>
            <p>${product.price.toFixed(2)} €</p>
            <button class="add-to-cart" data-product-id="${product.id}">
              Ajouter au panier
            </button>
          </div>
        </article>
      `
    )
    .join("");

  // 4. Injecter le HTML dans la page
  productList.innerHTML = productsHTML;

  // 5. Écouteurs sur les cartes : un clic ouvre la modale de détails
  productList.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => {
      showProductDetails(Number(card.dataset.productId));
    });
  });

  // Le bouton "Ajouter au panier" ne doit pas ouvrir la modale
  // (le panier n'est pas à développer)
  productList.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (event) => event.stopPropagation());
  });
}

/**
 * Affiche les détails d'un produit dans une modale
 * Appelée au clic sur une carte produit
 *
 * @param {number} productId - ID du produit à afficher
 */
function showProductDetails(productId) {
  // 1. Trouver le produit correspondant à l'ID avec .find()
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  // 2. Créer la modale avec les informations du produit
  const modal = document.createElement("div");
  modal.classList.add("modal");
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close" aria-label="Fermer">&times;</span>
      <img class="modal-image" src="${product.image}" alt="${product.name}" />
      <h2>${product.name}</h2>
      <p>${product.description}</p>
      <p>Catégorie : ${product.category}</p>
      <p class="price">${product.price.toFixed(2)} €</p>
    </div>
  `;

  // 3. Ajouter la modale à la page
  document.body.appendChild(modal);

  // 4. Gérer la fermeture : croix, clic sur le fond ou touche Échap
  const closeModal = () => {
    modal.remove();
    document.removeEventListener("keydown", onEscape);
  };
  const onEscape = (event) => {
    if (event.key === "Escape") closeModal();
  };

  modal.querySelector(".close").addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(); // clic en dehors du contenu
  });
  document.addEventListener("keydown", onEscape);
}

/*****************************
 * FONCTIONS D'ACCESSIBILITÉ
 *****************************/

/**
 * Change la taille de la police en modifiant la taille de base des REM
 * @param {number} delta - Variation de la taille en REM (0.1 ou -0.1)
 * Soit on augmente la taille, soit on la diminue
 */
function changeFontSize(delta) {
  // Arrondi à 1 décimale pour éviter les erreurs de flottants (1.2000001)
  const newSize = Math.round((currentFontSize + delta) * 10) / 10;

  // On reste dans des limites raisonnables
  currentFontSize = Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, newSize));

  // Toute l'interface étant en rem, modifier <html> agrandit/réduit le texte
  document.documentElement.style.fontSize = `${currentFontSize}rem`;
}

/**
 * Active/désactive le mode sombre
 */
function toggleDarkMode() {
  const isActive = document.body.classList.toggle("dark");
  updateButtonState(document.querySelector("#toggle-dark"), isActive);
}

/**
 * Active/désactive la police dyslexie
 */
function toggleDyslexiaFont() {
  const isActive = document.body.classList.toggle("dyslexia");
  updateButtonState(document.querySelector("#toggle-dyslexia"), isActive);
}

/**
 * Met à jour l'apparence (classe .active) et l'état ARIA d'un bouton d'option
 * @param {HTMLElement} button - Bouton à mettre à jour
 * @param {boolean} isActive - L'option est-elle activée ?
 */
function updateButtonState(button, isActive) {
  button.classList.toggle("active", isActive);
  button.setAttribute("aria-pressed", isActive);
}

/**
 * Ouvre/ferme le panneau d'accessibilité
 */
function toggleAccessibilityPanel() {
  const panel = document.querySelector(".accessibility-panel");
  const toggle = document.querySelector(".accessibility-toggle");

  panel.hidden = !panel.hidden;
  toggle.setAttribute("aria-expanded", !panel.hidden);
}

/*****************************
 * INITIALISATION
 *****************************/

// Attendre que le DOM soit chargé
document.addEventListener("DOMContentLoaded", () => {
  // 1. Afficher les produits initiaux
  displayProducts(currentFilter);

  // 2. Écouteurs sur les filtres
  const filterButtons = document.querySelectorAll(".categories button");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Le texte du bouton donne la catégorie ("Tous" => "all")
      const label = button.textContent.trim().toLowerCase();
      currentFilter = label === "tous" ? "all" : label;

      // Mise en évidence du bouton actif
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      displayProducts(currentFilter);
    });
  });

  // 3. Écouteurs des options d'accessibilité
  document
    .querySelector("#font-increase")
    .addEventListener("click", () => changeFontSize(0.1));
  document
    .querySelector("#font-decrease")
    .addEventListener("click", () => changeFontSize(-0.1));
  document
    .querySelector("#toggle-dark")
    .addEventListener("click", toggleDarkMode);
  document
    .querySelector("#toggle-dyslexia")
    .addEventListener("click", toggleDyslexiaFont);

  // 4. Écouteur pour ouvrir/fermer le panneau d'accessibilité
  document
    .querySelector(".accessibility-toggle")
    .addEventListener("click", toggleAccessibilityPanel);
});
