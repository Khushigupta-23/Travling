import { MessageCircle, Smartphone } from 'lucide-react';

const WhatsAppQRSection = () => {
  const whatsappMessage = encodeURIComponent("Hello, I want to book a cab from Jabalpur.");
  const whatsappLink = `https://wa.me/917000821540?text=${whatsappMessage}`;
  
  // QR code URL using a free QR code API
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(whatsappLink)}&bgcolor=ffffff&color=25D366`;

  return (
    <section className="section-padding bg-[#25D366]/10">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <MessageCircle className="text-[#25D366]" size={40} />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Quick WhatsApp Booking
            </h2>
          </div>

          <p className="text-lg text-muted-foreground mb-8">
            Scan the QR code with your phone camera to instantly connect with us on WhatsApp.
          </p>

          {/* QR Code Card */}
          <div className="bg-card rounded-3xl p-8 shadow-xl inline-block border border-border">
            <div className="bg-white rounded-2xl p-6 mb-6">
              <img
                src={qrCodeUrl}
                alt="WhatsApp QR Code for Deepanshu Travels"
                className="w-48 h-48 mx-auto"
              />
            </div>

            <div className="flex items-center justify-center gap-2 text-[#25D366] font-semibold mb-2">
              <Smartphone size={20} />
              <span>Scan to Book Instantly</span>
            </div>
            <p className="text-muted-foreground text-sm">
              स्कैन करें और तुरंत बुकिंग करें
            </p>
          </div>

          {/* Alternative CTA */}
          <div className="mt-8">
            <p className="text-muted-foreground mb-4">Or click the button below:</p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-lg px-8 py-4"
            >
              <MessageCircle size={22} />
              Open WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsAppQRSection;
