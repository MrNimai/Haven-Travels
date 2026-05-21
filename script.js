const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const catalog = {
  destinations: [
    {
      id: "maldives",
      title: "Maldives",
      country: "Maldives",
      region: "Indian Ocean",
      design: "destination-card destination-feature",
      image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80",
      copy: "Private island villas, reef snorkeling, seaplane arrivals, and quiet luxury for honeymoon and family travelers.",
      details: "The Maldives is built for premium clients who want privacy, blue water, soft service, and a trip that feels effortless from airport greeting to final transfer.",
      bestTime: "November to April",
      from: "$1,250",
      tours: 12,
      highlights: ["Overwater villas", "Snorkeling reefs", "Sunset cruises", "Private transfers"]
    },
    {
      id: "paris",
      title: "Paris",
      country: "France",
      region: "Western Europe",
      design: "destination-card destination-editorial",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
      copy: "Art walks, boutique hotels, food tours, river evenings, and polished city itineraries.",
      details: "Paris converts well for couples, culture lovers, families, and first-time Europe travelers because the experience can be tuned from classic sightseeing to luxury dining.",
      bestTime: "April to June",
      from: "$950",
      tours: 18,
      highlights: ["Museum passes", "Seine cruise", "Food tours", "Boutique stays"]
    },
    {
      id: "switzerland",
      title: "Switzerland",
      country: "Switzerland",
      region: "Central Europe",
      design: "destination-card destination-split",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
      copy: "Alpine trains, lake towns, mountain lodges, scenic drives, and calm premium travel.",
      details: "Switzerland is ideal for travelers who value reliability, scenery, clean transport, and elegant hotel experiences across multiple towns.",
      bestTime: "May to September",
      from: "$1,480",
      tours: 10,
      highlights: ["Panoramic trains", "Lake cruises", "Alpine hotels", "Mountain guides"]
    },
    {
      id: "dubai",
      title: "Dubai",
      country: "United Arab Emirates",
      region: "Middle East",
      design: "destination-card destination-feature",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
      copy: "Luxury hotels, desert safaris, skyline dining, shopping, and private airport transfers.",
      details: "Dubai works as a stopover, luxury escape, family break, or corporate incentive trip with a high level of service and predictable logistics.",
      bestTime: "November to March",
      from: "$890",
      tours: 15,
      highlights: ["Desert safari", "Marina dinner", "Luxury malls", "Private chauffeur"]
    },
    {
      id: "bali",
      title: "Bali",
      country: "Indonesia",
      region: "Southeast Asia",
      design: "destination-card destination-editorial",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
      copy: "Wellness retreats, beach clubs, temple visits, jungle villas, and slow luxury travel.",
      details: "Bali is strong for wellness, honeymoon, remote work, and group trips because it combines value, beautiful stays, and rich local experiences.",
      bestTime: "April to October",
      from: "$1,120",
      tours: 14,
      highlights: ["Spa retreats", "Temple visits", "Private villas", "Rice terraces"]
    },
    {
      id: "nepal",
      title: "Nepal",
      country: "Nepal",
      region: "South Asia",
      design: "destination-card destination-split",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
      copy: "Himalayan trails, heritage cities, local guides, lodge stays, and meaningful adventure.",
      details: "Nepal is for active travelers who want mountain scenery, local connection, and carefully managed trekking or soft-adventure itineraries.",
      bestTime: "March to May",
      from: "$1,340",
      tours: 9,
      highlights: ["Trekking guides", "Permit support", "Heritage walks", "Lodge stays"]
    },
    {
      id: "santorini",
      title: "Santorini",
      country: "Greece",
      region: "Mediterranean",
      design: "destination-card destination-feature",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
      copy: "Cliffside suites, sailing trips, sunset views, wine tastings, and relaxed island pacing.",
      details: "Santorini is perfect for romantic premium packages where hotel view, smooth transfers, and timing are essential.",
      bestTime: "May to October",
      from: "$1,390",
      tours: 8,
      highlights: ["Caldera hotels", "Sunset sailing", "Wine tasting", "Island transfers"]
    },
    {
      id: "tokyo",
      title: "Tokyo",
      country: "Japan",
      region: "East Asia",
      design: "destination-card destination-editorial",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
      copy: "Modern city energy, food districts, cultural day trips, shopping, and efficient transport.",
      details: "Tokyo gives clients a high-trust city break with deep culture, outstanding food, safe transport, and many add-on experiences.",
      bestTime: "March to May",
      from: "$1,650",
      tours: 11,
      highlights: ["Food tours", "Day trips", "Rail support", "Culture walks"]
    }
  ],
  tours: [
    {
      id: "maldives-ocean-villa",
      title: "Maldives Ocean Villa Escape",
      category: "beach",
      destination: "Maldives",
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80",
      copy: "A five-day premium island package with overwater villa stay, reef tour, and sunset dining.",
      duration: "5 days",
      bed: "King villa",
      group: "2-6 guests",
      price: "$1,250",
      rating: "4.9",
      includes: ["Overwater villa", "Daily breakfast", "Airport speedboat", "Snorkeling guide", "Sunset dinner"],
      itinerary: ["Arrival and island transfer", "Reef snorkeling and spa evening", "Sandbank picnic", "Sunset cruise", "Departure support"]
    },
    {
      id: "paris-culture-dining",
      title: "Paris Culture and Dining Trip",
      category: "city",
      destination: "Paris",
      image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?auto=format&fit=crop&w=1200&q=80",
      copy: "A polished city package for food, art, river evenings, boutique stays, and guided museum time.",
      duration: "4 days",
      bed: "Boutique queen",
      group: "2-10 guests",
      price: "$950",
      rating: "4.8",
      includes: ["Boutique hotel", "Museum pass", "Food tour", "Seine cruise", "Private airport pickup"],
      itinerary: ["Arrival and cafe walk", "Louvre and dining tour", "Montmartre and river cruise", "Shopping morning and departure"]
    },
    {
      id: "swiss-alps-scenic",
      title: "Swiss Alps Scenic Holiday",
      category: "mountain",
      destination: "Switzerland",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80",
      copy: "Rail passes, mountain lodge nights, lake cruises, and slow scenic travel through Switzerland.",
      duration: "6 days",
      bed: "Alpine double",
      group: "2-8 guests",
      price: "$1,480",
      rating: "5.0",
      includes: ["Rail pass", "Lake cruise", "Mountain lodge", "Local guide", "Breakfast"],
      itinerary: ["Zurich arrival", "Lucerne lake cruise", "Interlaken rail journey", "Alpine viewpoint", "Village day", "Departure"]
    },
    {
      id: "bali-wellness-retreat",
      title: "Bali Wellness Retreat",
      category: "beach",
      destination: "Bali",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
      copy: "A restorative villa retreat with spa sessions, temple visits, beach time, and private transfers.",
      duration: "7 days",
      bed: "Pool villa",
      group: "2-12 guests",
      price: "$1,120",
      rating: "4.7",
      includes: ["Private villa", "Spa sessions", "Temple tour", "Yoga class", "Beach transfer"],
      itinerary: ["Villa arrival", "Spa and wellness consult", "Ubud temples", "Rice terraces", "Beach club", "Free day", "Departure"]
    },
    {
      id: "dubai-luxury-stopover",
      title: "Dubai Luxury Stopover",
      category: "city",
      destination: "Dubai",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
      copy: "A short premium stopover with skyline hotel, desert safari, marina dinner, and chauffeur pickup.",
      duration: "3 nights",
      bed: "5-star king",
      group: "1-6 guests",
      price: "$890",
      rating: "4.8",
      includes: ["Luxury hotel", "Desert safari", "Marina dinner", "Chauffeur pickup", "City tour"],
      itinerary: ["Arrival and skyline dinner", "City tour and desert safari", "Shopping and marina cruise", "Departure"]
    },
    {
      id: "nepal-himalayan-trail",
      title: "Nepal Himalayan Trail",
      category: "mountain",
      destination: "Nepal",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
      copy: "A guided soft-adventure route with permits, lodge stays, cultural walks, and mountain scenery.",
      duration: "8 days",
      bed: "Lodge twin",
      group: "4-14 guests",
      price: "$1,340",
      rating: "4.9",
      includes: ["Local guide", "Permits", "Lodge stays", "Meals on trek", "Airport transfers"],
      itinerary: ["Kathmandu arrival", "Heritage walk", "Trail transfer", "Mountain lodge", "Viewpoint hike", "Village day", "Return city", "Departure"]
    },
    {
      id: "tokyo-food-culture",
      title: "Tokyo Food and Culture Route",
      category: "city",
      destination: "Tokyo",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
      copy: "A smart Tokyo package with food districts, rail help, culture walks, and day-trip planning.",
      duration: "5 days",
      bed: "City twin",
      group: "2-8 guests",
      price: "$1,650",
      rating: "4.9",
      includes: ["City hotel", "Rail card setup", "Food tour", "Temple walk", "Day-trip planning"],
      itinerary: ["Arrival and rail setup", "Asakusa and food tour", "Modern Tokyo", "Kamakura day trip", "Departure"]
    },
    {
      id: "santorini-sailing",
      title: "Santorini Sunset Sailing",
      category: "beach",
      destination: "Santorini",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
      copy: "Cliffside suites, island transfers, sunset sailing, and wine tasting in the Aegean.",
      duration: "5 days",
      bed: "Caldera suite",
      group: "2-6 guests",
      price: "$1,390",
      rating: "4.8",
      includes: ["Caldera hotel", "Sunset sailing", "Wine tasting", "Port transfers", "Breakfast"],
      itinerary: ["Arrival and caldera check-in", "Island tour", "Sailing day", "Wine tasting", "Departure"]
    }
  ],
  hotels: [
    {
      id: "ocean-serenity-resort",
      title: "Ocean Serenity Resort",
      destination: "Goa, India",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      price: "$240",
      rating: "4.8",
      stars: "5-star",
      room: "Ocean view suite",
      bed: "King bed",
      copy: "Beachfront resort with private pool access, spa services, breakfast, and family-friendly facilities.",
      features: ["Beachfront", "Breakfast", "Spa", "Airport transfer", "Pool"],
      amenities: ["Free Wi-Fi", "Sea-view restaurant", "Kids club", "24-hour desk"]
    },
    {
      id: "park-avenue-grand",
      title: "Park Avenue Grand",
      destination: "New York, USA",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
      price: "$320",
      rating: "4.9",
      stars: "5-star",
      room: "Executive city room",
      bed: "King bed",
      copy: "Central luxury hotel with business facilities, concierge service, lounge access, and premium transfers.",
      features: ["City center", "Concierge", "Gym", "Business lounge", "Airport pickup"],
      amenities: ["Meeting rooms", "Rooftop bar", "Valet parking", "Late checkout"]
    },
    {
      id: "alpine-view-lodge",
      title: "Alpine View Lodge",
      destination: "Lucerne, Switzerland",
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      price: "$285",
      rating: "4.7",
      stars: "4-star",
      room: "Mountain balcony room",
      bed: "Twin or king",
      copy: "Warm alpine lodge with lake access, mountain-view balconies, breakfast, and rail station pickup.",
      features: ["Mountain view", "Breakfast", "Rail pickup", "Sauna", "Lake access"],
      amenities: ["Heated rooms", "Guided walks", "Restaurant", "Ski storage"]
    },
    {
      id: "bali-jungle-villas",
      title: "Bali Jungle Villas",
      destination: "Ubud, Bali",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
      price: "$210",
      rating: "4.8",
      stars: "5-star",
      room: "Private pool villa",
      bed: "King bed",
      copy: "Quiet jungle villas with wellness programs, private pools, floating breakfast, and temple tour access.",
      features: ["Private pool", "Yoga", "Spa", "Floating breakfast", "Temple tours"],
      amenities: ["Villa host", "Scooter rental", "Restaurant", "Laundry"]
    },
    {
      id: "dubai-marina-palace",
      title: "Dubai Marina Palace",
      destination: "Dubai, UAE",
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
      price: "$360",
      rating: "4.9",
      stars: "5-star",
      room: "Marina skyline suite",
      bed: "King bed",
      copy: "High-rise luxury hotel with marina views, premium dining, private chauffeur, and mall access.",
      features: ["Marina view", "Chauffeur", "Rooftop pool", "Fine dining", "Mall shuttle"],
      amenities: ["Club lounge", "Valet", "Business center", "Spa"]
    },
    {
      id: "santorini-blue-cave",
      title: "Santorini Blue Cave Suites",
      destination: "Santorini, Greece",
      image: "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=1200&q=80",
      price: "$410",
      rating: "4.9",
      stars: "5-star",
      room: "Caldera cave suite",
      bed: "King bed",
      copy: "Romantic cliffside suite with private terrace, caldera breakfast, port pickup, and sunset views.",
      features: ["Caldera view", "Private terrace", "Breakfast", "Port pickup", "Couples package"],
      amenities: ["Hot tub", "Wine service", "Concierge", "Late checkout"]
    }
  ],
  cars: [
    {
      id: "mercedes-e-class",
      title: "Mercedes E Class",
      type: "Executive Sedan",
      image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80",
      price: "$168",
      seats: "5 seats",
      doors: "4 doors",
      bags: "3 bags",
      transmission: "Automatic",
      fuel: "Hybrid",
      copy: "Executive sedan for airport transfers, business trips, and premium city travel.",
      features: ["Chauffeur option", "Airport meet", "Leather interior", "Climate control"]
    },
    {
      id: "audi-a6-executive",
      title: "Audi A6 Executive",
      type: "Premium Sedan",
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
      price: "$148",
      seats: "4 seats",
      doors: "4 doors",
      bags: "3 bags",
      transmission: "Automatic",
      fuel: "Petrol",
      copy: "Smooth premium sedan with strong comfort for couples, business clients, and city transfers.",
      features: ["GPS", "Airport pickup", "Premium audio", "Full insurance"]
    },
    {
      id: "chevrolet-camaro",
      title: "Chevrolet Camaro",
      type: "Sports Coupe",
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
      price: "$190",
      seats: "2 seats",
      doors: "2 doors",
      bags: "1 bag",
      transmission: "Manual",
      fuel: "Petrol",
      copy: "Statement car for premium city drives, couple experiences, and short scenic routes.",
      features: ["Sport mode", "Premium insurance", "Roadside support", "Photo route"]
    },
    {
      id: "range-rover-vogue",
      title: "Range Rover Vogue",
      type: "Luxury SUV",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      price: "$245",
      seats: "5 seats",
      doors: "4 doors",
      bags: "5 bags",
      transmission: "Automatic",
      fuel: "Diesel",
      copy: "Luxury SUV for mountain routes, family travel, and premium transfers with luggage.",
      features: ["4x4 drive", "Large luggage", "Child seat option", "Chauffeur option"]
    },
    {
      id: "toyota-hiace-vip",
      title: "Toyota Hiace VIP",
      type: "Group Van",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
      price: "$220",
      seats: "10 seats",
      doors: "4 doors",
      bags: "8 bags",
      transmission: "Automatic",
      fuel: "Diesel",
      copy: "Comfortable van for families, corporate teams, tour groups, and airport shuttles.",
      features: ["Group seating", "Luggage space", "Driver included", "AC cabin"]
    },
    {
      id: "tesla-model-y",
      title: "Tesla Model Y",
      type: "Electric SUV",
      image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
      price: "$205",
      seats: "5 seats",
      doors: "4 doors",
      bags: "4 bags",
      transmission: "Automatic",
      fuel: "Electric",
      copy: "Quiet electric SUV for modern city tours, airport transfers, and eco-focused travelers.",
      features: ["Electric drive", "Panoramic roof", "Fast charging", "Premium navigation"]
    }
  ]
};

