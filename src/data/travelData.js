export const CATEGORIES = ['All', 'Mountains', 'Coastal', 'Cultural', 'Wildlife'];

export const DESTINATIONS = [
  {
    id: 'dolomites',
    title: 'Dolomites Alpine Traverse',
    country: 'Italy',
    category: 'Mountains',
    duration: '7 Days',
    price: 242000,
    rating: 4.9,
    reviews: 142,
    tag: 'Most Popular',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    description:
      'Wake up to jagged limestone peaks, stay in boutique rifugios, and hike crystal-clear alpine lakes across Northern Italy.',
    highlights: [
      'Private guided sunrise trek at Seceda Ridgeline',
      'Boutique mountain lodge stays with Ladin cuisine',
      'Scenic cable car ascent to Sass Pordoi',
      'Wine tasting in South Tyrol vineyards',
    ],
  },
  {
    id: 'amalfi',
    title: 'Amalfi & Capri Sail',
    country: 'Italy',
    category: 'Coastal',
    duration: '6 Days',
    price: 272000,
    rating: 4.9,
    reviews: 98,
    tag: 'Summer Escape',
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    description:
      'Charter a private wooden gozzo along pastel cliffside villages, hidden sea grottos, and terraced lemon groves.',
    highlights: [
      'Full-day private boat charter around Capri',
      'Cliffside cooking class in Ravello',
      'Sunset aperitivo overlooking Positano',
      '5-star coastal sanctuary accommodations',
    ],
  },
  {
    id: 'kyoto',
    title: 'Kyoto & Naoshima Art Trail',
    country: 'Japan',
    category: 'Cultural',
    duration: '9 Days',
    price: 348500,
    rating: 5.0,
    reviews: 215,
    tag: 'Editor’s Pick',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    description:
      'Experience centuries-old tea ceremonies, moss-covered Zen gardens, and contemporary island museums in the Seto Inland Sea.',
    highlights: [
      'Private after-hours temple meditation in Kyoto',
      'Traditional ryokan stay with kaiseki dinner',
      'Ferry crossing to Naoshima’s Benesse House',
      'Bullet train first-class rail pass included',
    ],
  },
  {
    id: 'serengeti',
    title: 'Serengeti & Ngorongoro Safari',
    country: 'Tanzania',
    category: 'Wildlife',
    duration: '8 Days',
    price: 459000,
    rating: 4.9,
    reviews: 84,
    tag: 'Bucket List',
    image:
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
    description:
      'Witness the Great Migration from luxury eco-tented camps under endless starlit savannas with expert conservation guides.',
    highlights: [
      'Dawn hot-air balloon flight over the Serengeti',
      'Private 4x4 game drives in Ngorongoro Crater',
      'Luxury canvas suite with plunge pool',
      'Community visit with Maasai elders',
    ],
  },
  {
    id: 'patagonia',
    title: 'Patagonia Granite & Glaciers',
    country: 'Chile',
    category: 'Mountains',
    duration: '10 Days',
    price: 395000,
    rating: 4.8,
    reviews: 76,
    tag: 'Expedition',
    image:
      'https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1200&q=80',
    description:
      'Trek through Torres del Paine’s iconic granite towers, turquoise glacial lakes, and windswept southern steppes.',
    highlights: [
      'Guided trek to Base Las Torres',
      'Kayaking beside Grey Glacier icebergs',
      'Eco-dome stay with panoramic mountain views',
      'Patagonian estancia horseback ride',
    ],
  },
  {
    id: 'marrakech',
    title: 'Marrakech & Atlas Kasbahs',
    country: 'Morocco',
    category: 'Cultural',
    duration: '6 Days',
    price: 203000,
    rating: 4.8,
    reviews: 129,
    tag: 'Hidden Gem',
    image:
      'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1200&q=80',
    description:
      'Wander spice-scented souks, sleep in restored architectural riads, and dine under lanterns in the Agafay Desert.',
    highlights: [
      'Private artisan & architecture walk in Marrakech',
      'Berber village lunch in the High Atlas Mountains',
      'Luxury desert camp with stargazing astronomer',
      'Traditional hammam & spa ritual',
    ],
  },
];

export const STATS = [
  { value: '120+', label: 'Curated Destinations' },
  { value: '4.9/5', label: 'Average Traveler Rating' },
  { value: '24/7', label: 'On-Trip Local Concierge' },
  { value: '100%', label: 'Carbon-Offset Journeys' },
];

