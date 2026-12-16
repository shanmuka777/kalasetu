/**
 * KalaSetu Digital Craft Passport & QR Code Engine
 * Generates immutable digital identities, scannable QR codes,
 * PNG downloads, printable product labels, and the public Craft Passport view.
 */

const PASSPORT_STORAGE_KEY = "kalasetu_public_base_url";

function getCraftProcessByCategory(category) {
  const map = {
    "Pottery": "Hand-thrown on a traditional potter's wheel using locally sourced riverbed clay, sun-dried, and slow-fired in wood or gas kilns.",
    "Handloom": "Spun and woven on traditional handlooms using natural plant or mineral dyes and heritage regional motif techniques.",
    "Bamboo": "Harvested mature bamboo split, seasoned, and hand-plaited using generations-old northeastern weaving patterns.",
    "Wooden crafts": "Seasoned solid timber hand-carved with traditional chisels and finished with natural oils or vegetable lacquer.",
    "Jewellery": "Hand-crafted in small batches using traditional lost-wax casting, hand-forging, and fine heritage filigree work.",
    "Traditional art": "Hand-painted on handmade paper or treated cloth using natural mineral/botanical pigments and fine bamboo nibs."
  };
  return map[category] || "Individually crafted by hand using traditional Indian techniques passed down across generations.";
}

function getMaterialsByCategory(category) {
  const map = {
    "Pottery": "Natural stoneware & terracotta clay, mineral slip glazes",
    "Handloom": "Handspun organic cotton / pure silk, natural botanical dyes",
    "Bamboo": "Seasoned Assam cane & sustainably harvested bamboo, beeswax finish",
    "Wooden crafts": "Seasoned hardwood / ivory wood, natural vegetable lacquer",
    "Jewellery": "Hand-cast bell metal / 92.5 silver, natural wax & mineral patina",
    "Traditional art": "Handmade cotton paper / silk canvas, natural earth & twig pigments"
  };
  return map[category] || "Natural, sustainably sourced regional craft materials";
}

/**
 * Ensures a product has a single immutable Digital Craft Passport.
 * Never overwrites or duplicates an existing passportId when a product is edited.
 */
function ensureProductPassport(product) {
  if (!product) return product;
  if (!product.passportId) {
    const padded = String(product.id).padStart(4, "0");
    const slugPart = (product.name || "CRAFT")
      .replace(/[^a-zA-Z0-9]/g, "")
      .toUpperCase()
      .slice(0, 4)
      .padEnd(4, "X");
    product.passportId = `KSP-2026-${padded}-${slugPart}`;
  }
  if (!product.qrGeneratedAt) {
    product.qrGeneratedAt = new Date().toISOString();
  }
  if (!product.authenticityHash) {
    let hash = 0;
    const raw = `${product.passportId}|${product.artisan}|${product.state}`;
    for (let i = 0; i < raw.length; i++) {
      hash = ((hash << 5) - hash) + raw.charCodeAt(i);
      hash |= 0;
    }
    product.authenticityHash = `KS-AUTH-${Math.abs(hash).toString(16).toUpperCase().padStart(6, "0")}`;
  }
  if (!product.materials) {
    product.materials = getMaterialsByCategory(product.category);
  }
  if (!product.craftProcess) {
    product.craftProcess = getCraftProcessByCategory(product.category);
  }
  if (!product.giStatus) {
    product.giStatus = "Verified Handmade • Indian Heritage Craft";
  }
  return product;
}

function initializeAllPassports() {
  if (!Array.isArray(PRODUCTS)) return;
  PRODUCTS.forEach(p => ensureProductPassport(p));
}

function getConfiguredBaseUrl() {
  const saved = localStorage.getItem(PASSPORT_STORAGE_KEY);
  if (saved && saved.trim()) {
    return saved.trim().replace(/\/+$/, "");
  }
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    const pathDir = window.location.pathname.replace(/\/index\.html$/i, "").replace(/\/+$/, "");
    return `${window.location.origin}${pathDir}`;
  }
  return "http://localhost:8080";
}

