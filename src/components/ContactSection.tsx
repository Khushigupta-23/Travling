import { Phone, MessageCircle, Mail, Facebook, MapPin, Clock } from 'lucide-react';

const ContactSection = () => {
  const whatsappMessage = encodeURIComponent("Hello, I want to book a cab from Jabalpur.");
  const whatsappLink = `https://wa.me/917000821540?text=${whatsappMessage}`;

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-accent font-semibold mb-4 text-lg">
            Book Now / अभी बुक करें
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Ready to Travel?
          </h2>
          <p className="text-lg text-muted-foreground">
            Contact us now to book your cab. We're available 24/7 to serve you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Cards */}
          <div className="space-y-6">
            {/* Phone Card */}
            <a
              href="tel:+917000821540"
              className="block bg-card rounded-2xl p-6 shadow-lg border border-border card-hover group"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center flex-shrink-0">
                  <Phone className="text-primary-foreground" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">
                    Call Now
                  </h4>
                  <p className="text-accent font-semibold text-xl">+91 7000821540</p>
                  <p className="text-muted-foreground text-sm">Tap to call directly</p>
                </div>
              </div>
            </a>

            {/* WhatsApp Card */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#25D366]/10 rounded-2xl p-6 shadow-lg border border-[#25D366]/30 card-hover group"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#25D366] flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="text-white" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg group-hover:text-[#25D366] transition-colors">
                    WhatsApp Booking
                  </h4>
                  <p className="text-[#25D366] font-semibold text-xl">+91 7000821540</p>
                  <p className="text-muted-foreground text-sm">Quick booking via WhatsApp</p>
                </div>
              </div>
            </a>

            {/* Email Card */}
            <a
              href="mailto:khushi75gupta8811@gmail.com"
              className="block bg-card rounded-2xl p-6 shadow-lg border border-border card-hover group"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-accent" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg group-hover:text-accent transition-colors">
                    Email Us
                  </h4>
                  <p className="text-accent font-medium">khushi75gupta8811@gmail.com</p>
                  <p className="text-muted-foreground text-sm">For inquiries and bookings</p>
                </div>
              </div>
            </a>

            {/* Facebook Placeholder */}
            <div className="bg-card rounded-2xl p-6 shadow-lg border border-border opacity-60">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#1877F2]/20 flex items-center justify-center flex-shrink-0">
                  <Facebook className="text-[#1877F2]" size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">Facebook</h4>
                  <p className="text-muted-foreground font-medium">Coming Soon</p>
                  <p className="text-muted-foreground text-sm">Follow us for updates</p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 text-primary-foreground">
            <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Door-to-Door Service</h4>
                  <p className="text-primary-foreground/80">
                    We pick you up from your home in Jabalpur and drop you at your destination.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">24/7 Availability</h4>
                  <p className="text-primary-foreground/80">
                    No time limit. Book anytime, travel anytime. We're always ready.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">₹</span>
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Fair Pricing</h4>
                  <p className="text-primary-foreground/80">
                    Transparent pricing based on distance. No hidden charges.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-primary-foreground/20">
              <p className="text-center text-primary-foreground/80">
                आपकी सेवा में हमेशा तत्पर
              </p>
              <p className="text-center font-semibold text-lg mt-2">
                Deepanshu Travels – Your Trusted Partner
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
