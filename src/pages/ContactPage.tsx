import React from 'react';
import { Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { NetlifyEnquiryForm } from '../components/NetlifyEnquiryForm';
import { BUSINESS_INFO, RENTAL_POLICIES } from '../data/equipment';

export const ContactPage: React.FC = () => {
  return (
    <div className="bg-[#F4F5F7] min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#222222] tracking-tight">
            Contact {BUSINESS_INFO.name}
          </h1>
          <p className="text-sm sm:text-base text-[#6B7280] mt-2">
            Have questions about equipment availability, delivery charges, or multi-day rentals? Reach us directly on WhatsApp or submit our website enquiry form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact Details & Rental Terms */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm space-y-5">
              <div>
                <h2 className="font-display text-xl font-bold text-[#222222]">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="text-sm text-[#6B7280] mt-1">{BUSINESS_INFO.tagline}</p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#E5E7EB]">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#6B7280]">WhatsApp</p>
                    <a
                      href={BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-[#222222] hover:text-[#F97316]"
                    >
                      {BUSINESS_INFO.whatsappLocal}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#6B7280]">Email</p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-base font-semibold text-[#222222] hover:text-[#F97316] break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#6B7280]">Locations</p>
                    <p className="text-base font-semibold text-[#222222]">
                      Ilorin | Lagos | Osogbo
                    </p>
                    <p className="text-xs text-[#6B7280] mt-1">
                      We offer delivery options depending on the equipment and your location. Ask about delivery to other locations as well.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 px-5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Contact Us on WhatsApp</span>
              </a>
            </div>

            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#222222]">
                  Rental Terms Summary
                </h2>
              </div>
              <div className="space-y-3 divide-y divide-[#E5E7EB]">
                {RENTAL_POLICIES.map((policy) => (
                  <div key={policy.id} className="pt-3 first:pt-0">
                    <h3 className="text-sm font-semibold text-[#222222]">{policy.title}</h3>
                    <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
                      {policy.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Netlify Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#E5E7EB] p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-2xl font-bold text-[#222222] mb-1.5">
              Website Rental Enquiry Form
            </h2>
            <p className="text-sm text-[#6B7280] mb-6">
              Submit your rental details below. Sending an enquiry is not a confirmed booking — we will review availability, delivery charges, and deposit terms before confirming.
            </p>
            <NetlifyEnquiryForm mode="contact" />
          </div>
        </div>
      </div>
    </div>
  );
};