function setConfiguredBaseUrl(url) {
  const clean = (url || "").trim().replace(/\/+$/, "");
  if (clean) {
    localStorage.setItem(PASSPORT_STORAGE_KEY, clean);
  } else {
    localStorage.removeItem(PASSPORT_STORAGE_KEY);
  }
}

function getPassportUrl(product) {
  ensureProductPassport(product);
  const base = getConfiguredBaseUrl();
  return `${base}/?passport=${encodeURIComponent(product.passportId)}`;
}

/**
 * Renders a crisp scannable QR code onto a <canvas> element using qrcode-generator.
 */
function drawQrToCanvas(canvas, text, size = 280, margin = 16) {
  if (!canvas) return false;
  const ctx = canvas.getContext("2d");
  canvas.width = size;
  canvas.height = size;

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, size, size);

  if (typeof window.qrcode !== "function") {
    ctx.fillStyle = "#34251F";
    ctx.font = "12px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("QR library offline", size / 2, size / 2);
    return false;
  }

  const qr = window.qrcode(0, "M");
  qr.addData(text);
  qr.make();

  const moduleCount = qr.getModuleCount();
  const available = size - margin * 2;
  const cellSize = available / moduleCount;

  ctx.fillStyle = "#34251F";
  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      if (qr.isDark(row, col)) {
        const x = Math.floor(margin + col * cellSize);
        const y = Math.floor(margin + row * cellSize);
        const w = Math.ceil(margin + (col + 1) * cellSize) - x;
        const h = Math.ceil(margin + (row + 1) * cellSize) - y;
        ctx.fillRect(x, y, w, h);
      }
    }
  }
  return true;
}

// --- Modal: View / Download QR Code & Printable Label ---
let activeQrModalProductId = null;

function openPassportQrModal(productId) {
  const p = PRODUCTS.find(item => item.id === productId);
  if (!p) return;
  ensureProductPassport(p);
  activeQrModalProductId = p.id;

  const modal = document.getElementById("passportQrModal");
  if (!modal) return;

  document.getElementById("qrModalProductName").innerText = p.name;
  document.getElementById("qrModalArtisan").innerText = `${p.artisan} · ${p.state} · ₹${p.price.toLocaleString("en-IN")}`;
  document.getElementById("qrModalPassportId").innerText = p.passportId;

  const baseInput = document.getElementById("qrBaseUrlInput");
  if (baseInput) {
    baseInput.value = getConfiguredBaseUrl();
  }

  refreshQrModalPreview();
  modal.classList.remove("hidden");

  // Auto-fetch LAN IP hint if running under localhost so user can scan with phone
  if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    fetch("/api/network-info")
      .then(r => r.ok ? r.json() : null)
      .then(info => {
        const hintBtn = document.getElementById("useLanIpBtn");
        if (hintBtn && info && info.lanUrl) {
          hintBtn.dataset.lanUrl = info.lanUrl;
          hintBtn.innerText = `Use Wi-Fi IP for phone scan (${info.lanUrl})`;
          hintBtn.classList.remove("hidden");
        }
      })
      .catch(() => {});
  }
}

function closePassportQrModal() {
  const modal = document.getElementById("passportQrModal");
  if (modal) modal.classList.add("hidden");
}

function applyQrBaseUrl() {
  const input = document.getElementById("qrBaseUrlInput");
  if (!input) return;
  setConfiguredBaseUrl(input.value);
  refreshQrModalPreview();
  showToast("Updated QR base URL for smartphone scanning");
}

function applyLanIpToQr() {
  const btn = document.getElementById("useLanIpBtn");
  const input = document.getElementById("qrBaseUrlInput");
  if (btn && btn.dataset.lanUrl && input) {
    input.value = btn.dataset.lanUrl;
    setConfiguredBaseUrl(btn.dataset.lanUrl);
    refreshQrModalPreview();
    showToast("QR URL switched to your Wi-Fi LAN IP!");
  }
}

