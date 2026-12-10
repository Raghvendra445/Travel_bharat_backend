import {
  Category,
  City,
  ContentRevision,
  ContentSource,
  DestinationImage,
  NearbyAttraction,
  State,
  TouristPlace,
} from '../models/index.js';
import { toSlug } from '../utils/slugify.js';
import { recordRevision } from '../utils/revisionLogger.js';
import { AppError } from '../middleware/errorHandler.js';

// ======================== DASHBOARD & REPORTS ========================

export const getDashboardStats = async (_req, res, next) => {
  try {
    const [
      totalStates,
      publishedStates,
      totalCities,
      totalDestinations,
      publishedDestinations,
      draftDestinations,
      pendingReviews,
      verifiedDestinations,
      archivedDestinations,
      publishedCategories,
      totalImages,
      recentRevisions,
      recentlyUpdatedPlaces,
    ] = await Promise.all([
      State.countDocuments(),
      State.countDocuments({ isPublished: true }),
      City.countDocuments(),
      TouristPlace.countDocuments(),
      TouristPlace.countDocuments({ verificationStatus: 'published' }),
      TouristPlace.countDocuments({ verificationStatus: 'draft' }),
      TouristPlace.countDocuments({ verificationStatus: 'pending_review' }),
      TouristPlace.countDocuments({ verificationStatus: 'verified' }),
      TouristPlace.countDocuments({ verificationStatus: 'archived' }),
      Category.countDocuments({ isActive: true }),
      DestinationImage.countDocuments(),
      ContentRevision.find().sort({ createdAt: -1 }).limit(12).lean(),
      TouristPlace.find()
        .populate('state', 'name slug')
        .populate('city', 'name slug')
        .sort({ updatedAt: -1 })
        .limit(8)
        .lean(),
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalStates,
          publishedStates,
          totalCities,
          totalDestinations,
          publishedDestinations,
          draftDestinations,
          pendingReviews,
          verifiedDestinations,
          archivedDestinations,
          publishedCategories,
          totalImages,
        },
        recentRevisions,
        recentlyUpdatedPlaces,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getReports = async (_req, res, next) => {
  try {
    const [byRegion, byStatus, byCategory, topViewed] = await Promise.all([
      State.aggregate([
        {
          $lookup: {
            from: 'touristplaces',
            localField: '_id',
            foreignField: 'state',
            as: 'places',
          },
        },
        {
          $group: {
            _id: '$region',
            statesCount: { $sum: 1 },
            destinationsCount: { $sum: { $size: '$places' } },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      TouristPlace.aggregate([
        { $group: { _id: '$verificationStatus', count: { $sum: 1 } } },
      ]),
      TouristPlace.aggregate([
        { $unwind: '$categories' },
        { $group: { _id: '$categories', count: { $sum: 1 } } },
        {
          $lookup: {
            from: 'categories',
            localField: '_id',
            foreignField: '_id',
            as: 'category',
          },
        },
        { $unwind: '$category' },
        { $project: { name: '$category.name', slug: '$category.slug', count: 1 } },
        { $sort: { count: -1 } },
      ]),
      TouristPlace.find({ verificationStatus: 'published' })
        .select('name slug viewsCount isFeatured isHiddenGem state city')
        .populate('state', 'name')
        .populate('city', 'name')
        .sort({ viewsCount: -1 })
        .limit(10)
        .lean(),
    ]);

    res.json({
      success: true,
      data: { byRegion, byStatus, byCategory, topViewed },
    });
  } catch (err) {
    next(err);
  }
};

// ======================== STATES CRUD ========================

export const listAdminStates = async (_req, res, next) => {
  try {
    const states = await State.find().sort({ name: 1 }).lean();
    res.json({ success: true, data: states });
  } catch (err) {
    next(err);
  }
};

export const createState = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    payload.slug = payload.slug ? toSlug(payload.slug) : toSlug(payload.name);
    const state = await State.create(payload);

    await recordRevision({
      entityType: 'State',
      entityId: state._id,
      entityName: state.name,
      action: 'created',
      adminUser: req.admin,
      summary: `Created ${state.type} ${state.name}`,
      newStatus: state.isPublished ? 'published' : 'draft',
    });

    res.status(201).json({ success: true, data: state });
  } catch (err) {
    next(err);
  }
};

export const updateState = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (payload.name && !payload.slug) payload.slug = toSlug(payload.name);
    const state = await State.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!state) throw new AppError('State not found.', 404);

    await recordRevision({
      entityType: 'State',
      entityId: state._id,
      entityName: state.name,
      action: 'updated',
      adminUser: req.admin,
      summary: `Updated state details for ${state.name}`,
      newStatus: state.isPublished ? 'published' : 'draft',
    });

    res.json({ success: true, data: state });
  } catch (err) {
    next(err);
  }
};

export const deleteState = async (req, res, next) => {
  try {
    const state = await State.findById(req.params.id);
    if (!state) throw new AppError('State not found.', 404);

    const linkedCities = await City.countDocuments({ state: state._id });
    if (linkedCities > 0) {
      throw new AppError('Cannot delete a state that still has linked cities. Remove or reassign cities first.', 409);
    }

    await state.deleteOne();
    await recordRevision({
      entityType: 'State',
      entityId: state._id,
      entityName: state.name,
      action: 'deleted',
      adminUser: req.admin,
      summary: `Deleted state ${state.name}`,
    });

    res.json({ success: true, message: 'State deleted successfully.' });
  } catch (err) {
    next(err);
  }
};

// ======================== CITIES CRUD ========================

export const listAdminCities = async (_req, res, next) => {
  try {
    const cities = await City.find().populate('state', 'name slug region').sort({ name: 1 }).lean();
    res.json({ success: true, data: cities });
  } catch (err) {
    next(err);
  }
};

export const createCity = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    payload.slug = payload.slug ? toSlug(payload.slug) : toSlug(payload.name);
    const city = await City.create(payload);

    await recordRevision({
      entityType: 'City',
      entityId: city._id,
      entityName: city.name,
      action: 'created',
      adminUser: req.admin,
      summary: `Created city ${city.name}`,
      newStatus: city.isPublished ? 'published' : 'draft',
    });

    res.status(201).json({ success: true, data: city });
  } catch (err) {
    next(err);
  }
};

