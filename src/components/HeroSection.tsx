import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';

const HeroSection = () => {
  const whatsappMessage = encodeURIComponent("Hello, I want to book a cab from Jabalpur.");
  const whatsappLink = `https://wa.me/917000821540?text=${whatsappMessage}`;

  return (
    <section id="home" className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 pt-32 pb-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in">
              <Clock size={18} className="text-accent" />
              <span className="text-primary-foreground/90 font-medium">24/7 Available</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Deepanshu Travels
              <span className="block text-accent mt-2">Trusted Cab Service</span>
              <span className="block text-2xl md:text-3xl font-normal mt-4 text-primary-foreground/80">
                from Jabalpur
              </span>
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/90 mb-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Book a comfortable and reliable cab from Jabalpur to any city in India.
            </p>
            <p className="text-lg md:text-xl text-primary-foreground/80 font-medium mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              जबलपुर से पूरे भारत के लिए भरोसेमंद टैक्सी सेवा
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <a href="tel:+917000821540" className="btn-accent text-lg px-8 py-4">
                <Phone size={22} />
                Call Now
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-lg px-8 py-4">
                <MessageCircle size={22} />
                WhatsApp Booking
              </a>
            </div>

            {/* Quick Info */}
            <div className="mt-12 flex flex-wrap gap-6 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <MapPin size={20} className="text-accent" />
                <span>Door-to-door Pickup</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <span className="w-2 h-2 bg-accent rounded-full" />
                <span>All India Service</span>
              </div>
            </div>
          </div>

          {/* Right Content - Car Illustration */}
          <div className="hidden lg:flex justify-center items-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Decorative circles */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-2xl animate-pulse-slow" />
              <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary-foreground/10 rounded-full blur-3xl" />
              
              {/* Car icon placeholder - large stylized */}
              <div className="relative w-96 h-72 bg-primary-foreground/10 backdrop-blur-sm rounded-3xl flex items-center justify-center border border-primary-foreground/20">
                <div className="text-center">
                  <div className="text-8xl mb-4">🚗</div>
                  <p className="text-primary-foreground font-semibold text-xl">Swift Dzire</p>
                  <p className="text-primary-foreground/70">& Toyota Tavera</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
