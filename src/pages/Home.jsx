// src/pages/Home.jsx
import React from 'react';
import Banner from '../components/Banner';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection'; 
import About from '../components/About';
import Features from '../components/Features';
import EventsSection from '../components/EventsSection';
import ClubsSection from '../components/ClubsSection';
import Footer from '../components/Footer';
import Events from './Events';

const Home = () => {
  return (
    <>
      <Banner />
      <Navbar />
      <HeroSection />
      <About/>
      <Features/>
      <EventsSection/>
      <ClubsSection/>
      <Footer/>
      
      {/* Next: Features, Footer */}
    </>
  );
};

export default Home;
