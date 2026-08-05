import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// Import your page components
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';
import TheProcessPage from './pages/TheProcessPage';
import BuildingGreenPage from './pages/BuildingGreenPage';
import CareersPage from './pages/CareersPage';

// Import reusable components (Navbar and Footer will be on all pages)
import Navbar from './pages/components/Navbar';
import Footer from './pages/components/Footer';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); // <-- Run this effect whenever the pathname changes

  return null; // This component doesn't render anything
}


function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar /> {/* Navbar appears on all pages */}
      <main> {/* Use a main tag for semantic content */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/aboutus" element={<AboutUsPage />} />
          <Route path="/contactus" element={<ContactUsPage />} />
          <Route path="/theprocess" element={<TheProcessPage />} />
          <Route path="/buildinggreen" element={<BuildingGreenPage />} />
          <Route path="/careers" element={<CareersPage />} />
          {/* Add more routes for other pages as needed */}
        </Routes>
      </main>
      <Footer /> {/* Footer appears on all pages */}
    </Router>
  );
}

export default App;