const detailMap = {
  destination: catalog.destinations,
  tour: catalog.tours,
  hotel: catalog.hotels,
  car: catalog.cars
};

function detailHref(type, id) {
  return `details.html?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`;
}

function chips(items = []) {
  return items.map((item) => `<span>${item}</span>`).join("");
}

function moneyCopy(value, suffix) {
  return `<span class="price">${value}</span><span class="rating">${suffix}</span>`;
}

function priceNumber(value = "") {
  return Number(String(value).replace(/[^0-9.]/g, ""));
}

function seatNumber(value = "") {
  return Number(String(value).match(/\d+/)?.[0] || 0);
}

function emptyState(type) {
  return `<div class="empty-state"><strong>No ${type} found</strong><span>Adjust the customization controls and try again.</span></div>`;
}

function updateResultCount(type, count) {
  const target = $("[data-result-count]");
  if (!target) return;

  const labels = {
    destinations: "curated destination",
    tours: "tour available",
    hotels: "verified hotel",
    cars: "rental option"
  };

  const label = labels[type] || "result";
  target.textContent = `${count} ${label}${count === 1 ? "" : "s"}`;
}

function sortCatalog(items, sort) {
  const sorted = [...items];

  if (sort === "price-low") sorted.sort((a, b) => priceNumber(a.price || a.from) - priceNumber(b.price || b.from));
  if (sort === "price-high") sorted.sort((a, b) => priceNumber(b.price || b.from) - priceNumber(a.price || a.from));
  if (sort === "rating-high") sorted.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
  if (sort === "packages-high") sorted.sort((a, b) => Number(b.tours || 0) - Number(a.tours || 0));
  if (sort === "seats-high") sorted.sort((a, b) => seatNumber(b.seats) - seatNumber(a.seats));
  if (sort === "name") sorted.sort((a, b) => a.title.localeCompare(b.title));

  return sorted;
}

