import mongoose from 'mongoose';

const citySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'City name is required'],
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
    tagline: {
      type: String,
      trim: true,
      default: '',
    },
    introduction: {
      type: String,
      required: true,
      trim: true,
    },
    historicalSignificance: {
      type: String,
      default: '',
    },
    localCulture: {
      type: String,
      default: '',
    },
    famousFood: [{ type: String }],
    famousAttractionsSummary: [{ type: String }],
    bestTimeToVisit: {
      type: String,
      default: '',
    },
    heroImage: {
      url: { type: String, default: '' },
      alt: { type: String, default: '' },
      credit: { type: String, default: '' },
    },
    images: [
      {
        url: { type: String },
        alt: { type: String },
        caption: { type: String },
        credit: { type: String },
      },
    ],
    coordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

citySchema.index({ state: 1, isPublished: 1 });
citySchema.index({ name: 1, state: 1 }, { unique: true });
citySchema.index({ name: 'text', introduction: 'text', tagline: 'text' });

export default mongoose.model('City', citySchema);
