import {
  CustomerReview,
  EquipmentCategory,
  EquipmentItem,
  FaqItem,
  RentalPolicy,
} from '../types/rental';

export const BUSINESS_INFO = {
  name: 'RockyRent Gear',
  tagline: 'Get the Gear. Get the Job Done.',
  supportingSlogan: 'Reliable Equipment. Affordable Rentals. Ready When You Are.',
  whatsappLocal: '09079077610',
  whatsappInternational: '2349079077610',
  whatsappUrl: 'https://wa.me/2349079077610',
  email: 'ajokexpart0@gmail.com',
  locations: ['Ilorin', 'Lagos', 'Osogbo'] as const,
  heroImage: '/src/assets/images/hero_rental_gear_1795633486647.jpg',
};

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'sound-audio',
    name: 'Sound & Audio Equipment',
    shortName: 'Sound & Audio',
    description: 'PA speakers, wireless microphones, and mixing consoles for crisp live sound.',
    image: '/src/assets/images/pa_speaker_pro_1795633487377.jpg',
  },
  {
    id: 'event-equipment',
    name: 'Event Equipment',
    shortName: 'Event Equipment',
    description: 'Canopy tents, chairs, tables, buffet chafing dishes, coolers, and stage effects.',
    image: '/assets/aistudio/606481bb31fea039078c1dc1b1709a4d_b9aa8582.jpg',
  },
  {
    id: 'cameras-photography',
    name: 'Cameras & Photography',
    shortName: 'Cameras & Photo',
    description: 'Full-frame DSLR cameras and steady tripods for events and content shoots.',
    image: '/assets/aistudio/9a639ca3b2b43421ddf303c945c24c96_88963866.jpg',
  },
  {
    id: 'lighting-equipment',
    name: 'Lighting Equipment',
    shortName: 'Lighting',
    description: 'Bi-color studio LED panels and RGBW stage uplights for indoor and outdoor setups.',
    image: '/assets/aistudio/d4713c931c96944e0898825ee7aaf8ad_08df3cc5.jpg',
  },
  {
    id: 'generators-power',
    name: 'Generators & Power',
    shortName: 'Generators & Power',
    description: 'Portable and heavy-duty wheeled generators for reliable temporary power.',
    image: '/assets/aistudio/c4fc87532db164876ab98b9ec3e4b062_41938990.jpg',
  },
  {
    id: 'tools-machinery',
    name: 'Tools & Machinery',
    shortName: 'Tools & Machinery',
    description: 'Dependable cordless power drills and site equipment for installation and repair jobs.',
    image: '/src/assets/images/power_drill_kit_1795633488782.jpg',
  },
  {
    id: 'accessories-other',
    name: 'Accessories & Other Equipment',
    shortName: 'Accessories & Catering',
    description: 'Commercial outdoor gas cookers, large catering pots, and event prep essentials.',
    image: '/assets/aistudio/02a707fa23bcc3b7282501bb092780b2_c04a719f.jpg',
  },
];

/**
 * Structured single-source inventory for RockyRent Gear.
 * Prices, daily rates, and listed quantities can be updated directly here.
 */
