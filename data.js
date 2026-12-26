// Authentic Bakersfield, CA tourism dataset for Visit Bakersfield Concept Prototype
// Prepared by DynamicDuo LLC for City of Bakersfield RFQP 2026-12

export const ATTRACTIONS = [
  {
    id: "wool-growers",
    name: "Wool Growers Restaurant",
    category: "basque",
    categoryLabel: "Basque Dining",
    neighborhood: "East Bakersfield (Old Town Kern)",
    hours: "Tue–Sun · 11:30 AM – 9:00 PM",
    price: "$$",
    defaultDay: "Day 1",
    duration: "2 hrs",
    summary: "Bakersfield institution since 1954 serving traditional multi-course family-style Basque dinners: vegetable soup, cabbage, beans, salsa, French fries, pickled tongue, oxtail stew, and charbroiled lamb.",
    highlights: ["Family-Style Courses", "Classic Picon Punch", "Historic Old Town Kern"],
    accessibility: "Step-free dining room entrance, accessible restrooms, large-print menu on request."
  },
  {
    id: "crystal-palace",
    name: "Buck Owens' Crystal Palace",
    category: "music",
    categoryLabel: "Bakersfield Sound",
    neighborhood: "Central Bakersfield (Buck Owens Blvd)",
    hours: "Wed–Sun · Museum 11 AM · Live Music 6 PM",
    price: "$$",
    defaultDay: "Day 1",
    duration: "3 hrs",
    summary: "Three-time ACM Nightclub of the Year built by country legend Buck Owens. Intimate 550-seat music hall, museum of Bakersfield Sound memorabilia, dance floor, and Western steakhouse.",
    highlights: ["550-Seat Live Venue", "Bakersfield Sound Museum", "Iconic Red-White-Blue Telecaster"],
    accessibility: "ADA seating sections, wheelchair ramp access, assisted listening devices available."
  },
  {
    id: "benjis-basque",
    name: "Benji's French Basque Restaurant",
    category: "basque",
    categoryLabel: "Basque Dining",
    neighborhood: "Central Bakersfield (Rosedale Hwy)",
    hours: "Wed–Mon · 11:30 AM – 9:00 PM",
    price: "$$",
    defaultDay: "Day 2",
    duration: "1.5 hrs",
    summary: "Beloved family-owned French Basque dining room known for traditional setups, garlic roast lamb, sweetbreads, and warm hospitality celebrating Kern County's Pyrenees heritage.",
    highlights: ["Pyrenees Heritage", "Full Basque Setup", "Private Group Dining"],
    accessibility: "Ground-level entry, accessible parking and dining tables."
  },
  {
    id: "kern-river-parkway",
    name: "Kern River Parkway & Whitewater Adventures",
    category: "outdoors",
    categoryLabel: "Kern River & Outdoors",
    neighborhood: "Northeast Bakersfield & Kern Canyon",
    hours: "Daily · Dawn to Dusk (Rafting Apr–Sep)",
    price: "Free – $$$",
    defaultDay: "Day 2",
    duration: "3 hrs",
    summary: "32 miles of paved riverfront bike and walking trails linking Hart Memorial Park to Lake Ming, plus Class II–V whitewater rafting and kayaking minutes east in the Sierra foothills.",
    highlights: ["32-Mile Paved Bike Trail", "Hart Memorial Park", "Sierra Foothill Rafting"],
    accessibility: "Paved ADA-accessible trail segments at River Walk Park and Hart Park."
  },
  {
    id: "kern-county-museum",
    name: "Kern County Museum & Pioneer Village",
    category: "arts",
    categoryLabel: "Arts, Museums & Family",
    neighborhood: "Chester Avenue Corridor",
    hours: "Tue–Sat · 10:00 AM – 4:00 PM",
    price: "$",
    defaultDay: "Day 2",
    duration: "2 hrs",
    summary: "Sixteen-acre outdoor museum featuring 50+ historic structures, oil-boom and agricultural heritage exhibits, and the permanent 'Bakersfield Sound: Buck, Merle & the Music' gallery.",
    highlights: ["50+ Historic Buildings", "Bakersfield Sound Exhibit", "Family-Friendly Grounds"],
    accessibility: "Paved main pathways, accessible exhibit halls, wheelchairs available at visitor desk."
  },
  {
    id: "calm-zoo",
    name: "California Living Museum (CALM)",
    category: "arts",
    categoryLabel: "Arts, Museums & Family",
    neighborhood: "Alfred Harrell Hwy (Northeast)",
    hours: "Tue–Sun · 9:00 AM – 4:00 PM",
    price: "$",
    defaultDay: "Day 3",
    duration: "2.5 hrs",
    summary: "Accredited native California zoo and botanical garden rehabilitating black bears, mountain lions, bighorn sheep, and raptors, with a miniature train and children's discovery park.",
    highlights: ["Native California Wildlife", "Botanical Gardens", "Family Discovery Train"],
    accessibility: "Paved loop trails, shaded rest areas, ADA-accessible train boarding."
  },
  {
    id: "fox-theater",
    name: "Historic Bakersfield Fox Theater",
    category: "music",
    categoryLabel: "Bakersfield Sound",
    neighborhood: "Downtown Arts District (2001 H St)",
    hours: "Event Schedule · Box Office Mon–Fri",
    price: "$$",
    defaultDay: "Day 2",
    duration: "2.5 hrs",
    summary: "Restored 1930 Art Deco landmark with its iconic neon marquee hosting national touring concerts, comedy, symphony performances, and classic film nights in the heart of Downtown.",
    highlights: ["1930 Art Deco Landmark", "Touring Concerts & Comedy", "Walkable Downtown Dining"],
    accessibility: "Accessible orchestra seating, companion seats, elevator access to mezzanine."
  },
  {
    id: "dewars-candy",
    name: "Dewar's Candy Shop",
    category: "basque",
    categoryLabel: "Basque Dining",
    neighborhood: "Central Bakersfield (1120 Eye St)",
    hours: "Daily · 10:00 AM – 9:00 PM",
    price: "$",
    defaultDay: "Day 3",
    duration: "45 min",
    summary: "A Bakersfield family tradition for over 100 years, hand-crafting signature Dewar's Chews, taffy, and old-fashioned ice cream sodas at its historic fountain counter.",
    highlights: ["100+ Year Tradition", "Handmade Taffy & Chews", "Classic Ice Cream Fountain"],
    accessibility: "Level sidewalk entrance and accessible counter service."
  },
  {
    id: "bakersfield-trails",
    name: "Kern County Brewery, Wine & Savings Pass",
    category: "trails",
    categoryLabel: "Trails & Passes",
    neighborhood: "Citywide & Foothill Vineyards",
    hours: "Year-Round Digital Pass",
    price: "Free Pass",
    defaultDay: "Day 3",
    duration: "2 hrs",
    summary: "Explore Bakersfield's craft taprooms (Lengthwise, Temblor, Dionysus, Crusader), local farm-to-table tasting rooms, and the 'Journey Through Time' Historical Trail with instant mobile check-in deals.",
    highlights: ["Craft Brewery Trail", "Journey Through Time Trail", "Instant Mobile Savings"],
    accessibility: "Digital pass fully screen-reader compatible; partner accessibility notes listed per stop."
  },
  {
    id: "bmoa",
    name: "Bakersfield Museum of Art (BMoA)",
    category: "arts",
    categoryLabel: "Arts, Museums & Family",
    neighborhood: "Central Park (1930 R St)",
    hours: "Tue–Sat · 10:00 AM – 4:00 PM",
    price: "$",
    defaultDay: "Day 3",
    duration: "1.5 hrs",
    summary: "Regional showcase of California contemporary art, rotating national exhibitions, outdoor sculpture garden, and First Friday Downtown Arts District programming.",
    highlights: ["California Contemporary Art", "Sculpture Garden", "First Friday Arts Walk"],
    accessibility: "Single-level galleries, accessible garden paths, large-print exhibition guides."
  }
];