function matchesBudget(item, budget) {
  if (!budget || budget === "all") return true;
  const price = priceNumber(item.price || item.from);

  if (budget === "under-1000") return price < 1000;
  if (budget === "1000-1400") return price >= 1000 && price <= 1400;
  if (budget === "over-1400") return price > 1400;
  if (budget === "under-250") return price < 250;
  if (budget === "250-350") return price >= 250 && price <= 350;
  if (budget === "over-350") return price > 350;

  return true;
}

function textMatches(item, query) {
  if (!query) return true;
  const haystack = [
    item.title,
    item.country,
    item.region,
    item.destination,
    item.category,
    item.type,
    item.room,
    item.bed,
    item.fuel,
    item.transmission,
    item.copy,
    ...(item.highlights || []),
    ...(item.includes || []),
    ...(item.features || []),
    ...(item.amenities || [])
  ].join(" ").toLowerCase();

  return haystack.includes(query.toLowerCase());
}

function renderDestinations(limit, customItems) {
  const targets = $$("[data-destinations]");
  targets.forEach((target) => {
    const items = (customItems || catalog.destinations).slice(0, limit || (customItems || catalog.destinations).length);
    target.innerHTML = items.length ? items.map((item) => `
      <a class="${item.design}" href="${detailHref("destination", item.id)}">
        <img src="${item.image}" alt="${item.title} travel destination" loading="lazy">
        <div class="destination-content">
          <small>${item.country} / ${item.region}</small>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
          <div class="meta-line">
            <span>${item.tours} packages</span>
            <span>From ${item.from}</span>
            <span>${item.bestTime}</span>
          </div>
        </div>
      </a>
    `).join("") : emptyState("destinations");
  });
}

