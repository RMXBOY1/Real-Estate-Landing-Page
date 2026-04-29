const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const filterButtons = document.querySelectorAll(".filter-btn");
const propertyCards = document.querySelectorAll(".property-card");
const searchForms = document.querySelectorAll(".search-panel");
const contactForm = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");
const calculator = document.querySelector(".calculator");
const paymentResult = document.querySelector("#paymentResult");
const newsletter = document.querySelector(".newsletter");
const propertyDetailRoot = document.querySelector("[data-property-detail]");
const WEB3FORMS_ACCESS_KEY = "PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const budgetOptions = {
  all: ["All", "$2k - $3.5k", "$3.5k - $5k", "$5k - $7k", "$450k - $750k", "$750k - $1.2M", "$1.2M - $2M", "$2M+"],
  buy: ["All", "$450k - $750k", "$750k - $1.2M", "$1.2M - $2M", "$2M+"],
  rent: ["All", "$2k - $3.5k", "$3.5k - $5k", "$5k - $7k", "$7k+"],
};

const properties = [
  {
    id: "oakridge-modern-residence",
    title: "Oakridge Modern Residence",
    status: "For Sale",
    type: "sale",
    price: "$1,245,000",
    location: "742 Willow Bend, Austin, TX",
    beds: "4 Beds",
    baths: "3 Baths",
    area: "3,180 sq ft",
    image: "images/31-photo-1600607687939-ce8a6c25118c-w1200.jpg",
    summary: "A refined modern residence with open living spaces, warm natural finishes, a chef-ready kitchen, and a private outdoor lounge designed for everyday comfort.",
    monthly: "$6,910/mo est.",
  },
  {
    id: "marina-crest-villa",
    title: "Marina Crest Villa",
    status: "For Sale",
    type: "sale",
    price: "$2,790,000",
    location: "52 Solana Drive, Miami, FL",
    beds: "5 Beds",
    baths: "5 Baths",
    area: "5,620 sq ft",
    image: "images/39-photo-1613977257363-707ba9348227-w1200.jpg",
    summary: "A resort-style villa with generous entertaining zones, a pool terrace, premium finishes, and indoor-outdoor living near the marina.",
    monthly: "$15,480/mo est.",
  },
  {
    id: "stonebridge-family-estate",
    title: "Stonebridge Family Estate",
    status: "For Sale",
    type: "sale",
    price: "$895,000",
    location: "9048 Cedar Glen, Charlotte, NC",
    beds: "4 Beds",
    baths: "4 Baths",
    area: "3,760 sq ft",
    image: "images/37-photo-1605276374104-dee2a0ed3cd6-w1200.jpg",
    summary: "A polished family estate with flexible rooms, a landscaped yard, formal dining, and strong neighborhood access.",
    monthly: "$4,960/mo est.",
  },
  {
    id: "northview-contemporary",
    title: "Northview Contemporary",
    status: "For Sale",
    type: "sale",
    price: "$1,675,000",
    location: "27 Ridge Hollow, Scottsdale, AZ",
    beds: "5 Beds",
    baths: "4 Baths",
    area: "4,280 sq ft",
    image: "images/26-photo-1600585154526-990dced4db0d-w1200.jpg",
    summary: "A contemporary desert home with dramatic light, clean architecture, premium surfaces, and private bedroom wings.",
    monthly: "$9,290/mo est.",
  },
  {
    id: "cypress-bay-retreat",
    title: "Cypress Bay Retreat",
    status: "For Sale",
    type: "sale",
    price: "$3,350,000",
    location: "12 Palmetto Key, Naples, FL",
    beds: "6 Beds",
    baths: "6 Baths",
    area: "6,140 sq ft",
    image: "images/45-photo-1628744448840-55bdb2497bd4-w1200.jpg",
    summary: "A private coastal retreat with expansive suites, poolside entertaining, generous parking, and refined resort details.",
    monthly: "$18,590/mo est.",
  },
  {
    id: "evergreen-lane-house",
    title: "Evergreen Lane House",
    status: "For Sale",
    type: "sale",
    price: "$1,080,000",
    location: "318 Evergreen Lane, Portland, OR",
    beds: "4 Beds",
    baths: "3 Baths",
    area: "3,020 sq ft",
    image: "images/15-photo-1600566752355-35792bedcfea-w1200.jpg",
    summary: "A bright, move-in-ready home with a quiet garden setting, updated kitchen, and flexible work-from-home space.",
    monthly: "$5,990/mo est.",
  },
  {
    id: "glasswood-hills-home",
    title: "Glasswood Hills Home",
    status: "For Sale",
    type: "sale",
    price: "$2,180,000",
    location: "66 Vista Ridge, Los Angeles, CA",
    beds: "4 Beds",
    baths: "4 Baths",
    area: "4,610 sq ft",
    image: "images/41-photo-1613977257592-4871e5fcd7c4-w1200.jpg",
    summary: "A hillside statement home with glass-wrapped living, city views, layered terraces, and architectural presence.",
    monthly: "$12,100/mo est.",
  },
  {
    id: "brookside-family-home",
    title: "Brookside Family Home",
    status: "For Sale",
    type: "sale",
    price: "$740,000",
    location: "509 Brookside Drive, Nashville, TN",
    beds: "3 Beds",
    baths: "3 Baths",
    area: "2,540 sq ft",
    image: "images/07-photo-1568605114967-8130f3a36994-w1200.jpg",
    summary: "A welcoming traditional home with a generous lawn, comfortable bedroom layout, and strong school district access.",
    monthly: "$4,110/mo est.",
  },
  {
    id: "summit-grove-residence",
    title: "Summit Grove Residence",
    status: "For Sale",
    type: "sale",
    price: "$1,520,000",
    location: "77 Summit Grove, Boulder, CO",
    beds: "4 Beds",
    baths: "3 Baths",
    area: "3,440 sq ft",
    image: "images/26-photo-1600585154526-990dced4db0d-w1200.jpg",
    summary: "A mountain-adjacent home with modern volume, large windows, trail access, and a relaxed indoor-outdoor plan.",
    monthly: "$8,430/mo est.",
  },
  {
    id: "riverfront-sky-apartment",
    title: "Riverfront Sky Apartment",
    status: "For Rent",
    type: "rent",
    price: "$5,850/mo",
    location: "1890 Harbor Line, Seattle, WA",
    beds: "3 Beds",
    baths: "2 Baths",
    area: "1,940 sq ft",
    image: "images/20-photo-1600566753190-17f0baa2a6c3-w1200.jpg",
    summary: "A premium apartment with skyline outlooks, refined interiors, secure parking, and an easy waterfront commute.",
    monthly: "$5,850 due monthly",
  },
  {
    id: "maple-court-townhome",
    title: "Maple Court Townhome",
    status: "For Rent",
    type: "rent",
    price: "$4,200/mo",
    location: "118 Maple Court, Denver, CO",
    beds: "3 Beds",
    baths: "3 Baths",
    area: "2,160 sq ft",
    image: "images/11-photo-1600047509807-ba8f99d2cdde-w1200.jpg",
    summary: "A polished townhome rental with private entry, attached parking, updated interiors, and quick access to parks.",
    monthly: "$4,200 due monthly",
  },
  {
    id: "parkline-loft-residence",
    title: "Parkline Loft Residence",
    status: "For Rent",
    type: "rent",
    price: "$3,150/mo",
    location: "611 Market Street, Chicago, IL",
    beds: "2 Beds",
    baths: "2 Baths",
    area: "1,420 sq ft",
    image: "images/18-photo-1600566753086-00f18fb6b3ea-w1200.jpg",
    summary: "A modern city loft with open kitchen, flexible living space, controlled access, and walkable dining.",
    monthly: "$3,150 due monthly",
  },
  {
    id: "hudson-studio-suite",
    title: "Hudson Studio Suite",
    status: "For Rent",
    type: "rent",
    price: "$2,650/mo",
    location: "43 West 21st Street, New York, NY",
    beds: "1 Bed",
    baths: "1 Bath",
    area: "820 sq ft",
    image: "images/35-photo-1600607688969-a5bfcd646154-w1200.jpg",
    summary: "A smartly planned suite with furnished comfort, natural light, and excellent access to transit and restaurants.",
    monthly: "$2,650 due monthly",
  },
  {
    id: "pacific-view-penthouse",
    title: "Pacific View Penthouse",
    status: "For Rent",
    type: "rent",
    price: "$6,400/mo",
    location: "806 Ocean Avenue, San Diego, CA",
    beds: "3 Beds",
    baths: "3 Baths",
    area: "2,480 sq ft",
    image: "images/13-photo-1600210492486-724fe5c67fb0-w1200.jpg",
    summary: "A coastal penthouse with elevated finishes, ocean air, generous entertaining space, and secure building amenities.",
    monthly: "$6,400 due monthly",
  },
  {
    id: "willow-park-duplex",
    title: "Willow Park Duplex",
    status: "For Rent",
    type: "rent",
    price: "$3,900/mo",
    location: "240 Willow Park, Dallas, TX",
    beds: "3 Beds",
    baths: "2 Baths",
    area: "1,870 sq ft",
    image: "images/28-photo-1600607687920-4e2a09cf159d-w1200.jpg",
    summary: "A bright duplex with open-plan living, updated fixtures, private outdoor space, and a practical commute.",
    monthly: "$3,900 due monthly",
  },
  {
    id: "arts-district-flat",
    title: "Arts District Flat",
    status: "For Rent",
    type: "rent",
    price: "$4,750/mo",
    location: "375 Gallery Row, Los Angeles, CA",
    beds: "2 Beds",
    baths: "2 Baths",
    area: "1,520 sq ft",
    image: "images/43-photo-1618221195710-dd6b41faaea6-w1200.jpg",
    summary: "A design-forward flat near galleries, dining, creative offices, and nightlife with upgraded common amenities.",
    monthly: "$4,750 due monthly",
  },
  {
    id: "central-market-apartment",
    title: "Central Market Apartment",
    status: "For Rent",
    type: "rent",
    price: "$2,950/mo",
    location: "84 Central Market, Phoenix, AZ",
    beds: "2 Beds",
    baths: "2 Baths",
    area: "1,310 sq ft",
    image: "images/28-photo-1600607687920-4e2a09cf159d-w1200.jpg",
    summary: "A clean, efficient apartment with modern appliances, strong building services, and excellent daily convenience.",
    monthly: "$2,950 due monthly",
  },
  {
    id: "harbor-point-residence",
    title: "Harbor Point Residence",
    status: "For Rent",
    type: "rent",
    price: "$7,100/mo",
    location: "19 Harbor Point, Boston, MA",
    beds: "4 Beds",
    baths: "3 Baths",
    area: "2,820 sq ft",
    image: "images/22-photo-1600566753376-12c8ab7fb75b-w1200.jpg",
    summary: "A larger rental residence with harbor access, multiple living zones, premium bedroom suites, and parking.",
    monthly: "$7,100 due monthly",
  },
  {
    id: "garden-view-loft",
    title: "Garden View Loft",
    status: "For Rent",
    type: "rent",
    price: "$3,600/mo",
    location: "1407 Garden View, Atlanta, GA",
    beds: "2 Beds",
    baths: "2 Baths",
    area: "1,610 sq ft",
    image: "images/33-photo-1600607688066-890987f18a86-w1200.jpg",
    summary: "A calm loft-style rental with leafy views, high ceilings, practical storage, and a warm modern finish palette.",
    monthly: "$3,600 due monthly",
  },
];

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    propertyCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.type !== filter;
    });
  });
});

