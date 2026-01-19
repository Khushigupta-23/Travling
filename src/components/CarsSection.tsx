import { Users, Snowflake, Briefcase, Fuel, Check } from 'lucide-react';

const CarsSection = () => {
  const cars = [
    {
      name: 'Swift Dzire',
      type: 'Sedan',
      image: '🚗',
      capacity: '4 Passengers',
      features: ['AC', 'Spacious Boot', 'Comfortable Seats', 'Music System'],
      description: 'Perfect for small families and business trips. Fuel efficient and comfortable.',
      descriptionHi: 'छोटे परिवार और व्यापार यात्रा के लिए उपयुक्त।',
    },
    {
      name: 'Toyota Tavera',
      type: 'SUV / MUV',
      image: '🚙',
      capacity: '7 Passengers',
      features: ['AC', 'Extra Luggage Space', 'Family Comfort', 'Long Distance Ready'],
      description: 'Ideal for large families and group travel. Spacious and powerful.',
      descriptionHi: 'बड़े परिवार और समूह यात्रा के लिए आदर्श।',
    },
  ];

  return (
    <section id="cars" className="section-padding bg-secondary/50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-semibold mb-4 text-lg">
            Our Fleet / हमारी गाड़ियाँ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Well-Maintained Vehicles
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose from our clean, comfortable, and reliable vehicles for your journey.
          </p>
        </div>

        {/* Cars Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cars.map((car, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl overflow-hidden shadow-xl card-hover border border-border"
            >
              {/* Car Image Area */}
              <div className="bg-gradient-to-br from-primary/10 to-secondary p-8 text-center">
                <div className="text-9xl mb-4">{car.image}</div>
                <span className="inline-block bg-accent text-accent-foreground px-4 py-1 rounded-full font-medium text-sm">
                  {car.type}
                </span>
              </div>

              {/* Car Details */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{car.name}</h3>
                <div className="flex items-center gap-2 text-primary mb-4">
                  <Users size={20} />
                  <span className="font-medium">{car.capacity}</span>
                </div>
                <p className="text-muted-foreground mb-2">{car.description}</p>
                <p className="text-accent font-medium text-sm mb-6">{car.descriptionHi}</p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3">
                  {car.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center gap-2">
                      <Check className="text-primary flex-shrink-0" size={18} />
                      <span className="text-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Note */}
        <div className="text-center mt-12 bg-card rounded-2xl p-8 max-w-2xl mx-auto shadow-lg border border-border">
          <Fuel className="mx-auto text-accent mb-4" size={32} />
          <h4 className="text-xl font-bold text-foreground mb-2">Pricing Based on Distance</h4>
          <p className="text-muted-foreground mb-2">
            Our fares depend on the distance and destination. Contact us for an exact quote.
          </p>
          <p className="text-accent font-medium">
            किराया दूरी के अनुसार। कॉल करें सही रेट जानने के लिए।
          </p>
        </div>
      </div>
    </section>
  );
};

export default CarsSection;