function renderTours(filter = "all", limit, customItems) {
  const targets = $$("[data-tours]");
  targets.forEach((target) => {
    const source = customItems || catalog.tours;
    const filtered = customItems || filter === "all" ? source : source.filter((tour) => tour.category === filter);
    const items = filtered.slice(0, limit || filtered.length);
    target.innerHTML = items.length ? items.map((tour) => `
      <a class="tour-card" href="${detailHref("tour", tour.id)}" data-category="${tour.category}">
        <img src="${tour.image}" alt="${tour.title}" loading="lazy">
        <div class="card-body">
          <span class="badge">${tour.category}</span>
          <h3>${tour.title}</h3>
          <p>${tour.copy}</p>
          <div class="spec-grid">
            <span>Destination: <strong>${tour.destination}</strong></span>
            <span>Duration: <strong>${tour.duration}</strong></span>
            <span>Bed: <strong>${tour.bed}</strong></span>
            <span>Group: <strong>${tour.group}</strong></span>
          </div>
          <div class="card-foot">${moneyCopy(tour.price, `${tour.rating} rating`)}</div>
        </div>
      </a>
    `).join("") : emptyState("tours");
  });
}

function renderHotels(limit, customItems) {
  const targets = $$("[data-hotels]");
  targets.forEach((target) => {
    const items = (customItems || catalog.hotels).slice(0, limit || (customItems || catalog.hotels).length);
    target.innerHTML = items.length ? items.map((hotel) => `
      <a class="hotel-card" href="${detailHref("hotel", hotel.id)}">
        <img src="${hotel.image}" alt="${hotel.title}" loading="lazy">
        <div class="card-body">
          <span class="badge">${hotel.stars}</span>
          <h3>${hotel.title}</h3>
          <p>${hotel.destination}</p>
          <div class="spec-grid">
            <span>Room: <strong>${hotel.room}</strong></span>
            <span>Bed: <strong>${hotel.bed}</strong></span>
            <span>Rating: <strong>${hotel.rating}</strong></span>
          </div>
          <div class="feature-chips">${chips(hotel.features.slice(0, 4))}</div>
          <div class="card-foot">${moneyCopy(hotel.price, "per night")}</div>
        </div>
      </a>
    `).join("") : emptyState("hotels");
  });
}

