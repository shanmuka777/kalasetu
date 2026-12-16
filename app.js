/**
 * KalaSetu Web Prototype Engine
 * Faithful implementation of Figma design & interactive flows.
 */

// --- 1. Master Data: 30 Crafts & 10 Artisans ---
const PRODUCTS = [
  { id: 1, name: "Indigo bloom vase", category: "Pottery", price: 1850, artisan: "Meera Devi", state: "Rajasthan", rating: 4.9, stock: 12, desc: "Wheel-thrown stoneware with hand-painted indigo florals.", img: "assets/pottery-vase.png", featured: true },
  { id: 2, name: "Sandstone chai cups · set of 2", category: "Pottery", price: 780, artisan: "Meera Devi", state: "Rajasthan", rating: 4.8, stock: 18, desc: "Unglazed sandstone rim with tactile throwing ridges.", img: "assets/pottery-vase.png", featured: false },
  { id: 3, name: "Amber serving bowl", category: "Pottery", price: 1450, artisan: "Meera Devi", state: "Rajasthan", rating: 4.8, stock: 3, desc: "Hand-pinched wide bowl in warm amber wood-ash glaze.", img: "assets/pottery-vase.png", featured: false },
  { id: 4, name: "Lotus incense holder", category: "Pottery", price: 620, artisan: "Meera Devi", state: "Rajasthan", rating: 4.7, stock: 24, desc: "Petal-shaped stoneware dish designed for dhoop and stick incense.", img: "assets/pottery-vase.png", featured: false },
  { id: 5, name: "Earth water carafe", category: "Pottery", price: 1650, artisan: "Meera Devi", state: "Rajasthan", rating: 4.9, stock: 8, desc: "Natural evaporative cooling earthenware with matching lid.", img: "assets/pottery-vase.png", featured: false },

  { id: 6, name: "Kutch ajrakh stole", category: "Handloom", price: 2400, artisan: "Rukmini Vankar", state: "Gujarat", rating: 4.8, stock: 15, desc: "Naturally dyed cotton, block-printed in rhythmic ajrakh motifs.", img: "assets/handloom-stole.png", featured: true },
  { id: 7, name: "Ivory jamdani dupatta", category: "Handloom", price: 3200, artisan: "Ananya Das", state: "West Bengal", rating: 4.9, stock: 6, desc: "Fine muslin with supplementary weft woven flora in unbleached white.", img: "assets/handloom-stole.png", featured: false },
  { id: 8, name: "Indigo table runner", category: "Handloom", price: 1450, artisan: "Rukmini Vankar", state: "Gujarat", rating: 4.7, stock: 10, desc: "Heavy handspun cotton dyed in 16-dip indigo vats.", img: "assets/handloom-stole.png", featured: false },
  { id: 9, name: "Marigold cushion cover", category: "Handloom", price: 850, artisan: "Rukmini Vankar", state: "Gujarat", rating: 4.8, stock: 22, desc: "Naturally dyed with temple marigold extract and madder root.", img: "assets/handloom-stole.png", featured: false },
  { id: 10, name: "Heritage cotton throw", category: "Handloom", price: 2800, artisan: "Ananya Das", state: "West Bengal", rating: 4.9, stock: 7, desc: "Soft textured waffle-weave cotton with hand-knotted fringe.", img: "assets/handloom-stole.png", featured: false },

  { id: 11, name: "Woven bamboo basket", category: "Bamboo", price: 1150, artisan: "Bina Basumatary", state: "Assam", rating: 4.8, stock: 14, desc: "A sturdy, hand-woven basket for a considered organic home.", img: "assets/bamboo-basket.png", featured: true },
  { id: 12, name: "Bamboo pendant shade", category: "Bamboo", price: 1850, artisan: "Bina Basumatary", state: "Assam", rating: 4.9, stock: 9, desc: "Lattice woven cylindrical light shade casting warm shadows.", img: "assets/bamboo-basket.png", featured: false },
  { id: 13, name: "Bamboo tea tray", category: "Bamboo", price: 950, artisan: "Bina Basumatary", state: "Assam", rating: 4.7, stock: 16, desc: "Split-cane surface with natural beeswax finish.", img: "assets/bamboo-basket.png", featured: false },
  { id: 14, name: "Cane planter sleeve", category: "Bamboo", price: 750, artisan: "Bina Basumatary", state: "Assam", rating: 4.6, stock: 20, desc: "Fits standard 6-inch indoor ceramic or nursery pots.", img: "assets/bamboo-basket.png", featured: false },
  { id: 15, name: "Bamboo desk caddy", category: "Bamboo", price: 680, artisan: "Bina Basumatary", state: "Assam", rating: 4.8, stock: 25, desc: "Compact three-compartment organizer for stationary and tools.", img: "assets/bamboo-basket.png", featured: false },

  { id: 16, name: "Carved walnut box", category: "Wooden crafts", price: 2950, artisan: "Yusuf Mir", state: "Jammu & Kashmir", rating: 4.9, stock: 5, desc: "Carved seasoned Kashmiri walnut wood with chinar leaf relief.", img: "assets/wooden-crafts.png", featured: false },
  { id: 17, name: "Channapatna stacking toy", category: "Wooden crafts", price: 890, artisan: "Ravi Gowda", state: "Karnataka", rating: 4.8, stock: 30, desc: "Ivory wood turned on lathe and polished with natural vegetable lacquer.", img: "assets/wooden-crafts.png", featured: false },
  { id: 18, name: "Sheesham serving board", category: "Wooden crafts", price: 1650, artisan: "Yusuf Mir", state: "Jammu & Kashmir", rating: 4.7, stock: 12, desc: "Single piece reclaimed rosewood with paddle handle and leather strap.", img: "assets/wooden-crafts.png", featured: false },
  { id: 19, name: "Chinar photo frame", category: "Wooden crafts", price: 1250, artisan: "Yusuf Mir", state: "Jammu & Kashmir", rating: 4.8, stock: 14, desc: "Holds 5x7 photograph with hand-carved floral border.", img: "assets/wooden-crafts.png", featured: false },
  { id: 20, name: "Wooden spice chest", category: "Wooden crafts", price: 2200, artisan: "Ravi Gowda", state: "Karnataka", rating: 4.9, stock: 8, desc: "Traditional 9-compartment Anjarai Petti with brass clasp.", img: "assets/wooden-crafts.png", featured: false },

  { id: 21, name: "Dhokra crescent earrings", category: "Jewellery", price: 1250, artisan: "Savitri Sahu", state: "Chhattisgarh", rating: 4.9, stock: 18, desc: "Lost-wax brass crescents with tiny hand-cast beads.", img: "assets/jewellery-dhokra.png", featured: true },
  { id: 22, name: "Temple silver pendant", category: "Jewellery", price: 2600, artisan: "Lakshmi Narayanan", state: "Tamil Nadu", rating: 4.9, stock: 7, desc: "92.5 sterling silver pendant inspired by Dravidian temple gopurams.", img: "assets/jewellery-dhokra.png", featured: false },
  { id: 23, name: "Brass bead necklace", category: "Jewellery", price: 1850, artisan: "Savitri Sahu", state: "Chhattisgarh", rating: 4.8, stock: 11, desc: "Graduated hollow brass beads strung on waxed terracotta cord.", img: "assets/jewellery-dhokra.png", featured: false },
  { id: 24, name: "Silver lotus studs", category: "Jewellery", price: 1400, artisan: "Lakshmi Narayanan", state: "Tamil Nadu", rating: 4.7, stock: 15, desc: "Oxidised silver daily studs with subtle granulated detail.", img: "assets/jewellery-dhokra.png", featured: false },
  { id: 25, name: "Dhokra cuff bracelet", category: "Jewellery", price: 1950, artisan: "Savitri Sahu", state: "Chhattisgarh", rating: 4.8, stock: 9, desc: "Open adjustable brass cuff cast using tribal beeswax wire techniques.", img: "assets/jewellery-dhokra.png", featured: false },

  { id: 26, name: "Madhubani tree of life", category: "Traditional art", price: 3800, artisan: "Kavita Jha", state: "Bihar", rating: 4.9, stock: 4, desc: "Handmade paper painted with bamboo nibs and natural twig pigment.", img: "assets/traditional-art.png", featured: false },
  { id: 27, name: "Pattachitra lotus panel", category: "Traditional art", price: 4500, artisan: "Prakash Mohapatra", state: "Odisha", rating: 5.0, stock: 3, desc: "Fine miniature painting on treated cotton canvas using mineral pigments.", img: "assets/traditional-art.png", featured: false },
  { id: 28, name: "Madhubani fish pair", category: "Traditional art", price: 2200, artisan: "Kavita Jha", state: "Bihar", rating: 4.8, stock: 8, desc: "Auspicious symbol of fertility and abundance in Kachni line-art.", img: "assets/traditional-art.png", featured: false },
  { id: 29, name: "Pattachitra peacock", category: "Traditional art", price: 3400, artisan: "Prakash Mohapatra", state: "Odisha", rating: 4.9, stock: 5, desc: "Intricately detailed feather work depicting Lord Krishna's companion.", img: "assets/traditional-art.png", featured: false },
  { id: 30, name: "Kohbar celebration painting", category: "Traditional art", price: 4800, artisan: "Kavita Jha", state: "Bihar", rating: 4.9, stock: 2, desc: "Traditional Mithila nuptial chamber painting on tussar silk.", img: "assets/traditional-art.png", featured: false }
];