export const EQUIPMENT_INVENTORY: EquipmentItem[] = [
  // SOUND & AUDIO
  {
    id: 'pa-speaker',
    slug: 'professional-pa-speaker',
    name: 'Professional PA Speaker',
    categoryId: 'sound-audio',
    categoryLabel: 'Sound & Audio',
    dailyPrice: 15000,
    availableQuantity: 8,
    shortDescription:
      'Powerful portable sound speaker suitable for events, presentations, parties and outdoor gatherings.',
    fullDescription:
      'Deliver clear vocals and balanced full-range music across indoor halls or open outdoor venues. This rugged active 15-inch PA speaker pairs easily with mixers and wireless microphone receivers and includes a heavy-duty tripod stand for optimal sound projection.',
    image: '/src/assets/images/pa_speaker_pro_1795633487377.jpg',
    isIllustrativePhoto: true,
    isPopular: true,
    isFeatured: true,
    model3dKey: 'pa_speaker',
    specifications: [
      { label: 'Speaker Type', value: '15-inch Active Full-Range PA' },
      { label: 'Inputs', value: 'Dual XLR / 1/4-inch Combo + Line Out' },
      { label: 'Mounting', value: '35mm Pole Socket with Tripod Stand' },
      { label: 'Best For', value: 'Weddings, Conferences, Outdoor Parties' },
    ],
    includedItems: [
      '1x Active PA Loudspeaker',
      '1x Adjustable Tripod Speaker Stand',
      '1x Power Cable & Standard Audio Link Lead',
    ],
  },
  {
    id: 'wireless-microphone-set',
    slug: 'wireless-microphone-set',
    name: 'Wireless Microphone Set',
    categoryId: 'sound-audio',
    categoryLabel: 'Sound & Audio',
    dailyPrice: 8000,
    availableQuantity: 10,
    shortDescription:
      'Wireless microphone set suitable for speeches, events, presentations, performances and announcements.',
    fullDescription:
      'Dual-channel UHF wireless handheld microphone system engineered for clear speech pickup and reliable range without trailing cables. Ideal for MCs, keynote speakers, worship services, and panel discussions.',
    image: '/src/assets/images/wireless_mic_set_1795633488576.jpg',
    isIllustrativePhoto: true,
    isPopular: true,
    specifications: [
      { label: 'Channels', value: 'Dual-Channel UHF Receiver' },
      { label: 'Microphones', value: '2x Handheld Dynamic Wireless Mics' },
      { label: 'Outputs', value: 'Balanced XLR & 1/4-inch Mix Out' },
      { label: 'Application', value: 'Speeches, MCs, Live Performances' },
    ],
    includedItems: [
      '1x Dual-Channel UHF Receiver Unit',
      '2x Handheld Wireless Microphones',
      'Power Adapter & Audio Patch Cable',
    ],
  },
  {
    id: 'audio-mixer',
    slug: 'audio-mixer',
    name: 'Audio Mixer',
    categoryId: 'sound-audio',
    categoryLabel: 'Sound & Audio',
    dailyPrice: 12000,
    availableQuantity: 4,
    shortDescription:
      'Audio mixer for managing multiple audio inputs during events, recording and sound production.',
    fullDescription:
      'Compact multi-channel live mixing console with dedicated XLR microphone preamps, 3-band EQ per channel, smooth faders, and main stereo outputs. Built to coordinate microphones, instruments, and media playback cleanly.',
    image: '/src/assets/images/audio_mixer_console_1795633487404.jpg',
    isIllustrativePhoto: true,
    specifications: [
      { label: 'Channels', value: 'Multi-Channel XLR / Line Console' },
      { label: 'Controls', value: 'Linear Channel Faders & 3-Band EQ' },
      { label: 'Monitoring', value: 'Headphone Output & LED Level Meters' },
      { label: 'Power', value: 'AC Mains Powered' },
    ],
    includedItems: [
      '1x Audio Mixing Console',
      '1x Mains Power Cord',
      'Protective Transport Case (upon availability)',
    ],
  },

  // EVENT EQUIPMENT
  {
    id: 'plastic-event-chairs',
    slug: 'plastic-event-chairs',
    name: 'Plastic Event Chairs',
    categoryId: 'event-equipment',
    categoryLabel: 'Event Equipment',
    dailyPrice: 500,
    priceUnitLabel: 'per chair',
    availableQuantity: 200,
    shortDescription:
      'Durable seating for weddings, parties, conferences and outdoor events.',
    fullDescription:
      'Clean, stackable white moulded event chairs designed for comfortable guest seating at weddings, outdoor receptions, naming ceremonies, community meetings, and conferences.',
    image: '/assets/aistudio/892ebd50d7d815d38e108766bcb1175a_9afd2b45.jpg',
    galleryImages: [
      '/assets/aistudio/892ebd50d7d815d38e108766bcb1175a_9afd2b45.jpg',
      '/assets/aistudio/288ac0030bdc227a388f296f1af17d92_28161bb0.jpg',
    ],
    isPopular: true,
    specifications: [
      { label: 'Material', value: 'Heavy-Duty Moulded Polypropylene' },
      { label: 'Color', value: 'Classic Event White' },
      { label: 'Stackable', value: 'Yes, Easy Transport & Setup' },
      { label: 'Usage', value: 'Indoor & Outdoor Guest Seating' },
    ],
    includedItems: [
      'Selected quantity of clean white event chairs',
      'Optional chair covers can be requested in notes',
    ],
  },
  {
    id: 'event-table',
    slug: 'event-table',
    name: 'Event Table',
    categoryId: 'event-equipment',
    categoryLabel: 'Event Equipment',
    dailyPrice: 3000,
    availableQuantity: 30,
    shortDescription:
      'Practical event tables for guests, dining, exhibitions and event arrangements.',
    fullDescription:
      'Sturdy folding banquet and utility tables suitable for guest dining, buffet service lines, registration desks, and exhibition booths. Easy to dress with table linens for formal celebrations.',
    image: '/assets/aistudio/288ac0030bdc227a388f296f1af17d92_28161bb0.jpg',
    galleryImages: [
      '/assets/aistudio/288ac0030bdc227a388f296f1af17d92_28161bb0.jpg',
      '/assets/aistudio/892ebd50d7d815d38e108766bcb1175a_9afd2b45.jpg',
    ],
    specifications: [
      { label: 'Design', value: 'Rectangular Folding Banquet Table' },
      { label: 'Frame', value: 'Powder-Coated Steel Folding Legs' },
      { label: 'Seating Capacity', value: 'Approx. 6–8 Guests per Table' },
      { label: 'Usage', value: 'Dining, Buffet, Exhibitions' },
    ],
    includedItems: [
      'Folding Event Table(s) ready for setup',
      'Ask about white spandex/linen covers in enquiry notes',
    ],
  },
  {
    id: 'canopy-tent',
    slug: 'canopy-tent',
    name: 'Canopy Tent',
    categoryId: 'event-equipment',
    categoryLabel: 'Event Equipment',
    dailyPrice: 25000,
    availableQuantity: 10,
    shortDescription:
      'Event canopy for outdoor gatherings, parties, celebrations and temporary shelter.',
    fullDescription:
      'High-peak white pagoda event canopy tent providing reliable shade and weather shelter for weddings, receptions, garden parties, and outdoor corporate functions.',
    image: '/assets/aistudio/606481bb31fea039078c1dc1b1709a4d_b9aa8582.jpg',
    isPopular: true,
    isFeatured: true,
    model3dKey: 'canopy_setup',
    specifications: [
      { label: 'Style', value: 'High-Peak Pagoda Event Canopy' },
      { label: 'Frame', value: 'Reinforced Galvanized Steel Frame' },
      { label: 'Canopy Top', value: 'Weather-Resistant White PVC' },
      { label: 'Coverage', value: 'Outdoor Parties, Weddings & Receptions' },
    ],
    includedItems: [
      'Canopy Roof & Steel Support Poles',
      'Corner Anchors / Weights',
      'Draping options available on request',
    ],
  },
  {
    id: 'buffet-chafing-set',
    slug: 'buffet-chafing-dish-set',
    name: 'Buffet Chafing Dish & Serving Set',
    categoryId: 'event-equipment',
    categoryLabel: 'Event Equipment',
    dailyPrice: 4500,
    availableQuantity: 20,
    shortDescription:
      'Polished stainless-steel roll-top chafing dishes to keep buffet meals warm and presentable.',
    fullDescription:
      'Mirror-finish stainless steel round and rectangular chafing dishes ideal for catering lines at weddings, receptions, and corporate events. Designed for clean buffet presentation and steady food warming.',
    image: '/assets/aistudio/b7b45d8e71e892ac717949654351303b_f7632ba1.jpg',
    specifications: [
      { label: 'Material', value: 'Food-Grade Stainless Steel' },
      { label: 'Lid Type', value: 'Roll-Top Dome / Hinged Cover' },
      { label: 'Includes', value: 'Frame, Water Pan, Food Pan & Fuel Holder' },
      { label: 'Usage', value: 'Buffet Service & Catering Lines' },
    ],
    includedItems: [
      '1x Stainless Chafing Dish Frame & Lid',
      '1x Water Pan & Food Insert Pan',
      'Chafing Fuel Holders',
    ],
  },
  {
    id: 'cold-spark-machines',
    slug: 'cold-spark-fountain-machines',
    name: 'Cold Spark Fountain Machines (Set of 4)',
    categoryId: 'event-equipment',
    categoryLabel: 'Event Equipment',
    dailyPrice: 35000,
    availableQuantity: 3,
    shortDescription:
      'Synchronized indoor/outdoor cold spark effect machines for grand entrances and stage highlights.',
    fullDescription:
      'Create unforgettable wedding entrances, first dances, and award stage moments with four synchronized cold-spark fountain effect units. Designed for dramatic visual impact with coordinated power and control.',
    image: '/assets/aistudio/b8e730f00bfe6919bf3b5b5c88c950f8_b2108e96.jpg',
    isFeatured: true,
    specifications: [
      { label: 'Units Included', value: '4x Synchronized Effect Machines' },
      { label: 'Control', value: 'Remote / DMX Trigger Capable' },
      { label: 'Placement', value: 'Walkway, Stage Front, Dance Floor' },
      { label: 'Power', value: 'Standard AC Mains Connection' },
    ],
    includedItems: [
      '4x Cold Spark Effect Units',
      'Power Interconnect Cables',
      'Wireless Trigger Remote',
    ],
  },
  {
    id: 'insulated-event-coolers',
    slug: 'insulated-event-coolers',
    name: 'Insulated Event Coolers (Set of 3)',
    categoryId: 'event-equipment',
    categoryLabel: 'Event Equipment',
    dailyPrice: 4000,
    availableQuantity: 12,
    shortDescription:
      'High-capacity insulated ice chests to keep drinks and catering supplies chilled throughout events.',
    fullDescription:
      'Multi-size heavy-duty insulated coolers built for outdoor receptions, picnics, and catering teams. Keeps bottled drinks, ice blocks, and perishable ingredients cold for extended hours.',
    image: '/assets/aistudio/48822a429c1e503cc0ca93b80db64d95_cd486e05.jpg',
    specifications: [
      { label: 'Set Configuration', value: 'Small, Medium & Large Capacity Coolers' },
      { label: 'Insulation', value: 'Thick Thermal Retention Walls' },
      { label: 'Handles', value: 'Reinforced Side Carry Handles' },
      { label: 'Usage', value: 'Beverage Chilling & Catering Storage' },
    ],
    includedItems: [
      '3x Assorted Capacity Insulated Coolers',
      'Cleaned and sanitized prior to collection/delivery',
    ],
  },

  // CAMERAS & PHOTOGRAPHY
  {
    id: 'dslr-camera',
    slug: 'dslr-camera',
    name: 'DSLR Camera',
    categoryId: 'cameras-photography',
    categoryLabel: 'Cameras & Photography',
    dailyPrice: 25000,
    availableQuantity: 3,
    shortDescription:
      'DSLR camera for event photography, content creation, portraits and professional photo shoots.',
    fullDescription:
      'Full-frame DSLR camera paired with a versatile zoom lens for sharp event coverage, portraits, product photography, and Full HD video production. Reliable autofocus and low-light performance.',
    image: '/assets/aistudio/9a639ca3b2b43421ddf303c945c24c96_88963866.jpg',
    isPopular: true,
    isFeatured: true,
    specifications: [
      { label: 'Sensor', value: 'Full-Frame FX Format CMOS' },
      { label: 'Included Lens', value: '24-120mm f/4 Versatile Zoom Lens' },
      { label: 'Storage', value: 'Dual SD Card Slots' },
      { label: 'Best For', value: 'Events, Portraits, Content Creation' },
    ],
    includedItems: [
      '1x DSLR Camera Body & Zoom Lens',
      '2x Rechargeable Batteries & Charger',
      'Camera Strap & Padded Carry Bag',
    ],
  },
  {
    id: 'camera-tripod',
    slug: 'camera-tripod',
    name: 'Camera Tripod',
    categoryId: 'cameras-photography',
    categoryLabel: 'Cameras & Photography',
    dailyPrice: 5000,
    availableQuantity: 8,
    shortDescription:
      'Stable adjustable tripod for cameras, video production and photography.',
    fullDescription:
      'Heavy-duty matte aluminum tripod featuring a smooth fluid pan-tilt video head, quick-release mounting plate, and flip-lock telescoping legs for steady framing during interviews, ceremonies, and studio shoots.',
    image: '/src/assets/images/camera_tripod_pro_1795633488527.jpg',
    isIllustrativePhoto: true,
    specifications: [
      { label: 'Head Type', value: 'Fluid Pan & Tilt Video Head' },
      { label: 'Material', value: 'Reinforced Aluminum Alloy' },
      { label: 'Mounting', value: 'Standard 1/4-inch Quick-Release Plate' },
      { label: 'Feet', value: 'Non-Slip Rubber Stabilizer Feet' },
    ],
    includedItems: [
      '1x Heavy-Duty Tripod with Fluid Head',
      '1x Quick-Release Camera Plate',
      '1x Zippered Carry Bag',
    ],
  },

  // LIGHTING EQUIPMENT
  {
    id: 'led-studio-light-kit',
    slug: 'led-studio-light-kit',
    name: 'LED Studio Light Kit',
    categoryId: 'lighting-equipment',
    categoryLabel: 'Lighting Equipment',
    dailyPrice: 12000,
    availableQuantity: 5,
    shortDescription:
      'Studio lighting for photography, video recording, interviews, content creation and indoor shoots.',
    fullDescription:
      'Twin bi-color LED studio light panels with barn doors, adjustable light stands, AC power adapters, battery charger kit, and wireless remote control. Delivers clean, flicker-free illumination for shoots and interviews.',
    image: '/assets/aistudio/d4713c931c96944e0898825ee7aaf8ad_08df3cc5.jpg',
    isPopular: true,
    model3dKey: 'led_kit',
    specifications: [
      { label: 'Panels', value: '2x Bi-Color 600-LED Panels with Barn Doors' },
      { label: 'Color Temp', value: 'Adjustable Warm to Daylight Balance' },
      { label: 'Control', value: 'Rear Dimmers + Wireless Remote' },
      { label: 'Power Options', value: 'AC Mains Adapters or NP-F Batteries' },
    ],
    includedItems: [
      '2x LED Studio Panels with Barn Doors',
      '2x Telescoping Light Stands',
      '2x AC Power Adapters, Battery Charger & Remote',
    ],
  },
  {
    id: 'led-event-light',
    slug: 'led-event-light',
    name: 'LED Event Light',
    categoryId: 'lighting-equipment',
    categoryLabel: 'Lighting Equipment',
    dailyPrice: 10000,
    availableQuantity: 10,
    shortDescription:
      'LED lighting for parties, stage setups, events and entertainment.',
    fullDescription:
      'Bright RGBW stage par can uplights with dual floor-standing yokes for wall washing, stage illumination, receptions, and evening entertainment. Supports static colors, warm amber glow, and sound-active modes.',
    image: '/src/assets/images/led_event_light_1795633489325.jpg',
    isIllustrativePhoto: true,
    specifications: [
      { label: 'Light Source', value: 'High-Output RGBW LED Array' },
      { label: 'Modes', value: 'Static Color, Auto Fade, Sound-Active, DMX' },
      { label: 'Bracket', value: 'Dual Yoke for Floor Uplighting or Truss' },
      { label: 'Usage', value: 'Receptions, Stages, Hall Uplighting' },
    ],
    includedItems: [
      'LED Par Can Light Fixture with Dual Yoke',
      'Mains Power Lead',
    ],
  },

  // GENERATORS & POWER
  {
    id: 'portable-generator',
    slug: 'portable-generator',
    name: 'Portable Generator',
    categoryId: 'generators-power',
    categoryLabel: 'Generators & Power',
    dailyPrice: 20000,
    availableQuantity: 5,
    shortDescription:
      'Portable power supply for temporary electricity needs at events, work locations and outdoor activities.',
    fullDescription:
      'Dependable wheeled portable petrol generator equipped with protective tubular steel frame, fold-up transport handle, and clear voltmeter & AC outlet panel. Great for lighting rigs, sound setups, and mobile workstations.',
    image: '/assets/aistudio/01fda9ac2885f9b814b0dcf390bd3a66_de618f07.jpg',
    isPopular: true,
    isFeatured: true,
    model3dKey: 'generator',
    specifications: [
      { label: 'Mobility', value: 'Twin Wheels & Folding Push Handle' },
      { label: 'Start System', value: 'Electric Key & Recoil Backup' },
      { label: 'Panel', value: 'Voltmeter & Protected AC Outlets' },
      { label: 'Application', value: 'Events, Outdoor Shoots, Backup Power' },
    ],
    includedItems: [
      '1x Portable Wheeled Generator',
      'Fuel requirement & usage guide confirmed at handover',
    ],
  },
  {
    id: 'heavy-duty-9000va-generator',
    slug: 'heavy-duty-9000va-generator',
    name: 'Heavy-Duty 9000VA Generator',
    categoryId: 'generators-power',
    categoryLabel: 'Generators & Power',
    dailyPrice: 28000,
    availableQuantity: 3,
    shortDescription:
      'High-capacity 9000VA commercial generator for larger sound rigs, catering warmers, and full event setups.',
    fullDescription:
      'Rugged 9000VA open-frame generator with heavy-duty roll cage, twin pneumatic wheels, and high-output electrical sockets built to handle simultaneous lighting, PA audio, and vendor loads.',
    image: '/assets/aistudio/c4fc87532db164876ab98b9ec3e4b062_41938990.jpg',
    specifications: [
      { label: 'Peak Output', value: '9000VA Heavy-Duty Class' },
      { label: 'Frame', value: 'Reinforced Tubular Steel Roll Cage' },
      { label: 'Mobility', value: 'All-Terrain Wheels & Twin Handles' },
      { label: 'Usage', value: 'Large Events, Production Sites, Vendor Zones' },
    ],
    includedItems: [
      '1x Heavy-Duty 9000VA Generator',
      'Pre-rental inspection checklist',
    ],
  },

  // TOOLS & MACHINERY
  {
    id: 'power-drill',
    slug: 'power-drill',
    name: 'Power Drill',
    categoryId: 'tools-machinery',
    categoryLabel: 'Tools & Machinery',
    dailyPrice: 7000,
    availableQuantity: 6,
    shortDescription:
      'Power drill suitable for installation, repair, assembly and general construction tasks.',
    fullDescription:
      'High-torque cordless brushless hammer drill with variable speed trigger, multi-setting clutch, and rechargeable 20V lithium-ion battery pack for stage rigging, carpentry, mounting, and site repairs.',
    image: '/src/assets/images/power_drill_kit_1795633488782.jpg',
    isIllustrativePhoto: true,
    specifications: [
      { label: 'Motor', value: 'Brushless Cordless Hammer Drill' },
      { label: 'Battery', value: '20V 5.0Ah Lithium-Ion Pack' },
      { label: 'Chuck', value: 'Keyless 1/2-inch Metal Chuck' },
      { label: 'Usage', value: 'Installation, Assembly, Event Rigging' },
    ],
    includedItems: [
      '1x Cordless Power Drill',
      '1x Charged 20V Battery Pack & Charger',
      'Assorted Starter Drill/Driver Bits',
    ],
  },

  // ACCESSORIES & OTHER EQUIPMENT (Catering & Event Prep)
  {
    id: 'three-burner-gas-cooker',
    slug: 'three-burner-commercial-gas-cooker',
    name: '3-Burner Commercial Gas Cooker & Cylinder',
    categoryId: 'accessories-other',
    categoryLabel: 'Accessories & Other Equipment',
    dailyPrice: 12000,
    availableQuantity: 6,
    shortDescription:
      'Heavy-duty standing 3-burner outdoor gas stove with regulator hose and cylinder for event catering.',
    fullDescription:
      'High-heat three-burner standing steel range engineered for large-pot outdoor cooking at parties, weddings, and community gatherings. Independent control knobs allow simultaneous boiling, frying, and simmering.',
    image: '/assets/aistudio/02a707fa23bcc3b7282501bb092780b2_c04a719f.jpg',
    specifications: [
      { label: 'Burners', value: '3 Independent High-Pressure Cast Burners' },
      { label: 'Frame', value: 'Standing Heavy-Duty Steel Frame' },
      { label: 'Connections', value: 'Braided Hose & Pressure Regulator Included' },
      { label: 'Usage', value: 'Outdoor Event Catering (Outdoor Use Only)' },
    ],
    includedItems: [
      '1x 3-Burner Standing Gas Cooker',
      '1x Regulator Hose & Gas Cylinder (gas refill terms confirmed on enquiry)',
    ],
  },
  {
    id: 'single-outdoor-gas-burner',
    slug: 'single-heavy-duty-gas-burner',
    name: 'Heavy-Duty Outdoor Single Gas Burner',
    categoryId: 'accessories-other',
    categoryLabel: 'Accessories & Other Equipment',
    dailyPrice: 6500,
    availableQuantity: 8,
    shortDescription:
      'Compact cast-iron high-output single burner stand for large cooking pots and outdoor frying.',
    fullDescription:
      'Sturdy square-frame single cast-iron burner built to support wide commercial pots safely outdoors. Equipped with braided stainless hose and high-pressure regulator.',
    image: '/assets/aistudio/9ccc0f756eaadf881413571aa453b941_55b711d5.jpg',
    specifications: [
      { label: 'Burner', value: 'High-Output Cast Iron Ring Burner' },
      { label: 'Frame', value: 'Welded Square Steel Pot Support' },
      { label: 'Hose', value: 'Braided Stainless Steel Gas Line' },
      { label: 'Usage', value: 'Outdoor Boiling, Frying & Party Prep' },
    ],
    includedItems: [
      '1x Single Heavy-Duty Gas Burner Stand',
      '1x Braided Hose & Regulator Assembly',
    ],
  },
  {
    id: 'commercial-aluminum-pots',
    slug: 'commercial-aluminum-cooking-pots',
    name: 'Commercial Aluminum Event Cooking Pots (Size 70)',
    categoryId: 'accessories-other',
    categoryLabel: 'Accessories & Other Equipment',
    dailyPrice: 5000,
    availableQuantity: 12,
    shortDescription:
      'Extra-large heavy-gauge aluminum cooking pots with fitted lids for party jollof, stews, and bulk catering.',
    fullDescription:
      'Deep, thick-walled Size 70 commercial aluminum event pots built for even heat distribution over gas burners or open event kitchens. Reinforced side handles allow safe lifting by catering staff.',
    image: '/assets/aistudio/f8bdb27846b674967669e95bfa244484_2cb7e80e.jpg',
    specifications: [
      { label: 'Size', value: 'Size 70 Commercial Event Capacity' },
      { label: 'Material', value: 'Heavy-Gauge Cast Aluminum' },
      { label: 'Handles', value: 'Integrated Twin Ear Handles + Lid Handle' },
      { label: 'Usage', value: 'Large Event Catering & Bulk Cooking' },
    ],
    includedItems: [
      '1x Size 70 Aluminum Cooking Pot',
      '1x Matching Heavy Aluminum Lid',
    ],
  },
  {
    id: 'cast-iron-catering-pot',
    slug: 'heavy-cast-iron-catering-pot',
    name: 'Heavy Cast-Iron Three-Legged Pot',
    categoryId: 'accessories-other',
    categoryLabel: 'Accessories & Other Equipment',
    dailyPrice: 4000,
    availableQuantity: 10,
    shortDescription:
      'Traditional heavy cast-iron three-legged cauldron pot for slow-cooked outdoor stews and soups.',
    fullDescription:
      'Seasoned heavy cast-iron pot with integrated tripod legs and fitted lid, built for high heat retention over outdoor burners or charcoal setups at traditional ceremonies and family gatherings.',
    image: '/assets/aistudio/82c01bf5e60e48a366d8a8edd82fbe64_713234fa.jpg',
    specifications: [
      { label: 'Material', value: 'Thick-Wall Seasoned Cast Iron' },
      { label: 'Base', value: 'Integrated 3-Legged Stand' },
      { label: 'Handles', value: 'Steel Side Bail Loops & Lid' },
      { label: 'Usage', value: 'Outdoor Traditional & Event Cooking' },
    ],
    includedItems: [
      '1x Cast-Iron Three-Legged Pot',
      '1x Cast-Iron Lid',
    ],
  },
  {
    id: 'enamel-serving-pots-set',
    slug: 'enamel-serving-pots-set',
    name: 'Enamel Serving Pots Set (5-Piece)',
    categoryId: 'accessories-other',
    categoryLabel: 'Accessories & Other Equipment',
    dailyPrice: 3500,
    availableQuantity: 10,
    shortDescription:
      'Nested 5-piece enamel serving pots with stainless rims and lids for table & kitchen service.',
    fullDescription:
      'Clean graduated 5-piece enamel serving pot set with lids, suitable for organizing side dishes, sauces, soups, and VIP table service at family functions and receptions.',
    image: '/assets/aistudio/79abc710d6a728e4b9563f6cc7a5bcce_b38d68fa.jpg',
    specifications: [
      { label: 'Pieces', value: '5 Graduated Pots with Lids' },
      { label: 'Finish', value: 'Glossy Enamel with Stainless Rim' },
      { label: 'Usage', value: 'Food Service, Prep & Family Events' },
    ],
    includedItems: [
      '5x Graduated Enamel Pots',
      '5x Fitted Lids',
    ],
  },
  {
    id: 'wooden-mortar-pestle-set',
    slug: 'wooden-mortar-pestle-turning-sticks',
    name: 'Wooden Mortar, Pestle & Turning Sticks Set',
    categoryId: 'accessories-other',
    categoryLabel: 'Accessories & Other Equipment',
    dailyPrice: 2500,
    availableQuantity: 8,
    shortDescription:
      'Solid hardwood mortar, pestle, and turning sticks for traditional pounded yam and catering prep.',
    fullDescription:
      'Heavy carved hardwood mortar and matching pestle, paired with solid hardwood turning sticks for large-pot amala, semo, and swallow preparation during events and traditional ceremonies.',
    image: '/assets/aistudio/9e77850b0ea71a17543b695188c50e4b_7fded05c.jpg',
    galleryImages: [
      '/assets/aistudio/9e77850b0ea71a17543b695188c50e4b_7fded05c.jpg',
      '/assets/aistudio/b0da89dd9611a3d117c4627b3c8eaa7b_bf310587.jpg',
    ],
    specifications: [
      { label: 'Material', value: 'Dense Seasoned Hardwood' },
      { label: 'Set Includes', value: 'Mortar, Pounding Pestle & Turning Sticks' },
      { label: 'Usage', value: 'Traditional Catering & Food Preparation' },
    ],
    includedItems: [
      '1x Heavy Hardwood Mortar',
      '1x Hardwood Pounding Pestle',
      'Hardwood Turning Sticks (on request)',
    ],
  },
  {
    id: 'catering-utensils-skimmer-set',
    slug: 'stainless-catering-utensils-skimmer-set',
    name: 'Stainless Catering Utensils & Skimmer Set',
    categoryId: 'accessories-other',
    categoryLabel: 'Accessories & Other Equipment',
    dailyPrice: 1500,
    availableQuantity: 15,
    shortDescription:
      'Commercial stainless-steel wire fryer skimmers, solid basting spoons, and perforated serving spoons.',
    fullDescription:
      'Complete stainless-steel catering utensil bundle combining three sizes of long-handled wire mesh skimmers with heavy-duty solid and perforated commercial serving spoons.',
    image: '/assets/aistudio/22f4ee86bc0ede79d676e06fc238ac89_68de3364.jpg',
    galleryImages: [
      '/assets/aistudio/22f4ee86bc0ede79d676e06fc238ac89_68de3364.jpg',
      '/assets/aistudio/d543af7d9c763e93735ec0e88e7dccb8_43a260dd.jpg',
    ],
    specifications: [
      { label: 'Material', value: 'Commercial Stainless Steel' },
      { label: 'Skimmers', value: '3 Graduated Wire Mesh Sizes' },
      { label: 'Spoons', value: 'Solid & Perforated Serving Spoons' },
    ],
    includedItems: [
      '3x Stainless Wire Mesh Skimmers',
      '2x Long-Handled Catering Serving Spoons (Solid & Slotted)',
    ],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-michael',
    name: 'Michael',
    initial: 'M',
    rating: 5,
    quote:
      "Excellent rental service! The equipment was in great condition, clean, and ready to use. The booking process was smooth, and the team was very helpful. I'll definitely rent from RockyRent Gear again!",
  },
  {
    id: 'rev-jennifer',
    name: 'Jennifer',
    initial: 'J',
    rating: 5,
    quote:
      'I had a wonderful experience with RockyRent Gear. The equipment was reliable, the prices were reasonable, and everything was handled professionally. Highly recommended!',
  },
  {
    id: 'rev-david',
    name: 'David',
    initial: 'D',
    rating: 5,
    quote:
      'RockyRent Gear made my project much easier. The equipment was delivered on time, worked perfectly, and was exactly what I needed. Great customer service and a very reliable rental company!',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What equipment can I rent?',
    answer:
      'We offer equipment across sound and audio, event equipment, cameras, photography, lighting, generators, tools and other rental categories. Browse our equipment catalogue to see available options.',
  },
  {
    question: 'How do I rent equipment?',
    answer:
      'Select the equipment you need, add it to your basket, choose your rental dates and send your enquiry. We will contact you to confirm availability and details.',
  },
  {
    question: 'Can I rent more than one item?',
    answer:
      'Yes. Add several items to your rental basket and adjust the quantity of each item before sending your enquiry.',
  },
  {
    question: 'How are rental prices calculated?',
    answer:
      'Rental estimates are calculated using the daily rate, quantity and rental duration.',
  },
  {
    question: 'Do you offer delivery?',
    answer:
      'Yes, delivery may be arranged depending on your location and the equipment requested. Charges will be confirmed before the booking is finalized.',
  },
  {
    question: 'Where do you operate?',
    answer:
      'Our main service areas include Ilorin, Lagos and Osogbo. You can also ask us about delivery to other locations.',
  },
  {
    question: 'Is my booking confirmed after I send an enquiry?',
    answer:
      'No. Sending an enquiry does not confirm a booking. We will check availability, delivery arrangements, deposit requirements and final pricing.',
  },
  {
    question: 'Do I need to pay a deposit?',
    answer:
      'Some equipment may require a security deposit. The applicable amount will be communicated during confirmation.',
  },
  {
    question: 'What happens if I return equipment late?',
    answer:
      'Late returns may incur additional rental charges. Contact us as soon as possible if you need more time.',
  },
  {
    question: 'What happens if equipment is damaged or lost?',
    answer:
      'Repair or replacement charges may apply depending on the assessment and rental terms.',
  },
  {
    question: 'Can I cancel or change my rental?',
    answer:
      'Yes, you may request changes or cancellations through WhatsApp. Refunds depend on the deposit, timing and agreed terms.',
  },
  {
    question: 'How do I make payment?',
    answer:
      'Contact us on WhatsApp after submitting your enquiry for payment instructions.',
  },
];