function renderFleet(limit, customItems) {
  const targets = $$("[data-fleet]");
  targets.forEach((target) => {
    const items = (customItems || catalog.cars).slice(0, limit || (customItems || catalog.cars).length);
    target.innerHTML = items.length ? items.map((car) => `
      <a class="fleet-card" href="${detailHref("car", car.id)}">
        <img src="${car.image}" alt="${car.title}" loading="lazy">
        <div class="card-body">
          <span class="badge">${car.type}</span>
          <h3>${car.title}</h3>
          <p>${car.copy}</p>
          <div class="spec-grid">
            <span>${car.seats}</span>
            <span>${car.doors}</span>
            <span>${car.bags}</span>
            <span>${car.transmission}</span>
          </div>
          <div class="card-foot">${moneyCopy(car.price, "per day")}</div>
        </div>
      </a>
    `).join("") : emptyState("cars");
  });
}

function renderReviews() {
  const target = $("[data-reviews]");
  if (!target) return;
  const reviews = [
    {
      name: "Laura Wilson",
      role: "Travel Blogger",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=180&q=80",
      quote: "The itinerary was thoughtful, the hotel matched exactly what we wanted, and every transfer arrived on time."
    },
    {
      name: "Daniel Carter",
      role: "Founder",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=80",
      quote: "Haven Travels made a corporate retreat feel easy. The pricing was clear and the local support was excellent."
    },
    {
      name: "Maya Rahman",
      role: "Family Traveler",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=180&q=80",
      quote: "As a family, we needed safety and flexibility. The trip plan handled both without feeling boring."
    }
  ];

  target.innerHTML = reviews.map((review) => `
    <article class="review-card">
      <div class="review-top">
        <img src="${review.image}" alt="${review.name}" loading="lazy">
        <div><strong>${review.name}</strong><span>${review.role}</span></div>
      </div>
      <p>${review.quote}</p>
    </article>
  `).join("");
}

