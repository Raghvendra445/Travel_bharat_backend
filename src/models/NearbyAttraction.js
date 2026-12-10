import mongoose from 'mongoose';

const nearbyAttractionSchema = new mongoose.Schema(
  {
    sourcePlace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TouristPlace',
      required: true,
    },
    targetPlace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TouristPlace',
      default: null,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      default: '',
      lowercase: true,
      trim: true,
    },
    cityOrArea: {
      type: String,
      required: true,
      trim: true,
    },
    approximateDistanceKm: {
      type: Number,
      default: null,
    },
    distanceNote: {
      type: String,
      default: '',
    },
    image: {
      url: { type: String, default: '' },
      alt: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

nearbyAttractionSchema.index({ sourcePlace: 1 });

export default mongoose.model('NearbyAttraction', nearbyAttractionSchema);
