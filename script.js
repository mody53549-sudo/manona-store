
// CATEGORY DATA

const categories = [
  {
    id: "bouquets",
    name: "Bouquets",
    description: "Beautiful handmade bouquets for your special moments.",
    image: "images/bouquets/bouquet-1.jpg",
    products: [
      { name: "Bouquet 01", image: "images/bouquets/bouquet-1.jpg" },
      { name: "Bouquet 02", image: "images/bouquets/bouquet-2.jpg" },
      { name: "Bouquet 03", image: "images/bouquets/bouquet-3.jpg" }
    ]
  },
  {
    id: "boxes",
    name: "Boxes",
    description: "Special boxes made to make every gift memorable.",
    image: "images/boxes/box-1.jpg",
    products: [
      { name: "Gift Box 01", image: "images/boxes/box-1.jpg" },
      { name: "Gift Box 02", image: "images/boxes/box-2.jpg" }
    ]
  },
  {
    id: "fingerprint",
    name: "Fingerprint",
    description: "Personalized fingerprint creations.",
    image: "images/fingerprint/fingerprint-1.jpg",
    products: [
      { name: "Fingerprint 01", image: "images/fingerprint/fingerprint-1.jpg" },
      { name: "Fingerprint 02", image: "images/fingerprint/fingerprint-2.jpg" }
    ]
  },
  {
    id: "miror",
    name: "Miror",
    description: "Unique handmade miror designs.",
    image: "images/miror/miror-1.jpg",
    products: [
      { name: "Miror 01", image: "images/miror/miror-1.jpg" },
      { name: "Miror 02", image: "images/miror/miror-2.jpg" },
      { name: "Miror 03", image: "images/miror/miror-3.jpg" }
    ]
  },
  {
    id: "fans",
    name: "Fans",
    description: "Beautiful details for your special occasions.",
    image: "images/fans/fan-1.jpg",
    products: [
      { name: "Fan 01", image: "images/fans/fan-1.jpg" }
    ]
  },
  {
    id: "bride-accessories",
    name: "Bride Accessories",
    description: "Special accessories for the bride.",
    image: "images/bride-accessories/accessory-1.jpg",
    products: [
      { name: "Bride Accessory 01", image: "images/bride-accessories/accessory-1.jpg" },
      { name: "Bride Accessory 02", image: "images/bride-accessories/accessory-2.jpg" },
      { name: "Bride Accessory 03", image: "images/bride-accessories/accessory-3.jpg" },
    ]
  },
  {
    id: "handkerchiefs",
    name: "Handkerchiefs",
    description: "Elegant handmade handkerchiefs.",
    image: "images/handkerchiefs/handkerchief-1.jpg",
    products: [
      { name: "Handkerchief 01", image: "images/handkerchiefs/handkerchief-1.jpg" }
    ]
  },
  {
    id: "engagement-trays",
    name: "Engagement Trays",
    description: "Beautiful trays for engagement celebrations.",
    image: "images/engagement-trays/tray-1.jpg",
    products: [
      { name: "Engagement Tray 01", image: "images/engagement-trays/tray-1.jpg" }
    ]
  },
  {
    id: "chocolate",
    name: "Chocolate",
    description: "Sweet details for your celebrations.",
    image: "images/chocolate/chocolate-1.jpg",
    products: [
      { name: "Chocolate 01", image: "images/chocolate/chocolate-1.jpg" }
    ]
  },
  {
    id: "wedding-essentials",
    name: "Wedding Essentials",
    description: "Little details to make your wedding special.",
    image: "images/wedding-essentials/essential-1.jpg",
    products: [
      { name: "Wedding Essential 01", image: "images/wedding-essentials/essential-1.jpg" },
      { name: "Wedding Essential 02", image: "images/wedding-essentials/essential-2.jpg" }
    ]
  }
];


// ELEMENTS

const homePage = document.getElementById("homePage");
const categoryPage = document.getElementById("categoryPage");
const categoriesGrid = document.getElementById("categoriesGrid");
const productsGrid = document.getElementById("productsGrid");
const categoryTitle = document.getElementById("categoryTitle");
const categoryDescription = document.getElementById("categoryDescription");


// DISPLAY CATEGORIES

function displayCategories() {
  categoriesGrid.innerHTML = "";

  categories.forEach(category => {
    const card = document.createElement("a");

    card.className = "category-card";
    card.href = `index.html?category=${category.id}`;

    card.innerHTML = `
      <img src="${category.image}" alt="${category.name}" loading="lazy">
      <h3>${category.name}</h3>
    `;

    categoriesGrid.appendChild(card);
  });
}


// DISPLAY CATEGORY PRODUCTS

function displayCategoryPage() {
  const params = new URLSearchParams(window.location.search);
  const selectedCategory = params.get("category");

  if (!selectedCategory) {
    homePage.classList.remove("hidden");
    categoryPage.classList.add("hidden");
    return;
  }

  const category = categories.find(item => item.id === selectedCategory);

  if (!category) {
    window.location.href = "index.html";
    return;
  }

  homePage.classList.add("hidden");
  categoryPage.classList.remove("hidden");

  categoryTitle.textContent = category.name;
  categoryDescription.textContent = category.description;

  document.title = `${category.name} | Manona Store`;

  productsGrid.innerHTML = "";

  category.products.forEach(product => {
    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <h3>${product.name}</h3>
      <p class="product-price">0 EGP</p>
    `;

    productsGrid.appendChild(card);
  });
}


// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


// REVIEWS SLIDER

const reviews = [
  "images/reviews/review-1.jpg",
  "images/reviews/review-2.jpg",
  "images/reviews/review-3.jpg",
  "images/reviews/review-4.jpg",
  "images/reviews/review-5.jpg",
  "images/reviews/review-6.jpg"
];

let currentReview = 0;

const reviewImage = document.getElementById("reviewImage");
const reviewCounter = document.getElementById("reviewCounter");

function updateReview() {
  reviewImage.src = reviews[currentReview];
  reviewCounter.textContent =
    `${String(currentReview + 1).padStart(2, "0")} — ${String(reviews.length).padStart(2, "0")}`;
}

document.getElementById("nextReview").addEventListener("click", () => {
  currentReview = (currentReview + 1) % reviews.length;
  updateReview();
});

document.getElementById("prevReview").addEventListener("click", () => {
  currentReview = (currentReview - 1 + reviews.length) % reviews.length;
  updateReview();
});


// FOOTER YEAR

document.getElementById("year").textContent = new Date().getFullYear();


// START WEBSITE

displayCategories();
displayCategoryPage();
updateReview();
