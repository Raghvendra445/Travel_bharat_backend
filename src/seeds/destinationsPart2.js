import { wm } from './regionsAndCategories.js';

// All 8 Hidden Gems mentioned in the specification + Northeast/Ladakh icons + 2 Admin Verification queue entries
export const DESTINATIONS_PART_2 = [
  {
    name: 'Ziro Valley',
    slug: 'ziro-valley',
    stateSlug: 'arunachal-pradesh',
    citySlug: 'ziro',
    categorySlugs: ['cultural-traditional', 'nature-landscapes', 'hill-stations'],
    destinationType: 'Cultural Landscape',
    shortDescription:
      'Pine-rimmed Eastern Himalayan valley in Arunachal Pradesh renowned for sustainable Apatani wet-rice pisciculture, bamboo groves, and misty highland serenity.',
    fullDescription:
      'Resting around 1,500 meters in Lower Subansiri district, Ziro Valley is home to the indigenous Apatani community, whose zero-machinery paddy-cum-fish farming and community forest conservation have earned placement on India’s UNESCO World Heritage Tentative List. Surrounded by blue pine hills and traditional stilt villages such as Hong and Hari, Ziro offers a rare model of ecological harmony.',
    highlights: [
      'UNESCO Tentative List site: Apatani Cultural Landscape',
      'Traditional integrated wet-rice and fish cultivation without mechanized tools',
      'Scenic pine-forested hills and nearby Talley Valley Wildlife Sanctuary',
      'Authentic Apatani villages (Hong, Hari, Bulla) & seasonal cultural festivals',
    ],
    historicalSignificance: {
      summary:
        'Inhabited for generations by the Apatani people, whose intricate gravity-fed canal irrigation and bamboo forestry sustain high-yield valley agriculture.',
      architecture:
        'Traditional clustered bamboo-and-timber stilt homes built using community cooperation without nails.',
      culturalImportance:
        'Globally studied example of sustainable indigenous ecosystem management.',
      heritageStatus: 'UNESCO World Heritage Tentative List (Apatani Cultural Landscape)',
    },
    bestTimeToVisit: {
      summary: 'March to October brings emerald rice fields and comfortable mountain air.',
      recommendedSeasons: ['Spring', 'Summer', 'Autumn'],
      summer: 'April to June is cool and lush as rice transplanting fills the terraced valley.',
      monsoon: 'July to August brings vibrant green paddies and misty hills, with occasional highway rain.',
      winter: 'November to February is crisp and chilly (occasionally near freezing at night) with golden harvested terraces.',
    },
    visitorInfo: {
      address: 'Ziro Plateau, Lower Subansiri District, Arunachal Pradesh 791120',
      entryFee: 'Free public valley access; Indian travelers require an Inner Line Permit (ILP) and foreign visitors a Protected Area Permit (PAP)',
      timings: 'Open year-round; respect village privacy when photographing residents',
      recommendedDuration: '2 to 3 days',
      accessibility: 'Accessible by road from Itanagar (~115 km) or North Lakhimpur airport/railhead (~115 km)',
      officialWebsite: 'https://arunachaltourism.com/',
    },
    coordinates: { lat: 27.5449, lng: 93.8197, isVerified: true },
    heroImage: {
      url: wm('Ziro_Valley_View.jpg', 1200),
      alt: 'Lush terraced paddy fields and pine hills of Ziro Valley, Arunachal Pradesh',
      caption: 'Terraced rice fields framed by pine ridges in Ziro Valley',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Ziro_Valley_View.jpg', 1200), alt: 'Ziro Valley panoramic hills', caption: 'Highland plateau landscape of Ziro' },
      { url: wm('A_cross_section_of_luch_green_valley_of_Ziro.jpg', 1200), alt: 'Cross section of green Ziro Valley fields', caption: 'Apatani wet-rice terraces' },
    ],
    nearbyItems: [
      { name: 'Majuli River Island', slug: 'majuli-island', cityOrArea: 'Majuli, Assam', approximateDistanceKm: 140, imageUrl: wm('Majuli_Island.jpg', 600) },
    ],
    sources: [
      { title: 'Apatani Cultural Landscape — UNESCO Tentative List', organization: 'UNESCO', url: 'https://whc.unesco.org/en/tentativelists/5893/', sourceType: 'UNESCO' },
      { title: 'Arunachal Pradesh Tourism', organization: 'Department of Tourism, Arunachal Pradesh', url: 'https://arunachaltourism.com/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: true,
    verificationStatus: 'published',
  },
  {
    name: 'Majuli River Island',
    slug: 'majuli-island',
    stateSlug: 'assam',
    citySlug: 'majuli',
    categorySlugs: ['cultural-traditional', 'nature-landscapes', 'religious-spiritual'],
    destinationType: 'Cultural Landscape',
    shortDescription:
      'One of the world’s largest inhabited river islands in the Brahmaputra, cradling Neo-Vaishnavite Satra monasteries, mask-making workshops, and rich birdlife.',
    fullDescription:
      'Reached by ferry across the expansive braided channels of the Brahmaputra River from Jorhat, Majuli is Assam’s spiritual and cultural sanctuary. Its peaceful lanes wind past wetlands frequented by migratory cranes, Mising tribal bamboo stilt villages, historic Vaishnavite Satras (Auniati, Kamalabari, Samaguri), and artisans handcrafting expressive bamboo-and-clay masks.',
    highlights: [
      'Among the largest inhabited freshwater river islands on Earth',
      'Historic Neo-Vaishnavite Satras founded in the tradition of Srimanta Sankardeva',
      'Samaguri Satra’s GI-recognized traditional mask-making (Mukha Xilpa)',
      'Tranquil cycling routes through wetlands, pottery villages, and Mising settlements',
    ],
    historicalSignificance: {
      summary:
        'Became the nerve center of Assam’s Neo-Vaishnavite spiritual and performing-arts movement in the 16th century under Srimanta Sankardeva and Madhavdeva.',
      architecture:
        'Traditional Assamese Namghar prayer halls and elevated Mising Chang Ghar bamboo homes designed for river floodplains.',
      culturalImportance:
        'Listed on India’s UNESCO World Heritage Tentative List as a living river-island cultural landscape.',
      heritageStatus: 'UNESCO World Heritage Tentative List',
    },
    bestTimeToVisit: {
      summary: 'November to March offers dry roads, smooth ferries, migratory birds, and the Raas Mahotsav festival (November).',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to May is warm with rising pre-monsoon river levels.',
      monsoon: 'June to September causes high Brahmaputra waters that frequently submerge low-lying tracks and disrupt ferry timings.',
      winter: 'November to February is dry, cool, and ideal for cycling between Satras.',
    },
    visitorInfo: {
      address: 'Majuli District, Assam 785106 (via Nimati Ghat ferry from Jorhat)',
      entryFee: 'Island access is free; official Assam Inland Water Transport ferries charge nominal passenger/vehicle fares',
      timings: 'Daytime ferry departures typically operate between morning and mid-afternoon (verify daily river schedule at Nimati Ghat)',
      recommendedDuration: '2 days',
      accessibility: 'Flat island terrain well suited to bicycles and local vehicles; boarding river ferries involves gangplanks',
      officialWebsite: 'https://tourism.assam.gov.in/',
    },
    coordinates: { lat: 26.9544, lng: 94.1656, isVerified: true },
    heroImage: {
      url: wm('Majuli_Island.jpg', 1200),
      alt: 'Tranquil riverfront and greenery of Majuli Island in Assam',
      caption: 'Serene Brahmaputra waterways of Majuli Island',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Majuli_Island.jpg', 1200), alt: 'Majuli Island wetlands', caption: 'Lush floodplains of Majuli' },
      { url: wm('Doriya_River_of_Majuli.jpg', 1200), alt: 'Doriya River channel in Majuli', caption: 'Mirror-still river channel at sunset' },
    ],
    nearbyItems: [
      { name: 'Kaziranga National Park', slug: 'kaziranga-national-park', cityOrArea: 'Golaghat, Assam', approximateDistanceKm: 115, imageUrl: wm('Beauty_of_Kaziranga_National_Park.jpg', 600) },
    ],
    sources: [
      { title: 'River Island of Majuli — UNESCO Tentative List', organization: 'UNESCO', url: 'https://whc.unesco.org/en/tentativelists/1870/', sourceType: 'UNESCO' },
      { title: 'Assam Tourism — Majuli', organization: 'Assam Tourism', url: 'https://tourism.assam.gov.in/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: true,
    verificationStatus: 'published',
  },
  {
    name: 'Tirthan Valley & Great Himalayan National Park',
    slug: 'tirthan-valley-ghnp',
    stateSlug: 'himachal-pradesh',
    citySlug: 'tirthan-banjar',
    categorySlugs: ['nature-landscapes', 'adventure-activities', 'wildlife-national-parks'],
    destinationType: 'Natural Wonder',
    shortDescription:
      'Glacial-fed cedar valley in Himachal Pradesh serving as the unspoiled buffer zone to the UNESCO Great Himalayan National Park.',
    fullDescription:
      'Named after the crystalline Tirthan River descending from Himalayan glaciers, Tirthan Valley deliberately preserves low-impact eco-tourism rather than concrete sprawl. Visitors stay in riverside Pahari villages such as Gushaini and Nagini, hike forested trails to Chhoie Waterfall and Serolsar Lake via Jalori Pass, and trek into the UNESCO-protected biodiversity sanctuary of Great Himalayan National Park.',
    highlights: [
      'Gateway to UNESCO Natural World Heritage Great Himalayan National Park (2014)',
      'Crystal-clear glacial Tirthan River and deodar-oak alpine forests',
      'Traditional Kathkuni stone-and-timber village architecture',
      'Day hikes to Chhoie Waterfall, Jalori Pass (3,120 m), and Serolsar Lake',
    ],
    historicalSignificance: {
      summary:
        'Great Himalayan National Park was established in 1984 and inscribed by UNESCO in 2014 for preserving western Himalayan alpine meadows and threatened species like the Western Tragopan and Snow Leopard.',
      architecture:
        'Villages preserve earthquake-resilient Kathkuni timber-and-dry-stone construction.',
      culturalImportance:
        'Model for community-based Himalayan eco-tourism led by local villages.',
      heritageStatus: 'UNESCO Natural World Heritage Buffer & Conservation Area',
    },
    bestTimeToVisit: {
      summary: 'March to June for blooming wildflowers and treks; September to November for crisp autumn foliage.',
      recommendedSeasons: ['Spring', 'Summer', 'Autumn'],
      summer: 'April to June is cool and ideal for day hikes and GHNP buffer trails.',
      monsoon: 'July to August brings lush greenery but slippery trails and mountain landslide risk.',
      winter: 'December to February brings snow at Jalori Pass and quiet chilly valley days.',
    },
    visitorInfo: {
      address: 'Gushaini & Sai Ropa, Banjar Subdivision, Kullu District, Himachal Pradesh 175123',
      entryFee: 'Valley access is free; trekking inside GHNP core zone requires official permits from the GHNP Forest Office at Sai Ropa',
      timings: 'Daylight access; forest entry permits issued during office hours',
      recommendedDuration: '2 to 4 days',
      accessibility: 'Reached via Aut Tunnel (~30 km by winding hill road); GHNP core park is strictly foot-access only',
      officialWebsite: 'https://greathimalayannationalpark.org/',
    },
    coordinates: { lat: 31.6377, lng: 77.3563, isVerified: true },
    heroImage: {
      url: wm('Himalayn_National_Park_01.jpg', 1200),
      alt: 'Forested alpine valley inside Great Himalayan National Park near Tirthan',
      caption: 'Pristine valleys of Great Himalayan National Park',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Himalayn_National_Park_01.jpg', 1200), alt: 'Great Himalayan National Park ridges', caption: 'Western Himalayan forest slopes' },
      { url: wm('Spiti_River_Kaza_Himachal_Jun18_D72_7232.jpg', 1200), alt: 'Himachal mountain river landscape', caption: 'Highland river topography of Himachal Pradesh' },
    ],
    nearbyItems: [
      { name: 'Chopta & Tungnath', slug: 'chopta-tungnath', cityOrArea: 'Uttarakhand', approximateDistanceKm: 340, imageUrl: wm('Chopta,_starting_point_for_treks_to_Tungnath_and_Chandrashila.jpg', 600) },
    ],
    sources: [
      { title: 'Great Himalayan National Park Conservation Area — UNESCO', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/1406/', sourceType: 'UNESCO' },
      { title: 'Great Himalayan National Park Official Portal', organization: 'Himachal Pradesh Forest Department', url: 'https://greathimalayannationalpark.org/', sourceType: 'Government Portal' },
    ],
    isFeatured: false,
    isHiddenGem: true,
    verificationStatus: 'published',
  },
  {
    name: 'Mandu (Mandavgad) & Jahaz Mahal',
    slug: 'mandu-fort-city',
    stateSlug: 'madhya-pradesh',
    citySlug: 'mandu',
    categorySlugs: ['heritage-historical'],
    destinationType: 'Fort & Palace',
    shortDescription:
      'Fortified Vindhya plateau citadel in Madhya Pradesh renowned for the 15th-century Jahaz Mahal ship palace floating between monsoon lakes.',
    fullDescription:
      'Encircled by ~45 km of stone battlements atop a scenic plateau overlooking the Narmada valley, Mandu is one of India’s most poetic medieval ruins. Built by the Sultans of Malwa, its highlights include the double-storey Jahaz Mahal poised between Munj Talao and Kapur Talao, the sloping walls of Hindola Mahal (Swinging Palace), Hoshang Shah’s marble tomb, and Rani Roopmati’s hilltop pavilion.',
    highlights: [
      'Jahaz Mahal — 120-meter sandstone ship palace flanked by two artificial lakes',
      'Ingenious medieval rainwater harvesting channels and stepwells (baolis)',
      'Hoshang Shah’s Tomb — India’s earliest monumental marble tomb',
      'Ancient African Baobab trees dotting the historic plateau',
    ],
    historicalSignificance: {
      summary:
        'Capital of the Malwa Sultanate (1401–1561 CE), later admired by Mughal emperors Akbar and Jahangir during monsoon retreats.',
      architecture:
        'Distinctive provincial Afghan-Malwa stone architecture featuring battered (sloping) walls, glazed turquoise tiles, and grand arched domes.',
      culturalImportance:
        'UNESCO Tentative List heritage ensemble managed by the Archaeological Survey of India.',
      heritageStatus: 'ASI Protected Monument Group & UNESCO Tentative List',
    },
    bestTimeToVisit: {
      summary: 'July to March; late monsoon and post-monsoon (August–November) fill the palace lakes and paint the plateau emerald.',
      recommendedSeasons: ['Monsoon', 'Autumn', 'Winter'],
      summer: 'April to June is hot and dry across the plateau.',
      monsoon: 'July to September is arguably Mandu’s most atmospheric season, with mist drifting through stone arches.',
      winter: 'November to February brings cool, sunny weather ideal for exploring scattered ruins.',
    },
    visitorInfo: {
      address: 'Mandav (Mandu), Dhar District, Madhya Pradesh 454010',
      entryFee: 'ASI ticket applies to the Royal Enclave (Jahaz Mahal, Hindola Mahal) and select monuments (verify current ASI tariff)',
      timings: 'Typically open sunrise to sunset daily',
      recommendedDuration: '1 full day',
      accessibility: 'Paved walkways surround Jahaz Mahal grounds; climbing to Rani Roopmati Pavilion involves sloped steps',
      officialWebsite: 'https://www.mptourism.com/',
    },
    coordinates: { lat: 22.3627, lng: 75.3941, isVerified: true },
    heroImage: {
      url: wm('Jahaz_Mahal,_Mandu_(M.P.)_India.JPG', 1200),
      alt: 'Jahaz Mahal reflected in water at Mandu, Madhya Pradesh',
      caption: 'Jahaz Mahal — the 15th-century Ship Palace of Mandu',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Jahaz_Mahal,_Mandu_(M.P.)_India.JPG', 1200), alt: 'Jahaz Mahal reflection', caption: 'Jahaz Mahal poised between Munj and Kapur Talao' },
      { url: wm('JahazMahal.jpg', 1200), alt: 'Jahaz Mahal rooftop pavilions', caption: 'Domed pavilions along the Jahaz Mahal terrace' },
    ],
    nearbyItems: [
      { name: 'Orchha Fort Complex', slug: 'orchha-fort-complex', cityOrArea: 'Orchha, Madhya Pradesh', approximateDistanceKm: 470, imageUrl: wm('Jahangir_Mahal,_Orchha,_Madhya_Pradesh,_India.jpg', 600) },
    ],
    sources: [
      { title: 'Group of Monuments at Mandu — UNESCO Tentative List', organization: 'UNESCO', url: 'https://whc.unesco.org/en/tentativelists/1086/', sourceType: 'UNESCO' },
      { title: 'MP Tourism — Mandu', organization: 'Madhya Pradesh Tourism', url: 'https://www.mptourism.com/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: true,
    verificationStatus: 'published',
  },
  {
    name: 'Dholavira — Harappan City',
    slug: 'dholavira-harappan-city',
    stateSlug: 'gujarat',
    citySlug: 'bhuj',
    categorySlugs: ['heritage-historical', 'museums-art-galleries'],
    destinationType: 'Archaeological Site',
    shortDescription:
      '4,500-year-old UNESCO World Heritage Indus Valley metropolis on Khadir Bet island in the Rann of Kutch, famed for rock-cut water reservoirs and urban grid planning.',
    fullDescription:
      'Set dramatically on the arid island of Khadir Bet surrounded by the gleaming white salt desert of the Great Rann, Dholavira is one of the five largest excavated Harappan cities. Flourishing between roughly 3000 and 1500 BCE, it showcases monumental dressed-stone fortifications, a three-tiered urban plan (Citadel, Middle Town, Lower Town), ceremonial stadium grounds, and the world’s earliest sophisticated stepped stone reservoirs.',
    highlights: [
      'UNESCO World Heritage Site inscribed in 2021',
      'Monumental rock-cut water harvesting reservoirs engineered over 4,500 years ago',
      'Rare stone architecture (distinct from mud-brick Harappan cities)',
      'Adjacent ASI Site Museum displaying the famous 10-sign Indus inscription replica and artifacts',
    ],
    historicalSignificance: {
      summary:
        'Discovered in 1967–68 and excavated extensively by ASI under R. S. Bisht (1990–2005), revealing seven continuous cultural stages of Indus Valley Civilization life.',
      architecture:
        'Geometric walled city with sophisticated storm-water drains, check dams, and dressed limestone masonry.',
      culturalImportance:
        'Crucial testimony to Bronze Age urban engineering and arid-climate water stewardship.',
      heritageStatus: 'UNESCO World Heritage Site (2021) & ASI Monument',
    },
    bestTimeToVisit: {
      summary: 'November to February offers cool winter air and dramatic white-desert vistas along the "Road to Heaven" causeway.',
      recommendedSeasons: ['Winter'],
      summer: 'March to June is extremely hot with little shade across the open excavation.',
      monsoon: 'July to October turns the surrounding Rann into shallow blue water; carry sun and rain protection.',
      winter: 'November to February is ideal for walking the entire archaeological complex.',
    },
    visitorInfo: {
      address: 'Dholavira, Khadir Bet, Bhachau Taluka, Kutch, Gujarat 370165',
      entryFee: 'ASI site entry & museum ticket (verify latest tariff at site or ASI portal)',
      timings: 'Typically open sunrise to sunset; ASI museum generally closes on Fridays (verify locally)',
      recommendedDuration: '2 to 3 hours',
      accessibility: 'Open earthen and stone pathways across a large archaeological footprint; carry water, hat, and sturdy shoes',
      officialWebsite: 'https://www.gujarattourism.com/',
    },
    coordinates: { lat: 23.8867, lng: 70.2124, isVerified: true },
    heroImage: {
      url: wm('DHOLAVIRA_SITE_(24).jpg', 1200),
      alt: 'Excavated stone water reservoirs and fortifications at Dholavira, Gujarat',
      caption: 'Ancient stone reservoirs and citadel ruins at Dholavira',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('DHOLAVIRA_SITE_(24).jpg', 1200), alt: 'Dholavira Harappan excavations', caption: '4,500-year-old Harappan stone water management architecture' },
      { url: wm('Rann_of_Kutch_-_White_Desert.jpg', 1200), alt: 'Surrounding Great Rann of Kutch salt flats', caption: 'Surrounding saline flats of Khadir Bet' },
    ],
    nearbyItems: [
      { name: 'Great Rann of Kutch', slug: 'great-rann-of-kutch', cityOrArea: 'Dhordo, Kutch', approximateDistanceKm: 135, imageUrl: wm('The_rann_of_kutch.jpg', 600) },
    ],
    sources: [
      { title: 'Dholavira: a Harappan City — UNESCO', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/1645/', sourceType: 'UNESCO' },
      { title: 'Gujarat Tourism — Dholavira', organization: 'Gujarat Tourism', url: 'https://www.gujarattourism.com/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: true,
    verificationStatus: 'published',
  },
  {
    name: 'Gokarna & Om Beach Coastline',
    slug: 'gokarna-om-beach',
    stateSlug: 'karnataka',
    citySlug: 'gokarna',
    categorySlugs: ['beaches-coastal', 'religious-spiritual'],
    destinationType: 'Beach & Island',
    shortDescription:
      'Laid-back Karnataka pilgrimage town bordered by rocky Western Ghats headlands and five secluded Arabian Sea coves led by crescent-shaped Om Beach.',
    fullDescription:
      'Set at the confluence of the Aghanashini and Gangavali rivers in Uttara Kannada, Gokarna pairs centuries-old Shaivite temple lanes with dramatic cliff-hugging coastal trails. Walkable headland paths connect Kudle Beach, the twin-crescent Om Beach, Half Moon Beach, and Paradise Beach — offering quieter coastal nature compared to busier resorts further north.',
    highlights: [
      'Twin-crescent Om Beach shaped naturally like the sacred Om symbol',
      'Scenic coastal headland walking trail linking five secluded beaches',
      'Ancient Mahabaleshwar Temple and traditional Car Street heritage',
      'Nearby 16th-century laterite Mirjan Fort (~22 km away)',
    ],
    historicalSignificance: {
      summary:
        'Mentioned in classical Puranas as a sacred coastal tirtha centered on the Atmalinga at Mahabaleshwar Temple.',
      architecture:
        'Traditional Karavali tiled roofs, narrow stone temple lanes, and coastal laterite fortifications nearby.',
      culturalImportance:
        'Unique synthesis of devotional temple heritage and tranquil coastal nature.',
      heritageStatus: 'Historic Coastal Pilgrimage Town',
    },
    bestTimeToVisit: {
      summary: 'October to March offers calm sea breezes, clear trails, and comfortable beach temperatures.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to May is hot and humid; early morning headland walks are preferable.',
      monsoon: 'June to September brings heavy Konkan-Karavali rainfall and rough seas; coastal cliff paths get slippery.',
      winter: 'November to February brings sunny skies and calm Arabian Sea sunsets.',
    },
    visitorInfo: {
      address: 'Om Beach & Gokarna Town, Uttara Kannada District, Karnataka 581326',
      entryFee: 'Free beach and trail access',
      timings: 'Open daylight hours; exercise caution on rocky headlands after dusk and obey coastal swim advisories',
      recommendedDuration: '2 days',
      accessibility: 'Om Beach road reaches a stepped descent to the shore; headland beach-hopping trails require sturdy footwear',
      officialWebsite: 'https://www.karnatakatourism.org/',
    },
    coordinates: { lat: 14.5194, lng: 74.3228, isVerified: true },
    heroImage: {
      url: wm('Delight_india.jpg', 1200),
      alt: 'Rocky headlands and turquoise Arabian Sea coves of Gokarna, Karnataka',
      caption: 'Cliff-framed coastline of Gokarna',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Delight_india.jpg', 1200), alt: 'Gokarna coastal coves', caption: 'Arabian Sea coastline and coastal ridges of Gokarna' },
    ],
    nearbyItems: [
      { name: 'Group of Monuments at Hampi', slug: 'hampi-monuments', cityOrArea: 'Vijayanagara, Karnataka', approximateDistanceKm: 280, imageUrl: wm('Stone_chariot,_Hampi.jpg', 600) },
    ],
    sources: [
      { title: 'Karnataka Tourism — Gokarna', organization: 'Karnataka Tourism', url: 'https://www.karnatakatourism.org/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: true,
    verificationStatus: 'published',
  },
  {
    name: 'Orchha Fort Complex & Jahangir Mahal',
    slug: 'orchha-fort-complex',
    stateSlug: 'madhya-pradesh',
    citySlug: 'orchha',
    categorySlugs: ['heritage-historical', 'religious-spiritual'],
    destinationType: 'Fort & Palace',
    shortDescription:
      '16th–17th century Bundela Rajput island palace complex along the boulder-strewn Betwa River featuring painted pavilions, towering temples, and sunset cenotaphs.',
    fullDescription:
      'Built on a seasonal island encircled by the Betwa River, the Orchha Fort Complex unites Raja Mahal’s vivid mythical murals, the tiered domes and turquoise tilework of Jahangir Mahal, and the nearby soaring spires of Chaturbhuj Temple. At golden hour, the reflection of fourteen riverside royal cenotaphs (Chhatris) across the Betwa creates one of Central India’s most evocative vistas.',
    highlights: [
      'UNESCO World Heritage Tentative List: The Historic Ensemble of Orchha',
      'Jahangir Mahal — tiered Indo-Islamic and Bundela palace with 100+ rooms',
      'Well-preserved Bundela wall frescoes inside Raja Mahal',
      'Picturesque Kanchana Ghat & fourteen riverside royal Chhatris',
    ],
    historicalSignificance: {
      summary:
        'Founded in 1531 CE by Bundela chieftain Rudra Pratap Singh; Jahangir Mahal was erected in the early 17th century by Raja Bir Singh Deo.',
      architecture:
        'Synthesizes Bundela Rajput projecting balconies, chhatri cupolas, and Mughal symmetrical domes with stone brackets.',
      culturalImportance:
        'Adjacent Ram Raja Temple maintains the unique tradition of honoring Lord Ram as sovereign king with ceremonial guard salutes.',
      heritageStatus: 'State Protected Heritage Complex & UNESCO Tentative List',
    },
    bestTimeToVisit: {
      summary: 'October to March offers comfortable sunny weather for walking between palaces and the Betwa riverfront.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to June is very hot; visit early morning and sunset.',
      monsoon: 'July to September swells the Betwa River dramatically amidst green forests.',
      winter: 'November to February brings cool days and golden misty sunrises over the Chhatris.',
    },
    visitorInfo: {
      address: 'Orchha Fort Island, Niwari District, Madhya Pradesh 472246',
      entryFee: 'Composite Madhya Pradesh Archaeology ticket covers Orchha Fort palaces & Chhatris (verify current tariff locally)',
      timings: 'Typically open daily 9:00 AM to 5:30 PM',
      recommendedDuration: 'Half day to 1 full day',
      accessibility: 'Accessed via a historic multi-arched stone bridge; multi-storey palaces contain steep stone staircases',
      officialWebsite: 'https://www.mptourism.com/',
    },
    coordinates: { lat: 25.3514, lng: 78.6443, isVerified: true },
    heroImage: {
      url: wm('Jahangir_Mahal,_Orchha,_Madhya_Pradesh,_India.jpg', 1200),
      alt: 'Domed sandstone facade of Jahangir Mahal in Orchha, Madhya Pradesh',
      caption: 'Jahangir Mahal in the Orchha Fort Complex',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Jahangir_Mahal,_Orchha,_Madhya_Pradesh,_India.jpg', 1200), alt: 'Jahangir Mahal Orchha', caption: 'Tiered chhatris and sandstone arches of Jahangir Mahal' },
      { url: wm('Chaturbhuj_Temple,_Orchha.jpg', 1200), alt: 'Chaturbhuj Temple soaring spires in Orchha', caption: 'Monumental spires of Chaturbhuj Temple' },
    ],
    nearbyItems: [
      { name: 'Khajuraho Group of Monuments', slug: 'khajuraho-monuments', cityOrArea: 'Khajuraho, Madhya Pradesh', approximateDistanceKm: 170, imageUrl: wm('1_Khajuraho.jpg', 600) },
    ],
    sources: [
      { title: 'Historic Ensemble of Orchha — UNESCO Tentative List', organization: 'UNESCO', url: 'https://whc.unesco.org/en/tentativelists/6404/', sourceType: 'UNESCO' },
      { title: 'MP Tourism — Orchha', organization: 'Madhya Pradesh Tourism', url: 'https://www.mptourism.com/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: true,
    verificationStatus: 'published',
  },
  {
    name: 'Chopta Meadows & Tungnath',
    slug: 'chopta-tungnath',
    stateSlug: 'uttarakhand',
    citySlug: 'chopta-rudraprayag',
    categorySlugs: ['adventure-activities', 'hill-stations', 'religious-spiritual'],
    destinationType: 'Hill Station',
    shortDescription:
      'High-altitude Garhwal alpine meadows (~2,680 m) surrounded by rhododendron forests and serving as the scenic 3.5 km trailhead to Tungnath Temple and Chandrashila.',
    fullDescription:
      'Set within the Kedarnath Wildlife Sanctuary in Uttarakhand, Chopta is celebrated for its rolling alpine meadows (bugyals) and unobstructed Himalayan amphitheater encompassing Chaukhamba, Kedarnath, Trishul, and Nanda Devi. A stone-paved 3.5 km footpath ascends from Chopta to the ancient stone shrine of Tungnath (3,680 m) — the highest Panch Kedar Shiva temple — with an optional 1.5 km continuation to Chandrashila peak (~4,000 m).',
    highlights: [
      'Trailhead to ancient Tungnath Temple (3,680 m), highest of the five Panch Kedar shrines',
      '360-degree Himalayan summit panorama from Chandrashila peak',
      'Spring rhododendron blooms (March–April) across Kedarnath Wildlife Sanctuary',
      'Prime Himalayan birding habitat including the Himalayan Monal',
    ],
    historicalSignificance: {
      summary:
        'Tungnath is revered in Garhwal tradition as part of the sacred Panch Kedar pilgrimage circuit; the surviving stone temple displays classic Himalayan Katyuri-Nagari stonework.',
      architecture:
        'Compact stacked-stone Himalayan shrine designed to endure heavy winter snowpacks.',
      culturalImportance:
        'During winter months (typically November to April/May), the ceremonial deity of Tungnath shifts down to Makkumath.',
      heritageStatus: 'Protected Himalayan Wildlife Sanctuary & Panch Kedar Shrine',
    },
    bestTimeToVisit: {
      summary: 'March to June for rhododendrons and open temple access; September to November for crystal-clear mountain horizons.',
      recommendedSeasons: ['Spring', 'Summer', 'Autumn'],
      summer: 'April to June is cool and ideal for trekking to Tungnath and Chandrashila.',
      monsoon: 'July to August brings dense mist, rain, and occasional Garhwal highway landslides.',
      winter: 'December to February blankets Chopta in snow; Tungnath shrine closes for winter and microspikes are required on icy trails.',
    },
    visitorInfo: {
      address: 'Chopta, Ukhimath Tehsil, Rudraprayag District, Uttarakhand 246469',
      entryFee: 'Nominal Kedarnath Wildlife Sanctuary eco-conservation fee collected at trail checkpost (verify locally)',
      timings: 'Trail open daylight hours; Tungnath temple typically opens May to early November (dates announced annually by BKTC)',
      recommendedDuration: '1 to 2 days',
      accessibility: '3.5 km steep stone-paved uphill walk from Chopta roadhead to Tungnath; dress in warm layers',
      officialWebsite: 'https://uttarakhandtourism.gov.in/',
    },
    coordinates: { lat: 30.4886, lng: 79.2169, isVerified: true },
    heroImage: {
      url: wm('Chopta,_starting_point_for_treks_to_Tungnath_and_Chandrashila.jpg', 1200),
      alt: 'Alpine meadows of Chopta with forested ridges in Uttarakhand',
      caption: 'Chopta meadows on the trail toward Tungnath and Chandrashila',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Chopta,_starting_point_for_treks_to_Tungnath_and_Chandrashila.jpg', 1200), alt: 'Chopta Bugyal', caption: 'Rolling Garhwal meadows of Chopta' },
      { url: wm('Tungnath_temple.jpg', 1200), alt: 'Ancient stone Tungnath Temple', caption: 'Stone sanctuary of Tungnath at 3,680 meters' },
    ],
    nearbyItems: [
      { name: 'Tirthan Valley & GHNP', slug: 'tirthan-valley-ghnp', cityOrArea: 'Kullu, Himachal Pradesh', approximateDistanceKm: 340, imageUrl: wm('Himalayn_National_Park_01.jpg', 600) },
    ],
    sources: [
      { title: 'Uttarakhand Tourism — Chopta & Tungnath', organization: 'Uttarakhand Tourism Development Board', url: 'https://uttarakhandtourism.gov.in/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: true,
    verificationStatus: 'published',
  },
  {
    name: 'Double-Decker Living Root Bridge (Nongriat)',
    slug: 'nongriat-living-root-bridge',
    stateSlug: 'meghalaya',
    citySlug: 'sohra-cherrapunji',
    categorySlugs: ['nature-landscapes', 'adventure-activities', 'cultural-traditional'],
    destinationType: 'Cultural Landscape',
    shortDescription:
      'Centuries-old bio-engineered suspension bridge grown organically from living Ficus elastica roots by Khasi communities in Nongriat village.',
    fullDescription:
      'Known locally as Jingkieng Jri, the Double-Decker Living Root Bridge of Nongriat is an extraordinary marvel of indigenous bio-engineering. Over decades, Khasi elders carefully guide aerial roots of Indian rubber fig trees (Ficus elastica) across fast-flowing monsoon streams using hollowed betel-nut trunks until they intertwine into living bridges that grow stronger every year.',
    highlights: [
      'UNESCO Tentative List: Jingkieng Jri Living Root Bridge Cultural Landscapes',
      'Two stacked living bridges spanning clear turquoise forest pools',
      'Scenic descent of ~3,500 stone steps from Tyrna village through subtropical rainforest',
      'Sustained entirely by Khasi village community conservation',
    ],
    historicalSignificance: {
      summary:
        'Root-bridge cultivation has been practiced by Khasi and Jaintia communities for centuries to cross raging monsoon rivers where timber bridges quickly rot.',
      architecture:
        'Living braided Ficus elastica root structures anchored into opposing riverbanks.',
      culturalImportance:
        'Global symbol of regenerative indigenous engineering.',
      heritageStatus: 'UNESCO World Heritage Tentative List (Jingkieng Jri)',
    },
    bestTimeToVisit: {
      summary: 'October to April brings manageable trail grip and crystalline emerald streams.',
      recommendedSeasons: ['Autumn', 'Winter', 'Spring'],
      summer: 'March to May is warm and humid along the stepped hike; start early.',
      monsoon: 'June to September delivers dramatic rushing rivers, but stone steps become very slippery.',
      winter: 'November to February offers cool hiking weather and crystal-clear turquoise pools.',
    },
    visitorInfo: {
      address: 'Nongriat Village (via Tyrna Trailhead), East Khasi Hills, Meghalaya 793108',
      entryFee: 'Nominal village maintenance & camera fees collected locally at Nongriat',
      timings: 'Daylight hiking hours (start from Tyrna before 9:00 AM to allow comfortable return)',
      recommendedDuration: '5 to 6 hours round-trip hike from Tyrna',
      accessibility: 'Strenuous trek involving ~3,500 steep stone steps each way; good physical fitness and grip footwear required',
      officialWebsite: 'https://www.meghalayatourism.in/',
    },
    coordinates: { lat: 25.2512, lng: 91.6716, isVerified: true },
    heroImage: {
      url: wm('Living_root_bridges,_Nongriat_village,_Meghalaya2.jpg', 1200),
      alt: 'Double-Decker Living Root Bridge woven from Ficus roots in Nongriat, Meghalaya',
      caption: 'Double-Decker Living Root Bridge in Nongriat',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Living_root_bridges,_Nongriat_village,_Meghalaya2.jpg', 1200), alt: 'Nongriat Double Decker Root Bridge', caption: 'Living Ficus elastica root bridge' },
    ],
    nearbyItems: [
      { name: 'Nohkalikai Falls', slug: 'nohkalikai-falls', cityOrArea: 'Sohra, Meghalaya', approximateDistanceKm: 15, imageUrl: wm('Nohkalikai_Falls_in_Meghalaya,_India.jpg', 600) },
    ],
    sources: [
      { title: 'Jingkieng Jri — UNESCO Tentative List', organization: 'UNESCO', url: 'https://whc.unesco.org/en/tentativelists/6606/', sourceType: 'UNESCO' },
    ],
    isFeatured: false,
    isHiddenGem: true,
    verificationStatus: 'published',
  },
  {
    name: 'Pangong Tso & Leh Palace Heritage',
    slug: 'pangong-tso',
    stateSlug: 'ladakh',
    citySlug: 'leh',
    categorySlugs: ['lakes-waterfalls', 'nature-landscapes', 'adventure-activities'],
    destinationType: 'Lake & Waterfall',
    shortDescription:
      'High-altitude trans-Himalayan lake at ~4,225 meters famed for shifting sapphire, turquoise, and cobalt hues framed by stark arid peaks.',
    fullDescription:
      'Reached from Leh across the dramatic Chang La pass, Pangong Tso is an endorheic brackish mountain lake stretching over 130 km across the eastern Ladakh borderlands. Surrounded by barren mineral-rich mountains devoid of trees, the lake changes color continuously under the intense high-altitude Himalayan sun while hosting breeding bar-headed geese and Brahminy ducks in summer.',
    highlights: [
      'High-altitude Himalayan brackish lake at approximately 4,225 meters',
      'Scenic overland journey from Leh crossing Chang La mountain pass',
      'Shifting mineral-blue water reflections and pristine dark-sky stargazing',
      'Rich cultural pairing with historic Leh Palace and Thiksey Monastery',
    ],
    historicalSignificance: {
      summary:
        'Historic trans-Himalayan wetland basin along traditional Ladakhi nomadic Changpa pastoral routes.',
      architecture:
        'Nearby Leh Palace (17th century) reflects classic Tibetan-Ladakhi stone-and-mud-brick monastic palace construction.',
      culturalImportance:
        'Fragile high-altitude ecosystem requiring responsible zero-waste travel.',
      heritageStatus: 'Protected High-Altitude Wetland (Sensitive Border Area)',
    },
    bestTimeToVisit: {
      summary: 'May to September when high mountain passes are open and the lake is unfrozen.',
      recommendedSeasons: ['Summer', 'Autumn'],
      summer: 'June to August offers accessible roads, vibrant blue water, and cool daytime weather.',
      monsoon: 'Ladakh lies in a rain shadow with minimal monsoon rainfall, though approach highways can face rain.',
      winter: 'November to March freezes the lake solid with extreme sub-zero temperatures; suited only for experienced winter travelers.',
    },
    visitorInfo: {
      address: 'Spangmik Shoreline, Pangong Tso, Leh District, Ladakh 194201',
      entryFee: 'Mandatory Ladakh Environment Fee & Inner Line Permit required (apply online via official Leh Administration portal)',
      timings: 'Daytime highway crossing recommended; acclimatize in Leh for 48 hours beforehand',
      recommendedDuration: 'Full-day excursion or overnight stay from Leh (~155 km each way)',
      accessibility: 'High-altitude mountain road crossing Chang La (~5,360 m); carry oxygen awareness and warm windproof clothing',
      officialWebsite: 'https://leh.nic.in/tourism/',
    },
    coordinates: { lat: 33.7595, lng: 78.6674, isVerified: true },
    heroImage: {
      url: wm('Leh_Palace_2011.jpg', 1200),
      alt: 'Historic Leh Palace rising above Leh town on the route to Pangong Tso, Ladakh',
      caption: 'Leh Palace — gateway to Pangong Tso and high-altitude Ladakh',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Leh_Palace_2011.jpg', 1200), alt: 'Leh Palace Ladakh', caption: 'Seventeenth-century Leh Palace overlooking the Indus Valley' },
      { url: wm('ISS054-E-7809_-_View_of_Earth_(cropped).jpg', 1200), alt: 'Orbital view of turquoise Pangong Tso', caption: 'Dramatic turquoise expanse of Pangong Tso in the Himalayas' },
    ],
    nearbyItems: [
      { name: 'Dal Lake, Srinagar', slug: 'dal-lake', cityOrArea: 'Srinagar, J&K', approximateDistanceKm: 420, imageUrl: wm('Landscape_reflection_in_Dal_Lake,_Srinagar,_Kashmir,_India.jpg', 600) },
    ],
    sources: [
      { title: 'District Administration Leh — Official Tourism & Permits', organization: 'UT Administration of Ladakh', url: 'https://leh.nic.in/tourism/', sourceType: 'Government Portal' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'published',
  },

  // ===== 2 EDITORIAL WORKFLOW ENTRIES (pending_review & draft) FOR ADMIN VERIFICATION DEMO =====
  {
    name: 'City Palace, Udaipur',
    slug: 'city-palace-udaipur',
    stateSlug: 'rajasthan',
    citySlug: 'udaipur',
    categorySlugs: ['heritage-historical', 'museums-art-galleries'],
    destinationType: 'Fort & Palace',
    shortDescription:
      'Palatial granite-and-marble royal complex rising along the eastern bank of Lake Pichola, built over nearly four centuries by Mewar’s Maharanas.',
    fullDescription:
      'Initiated by Maharana Udai Singh II in 1559 CE, the City Palace of Udaipur is Rajasthan’s largest palace complex, integrating courtyards, peacock-mosaic alcoves (Mor Chowk), hanging gardens, and the City Palace Museum overlooking Lake Pichola.',
    highlights: [
      'Overlooks Lake Pichola and Jag Mandir island palace',
      'Mor Chowk glass mosaic peacocks and Zenana Mahal museum galleries',
    ],
    historicalSignificance: {
      summary: 'Begun in 1559 CE by Maharana Udai Singh II and expanded sequentially by 22 generations of Mewar rulers.',
      architecture: 'Fusion of Rajasthani Rajput and Mughal balconies, domes, and mirror-work interiors.',
      culturalImportance: 'Maintained by the Maharana of Mewar Charitable Foundation.',
      heritageStatus: 'Royal Heritage Palace & Museum',
    },
    bestTimeToVisit: {
      summary: 'September to March for pleasant lake breezes.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'Hot midday temperatures; morning visits recommended.',
      monsoon: 'Lake Pichola fills up and surrounding Aravalli hills turn green.',
      winter: 'Ideal mild sunshine throughout the day.',
    },
    visitorInfo: {
      address: 'Old City, Udaipur, Rajasthan 313001',
      entryFee: 'Ticketed entry (verify latest tariff on Maharana of Mewar Charitable Foundation portal)',
      timings: 'Information pending editorial verification',
      recommendedDuration: '2 to 3 hours',
      accessibility: 'Multiple stairways inside historic courtyards',
      officialWebsite: 'https://www.tourism.rajasthan.gov.in/',
    },
    coordinates: { lat: 24.5764, lng: 73.6835, isVerified: true },
    heroImage: {
      url: wm('Udaipur_City_Palace.jpg', 1200),
      alt: 'City Palace overlooking Lake Pichola in Udaipur, Rajasthan',
      caption: 'City Palace overlooking Lake Pichola',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Udaipur_City_Palace.jpg', 1200), alt: 'Udaipur City Palace facade', caption: 'Lakeside elevation of Udaipur City Palace' },
    ],
    nearbyItems: [],
    sources: [
      { title: 'Rajasthan Tourism — Udaipur', organization: 'Rajasthan Tourism', url: 'https://www.tourism.rajasthan.gov.in/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'pending_review',
  },
  {
    name: 'Jaisalmer Fort (Sonar Quila)',
    slug: 'jaisalmer-fort',
    stateSlug: 'rajasthan',
    citySlug: 'jaisalmer',
    categorySlugs: ['heritage-historical'],
    destinationType: 'Fort & Palace',
    shortDescription:
      'UNESCO World Heritage golden-sandstone living hill fort rising from Trikuta Hill in the Thar Desert, housing ancient Jain temples and residential lanes.',
    fullDescription:
      'Constructed in 1156 CE by Rawal Jaisal, Sonar Quila stands as one of the very few living fortified cities in the world, with intricately carved sandstone Jain temples, royal palaces, and historic residences nestled within 99 bastions.',
    highlights: [
      'UNESCO World Heritage Site (Hill Forts of Rajasthan, 2013)',
      '12th–15th century intricately sculpted yellow sandstone Jain temples',
    ],
    historicalSignificance: {
      summary: 'Founded in 1156 CE by Bhati Rajput ruler Rawal Jaisal on Trikuta Hill.',
      architecture: 'Dry-fitted yellow Jurassic sandstone ramparts glowing honey-gold at sunset.',
      culturalImportance: 'Living heritage citadel facing active conservation efforts.',
      heritageStatus: 'UNESCO World Heritage Site (2013)',
    },
    bestTimeToVisit: {
      summary: 'November to February for cool desert days.',
      recommendedSeasons: ['Winter'],
      summer: 'Extreme Thar Desert heat; avoid midday exploration.',
      monsoon: 'Minimal rainfall; humid evenings.',
      winter: 'Clear skies and crisp desert air.',
    },
    visitorInfo: {
      address: 'Fort Rd, Amar Sagar Pol, Jaisalmer, Rajasthan 345001',
      entryFee: 'Open access to fort lanes; separate tickets apply to Fort Palace Museum & Jain temples',
      timings: 'Information pending final verification',
      recommendedDuration: '2 to 3 hours',
      accessibility: 'Sloped cobbled pathways through four fortified gates',
      officialWebsite: 'https://www.tourism.rajasthan.gov.in/',
    },
    coordinates: { lat: 26.9124, lng: 70.9126, isVerified: true },
    heroImage: {
      url: wm('Jaisalmer_forteresse.jpg', 1200),
      alt: 'Honey-colored sandstone bastions of Jaisalmer Fort in Rajasthan',
      caption: 'Trikuta Hill ramparts of Jaisalmer Fort',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Jaisalmer_forteresse.jpg', 1200), alt: 'Jaisalmer Fort skyline', caption: 'Golden sandstone bastions of Sonar Quila' },
    ],
    nearbyItems: [],
    sources: [
      { title: 'Hill Forts of Rajasthan — UNESCO', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/247/', sourceType: 'UNESCO' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'draft',
  },
];
