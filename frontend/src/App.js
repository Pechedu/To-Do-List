import React from 'react';
import './App.css';
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Course from './components/Course';
import ProficiencyTest from './components/ProficiencyTest';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Toaster position="top-center" richColors />
      <Header />
      <Hero />
      <Benefits />
      <Course />
      <ProficiencyTest />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;