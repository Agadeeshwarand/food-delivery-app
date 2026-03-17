import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function unsplash(photoId) {
  // Stable Unsplash CDN URLs (no dynamic source.unsplash.com redirects).
  // Keep them cropped and optimized consistently.
  const base = `https://images.unsplash.com/${photoId}`;
  return `${base}?auto=format&fit=crop&w=900&q=80`;
}

function hashToIndex(input, mod) {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return mod === 0 ? 0 : h % mod;
}

function pick(pool, key) {
  return pool[hashToIndex(key, pool.length)] || pool[0];
}

// Curated, stable photos (multiple per category so items don't look identical)
const POOL = {
  // Restaurants (generic)
  restaurant: [
    unsplash('photo-1555396273-367ea4eb4db5'),
    unsplash('photo-1504674900247-0877df9cc836'),
    unsplash('photo-1414235077428-338989a2e8c0'),
  ],

  // Food items (category-specific)
  biryani: [
    unsplash('photo-1603894584373-5ac82b2ae398'),
    unsplash('photo-1631515243349-e0cb75fb8d3a'),
  ],
  pizza: [
    unsplash('photo-1548365328-9f547fb0953a'),
    unsplash('photo-1772494047889-4a7beb5dbad0'),
    unsplash('photo-1649688423692-308d2fc1027d'),
    unsplash('photo-1751200884901-c1c6f43ae1d6'),
    unsplash('photo-1579824218206-e70b13561132'),
  ],
  burger: [
    unsplash('photo-1550547660-d9450f859349'),
    unsplash('photo-1553979459-d2229ba7433b'),
    unsplash('photo-1626414375186-12406f7e95f1'),
    unsplash('photo-1627781962452-6b468257844b'),
    unsplash('photo-1603508102983-99b101395d1a'),
    unsplash('photo-1508736793122-f516e3ba5569'),
  ],
  dosa: [
    unsplash('photo-1589301760014-d929f3979dbc'),
    unsplash('photo-1751560455942-f859f1215826'),
    unsplash('photo-1743615467363-250466982515'),
    unsplash('photo-1743615467204-8fdaa85ff2db'),
    unsplash('photo-1756757077703-26dc3ba7e853'),
    unsplash('photo-1668236499396-a62d2d1cb0cf'),
  ],
  shawarma: [
    unsplash('photo-1604908176997-4318d5c1a3c1'),
    unsplash('photo-1529006557810-274b9b2fc783'),
    unsplash('photo-1744534637339-4ecf53d1b800'),
    unsplash('photo-1756362847925-71c792d6729c'),
    unsplash('photo-1530469912745-a215c6b256ea'),
  ],
  pasta: [
    unsplash('photo-1521389508051-d7ffb5dc8c1b'),
    unsplash('photo-1551183053-bf91a1d81141'),
  ],
  chinese: [
    unsplash('photo-1540189549336-e6e99c3679fe'),
    unsplash('photo-1741243413074-f87bd31f4971'),
    unsplash('photo-1578419997901-b409e7e400b8'),
    unsplash('photo-1752924349474-d717ed874d98'),
    unsplash('photo-1763994682399-fc8d7612c21e'),
    unsplash('photo-1768634003113-42903d7ffe1b'),
  ],
  tacos: [
    unsplash('photo-1552332386-f8dd00dc2f85'),
    unsplash('photo-1464219222984-216ebffaaf85'),
  ],
  paneer: [
    unsplash('photo-1604909054022-73f0f9b2a7c5'),
    unsplash('photo-1701579231378-3726490a407b'),
    unsplash('photo-1657186618738-9dfbcee196b7'),
    unsplash('photo-1756757077703-26dc3ba7e853'),
    unsplash('photo-1668236499396-a62d2d1cb0cf'),
  ],
  dessert: [
    unsplash('photo-1541976844346-f18aeac57b06'),
    unsplash('photo-1706145787134-01a647fb8edb'),
    unsplash('photo-1639744093694-4225490cf1d1'),
    unsplash('photo-1758910536889-43ce7b3199fd'),
    unsplash('photo-1504674900247-0877df9cc836'),
  ],
};