searchForms.forEach((searchForm) => {
  const listingTypeSelect = searchForm.querySelector("[data-listing-type]");
  const budgetSelect = searchForm.querySelector("[data-budget-select]");

  if (listingTypeSelect && budgetSelect) {
    listingTypeSelect.addEventListener("change", () => {
      updateBudgetOptions(listingTypeSelect, budgetSelect);
    });
    updateBudgetOptions(listingTypeSelect, budgetSelect);
  }

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const target = searchForm.dataset.target || "#properties";
    const section = document.querySelector(target);

    if (section?.classList.contains("inventory-section")) {
      filterInventorySection(searchForm, section);
      return;
    }

    if (section?.querySelector(".property-slider")) {
      renderHomeSearchResults(searchForm, section);
      return;
    }

    section?.scrollIntoView({ behavior: "smooth" });
  });
});

function updateBudgetOptions(listingTypeSelect, budgetSelect) {
  const selectedValue = listingTypeSelect.value.toLowerCase();
  const options = budgetOptions[selectedValue] || budgetOptions.all;

  budgetSelect.innerHTML = options.map((option) => `<option>${option}</option>`).join("");
}

const getPriceNumber = (card) => {
  const priceText = card.querySelector(".property-top strong")?.textContent || "";
  return Number(priceText.replace(/[^0-9]/g, ""));
};

