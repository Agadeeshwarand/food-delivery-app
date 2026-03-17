import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { SearchProvider } from './contexts/SearchContext';
import { ToastProvider } from './contexts/ToastContext';
import Navbar from './components/Navbar';
import ToastHost from './components/ToastHost';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import OrderTracking from './pages/OrderTracking';
import Orders from './pages/Orders';

function Router() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || '/');
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash.slice(1) || '/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const renderPage = () => {
    if (route === '/login') return <Login />;
    if (route === '/register') return <Register />;

    if (!user && route !== '/login' && route !== '/register') {
      window.location.hash = '/login';
      return <Login />;
    }

    if (route === '/cart') return <Cart />;
    if (route === '/checkout') return <Checkout />;
    if (route === '/orders') return <Orders />;
    if (route.startsWith('/order/')) return <OrderConfirmation />;
    if (route.startsWith('/track/')) return <OrderTracking />;
    if (route.startsWith('/menu/')) return <Menu />;
    return <Home />;
  };

  const showNavbar = user && route !== '/login' && route !== '/register';

  return (
    <>
      {showNavbar && <Navbar />}
      {renderPage()}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ToastProvider>
          <SearchProvider>
            <Router />
            <ToastHost />
          </SearchProvider>
        </ToastProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
