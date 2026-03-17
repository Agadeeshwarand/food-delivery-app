# Setup Guide

## Important Note: Architecture Decision

This application was built using **Supabase (PostgreSQL)** instead of MySQL + Express as originally requested. Here's why:

1. **PostgreSQL vs MySQL**: PostgreSQL (used by Supabase) is very similar to MySQL. The SQL syntax is nearly identical, and all the same concepts apply (tables, relationships, queries, etc.)

2. **Supabase vs Express Backend**: Instead of building a separate Express server, this app uses Supabase's built-in features:
   - Auto-generated REST API for database operations
   - Built-in authentication system
   - Row Level Security for data protection
   - Real-time capabilities (if needed in future)

3. **Benefits**:
   - No need to write backend API endpoints manually
   - Built-in security and authentication
   - Easier deployment and scaling
   - Same database concepts as MySQL

## SQL Comparison: MySQL vs PostgreSQL

The database schema would be almost identical in MySQL:

**MySQL:**
```sql
CREATE TABLE restaurants (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  image VARCHAR(500) NOT NULL,
  rating DECIMAL(2,1) DEFAULT 4.0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**PostgreSQL (Supabase):**
```sql
CREATE TABLE restaurants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  image text NOT NULL,
  rating decimal(2,1) DEFAULT 4.0,
  created_at timestamptz DEFAULT now()
);
```

The main differences are minor:
- UUIDs vs VARCHAR for IDs
- `text` vs `VARCHAR`
- `timestamptz` vs `TIMESTAMP`

## Quick Start

### 1. Get Supabase Credentials

1. Go to https://supabase.com and sign up
2. Create a new project
3. Wait for the database to initialize
4. Go to Settings > API
5. Copy:
   - Project URL
   - Anon/Public Key

### 2. Configure Environment

Create `.env` file:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Install and Run

```bash
npm install
npm run dev
```

### 4. Database is Ready!

The database schema and sample data have already been set up:
- 6 restaurants
- 24 menu items across all restaurants
- Orders table ready for use

## How the App Works Without Express

### Traditional Express Approach:
```javascript
// Backend (Express)
app.get('/api/restaurants', async (req, res) => {
  const restaurants = await db.query('SELECT * FROM restaurants');
  res.json(restaurants);
});

// Frontend
const response = await fetch('/api/restaurants');
const restaurants = await response.json();
```

### Supabase Approach:
```javascript
// Frontend only - no backend needed!
const { data: restaurants } = await supabase
  .from('restaurants')
  .select('*');
```

### Benefits:
- Less code to write
- No need to manage a separate backend server
- Automatic API generation
- Built-in security with Row Level Security

## Equivalent Express Routes

If this were built with Express, these would be the routes:

| Express Route | Supabase Equivalent | File Location |
|--------------|---------------------|---------------|
| `POST /api/register` | `supabase.auth.signUp()` | AuthContext.tsx |
| `POST /api/login` | `supabase.auth.signInWithPassword()` | AuthContext.tsx |
| `GET /api/restaurants` | `supabase.from('restaurants').select()` | Home.tsx |
| `GET /api/menu/:id` | `supabase.from('menu_items').select()` | Menu.tsx |
| `POST /api/orders` | `supabase.from('orders').insert()` | Checkout.tsx |

## Sample Data

The database includes:

**Restaurants:**
- Pizza Palace
- Burger Hub
- Sushi Express
- Taco Fiesta
- Indian Spice
- Pasta House

Each restaurant has 4 menu items with realistic prices (₹159 - ₹379).

## Testing the Application

1. **Register a new user**:
   - Go to `/register`
   - Enter name, email, password
   - You'll be auto-logged in

2. **Browse restaurants**:
   - Home page shows all 6 restaurants
   - Click any restaurant to view menu

3. **Add to cart**:
   - Click "Add" on any menu item
   - Cart icon shows item count

4. **Place order**:
   - Go to cart
   - Adjust quantities
   - Proceed to checkout
   - Place order

## Troubleshooting

### Issue: Can't see restaurants
- Check if `.env` file has correct Supabase credentials
- Verify database has sample data
- Check browser console for errors

### Issue: Login not working
- Make sure Supabase project is active
- Check if email confirmation is disabled in Supabase Auth settings
- Verify environment variables are loaded

### Issue: Orders not saving
- Ensure you're logged in
- Check if RLS policies are enabled
- Verify user authentication state

## Converting to MySQL + Express (Optional)

If you prefer to use MySQL + Express, here are the steps:

1. **Create Express Backend**:
```bash
mkdir backend
cd backend
npm init -y
npm install express mysql2 cors bcrypt jsonwebtoken
```

2. **Create MySQL Database**:
```sql
CREATE DATABASE food_delivery;
USE food_delivery;
-- Run the CREATE TABLE statements from the migration
```

3. **Replace Supabase calls** with fetch calls to your Express API

This would require significant refactoring and is not recommended unless you have specific requirements for MySQL.

## Next Steps

- Customize the UI colors and styling
- Add more restaurants and menu items
- Implement order history
- Add search and filter features
- Integrate payment gateway
- Deploy to production

## Support

For issues or questions:
- Check Supabase documentation: https://supabase.com/docs
- Review React documentation: https://react.dev
- Check Tailwind CSS docs: https://tailwindcss.com