const getBudgetRange = (budgetText) => {
  const normalized = budgetText.toLowerCase();

  if (normalized === "all") return [0, Infinity];
  if (normalized.includes("$450k")) return [450000, 750000];
  if (normalized.includes("$750k")) return [750000, 1200000];
  if (normalized.includes("$1.2m")) return [1200000, 2000000];
  if (normalized.includes("$2m+")) return [2000000, Infinity];
  if (normalized.includes("$2k")) return [2000, 3500];
  if (normalized.includes("$3.5k")) return [3500, 5000];
  if (normalized.includes("$5k")) return [5000, 7000];
  if (normalized.includes("$7k+")) return [7000, Infinity];

  return [0, Infinity];
};

const getPropertyPriceNumber = (property) => {
  return Number(property.price.replace(/[^0-9]/g, ""));
};

const getPropertyTypeText = (property) => {
  const title = property.title.toLowerCase();

  if (title.includes("apartment") || title.includes("flat")) return "apartment";
  if (title.includes("villa")) return "villa";
  if (title.includes("townhome")) return "townhome";
  if (title.includes("studio") || title.includes("suite")) return "studio";
  if (title.includes("loft")) return "loft";

  return "house";
};

const getCardTypeText = (card) => {
  const title = card.querySelector("h3")?.textContent.toLowerCase() || "";

  if (title.includes("apartment") || title.includes("flat")) return "apartment";
  if (title.includes("villa")) return "villa";
  if (title.includes("townhome")) return "townhome";
  if (title.includes("studio") || title.includes("suite")) return "studio";
  if (title.includes("loft")) return "loft";

  return "house";
};

