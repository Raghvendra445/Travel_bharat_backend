import mongoose from 'mongoose';

const contentSourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    organization: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    sourceType: {
      type: String,
      enum: ['Official Tourism', 'ASI', 'UNESCO', 'Government Portal', 'Reference'],
      default: 'Official Tourism',
    },
    accessedDate: {
      type: Date,
      default: Date.now,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export default mongoose.model('ContentSource', contentSourceSchema);