function renderDetailPage() {
  const target = $("[data-detail]");
  if (!target) return;

  const params = new URLSearchParams(window.location.search);
  const type = params.get("type");
  const id = params.get("id");
  const collection = detailMap[type] || [];
  const item = collection.find((entry) => entry.id === id);

  if (!item) {
    target.innerHTML = `
      <section class="page-hero compact"><div class="container"><p class="eyebrow">Not found</p><h1>That item is not available.</h1><a class="btn btn-primary" href="index.html">Back Home</a></div></section>
    `;
    return;
  }

  document.title = `${item.title} - Haven Travels`;
  const backLink = `${type === "car" ? "cars" : `${type}s`}.html`;
  const featureItems = item.highlights || item.includes || item.features || [];
  const facts = type === "destination"
    ? [`Country: ${item.country}`, `Region: ${item.region}`, `Best time: ${item.bestTime}`, `Packages: ${item.tours}`]
    : type === "tour"
      ? [`Destination: ${item.destination}`, `Duration: ${item.duration}`, `Bed: ${item.bed}`, `Group: ${item.group}`]
      : type === "hotel"
        ? [`Destination: ${item.destination}`, `Stars: ${item.stars}`, `Room: ${item.room}`, `Bed: ${item.bed}`]
        : [`Type: ${item.type}`, item.seats, item.doors, item.transmission, item.fuel];

  target.innerHTML = `
    <section class="detail-hero">
      <img src="${item.image}" alt="${item.title}">
      <div class="detail-overlay">
        <div class="container">
          <a class="back-link" href="${backLink}">Back to ${type === "car" ? "cars" : `${type}s`}</a>
          <p class="eyebrow">${type}</p>
          <h1>${item.title}</h1>
          <p>${item.details || item.copy}</p>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container detail-grid">
        <article class="detail-main">
          <h2>Overview</h2>
          <p>${item.details || item.copy}</p>
          <div class="detail-facts">${facts.map((fact) => `<span>${fact}</span>`).join("")}</div>
          <h3>${type === "tour" ? "Included in this package" : "Features"}</h3>
          <div class="feature-chips large">${chips(featureItems)}</div>
          ${item.itinerary ? `<h3>Sample itinerary</h3><ol class="itinerary">${item.itinerary.map((step) => `<li>${step}</li>`).join("")}</ol>` : ""}
          ${item.amenities ? `<h3>Amenities</h3><div class="feature-chips large">${chips(item.amenities)}</div>` : ""}
        </article>
        <aside class="booking-summary">
          <span class="summary-label">Starting from</span>
          <strong>${item.price || item.from}</strong>
          <p>${type === "hotel" ? "per night" : type === "car" ? "per day" : "per person"}</p>
          <a class="btn btn-primary full" href="contact.html">Request Booking</a>
          <a class="btn btn-outline full" href="${backLink}">Compare Options</a>
        </aside>
      </div>
    </section>
  `;
}

