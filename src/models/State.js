import mongoose from 'mongoose';

const stateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'State or UT name is required'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    isoCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ['State', 'Union Territory'],
      default: 'State',
    },
    capital: {
      type: String,
      required: [true, 'Capital is required'],
      trim: true,
    },
    region: {
      type: String,
      required: true,
      enum: ['North', 'South', 'East', 'West', 'Central', 'Northeast'],
    },
    regionRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Region',
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
    },
    overview: {
      geography: { type: String, default: '' },
      culturalIdentity: { type: String, default: '' },
      historicalBackground: { type: String, default: '' },
      famousTraditions: [{ type: String }],
      majorAttractions: [{ type: String }],
    },
    travelInfo: {
      bestSeason: { type: String, default: '' },
      climateOverview: { type: String, default: '' },
      generalTips: [{ type: String }],
      regionalSpecialties: [{ type: String }],
    },
    heroImage: {
      url: { type: String, default: '' },
      alt: { type: String, default: '' },
      credit: { type: String, default: '' },
    },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
    officialTourismUrl: {
      type: String,
      default: '',
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    seo: {
      title: { type: String, default: '' },
      description: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

stateSchema.index({ region: 1, isPublished: 1 });
stateSchema.index({ name: 'text', capital: 'text', shortDescription: 'text' });

export default mongoose.model('State', stateSchema);
