const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

const locationSelector = document.getElementById('locationSelector');
const locationTrigger = document.getElementById('locationTrigger');
const locationValue = document.getElementById('locationValue');
const searchInput = document.getElementById('locationSearchInput');
const saveBtn = document.getElementById('saveLocationBtn');
const currentLocationBtn = document.getElementById('currentLocationBtn');

// Toggle dropdown open/close
locationTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    locationSelector.classList.toggle('active');
});

document.addEventListener('click', (e) => {
    if (!locationSelector.contains(e.target)) {
        locationSelector.classList.remove('active');
    }
});

searchInput.addEventListener('input', () => {
    const hasValue = searchInput.value.trim().length > 0;
    saveBtn.disabled = !hasValue;
    saveBtn.classList.toggle('enabled', hasValue);
});

saveBtn.addEventListener('click', () => {
    if (saveBtn.disabled) return;
    setDeliveryLocation(searchInput.value.trim());
    locationSelector.classList.remove('active');
});

currentLocationBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser.');
        return;
    }

    const originalHTML = currentLocationBtn.innerHTML;
    currentLocationBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Locating...';

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            setDeliveryLocation('Current Location');
            currentLocationBtn.innerHTML = originalHTML;
            locationSelector.classList.remove('active');
        },
        () => {
            alert('Unable to retrieve your location. Please allow location access or search manually.');
            currentLocationBtn.innerHTML = originalHTML;
        }
    );
});

function setDeliveryLocation(address) {
    const label = address.length > 22 ? address.slice(0, 22) + '…' : address;
    locationValue.innerHTML = `${label} <i class="fa-solid fa-chevron-up location-chevron"></i>`;
    searchInput.value = '';
    saveBtn.disabled = true;
    saveBtn.classList.remove('enabled');
}

// Sort dropdown
const sortDropdown = document.getElementById('sortDropdown');
const sortTrigger = document.getElementById('sortTrigger');
const sortMenu = document.getElementById('sortMenu');
const sortLabel = document.getElementById('sortLabel');

sortTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    sortDropdown.classList.toggle('active');
});

sortMenu.querySelectorAll('li').forEach(item => {
    item.addEventListener('click', () => {
        sortLabel.textContent = item.dataset.value;
        sortMenu.querySelectorAll('li').forEach(li => li.classList.remove('selected'));
        item.classList.add('selected');
        sortDropdown.classList.remove('active');
        // TODO: trigger actual sort/filter logic here
    });
});

document.addEventListener('click', (e) => {
    if (!sortDropdown.contains(e.target)) sortDropdown.classList.remove('active');
});

// Banner carousel
const bannerTrack = document.getElementById('bannerTrack');
const dots = document.querySelectorAll('.dot');
const slides = document.querySelectorAll('.banner-slide');
let currentSlide = 0;
let autoplayTimer;

function goToSlide(index) {
    currentSlide = index;
    bannerTrack.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.dataset.index));
        resetAutoplay();
    });
});

function startAutoplay() {
    autoplayTimer = setInterval(() => {
        goToSlide((currentSlide + 1) % slides.length);
    }, 5000);
}

function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
}

startAutoplay();

// Optional: set logged-in user's name
function setUserName(name) {
    document.getElementById('userName').textContent = name;
}

// Tiffin Partners — data-driven cards
// Add more partners by pushing objects into this array.
// subscribe:true renders "Order Now + Subscribe", subscribe:false renders a single full-width "Order Now".
// type: "veg" (green square badge) or "non-veg" (brown/red triangle badge) on the logo.
const partnersData = [
    {
        name: "Annpurni Cloud Kitchen",
        logo: "../assets/images/annpurni_cloud.png",
        verified: true,
        rating: 5.0,
        reviewCount: 4,
        price: 110,
        subscribe: true,
        type: "non-veg", // TODO: confirm actual type for this partner
    },
    {
        name: "Naiza Food",
        logo: "../assets/images/naiza_food.jpg",
        verified: true,
        rating: 5.0,
        reviewCount: 2,
        price: 100,
        subscribe: false,
        type: "veg",
    },
    {
        name: "HIGHSWAAD",
        logo: "../assets/images/highswaad-tiffin.jpg",
        verified: true,
        rating: 5.0,
        reviewCount: 2,
        price: 90,
        subscribe: true,
        type: "non-veg",
    },
    {
        name: "11:11 Meals",
        logo: "../assets/images/food-placeholder.svg",
        verified: true,
        rating: 5.0,
        reviewCount: 1,
        price: 99,
        subscribe: false,
        type: "veg",
    },
    {
        name: "Perfect Foods",
        logo: "../assets/images/perfect-foods.png",
        verified: true,
        rating: 5.0,
        reviewCount: 17,
        price: 120,
        subscribe: true,
        type: "veg",
    },
    {
        name: "Mom's Kitchen",
        logo: "../assets/images/Mom's-Kitchen.jpg",
        verified: true,
        rating: 5.0,
        reviewCount: 7,
        price: 110,
        subscribe: true,
        type: "veg",
    }
];

