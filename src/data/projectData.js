const BASE = import.meta.env.BASE_URL;

export const projectData = {
  name: "KUMAR MAGNACITY",
  brandName: "Kumar Realty",
  tagline: "140-Acre Integrated Township | Hadapsar Link Road, Pune",
  eyebrow: "Pune's Eastern Growth Corridor",
  reraNumbers: [
    { label: "New Tower / Phase", code: "PR1262022601769" },
    { label: "Tower A2", code: "P52100054476" },
    { label: "Tower A3", code: "P52100052096" }
  ],
  possession: "Dec 2028 Onwards",
  status: "Show Residence Ready · Magna Fest Offers Active",
  address: "Solapur – Pune Highway, Near Jogeshwari Misal, Hadapsar Link Road, Manjri Bk, Pune – 412307",
  phone: "+91 20 6725 9999",
  phoneHref: "+912067259999",
  brochureUrl: `${BASE}assets/Kumar-Magnacity-Brochure.pdf`,

  heroSlides: [
    {
      image: `${BASE}assets/hero-twilight.jpg`,
      title: "140-Acre Integrated Township",
      subtitle: "A Self-Sustained Urban Ecosystem in Pune's Eastern Growth Corridor",
      alt: "Kumar MagnaCity twilight architectural view of residential towers and landscaped greens"
    },
    {
      image: `${BASE}assets/balcony-sunrise.jpg`,
      title: "Lifetime Open Dual-Side Views",
      subtitle: "Wake Up to Panoramic Township Greens and Sahyadri Horizons",
      alt: "Sunrise balcony view overlooking football pitch and landscaped park at Kumar MagnaCity"
    },
    {
      image: `${BASE}assets/exterior-avenue.jpg`,
      title: "Tree-Lined Grand Boulevards",
      subtitle: "Just 4 Homes Per Floor Served by 3 High-Speed Lifts",
      alt: "Tree-lined avenue entrance leading to Kumar MagnaCity towers in Manjri Pune"
    },
    {
      image: `${BASE}assets/sports-aerial.jpg`,
      title: "50+ Lifestyle & Sports Amenities",
      subtitle: "Anchored by a 1 Lakh Sq. Ft. Grand Club Designed by Singapore Architects",
      alt: "Aerial view of tennis courts, basketball court, and central greens at Kumar MagnaCity"
    }
  ],

  stats: [
    { num: "140", label: "Acres Township", desc: "Integrated residential, IT & retail ecosystem" },
    { num: "1 Lakh", label: "Sq. Ft. Grand Club", desc: "Curated indoor realms by Singapore architects" },
    { num: "50+", label: "Lifestyle Amenities", desc: "Sports courts, amphitheatre, pool & parks" },
    { num: "4", label: "Homes Per Floor", desc: "Low-density wings with 3 lifts & open views" },
    { num: "1,500+", label: "Happy Families", desc: "Thriving community already calling it home" },
    { num: "59+", label: "Years Legacy", desc: "140+ projects & 36M+ sq. ft. by Kumar Realty" }
  ],

  configurations: [
    {
      id: "2bhk-luxury",
      type: "2 BHK",
      series: "Units X01, X02 & X03 · Typical Tower Wing",
      tag: "Smart Urban Living",
      carpet: "757 sq. ft. (66.00 sq. m. Carpet + 4.30 sq. m. Balcony)",
      balcony: "3.31m × 1.31m Open Sit-Out",
      price: "₹65.99 Lacs* Onwards",
      priceNote: "Plus Statutory Taxes · Special Payment Plans",
      bedrooms: "2 Bedrooms + Living-Dining",
      toilets: "2 Bathrooms",
      view: "Township Greens & Sports Courts",
      planImg: `${BASE}assets/plan-2bhk-unit.jpg`,
      description: "Efficient zero-waste layout with cross-ventilation, spacious 3.32m × 5.01m living-dining, modular-ready kitchen, and wide sit-out balcony."
    },
    {
      id: "3bhk-unit",
      type: "3 BHK",
      series: "Corner Unit X04 · New Launch Tower",
      tag: "Most Popular",
      carpet: "1,053 sq. ft. (93.50 sq. m. Carpet + 4.30 sq. m. Balcony)",
      balcony: "3.31m × 1.31m Panoramic Balcony",
      price: "₹95.99 Lacs* Onwards",
      priceNote: "Plus Statutory Taxes · Magna Fest Benefits",
      bedrooms: "3 Bedrooms (Master 4.75m × 3.62m)",
      toilets: "3 Bathrooms",
      view: "Grand Club & Dual-Side Open Vistas",
      planImg: `${BASE}assets/plan-3bhk-unit.jpg`,
      description: "Designed for work, leisure, and growing families—featuring an expansive 3.82m × 5.01m living-dining area, three full bedrooms, and lifetime dual-side views."
    },
    {
      id: "3bhk-isometric",
      type: "3 BHK Isometric",
      series: "1,053 Sq. Ft. · Spatial Flow View",
      tag: "3D Spatial View",
      carpet: "1,053 sq. ft. Carpet Area",
      balcony: "Natural Cross-Ventilation Channels",
      price: "₹95.99 Lacs* Onwards",
      priceNote: "4 Homes Per Floor · 3 High-Speed Lifts",
      bedrooms: "3 Bedrooms · Dining · Kitchen",
      toilets: "3 Attached & Common Baths",
      view: "Amenities-Facing & Club Views",
      planImg: `${BASE}assets/plan-3bhk-isometric.jpg`,
      description: "Inspect the isometric 3D spatial separation between private sleeping quarters, central social living-dining hub, and sunlit balcony."
    }
  ],

  realms: [
    {
      level: "Signature Club Oasis",
      title: "1 Lakh Sq. Ft. Grand Club",
      subtitle: "Curated Indoor Experiences by Singapore's Finest Architects",
      image: `${BASE}assets/grand-club-exterior.jpg`,
      desc: "An architectural centerpiece offering multi-level indoor leisure, double-height reception lounges, fine dining, fitness studios, and celebration spaces.",
      amenities: [
        "Double-Height Designer Club Lobby & Lounge",
        "Temperature-Controlled Swimming Pool & Deck",
        "State-of-the-Art Gymnasium & Yoga Studio",
        "Indoor Games Arena, Co-Working & Library",
        "Multi-Purpose Banquet & Celebration Halls",
        "Curated Café & Social Dining Lounges"
      ]
    },
    {
      level: "Active Outdoor Zone",
      title: "Championship Sports & Fitness",
      subtitle: "50+ Lifestyle Amenities Built Around Everyday Vitality",
      image: `${BASE}assets/sports-aerial.jpg`,
      desc: "Expansive vehicle-free podium and ground sports zones designed for athletes, weekend matches, and evening walks under lush avenues.",
      amenities: [
        "Regulation Football Pitch & Cricket Practice",
        "Multiple Badminton & Tennis / Pickleball Courts",
        "Full-Size Basketball Court & Skating Arena",
        "Dedicated Jogging, Cycling & Reflexology Paths",
        "Outdoor Amphitheatre for Community Events",
        "Wall Climbing & Open-Air Fitness Zones"
      ]
    },
    {
      level: "Integrated Ecosystem",
      title: "Self-Sustained 140-Acre City",
      subtitle: "On-Campus Daily Conveniences Within Walking Distance",
      image: `${BASE}assets/garden-walkway.jpg`,
      desc: "A future-ready township where work, education, healthcare, shopping, and central green parks coexist effortlessly inside one gated address.",
      amenities: [
        "On-Campus School & Childcare Conveniences",
        "On-Campus Multi-Specialty Hospital & Fire Station",
        "Dedicated Integrated IT Park & Retail Centres",
        "Central Landscaped Greens & Senior Sit-Outs",
        "Sensory Kids' Play Zones & Pet-Friendly Trails",
        "24/7 Multi-Tier Security & CCTV Surveillance"
      ]
    }
  ],

  onCampusEcosystem: [
    { title: "On-Campus Hospital", desc: "24×7 healthcare access within township gates" },
    { title: "On-Campus School", desc: "Safe, walkable daily commute for children" },
    { title: "Integrated IT Park", desc: "Walk-to-work commercial & tech hub" },
    { title: "Central Greens", desc: "Acres of landscaped gardens & tree avenues" },
    { title: "Retail Centres", desc: "High-street dining, groceries & essentials" },
    { title: "Fire Station", desc: "Dedicated emergency infrastructure on-site" }
  ],

  gallery: [
    {
      image: `${BASE}assets/hero-twilight.jpg`,
      title: "Twilight Skyline",
      category: "Township & Towers",
      caption: "Illuminated high-rise residential towers overlooking landscaped podium gardens"
    },
    {
      image: `${BASE}assets/master-aerial.jpg`,
      title: "Aerial Township View",
      category: "Township & Towers",
      caption: "Bird's-eye perspective of towers, football pitch, tennis courts, and central avenues"
    },
    {
      image: `${BASE}assets/grand-lobby.jpg`,
      title: "Grand Entrance Lobby",
      category: "Township & Towers",
      caption: "Double-height glass arrival foyer with concierge desk and 3 lifts per wing"
    },
    {
      image: `${BASE}assets/interior-living-1.jpg`,
      title: "3 BHK Show Residence Living",
      category: "Show Residence",
      caption: "Actual sample flat living & dining hall opening onto wide balcony"
    },
    {
      image: `${BASE}assets/interior-living-2.jpg`,
      title: "Marble Accent Living & Dining",
      category: "Show Residence",
      caption: "Generous seating and dining layout crafted for hosting and family life"
    },
    {
      image: `${BASE}assets/interior-master-bedroom.jpg`,
      title: "Master Suite",
      category: "Show Residence",
      caption: "Expansive master bedroom with full-height windows and warm cove lighting"
    },
    {
      image: `${BASE}assets/interior-kitchen.jpg`,
      title: "Modular Kitchen & Utility",
      category: "Show Residence",
      caption: "Sleek parallel/L-shaped granite counter with dedicated dry utility bay"
    },
    {
      image: `${BASE}assets/balcony-sunrise.jpg`,
      title: "Sunrise Sports Pitch View",
      category: "Views & Amenities",
      caption: "Unobstructed morning vistas over the football field and distant hills"
    },
    {
      image: `${BASE}assets/balcony-night.jpg`,
      title: "Evening City Panorama",
      category: "Views & Amenities",
      caption: "Private glass-railing balconies overlooking East Pune's evening lights"
    }
  ],

  videos: [
    {
      id: "walkthrough",
      label: "Township Walkthrough",
      src: `${BASE}assets/township-walkthrough.mp4`,
      poster: `${BASE}assets/hero-twilight.jpg`,
      title: "Explore the 140-Acre Masterpiece",
      desc: "Take a guided visual tour through Kumar MagnaCity's grand boulevards, architectural towers, 1 Lakh sq. ft. Grand Club, and thoughtfully planned 2 & 3 BHK living spaces."
    },
    {
      id: "film1",
      label: "Magnacity Lifestyle",
      src: `${BASE}assets/township-film-1.mp4`,
      poster: `${BASE}assets/balcony-sunrise.jpg`,
      title: "Life at the Eastern Growth Corridor",
      desc: "See how 1,500+ families are already experiencing integrated township living along Hadapsar Link Road with schools, greens, and sports facilities at their doorstep."
    },
    {
      id: "film2",
      label: "New Tower Preview",
      src: `${BASE}assets/township-film-2.mp4`,
      poster: `${BASE}assets/exterior-avenue.jpg`,
      title: "4 Homes Per Floor · Dual-Side Views",
      desc: "Preview the newest tower launch featuring only 4 residences per floor, 3 high-speed lifts, abundant daylight, and limited-period Magna Fest celebration rewards."
    }
  ],

  connectivity: {
    transit: [
      { name: "Proposed Metro Station (Hadapsar–Loni Kalbhor)", time: "7 mins" },
      { name: "Pune Inner Ring Road", time: "10 mins" },
      { name: "Upcoming Bullet Train Station (Hadapsar)", time: "20 mins" },
      { name: "Pune International Airport", time: "30 mins" },
      { name: "Proposed Purandar International Airport", time: "40–45 mins" }
    ],
    business: [
      { name: "Cybercity Magarpatta", time: "10–15 mins" },
      { name: "SP Infocity, Phursungi", time: "10 mins" },
      { name: "EON IT Park, Kharadi", time: "20 mins" },
      { name: "Proposed Purandar IT Hub", time: "30–35 mins" }
    ],
    healthcare: [
      { name: "Noble Hospital & Research Centre", time: "7 mins" },
      { name: "Vishwaraj Hospital", time: "12 mins" },
      { name: "Ruby Hall Clinic, Wanowrie", time: "20 mins" }
    ],
    education: [
      { name: "The Kalyani School", time: "5 mins" },
      { name: "MIT-ADT University", time: "10 mins" },
      { name: "JSPM Institute & Abhinav Public School", time: "8–12 mins" }
    ],
    leisure: [
      { name: "Amanora Mall & Seasons Mall", time: "12–15 mins" },
      { name: "93 Avenue & D-Mart", time: "10 mins" },
      { name: "Koregaon Park & Camp", time: "20–25 mins" }
    ]
  },

  faqs: [
    {
      q: "What configurations and sizes are available at Kumar MagnaCity?",
      a: "Kumar MagnaCity offers spacious 2 BHK apartments (~757 sq. ft. including 66.00 sq. m. carpet + 4.30 sq. m. balcony) starting at ₹65.99 Lacs* and 3 BHK apartments (1,053 sq. ft. carpet area including 93.50 sq. m. + 4.30 sq. m. balcony) starting at ₹95.99 Lacs* (+ taxes)."
    },
    {
      q: "What are the MahaRERA registration numbers for Kumar MagnaCity?",
      a: "The project phases and towers are registered with MahaRERA under PR1262022601769, P52100054476 (Tower A2), and P52100052096 (Tower A3). All registrations can be independently verified on maharera.maharashtra.gov.in."
    },
    {
      q: "What makes the new launch tower at Kumar MagnaCity special?",
      a: "The newly launched tower features low-density floor plates with just 4 homes per floor served by 3 lifts, offering lifetime open views on both sides, cross-ventilation, and direct vistas of the 1 Lakh sq. ft. Grand Club and central sports turf."
    },
    {
      q: "What is The Magna Fest offer?",
      a: "The Magna Fest is Kumar MagnaCity's limited-period homebuying celebration featuring special payment plans and booking rewards worth up to ₹10 Lakhs*—including scratch card discounts, Golden Hour benefits, and lucky draws. T&C Apply."
    },
    {
      q: "How can I schedule a site visit to view the ready show residence?",
      a: "Simply fill out the Schedule an Appointment form below with your preferred date, time slot, and configuration (2 BHK or 3 BHK). Our Relationship Manager will confirm your priority tour of the ready show flat."
    }
  ]
};
