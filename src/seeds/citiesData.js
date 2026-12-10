import { wm } from './regionsAndCategories.js';

export const CITIES_DATA = [
  {
    name: 'Jaipur',
    slug: 'jaipur',
    stateSlug: 'rajasthan',
    tagline: 'The Pink City — UNESCO World Heritage Walled Capital',
    introduction:
      'Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur is India’s first planned grid city, celebrated for terracotta-pink bazaars, hilltop forts, and astronomical heritage.',
    historicalSignificance:
      'Designed by architect Vidyadhar Bhattacharya according to Shilpa Shastra principles, Jaipur’s walled city was inscribed as a UNESCO World Heritage Site in 2019.',
    localCulture:
      'Renowned for Kundan Meenakari jewelry, Jaipur Blue Pottery, Sanganeri and Bagru hand-block printing, Kathak dance, and vibrant seasonal fairs.',
    famousFood: ['Dal Baati Churma', 'Pyaz Kachori', 'Ghewar', 'Laal Maas'],
    famousAttractionsSummary: ['Hawa Mahal', 'Amber Fort', 'Jantar Mantar', 'City Palace'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg', 900), alt: 'Hawa Mahal east facade in Jaipur', credit: 'Wikimedia Commons' },
    coordinates: { lat: 26.9124, lng: 75.7873 },
  },
  {
    name: 'Jodhpur',
    slug: 'jodhpur',
    stateSlug: 'rajasthan',
    tagline: 'The Blue City & Sun City on the Edge of the Thar Desert',
    introduction:
      'Dominated by the dramatic sandstone ramparts of Mehrangarh Fort, Jodhpur is famous for its indigo-painted old town lanes, carved stepwells, and Marwar royal heritage.',
    historicalSignificance:
      'Founded in 1459 by Rao Jodha of the Rathore clan as the capital of Marwar, positioned along historic caravan trade routes across western Rajasthan.',
    localCulture:
      'Home to Manganiyar folk music, Bandhej tie-dye fabrics, embroidered mojari footwear, and bustling markets around the Ghanta Ghar clock tower.',
    famousFood: ['Mirchi Vada', 'Mawa Kachori', 'Makhaniya Lassi', 'Ker Sangri'],
    famousAttractionsSummary: ['Mehrangarh Fort', 'Jaswant Thada', 'Toorji Ka Jhalra', 'Umaid Bhawan Palace'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('Mehrangarh_Fort_sanhita.jpg', 900), alt: 'Mehrangarh Fort rising above Jodhpur', credit: 'Wikimedia Commons' },
    coordinates: { lat: 26.2389, lng: 73.0243 },
  },
  {
    name: 'Udaipur',
    slug: 'udaipur',
    stateSlug: 'rajasthan',
    tagline: 'The City of Lakes in the Aravalli Hills',
    introduction:
      'Set around interconnected artificial lakes framed by the Aravalli range, Udaipur showcases Mewar marble palaces, ghats, and miniature painting traditions.',
    historicalSignificance:
      'Established in 1559 by Maharana Udai Singh II as the capital of the historic Kingdom of Mewar.',
    localCulture:
      'Celebrated for Mewar miniature paintings, puppets, folk performances at Bagore Ki Haveli, and silver craftsmanship.',
    famousFood: ['Dal Baati', 'Gatte Ki Sabzi', 'Kachori', 'Malpua'],
    famousAttractionsSummary: ['City Palace Udaipur', 'Lake Pichola', 'Jagdish Temple', 'Saheliyon-ki-Bari'],
    bestTimeToVisit: 'September to March',
    heroImage: { url: wm('Udaipur_City_Palace.jpg', 900), alt: 'City Palace overlooking Lake Pichola in Udaipur', credit: 'Wikimedia Commons' },
    coordinates: { lat: 24.5854, lng: 73.7125 },
  },
  {
    name: 'Jaisalmer',
    slug: 'jaisalmer',
    stateSlug: 'rajasthan',
    tagline: 'The Golden City of the Thar Desert',
    introduction:
      'Built from honey-colored yellow sandstone rising from the Thar Desert, Jaisalmer features one of the world’s few living fortified citadels and ornate merchant havelis.',
    historicalSignificance:
      'Founded in 1156 CE by Rawal Jaisal on a vital medieval Silk Road caravan artery.',
    localCulture:
      'Desert Manganiyar folk ballads, stone jali craftsmanship, mirror-work textiles, and annual desert heritage gatherings.',
    famousFood: ['Ker Sangri', 'Ghotua Laddoo', 'Bhang Lassi (traditional sweet lassi)', 'Bajra Roti'],
    famousAttractionsSummary: ['Jaisalmer Fort (Sonar Quila)', 'Patwon Ki Haveli', 'Gadisar Lake', 'Sam Sand Dunes'],
    bestTimeToVisit: 'November to February',
    heroImage: { url: wm('Jaisalmer_forteresse.jpg', 900), alt: 'Sandstone bastions of Jaisalmer Fort', credit: 'Wikimedia Commons' },
    coordinates: { lat: 26.9157, lng: 70.9083 },
  },
  {
    name: 'Agra',
    slug: 'agra',
    stateSlug: 'uttar-pradesh',
    tagline: 'Imperial Mughal Capital on the Yamuna',
    introduction:
      'Home to three UNESCO World Heritage Sites — the Taj Mahal, Agra Fort, and nearby Fatehpur Sikri — Agra represents the pinnacle of Indo-Islamic architecture.',
    historicalSignificance:
      'Served as the imperial capital of the Mughal Empire during the 16th and 17th centuries under Akbar, Jahangir, and Shah Jahan.',
    localCulture:
      'Famed for Parchin Kari (pietra dura marble inlay), Zardozi embroidery, leather crafts, and historic bazaars around Kinari Bazaar.',
    famousFood: ['Agra Petha', 'Bedai & Jalebi', 'Dalmoth', 'Mughlai Mughalsarai dishes'],
    famousAttractionsSummary: ['Taj Mahal', 'Agra Fort', 'Itimad-ud-Daulah Tomb', 'Mehtab Bagh'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('Taj_Mahal,_Agra,_India_edit3.jpg', 900), alt: 'Taj Mahal in Agra, Uttar Pradesh', credit: 'Wikimedia Commons' },
    coordinates: { lat: 27.1767, lng: 78.0081 },
  },
  {
    name: 'Varanasi',
    slug: 'varanasi',
    stateSlug: 'uttar-pradesh',
    tagline: 'Kashi — One of the World’s Oldest Continuously Inhabited Cities',
    introduction:
      'Stretching along the crescent western bank of the Ganges, Varanasi is a timeless center of spirituality, Sanskrit scholarship, classical music, and silk weaving.',
    historicalSignificance:
      'Revered for over three millennia as Kashi; nearby Sarnath is where Gautama Buddha delivered his first sermon.',
    localCulture:
      'Renowned for the Banaras Gharana of Hindustani music, handwoven Banarasi silk brocade, evening Ganga Aarti, and riverside akharas.',
    famousFood: ['Banarasi Paan', 'Kachori Sabzi', 'Malaiyyo (winter)', 'Tamatar Chaat'],
    famousAttractionsSummary: ['Varanasi Ghats', 'Kashi Vishwanath Corridor', 'Sarnath Archaeological Site', 'Ramnagar Fort'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('Ghats_of_Ganga,_Varanasi,_Banaras.jpg', 900), alt: 'Riverfront ghats along the Ganges in Varanasi', credit: 'Wikimedia Commons' },
    coordinates: { lat: 25.3176, lng: 82.9739 },
  },
  {
    name: 'Alappuzha',
    slug: 'alappuzha',
    stateSlug: 'kerala',
    tagline: 'Backwater Gateway of Kuttanad',
    introduction:
      'Interlaced with tranquil canals, Vembanad Lake, and below-sea-level paddy fields, Alappuzha (Alleppey) is the centerpiece of Kerala’s backwater ecosystem.',
    historicalSignificance:
      'Planned in the 18th century by Raja Kesavadas as a premier maritime coir and spice trading port of Travancore.',
    localCulture:
      'Famous for Nehru Trophy Vallam Kali (snake boat races), traditional coir weaving, and Kettuvallam wooden rice-barge craftsmanship.',
    famousFood: ['Karimeen Pollichathu', 'Appam & Coconut Stew', 'Duck Roast', 'Banana Chips'],
    famousAttractionsSummary: ['Alleppey Backwaters', 'Vembanad Lake', 'Alappuzha Lighthouse', 'Marari Beach'],
    bestTimeToVisit: 'September to March',
    heroImage: { url: wm('Alappuzha_Boat_Beauty_W.jpg', 900), alt: 'Traditional Kettuvallam boat on Alappuzha backwaters', credit: 'Wikimedia Commons' },
    coordinates: { lat: 9.4981, lng: 76.3388 },
  },
  {
    name: 'Munnar',
    slug: 'munnar',
    stateSlug: 'kerala',
    tagline: 'High-Altitude Tea Highlands of the Western Ghats',
    introduction:
      'Nestled around 1,600 meters at the confluence of three mountain streams, Munnar blankets rolling hills in emerald tea gardens and endangered shola forests.',
    historicalSignificance:
      'Developed in the late 19th century as a high-range tea plantation center and summer retreat in the Kannan Devan Hills.',
    localCulture:
      'Blend of Kerala and Tamil plantation communities, tea museum heritage, and rare Neelakurinji blooms every 12 years.',
    famousFood: ['Kerala Parotta & Curry', 'High-range orthodox tea', 'Cardamom-spiced sweets'],
    famousAttractionsSummary: ['Munnar Tea Gardens', 'Eravikulam National Park', 'Mattupetty Dam', 'Top Station'],
    bestTimeToVisit: 'September to May',
    heroImage: { url: wm('Munnar_tea_gardens.jpg', 900), alt: 'Tea gardens across Munnar slopes in Kerala', credit: 'Wikimedia Commons' },
    coordinates: { lat: 10.0889, lng: 77.0595 },
  },
  {
    name: 'Hampi',
    slug: 'hampi',
    stateSlug: 'karnataka',
    tagline: 'Open-Air Granite Capital of the Vijayanagara Empire',
    introduction:
      'Set beside the Tungabhadra River amidst surreal granite boulders, Hampi preserves over 1,600 monumental temples, royal enclosures, and stone aqueducts.',
    historicalSignificance:
      'Capital of the Vijayanagara Empire (14th–16th century CE), recognized as a UNESCO World Heritage Site in 1986.',
    localCulture:
      'Annual Hampi Utsav celebrating Kannada classical music and dance, coracle river crossings, and living temple traditions at Virupaksha.',
    famousFood: ['Jolada Rotti', 'Bisi Bele Bath', 'Ragi Mudde', 'South Indian Thali'],
    famousAttractionsSummary: ['Vittala Temple & Stone Chariot', 'Virupaksha Temple', 'Lotus Mahal', 'Matanga Hill'],
    bestTimeToVisit: 'October to February',
    heroImage: { url: wm('Wide_angle_of_Galigopuram_of_Virupaksha_Temple,_Hampi_(04)_(cropped).jpg', 900), alt: 'Virupaksha Temple tower in Hampi, Karnataka', credit: 'Wikimedia Commons' },
    coordinates: { lat: 15.335, lng: 76.46 },
  },
  {
    name: 'Gokarna',
    slug: 'gokarna',
    stateSlug: 'karnataka',
    tagline: 'Sacred Coastal Temple Town & Unspoiled Coves',
    introduction:
      'Combining an ancient Shaivite pilgrimage town with dramatic cliff-backed beaches along the Konkan-Karavali coast, Gokarna offers quiet coastal discovery.',
    historicalSignificance:
      'Revered in classical texts as a major pilgrimage center housing the Mahabaleshwar Temple with its sacred Atmalinga.',
    localCulture:
      'Traditional coastal Brahmin and fisherfolk heritage, Sanskrit chants in Car Street, and serene headland walking trails.',
    famousFood: ['Coastal Karavali fish curry', 'Neer Dosa', 'Kokum Sharbat', 'Rava Idli'],
    famousAttractionsSummary: ['Om Beach', 'Kudle Beach', 'Mahabaleshwar Temple', 'Mirjan Fort'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('Delight_india.jpg', 900), alt: 'Rocky coastline and beaches of Gokarna, Karnataka', credit: 'Wikimedia Commons' },
    coordinates: { lat: 14.5479, lng: 74.3188 },
  },
  {
    name: 'Mysuru',
    slug: 'mysuru',
    stateSlug: 'karnataka',
    tagline: 'Cultural & Palace Capital of Karnataka',
    introduction:
      'Celebrated for royal Indo-Saracenic palaces, wide tree-lined avenues, classical Ashtanga yoga heritage, and silk weaving.',
    historicalSignificance:
      'Historic seat of the Kingdom of Mysore under the Wadiyar Dynasty.',
    localCulture:
      'Grand ten-day Mysuru Dasara procession, sandalwood carving, Carnatic music, and traditional Mysore inlay craft.',
    famousFood: ['Mysore Pak', 'Mysore Masala Dosa', 'Chiroti', 'Filter Coffee'],
    famousAttractionsSummary: ['Mysore Palace', 'Chamundi Hill', 'Devaraja Market', 'Brindavan Gardens'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('Mysore_Palace_Morning.jpg', 900), alt: 'Mysore Palace illuminated in morning light', credit: 'Wikimedia Commons' },
    coordinates: { lat: 12.2958, lng: 76.6394 },
  },
  {
    name: 'Srinagar',
    slug: 'srinagar',
    stateSlug: 'jammu-and-kashmir',
    tagline: 'Lakes, Houseboats & Mughal Gardens of Kashmir',
    introduction:
      'Bisected by the Jhelum River and famed for Dal and Nigeen Lakes, Srinagar blends timber Kashmiri heritage mosques, terraced Mughal gardens, and craft workshops.',
    historicalSignificance:
      'Dates back over two millennia, enriched by Sultan Zain-ul-Abidin and Mughal emperors Jahangir and Shah Jahan.',
    localCulture:
      'Hand-knotted silk carpets, Pashmina weaving, copperware (Kandkari), and Shikara floating vegetable markets.',
    famousFood: ['Kashmiri Kahwa', 'Rogan Josh', 'Nadru Yakhni', 'Sheermal'],
    famousAttractionsSummary: ['Dal Lake', 'Shalimar Bagh & Nishat Bagh', 'Shankaracharya Temple', 'Hazratbal Shrine'],
    bestTimeToVisit: 'April to October',
    heroImage: { url: wm('Dal_Lake_Hazratbal_Srinagar.jpg', 900), alt: 'Dal Lake and Hazratbal vista in Srinagar', credit: 'Wikimedia Commons' },
    coordinates: { lat: 34.0837, lng: 74.7973 },
  },
  {
    name: 'Leh',
    slug: 'leh',
    stateSlug: 'ladakh',
    tagline: 'High-Altitude Himalayan Crossroads',
    introduction:
      'Perched at ~3,500 meters in the upper Indus Valley, Leh serves as the cultural and historical hub of Ladakh, crowned by the 17th-century Leh Palace.',
    historicalSignificance:
      'Former capital of the Himalayan Kingdom of Ladakh and vital entrepot between Tibet, Kashmir, and Central Asia.',
    localCulture:
      'Tibetan-Buddhist monasteries, prayer wheels, eco-conscious cafes, and traditional Ladakhi mud-brick homes.',
    famousFood: ['Thukpa', 'Skyu', 'Butter Tea', 'Apricot Jam'],
    famousAttractionsSummary: ['Leh Palace', 'Shanti Stupa', 'Pangong Tso (excursion)', 'Thiksey Monastery'],
    bestTimeToVisit: 'May to September',
    heroImage: { url: wm('Leh_Palace_2011.jpg', 900), alt: 'Leh Palace overlooking Leh town in Ladakh', credit: 'Wikimedia Commons' },
    coordinates: { lat: 34.1526, lng: 77.5771 },
  },
  {
    name: 'Bhuj',
    slug: 'bhuj',
    stateSlug: 'gujarat',
    tagline: 'Walled Cultural Gateway to the Rann of Kutch',
    introduction:
      'Historic capital of Kutch surrounded by craft villages specializing in Ajrakh block printing, Rogan painting, and embroidery, leading to the Great Rann salt flats.',
    historicalSignificance:
      'Founded in 1510 by Rao Hamirji; preserved royal palaces (Aina Mahal, Prag Mahal) and proximity to Harappan Dholavira.',
    localCulture:
      'Extraordinary artisan clusters in Bhujodi, Ajrakhpur, and Nirona.',
    famousFood: ['Kutchi Dabeli', 'Bajra Rotlo & Ringan No Olo', 'Gulab Pak'],
    famousAttractionsSummary: ['Great Rann of Kutch', 'Dholavira (Khadir Bet)', 'Aina Mahal & Prag Mahal', 'Smritivan Museum'],
    bestTimeToVisit: 'November to February',
    heroImage: { url: wm('The_rann_of_kutch.jpg', 900), alt: 'White Rann of Kutch accessible from Bhuj, Gujarat', credit: 'Wikimedia Commons' },
    coordinates: { lat: 23.242, lng: 69.6669 },
  },
  {
    name: 'Sohra (Cherrapunji)',
    slug: 'sohra-cherrapunji',
    stateSlug: 'meghalaya',
    tagline: 'Cloud-Kissed Plateau of Waterfalls & Living Root Bridges',
    introduction:
      'Positioned on the southern edge of the Khasi Hills overlooking the plains of Bangladesh, Sohra is celebrated for towering waterfalls, limestone caves, and living root bridges.',
    historicalSignificance:
      'Historically among the rainiest settlements on Earth and a center of Khasi literary and ecological stewardship.',
    localCulture:
      'Khasi matrilineal villages, bio-engineered Ficus elastica root bridges, and community forest groves.',
    famousFood: ['Jadoh', 'Dohneiiong', 'Tungrymbai', 'Khasi Red Tea'],
    famousAttractionsSummary: ['Nohkalikai Falls', 'Double-Decker Living Root Bridge (Nongriat)', 'Mawsmai Cave', 'Wei Sawdong'],
    bestTimeToVisit: 'October to May (June–September for peak waterfall flow)',
    heroImage: { url: wm('NohKaLikai_Falls_V2_Wiki.jpg', 900), alt: 'Nohkalikai Falls near Sohra, Meghalaya', credit: 'Wikimedia Commons' },
    coordinates: { lat: 25.2702, lng: 91.7323 },
  },
  {
    name: 'Ziro',
    slug: 'ziro',
    stateSlug: 'arunachal-pradesh',
    tagline: 'Apatani Cultural Valley of Pine Hills & Rice Terraces',
    introduction:
      'A serene plateau at ~1,500 meters in Lower Subansiri, Ziro is famed for indigenous Apatani villages practicing integrated paddy-cum-fish agriculture without machinery.',
    historicalSignificance:
      'Nominated on India’s UNESCO World Heritage Tentative List as the Apatani Cultural Landscape.',
    localCulture:
      'Apatani bamboo architecture, sustainable community forest management, and seasonal Dree and Myoko festivals.',
    famousFood: ['Pika Pila (bamboo shoot pickle)', 'Apong (millet/rice beverage)', 'Smoked local greens'],
    famousAttractionsSummary: ['Ziro Valley', 'Hong Village', 'Talley Valley Wildlife Sanctuary', 'Meghna Cave Temple'],
    bestTimeToVisit: 'March to October',
    heroImage: { url: wm('Ziro_Valley_View.jpg', 900), alt: 'Panoramic view of Ziro Valley in Arunachal Pradesh', credit: 'Wikimedia Commons' },
    coordinates: { lat: 27.5449, lng: 93.8197 },
  },
  {
    name: 'Majuli',
    slug: 'majuli',
    stateSlug: 'assam',
    tagline: 'Brahmaputra River Island & Vaishnavite Cultural Heartland',
    introduction:
      'One of the world’s largest inhabited river islands, Majuli is a tranquil wetland mosaic of Assamese and Mising villages and historic Neo-Vaishnavite Satras.',
    historicalSignificance:
      'Spiritual center established by 15th–16th century saint-reformer Srimanta Sankardeva.',
    localCulture:
      'Traditional Samaguri mask-making (Mukha Xilpa), Sattriya classical dance, handloom weaving, and migratory wetland birdlife.',
    famousFood: ['Apong & Mising bamboo dishes', 'Masor Tenga', 'Pitha rice cakes'],
    famousAttractionsSummary: ['Majuli River Island', 'Kamalabari Satra', 'Auniati Satra', 'Samaguri Satra Mask Craft'],
    bestTimeToVisit: 'November to March',
    heroImage: { url: wm('Doriya_River_of_Majuli.jpg', 900), alt: 'Tranquil river waters in Majuli Island, Assam', credit: 'Wikimedia Commons' },
    coordinates: { lat: 26.9544, lng: 94.1656 },
  },
  {
    name: 'Kaziranga',
    slug: 'kaziranga',
    stateSlug: 'assam',
    tagline: 'Sanctuary of the Greater One-Horned Rhinoceros',
    introduction:
      'Located along the Brahmaputra floodplains of Golaghat and Nagaon districts, Kaziranga preserves tall elephant-grass wetlands and unmatched biodiversity.',
    historicalSignificance:
      'Protected since 1905 and inscribed as a UNESCO World Heritage Site in 1985 for its conservation success.',
    localCulture:
      'Assamese tea estate villages, orchid biodiversity park, and community eco-conservation.',
    famousFood: ['Assamese Thali', 'Assam Tea', 'Bamboo shoot curries'],
    famousAttractionsSummary: ['Kaziranga National Park', 'Kaziranga National Orchid Park', 'Brahmaputra Riverfront'],
    bestTimeToVisit: 'November to April',
    heroImage: { url: wm('Kaziranga_National_Park.jpg', 900), alt: 'Grasslands of Kaziranga National Park, Assam', credit: 'Wikimedia Commons' },
    coordinates: { lat: 26.5775, lng: 93.1711 },
  },
  {
    name: 'Orchha',
    slug: 'orchha',
    stateSlug: 'madhya-pradesh',
    tagline: 'Riverside Medieval Capital of the Bundela Rajputs',
    introduction:
      'Frozen in time beside the boulder-strewn Betwa River, Orchha preserves 16th–17th century Bundela palaces, towering spire temples, and riverside cenotaphs.',
    historicalSignificance:
      'Founded in 1531 by Rudra Pratap Singh; its architectural ensemble is listed on UNESCO’s Tentative List.',
    localCulture:
      'Devotion centered on Ram Raja Temple (the only temple where Lord Ram is revered as king), Bundeli folk arts, and quiet heritage walks.',
    famousFood: ['Bundeli Thali', 'Poha & Jalebi', 'Dal Bafla'],
    famousAttractionsSummary: ['Orchha Fort Complex & Jahangir Mahal', 'Chaturbhuj Temple', 'Ram Raja Temple', 'Betwa Cenotaphs'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('Chaturbhuj_Temple,_Orchha.jpg', 900), alt: 'Chaturbhuj Temple skyline in Orchha, Madhya Pradesh', credit: 'Wikimedia Commons' },
    coordinates: { lat: 25.3519, lng: 78.6419 },
  },
  {
    name: 'Mandu',
    slug: 'mandu',
    stateSlug: 'madhya-pradesh',
    tagline: 'Fortified Plateau City of Monsoon Palaces',
    introduction:
      'Perched atop a Vindhya plateau overlooking the Narmada plains, Mandu (Mandavgad) showcases Afghan-style sandstone palaces, baobab trees, and rainwater lakes.',
    historicalSignificance:
      'Flourished during the 15th and 16th centuries as the capital of the Malwa Sultanate, celebrated in the legend of Baz Bahadur and Rani Roopmati.',
    localCulture:
      'Malwa heritage music, historic water-harvesting engineering, and seasonal Mandu Utsav.',
    famousFood: ['Dal Bafla', 'Malwa Poha', 'Bhutte Ka Kees'],
    famousAttractionsSummary: ['Jahaz Mahal', 'Hindola Mahal', 'Rani Roopmati Pavilion', 'Jami Masjid & Hoshang Shah Tomb'],
    bestTimeToVisit: 'July to March',
    heroImage: { url: wm('JahazMahal.jpg', 900), alt: 'Jahaz Mahal ship palace at Mandu, Madhya Pradesh', credit: 'Wikimedia Commons' },
    coordinates: { lat: 22.3627, lng: 75.3941 },
  },
  {
    name: 'Khajuraho',
    slug: 'khajuraho',
    stateSlug: 'madhya-pradesh',
    tagline: 'Masterpiece of Chandela Nagara Temple Sculpture',
    introduction:
      'A small town in Bundelkhand celebrated worldwide for its intricately carved medieval Hindu and Jain sandstone temples.',
    historicalSignificance:
      'Constructed between 950 and 1050 CE under the Chandela Dynasty; UNESCO World Heritage Site since 1986.',
    localCulture:
      'Hosts the renowned Khajuraho Dance Festival featuring classical Indian dance forms against illuminated temple backdrops.',
    famousFood: ['Bundelkhandi cuisine', 'Korma & Poha', 'Moong Dal Halwa'],
    famousAttractionsSummary: ['Khajuraho Group of Monuments', 'Kandariya Mahadeva Temple', 'Panna National Park (nearby)', 'Raneh Falls'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('1_Khajuraho.jpg', 900), alt: 'Carved sandstone spires of Khajuraho temples', credit: 'Wikimedia Commons' },
    coordinates: { lat: 24.8318, lng: 79.9199 },
  },
  {
    name: 'Kullu-Banjar (Tirthan)',
    slug: 'tirthan-banjar',
    stateSlug: 'himachal-pradesh',
    tagline: 'Pristine Eco-Valley & Gateway to Great Himalayan National Park',
    introduction:
      'Carved by the snow-fed Tirthan River in Kullu district, this tranquil valley preserves wooden Pahari villages, cedar forests, and UNESCO wilderness.',
    historicalSignificance:
      'Buffer zone of the Great Himalayan National Park Conservation Area, inscribed as a UNESCO Natural World Heritage Site in 2014.',
    localCulture:
      'Traditional Kathkuni timber-stone homes, sustainable community homestays, and Kullu woolen crafts.',
    famousFood: ['Himachali Siddu', 'Kullu Dham', 'Fresh mountain trout (sustainably farmed)', 'Red Rice'],
    famousAttractionsSummary: ['Tirthan Valley & GHNP', 'Jalori Pass', 'Serolsar Lake', 'Chhoie Waterfall'],
    bestTimeToVisit: 'March to June & September to November',
    heroImage: { url: wm('Himalayn_National_Park_01.jpg', 900), alt: 'Great Himalayan National Park alpine valley near Tirthan', credit: 'Wikimedia Commons' },
    coordinates: { lat: 31.6377, lng: 77.3563 },
  },
  {
    name: 'Rudraprayag (Chopta)',
    slug: 'chopta-rudraprayag',
    stateSlug: 'uttarakhand',
    tagline: 'Alpine Bugyal Meadows & Trailhead to Tungnath',
    introduction:
      'A high-altitude rhododendron and deodar meadow region in Garhwal offering panoramic views of Chaukhamba, Trishul, and Nanda Devi peaks.',
    historicalSignificance:
      'Base for the ancient stone shrine of Tungnath (3,680 m), one of the sacred Panch Kedar temples.',
    localCulture:
      'Garhwali mountain pastoral traditions, seasonal temple processions, and birding in Kedarnath Wildlife Sanctuary.',
    famousFood: ['Aloo Ke Gutke', 'Kafuli', 'Mandua Roti', 'Buransh (Rhododendron) juice'],
    famousAttractionsSummary: ['Chopta Meadows', 'Tungnath Temple', 'Chandrashila Summit', 'Deoria Tal'],
    bestTimeToVisit: 'March to June & September to November',
    heroImage: { url: wm('Chopta,_starting_point_for_treks_to_Tungnath_and_Chandrashila.jpg', 900), alt: 'Chopta meadows in Garhwal, Uttarakhand', credit: 'Wikimedia Commons' },
    coordinates: { lat: 30.4864, lng: 79.0419 },
  },
  {
    name: 'Amritsar',
    slug: 'amritsar',
    stateSlug: 'punjab',
    tagline: 'Spiritual & Culinary Capital of Punjab',
    introduction:
      'Centered on the luminous Harmandir Sahib (Golden Temple), Amritsar combines deep Sikh devotion, moving independence-era history, and legendary hospitality.',
    historicalSignificance:
      'Founded in 1577 by Guru Ram Das, the fourth Sikh Guru, around the sacred Amrit Sarovar tank.',
    localCulture:
      'World’s largest free community kitchen (Langar), Phulkari textiles, and bustling historic Katra bazaars.',
    famousFood: ['Amritsari Kulcha', 'Lassi', 'Langar Prasad', 'Pinni'],
    famousAttractionsSummary: ['Harmandir Sahib (Golden Temple)', 'Jallianwala Bagh', 'Partition Museum', 'Gobindgarh Fort'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('The_Golden_Temple_of_Amrithsar_7.jpg', 900), alt: 'Golden Temple in Amritsar, Punjab', credit: 'Wikimedia Commons' },
    coordinates: { lat: 31.634, lng: 74.8723 },
  },
  {
    name: 'Konark',
    slug: 'konark',
    stateSlug: 'odisha',
    tagline: 'Coastal Shrine of the 13th-Century Sun Chariot',
    introduction:
      'Situated near the Bay of Bengal on Odisha’s Golden Triangle, Konark is home to the monumental stone Sun Temple conceived as Surya’s twelve-wheeled chariot.',
    historicalSignificance:
      'Built circa 1250 CE by King Narasimhadeva I of the Eastern Ganga Dynasty; UNESCO World Heritage Site since 1984.',
    localCulture:
      'Konark Dance Festival, sand art along Chandrabhaga Beach, and traditional stone-carving workshops.',
    famousFood: ['Odia Dalma', 'Chhena Poda', 'Khaja', 'Coastal seafood'],
    famousAttractionsSummary: ['Konark Sun Temple', 'Chandrabhaga Beach', 'ASI Archaeological Museum Konark'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('Konarka_Temple.jpg', 900), alt: 'Konark Sun Temple in Odisha', credit: 'Wikimedia Commons' },
    coordinates: { lat: 19.8876, lng: 86.0945 },
  },
  {
    name: 'Swaraj Dweep (Havelock)',
    slug: 'swaraj-dweep',
    stateSlug: 'andaman-and-nicobar-islands',
    tagline: 'Coral Reefs & White-Sand Crescent Shores of Andaman',
    introduction:
      'The most renowned island of Ritchie’s Archipelago, famed for crescent-shaped Radhanagar Beach, mangrove creeks, and clear snorkeling waters.',
    historicalSignificance:
      'Renamed Swaraj Dweep in 2018 in tribute to Netaji Subhas Chandra Bose and India’s freedom movement.',
    localCulture:
      'Relaxed coastal island communities and strict marine ecosystem stewardship.',
    famousFood: ['Fresh grilled reef fish', 'Coconut curry', 'Tropical fruits'],
    famousAttractionsSummary: ['Radhanagar Beach', 'Elephant Beach', 'Kalapathar Beach'],
    bestTimeToVisit: 'November to April',
    heroImage: { url: wm('Havelock,_Andaman_&_Nicobar_Islands.JPG', 900), alt: 'Turquoise coastline of Swaraj Dweep, Andaman Islands', credit: 'Wikimedia Commons' },
    coordinates: { lat: 11.9761, lng: 92.9876 },
  },
  {
    name: 'New Delhi',
    slug: 'new-delhi',
    stateSlug: 'delhi',
    tagline: 'Monumental Capital Blending Sultanate, Mughal & Modern Eras',
    introduction:
      'From the 12th-century Qutb Minar and Mughal Red Fort to tranquil Lodhi Garden and national galleries, Delhi weaves centuries of Indian history into one metropolis.',
    historicalSignificance:
      'Capital of successive dynasties and modern independent India, home to three UNESCO World Heritage complexes.',
    localCulture:
      'Performing arts around Mandi House, regional cuisine pavilions at State Bhavans, and historic Chandni Chowk bazaars.',
    famousFood: ['Chole Bhature', 'Paranthe Wali Gali', 'Chaat', 'Kebabs & Mughlai classics'],
    famousAttractionsSummary: ['Qutb Minar', 'Red Fort', 'Humayun’s Tomb', 'National Museum'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('Delhi_fort.jpg', 900), alt: 'Red Fort sandstone ramparts in Delhi', credit: 'Wikimedia Commons' },
    coordinates: { lat: 28.6139, lng: 77.209 },
  },
  {
    name: 'Madurai',
    slug: 'madurai',
    stateSlug: 'tamil-nadu',
    tagline: 'Ancient Temple City on the Vaigai River',
    introduction:
      'Over 2,500 years old, Madurai radiates around the polychrome gopurams of the Meenakshi Amman Temple and vibrant Sangam Tamil literary traditions.',
    historicalSignificance:
      'Historic capital of the Pandya Kingdom and seat of the classical Tamil Sangam academies.',
    localCulture:
      'Fragrant Madurai Malli (jasmine), Sungudi tie-dye cotton saris, Chithirai Festival, and nocturnal temple rituals.',
    famousFood: ['Madurai Jigarthanda', 'Idli & Kari Dosa', 'Paruthi Paal', 'Filter Coffee'],
    famousAttractionsSummary: ['Meenakshi Amman Temple', 'Thirumalai Nayakkar Mahal', 'Gandhi Memorial Museum'],
    bestTimeToVisit: 'October to March',
    heroImage: { url: wm('An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg', 900), alt: 'Sculpted temple towers of Madurai, Tamil Nadu', credit: 'Wikimedia Commons' },
    coordinates: { lat: 9.9252, lng: 78.1198 },
  },
];
