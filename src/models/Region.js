import mongoose from 'mongoose';

const regionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Region name is required'],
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
    code: {
      type: String,
      required: true,
      unique: true,
      enum: ['North', 'South', 'East', 'West', 'Central', 'Northeast'],
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    heroImage: {
      url: { type: String, default: '' },
      alt: { type: String, default: '' },
      credit: { type: String, default: '' },
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Region', regionSchema);
