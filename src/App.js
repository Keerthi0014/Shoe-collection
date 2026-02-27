import React from 'react';
import { BrowserRouter as Router, Routes, Route,Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import CartPage from './components/cart';
import MenShoesPage from './components/menpage';
import SneakersPage from './components/Sneakers';
import BootsPage from './components/Boots';
import MLoafersPage from './components/m-loafers';
import OxfordsPage from './components/oxfords';
import CrocsPage from './components/m-crocs';
import WomenShoesPage from './components/womenpage';
import MSandalsPage from './components/m-sandals';
import SlidesPage from './components/m-slides';
import WSneakersPage from './components/w-sneakers';
import WBootsPage from './components/w-booties';
import WCrocsPage from './components/w-crocs';
import HeelsPage from './components/w-heels';
import SlipperPage from './components/w-slipper';
import WLoafersPage from './components/w-loafers';
import WSandalsPage from './components/w-sandals';
import KidsShoesPage from './components/kidspage';
import KSneakersPage from './components/k-sneakers';
import KBootsPage from './components/k-boots';
import KSanglesPage from './components/k-sandels';
import MSportsPage from './components/m-sports';
import WSportsPage from './components/w-sports';
import Collaboration from './components/Collaboration';
import { CartProvider } from './components/CartContext';
import './App.css';

function App() {
  return (
    <Router>
      <CartProvider>
        <div className="App">
          <Navbar />
          <Routes>
          <Route path="/" element={<Navigate to="/hero-section" />} />
            <Route path="/hero-section" element={<HeroSection />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/menpage" element={<MenShoesPage />} />
            <Route path="/sneakers-page" element={<SneakersPage />} />
            <Route path="/boots" element={<BootsPage />} />
            <Route path="/m-loafers" element={<MLoafersPage />} />
            <Route path="/oxfords" element={<OxfordsPage />} />
            <Route path="/m-crocs" element={<CrocsPage />} />
            <Route path="/m-sandals" element={<MSandalsPage />} />
            <Route path="/m-slides" element={<SlidesPage />} />
            <Route path="/womenpage" element={<WomenShoesPage />} />
            <Route path="/w-sneakers" element={<WSneakersPage />} />
            <Route path="/w-booties" element={<WBootsPage />} />
            <Route path="/w-crocs" element={<WCrocsPage />} />
            <Route path="/w-heels" element={<HeelsPage  />} />
            <Route path="/w-slipper" element={<SlipperPage  />} />
            <Route path="/w-loafers" element={<WLoafersPage  />} />
            <Route path="/w-sandals" element={<WSandalsPage />} />
            <Route path="/kidspage" element={<KidsShoesPage />} />
            <Route path="/k-sneakers" element={<KSneakersPage />} />
            <Route path="/k-boots" element={<KBootsPage />} />
            <Route path="/k-sandels" element={<KSanglesPage />} />
            <Route path="/m-sports" element={<MSportsPage />} />
            <Route path="/w-sports" element={<WSportsPage />} />
            <Route path="/Collaboration" element={<Collaboration />} />
          </Routes>
          <Footer />
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;