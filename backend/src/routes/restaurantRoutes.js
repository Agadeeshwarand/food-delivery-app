import { Router } from 'express';
import { getMenuByRestaurant, listRestaurants } from '../controllers/restaurantController.js';

const router = Router();

router.get('/', listRestaurants);
router.get('/:id/menu', getMenuByRestaurant);

export default router;

