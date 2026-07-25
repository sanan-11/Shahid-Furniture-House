/* ==========================================================================
   SHAHID FURNITURE HOUSE - INTERACTIVE SCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  console.log('Shahid Furniture House Initialized');
  
  // Navbar scroll background shift
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 10px 30px rgba(18, 11, 8, 0.12)';
      navbar.style.padding = '10px 0';
    } else {
      navbar.style.boxShadow = 'none';
      navbar.style.padding = '16px 0';
    }
  });

  // Calculate default price on page load
  calculateEstimate();
});

/* --------------------------------------------------------------------------
   1. HERO LIVE FINISH SELECTOR
   -------------------------------------------------------------------------- */
function switchHeroFinish(finishKey, labelText, imgSrc, btnElement) {
  const imgElement = document.getElementById('heroDynamicImg');
  const labelElement = document.getElementById('heroFinishLabel');
  
  if (!imgElement || !labelElement) return;

  // Fade transition
  imgElement.style.opacity = '0.3';
  imgElement.style.transform = 'scale(0.98)';

  setTimeout(() => {
    imgElement.src = imgSrc;
    labelElement.innerText = labelText;
    imgElement.style.opacity = '1';
    imgElement.style.transform = 'scale(1)';
  }, 250);

  // Update button active states
  const allSwatches = document.querySelectorAll('.swatch-btn');
  allSwatches.forEach(btn => btn.classList.remove('active'));
  if (btnElement) {
    btnElement.classList.add('active');
  }
}

/* --------------------------------------------------------------------------
   2. COLLECTION PRODUCT FILTERING
   -------------------------------------------------------------------------- */
function filterProducts(category, tabBtn) {
  const cards = document.querySelectorAll('.product-card');
  const tabs = document.querySelectorAll('.tab-btn');

  tabs.forEach(t => t.classList.remove('active'));
  if (tabBtn) tabBtn.classList.add('active');

  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.style.display = 'flex';
      card.style.opacity = '0';
      card.style.transform = 'translateY(15px)';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    } else {
      card.style.display = 'none';
    }
  });
}

/* --------------------------------------------------------------------------
   3. INTERACTIVE ROOM VISUALIZER
   -------------------------------------------------------------------------- */
const roomData = {
  living: {
    title: 'Shahid Royal Living Setup',
    image: 'assets/hero_sofa.png',
    furniture: 'Royal Teak Living Suite',
    details: '7-Seater Solid Teak Sofa Set with Turkish Emerald Velvet'
  },
  dining: {
    title: 'Imperial Rosewood Dining Hall',
    image: 'assets/royal_dining.png',
    furniture: 'Imperial 8-Chair Dining Suite',
    details: 'Solid Rosewood Dining Table with Carved Upholstered Chairs'
  },
  bedroom: {
    title: 'Sultan Carved Master Bedroom',
    image: 'assets/master_bedroom.png',
    furniture: 'The Sultan King Bedroom Suite',
    details: 'King Bed with Carved High Headboard & Matching Console'
  }
};

function updateRoomVisualizer(roomType, btn) {
  const data = roomData[roomType];
  if (!data) return;

  const stage = document.getElementById('visualizerStage');
  const title = document.getElementById('stageTitle');
  const name = document.getElementById('vizFurnitureName');
  const details = document.getElementById('vizFurnitureDetails');

  // Toggle active button
  const buttons = btn.parentElement.querySelectorAll('.opt-btn');
  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Smooth background change
  stage.style.opacity = '0.5';
  setTimeout(() => {
    stage.style.backgroundImage = `url('${data.image}')`;
    title.innerText = data.title;
    name.innerText = data.furniture;
    details.innerText = data.details;
    stage.style.opacity = '1';
  }, 300);
}

function changeWallTheme(colorHex, colorName, btn) {
  const stage = document.getElementById('visualizerStage');
  const themeTag = document.getElementById('stageThemeTag');
  
  if (themeTag) themeTag.innerText = `Theme: ${colorName}`;
  if (stage) stage.style.borderColor = colorHex;

  const buttons = btn.parentElement.querySelectorAll('.opt-btn');
  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

/* --------------------------------------------------------------------------
   4. BESPOKE ESTIMATOR & WHATSAPP EXPORT
   -------------------------------------------------------------------------- */
const basePrices = {
  sofa: 285000,
  dining: 340000,
  bed: 260000,
  majlis: 220000,
  credenza: 145000
};

const woodMultipliers = {
  teak: 1.25,
  rosewood: 1.15,
  mahogany: 1.0,
  walnut: 1.10
};

const fabricMultipliers = {
  velvet: 1.10,
  jacquard: 1.15,
  leather: 1.25,
  linen: 1.05
};

const sizeMultipliers = {
  standard: 1.0,
  large: 1.18,
  compact: 0.90
};

function calculateEstimate(event) {
  if (event) event.preventDefault();

  const itemType = document.getElementById('itemType').value;
  const woodChoice = document.getElementById('woodChoice').value;
  const fabricChoice = document.getElementById('fabricChoice').value;
  const customSize = document.getElementById('customSize').value;

  const base = basePrices[itemType] || 250000;
  const wMult = woodMultipliers[woodChoice] || 1.0;
  const fMult = fabricMultipliers[fabricChoice] || 1.0;
  const sMult = sizeMultipliers[customSize] || 1.0;

  const totalPrice = Math.round(base * wMult * fMult * sMult);
  const formattedPrice = `PKR ${totalPrice.toLocaleString('en-PK')}`;

  const priceDisplay = document.getElementById('estimateDisplay');
  if (priceDisplay) {
    priceDisplay.innerText = formattedPrice;
  }
}

function sendEstimateToWhatsApp() {
  const itemTypeSelect = document.getElementById('itemType');
  const woodChoiceSelect = document.getElementById('woodChoice');
  const fabricChoiceSelect = document.getElementById('fabricChoice');
  const customSizeSelect = document.getElementById('customSize');
  const priceDisplay = document.getElementById('estimateDisplay').innerText;

  const itemText = itemTypeSelect.options[itemTypeSelect.selectedIndex].text;
  const woodText = woodChoiceSelect.options[woodChoiceSelect.selectedIndex].text;
  const fabricText = fabricChoiceSelect.options[fabricChoiceSelect.selectedIndex].text;
  const sizeText = customSizeSelect.options[customSizeSelect.selectedIndex].text;

  const message = `*Custom Furniture Inquiry - Shahid Furniture House*%0A%0A` +
    `🛋️ *Furniture Piece:* ${itemText}%0A` +
    `🪵 *Wood Selection:* ${woodText}%0A` +
    `✨ *Fabric / Finish:* ${fabricText}%0A` +
    `📐 *Size Spec:* ${sizeText}%0A` +
    `💰 *Estimated Range:* ${priceDisplay}%0A%0A` +
    `Hello Shahid Furniture! I built this estimate on your website and would like to confirm final wood samples and order details.`;

  const whatsappUrl = `https://wa.me/923001234567?text=${message}`;
  window.open(whatsappUrl, '_blank');
}
