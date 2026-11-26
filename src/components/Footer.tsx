import React from 'react';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, EQUIPMENT_CATEGORIES } from '../data/equipment';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#222222] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
            >
              <BrandLogo inverted />
            </a>
            <p className="text-sm text-gray-300 leading-relaxed">
              {BUSINESS_INFO.tagline} Reliable equipment rentals for events, media production, power backup, and site projects without the cost of buying.
            </p>
            <div className="pt-1 text-xs text-gray-400">
              {BUSINESS_INFO.supportingSlogan}
            </div>
          </div>

          {/* Quick Links & Rental Policies */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              {[
                { label: 'Home', path: '/' },
                { label: 'Browse Equipment', path: '/equipment' },
                { label: 'Rental Basket', path: '/basket' },
                { label: 'About Us', path: '/about' },
                { label: 'Contact & Enquiries', path: '/contact' },
                { label: 'Rental Terms & FAQ', path: '/#faq' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="hover:text-[#F97316] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Equipment Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide mb-4">
              Equipment Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              {EQUIPMENT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`/equipment?category=${cat.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/equipment?category=${cat.id}`);
                    }}
                    className="hover:text-[#F97316] transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & Direct Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              Service Locations & Contact
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-gray-300">
              <MapPin className="w-4 h-4 text-[#F97316] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium text-white">Ilorin · Lagos · Osogbo</p>
                <p className="text-xs text-gray-400 mt-1">
                  Delivery available depending on equipment &amp; distance. Ask about other locations.
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-gray-300 hover:text-[#F97316] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                <span>WhatsApp: {BUSINESS_INFO.whatsappLocal}</span>
              </a>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-center gap-2.5 text-gray-300 hover:text-[#F97316] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#F97316] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>

            <div className="pt-2 border-t border-white/10 text-xs text-gray-400 leading-relaxed">
              Rental Policy Summary: Enquiries are not confirmed bookings. Availability, security deposits, delivery fees, and return terms are confirmed prior to payment.
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {currentYear} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Serving Ilorin, Lagos &amp; Osogbo — Reliable Equipment Rentals</p>
        </div>
      </div>
    </footer>
  );
};
