import mongoose from 'mongoose';
import dotenv from 'dotenv';
import {
  AdminUser,
  Category,
  City,
  ContentRevision,
  ContentSource,
  DestinationImage,
  NearbyAttraction,
  Region,
  State,
  TouristPlace,
} from '../models/index.js';
import { connectDB } from '../config/db.js';
import { CATEGORIES_DATA, REGIONS_DATA } from './regionsAndCategories.js';
import { STATES_DATA } from './statesData.js';
import { CITIES_DATA } from './citiesData.js';
import { DESTINATIONS_PART_1 } from './destinationsPart1.js';
import { DESTINATIONS_PART_2 } from './destinationsPart2.js';

dotenv.config();

const ALL_DESTINATIONS = [...DESTINATIONS_PART_1, ...DESTINATIONS_PART_2];

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('[Seed] Clearing existing collections...');

    await Promise.all([
      Region.deleteMany({}),
      Category.deleteMany({}),
      State.deleteMany({}),
      City.deleteMany({}),
      TouristPlace.deleteMany({}),
      DestinationImage.deleteMany({}),
      NearbyAttraction.deleteMany({}),
      ContentSource.deleteMany({}),
      ContentRevision.deleteMany({}),
      AdminUser.deleteMany({}),
    ]);

    // 1. Seed Default Admin Account
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@travelbharat.in').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe@2026!';
    const adminName = process.env.ADMIN_NAME || 'TravelBharat Editorial Admin';
    const passwordHash = await AdminUser.hashPassword(adminPassword);

    const admin = await AdminUser.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'super_admin',
      isActive: true,
    });
    console.log(`[Seed] Created AdminUser: ${admin.email}`);

    // 2. Seed Regions (6)
    const regions = await Region.insertMany(REGIONS_DATA);
    const regionMap = Object.fromEntries(regions.map((r) => [r.code, r._id]));
    console.log(`[Seed] Inserted ${regions.length} Regions`);

    // 3. Seed Categories (10)
    const categories = await Category.insertMany(CATEGORIES_DATA);
    const categoryMap = Object.fromEntries(categories.map((c) => [c.slug, c._id]));
    console.log(`[Seed] Inserted ${categories.length} Categories`);

    // 4. Seed All 28 States & 8 Union Territories (36)
    const states = await State.insertMany(
      STATES_DATA.map((s) => ({
        ...s,
        regionRef: regionMap[s.region],
        isPublished: true,
        seo: {
          title: `${s.name} Tourism Guide — Cities & Places to Visit | TravelBharat`,
          description: s.shortDescription,
        },
      }))
    );
    const stateMap = Object.fromEntries(states.map((s) => [s.slug, s._id]));
    console.log(`[Seed] Inserted ${states.length} States & Union Territories`);

    // 5. Seed Representative Cities
    const cities = await City.insertMany(
      CITIES_DATA.map((c) => ({
        name: c.name,
        slug: c.slug,
        state: stateMap[c.stateSlug],
        tagline: c.tagline,
        introduction: c.introduction,
        historicalSignificance: c.historicalSignificance,
        localCulture: c.localCulture,
        famousFood: c.famousFood,
        famousAttractionsSummary: c.famousAttractionsSummary,
        bestTimeToVisit: c.bestTimeToVisit,
        heroImage: c.heroImage,
        coordinates: c.coordinates,
        isPublished: true,
      }))
    );
    const cityMap = Object.fromEntries(cities.map((c) => [c.slug, c._id]));
    console.log(`[Seed] Inserted ${cities.length} Cities`);

    // 6. Seed Tourist Destinations + Sources + Galleries
    const placeMap = {};
    const verifiedDate = new Date('2026-11-01T00:00:00Z');

    for (const item of ALL_DESTINATIONS) {
      const sourceDocs = await ContentSource.insertMany(
        (item.sources || []).map((src) => ({
          title: src.title,
          organization: src.organization,
          url: src.url,
          sourceType: src.sourceType || 'Official Tourism',
          accessedDate: verifiedDate,
        }))
      );

      const place = await TouristPlace.create({
        name: item.name,
        slug: item.slug,
        state: stateMap[item.stateSlug],
        city: cityMap[item.citySlug],
        categories: item.categorySlugs.map((slug) => categoryMap[slug]).filter(Boolean),
        destinationType: item.destinationType,
        shortDescription: item.shortDescription,
        fullDescription: item.fullDescription,
        highlights: item.highlights || [],
        historicalSignificance: item.historicalSignificance,
        bestTimeToVisit: item.bestTimeToVisit,
        visitorInfo: item.visitorInfo,
        coordinates: item.coordinates,
        heroImage: item.heroImage,
        contentSources: sourceDocs.map((s) => s._id),
        isFeatured: Boolean(item.isFeatured),
        isHiddenGem: Boolean(item.isHiddenGem),
        verificationStatus: item.verificationStatus || 'published',
        lastVerifiedDate: item.verificationStatus === 'published' ? verifiedDate : null,
        verifiedBy: item.verificationStatus === 'published' ? admin._id : null,
        seo: {
          title: `${item.name} — History, Best Time & Travel Guide | TravelBharat`,
          description: item.shortDescription,
        },
      });

      const imageDocs = await DestinationImage.insertMany(
        (item.galleryImages || [item.heroImage]).map((img, idx) => ({
          touristPlace: place._id,
          url: img.url,
          alt: img.alt || `${place.name} photograph ${idx + 1}`,
          caption: img.caption || '',
          credit: img.credit || 'Wikimedia Commons',
          isPrimary: idx === 0,
          order: idx,
        }))
      );

      place.gallery = imageDocs.map((d) => d._id);
      await place.save();
      placeMap[place.slug] = { doc: place, raw: item };
    }

    // 7. Link Nearby Attractions
    let nearbyCount = 0;
    for (const { doc: place, raw } of Object.values(placeMap)) {
      if (raw.nearbyItems && raw.nearbyItems.length > 0) {
        const nearbyDocs = await NearbyAttraction.insertMany(
          raw.nearbyItems.map((n) => ({
            sourcePlace: place._id,
            targetPlace: n.slug && placeMap[n.slug] ? placeMap[n.slug].doc._id : null,
            name: n.name,
            slug: n.slug || '',
            cityOrArea: n.cityOrArea,
            approximateDistanceKm: n.approximateDistanceKm || null,
            image: { url: n.imageUrl || '', alt: n.name },
          }))
        );
        place.nearbyAttractions = nearbyDocs.map((n) => n._id);
        await place.save();
        nearbyCount += nearbyDocs.length;
      }
    }

    // 8. Record Initial Editorial Revisions
    await ContentRevision.insertMany([
      {
        entityType: 'State',
        entityId: states[0]._id,
        entityName: 'All 28 States & 8 Union Territories',
        action: 'published',
        changedBy: admin._id,
        changedByName: admin.name,
        summary: 'Seeded verified baseline directory for all 36 Indian States and Union Territories',
        newStatus: 'published',
      },
      {
        entityType: 'TouristPlace',
        entityId: placeMap['taj-mahal'].doc._id,
        entityName: 'Taj Mahal',
        action: 'verified',
        changedBy: admin._id,
        changedByName: admin.name,
        summary: 'Verified ASI & UNESCO references and visitor advisories',
        previousStatus: 'pending_review',
        newStatus: 'published',
      },
      {
        entityType: 'TouristPlace',
        entityId: placeMap['city-palace-udaipur'].doc._id,
        entityName: 'City Palace, Udaipur',
        action: 'created',
        changedBy: admin._id,
        changedByName: admin.name,
        summary: 'Submitted for editorial verification of current visitor timings',
        newStatus: 'pending_review',
      },
    ]);

    console.log(
      `[Seed] Inserted ${ALL_DESTINATIONS.length} Tourist Destinations & ${nearbyCount} Nearby Attractions`
    );
    console.log('[Seed] TravelBharat database seeded successfully!');
  } catch (err) {
    console.error('[Seed] Error seeding database:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
