import CustomerLayout from '@/components/CustomerLayout';
import { MessageCircle, MapPin, Clock, Phone } from 'lucide-react';

export const metadata = {
  title: 'Contact — LOVE GURU',
  description: 'Get in touch with Love Guru. We reply on WhatsApp within minutes.',
};

export default function ContactPage() {
  const WA = `https://wa.me/919999999999?text=${encodeURIComponent('Hi Love Guru, I want to get in touch.')}`;

  return (
    <CustomerLayout>
      <main className="bg-[#0A0A0A] min-h-screen pt-[72px]">

        {/* Header */}
        <section className="py-20 px-6 text-center border-b border-white/5">
          <p className="text-[#C9A84C] text-[10px] font-bold tracking-[0.4em] uppercase mb-3">Get in Touch</p>
          <h1
            className="text-5xl font-black text-white mb-4"
            style={{ fontFamily: 'var(--font-playfair, Georgia, serif)' }}
          >
            Contact Us
          </h1>
          <p className="text-white/35 text-lg max-w-md mx-auto">
            The fastest way to reach us is WhatsApp. We reply within minutes during business hours.
          </p>
        </section>

        <section className="py-16 px-6">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">

            {/* WhatsApp CTA */}
            <div className="flex flex-col items-start justify-center">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-[#C9A84C] text-[#0A0A0A] font-black text-[12px] tracking-[0.2em] uppercase py-5 px-10 mb-8 hover:bg-[#E8D5A3] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Message Us on WhatsApp
              </a>

              <div className="space-y-5">
                {[
                  { icon: Clock,   label: 'Hours',    value: 'Mon – Sat: 10 AM – 8 PM IST' },
                  { icon: Phone,   label: 'WhatsApp', value: '+91 XXXXX XXXXX'              },
                  { icon: MapPin,  label: 'Location', value: 'India — Ships Nationwide'      },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-3.5 items-start">
                    <div className="w-9 h-9 border border-[#C9A84C]/25 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#C9A84C]" />
                    </div>
                    <div>
                      <p className="text-white/25 text-[10px] font-bold tracking-[0.3em] uppercase">{label}</p>
                      <p className="text-white/70 text-sm mt-0.5">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="h-80 lg:h-full min-h-[320px] overflow-hidden border border-white/8">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317!2d72.74109876408058!3d19.08219783955923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63aceef0c69%3A0xe871da12f08b22db!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Love Guru Store Location"
              />
            </div>
          </div>
        </section>

      </main>
    </CustomerLayout>
  );
}