function renderFoodTypeBadge(type) {
    if (type === "veg") {
        return `<span class="food-type-badge veg"></span>`;
    }
    if (type === "non-veg") {
        return `<span class="food-type-badge non-veg"><span class="triangle"></span></span>`;
    }
    return ""; // no badge if type is missing/unspecified
}

function renderPartnerCard(partner) {
    const verifiedIcon = partner.verified
        ? `<i class="fa-solid fa-circle-check verified-badge"></i>`
        : "";

    const actions = partner.subscribe
        ? `
      <div class="partner-actions">
        <a href="#" class="btn-order">Order Now</a>
        <a href="#" class="btn-subscribe">
          <i class="fa-solid fa-arrows-rotate"></i> Subscribe
        </a>
      </div>`
        : `
      <div class="partner-actions">
        <a href="#" class="btn-order full">Order Now</a>
      </div>`;

    return `
    <div class="partner-card">
      <div class="partner-info">
        <div class="partner-logo">
          <img src="${partner.logo}" alt="${partner.name}">
          ${renderFoodTypeBadge(partner.type)}
        </div>
        <div class="partner-details">
          <div class="partner-name-row">
            <h3>${partner.name}</h3>
            ${verifiedIcon}
          </div>
          <div class="partner-rating">
            <i class="fa-solid fa-star"></i>
            <span class="rating-value">${partner.rating.toFixed(1)}</span>
            <span class="rating-count">(${partner.reviewCount})</span>
          </div>
          <div class="partner-price">₹${partner.price} <span>/ meal</span></div>
        </div>
      </div>
      ${actions}
    </div>`;
}

function renderPartners(data) {
    const grid = document.getElementById("partnersGrid");
    grid.innerHTML = data.map(renderPartnerCard).join("");
}

renderPartners(partnersData);

// Browse by Meal — data-driven accordions
// Add more meals (Breakfast, Dinner, etc.) by pushing objects into this array.
// closesInSeconds counts down live; icon can be any emoji/short string, swap for an <img> later if you have real icons.
const mealsData = [
    {
        id: "lunch",
        icon: "🍱",
        name: "Lunch",
        closesInSeconds: 2000,
        defaultOpen: true,
        items: [
            {
                name: "Rajma Chawal",
                vendor: "Annapoorna kitchen",
                image: "../assets/images/food-placeholder.svg",
                price: 172,
                originalPrice: 185,
                discountLabel: "7% OFF",
                type: "veg",
            },
            {
                name: "5 Compartment Meal",
                vendor: "E Diner Food",
                image: "../assets/images/5-compartment-meal.jpg",
                price: 120,
                originalPrice: 150,
                discountLabel: "20% OFF",
                type: "veg",
            },
            {
                name: "Mix Veg",
                vendor: "Myfamily kitchen",
                image: "../assets/images/mix-veg.jpg",
                price: 225,
                originalPrice: 250,
                discountLabel: "10% OFF",
                type: "veg",
            },
            {
                name: "Kadhi chawal",
                vendor: "Dev bhoomi tiffin services",
                image: "../assets/images/kadhi-chawal.jpg",
                price: 180,
                originalPrice: 210,
                discountLabel: "15% OFF",
                type: "non-veg",
            },
            {
                name: "Veg thali",
                vendor: "Maasi ka Kitchen",
                image: "../assets/images/veg-thali.jpg",
                price: 180,
                originalPrice: 210,
                discountLabel: "15% OFF",
                type: "veg",
            },
            {
                name: "Chapati",
                vendor: "Brother's Rasoi",
                image: "../assets/images/chapati.jpg",
                price: 180,
                originalPrice: 210,
                discountLabel: "15% OFF",
                type: "veg",
            }
        ],
    },
    {
        id: "dinner",
        icon: "🌙",
        name: "Dinner",
        closesInSeconds: 19000,
        defaultOpen: true,
        items: [
            {
                name: "Rajma Chawal",
                vendor: "Annapoorna kitchen",
                image: "../assets/images/food-placeholder.svg",
                price: 172,
                originalPrice: 185,
                discountLabel: "7% OFF",
                type: "veg",
            },
            {
                name: "5 Compartment Meal",
                vendor: "E Diner Food",
                image: "../assets/images/5-compartment-meal.jpg",
                price: 120,
                originalPrice: 150,
                discountLabel: "20% OFF",
                type: "veg",
            },
            {
                name: "Mix Veg",
                vendor: "Myfamily kitchen",
                image: "../assets/images/mix-veg.jpg",
                price: 225,
                originalPrice: 250,
                discountLabel: "10% OFF",
                type: "veg",
            },
            {
                name: "Kadhi chawal",
                vendor: "Dev bhoomi tiffin services",
                image: "../assets/images/kadhi-chawal.jpg",
                price: 180,
                originalPrice: 210,
                discountLabel: "15% OFF",
                type: "non-veg",
            },
            {
                name: "Veg thali",
                vendor: "Maasi ka Kitchen",
                image: "../assets/images/veg-thali.jpg",
                price: 180,
                originalPrice: 210,
                discountLabel: "15% OFF",
                type: "veg",
            },
            {
                name: "Chapati",
                vendor: "Brother's Rasoi",
                image: "../assets/images/chapati.jpg",
                price: 180,
                originalPrice: 210,
                discountLabel: "15% OFF",
                type: "veg",
            }
        ],
    },
];