const ARTISANS = [
  { id: "meera", name: "Meera Devi", state: "Rajasthan", craft: "Wheel-thrown pottery", city: "Jaipur", years: 12, rating: 4.9, bio: "12 years of clay, colour and quiet rituals. She preserves the lineage of Pink City studio pottery.", img: "assets/meera-studio.png" },
  { id: "rukmini", name: "Rukmini Vankar", state: "Gujarat", craft: "Ajrakh & handloom", city: "Kutch", years: 18, rating: 4.8, bio: "Natural dyes. Patient looms. Timeless patterns. Master of natural riverbank indigo washing.", img: "assets/handloom-stole.png" },
  { id: "ananya", name: "Ananya Das", state: "West Bengal", craft: "Jamdani weaving", city: "Phulia", years: 14, rating: 4.9, bio: "Delicate motifs carried by a family weaving tradition on pit looms.", img: "assets/handloom-stole.png" },
  { id: "bina", name: "Bina Basumatary", state: "Assam", craft: "Bamboo & cane", city: "Barpeta", years: 10, rating: 4.8, bio: "Renewable materials, woven with everyday purpose and sustainable northeastern forestry.", img: "assets/bamboo-basket.png" },
  { id: "yusuf", name: "Yusuf Mir", state: "Jammu & Kashmir", craft: "Walnut wood carving", city: "Srinagar", years: 22, rating: 4.9, bio: "Chinar leaves carved into heirlooms for your home using seasoned walnut roots.", img: "assets/wooden-crafts.png" },
  { id: "ravi", name: "Ravi Gowda", state: "Karnataka", craft: "Wood & lacquer toys", city: "Channapatna", years: 15, rating: 4.8, bio: "Playful forms, natural vegetable dyes and enduring soft ivory wood.", img: "assets/wooden-crafts.png" },
  { id: "savitri", name: "Savitri Sahu", state: "Chhattisgarh", craft: "Dhokra jewellery", city: "Bastar", years: 16, rating: 4.9, bio: "Ancient 4,000-year-old lost-wax casting, reimagined for contemporary daily wear.", img: "assets/jewellery-dhokra.png" },
  { id: "lakshmi", name: "Lakshmi Narayanan", state: "Tamil Nadu", craft: "Silver jewellery", city: "Thanjavur", years: 20, rating: 4.9, bio: "Small treasures and filigree inspired by Chola and Nayak temple architecture.", img: "assets/jewellery-dhokra.png" },
  { id: "kavita", name: "Kavita Jha", state: "Bihar", craft: "Madhubani painting", city: "Madhubani", years: 11, rating: 4.9, bio: "Stories of nature and folklore, drawn in the sacred Mithila women's tradition.", img: "assets/traditional-art.png" },
  { id: "prakash", name: "Prakash Mohapatra", state: "Odisha", craft: "Pattachitra painting", city: "Raghurajpur", years: 17, rating: 5.0, bio: "Fine palm-leaf and cloth painted details that preserve Odisha's living heritage.", img: "assets/traditional-art.png" }
];

