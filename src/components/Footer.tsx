import { MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="section-padding pb-8">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full gradient-accent flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-xl">DT</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">Deepanshu Travels</h3>
                  <p className="text-background/70 text-sm">दीपांशु ट्रेवल्स</p>
                </div>
              </div>
              <p className="text-background/80 mb-4 max-w-md">
                Your trusted cab service partner for all your travel needs. 
                From Jabalpur to anywhere in India, we make your journey comfortable and reliable.
              </p>
              <p className="text-background/60 text-sm">
                Owner: <strong className="text-background">Deepak Gupta</strong>
              </p>
            </div>

            {/* Quick Contact */}
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Contact</h4>
              <div className="space-y-3">
                <a href="tel:+917000821540" className="flex items-center gap-2 text-background/80 hover:text-accent transition-colors">
                  <Phone size={18} />
                  <span>+91 7000821540</span>
                </a>
                <a href="mailto:khushi75gupta8811@gmail.com" className="flex items-center gap-2 text-background/80 hover:text-accent transition-colors">
                  <Mail size={18} />
                  <span className="text-sm">khushi75gupta8811@gmail.com</span>
                </a>
                <div className="flex items-center gap-2 text-background/80">
                  <MapPin size={18} />
                  <span>Jabalpur, Madhya Pradesh</span>
                </div>
              </div>
            </div>

            {/* Service Info */}
            <div>
              <h4 className="font-bold text-lg mb-4">Service Hours</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-background/80">
                  <Clock size={18} />
                  <span>24 Hours / 7 Days</span>
                </div>
                <p className="text-background/60 text-sm">
                  हमेशा उपलब्ध - कभी भी कॉल करें
                </p>
                <div className="mt-4 pt-4 border-t border-background/20">
                  <p className="text-accent font-semibold">Serving All India</p>
                  <p className="text-background/60 text-sm">पूरे भारत में सेवा</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-background/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-background/60 text-sm text-center md:text-left">
                © {currentYear} Deepanshu Travels. All rights reserved.
              </p>
              <p className="text-background/60 text-sm flex items-center gap-1">
                Made with <Heart size={14} className="text-accent" /> in Jabalpur
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
