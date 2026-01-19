import { MapPin, Plane, Users, ArrowRightLeft, Building } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: Building,
      title: 'Local Jabalpur Travel',
      titleHi: 'जबलपुर में स्थानीय यात्रा',
      description: 'Travel within Jabalpur city for shopping, hospital visits, or any local needs.',
    },
    {
      icon: MapPin,
      title: 'Outstation Trips',
      titleHi: 'बाहरी शहर की यात्रा',
      description: 'Travel from Jabalpur to any city, town, or village across India.',
    },
    {
      icon: Plane,
      title: 'Airport Pickup & Drop',
      titleHi: 'एयरपोर्ट पिकअप और ड्रॉप',
      description: 'Reliable airport transfers to and from Jabalpur and nearby airports.',
    },
    {
      icon: Users,
      title: 'Family & Tour Trips',
      titleHi: 'परिवार और पर्यटन',
      description: 'Comfortable family vacations and tour packages with experienced drivers.',
    },
    {
      icon: ArrowRightLeft,
      title: 'One-way & Round Trip',
      titleHi: 'एक तरफा और राउंड ट्रिप',
      description: 'Flexible booking options for both one-way drops and round trips.',
    },
  ];

  return (
    <section id="services" className="section-padding bg-secondary/50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-semibold mb-4 text-lg">
            Our Services / हमारी सेवाएं
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Complete Travel Solutions
          </h2>
          <p className="text-lg text-muted-foreground">
            From local rides to cross-country journeys, we've got you covered with
            reliable and affordable cab services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 shadow-lg card-hover border border-border group"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:gradient-hero transition-all duration-300">
                <service.icon
                  className="text-primary group-hover:text-primary-foreground transition-colors"
                  size={32}
                />
              </div>
              <h3 className="font-bold text-foreground text-xl mb-2">{service.title}</h3>
              <p className="text-accent font-medium text-sm mb-3">{service.titleHi}</p>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-4">
            Need a custom service? Contact us for special requirements.
          </p>
          <a
            href="tel:+917000821540"
            className="btn-primary text-lg"
          >
            Contact for Custom Service
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