// --- 2. Application State & Persistence ---
const PRODUCTS_STORAGE_KEY = "kalasetu_products_v1";
let activeStudioArtisanId = "meera";
let currentView = "discover";
let cart = [
  { productId: 1, qty: 1 }, // Indigo bloom vase (₹1,850)
  { productId: 6, qty: 1 }  // Kutch ajrakh stole (₹2,400)
];
let wishlist = [1, 6, 16, 26]; // 4 saved items matching Figma (Indigo vase, Ajrakh stole, Walnut box, Madhubani tree)
let currentPdpProduct = PRODUCTS[0];
let currentPdpQty = 1;
let currentRatingSelection = 5;

function loadPersistedProducts() {
  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        PRODUCTS.splice(0, PRODUCTS.length, ...parsed);
      }
    }
  } catch (e) {}
  if (typeof initializeAllPassports === "function") {
    initializeAllPassports();
  }
}

function savePersistedProducts(changedProduct) {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(PRODUCTS));
  } catch (e) {}
  if (changedProduct && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
    fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changedProduct)
    }).catch(() => {});
  }
}

async function syncProductsFromServer() {
  if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
  try {
    const res = await fetch("/api/products");
    if (!res.ok) return;
    const serverProducts = await res.json();
    if (Array.isArray(serverProducts) && serverProducts.length > 0) {
      serverProducts.forEach(sp => {
        const idx = PRODUCTS.findIndex(p => p.id === sp.id);
        if (idx >= 0) {
          PRODUCTS[idx] = { ...PRODUCTS[idx], ...sp };
        } else {
          PRODUCTS.unshift(sp);
        }
      });
      if (typeof initializeAllPassports === "function") initializeAllPassports();
      try { localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(PRODUCTS)); } catch (e) {}
    }
  } catch (e) {}
}

// --- 3. View Switcher ---
function switchView(viewName) {
  currentView = viewName;
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Hide all panels
  document.querySelectorAll(".view-panel").forEach(p => p.classList.add("hidden"));

  // Show target panel
  const target = document.getElementById("view-" + viewName);
  if (target) {
    target.classList.remove("hidden");
  }

  // Update Top Role Switcher Buttons
  const btnCustomer = document.getElementById("roleBtn-customer");
  const btnArtisan = document.getElementById("roleBtn-artisan");
  const btnAdmin = document.getElementById("roleBtn-admin");

  if (viewName === "artisan-portal") {
    btnCustomer.className = "px-2 py-0.5 rounded font-medium text-[#D8C5B6] hover:text-white hover:bg-[#433129] transition";
    btnArtisan.className = "px-2 py-0.5 rounded font-medium bg-[#A64B32] text-white transition";
    btnAdmin.className = "px-2 py-0.5 rounded font-medium text-[#D8C5B6] hover:text-white hover:bg-[#433129] transition";
    renderArtisanInventory();
  } else if (viewName === "admin-portal") {
    btnCustomer.className = "px-2 py-0.5 rounded font-medium text-[#D8C5B6] hover:text-white hover:bg-[#433129] transition";
    btnArtisan.className = "px-2 py-0.5 rounded font-medium text-[#D8C5B6] hover:text-white hover:bg-[#433129] transition";
    btnAdmin.className = "px-2 py-0.5 rounded font-medium bg-[#A64B32] text-white transition";
  } else {
    btnCustomer.className = "px-2 py-0.5 rounded font-medium bg-[#A64B32] text-white transition";
    btnArtisan.className = "px-2 py-0.5 rounded font-medium text-[#D8C5B6] hover:text-white hover:bg-[#433129] transition";
    btnAdmin.className = "px-2 py-0.5 rounded font-medium text-[#D8C5B6] hover:text-white hover:bg-[#433129] transition";
  }

  // Specific renderers
  if (viewName === "bag") renderBag();
  if (viewName === "wishlist") renderWishlist();
  if (viewName === "checkout") renderCheckout();
  if (viewName === "catalog") applyFilters();
}

// --- 4. Render Highlights (Discover Page) ---
function renderDiscover() {
  const container = document.getElementById("featuredProductsGrid");
  if (!container) return;

  const featured = PRODUCTS.filter(p => p.featured);
  container.innerHTML = featured.map(p => createProductCardHtml(p)).join("");
}

