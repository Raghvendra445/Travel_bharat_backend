import mongoose from 'mongoose';

const destinationImageSchema = new mongoose.Schema(
  {
    touristPlace: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TouristPlace',
      required: true,
    },
    url: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
    },
    alt: {
      type: String,
      required: [true, 'Descriptive alt text is required'],
      trim: true,
    },
    caption: {
      type: String,
      default: '',
      trim: true,
    },
    credit: {
      type: String,
      default: 'Wikimedia Commons',
      trim: true,
    },
    sourceUrl: {
      type: String,
      default: '',
    },
    isPrimary: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

destinationImageSchema.index({ touristPlace: 1, order: 1 });

export default mongoose.model('DestinationImage', destinationImageSchema);
