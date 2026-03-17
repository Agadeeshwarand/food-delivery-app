import { prisma } from '../config/prisma.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok, fail } from '../utils/response.js';

export const listRestaurants = asyncHandler(async (req, res) => {
  const restaurants = await prisma.restaurant.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, image: true, rating: true, cuisine: true },
  });
  return ok(res, restaurants, 'Restaurants');
});

export const getMenuByRestaurant = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const restaurant = await prisma.restaurant.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      image: true,
      rating: true,
      cuisine: true,
      menuItems: {
        orderBy: { createdAt: 'desc' },
        select: { id: true, name: true, price: true, image: true, isVeg: true },
      },
    },
  });

  if (!restaurant) return fail(res, 404, 'Restaurant not found');
  return ok(res, restaurant, 'Menu');
});