// Helper to create Product Card HTML
function createProductCardHtml(p) {
  const isWish = wishlist.includes(p.id);
  return `
    <div class="bg-white rounded-xl border border-[#E8DFD5] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between group">
      <div>
        <div class="aspect-[4/3] relative overflow-hidden bg-[#FAF7F2] cursor-pointer" onclick="openProductDetail(${p.id})">
          <img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
          <span class="absolute top-3 left-3 bg-[#34251F]/80 backdrop-blur-sm text-white text-[9px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded">
            ${p.category}
          </span>
          <button onclick="event.stopPropagation(); toggleWishlist(${p.id})" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm text-[#A64B32] flex items-center justify-center text-sm shadow hover:scale-110 transition">
            ${isWish ? "♥" : "♡"}
          </button>
        </div>

        <div class="p-4 cursor-pointer" onclick="openProductDetail(${p.id})">
          <div class="flex justify-between items-start">
            <h3 class="font-serif text-base text-[#34251F] group-hover:text-[#A64B32] transition line-clamp-1">${p.name}</h3>
            <span class="text-xs font-semibold text-[#46634D] bg-[#FAF7F2] px-1.5 py-0.5 rounded border border-[#46634D]/20">★ ${p.rating}</span>
          </div>
          <p class="text-xs text-[#796A60] mt-1">${p.artisan} · ${p.state}</p>
          <p class="text-[11px] text-[#796A60] mt-1 line-clamp-2">${p.desc}</p>
        </div>
      </div>

      <div class="p-4 pt-0 border-t border-[#E8DFD5]/40 flex items-center justify-between gap-2">
        <span class="font-bold text-base text-[#34251F]">₹${p.price.toLocaleString("en-IN")}</span>
        <div class="flex items-center space-x-1.5">
          <button onclick="openCraftPassport('${p.passportId || p.id}')" title="View Digital Craft Passport" class="bg-[#FAF7F2] hover:bg-[#EEE5D9] border border-[#E8DFD5] text-[#34251F] text-[11px] font-medium px-2.5 py-1.5 rounded-lg transition">
            Passport
          </button>
          <button onclick="addToBag(${p.id})" class="bg-[#A64B32] hover:bg-[#8C3D27] text-white text-xs font-medium px-3.5 py-1.5 rounded-lg transition active:scale-95 shadow-sm">
            + Bag
          </button>
        </div>
      </div>
    </div>
  `;
}

