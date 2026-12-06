import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useReveal } from '../../hooks/useReveal';
import Hero from '../../components/home/Hero';
import Ticker from '../../components/home/Ticker';
import About from '../../components/home/About';
import GymsGrid from '../../components/home/GymsGrid';
import TrainersShowcase from '../../components/home/TrainersShowcase';
import QuoteCta from '../../components/home/QuoteCta';
import Footer from '../../components/layout/Footer';

export default function HomePage() {
  const { trainers, hostels } = useData();
  const ref = useRef(null), loc = useLocation();
  useReveal(ref, [trainers.length]);
  useEffect(() => { const id = loc.state?.scrollTo; if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60); }, [loc.state]);
  const equipment = Object.values(hostels).reduce((a, h) => a + h.equipment.length, 0);
  return (
    <main ref={ref}>
      <Hero trainerCount={trainers.length} equipmentCount={equipment} />
      <Ticker />
      <About />
      <GymsGrid />
      <TrainersShowcase />
      <QuoteCta />
      <Footer />
    </main>
  );
}
