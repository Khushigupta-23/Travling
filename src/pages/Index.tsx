import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import RoutesSection from '@/components/RoutesSection';
import CarsSection from '@/components/CarsSection';
import ContactSection from '@/components/ContactSection';
import WhatsAppQRSection from '@/components/WhatsAppQRSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* About Us Section */}
      <AboutSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Routes / Coverage Section */}
      <RoutesSection />

      {/* Available Cars Section */}
      <CarsSection />

      {/* Booking & Contact Section */}
      <ContactSection />

      {/* WhatsApp QR Code Section */}
      <WhatsAppQRSection />

      {/* Footer */}
      <Footer />
    </main>
  );
};

export default Index;
