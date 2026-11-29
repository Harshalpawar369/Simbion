/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense } from 'react';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ScrubVideo } from './components/ScrubVideo';
import { Seo } from './components/Seo';

// Below-the-fold sections load after the first screen, so the hero paints sooner.
const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })));
const Why = lazy(() => import('./components/Why').then((m) => ({ default: m.Why })));
const Cards = lazy(() => import('./components/Cards').then((m) => ({ default: m.Cards })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));

// reserves space while a section loads, so the page does not jump
const Placeholder = () => <div className="min-h-screen bg-black" aria-hidden="true" />;

export default function App() {
  // overflow-x-clip (not overflow-hidden): overflow-hidden would break the sticky pinning in <Cards />
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-black">
      <Seo logVitals />
      <ScrubVideo />
      <Navbar />
      <Hero />
      <Suspense fallback={<Placeholder />}>
        <About />
        <Why />
        <Cards />
        <Footer />
      </Suspense>
    </main>
  );
}