function refreshQrModalPreview() {
  const p = PRODUCTS.find(item => item.id === activeQrModalProductId);
  if (!p) return;
  const url = getPassportUrl(p);
  const urlEl = document.getElementById("qrModalTargetUrl");
  if (urlEl) {
    urlEl.innerText = url;
    urlEl.href = url;
  }
  const canvas = document.getElementById("passportQrCanvas");
  drawQrToCanvas(canvas, url, 260, 14);
}

function copyPassportLink() {
  const p = PRODUCTS.find(item => item.id === activeQrModalProductId);
  if (!p) return;
  const url = getPassportUrl(p);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => showToast("Craft Passport link copied!"));
  } else {
    prompt("Copy Digital Craft Passport URL:", url);
  }
}

function downloadPassportQrPng(productId) {
  const targetId = productId || activeQrModalProductId;
  const p = PRODUCTS.find(item => item.id === targetId);
  if (!p) return;
  const url = getPassportUrl(p);

  const exportCanvas = document.createElement("canvas");
  drawQrToCanvas(exportCanvas, url, 600, 36);

  const link = document.createElement("a");
  link.download = `${p.passportId}-QR.png`;
  link.href = exportCanvas.toDataURL("image/png");
  link.click();
  showToast(`Downloaded QR PNG for "${p.name}"`);
}

/**
 * Generates a high-resolution Printable Product Label (PNG) with KalaSetu branding,
 * Product Name, Artisan Origin, Price, Passport ID, and Scannable QR Code.
 */
