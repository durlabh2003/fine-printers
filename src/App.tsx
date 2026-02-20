import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Portfolio } from './components/Portfolio';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SEO } from './components/SEO';
import { Sitemap } from './components/Sitemap';
import { LiveChat } from './components/LiveChat';
import { LoadingScreen } from './components/LoadingScreen';

export default function App() {
  return (
    <>
      <LoadingScreen />
      <div className="min-h-screen bg-white">
        <SEO />
        <Sitemap />
        <Header />
        <main>
          <Hero />
          <Services />
          <About />
          <Portfolio />
          <Blog />
          <Contact />
        </main>
        <Footer />
        <LiveChat />
      </div>
    </>
  );
}