export const updateCity = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (payload.name && !payload.slug) payload.slug = toSlug(payload.name);
    const city = await City.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!city) throw new AppError('City not found.', 404);

    await recordRevision({
      entityType: 'City',
      entityId: city._id,
      entityName: city.name,
      action: 'updated',
      adminUser: req.admin,
      summary: `Updated city ${city.name}`,
    });

    res.json({ success: true, data: city });
  } catch (err) {
    next(err);
  }
};

export const deleteCity = async (req, res, next) => {
  try {
    const city = await City.findById(req.params.id);
    if (!city) throw new AppError('City not found.', 404);

    const linkedPlaces = await TouristPlace.countDocuments({ city: city._id });
    if (linkedPlaces > 0) {
      throw new AppError('Cannot delete a city that has linked tourist destinations.', 409);
    }

    await city.deleteOne();
    await recordRevision({
      entityType: 'City',
      entityId: city._id,
      entityName: city.name,
      action: 'deleted',
      adminUser: req.admin,
      summary: `Deleted city ${city.name}`,
    });

    res.json({ success: true, message: 'City deleted successfully.' });
  } catch (err) {
    next(err);
  }
};

// ======================== CATEGORIES CRUD ========================

export const listAdminCategories = async (_req, res, next) => {
  try {
    const categories = await Category.find().sort({ displayOrder: 1, name: 1 }).lean();
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    payload.slug = payload.slug ? toSlug(payload.slug) : toSlug(payload.name);
    const category = await Category.create(payload);

    await recordRevision({
      entityType: 'Category',
      entityId: category._id,
      entityName: category.name,
      action: 'created',
      adminUser: req.admin,
      summary: `Created category ${category.name}`,
    });

    res.status(201).json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (payload.name && !payload.slug) payload.slug = toSlug(payload.name);
    const category = await Category.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!category) throw new AppError('Category not found.', 404);

    await recordRevision({
      entityType: 'Category',
      entityId: category._id,
      entityName: category.name,
      action: 'updated',
      adminUser: req.admin,
      summary: `Updated category ${category.name}`,
    });

    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) throw new AppError('Category not found.', 404);

    await recordRevision({
      entityType: 'Category',
      entityId: category._id,
      entityName: category.name,
      action: 'deleted',
      adminUser: req.admin,
      summary: `Deleted category ${category.name}`,
    });

    res.json({ success: true, message: 'Category deleted successfully.' });
  } catch (err) {
    next(err);
  }
};

