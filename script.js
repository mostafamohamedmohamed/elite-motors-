// Dummy car data
const cars = [
  {
    id: 1,
    name: "Luxury Sedan LX 2024",
    segment: "Sedan",
    price: 189000,
    year: 2024,
    fuel: "petrol",
    transmission: "automatic",
    km: 0,
    tag: "New arrival",
    image: "images/4.jpg"
  },
  {
    id: 2,
    name: "Premium SUV X-Line 2024",
    segment: "SUV",
    price: 245000,
    year: 2024,
    fuel: "hybrid",
    transmission: "automatic",
    km: 0,
    tag: "Best seller",
    image: "images/6.jpg"
  },
  {
    id: 3,
    name: "Electric City EV 2023",
    segment: "Hatchback",
    price: 165000,
    year: 2023,
    fuel: "electric",
    transmission: "automatic",
    km: 0,
    tag: "Electric",
    image: "images/9.jpg"
  },
  {
    id: 4,
    name: "Sport Coupe RS 2023",
    segment: "Coupe",
    price: 210000,
    year: 2023,
    fuel: "petrol",
    transmission: "manual",
    km: 0,
    tag: "Sport",
    image: "images/5.jpg"
  },
  {
    id: 5,
    name: "Family SUV Comfort 2022",
    segment: "SUV",
    price: 185000,
    year: 2022,
    fuel: "diesel",
    transmission: "automatic",
    km: 0,
    tag: "Family choice",
    image: "images/7.jpg"
  },
  {
    id: 6,
    name: "Business Sedan Classic 2022",
    segment: "Sedan",
    price: 155000,
    year: 2022,
    fuel: "petrol",
    transmission: "automatic",
    km: 0,
    tag: "Value",
    image: "images/10.jpg"
  },
];

const carsGrid = document.getElementById("carsGrid");
const priceInput = document.getElementById("price");
const modelInput = document.getElementById("model");
const yearInput = document.getElementById("year");
const fuelSelect = document.getElementById("fuel");
const transmissionSelect = document.getElementById("transmission");
const applyBtn = document.getElementById("applyFilters");
const resetBtn = document.getElementById("resetFilters");

let revealObserver;

// render car cards
function renderCars(list) {
  carsGrid.innerHTML = "";
  if (!list.length) {
    carsGrid.innerHTML =
      '<p style="color:#a3a7b7;font-size:0.9rem;">No cars match your filters. Try adjusting your search.</p>';
    return;
  }

  list.forEach((car) => {
    const card = document.createElement("article");
    card.className = "car-card reveal-on-scroll";
    card.innerHTML = `
      <div class="car-media">
        <img src="${car.image}" alt="${car.name}">
        <span class="car-tag">${car.tag}</span>
      </div>
      <div class="car-body">
        <div class="car-title">${car.name}</div>
        <div class="car-price">${car.price.toLocaleString()} SAR</div>
        <div class="car-specs">
          <span>${car.segment}</span>
          <span>${car.year}</span>
          <span>${car.fuel}</span>
          <span>${car.transmission}</span>
          <span>${car.km} km</span>
        </div>
        <div class="car-footer">
          <span>0 km · agency</span>
          <button class="btn btn-outline btn-sm">View details</button>
        </div>
      </div>
    `;
    carsGrid.appendChild(card);
  });

  attachRevealObserver();
}

// filters
function applyFilters() {
  const maxPrice = Number(priceInput.value) || Infinity;
  const model = modelInput.value.toLowerCase().trim();
  const minYear = Number(yearInput.value) || 0;
  const fuel = fuelSelect.value;
  const transmission = transmissionSelect.value;

  const filtered = cars.filter((car) => {
    if (car.price > maxPrice) return false;
    if (car.year < minYear) return false;
    if (fuel && car.fuel !== fuel) return false;
    if (transmission && car.transmission !== transmission) return false;
    if (model) {
      const target = (car.name + " " + car.segment).toLowerCase();
      if (!target.includes(model)) return false;
    }
    return true;
  });

  renderCars(filtered);
}

function resetFilters() {
  priceInput.value = "";
  modelInput.value = "";
  yearInput.value = "";
  fuelSelect.value = "";
  transmissionSelect.value = "";
  renderCars(cars);
}

// Scroll reveal with IntersectionObserver
function attachRevealObserver() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll:not(.is-visible)');

  if (!revealObserver) {
    const options = {
      root: null,
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    };

    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, options);
  }

  revealElements.forEach((el) => revealObserver.observe(el));
}

// Init
renderCars(cars);
applyBtn.addEventListener("click", applyFilters);
resetBtn.addEventListener("click", resetFilters);
attachRevealObserver();