export const EVENTS = [
  {
    id: "ev-condors",
    title: "Bakersfield Condors Home Series",
    date: "Mar 19–20, 2027",
    season: "spring",
    category: "sports",
    categoryLabel: "Sports",
    venue: "Mechanics Bank Arena (Downtown)",
    time: "7:00 PM PT",
    price: "From $18",
    summary: "AHL affiliate of the Edmonton Oilers hits the ice in Downtown Bakersfield with family fan nights and post-game skate sessions."
  },
  {
    id: "ev-first-friday",
    title: "First Friday Downtown Arts Walk",
    date: "Apr 2, 2027",
    season: "spring",
    category: "arts",
    categoryLabel: "Arts & Culture",
    venue: "Downtown Arts District (19th & Eye St)",
    time: "5:00 PM – 9:00 PM PT",
    price: "Free",
    summary: "Monthly celebration of local galleries, open studios, live acoustic sets, mural tours, and downtown culinary pop-ups."
  },
  {
    id: "ev-kern-river-fest",
    title: "Kern River Festival & Outdoor Expo",
    date: "Apr 17–18, 2027",
    season: "spring",
    category: "family",
    categoryLabel: "Family",
    venue: "River Walk Park & Kern Canyon",
    time: "9:00 AM – 6:00 PM PT",
    price: "Free Entry",
    summary: "Spring kickoff featuring guided kayak demos, family cycling rides on the Parkway, live bluegrass, and local food trucks."
  },
  {
    id: "ev-basque-fest",
    title: "Annual Bakersfield Basque Festival",
    date: "May 29–30, 2027",
    season: "spring",
    category: "food",
    categoryLabel: "Food & Wine",
    venue: "Kern County Basque Club (2301 S Union Ave)",
    time: "10:00 AM – 10:00 PM PT",
    price: "$20 – $35",
    summary: "Memorial Day weekend tradition with traditional Basque folk dancing, handball (pelota) tournaments, lamb BBQ, and Picon Punch."
  },
  {
    id: "ev-crystal-live",
    title: "Bakersfield Sound Summer Tribute Night",
    date: "Jun 18, 2027",
    season: "summer",
    category: "music",
    categoryLabel: "Live Music",
    venue: "Buck Owens' Crystal Palace",
    time: "7:30 PM PT",
    price: "$32",
    summary: "All-star honky-tonk showcase celebrating Buck Owens, Merle Haggard, and the modern California country revival."
  },
  {
    id: "ev-village-fest",
    title: "Bakersfield Village Fest",
    date: "Jul 10, 2027",
    season: "summer",
    category: "food",
    categoryLabel: "Food & Wine",
    venue: "Kern County Museum & Pioneer Village",
    time: "6:00 PM – 10:00 PM PT",
    price: "$45",
    summary: "Summer evening tasting festival showcasing 40+ California craft breweries, Kern County wineries, and regional chef bites."
  },
  {
    id: "ev-kern-fair",
    title: "The Great Kern County Fair",
    date: "Sep 22 – Oct 3, 2027",
    season: "fall",
    category: "family",
    categoryLabel: "Family",
    venue: "Kern County Fairgrounds",
    time: "11:00 AM – 11:00 PM PT",
    price: "$12 – $15",
    summary: "Central Valley harvest tradition with livestock showcases, PRCA rodeo nights, mainstage concerts, and local agricultural exhibits."
  },
  {
    id: "ev-hot-rod",
    title: "California Hot Rod Reunion",
    date: "Oct 22–24, 2027",
    season: "fall",
    category: "sports",
    categoryLabel: "Sports",
    venue: "Historic Famoso Dragstrip",
    time: "8:00 AM – 8:00 PM PT",
    price: "$30 / day",
    summary: "Nationally renowned nostalgia drag racing, custom car show, and Cacklefest at one of America's most storied quarter-mile strips."
  }
];

