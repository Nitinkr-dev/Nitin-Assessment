import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Products from './components/Products';
import CTA from './components/CTA';
import WhyChooseUs from './components/WhyChooseUs';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Map from './components/Map';
import Footer from './components/Footer';
import './App.css';

function App() {
  // Main App component
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Services />
      <Products />
      <CTA />
      <WhyChooseUs />
      <FAQ />
      <Testimonials />
      <Blog />
      <Contact />
      <Map />
      <Footer />
    </div>
  );
}

export default App;
