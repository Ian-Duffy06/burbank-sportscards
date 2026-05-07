import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';

// Screens
import HomeScreen from './screens/HomeScreen';
import CartScreen from './screens/CartScreen';
import WishlistScreen from './screens/WishlistScreen';
import SealedScreen from './screens/SealedScreen';
import SinglesScreen from './screens/SinglesScreen';
import ProfileScreen from './screens/ProfileScreen';
import OrdersScreen from './screens/OrdersScreen';
import PSASubmissionsScreen from './screens/PSASubmissionsScreen';
import SinglesFiltersScreen from './screens/filters/SinglesFiltersScreen';
import SealedFiltersScreen from './screens/filters/SealedFiltersScreen';
import NewSealedFiltersScreen from './screens/filters/NewSealedFiltersScreen';
import ApparelFiltersScreen from './screens/filters/ApparelFiltersScreen';
import SuppliesFiltersScreen from './screens/filters/SuppliesFiltersScreen';
import WishlistFiltersScreen from './screens/filters/WishlistFiltersScreen';
import HomeFiltersScreen from './screens/filters/HomeFiltersScreen';
import DailyDropFiltersScreen from './screens/filters/DailyDropFiltersScreen';
import FiltersScreen from './screens/FiltersScreen';
import SuppliesScreen from './screens/SuppliesScreen';
import ClubScreen from './screens/ClubScreen';
import DailyDropScreen from './screens/DailyDropScreen';
import NewSealedReleasesScreen from './screens/NewSealedReleasesScreen';
import ShippingInformationScreen from './screens/ShippingInformationScreen';
import ReturnsExchangesScreen from './screens/ReturnsExchangesScreen';
import BuyingScreen from './screens/BuyingScreen';
import ApparelScreen from './screens/ApparelScreen';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <TopAppBar />
      <main id="main-scroll-container" className="flex-1 overflow-y-auto w-full">
        {children}
      </main>
      <BottomNavBar />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/filters/singles" element={<SinglesFiltersScreen />} />
        <Route path="/filters/sealed" element={<SealedFiltersScreen />} />
        <Route path="/filters/new-sealed" element={<NewSealedFiltersScreen />} />
        <Route path="/filters/apparel" element={<ApparelFiltersScreen />} />
        <Route path="/filters/supplies" element={<SuppliesFiltersScreen />} />
        <Route path="/filters/wishlist" element={<WishlistFiltersScreen />} />
        <Route path="/filters/home" element={<HomeFiltersScreen />} />
        <Route path="/filters/daily-drop" element={<DailyDropFiltersScreen />} />
        <Route path="/filters" element={<FiltersScreen />} />
        <Route path="/psa" element={<PSASubmissionsScreen />} />
        <Route path="/shipping" element={<ShippingInformationScreen />} />
        <Route path="/returns" element={<ReturnsExchangesScreen />} />
        <Route path="/buying" element={<BuyingScreen />} />
        <Route path="/daily-drop" element={
          <Layout>
            <DailyDropScreen />
          </Layout>
        } />
        <Route path="/new-sealed" element={
          <Layout>
            <NewSealedReleasesScreen />
          </Layout>
        } />
        <Route path="*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/cart" element={<CartScreen />} />
              <Route path="/wishlist" element={<WishlistScreen />} />
              <Route path="/sealed" element={<SealedScreen />} />
              <Route path="/singles" element={<SinglesScreen />} />
              <Route path="/profile" element={<ProfileScreen />} />
              <Route path="/orders" element={<OrdersScreen />} />
              <Route path="/supplies" element={<SuppliesScreen />} />
              <Route path="/club" element={<ClubScreen />} />
              <Route path="/apparel" element={<ApparelScreen />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}