export const VENUES_AND_HOTELS = [
  {
    id: "mechanics-bank",
    name: "Mechanics Bank Arena, Theater & Convention Center",
    type: "convention",
    typeLabel: "Arenas & Convention",
    capacity: "10,400 Arena · 3,000 Theater · 40,000 sq ft Exhibit",
    location: "1001 Truxtun Ave (Downtown)",
    highlights: ["Connected to Marriott Hotel", "Full A/V & Broadcast Rigging", "ADA-Compliant Concourses"],
    summary: "Bakersfield's premier downtown convention, concert, and indoor championship complex steps from dining and lodging."
  },
  {
    id: "sports-village",
    name: "Bakersfield Sports Village",
    type: "sports",
    typeLabel: "Sports Complexes",
    capacity: "170 Acres · 12+ Lighted Fields & Tournament Hub",
    location: "9001 Ashe Rd (Southwest)",
    highlights: ["Regional Soccer & Lacrosse", "Tournament Parking & Concessions", "CVB Housing Block Support"],
    summary: "Purpose-built multi-sport tournament complex hosting state and West Coast youth and collegiate championships."
  },
  {
    id: "padre-hotel",
    name: "The Padre Hotel",
    type: "boutique",
    typeLabel: "Downtown & Boutique",
    capacity: "112 Boutique Rooms · 6,500 sq ft Event Space",
    location: "1702 18th St (Downtown)",
    highlights: ["AAA Four-Diamond Landmark", "Brimstone & Prairie Fire Dining", "Walkable to Fox Theater"],
    summary: "Restored 1928 landmark blending historic Bakersfield oil-boom character with modern luxury rooms and rooftop lounge."
  },
  {
    id: "marriott-convention",
    name: "Bakersfield Marriott at the Convention Center",
    type: "hotel",
    typeLabel: "Full-Service Hotels",
    capacity: "260 Guest Rooms · 13,000 sq ft Ballroom",
    location: "801 Truxtun Ave (Downtown)",
    highlights: ["Adjacent to Convention Center", "Group Room Blocks", "Pool & Fitness Center"],
    summary: "Full-service headquarters hotel directly beside Mechanics Bank Arena and minutes from Meadows Field Airport (BFL)."
  },
  {
    id: "doubletree-bakersfield",
    name: "DoubleTree by Hilton Bakersfield",
    type: "hotel",
    typeLabel: "Full-Service Hotels",
    capacity: "262 Guest Rooms · 11,500 sq ft Meeting Space",
    location: "3100 Camino Del Rio Ct",
    highlights: ["Easy Highway 99 Access", "Resort-Style Courtyard Pool", "Team Bus Parking"],
    summary: "Spacious full-service property popular with sports tournaments, corporate conferences, and Highway 99 road-trippers."
  },
  {
    id: "famoso-dragstrip",
    name: "Famoso Dragstrip",
    type: "sports",
    typeLabel: "Sports Complexes",
    capacity: "NHRA Quarter-Mile · 15,000+ Spectator Capacity",
    location: "33559 Famoso Rd (North Kern)",
    highlights: ["March Meet & Hot Rod Reunion", "Year-Round Motorsport Events", "RV & Pit Facilities"],
    summary: "Legendary California motorsports venue drawing international racers and tens of thousands of fans each year."
  }
];