export const RENTAL_POLICIES: RentalPolicy[] = [
  {
    id: 'deposits',
    title: 'Security Deposits',
    summary:
      'Some equipment may require a refundable security deposit. The amount will be communicated before your booking is confirmed. Deposits may be subject to inspection, outstanding charges or damage assessments after return.',
  },
  {
    id: 'collection-returns',
    title: 'Collection & Returns',
    summary:
      'Customers can request delivery or customer collection, subject to equipment, location and arrangements confirmed by the business. Collection and return instructions will be communicated after your enquiry is reviewed.',
  },
  {
    id: 'late-returns',
    title: 'Late Returns',
    summary:
      'Late returns may incur an additional rental charge. Please contact us promptly if you need to extend your rental period.',
  },
  {
    id: 'damaged-missing',
    title: 'Damaged or Missing Equipment',
    summary:
      'Damaged or missing equipment may incur repair or replacement charges, depending on the assessment.',
  },
  {
    id: 'cancellation',
    title: 'Cancellation Policy',
    summary:
      'Customers can request cancellations or changes through WhatsApp. Any applicable refund depends on the deposit paid, cancellation timing and the rental terms agreed for the booking.',
  },
  {
    id: 'payment',
    title: 'Payment Confirmation',
    summary:
      'Please contact us on WhatsApp for payment details and confirmation. Payment instructions will be provided after availability and rental details are reviewed.',
  },
];
