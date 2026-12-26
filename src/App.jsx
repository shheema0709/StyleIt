import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StyleProvider } from './context/StyleContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OutfitDetailModal from './components/OutfitDetailModal';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import StylistPage from './pages/StylistPage';
import WeatherPage from './pages/WeatherPage';
import ExplorePage from './pages/ExplorePage';
import ProfilePage from './pages/ProfilePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <StyleProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#171412]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/stylist" element={<StylistPage />} />
              <Route path="/weather" element={<WeatherPage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <OutfitDetailModal />
          <Toast />
        </div>
      </StyleProvider>
    </BrowserRouter>
  );
}
