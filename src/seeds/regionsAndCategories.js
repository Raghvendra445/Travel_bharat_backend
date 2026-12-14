import crypto from 'crypto';

// Snap to Wikimedia Commons' official allowed thumbnail step sizes to avoid HTTP 400 errors
const normalizeWmWidth = (width = 960) => {
  if (width <= 500) return 500;
  if (width <= 960) return 960;
  return 1280;
};

// Deterministic optimized Wikimedia Commons CDN URL (official step widths, zero 302 redirects)
export const wm = (filename, width = 960) => {
  const normalized = filename.replace(/ /g, '_');
  const hash = crypto.createHash('md5').update(normalized).digest('hex');
  const enc = encodeURIComponent(normalized);
  const stepWidth = normalizeWmWidth(width);
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${hash[0]}/${hash.slice(0, 2)}/${enc}/${stepWidth}px-${enc}`;
};

export const REGIONS_DATA = [
  {
    name: 'North India',
    slug: 'north-india',
    code: 'North',
    description:
      'Spanning the snow-clad Himalayas, trans-Himalayan Ladakh, fertile Indo-Gangetic plains, and imperial capitals from Delhi to Agra and Varanasi.',
    heroImage: {
      url: wm('Dal_Lake_Hazratbal_Srinagar.jpg', 900),
      alt: 'Dal Lake and Himalayan mountains in Srinagar, North India',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 1,
  },
  {
    name: 'South India',
    slug: 'south-india',
    code: 'South',
    description:
      'Encompassing the Western and Eastern Ghats, palm-fringed Kerala backwaters, Dravidian temple towns, Deccan heritage, and emerald island archipelagos.',
    heroImage: {
      url: wm('Munnar_Overview.jpg', 900),
      alt: 'Misty tea hills of Munnar in the Western Ghats, South India',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 2,
  },
  {
    name: 'East India',
    slug: 'east-india',
    code: 'East',
    description:
      'Home to Kalinga temple architecture in Odisha, sacred Buddhist heritage in Bihar, Darjeeling tea hills, Sundarbans mangroves, and Chota Nagpur waterfalls.',
    heroImage: {
      url: wm('Konarka_Temple.jpg', 900),
      alt: 'Konark Sun Temple stone architecture in Odisha, East India',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 3,
  },
  {
    name: 'West India',
    slug: 'west-india',
    code: 'West',
    description:
      'Defined by Rajput hilltop forts, the Thar Desert, white salt marshes of Kutch, Ajanta rock-cut caves, Arabian Sea beaches, and vibrant coastal heritage.',
    heroImage: {
      url: wm('Mehrangarh_Fort.jpg', 900),
      alt: 'Mehrangarh Fort overlooking Jodhpur in Rajasthan, West India',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 4,
  },
  {
    name: 'Central India',
    slug: 'central-india',
    code: 'Central',
    description:
      'India’s geographic heartland featuring medieval Bundela and Malwa palaces, UNESCO temple complexes at Khajuraho, cascading waterfalls, and dense deciduous forests.',
    heroImage: {
      url: wm('Jahangir_Mahal,_Orchha,_Madhya_Pradesh,_India.jpg', 900),
      alt: 'Jahangir Mahal in Orchha, Central India',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 5,
  },
  {
    name: 'Northeast India',
    slug: 'northeast-india',
    code: 'Northeast',
    description:
      'The Eight Sisters of the eastern Himalayas and Brahmaputra valley — celebrated for living root bridges, plunge waterfalls, river islands, and rich indigenous cultures.',
    heroImage: {
      url: wm('NohKaLikai_Falls_V2_Wiki.jpg', 900),
      alt: 'Nohkalikai Falls in Meghalaya, Northeast India',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 6,
  },
];

export const CATEGORIES_DATA = [
  {
    name: 'Heritage & Historical Places',
    slug: 'heritage-historical',
    shortLabel: 'Heritage',
    description:
      'UNESCO World Heritage monuments, hilltop citadels, rock-cut caves, Harappan archaeological cities, and royal palaces.',
    icon: 'landmark',
    image: {
      url: wm('Taj_Mahal,_Agra,_India_edit3.jpg', 900),
      alt: 'Taj Mahal in Agra, Uttar Pradesh',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 1,
  },
  {
    name: 'Nature & Landscapes',
    slug: 'nature-landscapes',
    shortLabel: 'Nature',
    description:
      'Alpine valleys, white salt deserts, coastal backwaters, mangrove deltas, and dramatic geological formations.',
    icon: 'feather',
    image: {
      url: wm('Rann_of_Kutch_-_White_Desert.jpg', 900),
      alt: 'White salt desert of the Great Rann of Kutch, Gujarat',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 2,
  },
  {
    name: 'Religious & Spiritual Places',
    slug: 'religious-spiritual',
    shortLabel: 'Spiritual',
    description:
      'Ancient temples, sacred river ghats, Buddhist monasteries, gurdwaras, churches, and centuries-old pilgrimage centers.',
    icon: 'sun',
    image: {
      url: wm('The_Golden_Temple_of_Amrithsar_7.jpg', 900),
      alt: 'Harmandir Sahib (Golden Temple) in Amritsar, Punjab',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 3,
  },
  {
    name: 'Adventure & Activities',
    slug: 'adventure-activities',
    shortLabel: 'Adventure',
    description:
      'High-altitude Himalayan treks, river valleys, highland passes, and eco-trails across mountain ecosystems.',
    icon: 'compass',
    image: {
      url: wm('Chopta,_starting_point_for_treks_to_Tungnath_and_Chandrashila.jpg', 900),
      alt: 'Chopta meadows and trail to Tungnath in Uttarakhand',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 4,
  },
  {
    name: 'Beaches & Coastal Destinations',
    slug: 'beaches-coastal',
    shortLabel: 'Beaches',
    description:
      'Coral islands, crescent-shaped coastal coves, historic maritime forts, and tranquil Arabian Sea and Bay of Bengal shores.',
    icon: 'umbrella',
    image: {
      url: wm('Radhanagar_Beach,_Havelock_Island,_Andaman,_India.jpg', 900),
      alt: 'Radhanagar Beach on Swaraj Dweep, Andaman and Nicobar Islands',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 5,
  },
  {
    name: 'Hill Stations',
    slug: 'hill-stations',
    shortLabel: 'Hill Stations',
    description:
      'Mist-covered tea plantations, pine-rimmed valleys, and cool mountain retreats across the Himalayas and Western Ghats.',
    icon: 'sunrise',
    image: {
      url: wm('Munnar_tea_gardens.jpg', 900),
      alt: 'Rolling tea gardens of Munnar, Kerala',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 6,
  },
  {
    name: 'Wildlife & National Parks',
    slug: 'wildlife-national-parks',
    shortLabel: 'Wildlife',
    description:
      'Protected biosphere reserves, wetlands, tiger habitats, and Himalayan conservation landscapes.',
    icon: 'shield',
    image: {
      url: wm('Beauty_of_Kaziranga_National_Park.jpg', 900),
      alt: 'Kaziranga National Park wetlands in Assam',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 7,
  },
  {
    name: 'Cultural & Traditional Experiences',
    slug: 'cultural-traditional',
    shortLabel: 'Culture',
    description:
      'Living indigenous landscapes, Vaishnavite river islands, classical arts, handloom traditions, and regional crafts.',
    icon: 'award',
    image: {
      url: wm('Ziro_Valley_View.jpg', 900),
      alt: 'Apatani cultural landscape of Ziro Valley, Arunachal Pradesh',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 8,
  },
  {
    name: 'Lakes & Waterfalls',
    slug: 'lakes-waterfalls',
    shortLabel: 'Lakes & Falls',
    description:
      'Plunge waterfalls, glacial high-altitude lakes, floating phumdi wetlands, and horseshoe cataracts.',
    icon: 'droplet',
    image: {
      url: wm('Nohkalikai_Falls_in_Meghalaya,_India.jpg', 900),
      alt: 'Nohkalikai Falls in Meghalaya',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 9,
  },
  {
    name: 'Museums & Art Galleries',
    slug: 'museums-art-galleries',
    shortLabel: 'Museums',
    description:
      'Memorial museums, palace archives, archaeological galleries, and living open-air sculpture parks.',
    icon: 'book',
    image: {
      url: wm('Victoria_Memorial_situated_in_Kolkata.jpg', 900),
      alt: 'Victoria Memorial Hall and Museum in Kolkata, West Bengal',
      credit: 'Wikimedia Commons',
    },
    displayOrder: 10,
  },
];