const RESTAURANTS = [
  { name: 'A2B Veg Restaurant', cuisine: 'South Indian, Veg', rating: 4.6, image: pick(POOL.restaurant, 'A2B') },
  { name: 'SS Hyderabad Biryani', cuisine: 'Biryani, Indian', rating: 4.5, image: pick(POOL.restaurant, 'Biryani') },
  { name: "Domino’s Style Pizza Hub", cuisine: 'Pizza, Italian', rating: 4.2, image: pick(POOL.restaurant, 'Pizza') },
  { name: 'Chinese Wok Express', cuisine: 'Chinese, Asian', rating: 4.1, image: pick(POOL.restaurant, 'Chinese') },
  { name: 'Burger Street', cuisine: 'Burgers, Fast Food', rating: 4.0, image: pick(POOL.restaurant, 'Burger') },
  { name: 'Madras Meals', cuisine: 'South Indian, Meals', rating: 4.4, image: pick(POOL.restaurant, 'Meals') },
  { name: 'BBQ Nation Style Grill', cuisine: 'BBQ, Grill', rating: 4.3, image: pick(POOL.restaurant, 'BBQ') },
  { name: 'Taco Fiesta', cuisine: 'Mexican, Tacos', rating: 4.0, image: pick(POOL.restaurant, 'Taco') },
  { name: 'Pasta House', cuisine: 'Pasta, Italian', rating: 4.1, image: pick(POOL.restaurant, 'Pasta') },
  { name: 'Dosa Corner', cuisine: 'Dosa, South Indian', rating: 4.5, image: pick(POOL.restaurant, 'Dosa') },
  { name: 'Arabian Nights Shawarma', cuisine: 'Shawarma, Arabian', rating: 4.2, image: pick(POOL.restaurant, 'Shawarma') },
  { name: 'Punjabi Dhaba', cuisine: 'North Indian, Punjabi', rating: 4.3, image: pick(POOL.restaurant, 'Punjabi') },
];