// ======================== DESTINATIONS CRUD ========================

export const listAdminDestinations = async (req, res, next) => {
  try {
    const { status, state, search } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.verificationStatus = status;
    if (state) filter.state = state;
    if (search && search.trim()) {
      filter.name = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    }

    const places = await TouristPlace.find(filter)
      .populate('state', 'name slug region')
      .populate('city', 'name slug')
      .populate('categories', 'name slug')
      .sort({ updatedAt: -1 })
      .lean();

    res.json({ success: true, data: places });
  } catch (err) {
    next(err);
  }
};

export const getAdminDestinationById = async (req, res, next) => {
  try {
    const place = await TouristPlace.findById(req.params.id)
      .populate('state', 'name slug')
      .populate('city', 'name slug')
      .populate('categories', 'name slug')
      .populate('contentSources')
      .lean();
    if (!place) throw new AppError('Destination not found.', 404);

    const [gallery, nearbyAttractions] = await Promise.all([
      DestinationImage.find({ touristPlace: place._id }).sort({ order: 1 }).lean(),
      NearbyAttraction.find({ sourcePlace: place._id }).lean(),
    ]);

    res.json({ success: true, data: { ...place, gallery, nearbyAttractions } });
  } catch (err) {
    next(err);
  }
};

export const createDestination = async (req, res, next) => {
  try {
    const { galleryImages = [], sources = [], nearbyItems = [], ...payload } = req.body;
    payload.slug = payload.slug ? toSlug(payload.slug) : toSlug(payload.name);

    // Enforce verification workflow: newly added destinations start as draft or pending_review unless explicitly verified
    if (!payload.verificationStatus) {
      payload.verificationStatus = 'pending_review';
    }

    let sourceIds = [];
    if (Array.isArray(sources) && sources.length > 0) {
      const createdSources = await ContentSource.insertMany(
        sources.filter((s) => s.title && s.url).map((s) => ({
          title: s.title,
          organization: s.organization || 'Official Tourism',
          url: s.url,
          sourceType: s.sourceType || 'Official Tourism',
          notes: s.notes || '',
        }))
      );
      sourceIds = createdSources.map((s) => s._id);
    }

    const place = await TouristPlace.create({
      ...payload,
      contentSources: sourceIds,
    });

    if (Array.isArray(galleryImages) && galleryImages.length > 0) {
      const createdImgs = await DestinationImage.insertMany(
        galleryImages
          .filter((img) => img.url)
          .map((img, idx) => ({
            touristPlace: place._id,
            url: img.url,
            alt: img.alt || `${place.name} photograph ${idx + 1}`,
            caption: img.caption || '',
            credit: img.credit || 'TravelBharat Editorial',
            isPrimary: idx === 0,
            order: idx,
          }))
      );
      place.gallery = createdImgs.map((i) => i._id);
    }

    if (Array.isArray(nearbyItems) && nearbyItems.length > 0) {
      const createdNearby = await NearbyAttraction.insertMany(
        nearbyItems
          .filter((n) => n.name)
          .map((n) => ({
            sourcePlace: place._id,
            targetPlace: n.targetPlace || null,
            name: n.name,
            slug: n.slug || '',
            cityOrArea: n.cityOrArea || '',
            approximateDistanceKm: n.approximateDistanceKm || null,
            image: n.image || { url: '', alt: '' },
          }))
      );
      place.nearbyAttractions = createdNearby.map((n) => n._id);
    }

    await place.save();

    await recordRevision({
      entityType: 'TouristPlace',
      entityId: place._id,
      entityName: place.name,
      action: 'created',
      adminUser: req.admin,
      summary: `Created destination "${place.name}"`,
      newStatus: place.verificationStatus,
    });

    res.status(201).json({ success: true, data: place });
  } catch (err) {
    next(err);
  }
};

