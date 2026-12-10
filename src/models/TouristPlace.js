import mongoose from 'mongoose';

const touristPlaceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Destination name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'State',
      required: [true, 'State reference is required'],
    },
    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'City',
      required: [true, 'City reference is required'],
    },
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true,
      },
    ],
    destinationType: {
      type: String,
      enum: [
        'Monument',
        'Fort & Palace',
        'Temple & Shrine',
        'Natural Wonder',
        'Hill Station',
        'Beach & Island',
        'Wildlife Sanctuary',
        'Cultural Landscape',
        'Archaeological Site',
        'Museum & Gallery',
        'Lake & Waterfall',
      ],
      default: 'Monument',
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
    },
    fullDescription: {
      type: String,
      required: [true, 'Full description is required'],
      trim: true,
    },
    highlights: [{ type: String }],
    historicalSignificance: {
      summary: { type: String, default: '' },
      architecture: { type: String, default: '' },
      culturalImportance: { type: String, default: '' },
      heritageStatus: { type: String, default: '' },
    },
    bestTimeToVisit: {
      summary: { type: String, default: '' },
      recommendedSeasons: [
        {
          type: String,
          enum: ['Winter', 'Summer', 'Monsoon', 'Autumn', 'Spring', 'Year-round'],
        },
      ],
      summer: { type: String, default: '' },
      monsoon: { type: String, default: '' },
      winter: { type: String, default: '' },
    },
    visitorInfo: {
      address: { type: String, default: 'Information not available' },
      entryFee: { type: String, default: 'Information not available' },
      timings: { type: String, default: 'Information not available' },
      recommendedDuration: { type: String, default: 'Information not available' },
      accessibility: { type: String, default: 'Information not available' },
      officialWebsite: { type: String, default: '' },
    },
    coordinates: {
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
      isVerified: { type: Boolean, default: false },
    },
    heroImage: {
      url: { type: String, required: true },
      alt: { type: String, required: true },
      caption: { type: String, default: '' },
      credit: { type: String, default: 'Wikimedia Commons' },
    },
    gallery: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'DestinationImage',
      },
    ],
    nearbyAttractions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'NearbyAttraction',
      },
    ],
    contentSources: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ContentSource',
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isHiddenGem: {
      type: Boolean,
      default: false,
    },
    verificationStatus: {
      type: String,
      enum: ['draft', 'pending_review', 'verified', 'published', 'archived'],
      default: 'draft',
    },
    rejectionReason: {
      type: String,
      default: '',
    },
    lastVerifiedDate: {
      type: Date,
      default: null,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AdminUser',
      default: null,
    },
    viewsCount: {
      type: Number,
      default: 0,
    },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
      keywords: [{ type: String }],
    },
  },
  { timestamps: true }
);

touristPlaceSchema.index({ state: 1, verificationStatus: 1 });
touristPlaceSchema.index({ city: 1, verificationStatus: 1 });
touristPlaceSchema.index({ categories: 1, verificationStatus: 1 });
touristPlaceSchema.index({ verificationStatus: 1, isFeatured: 1, isHiddenGem: 1 });
touristPlaceSchema.index({
  name: 'text',
  shortDescription: 'text',
  fullDescription: 'text',
  destinationType: 'text',
});

export default mongoose.model('TouristPlace', touristPlaceSchema);