function formatCountdown(totalSeconds) {
    if (totalSeconds <= 0) return "Order closed";
    const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
    const s = String(totalSeconds % 60).padStart(2, "0");
    return `Order closes in ${h}:${m}:${s}`;
}

function renderFoodCard(item) {
    const badge =
        item.type === "veg"
            ? `<span class="food-type-badge veg"></span>`
            : item.type === "non-veg"
            ? `<span class="food-type-badge non-veg"><span class="triangle"></span></span>`
            : "";

    const discount = item.discountLabel
        ? `<span class="discount-badge">${item.discountLabel}</span>`
        : "";

    return `
    <div class="food-card">
      <div class="food-image-wrap">
        <img src="${item.image}" alt="${item.name}">
        ${badge}
        ${discount}
      </div>
      <div class="food-info">
        <h4 class="food-name">${item.name}</h4>
        <p class="food-vendor">${item.vendor}</p>
        <div class="food-price-row">
          <div class="food-price">
            <span class="price-current">₹${item.price}</span>
            <span class="price-original">₹${item.originalPrice}</span>
          </div>
          <button class="btn-add">ADD</button>
        </div>
      </div>
    </div>`;
}

function renderMealAccordion(meal) {
    return `
    <div class="meal-accordion${meal.defaultOpen ? " active" : ""}" data-meal-id="${meal.id}">
      <button class="meal-accordion-header">
        <div class="meal-header-left">
          <span class="meal-icon">${meal.icon}</span>
          <span class="meal-name">${meal.name}</span>
        </div>
        <div class="meal-header-right">
          <span class="meal-timer" data-remaining="${meal.closesInSeconds}">${formatCountdown(meal.closesInSeconds)}</span>
          <i class="fa-solid fa-chevron-down meal-chevron"></i>
        </div>
      </button>
      <div class="meal-accordion-body">
        <div class="meal-accordion-body-inner">
          <div class="meal-scroll-wrapper">
            <button class="scroll-arrow left disabled" aria-label="Scroll left">
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <div class="meal-items-track">
              ${meal.items.map(renderFoodCard).join("")}
            </div>
            <button class="scroll-arrow right" aria-label="Scroll right">
              <i class="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>`;
}

function renderMeals(data) {
    const list = document.getElementById("mealAccordionList");
    list.innerHTML = data.map(renderMealAccordion).join("");
    initMealAccordions();
    initMealTimers();
    initMealScrollers();
}

// Accordion open/close
function initMealAccordions() {
    document.querySelectorAll(".meal-accordion-header").forEach((header) => {
        header.addEventListener("click", () => {
            header.closest(".meal-accordion").classList.toggle("active");
        });
    });
}

// Live countdown per meal
function initMealTimers() {
    document.querySelectorAll(".meal-timer").forEach((timerEl) => {
        let remaining = parseInt(timerEl.dataset.remaining, 10);

        setInterval(() => {
            if (remaining <= 0) return;
            remaining -= 1;
            timerEl.dataset.remaining = remaining;
            timerEl.textContent = formatCountdown(remaining);
            if (remaining <= 0) timerEl.classList.add("closed");
        }, 1000);
    });
}

// Left/right scroll arrows per meal, with disabled state at edges
function initMealScrollers() {
    document.querySelectorAll(".meal-scroll-wrapper").forEach((wrapper) => {
        const track = wrapper.querySelector(".meal-items-track");
        const leftBtn = wrapper.querySelector(".scroll-arrow.left");
        const rightBtn = wrapper.querySelector(".scroll-arrow.right");
        const scrollAmount = 260;

        function updateArrows() {
            leftBtn.classList.toggle("disabled", track.scrollLeft <= 4);
            rightBtn.classList.toggle(
                "disabled",
                track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
            );
        }

        leftBtn.addEventListener("click", () => {
            track.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        });

        rightBtn.addEventListener("click", () => {
            track.scrollBy({ left: scrollAmount, behavior: "smooth" });
        });

        track.addEventListener("scroll", updateArrows);
        updateArrows();
    });
}

renderMeals(mealsData);