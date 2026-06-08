import { Service, Project, Testimonial } from './types';
import architectural3dRender from './assets/images/architectural_3d_render_1780898748524.png';

export const SERVICES: Service[] = [
  {
    id: 'c1',
    category: 'construction',
    title: 'Residential Building Construction',
    shortDesc: 'End-to-end custom home construction built with grade-A raw materials, premium structural design, and expert craftsmanship in Patna.',
    features: [
      'Earthquake-resistant RCC frame designs',
      'Premium brand raw materials (Ultratech, Tata Steel, etc.)',
      'Strict quality checklist & daily site monitoring',
      'Timely completion guarantee with penalty clauses'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'c2',
    category: 'construction',
    title: 'Civil Construction & Projects',
    shortDesc: 'Large-scale commercial developments, apartments, complex framing, and public-private partnership civil works executed on time.',
    features: [
      'Advanced structural engineering',
      'Experienced commercial site managers',
      'Strict compliance with Patna Municipal Corporation (PMC) bylaws',
      'State-of-the-art machinery and safety compliance'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'p1',
    category: 'property',
    title: 'Property Buying & Selling',
    shortDesc: 'Transparent real estate matchmaking for high-potential flats, independent houses, commercial shops, and residential plots in Patna.',
    features: [
      'Vetted, litigation-free property listings',
      'Hassle-free registry and documentation support',
      'Accurate market valuation analysis',
      'Deep network across Ashiana, Bailey Road, Gola Road, and Kankarbagh'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'p2',
    category: 'property',
    title: 'Land & Plot Deals',
    shortDesc: 'High-value plot acquisitions with clear titles, verified ownership maps, and high growth projections in emerging Patna localities.',
    features: [
      'Verified RERA approved plots',
      'Boundary-allocated demarcations',
      'Prime locations with proper road access',
      'Safe financial transactions & escrow support'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'a1',
    category: 'architecture',
    title: 'Architectural Planning & 3D Elevations',
    shortDesc: 'Stunning contemporary blueprints, floor layouts, spatial maps, and detailed 3D model elevations customized to your aesthetic.',
    features: [
      'Vastu-compliant architectural drawings',
      'Efficient flow & optimal space utilization',
      'High-fidelity 3D interior & exterior renders',
      'PMC building plan sanction drawing support'
    ],
    imageUrl: architectural3dRender
  },
  {
    id: 'a2',
    category: 'architecture',
    title: 'Interior Design Solutions',
    shortDesc: 'Transform native spaces into aesthetic, elegant sanctuaries with personalized themes, custom modular kitchens, and light framing.',
    features: [
      'Contemporary, Nordic, or classic luxury modes',
      'Custom bespoke furniture assembly',
      'Waterproof high-grade modular kitchens',
      'Premium lighting schemes and false ceilings'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 's1',
    category: 'additional',
    title: 'Home Renovation & Structural Repairs',
    shortDesc: 'Complete structural rejuvenation, waterproofing, bathroom remodeling, painting, and structural damage restoration.',
    features: [
      'Advanced multi-layer moisture proofing',
      'Premium Birla Pivot wall care & epoxy styling',
      'Flawless structural repairs & column reinforcements',
      'Complete safety monitoring during retrofit'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj1',
    title: 'Maa Durga Residency',
    location: 'Bailey Road, Patna',
    category: 'Residential',
    status: 'Completed',
    description: 'A premium G+5 residential complex featuring elegant 3BHK smart flats, robust structural framework, and luxurious standard common area designs.',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    size: '12,500 Sq. Ft.'
  },
  {
    id: 'proj2',
    title: 'Vastu Vihar Duplexes',
    location: 'Saguna More, Patna',
    category: 'Residential',
    status: 'Completed',
    description: 'Ultra-modern independent residential duplex villas, incorporating smart water harvesting systems and vastu-compliant architectural planning.',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    size: '3,200 Sq. Ft. per Villa'
  },
  {
    id: 'proj3',
    title: 'High-Growth Commercial Hub',
    location: 'Boring Road, Patna',
    category: 'Commercial',
    status: 'Ongoing',
    description: 'A multi-story luxury shopping and premium corporate office building designed with sophisticated glass facades and space-optimized interior bays.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    size: '22,400 Sq. Ft.'
  },
  {
    id: 'proj4',
    title: 'Luxury Apartment Interior Styling',
    location: 'Kankarbagh, Patna',
    category: 'Interior',
    status: 'Completed',
    description: 'Bespoke contemporary wooden paneling, specialized false ceilings, and ultra premium gold accent detailing for a repetitive client.',
    imageUrl: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80',
    size: '2,100 Sq. Ft.'
  },
  {
    id: 'proj5',
    title: 'Semi-Commercial Building Structure',
    location: 'Beur Link Road, Patna',
    category: 'Commercial',
    status: 'Ongoing',
    description: 'A highly engineered commercial-grade structure designed to withstand maximum dead-load carrying capacities with heavy cargo space storage.',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    size: '8,900 Sq. Ft.'
  },
  {
    id: 'proj6',
    title: 'Elite Prime Enclave Plots',
    location: 'Hasanpura, Patna',
    category: 'Plot/Land',
    status: 'Upcoming',
    description: 'A gated and secure plotting township project with pre-laid drainage pipelines, concrete internal roads, and immediate registration properties.',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80',
    size: '1.5 Acres Project'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajendra Prasad Singh',
    role: 'Retired Government Officer',
    location: 'Bailey Road, Patna',
    rating: 5,
    comment: 'Nav Durga Construction built our multi-generational family home at Bailey Road. Their team in Patna was exceptionally professional, honest, and delivered the project on time. The quality of work and structural plan exceeds our expectations.',
    date: 'April 2026'
  },
  {
    id: 't2',
    name: 'Anjali Verma',
    role: 'Homeowner & Interior Enthusiast',
    location: 'Kankarbagh, Patna',
    rating: 5,
    comment: 'Highly recommended for residential construction and interior architecture. Their 3D visualization was spot on, and the materials used for raw brick structures and bathroom plumbing are of very high quality. Excellent service!',
    date: 'May 2026'
  },
  {
    id: 't3',
    name: 'Sanjeev Kumar Sinha',
    role: 'Business Owner',
    location: 'Danapur, Patna',
    rating: 5,
    comment: 'Nav Durga Construction is hands-down the best property dealer and builders in Patna. They helped us buy clean, litigation-free plot land near Hasanpura. The documentation, mutation, and verification processes was seamless.',
    date: 'March 2026'
  },
  {
    id: 't4',
    name: 'Aditya Gupta',
    role: 'IT Professional',
    location: 'Gola Road, Patna',
    rating: 5,
    comment: 'We hired them for modular kitchen renovation and structural repairs. Very responsive team, clear and itemized estimation, experienced workers, and wonderful after-sales care. Will definitely hire them again.',
    date: 'June 2026'
  }
];

export const FAQ_ITEMS = [
  {
    q: 'Do you design Vastu-compliant architectural maps?',
    a: 'Yes, 100%. All our architectural layouts, main-door allocations, water drainage directions, and bedroom layouts are optimized strictly with traditional Vastu principles aligned with functional space usage.'
  },
  {
    q: 'Can you help in getting Patna Municipal Corporation (PMC) building plan clearance?',
    a: 'Absolutely! We draft legal architectural structure maps conforming directly with PMC bylaws and collaborate with registered structural engineers to facilitate rapid planning clearances.'
  },
  {
    q: 'What quality raw materials do you use for house structures?',
    a: 'We use premium standard grade concrete, Ultratech/ACC cement, Tata Tiscon/Kamdhenu TMT Fe-550 steel rebars, Finolex wires, Goldmedal switches, and Kajaria tiles unless specific brands are requested.'
  },
  {
    q: 'How does the payment structure work for construction projects?',
    a: 'Our payment cycles are divided into clear, milestone-based phases (e.g., Booking/Plan, Foundation/Slab layer, Masonry build, Plumbing-Wiring setup, Finishings stage) so you only pay for completed phases.'
  }
];