export const updateDestination = async (req, res, next) => {
  try {
    const existing = await TouristPlace.findById(req.params.id);
    if (!existing) throw new AppError('Destination not found.', 404);

    const { galleryImages, sources, nearbyItems, ...payload } = req.body;
    if (payload.name && !payload.slug) payload.slug = toSlug(payload.name);

    const previousStatus = existing.verificationStatus;

    if (Array.isArray(sources)) {
      const validSources = sources.filter((s) => s.title && s.url);
      const createdSources = await ContentSource.insertMany(
        validSources.map((s) => ({
          title: s.title,
          organization: s.organization || 'Official Tourism',
          url: s.url,
          sourceType: s.sourceType || 'Official Tourism',
          notes: s.notes || '',
        }))
      );
      payload.contentSources = createdSources.map((s) => s._id);
    }

    const updated = await TouristPlace.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (Array.isArray(galleryImages)) {
      await DestinationImage.deleteMany({ touristPlace: updated._id });
      const createdImgs = await DestinationImage.insertMany(
        galleryImages
          .filter((img) => img.url)
          .map((img, idx) => ({
            touristPlace: updated._id,
            url: img.url,
            alt: img.alt || `${updated.name} photograph ${idx + 1}`,
            caption: img.caption || '',
            credit: img.credit || 'TravelBharat Editorial',
            isPrimary: idx === 0,
            order: idx,
          }))
      );
      updated.gallery = createdImgs.map((i) => i._id);
      await updated.save();
    }

    if (Array.isArray(nearbyItems)) {
      await NearbyAttraction.deleteMany({ sourcePlace: updated._id });
      const createdNearby = await NearbyAttraction.insertMany(
        nearbyItems
          .filter((n) => n.name)
          .map((n) => ({
            sourcePlace: updated._id,
            targetPlace: n.targetPlace || null,
            name: n.name,
            slug: n.slug || '',
            cityOrArea: n.cityOrArea || '',
            approximateDistanceKm: n.approximateDistanceKm || null,
            image: n.image || { url: '', alt: '' },
          }))
      );
      updated.nearbyAttractions = createdNearby.map((n) => n._id);
      await updated.save();
    }

    await recordRevision({
      entityType: 'TouristPlace',
      entityId: updated._id,
      entityName: updated.name,
      action: 'updated',
      adminUser: req.admin,
      summary: `Updated destination details for "${updated.name}"`,
      previousStatus,
      newStatus: updated.verificationStatus,
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

export const deleteDestination = async (req, res, next) => {
  try {
    const place = await TouristPlace.findById(req.params.id);
    if (!place) throw new AppError('Destination not found.', 404);

    await Promise.all([
      DestinationImage.deleteMany({ touristPlace: place._id }),
      NearbyAttraction.deleteMany({ sourcePlace: place._id }),
      place.deleteOne(),
    ]);

    await recordRevision({
      entityType: 'TouristPlace',
      entityId: place._id,
      entityName: place.name,
      action: 'deleted',
      adminUser: req.admin,
      summary: `Deleted destination "${place.name}"`,
      previousStatus: place.verificationStatus,
    });

    res.json({ success: true, message: 'Destination deleted successfully.' });
  } catch (err) {
    next(err);
  }
};

// ======================== CONTENT VERIFICATION WORKFLOW ========================

export const listContentQueue = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status && status !== 'all' ? { verificationStatus: status } : {};
    const items = await TouristPlace.find(filter)
      .populate('state', 'name slug')
      .populate('city', 'name slug')
      .populate('categories', 'name slug')
      .populate('verifiedBy', 'name email')
      .sort({ updatedAt: -1 })
      .lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const listPendingContent = async (_req, res, next) => {
  try {
    const items = await TouristPlace.find({
      verificationStatus: { $in: ['draft', 'pending_review', 'verified'] },
    })
      .populate('state', 'name slug')
      .populate('city', 'name slug')
      .sort({ updatedAt: -1 })
      .lean();
    res.json({ success: true, data: items });
  } catch (err) {
    next(err);
  }
};

export const verifyContent = async (req, res, next) => {
  try {
    const place = await TouristPlace.findById(req.params.id);
    if (!place) throw new AppError('Destination not found.', 404);

    const previousStatus = place.verificationStatus;
    place.verificationStatus = 'verified';
    place.lastVerifiedDate = new Date();
    place.verifiedBy = req.admin._id;
    place.rejectionReason = '';
    await place.save();

    await recordRevision({
      entityType: 'TouristPlace',
      entityId: place._id,
      entityName: place.name,
      action: 'verified',
      adminUser: req.admin,
      summary: req.body.notes || `Marked "${place.name}" as verified`,
      previousStatus,
      newStatus: 'verified',
    });

    res.json({ success: true, data: place });
  } catch (err) {
    next(err);
  }
};

export const publishContent = async (req, res, next) => {
  try {
    const place = await TouristPlace.findById(req.params.id);
    if (!place) throw new AppError('Destination not found.', 404);

    if (place.verificationStatus === 'draft' || place.verificationStatus === 'pending_review') {
      throw new AppError(
        'Content must be verified before publishing. Run verification first.',
        400
      );
    }

    const previousStatus = place.verificationStatus;
    place.verificationStatus = 'published';
    if (!place.lastVerifiedDate) place.lastVerifiedDate = new Date();
    place.verifiedBy = place.verifiedBy || req.admin._id;
    await place.save();

    await recordRevision({
      entityType: 'TouristPlace',
      entityId: place._id,
      entityName: place.name,
      action: 'published',
      adminUser: req.admin,
      summary: `Published "${place.name}" to public encyclopedia`,
      previousStatus,
      newStatus: 'published',
    });

    res.json({ success: true, data: place });
  } catch (err) {
    next(err);
  }
};

export const rejectContent = async (req, res, next) => {
  try {
    const { reason } = req.body;
    if (!reason || !reason.trim()) {
      throw new AppError('A rejection reason is required.', 400);
    }

    const place = await TouristPlace.findById(req.params.id);
    if (!place) throw new AppError('Destination not found.', 404);

    const previousStatus = place.verificationStatus;
    place.verificationStatus = 'draft';
    place.rejectionReason = reason.trim();
    await place.save();

    await recordRevision({
      entityType: 'TouristPlace',
      entityId: place._id,
      entityName: place.name,
      action: 'rejected',
      adminUser: req.admin,
      summary: `Rejected to draft: ${reason.trim()}`,
      previousStatus,
      newStatus: 'draft',
    });

    res.json({ success: true, data: place });
  } catch (err) {
    next(err);
  }
};

export const archiveContent = async (req, res, next) => {
  try {
    const place = await TouristPlace.findById(req.params.id);
    if (!place) throw new AppError('Destination not found.', 404);

    const previousStatus = place.verificationStatus;
    place.verificationStatus = 'archived';
    await place.save();

    await recordRevision({
      entityType: 'TouristPlace',
      entityId: place._id,
      entityName: place.name,
      action: 'archived',
      adminUser: req.admin,
      summary: `Archived "${place.name}"`,
      previousStatus,
      newStatus: 'archived',
    });

    res.json({ success: true, data: place });
  } catch (err) {
    next(err);
  }
};

// ======================== GALLERY & REVISIONS & UPLOADS ========================

export const listGalleryImages = async (_req, res, next) => {
  try {
    const images = await DestinationImage.find()
      .populate('touristPlace', 'name slug')
      .sort({ createdAt: -1 })
      .lean();
    res.json({ success: true, data: images });
  } catch (err) {
    next(err);
  }
};

export const addGalleryImage = async (req, res, next) => {
  try {
    const img = await DestinationImage.create(req.body);
    await TouristPlace.findByIdAndUpdate(img.touristPlace, {
      $addToSet: { gallery: img._id },
    });
    res.status(201).json({ success: true, data: img });
  } catch (err) {
    next(err);
  }
};

export const deleteGalleryImage = async (req, res, next) => {
  try {
    const img = await DestinationImage.findByIdAndDelete(req.params.id);
    if (!img) throw new AppError('Image not found.', 404);
    await TouristPlace.findByIdAndUpdate(img.touristPlace, {
      $pull: { gallery: img._id },
    });
    res.json({ success: true, message: 'Gallery image removed.' });
  } catch (err) {
    next(err);
  }
};

export const listRevisions = async (req, res, next) => {
  try {
    const limit = Math.min(100, parseInt(req.query.limit, 10) || 40);
    const revisions = await ContentRevision.find().sort({ createdAt: -1 }).limit(limit).lean();
    res.json({ success: true, data: revisions });
  } catch (err) {
    next(err);
  }
};

export const handleImageUpload = (req, res) => {
  const files = req.files || (req.file ? [req.file] : []);
  if (!files.length) {
    return res.status(400).json({ success: false, message: 'No image file uploaded.' });
  }
  const uploaded = files.map((file) => ({
    filename: file.filename,
    url: `/uploads/${file.filename}`,
    size: file.size,
    mimetype: file.mimetype,
  }));
  res.status(201).json({ success: true, data: uploaded });
};
