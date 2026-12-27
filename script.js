/* ==========================================================
   Shree Ganesh Tours Travels — Interactive Logic
   Update your real WhatsApp number, phone, email & city below.
   ========================================================== */

const BUSINESS_CONFIG = {
  name: 'Shree Ganesh Tours Travels',
  whatsappNumber: '917984614056',
  displayWhatsapp: '+91 79846 14056',
  primaryCallNumber: '917984614056',
  displayPhone: '+91 79846 14056',
  secondaryCallNumber: '917041032989',
  displaySecondaryPhone: '+91 70410 32989',
  instagramHandle: '@_shree_ganesh_tours_travel_',
  instagramUrl: 'https://www.instagram.com/_shree_ganesh_tours_travel_?utm_source=ig_web_button_share_sheet&avpt=ZDNlZDc0MzIxNw==',
  email: 'shreeganeshtourstravels25@gmail.com',
  serviceHours: '24/7 Cab & Yatra Booking',
  officeHours: 'Mon – Sat · 9:00 AM – 8:00 PM',
  baseArea: 'Gujarat & Maharashtra (All-India Outstation & Yatra)'
};

/* ---------- Supabase Backend Config (Public Publishable Key Only) ---------- */
const SUPABASE_CONFIG = {
  url: 'https://mzbioxrlzscpahophqoz.supabase.co',
  publishableKey: 'sb_publishable_cyDRCMrRE6vY8olUmB987A__y7jSrlx'
};

/**
 * Save any booking form submission or enquiry click into Supabase `public.booking_inquiries`.
 * Uses `Prefer: return=minimal` so anonymous visitors only need INSERT permission (never SELECT).
 * Uses `keepalive: true` so the save completes even while WhatsApp opens in a new tab.
 */
