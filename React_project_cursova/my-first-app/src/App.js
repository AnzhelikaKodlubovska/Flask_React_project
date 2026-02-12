import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import SocialBar from "./components/common/SocialBar";

import HomePage from "./pages/HomePage";
import DestinationsPage from "./pages/DestinationsPage";
import TourDetailsPage from "./pages/TourDetailsPage";
import FAQPage from "./pages/FAQPage";
import ReviewsPage from "./pages/ReviewsPage";
import ContactsPage from "./pages/ContactsPage";
import "./styles/variables.css";
import "./styles/global.css";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <SocialBar />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/tour/:id" element={<TourDetailsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