// --- 5. Catalog Search & Filters ---
function applyFilters() {
  const catVal = document.getElementById("filterCategorySelect").value;
  const stateVal = document.getElementById("filterStateSelect").value;
  const priceVal = document.getElementById("filterPriceSelect").value;
  const ratingVal = document.getElementById("filterRatingSelect").value;
  const sortVal = document.getElementById("sortSelect").value;
  const searchVal = document.getElementById("globalSearchInput").value.trim().toLowerCase();

  let filtered = PRODUCTS.filter(p => {
    // Category
    if (catVal !== "All" && p.category !== catVal) return false;
    // State
    if (stateVal !== "All" && p.state !== stateVal) return false;
    // Rating
    if (ratingVal !== "All" && p.rating < parseFloat(ratingVal)) return false;
    // Price
    if (priceVal !== "All") {
      if (priceVal === "0-1000" && p.price > 1000) return false;
      if (priceVal === "1000-2000" && (p.price < 1000 || p.price > 2000)) return false;
      if (priceVal === "2000-3000" && (p.price < 2000 || p.price > 3000)) return false;
      if (priceVal === "3000-6000" && p.price < 3000) return false;
    }
    // Search
    if (searchVal) {
      const match = p.name.toLowerCase().includes(searchVal) ||
                    p.artisan.toLowerCase().includes(searchVal) ||
                    p.state.toLowerCase().includes(searchVal) ||
                    p.category.toLowerCase().includes(searchVal) ||
                    p.desc.toLowerCase().includes(searchVal);
      if (!match) return false;
    }
    return true;
  });

  // Sort
  if (sortVal === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortVal === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortVal === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Render
  const grid = document.getElementById("catalogGrid");
  const countText = document.getElementById("resultsCountText");
  if (grid) {
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full py-16 text-center text-[#796A60]">
          <p class="font-serif text-2xl text-[#34251F]">No crafts found matching your filters</p>
          <p class="text-xs mt-1">Try relaxing your search terms or filters.</p>
          <button onclick="resetFilters()" class="mt-4 px-4 py-2 bg-[#A64B32] text-white rounded-lg text-xs font-medium">Reset all filters</button>
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map(p => createProductCardHtml(p)).join("");
    }
  }
  if (countText) {
    countText.innerText = `Showing ${filtered.length} of ${PRODUCTS.length} crafts`;
  }
}

function filterCategory(cat) {
  const select = document.getElementById("filterCategorySelect");
  if (select) select.value = cat;

  // Update tabs highlight
  document.querySelectorAll(".category-tab").forEach(tab => {
    if (tab.dataset.category === cat) {
      tab.className = "category-tab font-semibold text-[#A64B32] whitespace-nowrap pb-1 border-b-2 border-[#A64B32] transition";
    } else {
      tab.className = "category-tab text-[#796A60] hover:text-[#34251F] whitespace-nowrap pb-1 border-b-2 border-transparent transition";
    }
  });

  switchView("catalog");
}

function resetFilters() {
  document.getElementById("filterCategorySelect").value = "All";
  document.getElementById("filterStateSelect").value = "All";
  document.getElementById("filterPriceSelect").value = "All";
  document.getElementById("filterRatingSelect").value = "All";
  document.getElementById("sortSelect").value = "recommended";
  document.getElementById("globalSearchInput").value = "";
  document.getElementById("clearSearchBtn").classList.add("hidden");
  applyFilters();
}

function handleSearch(e) {
  const val = e.target.value.trim();
  const clearBtn = document.getElementById("clearSearchBtn");
  if (val.length > 0) {
    clearBtn.classList.remove("hidden");
  } else {
    clearBtn.classList.add("hidden");
  }

  if (e.key === "Enter" || currentView === "catalog") {
    if (currentView !== "catalog") switchView("catalog");
    applyFilters();
  }
}

function clearSearch() {
  document.getElementById("globalSearchInput").value = "";
  document.getElementById("clearSearchBtn").classList.add("hidden");
  if (currentView === "catalog") applyFilters();
}

// --- 6. Product Detail Page (PDP) ---
function openProductDetail(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;

  currentPdpProduct = p;
  currentPdpQty = 1;

  document.getElementById("pdpBreadcrumbCategory").innerText = p.category;
  document.getElementById("pdpBreadcrumbTitle").innerText = p.name;
  document.getElementById("pdpCategoryBadge").innerText = p.category;
  document.getElementById("pdpMakerLocation").innerText = `${p.artisan.toUpperCase()} · ${p.state.toUpperCase()}`;
  document.getElementById("pdpRating").innerText = `★ ${p.rating} artisan rating`;
  document.getElementById("pdpTitle").innerText = p.name;
  document.getElementById("pdpPrice").innerText = `₹${p.price.toLocaleString("en-IN")}`;
  document.getElementById("pdpDescription").innerText = p.desc;
  document.getElementById("pdpMainImage").src = p.img;
  document.getElementById("pdpThumb0").src = p.img;
  document.getElementById("pdpQty").innerText = "1";
  document.getElementById("pdpBtnTotal").innerText = `₹${p.price.toLocaleString("en-IN")}`;

  updatePdpWishlistIcon();
  const pdpPassportBtn = document.getElementById("pdpPassportBtn");
  if (pdpPassportBtn) {
    pdpPassportBtn.onclick = () => openCraftPassport(p.passportId || p.id);
  }
  const pdpPassportIdLabel = document.getElementById("pdpPassportIdLabel");
  if (pdpPassportIdLabel) {
    pdpPassportIdLabel.innerText = p.passportId || "";
  }
  switchView("product-detail");
}

function selectPdpImage(index) {
  const main = document.getElementById("pdpMainImage");
  const thumb = document.getElementById(`pdpThumb${index}`);
  if (main && thumb) {
    main.src = thumb.src;
  }
}

function incrementPdpQty() {
  currentPdpQty++;
  document.getElementById("pdpQty").innerText = currentPdpQty;
  document.getElementById("pdpBtnTotal").innerText = `₹${(currentPdpProduct.price * currentPdpQty).toLocaleString("en-IN")}`;
}

function decrementPdpQty() {
  if (currentPdpQty > 1) {
    currentPdpQty--;
    document.getElementById("pdpQty").innerText = currentPdpQty;
    document.getElementById("pdpBtnTotal").innerText = `₹${(currentPdpProduct.price * currentPdpQty).toLocaleString("en-IN")}`;
  }
}

function addCurrentPdpToBag() {
  addToBag(currentPdpProduct.id, currentPdpQty);
}

function toggleCurrentPdpWishlist() {
  toggleWishlist(currentPdpProduct.id);
  updatePdpWishlistIcon();
}

function updatePdpWishlistIcon() {
  const btn = document.getElementById("pdpWishlistBtn");
  if (!btn) return;
  const isWish = wishlist.includes(currentPdpProduct.id);
  btn.innerHTML = isWish ? "<span class='text-[#A64B32] font-bold'>♥ Saved</span>" : "♡ Save to wishlist";
}

// --- 7. Cart & Bag Operations ---
function addToBag(productId, qty = 1) {
  const existing = cart.find(item => item.productId === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ productId, qty });
  }

  updateBadges();
  const prod = PRODUCTS.find(p => p.id === productId);
  showToast(`Added "${prod ? prod.name : 'Item'}" to bag`);
}

function updateCartQty(productId, delta) {
  const item = cart.find(i => i.productId === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.productId !== productId);
  }

  updateBadges();
  renderBag();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.productId !== productId);
  updateBadges();
  renderBag();
  showToast("Item removed from bag");
}

