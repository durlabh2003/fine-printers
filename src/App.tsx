import { BrowserRouter, Routes, Route } from 'react-router';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { BlogsPage } from './pages/BlogsPage';
import { Footer } from './components/Footer';
import { SEO } from './components/SEO';
import { Sitemap } from './components/Sitemap';
import { LiveChat } from './components/LiveChat';
import { LoadingScreen } from './components/LoadingScreen';

export default function App() {
  return (
    <BrowserRouter>
      <LoadingScreen />
      <div className="min-h-screen bg-white">
        <SEO />
        <Sitemap />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs" element={<BlogsPage />} />
        </Routes>
        <Footer />
        <LiveChat />
      </div>
    </BrowserRouter>
  );
}