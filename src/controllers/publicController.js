import mongoose from 'mongoose';
import {
  Category,
  City,
  DestinationImage,
  NearbyAttraction,
  Region,
  State,
  TouristPlace,
} from '../models/index.js';
import { buildPaginationMeta, getPagination } from '../utils/pagination.js';
import { AppError } from '../middleware/errorHandler.js';

const escapeRegex = (str = '') => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/regions
export const getRegions = async (_req, res, next) => {
  try {
    const regions = await Region.find().sort({ displayOrder: 1, name: 1 }).lean();
    const stateCounts = await State.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: '$region', count: { $sum: 1 } } },
    ]);
    const countMap = Object.fromEntries(stateCounts.map((s) => [s._id, s.count]));
    const data = regions.map((r) => ({ ...r, stateCount: countMap[r.code] || 0 }));
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// GET /api/states
export const getStates = async (req, res, next) => {
  try {
    const { region, type, search, sort = 'asc' } = req.query;
    const filter = { isPublished: true };

    if (region && region !== 'All') filter.region = region;
    if (type && type !== 'All') filter.type = type;
    if (search && search.trim()) {
      const rx = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ name: rx }, { capital: rx }, { region: rx }, { shortDescription: rx }];
    }

    const sortDir = sort === 'desc' ? -1 : 1;
    const states = await State.find(filter).sort({ name: sortDir }).lean();

    const [destCounts, cityCounts] = await Promise.all([
      TouristPlace.aggregate([
        { $match: { verificationStatus: 'published' } },
        { $group: { _id: '$state', count: { $sum: 1 } } },
      ]),
      City.aggregate([
        { $match: { isPublished: true } },
        { $group: { _id: '$state', count: { $sum: 1 } } },
      ]),
    ]);

    const destMap = Object.fromEntries(destCounts.map((d) => [String(d._id), d.count]));
    const cityMap = Object.fromEntries(cityCounts.map((c) => [String(c._id), c.count]));

    const data = states.map((s) => ({
      ...s,
      destinationCount: destMap[String(s._id)] || 0,
      cityCount: cityMap[String(s._id)] || 0,
    }));

    res.set('Cache-Control', 'public, max-age=120');
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    next(err);
  }
};

