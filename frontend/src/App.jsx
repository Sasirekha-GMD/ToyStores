import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from '@user/context/StoreContext.jsx';
import { AdminProvider } from '@admin/context/AdminContext.jsx';
import { SellerOnboardingProvider } from '@seller/context/SellerOnboardingContext.jsx';
import UserLayout from '@user/layouts/UserLayout';
import AdminLayout from '@admin/layouts/AdminLayout';
import SellerLayout from '@seller/layouts/SellerLayout';
import SellerRouteGuard from '@seller/routes/SellerRouteGuard.jsx';
import UserRouteGuard from '@user/routes/UserRouteGuard.jsx';

import Home from '@user/pages/Home';
import Cart from '@user/pages/Cart';
import Wishlist from '@user/pages/Wishlist';
import ProductDetails from '@user/pages/ProductDetails';
import AuthPage from '@user/pages/AuthPage';
import CheckoutPage from '@user/pages/CheckoutPage';
import UserPage from '@user/pages/UserPage';
import CategoryProductsPage from '@user/pages/CategoryProductsPage';
import AgeCategory from '@user/pages/AgeCategory';

import Dashboard from '@admin/pages/Dashboard';
import Products from '@admin/pages/Products';
import Orders from '@admin/pages/Orders';
import Customers from '@admin/pages/Customers';
import Inventory from '@admin/pages/Inventory';
import Settings from '@admin/pages/Settings';
import Categories from '@admin/pages/Categories';
import Reviews from '@admin/pages/Reviews';
import Offers from '@admin/pages/Offers';
import Payments from '@admin/pages/Payments';
import Returns from '@admin/pages/Returns';
import Vendors from '@admin/pages/Vendors';
import Finance from '@admin/pages/Finance';
import SalesReports from '@admin/pages/SalesReports';

import SellerDashboard from '@seller/pages/Dashboard';
import SellerProducts from '@seller/pages/Products';
import SellerOrders from '@seller/pages/Orders';
import SellerInventory from '@seller/pages/Inventory';
import SellerReviews from '@seller/pages/Reviews';
import SellerProfile from '@seller/pages/Profile';
import SellerOnboarding from '@seller/pages/Onboarding';
import Analytics from '@seller/pages/Analytics';
import SellerPayments from '@seller/pages/SellerPayment';
import SellerDiscounts from '@seller/pages/Discount';

export default function App() {
  return (
    <StoreProvider>
      <SellerOnboardingProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/auth" replace />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/home" element={<UserRouteGuard><UserLayout><Home /></UserLayout></UserRouteGuard>} />
          <Route path="/product/:id" element={<UserRouteGuard><UserLayout><ProductDetails /></UserLayout></UserRouteGuard>} />
          <Route path="/cart" element={<UserRouteGuard><UserLayout><Cart /></UserLayout></UserRouteGuard>} />
          <Route path="/wishlist" element={<UserRouteGuard><UserLayout><Wishlist /></UserLayout></UserRouteGuard>} />
          <Route path="/profile" element={<UserRouteGuard><UserLayout><UserPage /></UserLayout></UserRouteGuard>} />
          <Route path="/checkout" element={<UserRouteGuard><UserLayout><CheckoutPage /></UserLayout></UserRouteGuard>} />
          <Route path="/category/:slug" element={<UserRouteGuard><UserLayout><CategoryProductsPage /></UserLayout></UserRouteGuard>} />
          <Route path="/age/:slug" element={<UserRouteGuard><UserLayout><AgeCategory /></UserLayout></UserRouteGuard>} />
          <Route path="/admin" element={<AdminProvider><AdminLayout><Dashboard /></AdminLayout></AdminProvider>} />
          <Route path="/admin/products" element={<AdminProvider><AdminLayout><Products /></AdminLayout></AdminProvider>} />
          <Route path="/admin/orders" element={<AdminProvider><AdminLayout><Orders /></AdminLayout></AdminProvider>} />
          <Route path="/admin/customers" element={<AdminProvider><AdminLayout><Customers /></AdminLayout></AdminProvider>} />
          <Route path="/admin/inventory" element={<AdminProvider><AdminLayout><Inventory /></AdminLayout></AdminProvider>} />
          <Route path="/admin/settings" element={<AdminProvider><AdminLayout><Settings /></AdminLayout></AdminProvider>} />
          <Route path="/admin/categories" element={<AdminProvider><AdminLayout><Categories /></AdminLayout></AdminProvider>} />
          <Route path="/admin/reviews" element={<AdminProvider><AdminLayout><Reviews /></AdminLayout></AdminProvider>} />
          <Route path="/admin/offers" element={<AdminProvider><AdminLayout><Offers /></AdminLayout></AdminProvider>} />
          <Route path="/admin/payments" element={<AdminProvider><AdminLayout><Payments /></AdminLayout></AdminProvider>} />
          <Route path="/admin/returns" element={<AdminProvider><AdminLayout><Returns /></AdminLayout></AdminProvider>} />
          <Route path="/admin/vendors" element={<AdminProvider><AdminLayout><Vendors /></AdminLayout></AdminProvider>} />
          <Route path="/admin/finance" element={<AdminProvider><AdminLayout><Finance /></AdminLayout></AdminProvider>} />
          <Route path="/admin/sales" element={<AdminProvider><AdminLayout><SalesReports /></AdminLayout></AdminProvider>} />
          <Route path="/seller/onboarding" element={<SellerRouteGuard mode="onboarding"><SellerOnboarding /></SellerRouteGuard>} />
          <Route path="/seller" element={<SellerRouteGuard mode="dashboard"><SellerLayout><SellerDashboard /></SellerLayout></SellerRouteGuard>} />
          <Route path="/seller/products" element={<SellerRouteGuard mode="dashboard"><SellerLayout><SellerProducts /></SellerLayout></SellerRouteGuard>} />
          <Route path="/seller/orders" element={<SellerRouteGuard mode="dashboard"><SellerLayout><SellerOrders /></SellerLayout></SellerRouteGuard>} />
          <Route path="/seller/inventory" element={<SellerRouteGuard mode="dashboard"><SellerLayout><SellerInventory /></SellerLayout></SellerRouteGuard>} />
          <Route path="/seller/reviews" element={<SellerRouteGuard mode="dashboard"><SellerLayout><SellerReviews /></SellerLayout></SellerRouteGuard>} />
          <Route path="/seller/profile" element={<SellerRouteGuard mode="dashboard"><SellerLayout><SellerProfile /></SellerLayout></SellerRouteGuard>} />
          <Route path="/seller/payments" element={<SellerRouteGuard mode="dashboard"><SellerLayout><SellerPayments /></SellerLayout></SellerRouteGuard>} />
          <Route path="/seller/analytics" element={<SellerRouteGuard mode="dashboard"><SellerLayout><Analytics /></SellerLayout></SellerRouteGuard>} />
          <Route path="/seller/discounts" element={<SellerRouteGuard mode="dashboard"><SellerLayout><SellerDiscounts /></SellerLayout></SellerRouteGuard>} />
          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      </SellerOnboardingProvider>
    </StoreProvider>
  );
}