const createPropertyCard = (property) => {
  const tagClass = property.type === "rent" ? "tag muted" : "tag";

  return `
    <article class="property-card" data-type="${property.type}">
      <img src="${property.image}" alt="${property.title}">
      <div class="property-body">
        <div class="property-top">
          <span class="${tagClass}">${property.status}</span>
          <strong>${property.price}</strong>
        </div>
        <h3>${property.title}</h3>
        <p>${property.location}</p>
        <div class="property-meta">
          <span>${property.beds}</span>
          <span>${property.baths}</span>
          <span>${property.area}</span>
        </div>
      </div>
    </article>
  `;
};

const filterPropertiesFromForm = (form) => {
  const location = form.querySelector("input")?.value.trim().toLowerCase() || "";
  const selects = form.querySelectorAll("select");
  const listingTypeSelect = form.querySelector("[data-listing-type]");
  const budgetSelect = form.querySelector("[data-budget-select]");
  const selectedListingType = listingTypeSelect?.value.toLowerCase() || "all";
  const selectedType = listingTypeSelect ? selects[1]?.value.toLowerCase() || "all" : selects[0]?.value.toLowerCase() || "all";
  const selectedBudget = budgetSelect?.value || selects[1]?.value || "All";
  const [minBudget, maxBudget] = getBudgetRange(selectedBudget);

  return properties.filter((property) => {
    const text = `${property.title} ${property.location} ${property.status}`.toLowerCase();
    const type = getPropertyTypeText(property);
    const price = getPropertyPriceNumber(property);
    const locationMatches = !location || text.includes(location);
    const listingMatches = selectedListingType === "all" || (selectedListingType === "buy" && property.type === "sale") || (selectedListingType === "rent" && property.type === "rent");
    const typeMatches = selectedType === "all" || selectedType === type || (selectedType === "house" && type === "house");
    const budgetMatches = price >= minBudget && price <= maxBudget;

    return listingMatches && locationMatches && typeMatches && budgetMatches;
  });
};

