import { Router } from 'express';
import {
  getAdminProfile,
  loginAdmin,
  updateAdminPassword,
} from '../controllers/adminAuthController.js';
import {
  addGalleryImage,
  archiveContent,
  createCategory,
  createCity,
  createDestination,
  createState,
  deleteCategory,
  deleteCity,
  deleteDestination,
  deleteGalleryImage,
  deleteState,
  getAdminDestinationById,
  getDashboardStats,
  getReports,
  handleImageUpload,
  listAdminCategories,
  listAdminCities,
  listAdminDestinations,
  listAdminStates,
  listContentQueue,
  listGalleryImages,
  listPendingContent,
  listRevisions,
  publishContent,
  rejectContent,
  updateCategory,
  updateCity,
  updateDestination,
  updateState,
  verifyContent,
} from '../controllers/adminCrudController.js';
import { requireAdminAuth } from '../middleware/auth.js';
import { authRateLimiter } from '../middleware/rateLimiter.js';
import { uploadImage } from '../config/multer.js';

const router = Router();

// Public Admin Auth Route
router.post('/auth/login', authRateLimiter, loginAdmin);

// Protected Admin Routes
router.use(requireAdminAuth);

router.get('/auth/me', getAdminProfile);
router.put('/auth/password', updateAdminPassword);

router.get('/dashboard', getDashboardStats);
router.get('/reports', getReports);
router.get('/revisions', listRevisions);

// States CRUD
router.get('/states', listAdminStates);
router.post('/states', createState);
router.put('/states/:id', updateState);
router.delete('/states/:id', deleteState);

// Cities CRUD
router.get('/cities', listAdminCities);
router.post('/cities', createCity);
router.put('/cities/:id', updateCity);
router.delete('/cities/:id', deleteCity);

// Categories CRUD
router.get('/categories', listAdminCategories);
router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

// Destinations CRUD
router.get('/destinations', listAdminDestinations);
router.get('/destinations/:id', getAdminDestinationById);
router.post('/destinations', createDestination);
router.put('/destinations/:id', updateDestination);
router.delete('/destinations/:id', deleteDestination);

// Gallery Management & Uploads
router.get('/gallery', listGalleryImages);
router.post('/gallery', addGalleryImage);
router.delete('/gallery/:id', deleteGalleryImage);
router.post('/uploads', uploadImage.array('images', 10), handleImageUpload);

// Verification Workflow
router.get('/content', listContentQueue);
router.get('/content/pending', listPendingContent);
router.patch('/content/:id/verify', verifyContent);
router.patch('/content/:id/publish', publishContent);
router.patch('/content/:id/reject', rejectContent);
router.patch('/content/:id/archive', archiveContent);

export default router;
