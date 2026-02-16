import React from 'react';
import Navbar from '../components/Navbar';
import Hero from './Hero';
import DeviceMockups from '../components/DeviceMockups';
import Features from './Features';
import OrbitingHelp from '../components/OrbitingHelp';
import TrialCTA from '../components/TrialCTA';
import Pricing from './Pricing';
import Testimonials from './Testimonials';
import MoreSections from '../components/MoreSections';
import FAQ from './FAQ';
import ContactSection from '../components/ContactSection';
import CTA from './CTA';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <DeviceMockups />
        <Features />

        <OrbitingHelp />

        <section className="py-20 bg-[color:--color-bg-main]">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h3 className="text-2xl font-bold mb-12">Companies we Worked With in Since 2015</h3>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {['Smile', 'Urban', 'natural', 'WAVE', 'HFS', 'Alisa'].map((name) => (
                <div key={name} className="px-8 py-4 bg-[color:--color-surface] border border-[color:--color-border-main] rounded-xl font-bold opacity-70 hover:opacity-100 transition-opacity flex items-center justify-center min-w-[140px]">
                  <span className={name === 'Smile' || name === 'Alisa' ? 'italic' : name === 'natural' ? 'lowercase' : name === 'Urban' ? 'tracking-widest' : ''}>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TrialCTA />
        <Pricing />
        <Testimonials />
        <MoreSections />
        <FAQ />
        <ContactSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