const renderHomeSearchResults = (form, section) => {
  const slider = section.querySelector(".property-slider");
  const note = section.querySelector(".home-search-note");
  const results = filterPropertiesFromForm(form);

  slider.innerHTML = results.length
    ? results.map(createPropertyCard).join("")
    : `<div class="empty-state">No properties match this search. Try All budget or another location.</div>`;

  if (note) {
    note.textContent = results.length
      ? `${results.length} matching ${results.length === 1 ? "property" : "properties"} loaded from buy and rent listings.`
      : "No matching properties found.";
  }

  attachImageFallbacks(slider);
  attachPropertyCardLinks(slider);
  slider.scrollLeft = 0;
  section.scrollIntoView({ behavior: "smooth" });
};

const filterInventorySection = (form, section) => {
  const location = form.querySelector("input")?.value.trim().toLowerCase() || "";
  const selects = form.querySelectorAll("select");
  const selectedType = selects[0]?.value.toLowerCase() || "";
  const selectedBudget = selects[1]?.value || "";
  const [minBudget, maxBudget] = getBudgetRange(selectedBudget);
  const cards = section.querySelectorAll(".property-card");
  const note = form.nextElementSibling?.classList.contains("search-result-note")
    ? form.nextElementSibling
    : null;
  let visibleCount = 0;

  cards.forEach((card) => {
    const locationText = card.querySelector(".property-body p")?.textContent.toLowerCase() || "";
    const cardText = card.textContent.toLowerCase();
    const price = getPriceNumber(card);
    const cardType = getCardTypeText(card);
    const locationMatches = !location || locationText.includes(location) || cardText.includes(location);
    const typeMatches = !selectedType || selectedType === cardType || (selectedType === "house" && cardType === "house");
    const budgetMatches = price >= minBudget && price <= maxBudget;
    const isVisible = locationMatches && typeMatches && budgetMatches;

    card.hidden = !isVisible;
    if (isVisible) visibleCount++;
  });

  if (note) {
    note.textContent = visibleCount === 0
      ? "No properties match this search. Try another location, type, or budget."
      : `${visibleCount} matching ${visibleCount === 1 ? "property" : "properties"} found.`;
  }

  section.querySelector(".property-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const sendLeadEmail = async (form, note, subject, extraData = {}) => {
  if (WEB3FORMS_ACCESS_KEY === "PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE") {
    note.textContent = "Add your Web3Forms access key in script.js to receive this request by email.";
    return;
  }

  const formData = new FormData(form);
  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  formData.append("subject", subject);
  formData.append("from_name", "Havenly Estates Website");
  formData.append("botcheck", "");

  Object.entries(extraData).forEach(([key, value]) => {
    formData.append(key, value);
  });

  note.textContent = "Sending request...";

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      body: formData,
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Email could not be sent.");
    }

    note.textContent = "Thanks. Your request has been sent to our email.";
    form.reset();
  } catch (error) {
    note.textContent = "Sorry, the email could not be sent. Please try again.";
  }
};

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendLeadEmail(contactForm, formNote, "New consultation request from Havenly Estates");
  });
}

