import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Mission from './components/Mission';
import ReportCTA from './components/ReportCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Mission />
      <ReportCTA />
      <Footer />
    </div>
  );
}
