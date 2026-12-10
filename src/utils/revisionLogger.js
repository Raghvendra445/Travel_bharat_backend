import ContentRevision from '../models/ContentRevision.js';

export const recordRevision = async ({
  entityType,
  entityId,
  entityName,
  action,
  adminUser = null,
  summary = '',
  previousStatus = '',
  newStatus = '',
  snapshot = null,
}) => {
  try {
    await ContentRevision.create({
      entityType,
      entityId,
      entityName,
      action,
      changedBy: adminUser?._id || null,
      changedByName: adminUser?.name || 'System',
      summary,
      previousStatus,
      newStatus,
      snapshot,
    });
  } catch (err) {
    console.error('[RevisionLogger] Failed to record revision:', err.message);
  }
};
