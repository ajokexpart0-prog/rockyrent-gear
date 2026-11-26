import React, { useState } from 'react';
import {
  ArrowRight,
  Banknote,
  ChevronDown,
  MapPin,
  MessageCircle,
  PackageCheck,
  PhoneCall,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { EquipmentCard } from '../components/EquipmentCard';
import { EquipmentImage } from '../components/EquipmentImage';
import { ThreeGearInspector } from '../components/ThreeGearInspector';
import {
  BUSINESS_INFO,
  CUSTOMER_REVIEWS,
  EQUIPMENT_CATEGORIES,
  EQUIPMENT_INVENTORY,
  FAQ_ITEMS,
} from '../data/equipment';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const popularEquipment = EQUIPMENT_INVENTORY.filter((item) => item.isPopular).slice(0, 6);
  const featuredEquipment = EQUIPMENT_INVENTORY.filter((item) => item.isFeatured).slice(0, 4);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#F97316] tracking-wide mb-3">
                {BUSINESS_INFO.tagline}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#222222] tracking-tight leading-[1.1] text-balance mb-5">
                Rent the Right Equipment. Get the Job Done.
              </h1>
              <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed max-w-xl mb-8">
                From event essentials and sound equipment to tools, generators and camera gear, RockyRent Gear makes it easy to get quality equipment when you need it — without the cost of buying.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/equipment')}
                  className="px-6 py-3.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Browse Equipment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/basket')}
                  className="px-6 py-3.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] hover:bg-[#E5E7EB]/70 text-[#222222] font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                  <span>Build Your Rental Basket</span>
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#6B7280]">
                <span>
                  Serving <strong className="text-[#222222]">Ilorin, Lagos &amp; Osogbo</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  WhatsApp: <strong className="text-[#222222]">{BUSINESS_INFO.whatsappLocal}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>Delivery &amp; Collection Options</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#F4F5F7] shadow-sm">
                <EquipmentImage
                  src={BUSINESS_INFO.heroImage}
                  alt="RockyRent Gear equipment rental warehouse showcasing PA speakers, DSLR camera rig, studio lighting, portable generator, and event seating"
                  lazy={false}
                  className="w-full h-full object-cover lg:h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EQUIPMENT CATEGORY GRID */}
      <section className="py-14 lg:py-18 bg-[#F4F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight">
                Browse Equipment Categories
              </h2>
              <p className="text-sm sm:text-base text-[#6B7280] mt-1.5">
                Explore sound systems, event setups, cameras, lighting, power, tools, and catering essentials.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/equipment')}
              className="text-sm font-semibold text-[#F97316] hover:text-[#EA580C] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <span>View full catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EQUIPMENT_CATEGORIES.map((category) => {
              const count = EQUIPMENT_INVENTORY.filter(
                (item) => item.categoryId === category.id
              ).length;
              return (
                <a
                  key={category.id}
                  href={`/equipment?category=${category.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/equipment?category=${category.id}`);
                  }}
                  className="group bg-white rounded-xl border border-[#E5E7EB] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#F4F5F7] overflow-hidden">
                    <EquipmentImage
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-display font-bold text-base text-[#222222] group-hover:text-[#F97316] transition-colors">
                        {category.name}
                      </h3>
                    </div>
                    <p className="text-xs text-[#6B7280] leading-relaxed mb-3 flex-1">
                      {category.description}
                    </p>
                    <span className="text-xs font-semibold text-[#F97316] tabular-nums inline-flex items-center gap-1">
                      <span>{count} items available to browse</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. POPULAR RENTAL EQUIPMENT */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight">
                Popular Rental Equipment
              </h2>
              <p className="text-sm sm:text-base text-[#6B7280] mt-1.5">
                Frequently requested equipment for events, productions, and project sites.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/equipment')}
              className="px-4 py-2 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F4F5F7] text-sm font-semibold text-[#222222] whitespace-nowrap cursor-pointer"
            >
              See All {EQUIPMENT_INVENTORY.length} Items
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularEquipment.map((item) => (
              <EquipmentCard key={item.id} item={item} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE ROCKYRENT GEAR */}
      <section className="py-14 lg:py-18 bg-[#F4F5F7] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight">
              Why Choose RockyRent Gear
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] mt-2">
              {BUSINESS_INFO.supportingSlogan}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Banknote,
                title: 'Affordable Rental Rates',
                desc: 'Rent the equipment you need without the cost of buying and maintaining it.',
              },
              {
                icon: PackageCheck,
                title: 'Quality Equipment',
                desc: 'Equipment selected to help customers get their jobs done.',
              },
              {
                icon: Truck,
                title: 'Convenient Delivery',
                desc: 'Ask for delivery to your location. Charges depend on distance and requirements.',
              },
              {
                icon: PhoneCall,
                title: 'Responsive Service',
                desc: 'Contact us easily to discuss your equipment requirements and rental plans.',
              },
            ].map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#F97316]/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#F97316]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#222222] mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. HOW RENTING WORKS */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight">
              How Renting Works
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] mt-2">
              A straightforward four-step process from equipment selection to confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Find Your Equipment',
                desc: 'Browse our categories and select the items you need.',
              },
              {
                step: '02',
                title: 'Build Your Basket',
                desc: 'Choose quantities and your rental dates.',
              },
              {
                step: '03',
                title: 'Send Your Enquiry',
                desc: 'Submit your rental request through WhatsApp or our website enquiry form.',
              },
              {
                step: '04',
                title: 'Confirm Your Rental',
                desc: 'We check availability, delivery arrangements, deposit requirements and final pricing before confirming your booking.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E5E7EB] bg-[#F4F5F7] p-6 flex flex-col"
              >
                <span className="font-mono text-sm font-semibold text-[#F97316] mb-3 tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="font-display font-bold text-lg text-[#222222] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 3D EQUIPMENT STAGE INSPECTOR */}
      <section className="py-14 lg:py-18 bg-[#F4F5F7] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight">
                Interactive 3D Equipment Preview
              </h2>
              <p className="text-sm sm:text-base text-[#6B7280] mt-2">
                Rotate, zoom, and inspect equipment setups in 3D to check structure and layout before adding items to your rental basket.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/equipment')}
              className="px-4 py-2 rounded-lg bg-[#222222] hover:bg-black text-white text-sm font-semibold whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              Browse Full Catalogue
            </button>
          </div>

          <ThreeGearInspector initialModel="pa_speaker" />
        </div>
      </section>

      {/* 6. SERVICE LOCATIONS */}
      <section className="py-14 lg:py-18 bg-[#222222] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Service Locations &amp; Delivery
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                We offer delivery options depending on the equipment and your location. Delivery fees are calculated based on distance and requirements. Contact us to confirm delivery availability and charges.
              </p>
              <p className="text-sm text-gray-400">
                Need equipment outside our primary service cities? Select &ldquo;Other location&rdquo; when building your rental enquiry and our team will let you know what can be arranged.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/basket')}
                  className="px-5 py-3 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Check Delivery in Rental Basket</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {BUSINESS_INFO.locations.map((city) => (
                <div
                  key={city}
                  className="rounded-xl border border-white/15 bg-white/5 p-5 flex flex-col justify-between"
                >
                  <MapPin className="w-6 h-6 text-[#F97316] mb-3" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{city}</h3>
                    <p className="text-xs text-gray-300 mt-1">
                      Delivery &amp; collection enquiries available
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FEATURED EQUIPMENT */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight">
                Featured Equipment &amp; Event Essentials
              </h2>
              <p className="text-sm sm:text-base text-[#6B7280] mt-1.5">
                Ready-to-book units for outdoor gatherings, shoots, and reliable power supply.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredEquipment.map((item) => (
              <EquipmentCard key={item.id} item={item} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="py-14 lg:py-18 bg-[#F4F5F7] border-t border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] mt-2">
              Clear answers about rental pricing, delivery, deposits, and booking confirmation.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F4F5F7]/60 transition-colors cursor-pointer"
                  >
                    <span className="font-display font-semibold text-base text-[#222222]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#F97316] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-[#6B7280] leading-relaxed border-t border-[#E5E7EB]/60">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. WHAT OUR CUSTOMERS SAY */}
      <section className="py-14 lg:py-18 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#222222] tracking-tight">
              What Our Customers Say
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] mt-2">
              Reliable equipment, affordable rentals and a smooth experience. Here&apos;s what our customers have to say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div
                    className="flex items-center gap-1 mb-4"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#F97316] text-[#F97316]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-[#222222] leading-relaxed mb-6">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#E5E7EB]">
                  <div
                    className="w-10 h-10 rounded-full bg-[#F97316] text-white font-display font-bold text-base flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {review.initial}
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-[#222222]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#6B7280]">RockyRent Gear Customer</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHATSAPP ENQUIRY CALL TO ACTION */}
      <section className="py-14 bg-[#F97316] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to Request Your Rental Equipment?
            </h2>
            <p className="text-sm sm:text-base text-white/90 mt-2 leading-relaxed">
              Build your rental basket to calculate your estimated total, or message us directly on WhatsApp ({BUSINESS_INFO.whatsappLocal}) to confirm availability, delivery fees, and booking terms.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('/basket')}
              className="px-6 py-3.5 rounded-lg bg-[#222222] hover:bg-black text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Open Rental Basket</span>
            </button>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-lg bg-white hover:bg-[#F4F5F7] text-[#222222] font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
