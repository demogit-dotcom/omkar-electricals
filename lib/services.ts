export type ServiceDetail = {
  slug: string
  title: string
  cardDescription: string
  heroTitle: string
  enquiryHeading: string
  enquiryParagraphs: string[]
  offeringsHeading: string
  offeringsDescription: string
  offerings: string[]
  qualityHeading: string
  qualityDescription: string
  qualityPoints: string[]
}

export const services: ServiceDetail[] = [
  {
    slug: 'residential-wiring',
    title: 'Residential Wiring',
    cardDescription: 'Safe and efficient electrical solutions for your home',
    heroTitle: 'Residential Wiring you can rely on',
    enquiryHeading: 'Need help with residential wiring?',
    enquiryParagraphs: [
      'Complete electrical wiring solutions for residential properties with safety compliance and energy efficiency. We specialize in internal wiring systems, safety installations, and energy-efficient solutions that keep your home running smoothly. Our team ensures all work meets current electrical codes and industry standards.',
      "At Omkar Electricals, we understand that your home's electrical system is critical for both comfort and safety. Whether you're building a new home or upgrading an existing one, we provide comprehensive wiring solutions tailored to your needs. Our experienced electricians handle everything from initial design to final installation and testing.",
    ],
    offeringsHeading: 'Our residential wiring services',
    offeringsDescription: 'Practical, safe and reliable work tailored to your property and project requirements.',
    offerings: [
      'Internal wiring systems',
      'Safety installations and grounding',
      'Energy-efficient solutions',
      'Emergency repairs and troubleshooting',
      'Modern switchboard installation',
      'Smart home integration',
    ],
    qualityHeading: 'A qualified team focused on quality and safety',
    qualityDescription:
      'From the initial assessment to final testing, our licensed electricians follow a clear process and keep you informed at every stage.',
    qualityPoints: [
      'Licensed and certified professionals',
      'Guaranteed safety compliance',
      'Competitive pricing for homeowners',
      'Same-day emergency services available',
    ],
  },
  {
    slug: 'commercial-installation',
    title: 'Commercial Installation',
    cardDescription: 'Professional electrical systems for businesses',
    heroTitle: 'Commercial Installation built for business',
    enquiryHeading: 'Need help with commercial installation?',
    enquiryParagraphs: [
      'Professional electrical installation for offices, retail spaces and commercial buildings, planned to minimise disruption to your business.',
      'Our team coordinates with your site managers and contractors to deliver safe, code-compliant systems on schedule.',
    ],
    offeringsHeading: 'Our commercial installation services',
    offeringsDescription: 'Reliable installations that keep your business running efficiently and safely.',
    offerings: [
      'Office and retail lighting systems',
      'Power distribution and sub-mains',
      'Fire safety and alarm wiring',
      'Data and network cabling',
      'Smart building solutions',
      'Panel upgrades and load balancing',
    ],
    qualityHeading: 'A qualified team focused on uptime and safety',
    qualityDescription:
      'We plan every installation around your working hours and complete testing and certification before handover.',
    qualityPoints: [
      'Licensed and certified professionals',
      'Minimal disruption to operations',
      'Certified testing and documentation',
      'Dedicated project coordination',
    ],
  },
  {
    slug: 'industrial-electrical-work',
    title: 'Industrial Electrical Work',
    cardDescription: 'Heavy-duty electrical systems for industrial operations',
    heroTitle: 'Industrial Electrical Work built to perform',
    enquiryHeading: 'Need help with industrial electrical work?',
    enquiryParagraphs: [
      'Heavy-duty electrical systems for factories, plants and industrial facilities, designed for demanding loads and continuous operation.',
      'We work to the relevant electrical standards and plan shutdowns carefully to protect your production schedule.',
    ],
    offeringsHeading: 'Our industrial electrical services',
    offeringsDescription: 'Robust, well-documented systems built for reliability in demanding environments.',
    offerings: [
      'Large-scale power distribution',
      'Motor control and drive systems',
      'Industrial automation wiring',
      'Power backup and UPS systems',
      'Earthing and lightning protection',
      'Preventive testing of HT and LT panels',
    ],
    qualityHeading: 'A qualified team focused on safety and reliability',
    qualityDescription:
      'Our engineers and licensed electricians follow strict safety procedures on every industrial site.',
    qualityPoints: [
      'Government-licensed electrical contractors',
      'Strict lockout and safety procedures',
      'Thermal and electrical testing',
      'Round-the-clock emergency support',
    ],
  },
  {
    slug: 'maintenance-repair',
    title: 'Maintenance & Repair',
    cardDescription: 'Keep your electrical systems running reliably',
    heroTitle: 'Maintenance & Repair that keeps you running',
    enquiryHeading: 'Need help with maintenance and repair?',
    enquiryParagraphs: [
      'Regular maintenance and prompt repairs keep your electrical systems reliable, safe and compliant.',
      'We inspect, diagnose and fix faults quickly, with clear reports so you always know the condition of your systems.',
    ],
    offeringsHeading: 'Our maintenance and repair services',
    offeringsDescription: 'Practical, safe and reliable work that keeps your systems running smoothly.',
    offerings: [
      'Scheduled preventive maintenance',
      'Fault finding and circuit repairs',
      'Panel cleaning and tightening',
      'Thermal inspection of connections',
      'Breaker and switchgear servicing',
      'Emergency breakdown response',
    ],
    qualityHeading: 'A qualified team focused on reliability',
    qualityDescription:
      'Our technicians combine hands-on experience with proper testing to get your systems back in service quickly.',
    qualityPoints: [
      'Licensed and experienced technicians',
      'Clear inspection reports',
      'Fast response for breakdowns',
      'Maintenance plans for every budget',
    ],
  },
  {
    slug: 'turnkey-projects',
    title: 'Turnkey Projects',
    cardDescription: 'Complete electrical solutions from concept to completion',
    heroTitle: 'Turnkey Projects delivered end to end',
    enquiryHeading: 'Need a complete electrical project delivered?',
    enquiryParagraphs: [
      'From concept and design to installation, testing and commissioning, we manage your electrical project end to end.',
      'One accountable team means fewer handovers, clearer timelines and a single point of contact.',
    ],
    offeringsHeading: 'Our turnkey project services',
    offeringsDescription: 'Complete electrical solutions from concept to completion, delivered on time and to specification.',
    offerings: [
      'Electrical design and planning',
      'Project management and coordination',
      'Complete installation and wiring',
      'Testing and commissioning',
      'Quality assurance and documentation',
      'Post-installation support',
    ],
    qualityHeading: 'A qualified team focused on delivery and quality',
    qualityDescription:
      'We track every stage of your project against agreed milestones, budget and quality standards.',
    qualityPoints: [
      'Government-licensed contractor',
      'Dedicated project manager',
      'Tested and certified handover',
      'Transparent progress reporting',
    ],
  },
  {
    slug: 'safety-compliance',
    title: 'Safety Compliance',
    cardDescription: 'Ensure your systems meet all electrical safety standards',
    heroTitle: 'Safety Compliance you can trust',
    enquiryHeading: 'Need help with safety compliance?',
    enquiryParagraphs: [
      'We inspect and certify your electrical systems so they meet current safety standards and regulations.',
      'Our audits identify risks early and give you a clear plan to fix them.',
    ],
    offeringsHeading: 'Our safety compliance services',
    offeringsDescription: 'Clear, documented checks that keep your people, property and operations protected.',
    offerings: [
      'Electrical safety audits',
      'Compliance checks and reports',
      'Earthing and insulation testing',
      'Thermal imaging inspections',
      'Standards implementation',
      'Certification support',
    ],
    qualityHeading: 'A qualified team focused on safety and standards',
    qualityDescription:
      'Every inspection is carried out with calibrated equipment and documented to the relevant standards.',
    qualityPoints: [
      'Licensed electrical inspectors',
      'Calibrated testing equipment',
      'Detailed compliance reports',
      'Follow-up support until compliant',
    ],
  },
  {
    slug: 'earthing-lightning-protection',
    title: 'Earthing and Lightning Protection System',
    cardDescription: 'Safe, tested earthing and lightning protection for buildings and plants',
    heroTitle: 'Earthing and Lightning Protection you can rely on',
    enquiryHeading: 'Need help with earthing and lightning protection?',
    enquiryParagraphs: [
      'Reliable earthing and lightning protection systems that keep people, equipment and buildings safe from electrical faults and lightning strikes.',
      'We design, install and test every system to current standards, with documented earth resistance readings for your records.',
    ],
    offeringsHeading: 'Our earthing and lightning protection services',
    offeringsDescription: 'Properly designed and tested protection for every building, plant and site.',
    offerings: [
      'Earth electrode design and installation',
      'Lightning protection system installation',
      'Earth resistance testing and reports',
      'Equipment and panel earthing',
      'Earth pit maintenance and upgrades',
      'Periodic inspection and certification',
    ],
    qualityHeading: 'A qualified team focused on safety and compliance',
    qualityDescription:
      'Every earthing system is tested and documented before handover so you can prove it works.',
    qualityPoints: [
      'Licensed and certified professionals',
      'Calibrated earth resistance testing',
      'Documented test reports',
      'Compliance with applicable standards',
    ],
  },
  {
    slug: 'fire-protection-services',
    title: 'Fire Protection Services',
    cardDescription: 'Electrical fire protection, alarm wiring and safety systems',
    heroTitle: 'Fire Protection Services built to protect',
    enquiryHeading: 'Need help with fire protection services?',
    enquiryParagraphs: [
      'Electrical fire protection solutions for offices, factories, residences and public buildings, including fire alarm wiring and emergency power circuits.',
      'Our team coordinates with your fire safety consultant to deliver systems that meet current codes and inspection requirements.',
    ],
    offeringsHeading: 'Our fire protection services',
    offeringsDescription: 'Dependable electrical systems that support your fire safety plan.',
    offerings: [
      'Fire alarm and detection wiring',
      'Emergency lighting circuits',
      'Fire pump and sprinkler power supply',
      'Smoke extraction and ventilation control wiring',
      'Fire-rated cable installation',
      'Testing, commissioning and maintenance',
    ],
    qualityHeading: 'A qualified team focused on life safety',
    qualityDescription:
      'We plan fire protection wiring for reliability in an emergency, then test it end to end.',
    qualityPoints: [
      'Licensed and certified professionals',
      'Fire-rated and compliant materials',
      'Full functional testing',
      'Ongoing maintenance support',
    ],
  },
  {
    slug: 'data-cabling',
    title: 'Data Cabling',
    cardDescription: 'Structured data and network cabling for offices and buildings',
    heroTitle: 'Data Cabling built for speed and reliability',
    enquiryHeading: 'Need help with data cabling?',
    enquiryParagraphs: [
      'Structured data cabling for offices, data rooms, campuses and industrial sites, designed for current and future network needs.',
      'We install, label and certify every point so your network is ready from day one.',
    ],
    offeringsHeading: 'Our data cabling services',
    offeringsDescription: 'Organised, labelled and certified cabling for dependable connectivity.',
    offerings: [
      'Structured LAN and Cat6 / Cat6A cabling',
      'Fibre optic installation and splicing',
      'Server room and rack cabling',
      'Wireless access point cabling',
      'Patch panels and cable management',
      'Cable testing and certification',
    ],
    qualityHeading: 'A qualified team focused on performance',
    qualityDescription: 'Each link is tested and documented so your network performs as designed.',
    qualityPoints: [
      'Certified cabling installers',
      'Labelled and documented layouts',
      'Tested and certified links',
      'Minimal disruption to operations',
    ],
  },
  {
    slug: 'lt-cable-laying',
    title: 'LT Cable Laying Services',
    cardDescription: 'Low tension cable laying for safe, organised power distribution',
    heroTitle: 'LT Cable Laying done right the first time',
    enquiryHeading: 'Need help with LT cable laying?',
    enquiryParagraphs: [
      'Low tension (LT) cable laying for buildings, plants and outdoor distribution, installed to the correct depth, spacing and protection for long service life.',
      'Our team plans routes, terminations and testing around your site conditions and schedule.',
    ],
    offeringsHeading: 'Our LT cable laying services',
    offeringsDescription: 'Neat, protected and tested cable routes for dependable power distribution.',
    offerings: [
      'Underground and overhead LT cable laying',
      'Cable trench and conduit work',
      'Cable termination and jointing',
      'Cable glanding and tray installation',
      'Insulation resistance testing',
      'Route marking and as-built drawings',
    ],
    qualityHeading: 'A qualified team focused on safety and durability',
    qualityDescription:
      'We follow standard installation practice and test every circuit before energising.',
    qualityPoints: [
      'Licensed and experienced cable jointers',
      'Insulation and continuity testing',
      'As-built documentation',
      'Safe site practices throughout',
    ],
  },
]

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug)
}