const MENU = {
  'A2B Veg Restaurant': [
    { name: 'Mini Tiffin', price: 220, isVeg: true, category: 'dosa' },
    { name: 'Masala Dosa', price: 140, isVeg: true, category: 'dosa' },
    { name: 'Idli Sambar (4 pcs)', price: 120, isVeg: true, category: 'dosa' },
    { name: 'Pongal', price: 130, isVeg: true, category: 'dosa' },
    { name: 'South Indian Meals', price: 260, isVeg: true, category: 'dosa' },
    { name: 'Filter Coffee', price: 60, isVeg: true, category: 'dosa' },
  ],
  'SS Hyderabad Biryani': [
    { name: 'Chicken Dum Biryani', price: 280, isVeg: false, category: 'biryani' },
    { name: 'Mutton Biryani', price: 360, isVeg: false, category: 'biryani' },
    { name: 'Egg Biryani', price: 220, isVeg: false, category: 'biryani' },
    { name: 'Veg Biryani', price: 200, isVeg: true, category: 'biryani' },
    { name: 'Chicken 65', price: 240, isVeg: false, category: 'grill' },
    { name: 'Double Ka Meetha', price: 140, isVeg: true, category: 'dessert' },
  ],
  "Domino’s Style Pizza Hub": [
    { name: 'Margherita Pizza', price: 199, isVeg: true, category: 'pizza' },
    { name: 'Farmhouse Pizza', price: 299, isVeg: true, category: 'pizza' },
    { name: 'Paneer Tikka Pizza', price: 319, isVeg: true, category: 'pizza' },
    { name: 'Pepperoni Pizza', price: 349, isVeg: false, category: 'pizza' },
    { name: 'Garlic Breadsticks', price: 149, isVeg: true, category: 'pizza' },
    { name: 'Choco Lava Cake', price: 129, isVeg: true, category: 'dessert' },
  ],
  'Chinese Wok Express': [
    { name: 'Hakka Noodles', price: 180, isVeg: true, category: 'chinese' },
    { name: 'Chicken Fried Rice', price: 220, isVeg: false, category: 'chinese' },
    { name: 'Veg Manchurian', price: 190, isVeg: true, category: 'chinese' },
    { name: 'Chilli Chicken', price: 260, isVeg: false, category: 'chinese' },
    { name: 'Schezwan Noodles', price: 210, isVeg: true, category: 'chinese' },
    { name: 'Spring Rolls', price: 160, isVeg: true, category: 'chinese' },
  ],
  'Burger Street': [
    { name: 'Classic Veg Burger', price: 149, isVeg: true, category: 'burger' },
    { name: 'Crispy Chicken Burger', price: 199, isVeg: false, category: 'burger' },
    { name: 'Peri Peri Fries', price: 129, isVeg: true, category: 'burger' },
    { name: 'Chicken Popcorn', price: 179, isVeg: false, category: 'burger' },
    { name: 'Cheese Burst Burger', price: 219, isVeg: false, category: 'burger' },
  ],
  'Madras Meals': [
    { name: 'Full Meals', price: 270, isVeg: true, category: 'dosa' },
    { name: 'Parotta with Salna', price: 160, isVeg: false, category: 'dosa' },
    { name: 'Chicken Gravy', price: 220, isVeg: false, category: 'grill' },
    { name: 'Curd Rice', price: 120, isVeg: true, category: 'dosa' },
    { name: 'Sambar Rice', price: 140, isVeg: true, category: 'dosa' },
  ],
  'BBQ Nation Style Grill': [
    { name: 'Grilled Chicken Platter', price: 399, isVeg: false, category: 'grill' },
    { name: 'BBQ Paneer Tikka', price: 299, isVeg: true, category: 'grill' },
    { name: 'Smoked Chicken Wings', price: 349, isVeg: false, category: 'grill' },
    { name: 'Veg Grill Platter', price: 279, isVeg: true, category: 'grill' },
    { name: 'Brownie with Ice Cream', price: 199, isVeg: true, category: 'dessert' },
  ],
  'Taco Fiesta': [
    { name: 'Veg Taco', price: 159, isVeg: true, category: 'tacos' },
    { name: 'Chicken Taco', price: 199, isVeg: false, category: 'tacos' },
    { name: 'Nachos with Salsa', price: 179, isVeg: true, category: 'tacos' },
    { name: 'Mexican Burrito Bowl', price: 259, isVeg: true, category: 'tacos' },
    { name: 'Churros', price: 149, isVeg: true, category: 'dessert' },
  ],
  'Pasta House': [
    { name: 'Alfredo Pasta (Veg)', price: 249, isVeg: true, category: 'pasta' },
    { name: 'Arrabbiata Pasta', price: 239, isVeg: true, category: 'pasta' },
    { name: 'Chicken White Sauce Pasta', price: 299, isVeg: false, category: 'pasta' },
    { name: 'Garlic Bread', price: 129, isVeg: true, category: 'pasta' },
    { name: 'Tiramisu (Slice)', price: 199, isVeg: true, category: 'dessert' },
  ],
  'Dosa Corner': [
    { name: 'Ghee Roast Dosa', price: 170, isVeg: true, category: 'dosa' },
    { name: 'Onion Uttapam', price: 160, isVeg: true, category: 'dosa' },
    { name: 'Set Dosa', price: 140, isVeg: true, category: 'dosa' },
    { name: 'Vada (2 pcs)', price: 110, isVeg: true, category: 'dosa' },
    { name: 'Rava Dosa', price: 180, isVeg: true, category: 'dosa' },
  ],
  'Arabian Nights Shawarma': [
    { name: 'Chicken Shawarma Roll', price: 179, isVeg: false, category: 'shawarma' },
    { name: 'Paneer Shawarma Roll', price: 169, isVeg: true, category: 'shawarma' },
    { name: 'Falafel Wrap', price: 189, isVeg: true, category: 'shawarma' },
    { name: 'Hummus with Pita', price: 159, isVeg: true, category: 'shawarma' },
    { name: 'Arabic Kuboos + Chicken', price: 249, isVeg: false, category: 'shawarma' },
  ],
  'Punjabi Dhaba': [
    { name: 'Paneer Butter Masala', price: 260, isVeg: true, category: 'paneer' },
    { name: 'Butter Naan (2 pcs)', price: 90, isVeg: true, category: 'paneer' },
    { name: 'Dal Makhani', price: 220, isVeg: true, category: 'paneer' },
    { name: 'Chicken Tikka Masala', price: 320, isVeg: false, category: 'grill' },
    { name: 'Jeera Rice', price: 160, isVeg: true, category: 'paneer' },
    { name: 'Gulab Jamun (2 pcs)', price: 110, isVeg: true, category: 'dessert' },
  ],
};