function setMessage(target, text, type = "success") {
  if (!target) return;
  target.textContent = text;
  target.classList.remove("success", "error");
  target.classList.add(type);
}

function showToast(message) {
  const toast = $("[data-toast]");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

function validateRequiredForm(form, messageTarget) {
  const invalid = $$("[required]", form).find((field) => !field.value.trim());
  if (invalid) {
    invalid.focus();
    setMessage(messageTarget, "Please complete all required fields.", "error");
    return false;
  }

  const email = $("input[type='email']", form);
  if (email && !email.validity.valid) {
    email.focus();
    setMessage(messageTarget, "Please enter a valid email address.", "error");
    return false;
  }

  return true;
}

async function submitForm(form, messageTarget, successMessage) {
  if (!validateRequiredForm(form, messageTarget)) return;

  const submitButton = $("button[type='submit']", form);
  const originalText = submitButton?.textContent;

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
  }

  try {
    if (form.action) {
      const response = await fetch(form.action, {
        method: form.method || "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) throw new Error("Form submission failed");
    }

    setMessage(messageTarget, successMessage, "success");
    showToast(successMessage);
    form.reset();
  } catch (error) {
    setMessage(messageTarget, "Message could not be sent. Please try again.", "error");
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  }
}

function setupNavigation() {
  const header = $("[data-header]");
  const nav = $("#main-nav");
  const toggle = $("[data-menu-toggle]");
  if (!header || !nav || !toggle) return;

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  $$("a", nav).forEach((link) => {
    const linkPage = link.getAttribute("href").split("#")[0] || "index.html";
    const current = window.location.pathname.split("/").pop() || "index.html";
    link.classList.toggle("is-active", linkPage === current);
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupFilters() {
  $$(".filter-tabs button").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".filter-tabs button").forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");
      renderTours(button.dataset.filter, document.body.dataset.page === "home" ? 3 : undefined);
    });
  });
}