function renderBag() {
  const list = document.getElementById("bagItemsList");
  const wrapper = document.getElementById("bagContentWrapper");
  const emptyState = document.getElementById("emptyBagState");

  if (!list) return;

  if (cart.length === 0) {
    wrapper.classList.add("hidden");
    emptyState.classList.remove("hidden");
    return;
  }

  wrapper.classList.remove("hidden");
  emptyState.classList.add("hidden");

  let subtotal = 0;
  list.innerHTML = cart.map(item => {
    const prod = PRODUCTS.find(p => p.id === item.productId);
    if (!prod) return "";
    const itemTotal = prod.price * item.qty;
    subtotal += itemTotal;

    return `
      <div class="bg-white p-5 rounded-2xl border border-[#E8DFD5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div class="flex items-center space-x-4">
          <img src="${prod.img}" class="w-20 h-20 object-cover rounded-xl border border-[#E8DFD5]">
          <div>
            <h4 class="font-serif text-base text-[#34251F]">${prod.name}</h4>
            <p class="text-xs text-[#796A60]">${prod.artisan} · ${prod.state}</p>
            <div class="flex items-center space-x-3 mt-3">
              <div class="flex items-center border border-[#E8DFD5] rounded-lg px-2 py-1 text-xs bg-[#FAF7F2]">
                <button onclick="updateCartQty(${prod.id}, -1)" class="px-2 font-bold text-[#796A60] hover:text-[#34251F]">">−</button>
                <span class="px-2 font-semibold text-[#34251F]">${item.qty}</span>
                <button onclick="updateCartQty(${prod.id}, 1)" class="px-2 font-bold text-[#796A60] hover:text-[#34251F]">+</button>
              </div>
              <button onclick="removeFromCart(${prod.id})" class="text-xs text-[#A64B32] hover:underline">Remove</button>
            </div>
          </div>
        </div>
        <div class="text-right sm:self-center font-bold text-base text-[#34251F]">
          ₹${itemTotal.toLocaleString("en-IN")}
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("bagSubtotal").innerText = `₹${subtotal.toLocaleString("en-IN")}`;
  document.getElementById("bagTotal").innerText = `₹${subtotal.toLocaleString("en-IN")}`;
}

// --- 8. Wishlist Operations ---
function toggleWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
    showToast("Removed from wishlist");
  } else {
    wishlist.push(productId);
    showToast("Saved to wishlist ♥");
  }

  updateBadges();
  if (currentView === "discover") renderDiscover();
  if (currentView === "catalog") applyFilters();
  if (currentView === "wishlist") renderWishlist();
}

function renderWishlist() {
  const grid = document.getElementById("wishlistGrid");
  const emptyState = document.getElementById("emptyWishlistState");
  const subtitle = document.getElementById("wishlistSubtitle");

  if (!grid) return;

  const items = PRODUCTS.filter(p => wishlist.includes(p.id));
  if (subtitle) subtitle.innerText = `${items.length} saved pieces, each with a story worth coming back to.`;

  if (items.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = items.map(p => {
    return `
      <div class="bg-white rounded-xl border border-[#E8DFD5] overflow-hidden shadow-sm flex flex-col justify-between">
        <div class="aspect-[4/3] relative overflow-hidden bg-[#FAF7F2] cursor-pointer" onclick="openProductDetail(${p.id})">
          <img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover">
          <button onclick="event.stopPropagation(); toggleWishlist(${p.id})" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white text-[#A64B32] flex items-center justify-center text-sm shadow">
            ♥
          </button>
        </div>
        <div class="p-4 cursor-pointer" onclick="openProductDetail(${p.id})">
          <h3 class="font-serif text-base text-[#34251F] line-clamp-1">${p.name}</h3>
          <p class="text-xs text-[#796A60] mt-1">${p.artisan} · ${p.state}</p>
          <p class="font-bold text-sm text-[#34251F] mt-2">₹${p.price.toLocaleString("en-IN")}</p>
        </div>
        <div class="p-4 pt-0">
          <button onclick="addToBag(${p.id}); toggleWishlist(${p.id})" class="w-full bg-[#EEE5D9] hover:bg-[#E2D6C5] text-[#34251F] text-xs font-semibold py-2.5 rounded-lg transition">
            Move to bag →
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// --- 9. Checkout & Order Placement ---
function renderCheckout() {
  const container = document.getElementById("checkoutSummaryItems");
  if (!container) return;

  let subtotal = 0;
  container.innerHTML = cart.map(item => {
    const prod = PRODUCTS.find(p => p.id === item.productId);
    if (!prod) return "";
    const itemTotal = prod.price * item.qty;
    subtotal += itemTotal;

    return `
      <div class="flex justify-between items-center text-xs">
        <span class="text-[#34251F]">${prod.name} × ${item.qty}</span>
        <span class="font-semibold text-[#34251F]">₹${itemTotal.toLocaleString("en-IN")}</span>
      </div>
    `;
  }).join("");

  document.getElementById("checkoutSubtotal").innerText = `₹${subtotal.toLocaleString("en-IN")}`;
  document.getElementById("checkoutTotal").innerText = `₹${subtotal.toLocaleString("en-IN")}`;
}

function handlePlaceOrder(e) {
  e.preventDefault();
  showToast("Demo order placed successfully! Redirecting to tracking...");
  cart = []; // clear cart
  updateBadges();

  setTimeout(() => {
    switchView("orders");
  }, 1000);
}

// --- 10. Artisans & Stories ---
function renderArtisans() {
  const container = document.getElementById("artisansGrid");
  if (!container) return;

  container.innerHTML = ARTISANS.map(a => {
    return `
      <div class="bg-white rounded-2xl border border-[#E8DFD5] p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between group">
        <div class="flex items-start space-x-4">
          <img src="${a.img}" class="w-20 h-24 object-cover rounded-xl border border-[#E8DFD5]">
          <div class="space-y-1">
            <span class="text-[10px] font-semibold text-[#A64B32] uppercase tracking-wider">${a.state}</span>
            <h3 class="font-serif text-xl text-[#34251F] group-hover:text-[#A64B32] transition">${a.name}</h3>
            <p class="text-xs text-[#46634D] font-medium">${a.craft}</p>
            <p class="text-[11px] text-[#796A60]">${a.years} yrs experience · ★ ${a.rating}</p>
          </div>
        </div>
        <p class="text-xs text-[#796A60] mt-3 line-clamp-2">${a.bio}</p>
        <div class="mt-4 pt-3 border-t border-[#E8DFD5] flex justify-between items-center text-xs">
          <button onclick="openArtisanStory('${a.id}')" class="font-semibold text-[#A64B32] hover:underline">
            View story →
          </button>
          <button onclick="openArtisanChat('${a.name}')" class="text-[#796A60] hover:text-[#34251F]">
            Message
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function openArtisanStory(artisanId) {
  const a = ARTISANS.find(item => item.id === artisanId) || ARTISANS[0];
  document.getElementById("storyArtisanName").innerText = a.name;
  document.getElementById("storyHeading").innerText = a.name;
  document.getElementById("storyState").innerText = a.state;
  document.getElementById("storyCraft").innerText = `${a.craft} • ${a.city}`;
  document.getElementById("storyHeroImg").src = a.img;
  switchView("artisan-story");
}

function openArtisanChat(makerName) {
  switchView("reviews");
}

// --- 11. Interactive Chat & Reviews ---
function setRating(stars) {
  currentRatingSelection = stars;
  const starEls = document.querySelectorAll("#starRatingContainer .star");
  starEls.forEach((el, idx) => {
    if (idx < stars) {
      el.className = "star text-[#A64B32]";
    } else {
      el.className = "star text-[#D8C5B6]";
    }
  });
}

function handleSubmitReview(e) {
  e.preventDefault();
  showToast("Verified review submitted! Thank you.");
  document.getElementById("reviewTitle").value = "";
  document.getElementById("reviewBody").value = "";
}

function handleSendArtisanMessage(e) {
  e.preventDefault();
  const input = document.getElementById("chatMessageInput");
  const msg = input.value.trim();
  if (!msg) return;

  const box = document.getElementById("artisanChatBox");
  
  // Add customer message
  box.innerHTML += `
    <div class="bg-white p-3.5 rounded-xl border border-[#E8DFD5] text-xs space-y-1 shadow-sm ml-6 fade-in">
      <div class="flex justify-between text-[11px] text-[#796A60]">
        <span class="font-semibold text-[#A64B32]">You</span>
        <span>Just now</span>
      </div>
      <p class="text-[#34251F]">${escapeHtml(msg)}</p>
    </div>
  `;
  input.value = "";
  box.scrollTop = box.scrollHeight;

  // Simulate Artisan response after 1 second
  setTimeout(() => {
    const replies = [
      "Namaste! Thank you for writing. I would be honoured to craft this piece with extra care for you.",
      "Yes, absolutely. Because each item is shaped by hand on the wheel, small dimensions and finish customizations are very welcome.",
      "Thank you so much! Our studio packages all crafts with 100% plastic-free, recyclable padding to ensure safe doorstep delivery."
    ];
    const randomReply = replies[Math.floor(Math.random() * replies.length)];

    box.innerHTML += `
      <div class="bg-[#EDE2D3]/60 p-3.5 rounded-xl border border-[#E8DFD5] text-xs space-y-1 shadow-sm mr-6 fade-in">
        <div class="flex justify-between text-[11px] text-[#796A60]">
          <span class="font-semibold text-[#34251F]">Meera Devi (Artisan)</span>
          <span>Just now</span>
        </div>
        <p class="text-[#34251F]">${randomReply}</p>
      </div>
    `;
    box.scrollTop = box.scrollHeight;
  }, 1000);
}

// --- 12. Artisan Studio & Inventory ---
function getCategoryImageFallback(category) {
  const map = {
    "Pottery": "assets/pottery-vase.png",
    "Handloom": "assets/handloom-stole.png",
    "Bamboo": "assets/bamboo-basket.png",
    "Wooden crafts": "assets/wooden-crafts.png",
    "Jewellery": "assets/jewellery-dhokra.png",
    "Traditional art": "assets/traditional-art.png"
  };
  return map[category] || "assets/pottery-vase.png";
}

function getActiveStudioArtisan() {
  return ARTISANS.find(a => a.id === activeStudioArtisanId) || ARTISANS[0];
}

function switchActiveArtisan(artisanId) {
  activeStudioArtisanId = artisanId;
  renderArtisanInventory();
}

function renderArtisanInventory() {
  const table = document.getElementById("artisanInventoryTable");
  if (!table) return;

  const activeArtisan = getActiveStudioArtisan();
  const greetingEl = document.getElementById("artisanStudioGreeting");
  const subLabelEl = document.getElementById("artisanStudioLabel");
  if (greetingEl) greetingEl.innerText = `Namaste, ${activeArtisan.name.split(" ")[0]}.`;
  if (subLabelEl) subLabelEl.innerText = `ARTISAN PORTAL / ${activeArtisan.name} Studio (${activeArtisan.state})`;

  const studioProducts = PRODUCTS.filter(p => p.artisan === activeArtisan.name);
  document.getElementById("artisanProductsCount").innerText = studioProducts.length;
  const showingEl = document.getElementById("artisanInventoryCountText");
  if (showingEl) showingEl.innerText = `Showing ${studioProducts.length} pieces`;

  table.innerHTML = studioProducts.map(p => {
    if (typeof ensureProductPassport === "function") ensureProductPassport(p);
    return `
      <tr class="hover:bg-[#FAF7F2] transition">
        <td class="p-4">
          <p class="font-medium text-[#34251F]">${escapeHtml(p.name)}</p>
          <p class="text-[10px] font-mono text-[#796A60] mt-0.5">${p.passportId || ""}</p>
        </td>
        <td class="p-4 font-semibold text-[#34251F]">₹${Number(p.price).toLocaleString("en-IN")}</td>
        <td class="p-4 text-[#796A60]">
          <span class="inline-block px-2 py-0.5 rounded ${p.stock <= 3 ? 'bg-red-100 text-red-700 font-semibold' : 'bg-[#FAF7F2] text-[#34251F]'}">
            ${p.stock} units ${p.stock <= 3 ? '· Low' : ''}
          </span>
        </td>
        <td class="p-4 text-[#46634D] font-medium">Published</td>
        <td class="p-4 text-right space-x-2 whitespace-nowrap">
          <button onclick="openPassportQrModal(${p.id})" class="bg-[#FAF7F2] hover:bg-[#EEE5D9] border border-[#E8DFD5] text-[#34251F] px-2.5 py-1 rounded text-[11px] font-medium transition">
            QR & Label
          </button>
          <button onclick="openEditProductModal(${p.id})" class="text-[#A64B32] hover:underline font-medium text-[11px]">
            Edit
          </button>
          <button onclick="editProductStock(${p.id})" class="text-[#796A60] hover:text-[#34251F] hover:underline font-medium text-[11px]">
            Stock
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

function editProductStock(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  const newStock = prompt(`Update stock units for "${prod.name}":`, prod.stock);
  if (newStock !== null && !isNaN(newStock) && newStock.trim() !== "") {
    prod.stock = parseInt(newStock, 10);
    savePersistedProducts(prod);
    renderArtisanInventory();
    showToast(`Updated stock to ${prod.stock} units`);
  }
}

function openEditProductModal(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  if (typeof ensureProductPassport === "function") ensureProductPassport(prod);
  document.getElementById("editProdId").value = prod.id;
  document.getElementById("editProdPassportBadge").innerText = `Passport ID (Immutable): ${prod.passportId}`;
  document.getElementById("editProdTitle").value = prod.name;
  document.getElementById("editProdCategory").value = prod.category;
  document.getElementById("editProdPrice").value = prod.price;
  document.getElementById("editProdStock").value = prod.stock;
  document.getElementById("editProdDesc").value = prod.desc;
  document.getElementById("editProductModal").classList.remove("hidden");
}

function closeEditProductModal() {
  document.getElementById("editProductModal").classList.add("hidden");
}

function handleEditProductSubmit(e) {
  e.preventDefault();
  const id = parseInt(document.getElementById("editProdId").value, 10);
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;

  // Update product fields WITHOUT changing or duplicating passportId / qrGeneratedAt
  prod.name = document.getElementById("editProdTitle").value.trim();
  prod.category = document.getElementById("editProdCategory").value;
  prod.price = parseInt(document.getElementById("editProdPrice").value, 10);
  prod.stock = parseInt(document.getElementById("editProdStock").value, 10);
  prod.desc = document.getElementById("editProdDesc").value.trim();

  savePersistedProducts(prod);
  closeEditProductModal();
  renderArtisanInventory();
  renderDiscover();
  applyFilters();
  showToast(`Updated "${prod.name}" (Passport ${prod.passportId} preserved)`);
}

function registerNewProduct({ name, category, price, stock, desc, materials, artisan, state, img }) {
  const activeArtisan = getActiveStudioArtisan();
  const maxId = PRODUCTS.reduce((m, item) => Math.max(m, Number(item.id) || 0), 0);
  const newProduct = {
    id: maxId + 1,
    name,
    category,
    price,
    artisan: artisan || activeArtisan.name,
    state: state || activeArtisan.state,
    rating: 5.0,
    stock: stock || 10,
    desc,
    materials: materials || (typeof getMaterialsByCategory === "function" ? getMaterialsByCategory(category) : ""),
    img: img || getCategoryImageFallback(category),
    featured: false
  };

  if (typeof ensureProductPassport === "function") {
    ensureProductPassport(newProduct);
  }

  PRODUCTS.unshift(newProduct);
  savePersistedProducts(newProduct);
  renderArtisanInventory();
  renderDiscover();
  applyFilters();
  return newProduct;
}

function openAddProductModal() {
  document.getElementById("addProductModal").classList.remove("hidden");
}

function closeAddProductModal() {
  document.getElementById("addProductModal").classList.add("hidden");
}

function handleCreateProduct(e) {
  e.preventDefault();
  const title = document.getElementById("newProdTitle").value.trim();
  const cat = document.getElementById("newProdCategory").value;
  const price = parseInt(document.getElementById("newProdPrice").value, 10);
  const stock = parseInt(document.getElementById("newProdStock").value, 10);
  const desc = document.getElementById("newProdDesc").value.trim();

  const created = registerNewProduct({
    name: title,
    category: cat,
    price,
    stock,
    desc
  });

  closeAddProductModal();
  e.target.reset();
  showToast(`Published "${title}" & generated Craft Passport ${created.passportId}!`);
  if (typeof openPassportQrModal === "function") {
    openPassportQrModal(created.id);
  }
}

// --- 13. Admin Actions ---
function approveArtisan(btn) {
  const card = btn.closest(".p-4");
  card.style.opacity = "0.5";
  btn.innerText = "Approved ✓";
  btn.disabled = true;
  showToast("Artisan application approved and studio credentials sent.");
}

function rejectArtisan(btn) {
  const card = btn.closest(".p-4");
  card.remove();
  showToast("Application archived.");
}

// --- 14. UI Helpers ---
function updateBadges() {
  const totalCartQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("bagCountBadge").innerText = totalCartQty;
  document.getElementById("wishlistCountBadge").innerText = wishlist.length;
}

function showToast(msg) {
  const toast = document.getElementById("toastNotification");
  const msgEl = document.getElementById("toastMsg");
  if (!toast || !msgEl) return;

  msgEl.innerText = msg;
  toast.classList.remove("translate-y-24", "opacity-0");
  toast.classList.add("translate-y-0", "opacity-100");

  setTimeout(() => {
    toast.classList.add("translate-y-24", "opacity-0");
    toast.classList.remove("translate-y-0", "opacity-100");
  }, 3000);
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// --- 15. Initialization ---
window.addEventListener("DOMContentLoaded", async () => {
  loadPersistedProducts();
  await syncProductsFromServer();
  renderDiscover();
  renderArtisans();
  updateBadges();
  applyFilters();

  // Check if opened via scanned QR code (?passport=... or #passport=...)
  const params = new URLSearchParams(window.location.search);
  let passportQuery = params.get("passport");
  if (!passportQuery && window.location.hash.includes("passport=")) {
    passportQuery = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("passport");
  }
  if (passportQuery && typeof openCraftPassport === "function") {
    openCraftPassport(passportQuery);
  }

  if (typeof initHandsFreeWakeWord === "function") {
    initHandsFreeWakeWord();
  }
});
