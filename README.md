# FoodExpress - Food Delivery Application

A modern full-stack food delivery web application similar to Swiggy/Zomato, built with React, TypeScript, and Supabase.

## Features

- User Registration and Login
- Browse Restaurants
- View Restaurant Menus
- Add Items to Cart
- Place Orders
- Responsive Design
- Clean and Modern UI

## Tech Stack

**Frontend:**
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (Icons)

**Backend & Database:**
- Supabase (PostgreSQL database)
- Supabase Auth (Authentication)
- Row Level Security (RLS)

## Project Structure

```
src/
├── components/
│   └── Navbar.tsx          # Navigation bar component
├── contexts/
│   ├── AuthContext.tsx     # Authentication state management
│   └── CartContext.tsx     # Shopping cart state management
├── hooks/
│   └── useNavigate.ts      # Custom routing hooks
├── lib/
│   └── supabase.ts         # Supabase client configuration
├── pages/
│   ├── Login.tsx           # Login page
│   ├── Register.tsx        # Registration page
│   ├── Home.tsx            # Restaurant listing page
│   ├── Menu.tsx            # Restaurant menu page
│   ├── Cart.tsx            # Shopping cart page
│   └── Checkout.tsx        # Checkout and order placement
└── App.tsx                 # Main app component with routing
```

## Database Schema

### Tables

**restaurants**
- id (uuid, primary key)
- name (text)
- image (text)
- rating (decimal)
- created_at (timestamp)

**menu_items**
- id (uuid, primary key)
- restaurant_id (uuid, foreign key)
- name (text)
- price (decimal)
- image (text)
- description (text)
- created_at (timestamp)

**orders**
- id (uuid, primary key)
- user_id (uuid, foreign key)
- total (decimal)
- status (text)
- items (jsonb)
- created_at (timestamp)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd food-delivery-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Supabase

1. Create a Supabase account at https://supabase.com
2. Create a new project
3. Go to Project Settings > API
4. Copy your project URL and anon key

### 4. Set Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Set Up Database

The database schema has already been created with the following tables:
- restaurants
- menu_items
- orders

Sample data for 6 restaurants and 24 menu items has been pre-populated.

### 6. Run the Application

**Development Mode:**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

**Production Build:**
```bash
npm run build
npm run preview
```

## Usage

1. **Register**: Create a new account with your name, email, and password
2. **Login**: Sign in with your credentials
3. **Browse**: View all available restaurants on the home page
4. **Menu**: Click on a restaurant to see its menu
5. **Cart**: Add items to your cart and adjust quantities
6. **Checkout**: Review your order and place it

## Security Features

- Row Level Security (RLS) enabled on all tables
- Secure authentication with Supabase Auth
- Protected routes requiring authentication
- User-specific order access

## API Endpoints (via Supabase)

All data operations are handled through Supabase client library:

- `supabase.auth.signUp()` - User registration
- `supabase.auth.signInWithPassword()` - User login
- `supabase.from('restaurants').select()` - Get restaurants
- `supabase.from('menu_items').select()` - Get menu items
- `supabase.from('orders').insert()` - Create order

## Color Scheme

- Primary: Orange (#F97316)
- Background: Gray (#F9FAFB)
- Text: Gray (#1F2937)
- Success: Green
- Error: Red

## Future Enhancements

- Order history page
- Real-time order tracking
- Search and filter functionality
- Payment integration
- Restaurant ratings and reviews
- User profile management
- Order status updates

## License

MIT License