function downloadPrintablePassportLabel(productId) {
  const targetId = productId || activeQrModalProductId;
  const p = PRODUCTS.find(item => item.id === targetId);
  if (!p) return;
  ensureProductPassport(p);
  const url = getPassportUrl(p);

  const canvas = document.createElement("canvas");
  const W = 900;
  const H = 520;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Cream card background
  ctx.fillStyle = "#FAF7F2";
  ctx.fillRect(0, 0, W, H);

  // Outer border
  ctx.strokeStyle = "#34251F";
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, W - 36, H - 36);

  // Inner terracotta accent rule
  ctx.strokeStyle = "#A64B32";
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  // Left side: Brand & Product Details
  ctx.fillStyle = "#A64B32";
  ctx.font = "bold 36px Georgia, serif";
  ctx.fillText("KalaSetu", 56, 86);

  ctx.fillStyle = "#796A60";
  ctx.font = "600 13px Inter, sans-serif";
  ctx.fillText("DIGITAL CRAFT PASSPORT  •  VERIFIED HANDMADE", 56, 112);

  // Divider
  ctx.fillStyle = "#E8DFD5";
  ctx.fillRect(56, 132, 460, 2);

  // Category pill
  ctx.fillStyle = "#EEE5D9";
  ctx.fillRect(56, 154, 170, 28);
  ctx.fillStyle = "#A64B32";
  ctx.font = "bold 13px Inter, sans-serif";
  ctx.fillText((p.category || "HANDCRAFT").toUpperCase(), 68, 173);

  // Product Name (wrapped up to 2 lines)
  ctx.fillStyle = "#34251F";
  ctx.font = "bold 30px Georgia, serif";
  const words = (p.name || "").split(" ");
  let line1 = "";
  let line2 = "";
  words.forEach(w => {
    if ((line1 + " " + w).trim().length <= 24 && !line2) {
      line1 = (line1 + " " + w).trim();
    } else {
      line2 = (line2 + " " + w).trim();
    }
  });
  ctx.fillText(line1, 56, 224);
  if (line2) {
    ctx.fillText(line2, 56, 262);
  }

  // Artisan & Origin
  const yBase = line2 ? 305 : 275;
  ctx.fillStyle = "#46634D";
  ctx.font = "600 18px Inter, sans-serif";
  ctx.fillText(`Crafted by ${p.artisan}`, 56, yBase);

  ctx.fillStyle = "#796A60";
  ctx.font = "16px Inter, sans-serif";
  ctx.fillText(`Origin: ${p.state}, India`, 56, yBase + 28);

  // Price
  ctx.fillStyle = "#34251F";
  ctx.font = "bold 32px Inter, sans-serif";
  ctx.fillText(`₹${Number(p.price).toLocaleString("en-IN")}`, 56, yBase + 82);

  // Passport ID footer
  ctx.fillStyle = "#796A60";
  ctx.font = "13px monospace";
  ctx.fillText(`Passport ID: ${p.passportId}`, 56, 462);

  // Right side: QR code white frame
  const qrSize = 310;
  const qrX = W - qrSize - 56;
  const qrY = 74;
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);
  ctx.strokeStyle = "#E8DFD5";
  ctx.lineWidth = 2;
  ctx.strokeRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);

  const qrTemp = document.createElement("canvas");
  drawQrToCanvas(qrTemp, url, qrSize, 14);
  ctx.drawImage(qrTemp, qrX, qrY);

  ctx.fillStyle = "#34251F";
  ctx.font = "600 14px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Scan to verify authenticity & artisan story", qrX + qrSize / 2, qrY + qrSize + 36);

  const link = document.createElement("a");
  link.download = `${p.passportId}-Label.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast(`Downloaded printable label for "${p.name}"`);
}

function printPassportLabel(productId) {
  const targetId = productId || activeQrModalProductId;
  const p = PRODUCTS.find(item => item.id === targetId);
  if (!p) return;
  ensureProductPassport(p);
  const url = getPassportUrl(p);

  const qrTemp = document.createElement("canvas");
  drawQrToCanvas(qrTemp, url, 260, 12);
  const qrDataUrl = qrTemp.toDataURL("image/png");

  const win = window.open("", "_blank", "width=760,height=540");
  if (!win) {
    showToast("Popup blocked — use Download Printable Label PNG instead.");
    return;
  }
  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${escapeHtml(p.name)} — Craft Passport Label</title>
      <style>
        body { font-family: Georgia, serif; background: #FAF7F2; color: #34251F; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
        .label { border: 3px solid #34251F; outline: 2px solid #A64B32; outline-offset: -8px; background: #FAF7F2; padding: 28px 32px; width: 640px; display: flex; justify-content: space-between; align-items: center; gap: 24px; }
        .brand { color: #A64B32; font-size: 26px; font-weight: bold; }
        .tag { font-family: sans-serif; font-size: 10px; letter-spacing: 1.5px; color: #796A60; margin-bottom: 12px; }
        .title { font-size: 24px; margin: 8px 0; }
        .meta { font-family: sans-serif; font-size: 13px; color: #46634D; font-weight: 600; }
        .origin { font-family: sans-serif; font-size: 12px; color: #796A60; margin-top: 4px; }
        .price { font-family: sans-serif; font-size: 24px; font-weight: bold; margin-top: 16px; }
        .pid { font-family: monospace; font-size: 11px; color: #796A60; margin-top: 16px; }
        .qrBox { background: #fff; padding: 10px; border: 1px solid #E8DFD5; text-align: center; }
        .qrCap { font-family: sans-serif; font-size: 10px; color: #34251F; margin-top: 6px; }
      </style>
    </head>
    <body>
      <div class="label">
        <div>
          <div class="brand">KalaSetu</div>
          <div class="tag">DIGITAL CRAFT PASSPORT • VERIFIED HANDMADE</div>
          <div class="title">${escapeHtml(p.name)}</div>
          <div class="meta">Crafted by ${escapeHtml(p.artisan)}</div>
          <div class="origin">Origin: ${escapeHtml(p.state)}, India • ${escapeHtml(p.category)}</div>
          <div class="price">₹${Number(p.price).toLocaleString("en-IN")}</div>
          <div class="pid">Passport ID: ${escapeHtml(p.passportId)}</div>
        </div>
        <div class="qrBox">
          <img src="${qrDataUrl}" width="180" height="180" alt="QR" />
          <div class="qrCap">Scan to verify authenticity</div>
        </div>
      </div>
      <script>window.onload = function() { window.print(); };<\/script>
    </body>
    </html>
  `);
  win.document.close();
}