export const PACKAGES = [
  {
    name: 'Essential Explorer',
    subtitle: 'For independent spirits who want seamless logistics.',
    price: '₹1,57,000',
    period: 'per person',
    featured: false,
    features: [
      'Handpicked 4-star boutique hotels',
      'Private airport & rail transfers',
      'Custom digital day-by-day itinerary',
      '24/7 WhatsApp concierge support',
    ],
  },
  {
    name: 'Signature Bespoke',
    subtitle: 'Our most loved balance of access, comfort, and local depth.',
    price: '₹2,89,000',
    period: 'per person',
    featured: true,
    features: [
      '5-star luxury lodges & heritage riads',
      'Private local guides & skip-the-line access',
      'Curated culinary & cultural experiences',
      'Dedicated trip designer + 24/7 concierge',
    ],
  },
  {
    name: 'Private Expedition',
    subtitle: 'Ultra-tailored journeys with private charters and villas.',
    price: '₹5,86,500',
    period: 'per person',
    featured: false,
    features: [
      'Exclusive private villas & tented camps',
      'Private boat, helicopter, or 4x4 charters',
      'Sommelier, photographer, or wellness host',
      'Full flexibility with on-demand changes',
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Elena Vance',
    location: 'San Francisco, USA',
    trip: 'Kyoto & Naoshima Art Trail',
    quote:
      'Every transition felt effortless. Having a private tea master and an after-hours temple visit made Japan feel deeply personal rather than rushed.',
  },
  {
    name: 'Marcus & Claire Sterling',
    location: 'London, UK',
    trip: 'Dolomites Alpine Traverse',
    quote:
      'Arvid found mountain lodges we never would have discovered on our own. Waking up above the clouds with fresh espresso was unforgettable.',
  },
  {
    name: 'Sora Takahashi',
    location: 'Tokyo, Japan',
    trip: 'Serengeti & Ngorongoro Safari',
    quote:
      'From the dawn balloon ride to our conservationist guide, every detail was thoughtful and respectful of the local ecosystem.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Your Vision',
    description:
      'Tell us your preferred pace, travel style, and dream regions in a quick 2-minute brief or discovery call.',
  },
  {
    step: '02',
    title: 'Co-Design Your Route',
    description:
      'Your regional specialist crafts a day-by-day draft with handpicked stays, private guides, and hidden dining spots.',
  },
  {
    step: '03',
    title: 'Seamless Logistics',
    description:
      'Once you approve, we handle every reservation, domestic flight, rail ticket, and private transfer in one place.',
  },
  {
    step: '04',
    title: '24/7 On-Trip Concierge',
    description:
      'Travel with a dedicated local WhatsApp concierge ready to adjust plans, book tables, or handle surprises in real time.',
  },
];

export const SEASONAL_PICKS = {
  Spring: {
    months: 'March – May',
    headline: 'Blossoms, mild trails & quiet coastal towns',
    picks: [
      {
        region: 'Kyoto & Seto Inland Sea, Japan',
        vibe: 'Cherry blossoms & island art museums',
        temp: '14°C – 21°C',
        image:
          'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=900&q=80',
        destinationId: 'kyoto',
      },
      {
        region: 'Marrakech & High Atlas, Morocco',
        vibe: 'Lush mountain valleys & desert nights',
        temp: '18°C – 26°C',
        image:
          'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=900&q=80',
        destinationId: 'marrakech',
      },
    ],
  },
  Summer: {
    months: 'June – August',
    headline: 'Alpine wildflower ridges & Mediterranean sails',
    picks: [
      {
        region: 'Dolomites, Northern Italy',
        vibe: 'High-altitude treks & sunlit rifugios',
        temp: '15°C – 23°C',
        image:
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
        destinationId: 'dolomites',
      },
      {
        region: 'Amalfi Coast & Capri, Italy',
        vibe: 'Private boat charters & cliffside sunsets',
        temp: '24°C – 30°C',
        image:
          'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80',
        destinationId: 'amalfi',
      },
    ],
  },
  Autumn: {
    months: 'September – November',
    headline: 'Golden larch forests & wildlife migrations',
    picks: [
      {
        region: 'Serengeti & Ngorongoro, Tanzania',
        vibe: 'Dry-season game drives & clear night skies',
        temp: '20°C – 28°C',
        image:
          'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=900&q=80',
        destinationId: 'serengeti',
      },
      {
        region: 'Kyoto, Japan',
        vibe: 'Crimson maple foliage & temple gardens',
        temp: '13°C – 20°C',
        image:
          'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=900&q=80',
        destinationId: 'kyoto',
      },
    ],
  },
  Winter: {
    months: 'December – February',
    headline: 'Southern hemisphere peaks & warm desert escapes',
    picks: [
      {
        region: 'Torres del Paine, Patagonia',
        vibe: 'Long austral summer days & glacier hikes',
        temp: '10°C – 18°C',
        image:
          'https://images.unsplash.com/photo-1531761535209-180857e963b9?auto=format&fit=crop&w=900&q=80',
        destinationId: 'patagonia',
      },
      {
        region: 'Agafay & Marrakech, Morocco',
        vibe: 'Crisp sunny medina mornings & cozy riads',
        temp: '14°C – 21°C',
        image:
          'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=80',
        destinationId: 'marrakech',
      },
    ],
  },
};

export const FAQS = [
  {
    question: 'Are international flights included in the listed prices?',
    answer:
      'Listed prices cover boutique accommodations, domestic transfers, guided experiences, and 24/7 concierge support. We can also book your international flights at published fares or coordinate around your frequent-flyer miles.',
  },
  {
    question: 'How far in advance should I book a custom journey?',
    answer:
      'For peak seasons like cherry blossom spring in Japan or summer in the Dolomites, we recommend 4–6 months ahead. However, our regional teams regularly craft incredible last-minute escapes within 3–4 weeks.',
  },
  {
    question: 'Can every itinerary be customized for solo travelers or families?',
    answer:
      'Yes. Every Arvid trip is private and built from scratch. Whether you want kid-friendly pacing, accessible lodges, or a solo photography focus, we tailor every stop.',
  },
  {
    question: 'What is your cancellation and rescheduling policy?',
    answer:
      'You can reschedule dates up to 45 days before departure with zero Arvid planning fees. Full refundable-tier options are also available during trip design.',
  },
];
