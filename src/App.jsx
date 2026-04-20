import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home'; 
import Loader from './components/common/Loader';
import { ShopProvider } from './context/ShopContext';

// Lazy Loaded Pages for Performance
const Collection = lazy(() => import('./pages/Collection/Collection'));
const AllCollection = lazy(() => import('./pages/Collection/AllCollection'));
const Login = lazy(() => import('./pages/Auth/Login'));
const Register = lazy(() => import('./pages/Auth/Register'));
const Profile = lazy(() => import('./pages/Profile/Profile'));
const Cart = lazy(() => import('./pages/Cart/Cart'));
const Wishlist = lazy(() => import('./pages/Wishlist/Wishlist'));
const Checkout = lazy(() => import('./pages/Checkout/Checkout'));
const ProductDetails = lazy(() => import('./pages/ProductDetails/ProductDetails'));
const OrderConfirmation = lazy(() => import('./pages/OrderConfirmation/OrderConfirmation'));
const Blog = lazy(() => import('./pages/Blog/Blog'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const CustomDesign = lazy(() => import('./pages/CustomDesign/CustomDesign'));

// Admin Pages
const AdminLayout = lazy(() => import('./pages/Admin/AdminLayout'));
const Dashboard = lazy(() => import('./pages/Admin/Dashboard/Dashboard'));
const AdminProducts = lazy(() => import('./pages/Admin/Products/AdminProducts'));
const AdminCategories = lazy(() => import('./pages/Admin/Categories/AdminCategories'));
const AdminOrders = lazy(() => import('./pages/Admin/Orders/AdminOrders'));
const AdminUsers = lazy(() => import('./pages/Admin/Users/AdminUsers'));
const AdminSettings = lazy(() => import('./pages/Admin/Settings/AdminSettings'));
const AdminPromotions = lazy(() => import('./pages/Admin/Promotions/AdminPromotions'));

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<Loader />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/shop" element={<PageWrapper><Collection /></PageWrapper>} />
          <Route path="/collection" element={<PageWrapper><AllCollection /></PageWrapper>} />
          <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
          <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
          <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
          <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
          <Route path="/wishlist" element={<PageWrapper><Wishlist /></PageWrapper>} />
          <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
          <Route path="/product/:id" element={<PageWrapper><ProductDetails /></PageWrapper>} />
          <Route path="/blog" element={<PageWrapper><Blog /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          <Route path="/custom-design" element={<PageWrapper><CustomDesign /></PageWrapper>} />
          <Route path="/order-confirmation/:id" element={<PageWrapper><OrderConfirmation /></PageWrapper>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="promotions" element={<AdminPromotions />} />
          </Route>
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ShopProvider>
      <Router>
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </Router>
    </ShopProvider>
  );
}

export default App;