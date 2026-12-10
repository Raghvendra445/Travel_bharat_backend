import mongoose from 'mongoose';

const contentRevisionSchema = new mongoose.Schema(
  {
    entityType: {
      type: String,
      enum: ['State', 'City', 'TouristPlace', 'Category'],
      required: true,
    },
    entityId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    entityName: {
      type: String,
      required: true,
    },
    action: {
      type: String,
      enum: ['created', 'updated', 'verified', 'published', 'rejected', 'archived', 'deleted'],
      required: true,
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AdminUser',
      default: null,
    },
    changedByName: {
      type: String,
      default: 'System',
    },
    summary: {
      type: String,
      default: '',
    },
    previousStatus: {
      type: String,
      default: '',
    },
    newStatus: {
      type: String,
      default: '',
    },
    snapshot: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  { timestamps: true }
);

contentRevisionSchema.index({ entityType: 1, entityId: 1, createdAt: -1 });
contentRevisionSchema.index({ createdAt: -1 });

export default mongoose.model('ContentRevision', contentRevisionSchema);
