// ===== Product Data =====
const products = [
  {
    id: 1,
    name: "Bamboo Water Bottle",
    price: 24.99,
    ecoScore: 92,
    carbonFootprint: "0.8 kg CO₂",
    recyclability: "100% Biodegradable",
    image: "/images/product-bamboo-bottle.jpg",
    category: "Drinkware",
  },
  {
    id: 2,
    name: "Organic Cotton Tote",
    price: 18.50,
    ecoScore: 88,
    carbonFootprint: "1.2 kg CO₂",
    recyclability: "Fully Recyclable",
    image: "/images/product-tote-bag.jpg",
    category: "Bags",
  },
  {
    id: 3,
    name: "Solar Power Bank",
    price: 49.99,
    ecoScore: 78,
    carbonFootprint: "3.5 kg CO₂",
    recyclability: "Partially Recyclable",
    image: "/images/product-solar-charger.jpg",
    category: "Electronics",
  },
  {
    id: 4,
    name: "Bio Phone Case",
    price: 29.99,
    ecoScore: 85,
    carbonFootprint: "0.5 kg CO₂",
    recyclability: "100% Compostable",
    image: "/images/product-phone-case.jpg",
    category: "Accessories",
  },
  {
    id: 5,
    name: "Beeswax Food Wraps",
    price: 15.99,
    ecoScore: 95,
    carbonFootprint: "0.3 kg CO₂",
    recyclability: "100% Biodegradable",
    image: "/images/product-beeswax-wraps.jpg",
    category: "Kitchen",
  },
  {
    id: 6,
    name: "Bamboo Toothbrush",
    price: 8.99,
    ecoScore: 96,
    carbonFootprint: "0.2 kg CO₂",
    recyclability: "100% Biodegradable",
    image: "/images/product-bamboo-toothbrush.jpg",
    category: "Personal Care",
  },
];

// ===== State =====
let compareIds = [];

// ===== DOM Elements =====
const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const compareSection = document.getElementById("compare");
const comparisonWrapper = document.getElementById("comparisonTableWrapper");
const compareHint = document.getElementById("compareHint");
const noResults = document.getElementById("noResults");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

// ===== Render Products =====
function renderProducts(query = "") {
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  productsGrid.innerHTML = "";

  if (filtered.length === 0) {
    noResults.style.display = "block";
    noResults.textContent = `No products found matching "${query}"`;
    return;
  }

  noResults.style.display = "none";

  filtered.forEach((product) => {
    const isSelected = compareIds.includes(product.id);
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="card-image">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="card-body">
        <span class="card-category">${product.category}</span>
        <h3 class="card-name">${product.name}</h3>
        <p class="card-price">$${product.price.toFixed(2)}</p>
        <p class="eco-score-label">Eco Score</p>
        <div class="eco-score-row">
          <div class="eco-bar-track">
            <div class="eco-bar-fill" data-score="${product.ecoScore}"></div>
          </div>
          <span class="eco-score-value">${product.ecoScore}%</span>
        </div>
        <button class="compare-btn ${isSelected ? "selected" : ""}" data-id="${product.id}">
          ${isSelected ? "✓ Added to Compare" : "+ Compare"}
        </button>
      </div>
    `;
    productsGrid.appendChild(card);
  });

  // Animate eco bars after a short delay
  requestAnimationFrame(() => {
    document.querySelectorAll(".eco-bar-fill").forEach((bar) => {
      bar.style.width = bar.dataset.score + "%";
    });
  });

  // Attach compare button listeners
  document.querySelectorAll(".compare-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleCompare(parseInt(btn.dataset.id));
    });
  });
}

// ===== Toggle Compare =====
function toggleCompare(id) {
  if (compareIds.includes(id)) {
    compareIds = compareIds.filter((x) => x !== id);
  } else {
    compareIds.push(id);
  }
  renderProducts(searchInput.value);
  renderComparison();
}

// ===== Render Comparison Table =====
function renderComparison() {
  const selected = products.filter((p) => compareIds.includes(p.id));

  if (selected.length >= 2) {
    compareSection.style.display = "block";
    compareHint.style.display = "none";

    const headers = selected
      .map(
        (p) => `
        <th>
          <img src="${p.image}" alt="${p.name}" class="compare-product-img" />
          <div style="margin-top:8px;">${p.name}</div>
          <button class="remove-btn" data-id="${p.id}" title="Remove">✕</button>
        </th>`
      )
      .join("");

    const rows = [
      { label: "💲 Price", getValue: (p) => `$${p.price.toFixed(2)}` },
      { label: "🌿 Eco Score", getValue: (p) => `${p.ecoScore}%` },
      { label: "🔥 Carbon Footprint", getValue: (p) => p.carbonFootprint },
      { label: "♻️ Recyclability", getValue: (p) => p.recyclability },
    ];

    const rowsHTML = rows
      .map(
        (row) => `
        <tr>
          <td>${row.label}</td>
          ${selected.map((p) => `<td>${row.getValue(p)}</td>`).join("")}
        </tr>`
      )
      .join("");

    comparisonWrapper.innerHTML = `
      <table class="comparison-table">
        <thead>
          <tr>
            <th style="text-align:left;">Feature</th>
            ${headers}
          </tr>
        </thead>
        <tbody>
          ${rowsHTML}
        </tbody>
      </table>
    `;

    // Attach remove listeners
    document.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleCompare(parseInt(btn.dataset.id));
      });
    });
  } else {
    compareSection.style.display = "none";
    compareHint.style.display = selected.length === 1 ? "block" : "none";
  }
}

// ===== Search =====
searchInput.addEventListener("input", (e) => {
  renderProducts(e.target.value);
});

// ===== Mobile Menu =====
mobileMenuBtn.addEventListener("click", () => {
  mobileNav.classList.toggle("open");
});

// Close mobile nav on link click
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
  });
});

// ===== Scroll Animations =====
function handleScrollAnimations() {
  document.querySelectorAll(".fade-in").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", handleScrollAnimations);
window.addEventListener("load", () => {
  handleScrollAnimations();
  renderProducts();
});