import { Router } from 'express';
import {
  getCategories,
  getCategoryBySlug,
  getCities,
  getCityBySlug,
  getCityDestinations,
  getDestinationBySlug,
  getDestinations,
  getMapDestinations,
  getRegions,
  getStateBySlug,
  getStateCities,
  getStateDestinations,
  getStates,
  globalSearch,
  searchSuggestions,
} from '../controllers/publicController.js';

const router = Router();

router.get('/regions', getRegions);

router.get('/states', getStates);
router.get('/states/:slug', getStateBySlug);
router.get('/states/:stateSlug/cities', getStateCities);
router.get('/states/:stateSlug/destinations', getStateDestinations);

router.get('/cities', getCities);
router.get('/cities/:slug', getCityBySlug);
router.get('/cities/:citySlug/destinations', getCityDestinations);

router.get('/destinations', getDestinations);
router.get('/destinations/:slug', getDestinationBySlug);

router.get('/categories', getCategories);
router.get('/categories/:slug', getCategoryBySlug);

router.get('/search', globalSearch);
router.get('/search/suggestions', searchSuggestions);

router.get('/map/destinations', getMapDestinations);

export default router;
