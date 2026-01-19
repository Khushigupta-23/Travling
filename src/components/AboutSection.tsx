import { Shield, Heart, Clock, Award } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: Shield,
      title: 'Safe & Secure',
      titleHi: 'सुरक्षित यात्रा',
    },
    {
      icon: Heart,
      title: 'Customer First',
      titleHi: 'ग्राहक प्राथमिकता',
    },
    {
      icon: Clock,
      title: '24/7 Available',
      titleHi: 'हमेशा उपलब्ध',
    },
    {
      icon: Award,
      title: 'Experienced Driver',
      titleHi: 'अनुभवी ड्राइवर',
    },
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <span className="inline-block text-accent font-semibold mb-4 text-lg">
              About Us / हमारे बारे में
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Your Trusted Travel Partner in Jabalpur
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Welcome to <strong>Deepanshu Travels</strong>, owned and operated by{' '}
              <strong>Deepak Gupta</strong>. We have been serving customers in Jabalpur
              and across India with dedication and commitment to excellence.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              <strong>दीपांशु ट्रेवल्स</strong> में आपका स्वागत है। हम जबलपुर और पूरे भारत में
              ग्राहकों को समर्पण और उत्कृष्टता के साथ सेवा प्रदान करते हैं।
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Whether you need a local ride within Jabalpur or planning an outstation trip
              to any corner of India, we ensure your journey is comfortable, safe, and
              affordable. Our well-maintained vehicles and experienced drivers are always
              ready to serve you.
            </p>

            {/* Owner Info Card */}
            <div className="bg-secondary rounded-2xl p-6 inline-flex items-center gap-4">
              <div className="w-16 h-16 rounded-full gradient-hero flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-2xl">DG</span>
              </div>
              <div>
                <h4 className="font-bold text-foreground text-lg">Deepak Gupta</h4>
                <p className="text-muted-foreground">Owner, Deepanshu Travels</p>
                <p className="text-sm text-accent font-medium">Jabalpur, MP</p>
              </div>
            </div>
          </div>

          {/* Right - Features Grid */}
          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 shadow-lg card-hover border border-border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center mb-4">
                  <feature.icon className="text-primary-foreground" size={28} />
                </div>
                <h4 className="font-bold text-foreground text-lg mb-1">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.titleHi}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
