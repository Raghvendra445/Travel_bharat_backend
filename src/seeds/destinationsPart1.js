import { wm } from './regionsAndCategories.js';

export const DESTINATIONS_PART_1 = [
  {
    name: 'Taj Mahal',
    slug: 'taj-mahal',
    stateSlug: 'uttar-pradesh',
    citySlug: 'agra',
    categorySlugs: ['heritage-historical'],
    destinationType: 'Monument',
    shortDescription:
      'Ivory-white marble mausoleum on the southern bank of the Yamuna River, commissioned in 1632 by Mughal Emperor Shah Jahan and inscribed as a UNESCO World Heritage Site.',
    fullDescription:
      'Widely regarded as the finest achievement of Mughal architecture, the Taj Mahal harmoniously blends Persian, Islamic, and Indian artistic traditions. Set within a symmetrical charbagh (four-part garden) bordered by a red sandstone mosque and jawab, the central mausoleum features translucent Makrana marble inlaid with semi-precious stones (pietra dura) and calligraphic bands that subtly shift hue from dawn to dusk.',
    highlights: [
      'UNESCO World Heritage Site inscribed in 1983',
      'Intricate Parchin Kari (pietra dura) floral inlay on Makrana marble',
      'Four freestanding minarets engineered with a slight outward tilt',
      'Symmetrical charbagh gardens with reflecting pools along the Yamuna River',
    ],
    historicalSignificance: {
      summary:
        'Commissioned by Emperor Shah Jahan in memory of Empress Mumtaz Mahal, construction of the main mausoleum began in 1632 CE and the wider complex was completed around 1653 CE.',
      architecture:
        'Designed under chief architect Ustad Ahmad Lahauri, featuring an onion-shaped double dome (~35 m high), pishtaq arched portals, and optical-illusion Koranic calligraphy.',
      culturalImportance:
        'Protected and maintained by the Archaeological Survey of India (ASI) as one of India’s premier cultural monuments.',
      heritageStatus: 'UNESCO World Heritage Site (1983) & ASI Protected Monument',
    },
    bestTimeToVisit: {
      summary: 'October to March offers comfortable daytime temperatures and crisp sunrise light.',
      recommendedSeasons: ['Winter', 'Autumn', 'Spring'],
      summer: 'April to June is very hot (often above 40°C); sunrise entry is strongly recommended.',
      monsoon: 'July to September brings humid weather and dramatic clouds over the Yamuna with lighter crowds.',
      winter: 'November to February is pleasant during midday; early mornings in December–January can be foggy.',
    },
    visitorInfo: {
      address: 'Dharmapuri, Forest Colony, Tajganj, Agra, Uttar Pradesh 282001',
      entryFee: 'Ticketed by ASI (separate Indian, SAARC/BIMSTEC, Foreign & optional mausoleum entry fees — verify current tariff on official ASI/Taj Mahal portal)',
      timings: 'Opens 30 minutes before sunrise and closes 30 minutes before sunset; closed every Friday for general visitors',
      recommendedDuration: '2 to 3 hours',
      accessibility: 'Wheelchair ramps available from East and West gates up to the main garden platform; battery-operated shuttles connect parking areas to entry gates',
      officialWebsite: 'https://www.tajmahal.gov.in/',
    },
    coordinates: { lat: 27.1751, lng: 78.0421, isVerified: true },
    heroImage: {
      url: wm('Taj_Mahal,_Agra,_India_edit3.jpg', 1200),
      alt: 'Taj Mahal marble mausoleum reflected in the central charbagh water channel, Agra',
      caption: 'Taj Mahal framed by its charbagh reflecting pool',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Taj_Mahal,_Agra,_India_edit3.jpg', 1200), alt: 'Taj Mahal front elevation with garden channel', caption: 'Symmetrical front elevation from the garden axis' },
      { url: wm('Taj_Mahal_(Edited).jpeg', 1200), alt: 'Taj Mahal marble dome against clear sky', caption: 'Central double dome and four flanking minarets' },
    ],
    nearbyItems: [
      { name: 'Agra Fort', cityOrArea: 'Agra', approximateDistanceKm: 2.5, imageUrl: wm('Delhi_fort.jpg', 600) },
      { name: 'Mehtab Bagh', cityOrArea: 'Across Yamuna River, Agra', approximateDistanceKm: 8, imageUrl: wm('Taj_Mahal_(Edited).jpeg', 600) },
    ],
    sources: [
      { title: 'Taj Mahal — Official ASI & UP Tourism Portal', organization: 'Archaeological Survey of India', url: 'https://www.tajmahal.gov.in/', sourceType: 'ASI' },
      { title: 'Taj Mahal — UNESCO World Heritage Centre', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/252/', sourceType: 'UNESCO' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Mehrangarh Fort',
    slug: 'mehrangarh-fort',
    stateSlug: 'rajasthan',
    citySlug: 'jodhpur',
    categorySlugs: ['heritage-historical', 'museums-art-galleries'],
    destinationType: 'Fort & Palace',
    shortDescription:
      'Monumental 15th-century Marwar citadel rising ~125 meters above Jodhpur’s Blue City, housing carved sandstone palaces and one of Rajasthan’s finest heritage museums.',
    fullDescription:
      'Constructed atop the perpendicular rocky hill of Bhakurcheeria, Mehrangarh Fort dominates the skyline of Jodhpur with massive stone ramparts up to 36 meters high. Within its seven historic gates lie exquisitely latticed courtyards including Phool Mahal (Palace of Flowers), Sheesh Mahal (Mirror Palace), and Moti Mahal, alongside the Mehrangarh Museum showcasing royal palanquins, miniature paintings, arms, and textiles.',
    highlights: [
      'Founded in 1459 CE by Rao Jodha, founder of Jodhpur',
      'Panoramic vistas over Jodhpur’s indigo-painted historic old city',
      'Intricately carved red sandstone jharokhas (overhanging balconies)',
      'Well-curated Mehrangarh Museum Trust galleries & Rao Jodha Desert Rock Park',
    ],
    historicalSignificance: {
      summary:
        'Laid in 1459 CE by Rao Jodha of the Rathore dynasty when he shifted the Marwar capital from Mandore to the defensible rocky bluff of Jodhpur.',
      architecture:
        'Built across five centuries in Marwar Rajput sandstone architecture with Mughal-influenced floral murals, latticed screens (jalis), and defensive bent entrances.',
      culturalImportance:
        'Managed by the Mehrangarh Museum Trust and recognized for heritage conservation and folk music preservation.',
      heritageStatus: 'Protected Royal Heritage Monument & Museum',
    },
    bestTimeToVisit: {
      summary: 'October to March brings mild winter sun ideal for walking the ramparts.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to June is intensely hot; visit right at opening hours and carry water.',
      monsoon: 'July to September brings occasional refreshing showers and greener Aravalli-desert vistas.',
      winter: 'November to February is peak season with clear skies and pleasant daytime warmth.',
    },
    visitorInfo: {
      address: 'Fort Rd, Sodagaran Mohalla, Jodhpur, Rajasthan 342006',
      entryFee: 'Ticketed entry (museum & optional elevator/audio guide fees — verify latest rates on official Mehrangarh Museum Trust website)',
      timings: 'Typically open daily 9:00 AM to 5:00 PM; verify holiday hours on official website',
      recommendedDuration: '2.5 to 4 hours',
      accessibility: 'Paid elevator service assists visitors from near Jai Pol to the upper palace ramparts; inner courtyards include uneven stone steps',
      officialWebsite: 'https://www.mehrangarh.org/',
    },
    coordinates: { lat: 26.2979, lng: 73.0185, isVerified: true },
    heroImage: {
      url: wm('Mehrangarh_Fort.jpg', 1200),
      alt: 'Mehrangarh Fort towering above Jodhpur, Rajasthan',
      caption: 'Mehrangarh Fort walls perched above the Blue City',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Mehrangarh_Fort.jpg', 1200), alt: 'Mehrangarh Fort ramparts from below', caption: 'Towering sandstone bastions of Mehrangarh' },
      { url: wm('Mehrangarh_Fort_sanhita.jpg', 1200), alt: 'Mehrangarh Fort panoramic skyline view', caption: 'Panoramic view of Mehrangarh Fort and Jodhpur' },
    ],
    nearbyItems: [
      { name: 'Jaswant Thada', cityOrArea: 'Jodhpur', approximateDistanceKm: 1.2, imageUrl: wm('Mehrangarh_Fort_sanhita.jpg', 600) },
      { name: 'Hawa Mahal', slug: 'hawa-mahal', cityOrArea: 'Jaipur (Rajasthan)', approximateDistanceKm: 335, imageUrl: wm('Hawa_Mahal_Jaipur.jpg', 600) },
    ],
    sources: [
      { title: 'Mehrangarh Museum Trust Official Portal', organization: 'Mehrangarh Museum Trust', url: 'https://www.mehrangarh.org/', sourceType: 'Official Tourism' },
      { title: 'Rajasthan Tourism — Jodhpur Heritage', organization: 'Department of Tourism, Rajasthan', url: 'https://www.tourism.rajasthan.gov.in/jodhpur.html', sourceType: 'Official Tourism' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Hawa Mahal',
    slug: 'hawa-mahal',
    stateSlug: 'rajasthan',
    citySlug: 'jaipur',
    categorySlugs: ['heritage-historical'],
    destinationType: 'Fort & Palace',
    shortDescription:
      'Five-storey pink sandstone honeycomb facade built in 1799 with 953 sculpted jharokha lattice windows engineered for passive desert cooling.',
    fullDescription:
      'Constructed as an extension of Jaipur’s City Palace by Maharaja Sawai Pratap Singh, Hawa Mahal (Palace of Winds) stands as Jaipur’s most recognizable architectural emblem. Its pyramidal facade resembles Krishna’s crown and uses the Venturi effect through hundreds of miniature casements so cool breezes circulate through its galleries during Rajasthan’s summers.',
    highlights: [
      '953 delicately carved sandstone jharokha windows',
      'Built in 1799 CE by architect Lal Chand Ustad',
      'Natural passive-cooling airflow design using narrow stone lattices',
      'Elevated views of Jantar Mantar, Sireh Deori Bazaar, and Nahargarh Fort',
    ],
    historicalSignificance: {
      summary:
        'Commissioned in 1799 by Maharaja Sawai Pratap Singh to allow royal court women to observe daily street life and royal processions unseen from outside.',
      architecture:
        'Five-storey red and pink sandstone structure without traditional staircases to upper levels — connected instead by gentle ramps.',
      culturalImportance:
        'Core landmark within the UNESCO-inscribed Jaipur Walled City.',
      heritageStatus: 'State Protected Monument (Dept. of Archaeology & Museums, Rajasthan)',
    },
    bestTimeToVisit: {
      summary: 'October to March; visit early morning when rising sunlight illuminates the east-facing facade.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to June is hot in the afternoon; early morning photography offers crisp light and cooler air.',
      monsoon: 'July to September brings mild showers that deepen the terracotta-pink tones of the sandstone.',
      winter: 'November to February offers pleasant sightseeing all day.',
    },
    visitorInfo: {
      address: 'Hawa Mahal Rd, Badi Choupad, J.D.A. Market, Pink City, Jaipur, Rajasthan 302002',
      entryFee: 'Ticketed entry (single or composite Jaipur monument ticket — verify latest rates on Rajasthan Tourism portal)',
      timings: 'Typically open daily 9:00 AM to 5:00 PM; verify current hours locally',
      recommendedDuration: '1 to 1.5 hours',
      accessibility: 'Entry is from the rear courtyard; upper storeys are accessed via sloped corridors and narrow passages',
      officialWebsite: 'https://www.tourism.rajasthan.gov.in/',
    },
    coordinates: { lat: 26.9239, lng: 75.8267, isVerified: true },
    heroImage: {
      url: wm('East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg', 1200),
      alt: 'East sandstone facade of Hawa Mahal in Jaipur, Rajasthan',
      caption: 'Iconic five-storey east facade of Hawa Mahal',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg', 1200), alt: 'Hawa Mahal facade from Sireh Deori Bazaar', caption: 'Honeycomb jharokha facade illuminated by morning sun' },
      { url: wm('Hawa_Mahal_Jaipur.jpg', 1200), alt: 'Close view of Hawa Mahal sandstone architecture', caption: 'Detailed latticework and chhatri pavilions' },
    ],
    nearbyItems: [
      { name: 'Amber Fort', slug: 'amber-fort', cityOrArea: 'Amer, Jaipur', approximateDistanceKm: 9, imageUrl: wm('20191219_Fort_Amber,_Amer,_Jaipur_0955_9481.jpg', 600) },
    ],
    sources: [
      { title: 'Rajasthan Tourism — Hawa Mahal', organization: 'Department of Tourism, Rajasthan', url: 'https://www.tourism.rajasthan.gov.in/jaipur.html', sourceType: 'Official Tourism' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Amber Fort (Amer Fort)',
    slug: 'amber-fort',
    stateSlug: 'rajasthan',
    citySlug: 'jaipur',
    categorySlugs: ['heritage-historical'],
    destinationType: 'Fort & Palace',
    shortDescription:
      'UNESCO World Heritage hilltop palace-fortress overlooking Maota Lake, famous for the mirror-inlaid Sheesh Mahal and grand Rajput-Mughal courtyards.',
    fullDescription:
      'Set on a forested ridge in Amer roughly 11 km from central Jaipur, Amber Fort served as the former capital of the Kachwaha Rajputs before Jaipur was founded. Its four terraced courtyards — Jaleb Chowk, Diwan-i-Aam, Ganesh Pol, and the opulent Sheesh Mahal (Mirror Palace) — showcase extraordinary frescoes, marble latticework, and engineered rainwater channels.',
    highlights: [
      'Part of the UNESCO Hill Forts of Rajasthan serial World Heritage Site (2013)',
      'Sheesh Mahal encrusted with thousands of convex glass mirrors',
      'Painted Ganesh Pol ceremonial gateway',
      'Scenic reflections in Maota Lake below the hillside ramparts',
    ],
    historicalSignificance: {
      summary:
        'Constructed beginning in 1592 CE by Raja Man Singh I and expanded by Mirza Raja Jai Singh I and Sawai Jai Singh II.',
      architecture:
        'Blends red sandstone and white marble Rajput fortification with refined Mughal floral stucco and fresco decoration.',
      culturalImportance:
        'Iconic centerpiece of Jaipur’s royal lineage alongside neighboring Jaigarh Fort.',
      heritageStatus: 'UNESCO World Heritage Site (Hill Forts of Rajasthan, 2013)',
    },
    bestTimeToVisit: {
      summary: 'October to March is ideal; arrive early in the morning to enjoy the courtyards peacefully.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to June is hot on open stone courtyards; morning or evening light-and-sound visits are preferable.',
      monsoon: 'July to September turns the surrounding Aravalli hills lush green and fills Maota Lake.',
      winter: 'November to February brings cool sunshine and clear hilltop views.',
    },
    visitorInfo: {
      address: 'Devisinghpura, Amer, Jaipur, Rajasthan 302001',
      entryFee: 'Ticketed entry (verify latest rates via Rajasthan Archaeology / Tourism portal)',
      timings: 'Typically open daily 8:00 AM to 5:30 PM; verify evening light-show schedule locally',
      recommendedDuration: '2.5 to 3.5 hours',
      accessibility: 'Steep stone ramp leads up to Suraj Pol; authorized jeeps operate up to the courtyard gate',
      officialWebsite: 'https://www.tourism.rajasthan.gov.in/',
    },
    coordinates: { lat: 26.9855, lng: 75.8513, isVerified: true },
    heroImage: {
      url: wm('20191219_Fort_Amber,_Amer,_Jaipur_0955_9481.jpg', 1200),
      alt: 'Amber Fort palace complex overlooking Maota Lake near Jaipur',
      caption: 'Amber Fort ramparts rising above Maota Lake',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('20191219_Fort_Amber,_Amer,_Jaipur_0955_9481.jpg', 1200), alt: 'Amber Fort hillside facade', caption: 'Hilltop sandstone and marble facade of Amber Fort' },
    ],
    nearbyItems: [
      { name: 'Hawa Mahal', slug: 'hawa-mahal', cityOrArea: 'Jaipur', approximateDistanceKm: 9, imageUrl: wm('Hawa_Mahal_Jaipur.jpg', 600) },
    ],
    sources: [
      { title: 'Hill Forts of Rajasthan — UNESCO', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/247/', sourceType: 'UNESCO' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Group of Monuments at Hampi',
    slug: 'hampi-monuments',
    stateSlug: 'karnataka',
    citySlug: 'hampi',
    categorySlugs: ['heritage-historical', 'religious-spiritual'],
    destinationType: 'Archaeological Site',
    shortDescription:
      'UNESCO World Heritage ruins of the 14th-century Vijayanagara imperial capital spread across surreal granite boulder hills beside the Tungabhadra River.',
    fullDescription:
      'Once one of the richest and largest cities in the medieval world, Hampi preserves over 1,600 Dravidian stone temples, pillared bazaar streets, royal elephant stables, stepped water tanks, and monolithic sculptures. Highlights include the iconic Stone Chariot and musical pillars of Vittala Temple, the living Virupaksha Temple, and panoramic sunrises from Matanga Hill.',
    highlights: [
      'UNESCO World Heritage Site inscribed in 1986',
      'Iconic Garuda Stone Chariot at the Vittala Temple complex',
      'Active 7th-century-origin Virupaksha Temple along the Tungabhadra',
      'Dramatic Deccan granite boulder landscape and ancient stepped Pushkarinis',
    ],
    historicalSignificance: {
      summary:
        'Capital of the Vijayanagara Empire from 1336 to 1565 CE under rulers including Krishnadevaraya, chronicled by visiting Persian and Portuguese travelers.',
      architecture:
        'Exemplifies Vijayanagara Dravidian temple architecture combined with Indo-Islamic vaulted elements in royal structures such as Lotus Mahal and Elephant Stables.',
      culturalImportance:
        'Protected by the Archaeological Survey of India and Hampi World Heritage Area Management Authority.',
      heritageStatus: 'UNESCO World Heritage Site (1986)',
    },
    bestTimeToVisit: {
      summary: 'October to February offers mild temperatures for exploring the open-air ruins.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'March to June is intensely hot among the granite boulders; explore only at dawn and late afternoon.',
      monsoon: 'July to September brings swollen river waters and green fields between dark granite outcrops.',
      winter: 'November to February provides crisp mornings ideal for cycling and temple trails.',
    },
    visitorInfo: {
      address: 'Hampi, Vijayanagara District, Karnataka 583239',
      entryFee: 'Open access to many ruins; ASI ticket applies to Vittala Temple, Zenana Enclosure, and Archaeological Museum (verify current ASI tariff)',
      timings: 'ASI ticketed monuments generally open 6:00 AM to 6:00 PM; verify locally',
      recommendedDuration: '2 full days recommended',
      accessibility: 'Battery-operated shuttles connect parking to Vittala Temple; boulder terrain requires sturdy footwear',
      officialWebsite: 'https://www.karnatakatourism.org/',
    },
    coordinates: { lat: 15.335, lng: 76.46, isVerified: true },
    heroImage: {
      url: wm('Stone_chariot,_Hampi.jpg', 1200),
      alt: 'Carved Stone Chariot at Vittala Temple in Hampi, Karnataka',
      caption: 'The carved granite Stone Chariot at Vittala Temple',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Stone_chariot,_Hampi.jpg', 1200), alt: 'Stone Chariot of Hampi', caption: 'Vittala Temple Stone Chariot' },
      { url: wm('Wide_angle_of_Galigopuram_of_Virupaksha_Temple,_Hampi_(04)_(cropped).jpg', 1200), alt: 'Virupaksha Temple gopuram in Hampi', caption: 'Eastern gopuram of Virupaksha Temple' },
    ],
    nearbyItems: [
      { name: 'Mysore Palace', slug: 'mysore-palace', cityOrArea: 'Mysuru, Karnataka', approximateDistanceKm: 390, imageUrl: wm('Mysore_Palace_Morning.jpg', 600) },
    ],
    sources: [
      { title: 'Group of Monuments at Hampi — UNESCO', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/241/', sourceType: 'UNESCO' },
      { title: 'Karnataka Tourism — Hampi Guide', organization: 'Karnataka Tourism', url: 'https://www.karnatakatourism.org/', sourceType: 'Official Tourism' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Varanasi Ghats',
    slug: 'varanasi-ghats',
    stateSlug: 'uttar-pradesh',
    citySlug: 'varanasi',
    categorySlugs: ['religious-spiritual', 'cultural-traditional'],
    destinationType: 'Temple & Shrine',
    shortDescription:
      'Over 80 historic stone riverfront steps curving along the western bank of the Ganges, embodying millennia of devotion, sunrise rituals, and classical culture.',
    fullDescription:
      'Stretching roughly 6.5 kilometers from Assi Ghat in the south to Adi Keshav Ghat in the north, the ghats of Varanasi form one of the world’s most atmospheric cultural landscapes. Morning wooden rowboats glide past sandstone palaces, pilgrims performing dawn ablutions, and resonant chants, culminating every dusk in the ceremonial Ganga Aarti at Dashashwamedh Ghat.',
    highlights: [
      'Over 80 interconnected riverfront ghats built mostly in the 18th–19th centuries',
      'Subah-e-Banaras sunrise cultural programs at Assi Ghat',
      'Evening Ganga Aarti ceremonies along Dashashwamedh Ghat',
      'Historic riverfront architecture from Maratha, Rajput, and Nepalese patrons',
    ],
    historicalSignificance: {
      summary:
        'Varanasi (Kashi) is among the oldest continuously inhabited cities globally; most stone ghats standing today were constructed or rebuilt during the 18th-century Maratha patronage.',
      architecture:
        'Stepped sandstone embankments backed by fortified havelis, domed riverside shrines, and stone pavilions engineered to withstand seasonal monsoon floods.',
      culturalImportance:
        'Central pilgrimage landscape in Hinduism and cradle of the Banaras Gharana of music.',
      heritageStatus: 'Listed on India’s UNESCO World Heritage Tentative List (Iconic Riverfront of Historic Kashi)',
    },
    bestTimeToVisit: {
      summary: 'October to March brings cool river breezes and Dev Deepawali illuminations (Kartik Purnima).',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to June is very hot by midday; dawn boat rides remain comfortable.',
      monsoon: 'July to September sees high Ganges water levels that submerge lower ghat steps and pause boat rides.',
      winter: 'November to February offers misty sunrises and pleasant evening walks.',
    },
    visitorInfo: {
      address: 'Dashashwamedh & Assi Ghat Riverfront, Varanasi, Uttar Pradesh 221001',
      entryFee: 'Free public access to the ghats (boat rides are optional and priced locally)',
      timings: 'Open 24 hours; sunrise boat rides (~5:30 AM) and evening Ganga Aarti (~6:30–7:00 PM seasonally)',
      recommendedDuration: 'Half day to 2 days',
      accessibility: 'Stone steps descend steeply toward the river; Assi Ghat offers more gradual paved access',
      officialWebsite: 'https://uptourism.gov.in/',
    },
    coordinates: { lat: 25.3068, lng: 83.0104, isVerified: true },
    heroImage: {
      url: wm('Ghats_of_Ganga,_Varanasi,_Banaras.jpg', 1200),
      alt: 'Historic riverfront ghats along the Ganges in Varanasi, Uttar Pradesh',
      caption: 'Crescent riverfront skyline of the Varanasi Ghats',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Ghats_of_Ganga,_Varanasi,_Banaras.jpg', 1200), alt: 'Varanasi Ghats along River Ganges', caption: 'Sandstone riverfront palaces and steps along the Ganges' },
    ],
    nearbyItems: [
      { name: 'Sarnath Archaeological Site', cityOrArea: 'Varanasi', approximateDistanceKm: 10, imageUrl: wm('Mahabodhitemple.jpg', 600) },
    ],
    sources: [
      { title: 'UP Tourism — Varanasi Heritage', organization: 'Uttar Pradesh Tourism', url: 'https://uptourism.gov.in/', sourceType: 'Official Tourism' },
      { title: 'Iconic Riverfront of Kashi — UNESCO Tentative List', organization: 'UNESCO', url: 'https://whc.unesco.org/en/tentativelists/6526/', sourceType: 'UNESCO' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Alleppey Backwaters',
    slug: 'alleppey-backwaters',
    stateSlug: 'kerala',
    citySlug: 'alappuzha',
    categorySlugs: ['nature-landscapes', 'lakes-waterfalls'],
    destinationType: 'Natural Wonder',
    shortDescription:
      'Interconnected network of palm-shaded brackish canals, Vembanad Lake, and below-sea-level Kuttanad paddy fields along Kerala’s Malabar Coast.',
    fullDescription:
      'Spanning lakes, estuaries, and narrow village canals in Kuttanad, the Alleppey (Alappuzha) Backwaters showcase one of India’s most distinctive human-and-water ecosystems. Traditional wooden Kettuvallam rice barges and small country canoes glide past emerald rice paddies cultivated below sea level, historic churches, toddy-tapping groves, and rich wetland birdlife.',
    highlights: [
      'Part of Vembanad-Kol Wetland — a Ramsar Wetland of International Importance',
      'Kuttanad below-sea-level farming heritage (FAO GIAHS site)',
      'Scenic small-canal canoe journeys and public ferry routes',
      'Home to the iconic Nehru Trophy Snake Boat Race (August)',
    ],
    historicalSignificance: {
      summary:
        'For centuries, these inland waterways functioned as Kerala’s primary cargo highways transporting coir, black pepper, and rice toward Alappuzha and Kochi ports.',
      architecture:
        'Traditional Kettuvallam boats are crafted using Anjili wood planks stitched together with coir ropes rather than iron nails.',
      culturalImportance:
        'Central to Kuttanad agrarian life and Kerala’s maritime folk heritage.',
      heritageStatus: 'Ramsar Wetland Ecosystem (Vembanad-Kol)',
    },
    bestTimeToVisit: {
      summary: 'September to March brings clear skies, calm waters, and moderate humidity.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to May is warm and humid; early morning canoe rides are most pleasant.',
      monsoon: 'June to August transforms the canals lush green and hosts the annual Vallam Kali boat races.',
      winter: 'November to February provides the most comfortable weather and migratory wetland birds.',
    },
    visitorInfo: {
      address: 'Finishing Point & Punnamada Lake, Alappuzha, Kerala 688013',
      entryFee: 'Public access to waterways is free; Kerala State Water Transport ferries charge nominal fares (verify schedules locally)',
      timings: 'Daytime waterways navigation typically operates between 6:00 AM and 6:00 PM',
      recommendedDuration: 'Half day to 1 full day',
      accessibility: 'Jetty boarding ramps vary by dock; main Finishing Point jetties offer paved approaches',
      officialWebsite: 'https://www.keralatourism.org/',
    },
    coordinates: { lat: 9.5004, lng: 76.3484, isVerified: true },
    heroImage: {
      url: wm('Alleppey_backwaters_in_Kerala.jpg', 1200),
      alt: 'Palm-lined waterways of Alleppey Backwaters in Kerala',
      caption: 'Tranquil backwater canals of Alappuzha',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Alleppey_backwaters_in_Kerala.jpg', 1200), alt: 'Alleppey Backwaters canal view', caption: 'Coconut groves framing the inland waterways' },
      { url: wm('Kerala_backwaters,_Vembanad_Lake,_India.jpg', 1200), alt: 'Vembanad Lake expanse in Kerala', caption: 'Open waters of Vembanad Lake' },
      { url: wm('Alappuzha_Boat_Beauty_W.jpg', 1200), alt: 'Traditional Kettuvallam boat on Alappuzha waters', caption: 'Traditional Kettuvallam timber vessel' },
    ],
    nearbyItems: [
      { name: 'Munnar Tea Hills', slug: 'munnar-tea-hills', cityOrArea: 'Idukki, Kerala', approximateDistanceKm: 170, imageUrl: wm('Munnar_tea_gardens.jpg', 600) },
    ],
    sources: [
      { title: 'Kerala Tourism — Alappuzha Backwaters', organization: 'Department of Tourism, Kerala', url: 'https://www.keralatourism.org/destination/alappuzha-backwaters/12', sourceType: 'Official Tourism' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Great Rann of Kutch',
    slug: 'great-rann-of-kutch',
    stateSlug: 'gujarat',
    citySlug: 'bhuj',
    categorySlugs: ['nature-landscapes', 'cultural-traditional'],
    destinationType: 'Natural Wonder',
    shortDescription:
      'Vast seasonal saline clay desert in Gujarat that crystallizes into a gleaming white salt plain each winter, celebrated under full moons and craft festivals.',
    fullDescription:
      'Spanning thousands of square kilometers across the Kutch district, the Great Rann transforms dramatically with the seasons — submerged under shallow brackish water during the monsoon and drying into hexagonal white salt crusts from November onward. Visitors combine sunset and moonrise walks at Dhordo with visits to nearby artisan villages preserving Rogan painting, Ajrakh printing, and Kutchi embroidery.',
    highlights: [
      'One of the largest salt deserts on Earth',
      'Surreal moonlit white salt horizons between November and February',
      'Proximity to master craft villages (Nirona, Bhujodi, Hodka)',
      'Adjacent Kutch Biosphere Reserve & migratory Greater Flamingos',
    ],
    historicalSignificance: {
      summary:
        'Geologically an ancient shallow arm of the Arabian Sea uplifted by tectonic activity, historically bordered by Indus Valley ports such as Dholavira.',
      architecture:
        'Surrounding Banni grasslands feature circular mud-and-mirrorwork Bhunga dwellings engineered for seismic resilience and desert cooling.',
      culturalImportance:
        'Heartland of Kutchi folk music, pastoral Maldhari heritage, and Gujarat’s celebrated textile crafts.',
      heritageStatus: 'Part of the Kutch Biosphere Reserve',
    },
    bestTimeToVisit: {
      summary: 'November to February when the salt marsh dries into a firm white crust.',
      recommendedSeasons: ['Winter'],
      summer: 'March to June brings extreme desert heat and dust winds; not recommended.',
      monsoon: 'July to October floods the salt flats; access to the White Rann viewing area is restricted.',
      winter: 'November to February offers crisp sunny days, chilly nights, and full-moon vistas.',
    },
    visitorInfo: {
      address: 'Dhordo White Rann Gateway, Bhuj Taluka, Kutch, Gujarat 370510',
      entryFee: 'Mandatory online/checkpoint entry permit required via official Gujarat Rann Permit portal (verify current fees & carry photo ID)',
      timings: 'Viewing area typically accessible from sunrise until late evening (extended on full-moon nights)',
      recommendedDuration: 'Half day to 2 days (with craft villages)',
      accessibility: 'Paved causeway leads to the salt-flat edge near Dhordo; bring sunglasses for intense glare',
      officialWebsite: 'https://www.gujarattourism.com/',
    },
    coordinates: { lat: 23.7337, lng: 69.8597, isVerified: true },
    heroImage: {
      url: wm('The_rann_of_kutch.jpg', 1200),
      alt: 'Expansive white salt crust of the Great Rann of Kutch, Gujarat',
      caption: 'White salt expanse of the Great Rann of Kutch',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('The_rann_of_kutch.jpg', 1200), alt: 'Great Rann of Kutch horizon', caption: 'Endless crystalline salt plain' },
      { url: wm('Rann_of_Kutch_-_White_Desert.jpg', 1200), alt: 'White Desert salt formations in Kutch', caption: 'Hexagonal salt textures in winter light' },
    ],
    nearbyItems: [
      { name: 'Dholavira Harappan City', slug: 'dholavira-harappan-city', cityOrArea: 'Khadir Bet, Kutch', approximateDistanceKm: 135, imageUrl: wm('DHOLAVIRA_SITE_(24).jpg', 600) },
    ],
    sources: [
      { title: 'Gujarat Tourism — Rann of Kutch', organization: 'Tourism Corporation of Gujarat', url: 'https://www.gujarattourism.com/', sourceType: 'Official Tourism' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Nohkalikai Falls',
    slug: 'nohkalikai-falls',
    stateSlug: 'meghalaya',
    citySlug: 'sohra-cherrapunji',
    categorySlugs: ['lakes-waterfalls', 'nature-landscapes'],
    destinationType: 'Lake & Waterfall',
    shortDescription:
      'India’s tallest plunge waterfall (~340 meters / 1,115 feet), plummeting straight down verdant Khasi cliffs near Sohra into a turquoise pool.',
    fullDescription:
      'Fed purely by rainwater gathered on the high Sohra (Cherrapunji) plateau, Nohkalikai Falls drops uninterrupted for roughly 340 meters down a sheer forested amphitheater. During monsoon months the cascade roars through swirling mist, while autumn and winter reveal a crystalline emerald-blue plunge pool framed by canyon walls.',
    highlights: [
      'Tallest plunge waterfall in India at approximately 340 meters',
      'Dramatic viewpoints perched atop the Khasi plateau rim',
      'Deep turquoise plunge pool visible during clearer post-monsoon skies',
      'Gateway to Sohra’s canyon ecosystems and living root bridge valleys',
    ],
    historicalSignificance: {
      summary:
        'Named after Ka Likai in Khasi oral folklore, reflecting the deep cultural link between Khasi storytelling and the plateau landscape.',
      architecture:
        'Natural limestone-and-sandstone cliff escarpment shaped by millennia of extreme monsoon precipitation.',
      culturalImportance:
        'One of Northeast India’s signature natural landmarks managed with local Khasi community stewardship.',
      heritageStatus: 'Natural Geological & Ecological Landmark',
    },
    bestTimeToVisit: {
      summary: 'October to December for clear cliff visibility and strong water flow; June to September for dramatic monsoon volume.',
      recommendedSeasons: ['Autumn', 'Winter', 'Monsoon'],
      summer: 'March to May has reduced water flow before early pre-monsoon showers arrive.',
      monsoon: 'June to September delivers thunderous cascades, though heavy mist frequently blankets the viewpoint.',
      winter: 'November to February brings clear skies, crisp air, and vivid emerald pool colors.',
    },
    visitorInfo: {
      address: 'Nohkalikai Falls Road, Sohra (Cherrapunji), East Khasi Hills, Meghalaya 793108',
      entryFee: 'Nominal local viewpoint & parking fee collected at gate (verify locally)',
      timings: 'Daylight hours (typically 8:00 AM to 5:00 PM)',
      recommendedDuration: '1 to 2 hours',
      accessibility: 'Paved viewing gallery near parking area; stepped pathways descend to lower viewpoints',
      officialWebsite: 'https://www.meghalayatourism.in/',
    },
    coordinates: { lat: 25.2756, lng: 91.6866, isVerified: true },
    heroImage: {
      url: wm('Nohkalikai_Falls_in_Meghalaya,_India.jpg', 1200),
      alt: 'Nohkalikai Falls plunging down steep green cliffs in Meghalaya',
      caption: 'Nohkalikai Falls descending into its turquoise plunge pool',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Nohkalikai_Falls_in_Meghalaya,_India.jpg', 1200), alt: 'Nohkalikai Falls full cliff view', caption: 'Sheer 340-meter plunge down the Khasi escarpment' },
      { url: wm('NohKaLikai_Falls_V2_Wiki.jpg', 1200), alt: 'Nohkalikai Falls amidst misty clouds', caption: 'Waterfall emerging through plateau clouds' },
    ],
    nearbyItems: [
      { name: 'Double-Decker Living Root Bridge', slug: 'nongriat-living-root-bridge', cityOrArea: 'Nongriat, Sohra', approximateDistanceKm: 15, imageUrl: wm('Living_root_bridges,_Nongriat_village,_Meghalaya2.jpg', 600) },
    ],
    sources: [
      { title: 'Meghalaya Tourism — Sohra & Nohkalikai Falls', organization: 'Meghalaya Tourism', url: 'https://www.meghalayatourism.in/', sourceType: 'Official Tourism' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Radhanagar Beach',
    slug: 'radhanagar-beach',
    stateSlug: 'andaman-and-nicobar-islands',
    citySlug: 'swaraj-dweep',
    categorySlugs: ['beaches-coastal', 'nature-landscapes'],
    destinationType: 'Beach & Island',
    shortDescription:
      'Blue Flag-certified white-sand crescent shore on Swaraj Dweep (Havelock Island), bordered by ancient tropical rainforest and clear turquoise Andaman waters.',
    fullDescription:
      'Known locally as Beach No. 7, Radhanagar stretches over two kilometers along the western coast of Swaraj Dweep. Celebrated internationally for powder-soft sand, gentle clear swells, zero commercial beachfront clutter, and glowing Bay of Bengal sunsets, it holds the prestigious international Blue Flag eco-certification for water quality and environmental management.',
    highlights: [
      'Blue Flag eco-certified beach recognizing clean water and sustainable management',
      'Backed by towering coastal Mahua and Andaman rainforest trees',
      'Dramatic westward sunsets over the Andaman Sea',
      'Eco-friendly shaded seating, freshwater showers, and trained lifeguards',
    ],
    historicalSignificance: {
      summary:
        'Part of Ritchie’s Archipelago in the Andaman Sea, named Swaraj Dweep in 2018.',
      architecture:
        'Natural coral-sand shoreline bordered by intact tropical evergreen littoral forest.',
      culturalImportance:
        'Model destination for plastic-free sustainable coastal tourism in India.',
      heritageStatus: 'Blue Flag Certified Eco-Beach',
    },
    bestTimeToVisit: {
      summary: 'November to April brings calm seas, clear visibility, and gentle breezes.',
      recommendedSeasons: ['Winter', 'Spring'],
      summer: 'March to early May is warm with calm clear seas before monsoon winds build.',
      monsoon: 'May to October brings heavy island rainfall and rough surf; swimming may be restricted.',
      winter: 'November to February is ideal with mild tropical warmth and luminous sunsets.',
    },
    visitorInfo: {
      address: 'Beach No. 7, Swaraj Dweep (Havelock Island), South Andaman 744211',
      entryFee: 'Free beach entry (nominal charges may apply for lockers/changing rooms)',
      timings: 'Open during daylight hours; swimming is prohibited after sunset (~5:00 PM) for safety',
      recommendedDuration: '2 to 4 hours',
      accessibility: 'Paved walkway leads from parking to beach entrance; lifeguards stationed in designated swimming zones',
      officialWebsite: 'https://www.andamantourism.gov.in/',
    },
    coordinates: { lat: 11.9844, lng: 92.9516, isVerified: true },
    heroImage: {
      url: wm('Radhanagar_Beach,_Havelock_Island,_Andaman,_India.jpg', 1200),
      alt: 'White sands and turquoise waters of Radhanagar Beach on Swaraj Dweep, Andaman',
      caption: 'Radhanagar Beach framed by tropical forest',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Radhanagar_Beach,_Havelock_Island,_Andaman,_India.jpg', 1200), alt: 'Radhanagar Beach shoreline', caption: 'Pristine white sands and clear surf' },
      { url: wm('Radha_Nagar_beach,_Havelock_Island,_Andamn,_India-_Sun_set_view.jpg', 1200), alt: 'Sunset over Radhanagar Beach', caption: 'Golden twilight over the Andaman Sea' },
    ],
    nearbyItems: [
      { name: 'Cellular Jail National Memorial', cityOrArea: 'Sri Vijaya Puram (Port Blair)', approximateDistanceKm: 65, imageUrl: wm('Front_View_of_Cellular_Jail,_Port_Blair.JPG', 600) },
    ],
    sources: [
      { title: 'Andaman & Nicobar Tourism — Swaraj Dweep', organization: 'Directorate of Tourism, A&N Administration', url: 'https://www.andamantourism.gov.in/', sourceType: 'Official Tourism' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Dal Lake',
    slug: 'dal-lake',
    stateSlug: 'jammu-and-kashmir',
    citySlug: 'srinagar',
    categorySlugs: ['lakes-waterfalls', 'nature-landscapes', 'cultural-traditional'],
    destinationType: 'Lake & Waterfall',
    shortDescription:
      'Srinagar’s iconic Himalayan urban lake famed for wooden shikaras, floating vegetable gardens, Mughal waterfront pavilions, and snow-rimmed Zabarwan reflections.',
    fullDescription:
      'Known as the Jewel in the Crown of Kashmir, Dal Lake spans four interconnected basins flanked by the Zabarwan mountains and terraced Mughal gardens (Nishat and Shalimar Bagh). Life unfolds on the water — from dawn floating markets selling lotus stems and saffron to ornate cedarwood houseboats and serene willow-lined channels.',
    highlights: [
      'Iconic wooden Shikara rides across lily-lined inner waterways',
      'Historic floating vegetable gardens (Raad) cultivated on buoyant reed beds',
      'Panoramic views of the Zabarwan Range and Shankaracharya Hill',
      'Direct proximity to UNESCO-tentative Mughal Gardens (Shalimar, Nishat, Chashme Shahi)',
    ],
    historicalSignificance: {
      summary:
        'Mentioned in ancient Sanskrit chronicles including Kalhana’s Rajatarangini; Mughal emperors built terraced chinar gardens along its eastern shoreline in the 16th–17th centuries.',
      architecture:
        'Ornate hand-carved deodar cedar houseboats featuring Khatamband ceilings and traditional wooden shikaras.',
      culturalImportance:
        'Defining symbol of Kashmiri lake culture and wetland livelihoods.',
      heritageStatus: 'Protected Himalayan Urban Wetland',
    },
    bestTimeToVisit: {
      summary: 'April to October for blooming lotuses, mild summers, and golden autumn chinars; winter brings snowy vistas.',
      recommendedSeasons: ['Spring', 'Summer', 'Autumn'],
      summer: 'May to August offers lush lotus blossoms and pleasant mountain escape from India’s plains.',
      monsoon: 'July to August sees lighter showers than central India; misty mountain views.',
      winter: 'December to February is bitterly cold; parts of the lake occasionally freeze under snow.',
    },
    visitorInfo: {
      address: 'Boulevard Road, Srinagar, Jammu and Kashmir 190001',
      entryFee: 'Free shoreline promenade access; Shikara rides follow official J&K Tourism rate cards posted at ghats',
      timings: 'Accessible throughout the day; floating market operates around 5:00 AM – 7:00 AM',
      recommendedDuration: 'Half day to 2 days',
      accessibility: 'Flat lakeside Boulevard Road promenade; stepping into shikaras requires steady footing',
      officialWebsite: 'https://tourism.jk.gov.in/',
    },
    coordinates: { lat: 34.1106, lng: 74.8683, isVerified: true },
    heroImage: {
      url: wm('Landscape_reflection_in_Dal_Lake,_Srinagar,_Kashmir,_India.jpg', 1200),
      alt: 'Mirror reflections of Himalayan mountains on Dal Lake in Srinagar',
      caption: 'Still dawn reflections on Dal Lake, Srinagar',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Landscape_reflection_in_Dal_Lake,_Srinagar,_Kashmir,_India.jpg', 1200), alt: 'Dal Lake mountain reflections', caption: 'Calm reflections of the Zabarwan mountains' },
      { url: wm('Dal_Lake_Hazratbal_Srinagar.jpg', 1200), alt: 'Dal Lake view toward Hazratbal Shrine', caption: 'View across Dal Lake toward Hazratbal' },
    ],
    nearbyItems: [
      { name: 'Leh Palace & Pangong Route', slug: 'pangong-tso', cityOrArea: 'Ladakh', approximateDistanceKm: 420, imageUrl: wm('Leh_Palace_2011.jpg', 600) },
    ],
    sources: [
      { title: 'Jammu & Kashmir Tourism — Srinagar & Dal Lake', organization: 'J&K Tourism', url: 'https://tourism.jk.gov.in/', sourceType: 'Official Tourism' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Harmandir Sahib (Golden Temple)',
    slug: 'golden-temple-amritsar',
    stateSlug: 'punjab',
    citySlug: 'amritsar',
    categorySlugs: ['religious-spiritual', 'heritage-historical'],
    destinationType: 'Temple & Shrine',
    shortDescription:
      'Holiest shrine of Sikhism in Amritsar — a gilded marble sanctum rising from the serene Amrit Sarovar welcoming visitors of every background.',
    fullDescription:
      'Sri Harmandir Sahib (Darbar Sahib) embodies equality and humility through its four entrances facing all cardinal directions and its continuously running Guru Ka Langar community kitchen serving tens of thousands of free meals daily. Surrounded by the luminous marble Parikrama walkway, the gold-leafed sanctum reflects radiantly in the sacred Amrit Sarovar tank day and night.',
    highlights: [
      'Four symbolic doors welcoming people of all faiths and backgrounds',
      'World-renowned Guru Ka Langar community kitchen operating 24/7',
      'Exquisite marble inlay (pietra dura), gold leaf cladding, and continuous Gurbani Kirtan',
      'Includes the historic Akal Takht and Central Sikh Museum',
    ],
    historicalSignificance: {
      summary:
        'Amrit Sarovar was excavated under Guru Ram Das in 1577 CE; Guru Arjan Dev completed the sanctum in 1604 CE and installed the Adi Granth. Maharaja Ranjit Singh gilded the upper floors in gold foil in the early 19th century.',
      architecture:
        'Harmonious synthesis of Indian and Islamic architectural motifs set in the center of a square reflecting tank reached by a marble causeway.',
      culturalImportance:
        'Preeminent spiritual and humanitarian center of Sikhism worldwide.',
      heritageStatus: 'Protected Spiritual Heritage Complex (SGPC)',
    },
    bestTimeToVisit: {
      summary: 'October to March offers crisp air; early dawn Palki Sahib and dusk illumination are especially serene.',
      recommendedSeasons: ['Winter', 'Autumn', 'Spring'],
      summer: 'April to June is hot; marble walkways stay cooler at sunrise and after sunset.',
      monsoon: 'July to September brings dramatic cloud reflections in the Amrit Sarovar.',
      winter: 'November to February is comfortable all day with atmospheric morning mist.',
    },
    visitorInfo: {
      address: 'Golden Temple Rd, Atta Mandi, Katra Ahluwalia, Amritsar, Punjab 143006',
      entryFee: 'Free for all visitors',
      timings: 'Open 24 hours daily (sanctum rituals follow daily Maryada schedule)',
      recommendedDuration: '2 to 4 hours',
      accessibility: 'Head covering required and shoes must be deposited free at cloakrooms; wheelchair assistance available at entrances',
      officialWebsite: 'https://www.goldentempleamritsar.org/',
    },
    coordinates: { lat: 31.62, lng: 74.8765, isVerified: true },
    heroImage: {
      url: wm('The_Golden_Temple_of_Amrithsar_7.jpg', 1200),
      alt: 'Harmandir Sahib (Golden Temple) reflected in the sacred Amrit Sarovar in Amritsar',
      caption: 'Sri Harmandir Sahib gleaming above Amrit Sarovar',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('The_Golden_Temple_of_Amrithsar_7.jpg', 1200), alt: 'Golden Temple reflection', caption: 'Gilded sanctum reflected in the serene pool' },
    ],
    nearbyItems: [
      { name: 'Jallianwala Bagh National Memorial', cityOrArea: 'Amritsar', approximateDistanceKm: 0.5, imageUrl: wm('The_Golden_Temple_of_Amrithsar_7.jpg', 600) },
    ],
    sources: [
      { title: 'Punjab Tourism — Sri Harmandir Sahib', organization: 'Punjab Tourism', url: 'https://punjabtourism.punjab.gov.in/', sourceType: 'Official Tourism' },
    ],
    isFeatured: true,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Konark Sun Temple',
    slug: 'konark-sun-temple',
    stateSlug: 'odisha',
    citySlug: 'konark',
    categorySlugs: ['heritage-historical', 'religious-spiritual'],
    destinationType: 'Temple & Shrine',
    shortDescription:
      '13th-century UNESCO Kalinga masterpiece sculpted as a colossal stone chariot of the Sun God Surya with 24 intricately carved wheels.',
    fullDescription:
      'Standing near the Bay of Bengal coast in Odisha, the Konark Sun Temple represents the zenith of Kalinga stone artistry. Commissioned by King Narasimhadeva I around 1250 CE, the entire temple platform was conceived as Surya’s celestial chariot pulled by seven galloping stone horses and borne on twelve pairs of intricately carved wheels that also double as precision sundials.',
    highlights: [
      'UNESCO World Heritage Site inscribed in 1984',
      '24 monumental carved stone chariot wheels functioning as sundials',
      'Exquisite Khondalite sandstone reliefs of musicians, dancers, and celestial motifs',
      'Adjacent ASI Archaeological Museum housing preserved sculptures',
    ],
    historicalSignificance: {
      summary:
        'Built circa 1250 CE under Eastern Ganga monarch Narasimhadeva I; referred to as the "Black Pagoda" by 17th-century European mariners.',
      architecture:
        'Pinnacle of Kalinga Nagara temple architecture featuring the surviving pyramidal Jagamohana (audience hall) and pillared Natamandira (dance pavilion).',
      culturalImportance:
        'Icon of Odisha’s architectural legacy and backdrop for the annual Konark Dance Festival.',
      heritageStatus: 'UNESCO World Heritage Site (1984) & ASI Monument',
    },
    bestTimeToVisit: {
      summary: 'October to March offers cool coastal sunshine and hosts the Konark Dance Festival in December.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to June is hot and humid; visit at sunrise for cool stone courtyards.',
      monsoon: 'July to September brings heavy coastal rains and green lawns around the stone complex.',
      winter: 'November to February provides pleasant sightseeing all day.',
    },
    visitorInfo: {
      address: 'Konark, Puri District, Odisha 752111',
      entryFee: 'ASI ticketed monument (verify current Indian/foreign rates on official ASI portal)',
      timings: 'Typically open daily 6:00 AM to 8:00 PM',
      recommendedDuration: '1.5 to 2.5 hours',
      accessibility: 'Level landscaped grounds allow wheelchair navigation around the exterior chariot base',
      officialWebsite: 'https://odishatourism.gov.in/',
    },
    coordinates: { lat: 19.8876, lng: 86.0945, isVerified: true },
    heroImage: {
      url: wm('Konarka_Temple.jpg', 1200),
      alt: 'Carved sandstone structure of Konark Sun Temple in Odisha',
      caption: 'Konark Sun Temple Jagamohana and carved chariot base',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Konarka_Temple.jpg', 1200), alt: 'Konark Sun Temple facade', caption: 'Kalinga stone craftsmanship of Konark' },
      { url: wm('Konark_Sea_Beach_In_odisha.jpg', 1200), alt: 'Nearby Chandrabhaga coast near Konark', caption: 'Coastal expanse near Konark' },
    ],
    nearbyItems: [
      { name: 'Chandrabhaga Beach', cityOrArea: 'Konark, Odisha', approximateDistanceKm: 3, imageUrl: wm('Konark_Sea_Beach_In_odisha.jpg', 600) },
    ],
    sources: [
      { title: 'Sun Temple, Konark — UNESCO', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/246/', sourceType: 'UNESCO' },
      { title: 'Odisha Tourism — Konark', organization: 'Odisha Tourism', url: 'https://odishatourism.gov.in/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Kaziranga National Park',
    slug: 'kaziranga-national-park',
    stateSlug: 'assam',
    citySlug: 'kaziranga',
    categorySlugs: ['wildlife-national-parks', 'nature-landscapes'],
    destinationType: 'Wildlife Sanctuary',
    shortDescription:
      'UNESCO World Heritage Brahmaputra floodplain sanctuary protecting the world’s largest population of the Greater One-Horned Rhinoceros.',
    fullDescription:
      'Stretching across tall elephant-grass meadows, marshy wetlands (beels), and tropical moist broadleaf forests along the southern bank of the Brahmaputra River, Kaziranga is one of Asia’s premier wildlife conservation triumphs. In addition to hosting roughly two-thirds of the global one-horned rhinoceros population, it harbors wild water buffalo, eastern swamp deer, Asian elephants, Bengal tigers, and hundreds of resident and migratory bird species.',
    highlights: [
      'UNESCO Natural World Heritage Site inscribed in 1985',
      'Largest global stronghold of the Greater One-Horned Rhinoceros',
      'Four primary tourist safari ranges: Kohora (Central), Bagori (Western), Agoratoli (Eastern), and Burapahar',
      'Recognized as an Important Bird Area by BirdLife International',
    ],
    historicalSignificance: {
      summary:
        'First proposed as a reserve forest in 1905 to rescue the dwindling rhinoceros population; declared a National Park in 1974 and Tiger Reserve in 2007.',
      architecture:
        'Dynamic alluvial floodplain ecology replenished annually by Brahmaputra monsoon floods.',
      culturalImportance:
        'Global benchmark for community-supported wildlife conservation in India.',
      heritageStatus: 'UNESCO World Heritage Site (1985) & Tiger Reserve',
    },
    bestTimeToVisit: {
      summary: 'November to April when safari ranges are open and grasses are shorter for wildlife visibility.',
      recommendedSeasons: ['Winter', 'Spring'],
      summer: 'May to June brings heat and early monsoon closures across park ranges.',
      monsoon: 'Mid-May to October: park remains closed to safari visitors due to Brahmaputra monsoon flooding.',
      winter: 'November to March offers crisp foggy mornings, abundant migratory waterfowl, and comfortable jeep safaris.',
    },
    visitorInfo: {
      address: 'Kohora Range, Golaghat & Nagaon Districts, Assam 785609',
      entryFee: 'Official Assam Forest Department entry & jeep/elephant safari permits required (verify seasonal tariffs on official portal)',
      timings: 'Open seasonally (typically Nov 1 to April 30) with morning and afternoon safari slots',
      recommendedDuration: '1 to 2 days',
      accessibility: 'Safaris operate in authorized open-top 4x4 vehicles across flat floodplain dirt tracks',
      officialWebsite: 'https://kaziranga.assam.gov.in/',
    },
    coordinates: { lat: 26.5775, lng: 93.1711, isVerified: true },
    heroImage: {
      url: wm('Beauty_of_Kaziranga_National_Park.jpg', 1200),
      alt: 'Wetlands and tall grasslands of Kaziranga National Park, Assam',
      caption: 'Floodplain grasslands and wetlands of Kaziranga',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Beauty_of_Kaziranga_National_Park.jpg', 1200), alt: 'Kaziranga wetland habitat', caption: 'Beels and elephant grass habitat in Kaziranga' },
      { url: wm('Kaziranga_National_Park.jpg', 1200), alt: 'Kaziranga wildlife landscape', caption: 'Morning mist over Kaziranga grasslands' },
    ],
    nearbyItems: [
      { name: 'Majuli River Island', slug: 'majuli-island', cityOrArea: 'Majuli, Assam', approximateDistanceKm: 115, imageUrl: wm('Majuli_Island.jpg', 600) },
    ],
    sources: [
      { title: 'Kaziranga National Park — UNESCO', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/337/', sourceType: 'UNESCO' },
      { title: 'Kaziranga National Park Official Portal', organization: 'Assam Forest Department', url: 'https://kaziranga.assam.gov.in/', sourceType: 'Government Portal' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Munnar Tea Hills',
    slug: 'munnar-tea-hills',
    stateSlug: 'kerala',
    citySlug: 'munnar',
    categorySlugs: ['hill-stations', 'nature-landscapes'],
    destinationType: 'Hill Station',
    shortDescription:
      'Mist-draped Western Ghats hill station blanketed in sculpted emerald tea plantations, shola grasslands, and home to the endangered Nilgiri Tahr.',
    fullDescription:
      'Perched at ~1,600 meters in Kerala’s Idukki district, Munnar offers cool mountain breezes, winding tea-estate roads, high-range reservoirs, and the neighboring Eravikulam National Park protecting South India’s highest peak, Anamudi (2,695 m). Visitors explore working tea museums, misty viewpoints like Top Station, and rare biodiversity hotspots of the Western Ghats.',
    highlights: [
      'Expansive high-elevation Kannan Devan tea estates',
      'Gateway to Eravikulam National Park & Anamudi Peak',
      'Tata Tea Museum chronicling over a century of plantation history',
      'Rare Neelakurinji purple blossoms appearing once every 12 years',
    ],
    historicalSignificance: {
      summary:
        'Named for the confluence of three mountain streams (Mudhirapuzha, Nallathanni, and Kundaly); developed as a tea-growing hill town in the late 19th century.',
      architecture:
        'Historic stone bungalows, hillside factories, and narrow winding ridge roads.',
      culturalImportance:
        'Key biodiversity conservation corridor in the UNESCO Western Ghats mountain chain.',
      heritageStatus: 'Adjacent to UNESCO Western Ghats Biodiversity Hotspot',
    },
    bestTimeToVisit: {
      summary: 'September to May offers crisp mountain air and clear valley vistas.',
      recommendedSeasons: ['Winter', 'Autumn', 'Spring'],
      summer: 'March to May stays pleasantly cool (18°C–28°C), making it a popular summer hill retreat.',
      monsoon: 'June to August brings heavy mist, rain, and overflowing waterfalls; road caution advised.',
      winter: 'November to February brings chilly mornings (occasionally near 5°C) and crystal-clear tea slopes.',
    },
    visitorInfo: {
      address: 'Munnar, Idukki District, Kerala 685612',
      entryFee: 'Town and estate roads are open; Eravikulam National Park and Tea Museum require official tickets (verify online)',
      timings: 'Open year-round; Eravikulam National Park closes briefly around Feb–March for Nilgiri Tahr calving',
      recommendedDuration: '2 to 3 days',
      accessibility: 'Reached via scenic ghat highways from Kochi (~130 km); paved roads connect major viewpoints',
      officialWebsite: 'https://www.keralatourism.org/',
    },
    coordinates: { lat: 10.0889, lng: 77.0595, isVerified: true },
    heroImage: {
      url: wm('Munnar_tea_gardens.jpg', 1200),
      alt: 'Rolling green tea estates across the hills of Munnar, Kerala',
      caption: 'Sculpted emerald tea slopes of Munnar',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Munnar_tea_gardens.jpg', 1200), alt: 'Munnar tea plantations', caption: 'Endless tea terraces in the Western Ghats' },
      { url: wm('Munnar_Overview.jpg', 1200), alt: 'Munnar misty valley overview', caption: 'Misty ridgelines surrounding Munnar' },
    ],
    nearbyItems: [
      { name: 'Alleppey Backwaters', slug: 'alleppey-backwaters', cityOrArea: 'Alappuzha, Kerala', approximateDistanceKm: 170, imageUrl: wm('Alleppey_backwaters_in_Kerala.jpg', 600) },
    ],
    sources: [
      { title: 'Kerala Tourism — Munnar', organization: 'Department of Tourism, Kerala', url: 'https://www.keralatourism.org/destination/munnar/202', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Khajuraho Group of Monuments',
    slug: 'khajuraho-monuments',
    stateSlug: 'madhya-pradesh',
    citySlug: 'khajuraho',
    categorySlugs: ['heritage-historical', 'religious-spiritual'],
    destinationType: 'Temple & Shrine',
    shortDescription:
      'UNESCO World Heritage ensemble of 10th–11th century Chandela sandstone temples celebrated for soaring Nagara spires and intricate human and celestial sculpture.',
    fullDescription:
      'Built during a remarkable century of artistic patronage under the Chandela Dynasty (950–1050 CE), the surviving Hindu and Jain temples of Khajuraho are grouped into Western, Eastern, and Southern complexes. Towering masterpieces like Kandariya Mahadeva and Lakshmana Temple showcase exquisite sandstone carvings depicting musicians, dancers, daily court life, mythology, and philosophical harmony.',
    highlights: [
      'UNESCO World Heritage Site inscribed in 1986',
      'Kandariya Mahadeva Temple with 84 cascading miniature spires (urushringas)',
      'Harmonious coexistence of Shaivite, Vaishnavite, and Jain sanctuaries',
      'Hosts the classical Khajuraho Dance Festival each February',
    ],
    historicalSignificance: {
      summary:
        'Constructed between 950 and 1050 CE by the Chandela rulers of Bundelkhand; roughly 25 of an original ~85 temples survive today.',
      architecture:
        'Apex of Central Indian Nagara temple architecture raised on high stone platforms without enclosure walls, emphasizing vertical ascent.',
      culturalImportance:
        'Protected by the Archaeological Survey of India and admired worldwide for sculptural refinement.',
      heritageStatus: 'UNESCO World Heritage Site (1986) & ASI Monument',
    },
    bestTimeToVisit: {
      summary: 'October to March brings comfortable sightseeing weather and February’s Khajuraho Dance Festival.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to June is very hot; visit right at sunrise.',
      monsoon: 'July to September brings lush green gardens framing the golden sandstone.',
      winter: 'November to February is ideal with clear skies and pleasant daytime sun.',
    },
    visitorInfo: {
      address: 'Western Group of Temples, Khajuraho, Chhatarpur District, Madhya Pradesh 471606',
      entryFee: 'ASI ticket applies to the Western Group of Temples (verify current tariff on official ASI portal); Eastern & Southern temples are free',
      timings: 'Sunrise to sunset daily; optional evening Sound & Light show',
      recommendedDuration: 'Half day to 1 full day',
      accessibility: 'Level landscaped walkways across the Western Group grounds; temple plinths have stone stairs',
      officialWebsite: 'https://www.mptourism.com/',
    },
    coordinates: { lat: 24.8529, lng: 79.9219, isVerified: true },
    heroImage: {
      url: wm('1_Khajuraho.jpg', 1200),
      alt: 'Carved Nagara temple spires of Khajuraho Group of Monuments, Madhya Pradesh',
      caption: 'Soaring sandstone shikharas of the Western Group, Khajuraho',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('1_Khajuraho.jpg', 1200), alt: 'Khajuraho Western Group temple', caption: 'Intricate Nagara spire architecture at Khajuraho' },
    ],
    nearbyItems: [
      { name: 'Orchha Heritage Ensemble', slug: 'orchha-fort-complex', cityOrArea: 'Orchha, Madhya Pradesh', approximateDistanceKm: 170, imageUrl: wm('Jahangir_Mahal,_Orchha,_Madhya_Pradesh,_India.jpg', 600) },
    ],
    sources: [
      { title: 'Khajuraho Group of Monuments — UNESCO', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/240/', sourceType: 'UNESCO' },
      { title: 'MP Tourism — Khajuraho', organization: 'Madhya Pradesh Tourism', url: 'https://www.mptourism.com/', sourceType: 'Official Tourism' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Mysore Palace',
    slug: 'mysore-palace',
    stateSlug: 'karnataka',
    citySlug: 'mysuru',
    categorySlugs: ['heritage-historical', 'museums-art-galleries'],
    destinationType: 'Fort & Palace',
    shortDescription:
      'Grand Indo-Saracenic royal residence of the Wadiyar Dynasty featuring stained-glass halls, carved mahogany doors, and legendary evening illuminations.',
    fullDescription:
      'Completed in 1912 after fire destroyed the older wooden palace, Amba Vilas Palace (Mysore Palace) stands in the heart of Mysuru surrounded by manicured gardens and temples. Designed by architect Henry Irwin, its interiors dazzle with cast-iron pillars, Belgian stained-glass ceilings in the Kalyana Mantapa (Marriage Pavilion), ivory-inlaid doors, and historic murals depicting the royal Dasara procession.',
    highlights: [
      'Masterpiece of Indo-Saracenic architecture blending Hindu, Mughal, Rajput, and Gothic elements',
      'Stained-glass peacock-motif ceiling in the Kalyana Mantapa',
      'Illuminated by nearly 100,000 warm bulbs on Sunday evenings and public holidays',
      'Centerpiece of Mysuru’s historic Dasara celebrations',
    ],
    historicalSignificance: {
      summary:
        'Commissioned in 1897 by Maharani Kempananjammanni Vani Vilasa Sannidhana and Maharaja Krishnaraja Wadiyar IV; completed in 1912.',
      architecture:
        'Three-storey stone structure crowned by marble domes, five-storey gilded tower, and deeply sculpted granite colonnades.',
      culturalImportance:
        'Among India’s most visited heritage monuments and living symbol of Mysore’s royal arts patronage.',
      heritageStatus: 'Protected Royal Heritage Monument',
    },
    bestTimeToVisit: {
      summary: 'October to March; October hosts the celebrated Mysuru Dasara festival.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'March to May is warm; indoor palace halls remain shaded and comfortable.',
      monsoon: 'June to September brings refreshing showers and vibrant garden lawns.',
      winter: 'October to February offers pleasant weather for palace tours and evening illuminations.',
    },
    visitorInfo: {
      address: 'Sayyaji Rao Rd, Agrahara, Chamrajpura, Mysuru, Karnataka 570001',
      entryFee: 'Ticketed entry (verify latest tariffs on official Mysore Palace Board portal)',
      timings: 'Typically open daily 10:00 AM to 5:30 PM; evening illumination usually Sundays & holidays 7:00 PM – 7:45 PM',
      recommendedDuration: '2 to 2.5 hours',
      accessibility: 'Wheelchairs available at gates; footwear must be left at free cloakrooms before entering interiors',
      officialWebsite: 'https://mysorepalace.karnataka.gov.in/',
    },
    coordinates: { lat: 12.3052, lng: 76.6552, isVerified: true },
    heroImage: {
      url: wm('Mysore_Palace_Morning.jpg', 1200),
      alt: 'Indo-Saracenic facade of Mysore Palace in Mysuru, Karnataka',
      caption: 'Amba Vilas Palace (Mysore Palace) in morning light',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Mysore_Palace_Morning.jpg', 1200), alt: 'Mysore Palace exterior view', caption: 'Palace domes and colonnades from the central garden' },
    ],
    nearbyItems: [
      { name: 'Group of Monuments at Hampi', slug: 'hampi-monuments', cityOrArea: 'Vijayanagara, Karnataka', approximateDistanceKm: 390, imageUrl: wm('Stone_chariot,_Hampi.jpg', 600) },
    ],
    sources: [
      { title: 'Mysore Palace Official Board', organization: 'Government of Karnataka', url: 'https://mysorepalace.karnataka.gov.in/', sourceType: 'Government Portal' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Meenakshi Amman Temple',
    slug: 'meenakshi-amman-temple',
    stateSlug: 'tamil-nadu',
    citySlug: 'madurai',
    categorySlugs: ['religious-spiritual', 'heritage-historical'],
    destinationType: 'Temple & Shrine',
    shortDescription:
      'Monumental Dravidian temple complex in Madurai crowned by fourteen colorful carved gopurams and the iconic 1,000-pillar Hall of Sculptures.',
    fullDescription:
      'Dedicated to Goddess Meenakshi (Parvati) and Lord Sundareswarar (Shiva), the Meenakshi Amman Temple forms the living spiritual and architectural nucleus of historic Madurai. Spread across ~14 acres with concentric walled corridors, a golden lotus tank (Potramarai Kulam), and thousands of sculpted mythological figures painted in vivid hues, it exemplifies centuries of Pandya and Nayak artistic genius.',
    highlights: [
      'Fourteen soaring gateway towers (gopurams), the southern tower rising ~52 meters',
      'Ayiram Kaal Mandapam (Thousand-Pillar Hall) housing an art museum',
      'Sacred Golden Lotus Tank (Potramarai Kulam) associated with Sangam Tamil lore',
      'Continuous living temple rituals, music, and annual Chithirai Festival',
    ],
    historicalSignificance: {
      summary:
        'Revered in classical Tamil Sangam literature; most existing monumental towers and pillared halls were rebuilt and expanded during the 16th–17th century Nayak Dynasty.',
      architecture:
        'Benchmark of late Dravidian temple urbanism organized in concentric rectangular prakaras around twin sanctums.',
      culturalImportance:
        'Cornerstone of Tamil spiritual, literary, and architectural heritage.',
      heritageStatus: 'Historic Living Temple Monument (HR&CE Tamil Nadu)',
    },
    bestTimeToVisit: {
      summary: 'October to March offers milder temperatures; April–May hosts the grand Chithirai Festival.',
      recommendedSeasons: ['Winter', 'Autumn'],
      summer: 'April to June is hot; visit during early morning or evening darshan hours.',
      monsoon: 'October to December brings northeast monsoon showers.',
      winter: 'December to February is comfortable for exploring Madurai’s temple corridors.',
    },
    visitorInfo: {
      address: 'Madurai Main, Madurai, Tamil Nadu 625001',
      entryFee: 'Free general entry; nominal fee applies to the Thousand-Pillar Hall Museum (verify locally)',
      timings: 'Typically open ~5:00 AM – 12:30 PM and 4:00 PM – 9:30 PM (inner sanctum hours vary by ritual)',
      recommendedDuration: '2 to 3 hours',
      accessibility: 'Modest traditional attire required; mobile phones and cameras have strict security restrictions inside the complex',
      officialWebsite: 'https://maduraimeenakshi.hrce.tn.gov.in/',
    },
    coordinates: { lat: 9.9195, lng: 78.1193, isVerified: true },
    heroImage: {
      url: wm('An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg', 1200),
      alt: 'Polychrome sculpted gopuram towers of Meenakshi Amman Temple in Madurai',
      caption: 'Sculpted gopuram skyline of Meenakshi Amman Temple, Madurai',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg', 1200), alt: 'Meenakshi Temple towers', caption: 'Ornate gopurams rising above Madurai' },
    ],
    nearbyItems: [],
    sources: [
      { title: 'Arulmigu Meenakshi Sundareswarar Temple Official Portal', organization: 'HR&CE Department, Tamil Nadu', url: 'https://maduraimeenakshi.hrce.tn.gov.in/', sourceType: 'Government Portal' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
  {
    name: 'Qutb Minar Complex',
    slug: 'qutb-minar',
    stateSlug: 'delhi',
    citySlug: 'new-delhi',
    categorySlugs: ['heritage-historical'],
    destinationType: 'Monument',
    shortDescription:
      '72.5-meter fluted red sandstone and marble UNESCO victory tower in Mehrauli alongside the 4th-century rust-resistant Iron Pillar of Delhi.',
    fullDescription:
      'Rising gracefully over landscaped gardens in South Delhi’s Mehrauli area, Qutb Minar is the tallest brick-and-stone minaret in the world. Its surrounding archaeological park preserves the earliest surviving Indo-Islamic arches of Quwwat-ul-Islam Mosque, the Alai Darwaza gateway, and the celebrated Gupta-era Iron Pillar standing remarkably unrusted for over 1,600 years.',
    highlights: [
      'UNESCO World Heritage Site inscribed in 1993',
      'Five tapering storeys adorned with intricate geometric bands and Kufic calligraphy',
      '4th-century CE metallurgical marvel: the rust-resistant Iron Pillar',
      'Alai Darwaza — early true-dome red sandstone and marble gateway (1311 CE)',
    ],
    historicalSignificance: {
      summary:
        'Construction began in 1199 CE under Qutb-ud-din Aibak and was completed by Iltutmish, with later marble upper-storey restoration by Firoz Shah Tughlaq.',
      architecture:
        '72.5-meter fluted tower transitioning from alternating angular and rounded flutes in buff/red sandstone to marble-accented upper levels.',
      culturalImportance:
        'Cornerstone of Delhi’s seven-city architectural timeline.',
      heritageStatus: 'UNESCO World Heritage Site (1993) & ASI Protected Monument',
    },
    bestTimeToVisit: {
      summary: 'October to March offers mild sunlight and lush winter gardens; evenings feature architectural lighting.',
      recommendedSeasons: ['Winter', 'Autumn', 'Spring'],
      summer: 'April to June is hot; morning or illuminated dusk visits are best.',
      monsoon: 'July to September brings dramatic skies and fresh greenery across Mehrauli.',
      winter: 'November to February provides ideal daytime walking weather.',
    },
    visitorInfo: {
      address: 'Seth Sarai, Mehrauli, New Delhi, Delhi 110030',
      entryFee: 'ASI ticketed monument (verify current online/counter tariff on ASI portal)',
      timings: 'Typically open daily 7:00 AM to 9:00 PM (evening illumination active after dusk)',
      recommendedDuration: '1.5 to 2 hours',
      accessibility: 'Paved accessible pathways across the landscaped lawns; interior staircase of the tower is closed to the public',
      officialWebsite: 'https://delhitourism.gov.in/',
    },
    coordinates: { lat: 28.5245, lng: 77.1855, isVerified: true },
    heroImage: {
      url: wm('Qutb_Minar_2022.jpg', 1200),
      alt: 'Fluted sandstone tower of Qutb Minar in New Delhi',
      caption: 'Qutb Minar rising above the Mehrauli complex',
      credit: 'Wikimedia Commons',
    },
    galleryImages: [
      { url: wm('Qutb_Minar_2022.jpg', 1200), alt: 'Qutb Minar elevation', caption: 'Five storeys of fluted sandstone and marble' },
      { url: wm('Delhi_fort.jpg', 1200), alt: 'Red Fort Delhi heritage', caption: 'Delhi’s wider UNESCO architectural heritage' },
    ],
    nearbyItems: [
      { name: 'Red Fort (Lal Qila)', cityOrArea: 'Old Delhi', approximateDistanceKm: 18, imageUrl: wm('Delhi_fort.jpg', 600) },
    ],
    sources: [
      { title: 'Qutb Minar and its Monuments — UNESCO', organization: 'UNESCO', url: 'https://whc.unesco.org/en/list/233/', sourceType: 'UNESCO' },
    ],
    isFeatured: false,
    isHiddenGem: false,
    verificationStatus: 'published',
  },
];