// GET /api/states/:slug
export const getStateBySlug = async (req, res, next) => {
  try {
    const state = await State.findOne({ slug: req.params.slug, isPublished: true }).lean();
    if (!state) {
      throw new AppError('State or Union Territory not found.', 404);
    }

    const [cities, destinations, relatedStates] = await Promise.all([
      City.find({ state: state._id, isPublished: true }).sort({ name: 1 }).lean(),
      TouristPlace.find({ state: state._id, verificationStatus: 'published' })
        .populate('city', 'name slug')
        .populate('categories', 'name slug')
        .sort({ isFeatured: -1, name: 1 })
        .lean(),
      State.find({ region: state.region, _id: { $ne: state._id }, isPublished: true })
        .sort({ name: 1 })
        .limit(6)
        .lean(),
    ]);

    const cityDestCounts = await TouristPlace.aggregate([
      { $match: { state: state._id, verificationStatus: 'published' } },
      { $group: { _id: '$city', count: { $sum: 1 } } },
    ]);
    const cityCountMap = Object.fromEntries(cityDestCounts.map((c) => [String(c._id), c.count]));

    res.json({
      success: true,
      data: {
        ...state,
        destinationCount: destinations.length,
        cityCount: cities.length,
        cities: cities.map((c) => ({ ...c, destinationCount: cityCountMap[String(c._id)] || 0 })),
        destinations,
        relatedStates,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/states/:stateSlug/cities
export const getStateCities = async (req, res, next) => {
  try {
    const state = await State.findOne({ slug: req.params.stateSlug, isPublished: true }).lean();
    if (!state) throw new AppError('State not found.', 404);

    const cities = await City.find({ state: state._id, isPublished: true })
      .sort({ name: 1 })
      .lean();

    res.json({ success: true, state: { _id: state._id, name: state.name, slug: state.slug }, data: cities });
  } catch (err) {
    next(err);
  }
};

// GET /api/states/:stateSlug/destinations
export const getStateDestinations = async (req, res, next) => {
  try {
    const state = await State.findOne({ slug: req.params.stateSlug, isPublished: true }).lean();
    if (!state) throw new AppError('State not found.', 404);

    const { city, category, season, type, sort = 'featured' } = req.query;
    const { page, limit, skip } = getPagination(req.query, 12);
    const filter = { state: state._id, verificationStatus: 'published' };

    if (city) {
      const cityDoc = await City.findOne({ slug: city, state: state._id }).lean();
      if (cityDoc) filter.city = cityDoc._id;
      else return res.json({ success: true, data: [], pagination: buildPaginationMeta(0, page, limit) });
    }
    if (category) {
      const catDoc = await Category.findOne({ slug: category }).lean();
      if (catDoc) filter.categories = catDoc._id;
      else return res.json({ success: true, data: [], pagination: buildPaginationMeta(0, page, limit) });
    }
    if (season) filter['bestTimeToVisit.recommendedSeasons'] = season;
    if (type) filter.destinationType = type;

    const sortMap = {
      asc: { name: 1 },
      desc: { name: -1 },
      recent: { createdAt: -1 },
      popular: { viewsCount: -1, name: 1 },
      featured: { isFeatured: -1, name: 1 },
    };

    const [total, data] = await Promise.all([
      TouristPlace.countDocuments(filter),
      TouristPlace.find(filter)
        .populate('state', 'name slug region')
        .populate('city', 'name slug')
        .populate('categories', 'name slug')
        .sort(sortMap[sort] || sortMap.featured)
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);

    res.json({ success: true, data, pagination: buildPaginationMeta(total, page, limit) });
  } catch (err) {
    next(err);
  }
};

// GET /api/cities
export const getCities = async (req, res, next) => {
  try {
    const { state, search } = req.query;
    const { page, limit, skip } = getPagination(req.query, 24, 100);
    const filter = { isPublished: true };

    if (state) {
      const stateDoc = await State.findOne({ slug: state }).lean();
      if (stateDoc) filter.state = stateDoc._id;
    }
    if (search && search.trim()) {
      const rx = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ name: rx }, { introduction: rx }];
    }

    const [total, cities] = await Promise.all([
      City.countDocuments(filter),
      City.find(filter)
        .populate('state', 'name slug region')
        .sort({ name: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);

    res.json({ success: true, data: cities, pagination: buildPaginationMeta(total, page, limit) });
  } catch (err) {
    next(err);
  }
};

// GET /api/cities/:slug
export const getCityBySlug = async (req, res, next) => {
  try {
    const city = await City.findOne({ slug: req.params.slug, isPublished: true })
      .populate('state', 'name slug region capital')
      .lean();
    if (!city) throw new AppError('City not found.', 404);

    const [destinations, nearbyCities] = await Promise.all([
      TouristPlace.find({ city: city._id, verificationStatus: 'published' })
        .populate('state', 'name slug')
        .populate('city', 'name slug')
        .populate('categories', 'name slug')
        .sort({ isFeatured: -1, name: 1 })
        .lean(),
      City.find({ state: city.state._id, _id: { $ne: city._id }, isPublished: true })
        .sort({ name: 1 })
        .limit(6)
        .lean(),
    ]);

    res.json({
      success: true,
      data: {
        ...city,
        destinationCount: destinations.length,
        destinations,
        nearbyCities,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/cities/:citySlug/destinations
export const getCityDestinations = async (req, res, next) => {
  try {
    const city = await City.findOne({ slug: req.params.citySlug, isPublished: true }).lean();
    if (!city) throw new AppError('City not found.', 404);

    const { category, search } = req.query;
    const filter = { city: city._id, verificationStatus: 'published' };

    if (category) {
      const catDoc = await Category.findOne({ slug: category }).lean();
      if (catDoc) filter.categories = catDoc._id;
    }
    if (search && search.trim()) {
      const rx = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ name: rx }, { shortDescription: rx }];
    }

    const destinations = await TouristPlace.find(filter)
      .populate('state', 'name slug')
      .populate('city', 'name slug')
      .populate('categories', 'name slug')
      .sort({ isFeatured: -1, name: 1 })
      .lean();

    res.json({ success: true, data: destinations });
  } catch (err) {
    next(err);
  }
};

// GET /api/destinations
export const getDestinations = async (req, res, next) => {
  try {
    const {
      state,
      city,
      category,
      region,
      season,
      type,
      featured,
      hiddenGem,
      search,
      sort = 'featured',
    } = req.query;
    const { page, limit, skip } = getPagination(req.query, 12, 50);

    const filter = { verificationStatus: 'published' };

    if (state) {
      const stateDoc = await State.findOne({ slug: state }).lean();
      if (!stateDoc) return res.json({ success: true, data: [], pagination: buildPaginationMeta(0, page, limit) });
      filter.state = stateDoc._id;
    } else if (region && region !== 'All') {
      const regionStates = await State.find({ region, isPublished: true }).select('_id').lean();
      filter.state = { $in: regionStates.map((s) => s._id) };
    }

    if (city) {
      const cityDoc = await City.findOne({ slug: city }).lean();
      if (!cityDoc) return res.json({ success: true, data: [], pagination: buildPaginationMeta(0, page, limit) });
      filter.city = cityDoc._id;
    }

    if (category) {
      const catDoc = await Category.findOne({ slug: category }).lean();
      if (!catDoc) return res.json({ success: true, data: [], pagination: buildPaginationMeta(0, page, limit) });
      filter.categories = catDoc._id;
    }

    if (season) filter['bestTimeToVisit.recommendedSeasons'] = season;
    if (type) filter.destinationType = type;
    if (featured === 'true') filter.isFeatured = true;
    if (hiddenGem === 'true') filter.isHiddenGem = true;

    if (search && search.trim()) {
      const rx = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [
        { name: rx },
        { shortDescription: rx },
        { fullDescription: rx },
        { destinationType: rx },
      ];
    }

    const sortMap = {
      asc: { name: 1 },
      desc: { name: -1 },
      recent: { createdAt: -1 },
      featured: { isFeatured: -1, createdAt: -1 },
      popular: { viewsCount: -1, isFeatured: -1, name: 1 },
    };

    const [total, destinations] = await Promise.all([
      TouristPlace.countDocuments(filter),
      TouristPlace.find(filter)
        .populate('state', 'name slug region')
        .populate('city', 'name slug')
        .populate('categories', 'name slug')
        .sort(sortMap[sort] || sortMap.featured)
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);

    res.set('Cache-Control', 'public, max-age=60');
    res.json({
      success: true,
      data: destinations,
      pagination: buildPaginationMeta(total, page, limit),
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/destinations/:slug
export const getDestinationBySlug = async (req, res, next) => {
  try {
    const place = await TouristPlace.findOneAndUpdate(
      { slug: req.params.slug, verificationStatus: 'published' },
      { $inc: { viewsCount: 1 } },
      { new: true }
    )
      .populate('state', 'name slug region capital')
      .populate('city', 'name slug')
      .populate('categories', 'name slug')
      .populate('contentSources')
      .lean();

    if (!place) {
      throw new AppError('Tourist destination not found.', 404);
    }

    const [gallery, nearbyAttractions, sameCity, sameState, sameCategory] = await Promise.all([
      DestinationImage.find({ touristPlace: place._id }).sort({ isPrimary: -1, order: 1 }).lean(),
      NearbyAttraction.find({ sourcePlace: place._id })
        .populate('targetPlace', 'name slug heroImage city state')
        .lean(),
      TouristPlace.find({
        _id: { $ne: place._id },
        city: place.city._id,
        verificationStatus: 'published',
      })
        .populate('state', 'name slug')
        .populate('city', 'name slug')
        .populate('categories', 'name slug')
        .limit(3)
        .lean(),
      TouristPlace.find({
        _id: { $ne: place._id },
        state: place.state._id,
        verificationStatus: 'published',
      })
        .populate('state', 'name slug')
        .populate('city', 'name slug')
        .populate('categories', 'name slug')
        .limit(4)
        .lean(),
      TouristPlace.find({
        _id: { $ne: place._id },
        categories: { $in: place.categories.map((c) => c._id) },
        verificationStatus: 'published',
      })
        .populate('state', 'name slug')
        .populate('city', 'name slug')
        .populate('categories', 'name slug')
        .limit(4)
        .lean(),
    ]);

    // Deduplicate related destinations
    const seen = new Set();
    const relatedDestinations = [...sameCity, ...sameState, ...sameCategory]
      .filter((item) => {
        const key = String(item._id);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, 6);

    res.json({
      success: true,
      data: {
        ...place,
        gallery,
        nearbyAttractions,
        relatedDestinations,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/categories
export const getCategories = async (_req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true })
      .sort({ displayOrder: 1, name: 1 })
      .lean();

    const counts = await TouristPlace.aggregate([
      { $match: { verificationStatus: 'published' } },
      { $unwind: '$categories' },
      { $group: { _id: '$categories', count: { $sum: 1 } } },
    ]);
    const countMap = Object.fromEntries(counts.map((c) => [String(c._id), c.count]));

    const data = categories.map((cat) => ({
      ...cat,
      destinationCount: countMap[String(cat._id)] || 0,
    }));

    res.set('Cache-Control', 'public, max-age=180');
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// GET /api/categories/:slug
export const getCategoryBySlug = async (req, res, next) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug, isActive: true }).lean();
    if (!category) throw new AppError('Category not found.', 404);

    const { page, limit, skip } = getPagination(req.query, 12);
    const filter = { categories: category._id, verificationStatus: 'published' };

    const [total, destinations] = await Promise.all([
      TouristPlace.countDocuments(filter),
      TouristPlace.find(filter)
        .populate('state', 'name slug region')
        .populate('city', 'name slug')
        .populate('categories', 'name slug')
        .sort({ isFeatured: -1, name: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);

    res.json({
      success: true,
      data: {
        category,
        destinations,
        pagination: buildPaginationMeta(total, page, limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/search?q=
export const globalSearch = async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    const { state, city, category, region, season, type, sort = 'featured' } = req.query;
    const { page, limit, skip } = getPagination(req.query, 12);

    const rx = q ? new RegExp(escapeRegex(q), 'i') : null;

    const [matchingStates, matchingCities, matchingCategories] = q
      ? await Promise.all([
          State.find({
            isPublished: true,
            $or: [{ name: rx }, { capital: rx }, { region: rx }],
          })
            .limit(8)
            .lean(),
          City.find({ isPublished: true, $or: [{ name: rx }, { tagline: rx }] })
            .populate('state', 'name slug')
            .limit(8)
            .lean(),
          Category.find({ isActive: true, $or: [{ name: rx }, { description: rx }] })
            .limit(6)
            .lean(),
        ])
      : [[], [], []];

    const placeFilter = { verificationStatus: 'published' };
    const andClauses = [];

    if (rx) {
      const orClauses = [
        { name: rx },
        { shortDescription: rx },
        { fullDescription: rx },
        { destinationType: rx },
      ];
      if (matchingStates.length) {
        orClauses.push({ state: { $in: matchingStates.map((s) => s._id) } });
      }
      if (matchingCities.length) {
        orClauses.push({ city: { $in: matchingCities.map((c) => c._id) } });
      }
      if (matchingCategories.length) {
        orClauses.push({ categories: { $in: matchingCategories.map((c) => c._id) } });
      }
      andClauses.push({ $or: orClauses });
    }

    if (state) {
      const st = await State.findOne({ slug: state }).lean();
      if (st) andClauses.push({ state: st._id });
      else andClauses.push({ state: new mongoose.Types.ObjectId() });
    } else if (region && region !== 'All') {
      const regionStates = await State.find({ region, isPublished: true }).select('_id').lean();
      andClauses.push({ state: { $in: regionStates.map((s) => s._id) } });
    }

    if (city) {
      const ct = await City.findOne({ slug: city }).lean();
      if (ct) andClauses.push({ city: ct._id });
      else andClauses.push({ city: new mongoose.Types.ObjectId() });
    }
    if (category) {
      const cat = await Category.findOne({ slug: category }).lean();
      if (cat) andClauses.push({ categories: cat._id });
      else andClauses.push({ categories: new mongoose.Types.ObjectId() });
    }
    if (season) andClauses.push({ 'bestTimeToVisit.recommendedSeasons': season });
    if (type) andClauses.push({ destinationType: type });

    if (andClauses.length) placeFilter.$and = andClauses;

    const sortMap = {
      asc: { name: 1 },
      desc: { name: -1 },
      recent: { createdAt: -1 },
      featured: { isFeatured: -1, name: 1 },
      popular: { viewsCount: -1, name: 1 },
    };

    const [totalDestinations, destinations] = await Promise.all([
      TouristPlace.countDocuments(placeFilter),
      TouristPlace.find(placeFilter)
        .populate('state', 'name slug region')
        .populate('city', 'name slug')
        .populate('categories', 'name slug')
        .sort(sortMap[sort] || sortMap.featured)
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);

    res.json({
      success: true,
      query: q,
      data: {
        destinations,
        states: matchingStates,
        cities: matchingCities,
        categories: matchingCategories,
      },
      pagination: buildPaginationMeta(totalDestinations, page, limit),
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/search/suggestions?q=
export const searchSuggestions = async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    if (q.length < 2) {
      return res.json({ success: true, data: [] });
    }

    const rx = new RegExp(escapeRegex(q), 'i');

    const [places, states, cities, categories] = await Promise.all([
      TouristPlace.find({ verificationStatus: 'published', name: rx })
        .select('name slug')
        .populate('state', 'name')
        .limit(5)
        .lean(),
      State.find({ isPublished: true, $or: [{ name: rx }, { capital: rx }] })
        .select('name slug region')
        .limit(4)
        .lean(),
      City.find({ isPublished: true, name: rx })
        .select('name slug')
        .populate('state', 'name slug')
        .limit(4)
        .lean(),
      Category.find({ isActive: true, name: rx }).select('name slug').limit(3).lean(),
    ]);

    const suggestions = [
      ...places.map((p) => ({
        type: 'destination',
        label: p.name,
        subtitle: p.state?.name || 'India',
        to: `/destinations/${p.slug}`,
      })),
      ...states.map((s) => ({
        type: 'state',
        label: s.name,
        subtitle: `${s.region} India`,
        to: `/states/${s.slug}`,
      })),
      ...cities.map((c) => ({
        type: 'city',
        label: c.name,
        subtitle: c.state?.name || '',
        to: `/states/${c.state?.slug || 'india'}/cities/${c.slug}`,
      })),
      ...categories.map((cat) => ({
        type: 'category',
        label: cat.name,
        subtitle: 'Category',
        to: `/categories/${cat.slug}`,
      })),
    ];

    res.json({ success: true, data: suggestions.slice(0, 10) });
  } catch (err) {
    next(err);
  }
};

// GET /api/map/destinations
export const getMapDestinations = async (req, res, next) => {
  try {
    const { state, category } = req.query;
    const filter = {
      verificationStatus: 'published',
      'coordinates.lat': { $ne: null },
      'coordinates.lng': { $ne: null },
    };

    if (state) {
      const st = await State.findOne({ slug: state }).lean();
      if (st) filter.state = st._id;
    }
    if (category) {
      const cat = await Category.findOne({ slug: category }).lean();
      if (cat) filter.categories = cat._id;
    }

    const places = await TouristPlace.find(filter)
      .select('name slug shortDescription heroImage coordinates destinationType state city categories')
      .populate('state', 'name slug coordinates')
      .populate('city', 'name slug')
      .populate('categories', 'name slug')
      .lean();

    res.set('Cache-Control', 'public, max-age=120');
    res.json({ success: true, count: places.length, data: places });
  } catch (err) {
    next(err);
  }
};

// GET /sitemap.xml
export const getSitemapXml = async (req, res, next) => {
  try {
    const baseUrl = process.env.VITE_SITE_URL || `${req.protocol}://${req.get('host')}`;
    const [states, cities, places, categories] = await Promise.all([
      State.find({ isPublished: true }).select('slug updatedAt').lean(),
      City.find({ isPublished: true }).populate('state', 'slug').select('slug state updatedAt').lean(),
      TouristPlace.find({ verificationStatus: 'published' }).select('slug updatedAt').lean(),
      Category.find({ isActive: true }).select('slug updatedAt').lean(),
    ]);

    const staticPages = ['', '/explore', '/states', '/destinations', '/categories', '/hidden-gems', '/map', '/about', '/contact'];
    const urls = [
      ...staticPages.map((p) => ({ loc: `${baseUrl}${p}`, priority: p === '' ? '1.0' : '0.8' })),
      ...states.map((s) => ({ loc: `${baseUrl}/states/${s.slug}`, lastmod: s.updatedAt, priority: '0.9' })),
      ...cities
        .filter((c) => c.state?.slug)
        .map((c) => ({
          loc: `${baseUrl}/states/${c.state.slug}/cities/${c.slug}`,
          lastmod: c.updatedAt,
          priority: '0.8',
        })),
      ...places.map((d) => ({ loc: `${baseUrl}/destinations/${d.slug}`, lastmod: d.updatedAt, priority: '0.9' })),
      ...categories.map((cat) => ({ loc: `${baseUrl}/categories/${cat.slug}`, lastmod: cat.updatedAt, priority: '0.7' })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${new Date(u.lastmod).toISOString().split('T')[0]}</lastmod>` : ''}
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    next(err);
  }
};

// GET /robots.txt
export const getRobotsTxt = (req, res) => {
  const baseUrl = process.env.VITE_SITE_URL || `${req.protocol}://${req.get('host')}`;
  res.type('text/plain');
  res.send(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${baseUrl}/sitemap.xml\n`);
};