function setupCatalogCustomization() {
  const form = $("[data-catalog-controls]");
  if (!form) return;

  const type = form.dataset.catalogControls;

  const customize = () => {
    const values = Object.fromEntries(new FormData(form).entries());
    let items = [];

    if (type === "destinations") {
      items = catalog.destinations
        .filter((item) => textMatches(item, values.search))
        .filter((item) => values.region === "all" || item.region === values.region)
        .filter((item) => matchesBudget(item, values.budget));
      items = sortCatalog(items, values.sort);
      renderDestinations(undefined, items);
    }

    if (type === "tours") {
      items = catalog.tours
        .filter((item) => textMatches(item, values.search))
        .filter((item) => values.category === "all" || item.category === values.category)
        .filter((item) => values.destination === "all" || item.destination === values.destination)
        .filter((item) => matchesBudget(item, values.budget));
      items = sortCatalog(items, values.sort);
      renderTours("all", undefined, items);
    }

    if (type === "hotels") {
      items = catalog.hotels
        .filter((item) => textMatches(item, values.search))
        .filter((item) => values.stars === "all" || item.stars === values.stars)
        .filter((item) => values.feature === "all" || item.features.includes(values.feature))
        .filter((item) => matchesBudget(item, values.budget));
      items = sortCatalog(items, values.sort);
      renderHotels(undefined, items);
    }

    if (type === "cars") {
      items = catalog.cars
        .filter((item) => textMatches(item, values.search))
        .filter((item) => values.type === "all" || item.type === values.type)
        .filter((item) => values.fuel === "all" || item.fuel === values.fuel)
        .filter((item) => values.seats === "all" || seatNumber(item.seats) === Number(values.seats));
      items = sortCatalog(items, values.sort);
      renderFleet(undefined, items);
    }

    updateResultCount(type, items.length);
  };

  form.addEventListener("input", customize);
  form.addEventListener("change", customize);
  form.addEventListener("reset", () => window.setTimeout(customize, 0));
  customize();
}

function setupForms() {
  $$("[data-booking-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitForm(form, $("[data-booking-message]", form) || $("[data-booking-message]"), "Trip request received. Our advisor will contact you soon.");
    });
  });

  $$("[data-contact-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitForm(form, $("[data-contact-message]", form) || $("[data-contact-message]"), "Message sent. Haven Travels will reply shortly.");
    });
  });

  $$("[data-newsletter-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitForm(form, $("[data-newsletter-message]"), "You are subscribed to Haven Travels updates.");
    });
  });
}

function setupSearch() {
  const dialog = $("[data-search-dialog]");
  const openButton = $("[data-search-open]");
  const input = $("[data-site-search]");
  const results = $("[data-search-results]");
  if (!dialog || !openButton || !input || !results) return;

  const searchable = [
    ...catalog.destinations.map((item) => ({ ...item, type: "destination" })),
    ...catalog.tours.map((item) => ({ ...item, type: "tour" })),
    ...catalog.hotels.map((item) => ({ ...item, type: "hotel" })),
    ...catalog.cars.map((item) => ({ ...item, type: "car" }))
  ];

  const renderResults = (term = "") => {
    const query = term.trim().toLowerCase();
    const matches = searchable
      .filter((item) => `${item.title} ${item.copy || ""} ${item.destination || ""} ${item.country || ""} ${item.type || ""}`.toLowerCase().includes(query))
      .slice(0, 7);

    results.innerHTML = matches.length
      ? matches.map((item) => `<a class="search-result" href="${detailHref(item.type, item.id)}"><strong>${item.title}</strong><span>${item.type} / ${item.destination || item.country || item.region}</span></a>`).join("")
      : `<div class="search-result"><strong>No results yet</strong><span>Try Maldives, Paris, hotel, or car.</span></div>`;
  };

  openButton.addEventListener("click", () => {
    dialog.showModal();
    renderResults();
    window.setTimeout(() => input.focus(), 60);
  });

  input.addEventListener("input", () => renderResults(input.value));
}

function setDefaultDates() {
  const checkin = $("input[name='checkin']");
  const checkout = $("input[name='checkout']");
  if (!checkin || !checkout) return;

  const today = new Date();
  const start = new Date(today);
  const end = new Date(today);
  start.setDate(today.getDate() + 14);
  end.setDate(today.getDate() + 20);

  checkin.valueAsDate = start;
  checkout.valueAsDate = end;
  checkin.min = today.toISOString().split("T")[0];
  checkout.min = checkin.value;

  checkin.addEventListener("change", () => {
    checkout.min = checkin.value;
    if (checkout.value < checkin.value) checkout.value = checkin.value;
  });
}

function init() {
  const page = document.body.dataset.page;
  renderDestinations(page === "home" ? 3 : undefined);
  renderTours("all", page === "home" ? 3 : undefined);
  renderHotels(page === "home" ? 3 : undefined);
  renderFleet(page === "home" ? 3 : undefined);
  renderReviews();
  renderDetailPage();
  setupNavigation();
  setupFilters();
  setupCatalogCustomization();
  setupForms();
  setupSearch();
  setDefaultDates();
}

document.addEventListener("DOMContentLoaded", init);
