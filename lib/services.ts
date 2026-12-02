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
]

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug)
}
