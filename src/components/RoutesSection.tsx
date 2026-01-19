import { MapPin, ArrowRight, Navigation } from 'lucide-react';

const RoutesSection = () => {
  const popularRoutes = [
    { from: 'Jabalpur', to: 'Bhopal' },
    { from: 'Jabalpur', to: 'Nagpur' },
    { from: 'Jabalpur', to: 'Narsinghpur' },
    { from: 'Jabalpur', to: 'Bangalore' },
    { from: 'Jabalpur', to: 'Delhi' },
    { from: 'Jabalpur', to: 'Mumbai' },
    { from: 'Jabalpur', to: 'Hyderabad' },
    { from: 'Jabalpur', to: 'Indore' },
  ];

  return (
    <section id="routes" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-semibold mb-4 text-lg">
            Routes & Coverage / मार्ग
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            We Go Everywhere in India
          </h2>
          <p className="text-lg text-muted-foreground">
            From your doorstep in Jabalpur to any destination across India.
            No place is too far, no distance is too long.
          </p>
        </div>

        {/* Coverage Highlight */}
        <div className="bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-8 md:p-12 mb-12 text-center">
          <Navigation className="mx-auto text-primary-foreground mb-6" size={48} />
          <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Any Time • Any Distance • All India
          </h3>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto mb-2">
            Book a cab from Jabalpur to any city, town, or village in India.
          </p>
          <p className="text-primary-foreground/80 text-lg">
            कभी भी • कहीं भी • पूरे भारत में
          </p>
        </div>

        {/* Popular Routes Grid */}
        <h4 className="text-xl font-bold text-foreground mb-6 text-center">Popular Routes</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {popularRoutes.map((route, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow border border-border flex items-center gap-2"
            >
              <MapPin className="text-primary flex-shrink-0" size={18} />
              <span className="text-foreground font-medium">{route.from}</span>
              <ArrowRight className="text-accent flex-shrink-0" size={16} />
              <span className="text-muted-foreground">{route.to}</span>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="text-center bg-secondary rounded-2xl p-8">
          <p className="text-lg text-foreground mb-2">
            <strong>Don't see your destination?</strong> No problem!
          </p>
          <p className="text-muted-foreground mb-4">
            We travel to every corner of India. Just tell us where you want to go.
          </p>
          <p className="text-accent font-medium">
            आप बताइए, हम वहां पहुंचा देंगे! 🚗
          </p>
        </div>
      </div>
    </section>
  );
};

export default RoutesSection;