const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
};

const updatePayment = () => {
  if (!calculator || !paymentResult) {
    return;
  }

  const homePrice = Number(document.querySelector("#homePrice").value) || 0;
  const downPayment = Number(document.querySelector("#downPayment").value) || 0;
  const annualRate = Number(document.querySelector("#interestRate").value) || 0;
  const years = Number(document.querySelector("#loanTerm").value) || 30;
  const principal = Math.max(homePrice - downPayment, 0);
  const months = years * 12;
  const monthlyRate = annualRate / 100 / 12;

  const payment = monthlyRate === 0
    ? principal / months
    : principal * (monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);

  paymentResult.textContent = `${formatCurrency(payment)}/mo`;
};

if (calculator) {
  calculator.addEventListener("input", updatePayment);
  updatePayment();
}

if (newsletter) {
  newsletter.addEventListener("submit", (event) => {
    event.preventDefault();
    newsletter.reset();
  });
}

const slugify = (value) => {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
};

const attachImageFallbacks = (root = document) => {
  root.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.src = "images/24-photo-1600585154340-be6161a56a0c-w1200.jpg";
    }, { once: true });
  });
};

attachImageFallbacks();

const attachPropertyCardLinks = (root = document) => {
  root.querySelectorAll(".property-card").forEach((card) => {
    if (card.dataset.bound === "true") {
      return;
    }

    const title = card.querySelector("h3")?.textContent;
    const property = properties.find((item) => item.title === title || item.id === slugify(title || ""));

    if (!property) {
      return;
    }

    card.dataset.bound = "true";
    card.classList.add("clickable-card");
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", `View details for ${property.title}`);

    const openProperty = () => {
      window.location.href = `property-detail.html?id=${property.id}`;
    };

    card.addEventListener("click", openProperty);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProperty();
      }
    });
  });
};

attachPropertyCardLinks();