export const ITINERARY_PRESETS = {
  basque: {
    label: "Basque & Honky-Tonk",
    items: [
      { id: "wool-growers", day: "Day 1" },
      { id: "crystal-palace", day: "Day 1" },
      { id: "kern-county-museum", day: "Day 2" },
      { id: "fox-theater", day: "Day 2" },
      { id: "dewars-candy", day: "Day 3" }
    ]
  },
  family: {
    label: "Family & Outdoors",
    items: [
      { id: "kern-river-parkway", day: "Day 1" },
      { id: "dewars-candy", day: "Day 1" },
      { id: "calm-zoo", day: "Day 2" },
      { id: "kern-county-museum", day: "Day 2" },
      { id: "bmoa", day: "Day 3" }
    ]
  },
  foodie: {
    label: "Trails & Culinary",
    items: [
      { id: "benjis-basque", day: "Day 1" },
      { id: "wool-growers", day: "Day 2" },
      { id: "bakersfield-trails", day: "Day 2" },
      { id: "crystal-palace", day: "Day 2" },
      { id: "dewars-candy", day: "Day 3" }
    ]
  }
};

export const I18N = {
  en: {
    protoBadge: "Illustrative Concept Prototype · Prepared by DynamicDuo LLC for City of Bakersfield RFQP 2026-12 (Not the official Visit Bakersfield website)",
    protoBadgeShort: "Concept prototype · Not the official site",
    navExplore: "Things to Do",
    navItinerary: "Itinerary Builder",
    displayLanguage: "Display & Language",
    navEvents: "Events",
    navMeetings: "Meetings & Stay",
    navCms: "CVB Staff & ADA",
    heroEyebrow: "Bakersfield, California · Where the Sierra Meets the Valley",
    heroTitle: "Sunlit Valley. Iconic Sound. Unforgettable Tables.",
    heroSubtitle: "Discover America's capital of Basque dining, the birthplace of the Bakersfield Sound, 32 miles of Kern River trails, and championship venues—two hours north of Los Angeles.",
    ctaExplore: "Explore Things to Do",
    ctaPlan: "Build Your Weekend",
    stat1Num: "300+",
    stat1Label: "Days of Central Valley sunshine",
    stat2Num: "32 mi",
    stat2Label: "Kern River Parkway trails",
    stat3Num: "#1",
    stat3Label: "Basque dining hub outside the Pyrenees",
    stat4Num: "WCAG 2.2 AA",
    stat4Label: "Accessible for every visitor",
    exploreHeading: "Things to Do, Eat & Experience",
    exploreSub: "Filter Bakersfield's signature dining, live music, outdoor adventures, and family stops—and add favorites directly to your weekend plan.",
    itinHeading: "Weekend Itinerary Builder",
    itinSub: "Build a custom 3-day Bakersfield trip, switch between curated weekend themes, or print your schedule for the road.",
    eventsHeading: "Upcoming Events in Bakersfield",
    eventsSub: "Concerts at the Crystal Palace, AHL hockey downtown, Basque heritage festivals, and classic motorsports all year long.",
    meetingsHeading: "Meetings, Sports & Where to Stay",
    meetingsSub: "Plan a convention, youth tournament, or group room block with direct support from Visit Bakersfield.",
    cmsHeading: "Built for Visit Bakersfield Staff & WCAG 2.1/2.2 AA Compliance",
    cmsSub: "A modern, non-technical CMS workflow with 100% City ownership and baked-in DOJ Title II / Section 508 accessibility."
  },
  es: {
    protoBadge: "Prototipo Conceptual Ilustrativo · Preparado por DynamicDuo LLC para la RFQP 2026-12 de la Ciudad de Bakersfield (No es el sitio oficial)",
    protoBadgeShort: "Prototipo conceptual · No es el sitio oficial",
    navExplore: "Qué Hacer",
    navItinerary: "Itinerario",
    displayLanguage: "Pantalla e idioma",
    navEvents: "Eventos",
    navMeetings: "Reuniones y Hoteles",
    navCms: "CMS y Accesibilidad",
    heroEyebrow: "Bakersfield, California · Donde la Sierra se Une al Valle",
    heroTitle: "Valle Soleado. Sonido Icónico. Mesas Inolvidables.",
    heroSubtitle: "Descubre la capital estadounidense de la gastronomía vasca, la cuna del Bakersfield Sound, 32 millas de senderos en el río Kern y recintos deportivos a dos horas de Los Ángeles.",
    ctaExplore: "Explorar Actividades",
    ctaPlan: "Armar Fin de Semana",
    stat1Num: "300+",
    stat1Label: "Días de sol al año en el Valle Central",
    stat2Num: "32 mi",
    stat2Label: "Senderos del Kern River Parkway",
    stat3Num: "#1",
    stat3Label: "Centro de cocina vasca fuera de los Pirineos",
    stat4Num: "WCAG 2.2 AA",
    stat4Label: "Accesible para todos los visitantes",
    exploreHeading: "Qué Hacer, Comer y Disfrutar",
    exploreSub: "Filtra restaurantes vascos, música en vivo, aventuras al aire libre y museos familiares—y agrégalos a tu itinerario.",
    itinHeading: "Creador de Itinerario de Fin de Semana",
    itinSub: "Crea un viaje de 3 días a Bakersfield, elige una ruta curada o imprime tu agenda.",
    eventsHeading: "Próximos Eventos en Bakersfield",
    eventsSub: "Conciertos en el Crystal Palace, hockey AHL en el centro, festivales vascos y automovilismo clásico todo el año.",
    meetingsHeading: "Reuniones, Deportes y Dónde Hospedarse",
    meetingsSub: "Organiza convenciones, torneos deportivos o bloques de hotel con apoyo directo de Visit Bakersfield.",
    cmsHeading: "Diseñado para el Equipo de Visit Bakersfield y WCAG 2.1/2.2 AA",
    cmsSub: "Flujo editorial sencillo sin código, propiedad 100% municipal y accesibilidad ADA Título II / Sección 508 integrada."
  }
};