async function seedRestaurantsAndMenu() {
  const existing = await prisma.restaurant.findMany({ select: { id: true, name: true } });
  const existingNames = new Set(existing.map((r) => r.name));

  // Create missing restaurants
  for (const r of RESTAURANTS) {
    if (existingNames.has(r.name)) continue;
    await prisma.restaurant.create({ data: r });
  }

  // Refresh mapping
  const allRestaurants = await prisma.restaurant.findMany({ select: { id: true, name: true } });
  const byName = new Map(allRestaurants.map((r) => [r.name, r.id]));

  // Upgrade restaurant images to deterministic URLs (if needed)
  const restaurantImages = await prisma.restaurant.findMany({
    select: { id: true, name: true, image: true },
  });
  for (const r of restaurantImages) {
    if (!r.image || !r.image.includes('images.unsplash.com')) {
      await prisma.restaurant.update({
        where: { id: r.id },
        data: { image: (RESTAURANTS.find((x) => x.name === r.name)?.image) || POOL.restaurant[0] },
      });
    }
  }

  let createdItems = 0;
  for (const [restName, items] of Object.entries(MENU)) {
    const restaurantId = byName.get(restName);
    if (!restaurantId) continue;

    for (let idx = 0; idx < items.length; idx += 1) {
      const item = items[idx];
      const exists = await prisma.menuItem.findFirst({
        where: { restaurantId, name: item.name },
        select: { id: true },
      });
      if (exists) continue;
      const category = item.category || 'dosa';
      const pool = POOL[category] || POOL.dosa;
      const image = pool[idx % pool.length];
      await prisma.menuItem.create({
        data: {
          restaurantId,
          name: item.name,
          price: item.price,
          image,
          isVeg: item.isVeg,
        },
      });
      createdItems += 1;
    }
  }

  // Ensure every menu item has a category-correct, non-repeating (per item) image.
  const allMenu = await prisma.menuItem.findMany({
    include: { restaurant: { select: { name: true } } },
  });

  for (const mi of allMenu) {
    const restName = mi.restaurant?.name || '';
    const def = MENU?.[restName]?.find((x) => x.name === mi.name);
    const category = def?.category || 'dosa';
    const pool = POOL[category] || POOL.dosa;
    const menuList = MENU?.[restName] || [];
    const idx = menuList.findIndex((x) => x.name === mi.name);
    const image = idx >= 0 ? pool[idx % pool.length] : pick(pool, `${restName}-${mi.name}`);

    if (mi.image !== image) {
      await prisma.menuItem.update({
        where: { id: mi.id },
        data: { image },
      });
    }
  }

  const restaurantCount = await prisma.restaurant.count();
  const menuCount = await prisma.menuItem.count();

  // eslint-disable-next-line no-console
  console.log(`Seed complete. Restaurants: ${restaurantCount}, MenuItems: ${menuCount} (+${createdItems} new items, updated menu images)`);
}

async function main() {
  await seedRestaurantsAndMenu();
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

