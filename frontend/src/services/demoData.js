// Curated architectural imagery and fallback mock data for PrimeHaven
// Used for high-fidelity offline preview and smooth user experience when backend services are offline

export const DEMO_PROPERTIES = [
  {
    id: 1,
    title: 'The Glass Pavilion & Botanical Estate',
    description: 'An architectural tour-de-force featuring floor-to-ceiling ultra-clear low-iron glass walls, integrated basalt stone terraces, heated infinity pool with canyon panorama, and bespoke Boffi kitchen with Gaggenau appliances. Smart-home automation controls climate, acoustic zoning, and automated privacy louvers.',
    address: '1042 Ocean Crest Blvd',
    city: 'Beverly Hills',
    price: 4850000.00,
    propertyType: 'VILLA',
    status: 'AVAILABLE',
    bedrooms: 5,
    bathrooms: 6,
    agentUsername: 'sarah_agent',
    createdAt: '2026-09-20T10:00:00',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80',
    ],
    sqft: 6850,
    amenities: ['Infinity Pool', 'Canyon Views', 'Wine Cellar', 'Smart Automation', 'Private Spa', 'Gaggenau Kitchen', 'Triple Garage']
  },
  {
    id: 2,
    title: 'Highland Penthouse & Sky Terrace',
    description: 'Crown-level penthouse with private key-lock elevator access, dual-sided cantilevered wrap-around balcony, 12-foot exposed architectural concrete ceilings, Calacatta marble island, and sweeping 270-degree horizon views of the city skyline and harbor lights.',
    address: '740 Park Avenue South, Penthouse A',
    city: 'Manhattan',
    price: 3600000.00,
    propertyType: 'PENTHOUSE',
    status: 'AVAILABLE',
    bedrooms: 3,
    bathrooms: 4,
    agentUsername: 'marcus_realtor',
    createdAt: '2026-09-22T14:30:00',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
    ],
    sqft: 4200,
    amenities: ['Private Elevator', '270° Skyline View', 'Concierge Service', 'Calacatta Marble', 'Rooftop Terrace', 'EV Charging']
  },
  {
    id: 3,
    title: 'The Oakwood Modern Residence',
    description: 'Sculptural two-story residence designed by renowned modernists. Crafted with charred Shou Sugi Ban cedar siding, honed limestone flooring, acoustic timber ceilings, a central tranquil Japanese reflection courtyard, and expansive guest wing.',
    address: '884 Meadow Wood Lane',
    city: 'Aspen',
    price: 2950000.00,
    propertyType: 'VILLA',
    status: 'AVAILABLE',
    bedrooms: 4,
    bathrooms: 4,
    agentUsername: 'sarah_agent',
    createdAt: '2026-09-25T11:15:00',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=80',
    ],
    sqft: 5100,
    amenities: ['Japanese Courtyard', 'Shou Sugi Ban Cedar', 'Ski-in / Ski-out Access', 'Heated Driveway', 'Fire Pit Lounge', 'Sauna']
  },
  {
    id: 4,
    title: 'Lakeside Minimalist Sanctuary',
    description: 'A serene waterfront estate with seamless organic indoor-outdoor transition, cantilevered zinc deck over the private dock, floor-to-ceiling acoustically insulated triple-pane glazing, and solar geothermal radiant heating throughout.',
    address: '15 Shoreline Point Way',
    city: 'Lake Tahoe',
    price: 3450000.00,
    propertyType: 'VILLA',
    status: 'PENDING',
    bedrooms: 4,
    bathrooms: 5,
    agentUsername: 'elena_prime',
    createdAt: '2026-09-28T09:00:00',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1600&q=80',
    ],
    sqft: 4800,
    amenities: ['Private Deep-Water Dock', 'Geothermal Heating', 'Zinc Cantilever Deck', 'Acoustic Glazing', 'Boat Slip', 'Fireplace']
  },
  {
    id: 5,
    title: 'The Metropolitan Loft Residence',
    description: 'Historic cast-iron loft thoughtfully modernized with museum-grade lighting, restored original pine beams, terrazzo primary bath with soaking tub, custom steel-framed glass partitions, and private underground tandem parking.',
    address: '182 Mercer Street, Suite 4',
    city: 'Manhattan',
    price: 1850000.00,
    propertyType: 'APARTMENT',
    status: 'AVAILABLE',
    bedrooms: 2,
    bathrooms: 2,
    agentUsername: 'marcus_realtor',
    createdAt: '2026-10-01T15:20:00',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80',
    ],
    sqft: 2400,
    amenities: ['Cast-Iron Architecture', 'Historic Timber Beams', 'Museum Lighting', 'Tandem Parking', 'Private Storage', 'Wine Cooler']
  },
  {
    id: 6,
    title: 'The Apex Corporate Innovation Hub',
    description: 'Premier modern commercial architectural compound designed for multi-disciplinary enterprise headquarters or luxury creative studios. Equipped with LEED Platinum efficiency, double-height atrium, rooftop terrace, and high-speed fiber backbone.',
    address: '500 Tech Innovation Plaza',
    city: 'Austin',
    price: 6500000.00,
    propertyType: 'COMMERCIAL',
    status: 'AVAILABLE',
    bedrooms: 0,
    bathrooms: 8,
    agentUsername: 'elena_prime',
    createdAt: '2026-10-05T08:45:00',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80',
    ],
    sqft: 14500,
    amenities: ['LEED Platinum', 'Double-Height Atrium', 'Fiber-Optic Backbone', 'Secure Server Vault', 'Executive Boardrooms', '40 Reserved Parking Bays']
  }
];

export const PROPERTY_IMAGES_POOL = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80'
];

export const getPropertyImage = (id) => {
  if (!id) return PROPERTY_IMAGES_POOL[0];
  const index = Math.abs(Number(id) - 1) % PROPERTY_IMAGES_POOL.length;
  return PROPERTY_IMAGES_POOL[index];
};

export const DEMO_VISITS = [
  {
    id: 101,
    propertyId: 1,
    propertyTitle: 'The Glass Pavilion & Botanical Estate',
    buyerUsername: 'john_doe',
    visitDate: '2026-11-26',
    timeSlot: '10:00 AM - 11:00 AM',
    status: 'CONFIRMED',
    notes: 'Interested in property inspection and mechanical equipment audit.',
    createdAt: '2026-11-18T10:15:00'
  },
  {
    id: 102,
    propertyId: 2,
    propertyTitle: 'Highland Penthouse & Sky Terrace',
    buyerUsername: 'john_doe',
    visitDate: '2026-11-28',
    timeSlot: '02:00 PM - 03:00 PM',
    status: 'SCHEDULED',
    notes: 'Architectural evaluation with structural advisor.',
    createdAt: '2026-11-19T14:40:00'
  }
];

export const DEMO_INQUIRIES = [
  {
    id: 201,
    propertyId: 1,
    propertyTitle: 'The Glass Pavilion & Botanical Estate',
    buyerUsername: 'john_doe',
    inquiryType: 'PRICE_INQUIRY',
    message: 'Could you provide the official appraisal documents and property tax assessment for the current fiscal year?',
    status: 'REVIEWED',
    visitId: 101,
    visitDetails: null,
    createdAt: '2026-11-17T09:30:00'
  },
  {
    id: 202,
    propertyId: 3,
    propertyTitle: 'The Oakwood Modern Residence',
    buyerUsername: 'john_doe',
    inquiryType: 'GENERAL',
    message: 'What is the zoning status regarding adjacent parcel development and private gate permissions?',
    status: 'NEW',
    visitId: null,
    visitDetails: null,
    createdAt: '2026-11-19T16:20:00'
  }
];