const renderPropertyDetail = () => {
  if (!propertyDetailRoot) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const property = properties.find((item) => item.id === params.get("id")) || properties[0];
  const actionText = property.type === "sale" ? "Start Purchase Checkout" : "Start Rental Application";
  const processTitle = property.type === "sale" ? "Purchase Plan" : "Rental Plan";
  const depositLabel = property.type === "sale" ? "Earnest deposit" : "Security deposit";
  const depositValue = property.type === "sale" ? "1% - 3% of offer" : "1 month rent";

  document.title = `${property.title} | Havenly Estates`;
  propertyDetailRoot.innerHTML = `
    <section class="detail-hero">
      <div>
        <a class="back-link" href="properties.html">Back to all properties</a>
        <p class="eyebrow">${property.status}</p>
        <h1>${property.title}</h1>
        <p>${property.location}</p>
      </div>
      <div class="detail-price">
        <span>${property.type === "sale" ? "Asking Price" : "Monthly Rent"}</span>
        <strong>${property.price}</strong>
        <small>${property.monthly}</small>
      </div>
    </section>

    <section class="detail-gallery">
      <img class="gallery-main" src="${property.image}" alt="${property.title}">
      <img src="images/16-photo-1600566752355-35792bedcfea-w800.jpg" alt="Property exterior detail">
      <img src="images/29-photo-1600607687920-4e2a09cf159d-w800.jpg" alt="Property living space">
      <img src="images/29-photo-1600607687920-4e2a09cf159d-w800.jpg" alt="Property kitchen">
    </section>

    <section class="detail-layout">
      <div class="detail-main">
        <div class="fact-row">
          <div><strong>${property.beds}</strong><span>Bedrooms</span></div>
          <div><strong>${property.baths}</strong><span>Bathrooms</span></div>
          <div><strong>${property.area}</strong><span>Interior</span></div>
          <div><strong>2021</strong><span>Built</span></div>
        </div>

        <article class="detail-panel">
          <p class="eyebrow">Overview</p>
          <h2>Property Details</h2>
          <p>${property.summary}</p>
          <p>This listing includes professional advisory support, guided documentation, offer preparation, deadline tracking, and a dedicated coordinator through every major step.</p>
        </article>

        <article class="detail-panel">
          <p class="eyebrow">Highlights</p>
          <h2>Features and Amenities</h2>
          <div class="amenity-grid">
            <span>Private parking</span>
            <span>Modern kitchen</span>
            <span>Smart climate control</span>
            <span>Outdoor living</span>
            <span>Premium appliances</span>
            <span>Secure access</span>
            <span>Natural light</span>
            <span>Storage space</span>
          </div>
        </article>

        <article class="detail-panel">
          <p class="eyebrow">${processTitle}</p>
          <h2>${property.type === "sale" ? "How buying this home works" : "How renting this home works"}</h2>
          <div class="checkout-steps">
            <div><span>01</span><strong>Schedule viewing</strong><p>Choose an in-person or virtual tour with a local advisor.</p></div>
            <div><span>02</span><strong>Submit documents</strong><p>${property.type === "sale" ? "Share financing proof and offer preferences." : "Share identity, income, and rental references."}</p></div>
            <div><span>03</span><strong>Review terms</strong><p>${property.type === "sale" ? "Compare price, contingencies, inspection, and closing dates." : "Review lease length, move-in date, deposits, and included services."}</p></div>
            <div><span>04</span><strong>Checkout request</strong><p>Send your application or offer request for advisor review.</p></div>
          </div>
        </article>

        <article class="detail-panel">
          <p class="eyebrow">Location</p>
          <h2>Neighborhood Snapshot</h2>
          <div class="map-box">
            <div>
              <strong>${property.location}</strong>
              <span>Nearby dining, schools, parks, shopping, and major commute routes.</span>
            </div>
          </div>
        </article>
      </div>

      <aside class="checkout-card">
        <p class="eyebrow">${property.status}</p>
        <h2>${actionText}</h2>
        <div class="checkout-summary">
          <div><span>Property</span><strong>${property.title}</strong></div>
          <div><span>Price</span><strong>${property.price}</strong></div>
          <div><span>${depositLabel}</span><strong>${depositValue}</strong></div>
          <div><span>Advisor fee</span><strong>Included</strong></div>
        </div>
        <form class="detail-form">
          <input type="text" name="name" placeholder="Full name" aria-label="Full name" required>
          <input type="email" name="email" placeholder="Email address" aria-label="Email address" required>
          <input type="tel" name="phone" placeholder="Phone number" aria-label="Phone number">
          <select name="preferred_step" aria-label="Preferred next step">
            <option>Schedule a tour</option>
            <option>${property.type === "sale" ? "Prepare an offer" : "Start rental application"}</option>
            <option>Ask a question</option>
          </select>
          <textarea name="message" placeholder="Message or preferred date" aria-label="Message"></textarea>
          <button type="submit">${actionText}</button>
          <p class="form-note" aria-live="polite"></p>
        </form>
      </aside>
    </section>
  `;

  attachImageFallbacks(propertyDetailRoot);

  const detailForm = propertyDetailRoot.querySelector(".detail-form");
  const detailNote = propertyDetailRoot.querySelector(".form-note");

  detailForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendLeadEmail(detailForm, detailNote, `New ${property.status.toLowerCase()} lead: ${property.title}`, {
      property_title: property.title,
      property_price: property.price,
      property_location: property.location,
      property_type: property.type,
    });
  });
};

renderPropertyDetail();
