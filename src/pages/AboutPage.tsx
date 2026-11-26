import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import {
  BUSINESS_INFO,
  EQUIPMENT_CATEGORIES,
  RENTAL_POLICIES,
} from '../data/equipment';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-[#F4F5F7] border-b border-[#E5E7EB] py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#F97316] mb-2">
            About {BUSINESS_INFO.name}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#222222] tracking-tight text-balance mb-4">
            Making Equipment Rental Simple, Reliable &amp; Accessible
          </h1>
          <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed">
            {BUSINESS_INFO.supportingSlogan}
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222]">
            Our Story
          </h2>
          <div className="space-y-4 text-base text-[#222222]/85 leading-relaxed">
            <p>
              RockyRent Gear was created to make equipment rental easier, more affordable and more accessible for people and businesses that need reliable equipment without the expense of buying it outright.
            </p>
            <p>
              We understand that every event, project, production and job comes with its own equipment needs. Whether you&apos;re organizing an event, creating content, working on a project or handling a business task, having the right equipment at the right time makes a difference.
            </p>
            <p>
              That is why we focus on providing a range of rental equipment, affordable options, dependable service and convenient delivery arrangements.
            </p>
            <p>
              Our goal is simple: help our customers get the equipment they need, when they need it, while making the rental process straightforward and stress-free.
            </p>
            <p className="font-semibold text-[#222222]">
              At RockyRent Gear, we believe renting should be simple, reliable and accessible.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission & Our Commitment */}
      <section className="py-12 lg:py-16 bg-[#F4F5F7] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-[#E5E7EB] p-7">
            <h2 className="font-display text-2xl font-bold text-[#222222] mb-3">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
              To give individuals, event planners, creators, contractors, and organizations dependable temporary access to essential audio, event, camera, lighting, power, tool, and catering equipment — backed by transparent pricing estimates and responsive communication.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#E5E7EB] p-7">
            <h2 className="font-display text-2xl font-bold text-[#222222] mb-3">
              Our Commitment
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
              We review every enquiry personally before confirming availability, delivery fees, deposit requirements, and collection or return instructions so there are no surprises on event day or project start.
            </p>
          </div>
        </div>
      </section>

      {/* Why Customers Choose Us & Categories */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#222222] mb-5">
              Why Customers Choose Us
            </h2>
            <ul className="space-y-4">
              {[
                'Affordable rental prices without the burden of ownership and maintenance',
                'Quality and dependable equipment ready for events, shoots, and projects',
                'Convenient rental basket with clear daily rates and date-based estimates',
                'Responsive customer communication via WhatsApp and website enquiry forms',
                'Flexible delivery options and customer collection arrangements',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#222222]">
                  <CheckCircle2 className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-[#222222] mb-5">
              Our Equipment Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EQUIPMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onNavigate(`/equipment?category=${cat.id}`)}
                  className="text-left p-4 rounded-xl border border-[#E5E7EB] bg-[#F4F5F7] hover:border-[#F97316] transition-colors cursor-pointer"
                >
                  <p className="font-display font-bold text-sm text-[#222222]">{cat.name}</p>
                  <p className="text-xs text-[#6B7280] mt-1 line-clamp-2">{cat.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations & Rental Policies */}
      <section className="py-12 lg:py-16 bg-[#F4F5F7] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#222222] mb-3">
              Locations We Serve
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] max-w-3xl mb-6">
              We serve customers in <strong className="text-[#222222]">Ilorin, Lagos, and Osogbo</strong>. We offer delivery options depending on the equipment and your location. Delivery fees are calculated based on distance and requirements. Contact us to confirm delivery availability and charges, or enquire if you are located outside these cities.
            </p>
            <div className="flex flex-wrap gap-4">
              {BUSINESS_INFO.locations.map((city) => (
                <div
                  key={city}
                  className="px-5 py-3 rounded-xl bg-white border border-[#E5E7EB] inline-flex items-center gap-2.5"
                >
                  <MapPin className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                  <span className="font-display font-bold text-sm text-[#222222]">{city}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-5">
              <ShieldCheck className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#222222]">
                Rental Terms &amp; Policies
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {RENTAL_POLICIES.map((policy) => (
                <div
                  key={policy.id}
                  className="bg-white rounded-xl border border-[#E5E7EB] p-5"
                >
                  <h3 className="font-display font-bold text-base text-[#222222] mb-2">
                    {policy.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{policy.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/equipment')}
              className="px-6 py-3.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-base inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Browse Equipment Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