// --- Public Digital Craft Passport Page ---
function openCraftPassport(identifier) {
  const p = PRODUCTS.find(item =>
    item.passportId === identifier ||
    String(item.id) === String(identifier)
  );
  if (!p) {
    showToast("Craft Passport not found.");
    switchView("discover");
    return;
  }
  ensureProductPassport(p);
  const artisanObj = ARTISANS.find(a => a.name.toLowerCase() === (p.artisan || "").toLowerCase()) || {
    name: p.artisan,
    state: p.state,
    city: p.state,
    craft: p.category,
    years: 10,
    rating: p.rating || 4.9,
    bio: `${p.artisan} preserves generational Indian craft traditions from ${p.state}.`,
    img: p.img
  };

  const url = getPassportUrl(p);

  document.getElementById("passportBadgeId").innerText = p.passportId;
  document.getElementById("passportAuthHash").innerText = p.authenticityHash;
  document.getElementById("passportIssuedDate").innerText = new Date(p.qrGeneratedAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });

  document.getElementById("passportImg").src = p.img;
  document.getElementById("passportCategory").innerText = p.category;
  document.getElementById("passportTitle").innerText = p.name;
  document.getElementById("passportOrigin").innerText = `${artisanObj.city ? artisanObj.city + ", " : ""}${p.state}, India`;
  document.getElementById("passportPrice").innerText = `₹${Number(p.price).toLocaleString("en-IN")}`;
  document.getElementById("passportRating").innerText = `★ ${p.rating || 4.9} Verified Craft`;
  document.getElementById("passportDesc").innerText = p.desc;
  document.getElementById("passportMaterials").innerText = p.materials || getMaterialsByCategory(p.category);
  document.getElementById("passportProcess").innerText = p.craftProcess || getCraftProcessByCategory(p.category);
  document.getElementById("passportGiStatus").innerText = p.giStatus;

  // Artisan Section
  document.getElementById("passportArtisanImg").src = artisanObj.img || p.img;
  document.getElementById("passportArtisanName").innerText = artisanObj.name;
  document.getElementById("passportArtisanCraft").innerText = `${artisanObj.craft} · ${artisanObj.years || 10} yrs experience`;
  document.getElementById("passportArtisanBio").innerText = artisanObj.bio;

  // Action Buttons
  const buyBtn = document.getElementById("passportAddToBagBtn");
  buyBtn.onclick = () => addToBag(p.id, 1);
  const viewProductBtn = document.getElementById("passportViewProductBtn");
  viewProductBtn.onclick = () => openProductDetail(p.id);
  const dlPngBtn = document.getElementById("passportPageDownloadQrBtn");
  dlPngBtn.onclick = () => downloadPassportQrPng(p.id);
  const dlLabelBtn = document.getElementById("passportPageDownloadLabelBtn");
  dlLabelBtn.onclick = () => downloadPrintablePassportLabel(p.id);

  // Draw QR on Public Passport Page
  const canvas = document.getElementById("passportPublicQrCanvas");
  drawQrToCanvas(canvas, url, 150, 8);

  // Update URL bar smoothly without reloading
  try {
    const newUrl = `${window.location.pathname}?passport=${encodeURIComponent(p.passportId)}`;
    window.history.replaceState({ passportId: p.passportId }, "", newUrl);
  } catch (e) {}

  switchView("craft-passport");
}