async function saveInquiryToSupabase(entry) {
  if (!SUPABASE_CONFIG.url || !SUPABASE_CONFIG.publishableKey) return false;
  const payload = {
    source: entry.source || 'hero_form',
    trip_type: entry.trip_type || null,
    customer_name: entry.customer_name || null,
    customer_phone: entry.customer_phone || null,
    pickup_location: entry.pickup_location || null,
    destination: entry.destination || null,
    travel_date: entry.travel_date || null,
    travel_day: entry.travel_day || null,
    pickup_time: entry.pickup_time || null,
    passengers: entry.passengers ? Number(entry.passengers) : null,
    vehicle_id: entry.vehicle_id || null,
    vehicle_name: entry.vehicle_name || null,
    rate_per_km: entry.rate_per_km ? Number(entry.rate_per_km) : null,
    estimated_fare: entry.estimated_fare ? Number(entry.estimated_fare) : null,
    fare_note: entry.fare_note || null,
    other_yatra_request: entry.other_yatra_request || null,
    status: 'new',
    page_url: window.location.href.slice(0, 500)
  };
  try {
    const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/booking_inquiries`, {
      method: 'POST',
      keepalive: true,
      headers: {
        apikey: SUPABASE_CONFIG.publishableKey,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch {
    return false;
  }
}

/* ---------- Fleet Catalog (All Full AC, Exact User Vehicles & Seater Capacities) ---------- */
const FLEET = [
  {
    id: 'dzire',
    name: 'Swift Dzire',
    category: 'sedan',
    subtitle: 'Full AC Compact Sedan · 4 Seater',
    rate: 11,
    seats: 4,
    seatsLabel: '4 Seater + Driver',
    badge: 'Most Booked',
    badgeClass: 'popular',
    image: 'assets/car-dzire-real.jpg?v=3',
    note: 'Full AC ride ideal for airport drops, solo or small family trips, and business travel with clean interiors.'
  },
  {
    id: 'aura',
    name: 'Hyundai Aura',
    category: 'sedan',
    subtitle: 'Full AC Executive Sedan · 4 Seater',
    rate: 12,
    seats: 4,
    seatsLabel: '4 Seater + Driver',
    badge: 'Full AC Sedan',
    badgeClass: '',
    image: 'assets/car-aura-real.jpg?v=2',
    note: 'Smooth Full AC comfort with roomy boot space for luggage. Great choice for outstation city-to-city rides.'
  },
  {
    id: 'ertiga',
    name: 'Ertiga',
    category: 'suv',
    subtitle: 'Full AC Family MPV · 6 Seater',
    rate: 13,
    seats: 6,
    seatsLabel: '6 Seater + Driver',
    badge: 'Best Value',
    badgeClass: 'popular',
    image: 'assets/car-ertiga-real.jpg?v=3',
    note: 'Spacious Full AC 6-seater ideal for family tours, Shirdi & darshan trips, and outstation highway travel.'
  },
  {
    id: 'innova',
    name: 'Innova Crysta',
    category: 'suv',
    subtitle: 'Full AC Luxury MPV · 6 Seater',
    rate: 20,
    seats: 6,
    seatsLabel: '6 Seater + Driver',
    badge: 'Premium',
    badgeClass: 'popular',
    image: 'assets/car-innova-real.jpg?v=2',
    note: 'Plush Full AC captain-seat comfort for long highway runs, VIP guests, and senior-citizen yatras.'
  },
  {
    id: 'force_traveller',
    name: 'Force Traveller',
    category: 'group',
    subtitle: 'Full AC Group Coach · 17 Seater',
    rate: 30,
    seats: 17,
    seatsLabel: '17 Seater + Driver',
    badge: 'Group & Yatra',
    badgeClass: '',
    image: 'assets/car-forex-traveller.jpg?v=2',
    note: 'Spacious Full AC 17-seater ideal for joint-family yatras, weddings, corporate tours & multi-day pilgrimages.'
  },
  {
    id: 'force_urbania',
    name: 'Force Urbania',
    category: 'group',
    subtitle: 'Full AC Luxury Van · 17 Seater',
    rate: 35,
    seats: 17,
    seatsLabel: '17 Seater + Driver',
    badge: 'Luxury 17 Seater',
    badgeClass: 'popular',
    image: 'assets/car-urbania.jpg?v=2',
    note: 'Next-generation Full AC luxury touring van with wide reclining pushback seats for premium group & yatra travel.'
  }
];

/* ---------- Fixed Airport & Local Duty Fares ---------- */
const AIRPORT_FARES = [
  {
    route: 'Silvassa / Vapi → Mumbai Airport',
    sub: 'One-way Drop · ~160 km · ~3 hrs',
    tag: 'Toll Included',
    tripType: 'Airport Fixed Fare',
    dzire: 2500,
    ertiga: 3500,
    innova: 6500,
    matchPickups: ['silvassa', 'vapi'],
    matchDests: ['mumbai airport']
  },
  {
    route: 'Mumbai Airport → Silvassa / Vapi',
    sub: 'Airport Pickup · 24/7 Meet & Greet',
    tag: '+ Airport Parking',
    tripType: 'Airport Fixed Fare',
    dzire: 2500,
    ertiga: 3500,
    innova: 6500,
    matchPickups: ['mumbai airport'],
    matchDests: ['silvassa', 'vapi']
  },
  {
    route: 'Local Duty (8 hrs / 80 km)',
    sub: 'Silvassa / Vapi Local Package · 8 hrs / 80 km',
    tag: 'Extra km / hr extra',
    tripType: 'Local Duty',
    isLocal: true,
    dzire: 2000,
    ertiga: 2500,
    innova: 3500,
    matchPickups: [],
    matchDests: []
  },
  {
    route: 'Silvassa / Vapi → Surat Airport',
    sub: 'One-way Drop · ~120 km · ~2.5 hrs',
    tag: 'Toll Included',
    tripType: 'Airport Fixed Fare',
    dzire: 2500,
    ertiga: 3500,
    innova: 6000,
    matchPickups: ['silvassa', 'vapi'],
    matchDests: ['surat airport']
  },
  {
    route: 'Surat Airport → Silvassa / Vapi',
    sub: 'Airport Pickup · 24/7 Flight Tracking',
    tag: '+ Airport Parking',
    tripType: 'Airport Fixed Fare',
    dzire: 2500,
    ertiga: 3500,
    innova: 6000,
    matchPickups: ['surat airport'],
    matchDests: ['silvassa', 'vapi']
  }
];

/* ---------- Helper Functions ---------- */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function formatINR(num) {
  return '₹' + Number(num).toLocaleString('en-IN');
}

function getDayFromDateStr(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3) return '';
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return isNaN(d.getTime()) ? '' : DAYS[d.getDay()];
}

function formatDateReadable(dateStr) {
  if (!dateStr) return 'Not selected';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3) return dateStr;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatTime12Hr(timeStr) {
  if (!timeStr) return 'Not selected';
  const [hStr, mStr] = timeStr.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (isNaN(h) || isNaN(m)) return timeStr;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
}

function getCarById(id) {
  return FLEET.find((c) => c.id === id) || FLEET[0];
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

let toastTimer;
function showToast(text) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3600);
}

function openWhatsAppWithMessage(message, toastText) {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
  showToast(toastText || 'Opening WhatsApp with your fare inquiry...');
}

/* ---------- Detect Fixed Airport Match ---------- */
function findMatchingFixedFare(pickup, destination, carId) {
  const p = (pickup || '').trim().toLowerCase();
  const d = (destination || '').trim().toLowerCase();
  if (!p || !d) return null;

  for (const row of AIRPORT_FARES) {
    const pickupOk = row.matchPickups.some((m) => p.includes(m));
    const destOk = row.matchDests.some((m) => d.includes(m));
    if (pickupOk && destOk) {
      if (carId === 'dzire' || carId === 'aura') return { price: row.dzire, tag: row.tag, route: row.route };
      if (carId === 'ertiga') return { price: row.ertiga, tag: row.tag, route: row.route };
      if (carId === 'innova') return { price: row.innova, tag: row.tag, route: row.route };
    }
  }
  return null;
}

/* ---------- Render Fleet Cards ---------- */
const WA_ICON_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.99L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.48h.01c6.59 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.49-8.41Zm-8.46 18.34h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.88 9.88 0 0 1-1.52-5.28C2.18 6.46 6.61 2.03 12.06 2.03c2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.9-9.88 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>`;

function renderFleet(filter = 'all') {
  const grid = document.getElementById('fleetGrid');
  if (!grid) return;

  grid.innerHTML = FLEET.map((car) => {
    const isHidden = filter !== 'all' && car.category !== filter;
    return `
      <article class="car-card ${isHidden ? 'hidden' : ''}" data-category="${car.category}">
        <div class="car-media">
          <img src="${car.image}" alt="${car.name} - ${car.subtitle} | Shree Ganesh Tours Travels Silvassa" width="800" height="${car.id === 'ertiga' || car.id === 'dzire' ? 500 : (car.id === 'force_traveller' || car.id === 'force_urbania' ? 450 : 600)}" loading="lazy" decoding="async" />
          <span class="car-badge ${car.badgeClass}">${car.badge}</span>
        </div>
        <div class="car-body">
          <div class="car-top">
            <div>
              <h3>${car.name}</h3>
              <p class="car-sub">${car.subtitle}</p>
            </div>
            <div class="car-rate">
              <strong>₹${car.rate}/km</strong>
              <span>+ toll &amp; D/A</span>
            </div>
          </div>
          <div class="car-specs">
            <span class="spec-chip">${car.seatsLabel}</span>
            <span class="spec-chip">Full AC</span>
            <span class="spec-chip">Verified Driver</span>
          </div>
          <p class="car-note">${car.note}</p>
          <button type="button" class="btn btn-wa btn-block" data-book-car="${car.id}">
            ${WA_ICON_SVG}
            <span>Book Now</span>
          </button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-book-car]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const car = getCarById(btn.dataset.bookCar);
      const pickup = document.getElementById('pickupInput')?.value.trim() || 'Not specified';
      const dest = document.getElementById('destInput')?.value.trim() || 'Not specified';
      const date = document.getElementById('dateInput')?.value;
      const day = getDayFromDateStr(date);
      const time = document.getElementById('timeInput')?.value;
      const passengers = document.getElementById('passengersInput')?.value || 1;
      const customerName = document.getElementById('customerNameInput')?.value.trim() || '';
      const customerPhone = document.getElementById('customerPhoneInput')?.value.trim() || '';
      saveInquiryToSupabase({
        source: 'fleet_card',
        trip_type: currentTripType,
        customer_name: customerName || null,
        customer_phone: customerPhone || null,
        pickup_location: pickup,
        destination: dest,
        travel_date: date || null,
        travel_day: day || null,
        pickup_time: time || null,
        passengers,
        vehicle_id: car.id,
        vehicle_name: car.name,
        rate_per_km: car.rate,
        fare_note: `${car.seatsLabel} · Full AC`
      });
      const msg = [
        `Namaste ${BUSINESS_CONFIG.name},`,
        `I want to book *${car.name}* (${car.seatsLabel}, Full AC · ${formatINR(car.rate)}/km).`,
        customerName ? `• Name: ${customerName}` : null,
        customerPhone ? `• Phone: ${customerPhone}` : null,
        ``,
        `• Pickup: ${pickup}`,
        `• Destination: ${dest}`,
        `• Date: ${formatDateReadable(date)}${day ? ' (' + day + ')' : ''}`,
        `• Time: ${formatTime12Hr(time)}`,
        `• Passengers: ${passengers}`,
        ``,
        `Please share the best fare and availability.`
      ].filter((line) => line !== null).join('\n');
      openWhatsAppWithMessage(msg, `Saved & opening WhatsApp to book ${car.name}...`);
    });
  });
}

const PLANE_ICON_SVG = `<svg class="route-plane-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>`;

/* ---------- Render Airport & Local Duty Fixed Fare Table / Mobile Cards ---------- */
function renderFareTables() {
  const airportBody = document.getElementById('airportFareBody');

  if (airportBody) {
    airportBody.innerHTML = AIRPORT_FARES.map((row, idx) => `
      <tr class="fare-row ${row.isLocal ? 'is-local-row' : ''}">
        <td class="route-cell">
          <div class="route-title-row">
            <span class="route-badge-icon">${PLANE_ICON_SVG}</span>
            <div class="route-text">
              <strong>${row.route}</strong>
              <span>${row.sub} · ${row.tag}</span>
            </div>
          </div>
        </td>
        <td class="price-tag" data-label="Swift Dzire / Hyundai Aura">
          <span class="price-val">${formatINR(row.dzire)}</span>
          <small>Dzire / Aura</small>
        </td>
        <td class="price-tag" data-label="Ertiga (6 Seater)">
          <span class="price-val">${formatINR(row.ertiga)}</span>
          <small>Ertiga (6 Seater)</small>
        </td>
        <td class="price-tag" data-label="Innova Crysta (6 Seater)">
          <span class="price-val">${formatINR(row.innova)}</span>
          <small>Innova Crysta (6 Seater)</small>
        </td>
        <td class="fare-action-cell">
          <button type="button" class="btn btn-wa btn-sm fare-book-btn" data-book-airport="${idx}">
            ${WA_ICON_SVG}
            <span>Book Now</span>
          </button>
        </td>
      </tr>
    `).join('');

    airportBody.querySelectorAll('[data-book-airport]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = AIRPORT_FARES[Number(btn.dataset.bookAirport)];
        const hasArrow = row.route.includes('→');
        const fromPart = hasArrow ? row.route.split('→')[0].trim() : 'Silvassa / Vapi (Local)';
        const toPart = hasArrow ? row.route.split('→')[1].trim() : row.route;
        const label = row.isLocal ? 'local duty package' : 'fixed airport route';
        saveInquiryToSupabase({
          source: 'airport_fare',
          trip_type: row.tripType || 'Airport Fixed Fare',
          customer_name: document.getElementById('customerNameInput')?.value.trim() || null,
          customer_phone: document.getElementById('customerPhoneInput')?.value.trim() || null,
          pickup_location: fromPart,
          destination: toPart,
          travel_date: document.getElementById('dateInput')?.value || null,
          travel_day: document.getElementById('dayInput')?.value || null,
          pickup_time: document.getElementById('timeInput')?.value || null,
          passengers: Number(document.getElementById('passengersInput')?.value) || null,
          estimated_fare: row.dzire,
          fare_note: `${row.tag} | Dzire/Aura ${formatINR(row.dzire)}, Ertiga ${formatINR(row.ertiga)}, Crysta ${formatINR(row.innova)}`
        });
        const msg = [
          `Namaste ${BUSINESS_CONFIG.name},`,
          `Please confirm fare for ${label}: *${row.route}* (${row.tag}).`,
          `Rates seen:`,
          `• Swift Dzire / Hyundai Aura (4 Seater AC): ${formatINR(row.dzire)}`,
          `• Ertiga (6 Seater AC): ${formatINR(row.ertiga)}`,
          `• Innova Crysta (6 Seater AC): ${formatINR(row.innova)}`,
          ``,
          `Please share availability and final booking details.`
        ].join('\n');
        openWhatsAppWithMessage(msg, `Saved & opening WhatsApp for ${row.route}...`);
      });
    });
  }
}

/* ---------- Booking Form Logic ---------- */
let currentTripType = 'One-Way';

function updateBookingPreview() {
  const pickup = document.getElementById('pickupInput').value.trim();
  const dest = document.getElementById('destInput').value.trim();
  const carId = document.getElementById('carSelect').value;
  const car = getCarById(carId);
  const passengers = Number(document.getElementById('passengersInput').value) || 1;
  const previewTitle = document.getElementById('fpTitle');
  const previewSub = document.getElementById('fpSub');
  const previewPrice = document.getElementById('fpPrice');
  const seatWarning = document.getElementById('seatWarning');

  // Seat capacity check
  if (passengers > car.seats) {
    const rec = FLEET.find((c) => c.seats >= passengers) || FLEET[FLEET.length - 1];
    seatWarning.textContent = `${passengers} passengers exceed ${car.name} (${car.seats} seats). Recommended: ${rec.name} (₹${rec.rate}/km).`;
    seatWarning.classList.add('show');
  } else {
    seatWarning.classList.remove('show');
  }

  const pulseFareBox = () => {
    const box = previewPrice?.closest('.fare-preview-box');
    if (!box) return;
    box.classList.remove('pop');
    void box.offsetWidth; // restart animation cleanly
    box.classList.add('pop');
  };

  // Fixed route detection for one-way airport pairs
  const fixed = currentTripType === 'One-Way' ? findMatchingFixedFare(pickup, dest, carId) : null;
  if (fixed) {
    previewTitle.textContent = `Fixed Fare: ${fixed.route}`;
    previewSub.textContent = `${car.name} · ${fixed.tag}`;
    previewPrice.textContent = formatINR(fixed.price);
    pulseFareBox();
    return;
  }

  if (currentTripType === 'Yatra / Custom') {
    previewTitle.textContent = `Custom Yatra Package · ${car.name}`;
    previewSub.textContent = `Exact route & stay fare sent on WhatsApp`;
    previewPrice.textContent = `₹${car.rate}/km`;
    pulseFareBox();
    return;
  }

  previewTitle.textContent = `${car.name} (${car.seatsLabel})`;
  previewSub.textContent = `Final fare confirmed instantly on WhatsApp`;
  previewPrice.textContent = `₹${car.rate}/km`;
  pulseFareBox();
}

function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const dateInput = document.getElementById('dateInput');
  const dayInput = document.getElementById('dayInput');
  const timeInput = document.getElementById('timeInput');
  const pickupInput = document.getElementById('pickupInput');
  const destInput = document.getElementById('destInput');
  const carSelect = document.getElementById('carSelect');
  const passInput = document.getElementById('passengersInput');
  const yatraWrap = document.getElementById('yatraFieldWrap');
  const yatraInput = document.getElementById('yatraInput');

  // Populate default date (tomorrow) & min (today) using local timezone (safe for IST)
  const toLocalDateStr = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const dayNum = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${dayNum}`;
  };
  const today = new Date();
  const todayStr = toLocalDateStr(today);
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const tomorrowStr = toLocalDateStr(tomorrow);
  dateInput.min = todayStr;
  dateInput.value = tomorrowStr;
  dayInput.value = getDayFromDateStr(tomorrowStr);
  timeInput.value = '09:00';

  dateInput.addEventListener('change', () => {
    dayInput.value = getDayFromDateStr(dateInput.value);
  });

  // Trip type tabs
  document.querySelectorAll('.trip-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.trip-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      currentTripType = tab.dataset.trip;

      if (currentTripType === 'Yatra / Custom') {
        yatraWrap.classList.add('highlighted');
        if (!destInput.value || destInput.value === 'Mumbai Airport') {
          destInput.value = '12 Jyotirlinga Yatra';
        }
        if (Number(passInput.value) < 6) {
          carSelect.value = 'ertiga';
        }
      } else {
        yatraWrap.classList.remove('highlighted');
        if (destInput.value === '12 Jyotirlinga Yatra') {
          destInput.value = 'Mumbai Airport';
        }
      }
      updateBookingPreview();
    });
  });

  // Swap Pickup & Destination
  document.getElementById('swapBtn').addEventListener('click', () => {
    const tmp = pickupInput.value;
    pickupInput.value = destInput.value;
    destInput.value = tmp;
    updateBookingPreview();
  });

  // Passenger stepper
  document.getElementById('passMinus').addEventListener('click', () => {
    const v = Math.max(1, Number(passInput.value) - 1);
    passInput.value = v;
    updateBookingPreview();
  });

  document.getElementById('passPlus').addEventListener('click', () => {
    const v = Math.min(26, Number(passInput.value) + 1);
    passInput.value = v;
    // Smart auto-suggest only when user passes current car capacity
    const curCar = getCarById(carSelect.value);
    if (v > curCar.seats) {
      const upgraded = FLEET.find((c) => c.seats >= v);
      if (upgraded) carSelect.value = upgraded.id;
    }
    updateBookingPreview();
  });

  [pickupInput, destInput, carSelect, passInput].forEach((el) => {
    el.addEventListener('input', updateBookingPreview);
    el.addEventListener('change', updateBookingPreview);
  });

  // Submit -> WhatsApp
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const pickup = pickupInput.value.trim();
    const dest = destInput.value.trim();
    const date = dateInput.value;
    const day = dayInput.value || getDayFromDateStr(date);
    const time = timeInput.value;
    const passengers = Number(passInput.value) || 1;
    const car = getCarById(carSelect.value);
    const yatraNote = yatraInput.value.trim();
    const customerName = document.getElementById('customerNameInput')?.value.trim() || '';
    const customerPhone = document.getElementById('customerPhoneInput')?.value.trim() || '';

    if (!pickup || !dest) {
      showToast('Please enter both Pickup location and Destination.');
      if (!pickup) pickupInput.focus();
      else destInput.focus();
      return;
    }

    const fixed = currentTripType === 'One-Way' ? findMatchingFixedFare(pickup, dest, car.id) : null;

    saveInquiryToSupabase({
      source: 'hero_form',
      trip_type: currentTripType,
      customer_name: customerName || null,
      customer_phone: customerPhone || null,
      pickup_location: pickup,
      destination: dest,
      travel_date: date || null,
      travel_day: day || null,
      pickup_time: time || null,
      passengers,
      vehicle_id: car.id,
      vehicle_name: car.name,
      rate_per_km: car.rate,
      estimated_fare: fixed ? fixed.price : null,
      fare_note: fixed ? fixed.tag : `${car.seatsLabel} · Full AC · ₹${car.rate}/km`,
      other_yatra_request: yatraNote || null
    });

    const lines = [
      `Namaste ${BUSINESS_CONFIG.name},`,
      `I would like to *Book Now* and get the best fare on WhatsApp.`,
      ``,
      `• Trip Type: ${currentTripType}`,
      customerName ? `• Name: ${customerName}` : null,
      customerPhone ? `• Phone: ${customerPhone}` : null,
      `• Pickup: ${pickup}`,
      `• Destination: ${dest}`,
      `• Date: ${formatDateReadable(date)}`,
      `• Day: ${day}`,
      `• Time: ${formatTime12Hr(time)}`,
      `• Passengers: ${passengers}`,
      `• Car Preferred: ${car.name} (${car.seatsLabel}, Full AC · ₹${car.rate}/km)`
    ].filter((line) => line !== null);

    if (fixed) {
      lines.push(`• Fixed Fare Shown: ${formatINR(fixed.price)} (${fixed.tag})`);
    }

    if (yatraNote) {
      lines.push(`• Other Yatra / Request: ${yatraNote}`);
    }

    lines.push(``, `Please share confirmation and final fare. Thank you!`);

    openWhatsAppWithMessage(lines.join('\n'), 'Saved & opening WhatsApp with your trip details!');
  });

  updateBookingPreview();
}

/* ---------- Yatra Cards Pre-fill ---------- */
function initYatraCards() {
  document.querySelectorAll('[data-yatra]').forEach((card) => {
    card.addEventListener('click', () => {
      const yatraName = card.dataset.yatra;
      saveInquiryToSupabase({
        source: 'yatra_card',
        trip_type: 'Yatra / Custom',
        destination: yatraName,
        other_yatra_request: `Selected yatra card: ${yatraName}`
      });
      // Switch booking form to Yatra tab and populate fields
      const yatraTab = document.querySelector('.trip-tab[data-trip="Yatra / Custom"]');
      if (yatraTab) yatraTab.click();

      const destInput = document.getElementById('destInput');
      const yatraInput = document.getElementById('yatraInput');
      if (destInput) destInput.value = yatraName;
      if (yatraInput) {
        yatraInput.value =
          yatraName === 'Custom Yatra'
            ? ''
            : `${yatraName} — please share complete itinerary & best vehicle fare.`;
      }
      updateBookingPreview();
      document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        if (yatraName === 'Custom Yatra' && yatraInput) {
          yatraInput.focus();
          showToast('Type any custom Yatra you want and tap Book Now!');
        } else {
          showToast(`${yatraName} added to form — select date & tap Book Now!`);
        }
      }, 450);
    });
  });
}

/* ---------- FAQ Accordion ---------- */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const panel = item.querySelector('.faq-answer');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
}

/* ---------- Navigation, Tabs, Filters & Quick Links ---------- */
function initUI() {
  // Header scroll state, progress bar & floating Book Now pill (only after scrolling past hero)
  const header = document.getElementById('siteHeader');
  const floatingWa = document.querySelector('.floating-wa');
  const scrollProgress = document.getElementById('scrollProgress');
  let scrollTicking = false;
  const updateScrollUI = () => {
    const sy = window.scrollY;
    header.classList.toggle('scrolled', sy > 36);
    if (floatingWa) {
      floatingWa.classList.toggle('visible', sy > 320);
    }
    if (scrollProgress) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (sy / docH) * 100)) : 0;
      scrollProgress.style.width = pct + '%';
    }
    scrollTicking = false;
  };
  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  updateScrollUI();

  // Mobile menu toggle
  const toggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  toggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  // Fleet category filters
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderFleet(btn.dataset.filter);
    });
  });

  // Wire general WhatsApp "Book Now" buttons & contact info from BUSINESS_CONFIG
  const defaultWaMsg = `Namaste ${BUSINESS_CONFIG.name}, I would like to *Book Now* and get fare details on WhatsApp.`;
  const defaultWaHref = buildWhatsAppUrl(defaultWaMsg);

  document.querySelectorAll('[data-wa-quick]').forEach((el) => {
    el.setAttribute('href', defaultWaHref);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
    el.addEventListener('click', () => {
      saveInquiryToSupabase({
        source: 'quick_whatsapp',
        trip_type: 'Quick WhatsApp Inquiry',
        fare_note: el.closest('header') ? 'Navbar Book Now' : el.closest('#contact') ? 'CTA Band Book Now' : 'Quick WhatsApp Button'
      });
    });
  });

  document.querySelectorAll('[data-phone-link]').forEach((el) => {
    el.setAttribute('href', `tel:+${BUSINESS_CONFIG.primaryCallNumber}`);
    if (el.dataset.phoneText === 'true') {
      el.textContent = BUSINESS_CONFIG.displayPhone;
    }
  });

  document.querySelectorAll('[data-phone-secondary-link]').forEach((el) => {
    el.setAttribute('href', `tel:+${BUSINESS_CONFIG.secondaryCallNumber}`);
    if (el.dataset.phoneText === 'true') {
      el.textContent = BUSINESS_CONFIG.displaySecondaryPhone;
    }
  });

  document.querySelectorAll('[data-email-link]').forEach((el) => {
    el.setAttribute('href', `mailto:${BUSINESS_CONFIG.email}`);
    el.textContent = BUSINESS_CONFIG.email;
  });

  document.querySelectorAll('[data-insta-link]').forEach((el) => {
    el.setAttribute('href', BUSINESS_CONFIG.instagramUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  // Pre-filled WhatsApp Click-to-Chat link for Corporate & Event Transportation
  const corpWaMsg = [
    `Hello ${BUSINESS_CONFIG.name}! I am interested in your Corporate & Event Transportation services.`,
    ``,
    `Event Type:`,
    `Event Date:`,
    `Pickup Location:`,
    `Destination:`,
    `Number of Passengers:`,
    `Vehicle Requirements:`,
    ``,
    `Please share the available options and pricing.`
  ].join('\n');
  const corpWaHref = buildWhatsAppUrl(corpWaMsg);
  document.querySelectorAll('[data-wa-corporate]').forEach((el) => {
    el.setAttribute('href', corpWaHref);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
    el.addEventListener('click', () => {
      saveInquiryToSupabase({
        source: 'corporate_event',
        trip_type: 'Corporate & Event Transportation',
        fare_note: 'Enquire on WhatsApp click'
      });
    });
  });

  // Reveal on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderFleet('all');
  renderFareTables();
  initBookingForm();
  initYatraCards();
  initFAQ();
  initUI();
});
