export type ServiceCategory = 'all' | 'waterproofing' | 'roofing' | 'coatings';

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  shortName: string;
  category: Exclude<ServiceCategory, 'all'>;
  summary: string;
  description: string;
  substrates: string[];
  standards: string[];
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  featured?: boolean;
  code: string;
  accent: 'green' | 'blue' | 'amber';
}

export interface ProjectRecord {
  id: string;
  name: string;
  client: string;
  consultant: string;
  location: string;
  scope: string;
  scopeGroup: 'SPRS' | 'GRS' | 'Substructure' | 'GRP Lining' | 'Wet Area' | 'Sealant' | 'Metal Roof';
  sector: 'Government' | 'Commercial' | 'Hospitality' | 'Residential' | 'Education' | 'Industrial';
  period: string;
}

export interface EnquirySubmission {
  reference: string;
  submittedAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  sector: string;
  message: string;
}

/**
 * 100% genuine logo, 3D system cutaways, 3D architectural renders, and project
 * photography sourced directly from mrggroup.ae.
 */
export const MEDIA_ASSETS = {
  logo: './src/assets/mrg/logo_mrg.png',
  logoTransparent: './src/assets/mrg/logo_mrg_transparent.png',
  hero: './src/assets/mrg/b10.jpg',
  heroVilla: './src/assets/mrg/b16.jpg',
  substructure: './src/assets/mrg/srv_stw.jpg',
  roofGrs3d: './src/assets/mrg/srv_grs.jpg',
  roofDeck: './src/assets/mrg/grs6.jpg',
  flooring: './src/assets/mrg/srv_fwp.jpg',
  wetArea3d: './src/assets/mrg/srv_wetarea.jpg',
  grpLining: './src/assets/mrg/grp1.jpg',
  swimmingPool: './src/assets/mrg/srv_wtsp.jpg',
  polyurea: './src/assets/mrg/puc1.jpg',
  eifs: './src/assets/mrg/eifs4.jpg',
  crackInjection3d: './src/assets/mrg/srv_icr.jpg',
  projectMajaz: './src/assets/mrg/proj_ak3.jpg',
  projectDewa: './src/assets/mrg/proj_p7.jpg',
  projectHotel: './src/assets/mrg/proj_p12.jpg',
} as const;

export const COMPANY_INFO = {
  brandName: 'MRG Group',
  legalName: 'Mohd Rashid Ghalban Insulation Works L.L.C.',
  foundedYear: 2008,
  certificationCode: 'BS EN 14315-1:2013',
  dclLicense: 'CL16020394',
  certificationAuthority: 'Dubai Central Laboratory & Dubai Municipality Green Building Regulations',
  addressCompound: 'Al Hadi Compound',
  addressLine1: 'Unit 16, 13C Street',
  addressLine2: 'Al Quoz Industrial Area 3',
  poBox: 'P.O. Box 234675, Dubai, UAE',
  phone: '+971 4 341 3044',
  phoneHref: 'tel:+97143413044',
  fax: '+971 4 341 3045',
  mobile: '+971 52 523 8325',
  mobileHref: 'tel:+971525238325',
  email: 'info@mrggroup.ae',
  emailHref: 'mailto:info@mrggroup.ae',
  hoursWeekday: 'Monday – Friday, 08:30 – 18:00',
  hoursSaturday: 'Saturday, 08:30 – 14:00',
  hoursSunday: 'Closed',
} as const;

export const COMPANY_STATS = [
  { value: '4,500+', label: 'Completed projects across the UAE', accent: 'green' as const },
  { value: '16+', label: 'Years operating since 2008', accent: 'blue' as const },
  { value: '1,025+', label: 'Contractors, consultants, and clients', accent: 'amber' as const },
  { value: '63', label: 'Active project sites in progress', accent: 'green' as const },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'roof-waterproofing-grs',
    index: '01',
    name: 'Roof Waterproofing & GRS',
    shortName: 'GRS Roofing',
    category: 'roofing',
    code: 'TH-01',
    accent: 'green',
    summary: 'Certified 3D multi-layer thermal insulation and Green Roofing Systems built for Gulf solar loads.',
    description:
      'Our DCL-certified in-situ spray rigid polyurethane (PUR/PIR) foam and combo Green Roofing Systems deliver continuous, self-flashing waterproofing paired with high compressive thermal insulation. Built to cut cooling energy losses and satisfy Dubai Municipality Green Building Regulations.',
    substrates: ['Flat RC commercial roofs', 'Villa & majlis roof decks', 'Terraces & podium gardens'],
    standards: ['BS EN 14315-1:2013', 'DCL Cert #CL16020394', 'Inverted & combo systems'],
    image: MEDIA_ASSETS.roofGrs3d,
    imageAlt: '3D cutaway diagram of MRG Group Green Roofing System showing structural slab, polyurethane foam, rubberized coating, geotextile, and protective screed',
    imageFit: 'contain',
    featured: true,
  },
  {
    id: 'substructure-waterproofing',
    index: '02',
    name: 'Substructure Waterproofing',
    shortName: 'Substructure',
    category: 'waterproofing',
    code: 'WP-02',
    accent: 'blue',
    summary: 'Below-ground tanking and torch-applied membrane barriers engineered to halt groundwater ingress.',
    description:
      'Designed to protect foundations, rafts, retaining walls, and lift pits from hydrostatic pressure and aggressive saline soils common across the UAE coast. We install multi-layer torch-applied bituminous membranes, self-adhesive sheets, and crystalline systems with full flood-test sign-off.',
    substrates: ['Raft footings & pile caps', 'Retaining walls & basements', 'Lift pits & podium slabs'],
    standards: ['BS 8102 Type A Barrier', 'Dubai Municipality Approved', 'Full seam-weld inspection'],
    image: MEDIA_ASSETS.substructure,
    imageAlt: 'Torch-applied bituminous waterproofing membrane installation from MRG Group',
    imageFit: 'cover',
    featured: true,
  },
  {
    id: 'flooring-systems',
    index: '03',
    name: 'Industrial Flooring Systems',
    shortName: 'Flooring',
    category: 'coatings',
    code: 'FL-03',
    accent: 'amber',
    summary: 'Seamless epoxy and polyurethane deck systems resistant to oils, chemicals, abrasion, and traffic.',
    description:
      'High-build self-leveling epoxy, polyurethane screed, and anti-slip car park deck coatings engineered for warehouses, workshops, cold stores, parking structures, and food facilities. Surfaces resist petroleum products, cleansers, thermal shock, and forklift wear.',
    substrates: ['Logistics warehouses & factories', 'Multi-storey car parks', 'Commercial kitchens & clinics'],
    standards: ['Chemical & oil resistant', 'Slip-rated deck textures', 'Fast-return cure schedules'],
    image: MEDIA_ASSETS.flooring,
    imageAlt: 'Multi-storey car park protective epoxy flooring coating in blue and green from MRG Group',
    imageFit: 'cover',
    featured: true,
  },
  {
    id: 'wet-area-waterproofing',
    index: '04',
    name: 'Wet Area Waterproofing',
    shortName: 'Wet Areas',
    category: 'waterproofing',
    code: 'WP-04',
    accent: 'green',
    summary: 'Flexible cementitious and liquid membrane protection for high-moisture interior zones.',
    description:
      'Continuous moisture sealing for bathrooms, showers, commercial kitchens, laundries, and external balconies prior to tiling. Every area undergoes water ponding testing to prevent damp staining, tile debonding, and slab corrosion.',
    substrates: ['Bathrooms & shower enclosures', 'Commercial kitchens & gyms', 'Balconies & ablution areas'],
    standards: ['24–48 hr ponding test', 'Crack-bridging elastomeric coat', 'Approved primer & angle fillets'],
    image: MEDIA_ASSETS.wetArea3d,
    imageAlt: '3D cutaway diagram showing layered wet area bathroom waterproofing beneath tiles and wall drains',
    imageFit: 'cover',
  },
  {
    id: 'foam-concrete-crack-injection',
    index: '05',
    name: 'Foam Concrete & Crack Injection',
    shortName: 'Crack Injection',
    category: 'coatings',
    code: 'RP-05',
    accent: 'green',
    summary: 'Lightweight slope-to-fall pours and high-pressure urethane injection to halt active concrete leaks.',
    description:
      'We cast lightweight cellular foam concrete for roof gradients and thermal fill, alongside high-pressure polyurethane and epoxy injection to permanently stop active groundwater leaks in basements, retaining walls, and expansion joints.',
    substrates: ['Roof drainage slope screeds', 'Leaking basement cracks', 'Expansion & construction joints'],
    standards: ['Active leak shutoff', 'Structural epoxy bonding', 'Density-controlled screed pours'],
    image: MEDIA_ASSETS.crackInjection3d,
    imageAlt: '3D cutaway diagram of high-pressure polyurethane crack injection repair into a concrete foundation wall',
    imageFit: 'cover',
  },
  {
    id: 'grp-lining-water-tank',
    index: '06',
    name: 'Water Tank GRP Lining',
    shortName: 'GRP Lining',
    category: 'waterproofing',
    code: 'WP-06',
    accent: 'blue',
    summary: 'Potable-water-safe Glass Reinforced Plastic lining for concrete and steel storage tanks.',
    description:
      'Non-toxic, corrosion-proof GRP resin and fiberglass lamination systems engineered for domestic, fire, and irrigation water tanks. Creates a smooth, hygienic interior barrier resistant to algae, chemicals, and constant hydraulic pressure.',
    substrates: ['Potable water concrete tanks', 'Firefighting & irrigation tanks', 'Drainage chambers & pits'],
    standards: ['Potable-water compliant resin', 'High chemical resistance', 'Holiday & adhesion tested'],
    image: MEDIA_ASSETS.grpLining,
    imageAlt: 'Completed potable water tank interior finished with white GRP fiberglass lining by MRG Group',
    imageFit: 'cover',
  },
  {
    id: 'swimming-pools',
    index: '07',
    name: 'Swimming Pool Waterproofing',
    shortName: 'Swimming Pools',
    category: 'waterproofing',
    code: 'WP-07',
    accent: 'blue',
    summary: 'Permanent positive and negative pressure waterproofing for pools, spas, and water features.',
    description:
      'Pools and fountains endure continuous structural water load and chemical treatment. We apply multi-coat crystalline and elastomeric cementitious systems around pipe penetrations, lights, and balance tanks to guarantee leak-free tiling foundations.',
    substrates: ['Rooftop & villa swimming pools', 'Balance tanks & infinity edges', 'Fountains & reflecting basins'],
    standards: ['Chlorine & salt resistant', 'Pipe collar detailing', 'Continuous hydrostatic seal'],
    image: MEDIA_ASSETS.swimmingPool,
    imageAlt: 'MRG Group applicators spraying blue waterproof membrane coating inside a concrete swimming pool',
    imageFit: 'cover',
  },
  {
    id: 'polyurea-coating',
    index: '08',
    name: 'Polyurea Spray Coating',
    shortName: 'Polyurea',
    category: 'coatings',
    code: 'CT-08',
    accent: 'amber',
    summary: 'Fast-cure, seamless elastomeric lining with high elongation and extreme impact durability.',
    description:
      'Hot-applied pure polyurea forms a monolithic membrane within seconds of application, bridging active substrate cracks and resisting abrasion, UV exposure, and harsh chemical environments on industrial roofs, bunds, and decks.',
    substrates: ['Industrial roofs & podiums', 'Secondary containment bunds', 'Water features & parking decks'],
    standards: ['Zero-VOC spray application', 'Rapid foot-traffic return', 'High tensile elongation'],
    image: MEDIA_ASSETS.polyurea,
    imageAlt: 'Two technicians spraying seamless grey polyurea waterproof coating onto a commercial flat roof',
    imageFit: 'cover',
  },
  {
    id: 'eifs-facade',
    index: '09',
    name: 'E.I.F.S. Thermal Insulation',
    shortName: 'EIFS Facade',
    category: 'roofing',
    code: 'TH-09',
    accent: 'amber',
    summary: 'Exterior Insulation and Finish Systems reducing building envelope thermal bridging.',
    description:
      'Multi-layered external facade insulation combining expanded/extruded polystyrene boards, fiberglass reinforcing mesh, adhesive base coats, and weather-resistant architectural finishes to cut HVAC demand across residential and commercial elevations.',
    substrates: ['Blockwork & precast elevations', 'Commercial retail facades', 'Villa external envelopes'],
    standards: ['Thermal bridge mitigation', 'Weather & crack resistant', 'Dubai Green Building aligned'],
    image: MEDIA_ASSETS.eifs,
    imageAlt: 'External facade fitted with pinned EPS thermal insulation boards during EIFS installation',
    imageFit: 'cover',
  },
  {
    id: 'metal-roof-waterproofing',
    index: '10',
    name: 'Metal Roof Waterproofing',
    shortName: 'Metal Roofs',
    category: 'roofing',
    code: 'TH-10',
    accent: 'green',
    summary: 'Reflective elastomeric sealing and fastener encapsulation for corrugated warehouse roofs.',
    description:
      'Long-term leak prevention for industrial sheds, cold stores, and steel-frame warehouses. We treat laps, ridge caps, skylights, and corroded fasteners before applying UV-reflective elastomeric coatings that also lower internal roof temperatures.',
    substrates: ['Corrugated steel warehouse roofs', 'Standing-seam industrial decks', 'Cold-store & factory roofs'],
    standards: ['UV solar reflectance', 'Corrosion barrier treatment', 'Minimal operational downtime'],
    image: MEDIA_ASSETS.roofDeck,
    imageAlt: 'White UV-reflective waterproof roof coating across a commercial facility rooftop',
    imageFit: 'cover',
  },
];

export const CORE_PILLARS = [
  {
    index: '01',
    title: 'Quality',
    accent: 'green' as const,
    description:
      'Every system is backed by manufacturer-aligned application procedures, DCL-certified materials, and documented site QA inspections before handover.',
  },
  {
    index: '02',
    title: 'Safety',
    accent: 'blue' as const,
    description:
      'Licensed, insured, and bondable site teams operating under strict UAE environmental, confined-space, and hot-works safety protocols.',
  },
  {
    index: '03',
    title: 'Integrity',
    accent: 'amber' as const,
    description:
      'Transparent BOQ pricing, realistic schedules, and direct engineering accountability established across 16+ years in the Emirates.',
  },
  {
    index: '04',
    title: 'Team',
    accent: 'green' as const,
    description:
      'In-house engineers and specialist applicators combining decades of field experience so site realities inform consultant submittals early.',
  },
] as const;

export const MISSION_VISION = {
  mission:
    'To establish and sustain leadership in waterproofing, thermal insulation, and flooring by continually advancing quality management, staff training, site coordination, and proven application technology.',
  visionPillars: [
    'Credibility',
    'Customer Service',
    'Consistency',
    'Creativity',
    'Collaboration',
    'Commitment',
  ],
  coreValues: [
    'Integrity & Ethics',
    'Innovative Solutions',
    'Respect',
    'Constant Improvement',
  ],
} as const;

export interface ClientLogo {
  id: string;
  logo: string;
  group: 'government' | 'private';
  alt: string;
}

export const MATERIAL_PARTNERS = [
  { name: 'BASF', specialty: 'Construction Chemicals', logo: './src/assets/mrg/suppliers/basf.jpg' },
  { name: 'Sika', specialty: 'Waterproofing & Sealants', logo: './src/assets/mrg/suppliers/sika1.jpg' },
  { name: 'Fosroc', specialty: 'Structural Systems', logo: './src/assets/mrg/suppliers/Fosroc.jpg' },
  { name: 'Awazel', specialty: 'Bituminous Membranes', logo: './src/assets/mrg/suppliers/Awazel-Logo.jpg' },
  { name: 'Pidilite', specialty: 'Specialty Adhesives', logo: './src/assets/mrg/suppliers/Pidilite.jpg' },
  { name: 'Falcon', specialty: 'Insulation Systems', logo: './src/assets/mrg/suppliers/falcon.jpg' },
  { name: 'Styro', specialty: 'EPS & PIR Thermal Boards', logo: './src/assets/mrg/suppliers/styro.jpg' },
] as const;

const GOVERNMENT_CLIENT_IDS = [
  '1g', '2g', '3g', '4g', '5g', '6g', '7g', '8g',
  '9g', '10g', '11g', '13g', '14g', '15g',
] as const;

const PRIVATE_CLIENT_IDS = [
  '16p', '17p', '18p', '19p', '20p', '21p', '22p', '23p', '24p', '25p',
  '27p', '28p', '29p', '30p', '31p', '32p', '33p', '34p', '35p', '36p',
  '37p', '38p', '39p', '41p', '42p', '43p', '44p', '45p', '46p',
] as const;

export const GOVERNMENT_CLIENTS: ClientLogo[] = GOVERNMENT_CLIENT_IDS.map((id, idx) => ({
  id,
  logo: `./src/assets/mrg/clients/${id}.jpg`,
  group: 'government',
  alt: `MRG Group government and public sector client ${idx + 1}`,
}));

export const PRIVATE_CLIENTS: ClientLogo[] = PRIVATE_CLIENT_IDS.map((id, idx) => ({
  id,
  logo: `./src/assets/mrg/clients/${id}.jpg`,
  group: 'private',
  alt: `MRG Group private sector client ${idx + 1}`,
}));

export const FEATURED_PROJECTS = [
  {
    id: 'al-majaz-waterfront',
    title: 'Al Majaz Waterfront Complex',
    client: 'Government of Sharjah · Directorate of Public Works',
    scope: 'SPRS Thermal Roofing',
    detail: 'Envelope waterproofing and thermal insulation across 9 buildings, 6 kiosks, 2 public facilities, and play areas.',
    location: 'Sharjah, UAE',
    image: MEDIA_ASSETS.projectMajaz,
    imageAlt: '3D architectural night render of illuminated waterfront residential and podium pool development from MRG Group',
  },
  {
    id: 'dewa-szr',
    title: 'DEWA Building, Sheikh Zayed Road',
    client: 'Dubai Electricity & Water Authority (DEWA)',
    scope: 'SPRS & Joint Sealant Systems',
    detail: 'Utility-grade G+3 facility thermal roofing and distribution campus sealant protection delivered with Arch Group Consultant.',
    location: 'Dubai, UAE',
    image: MEDIA_ASSETS.projectDewa,
    imageAlt: 'Dubai Electricity and Water Authority (DEWA) headquarters building from MRG Group portfolio',
  },
  {
    id: 'studio-city-hotel',
    title: 'Studio City Hotel (B+G+9)',
    client: 'Vice Versa Facilities Management LLC',
    scope: 'GRS, Substructure & GRP Lining',
    detail: 'Three coordinated packages covering foundation tanking, green roofing thermal assembly, and potable water tank GRP lining.',
    location: 'Dubai Studio City',
    image: MEDIA_ASSETS.projectHotel,
    imageAlt: '3D architectural render of modern twin-tower hotel complex at twilight from MRG Group',
  },
] as const;

export const PROJECT_REGISTER: ProjectRecord[] = [
  {
    id: 'PRJ-040',
    name: 'Al Majaz Waterfront (9 Buildings, 6 Kiosks & Civic Zones)',
    client: 'Government of Sharjah / DPW',
    consultant: 'Rashid Al Owais Engineering Consultant',
    location: 'Sharjah',
    scope: 'I. SPRS',
    scopeGroup: 'SPRS',
    sector: 'Government',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-041',
    name: 'G+3 DEWA Building, Sheikh Zayed Road',
    client: 'DEWA',
    consultant: 'Arch Group Consultant',
    location: 'Dubai',
    scope: 'I. SPRS',
    scopeGroup: 'SPRS',
    sector: 'Government',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-047',
    name: 'Offices, Stores, Masjid & Accommodation, Al Ruwaiyah',
    client: 'DEWA',
    consultant: 'Archdome Consulting Engineer',
    location: 'Dubai',
    scope: 'V. Sealant Application',
    scopeGroup: 'Sealant',
    sector: 'Government',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-049',
    name: 'Multi-Storey Parking Building (P002 C393JA, G+2+Roof)',
    client: 'DP World',
    consultant: 'Winner Holistic Consultants',
    location: 'DIP, Dubai',
    scope: 'III. Membrane',
    scopeGroup: 'Substructure',
    sector: 'Industrial',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-068',
    name: 'B+G+9 Hotel Building, Plot SC-B-014',
    client: 'Vice Versa Facilities Management LLC',
    consultant: 'EDMAC Engineering Consultants',
    location: 'Studio City, Dubai',
    scope: 'II. GRS',
    scopeGroup: 'GRS',
    sector: 'Hospitality',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-069',
    name: 'B+G+9 Hotel Substructure & Foundation Tanking',
    client: 'Vice Versa Facilities Management LLC',
    consultant: 'EDMAC Engineering Consultants',
    location: 'Studio City, Dubai',
    scope: 'III. Substructure Waterproofing',
    scopeGroup: 'Substructure',
    sector: 'Hospitality',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-070',
    name: 'B+G+9 Hotel Water Tank GRP Lining Package',
    client: 'Vice Versa Facilities Management LLC',
    consultant: 'EDMAC Engineering Consultants',
    location: 'Studio City, Dubai',
    scope: 'IV. GRP Lining Works',
    scopeGroup: 'GRP Lining',
    sector: 'Hospitality',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-037',
    name: 'Ahlay Badar Mosque, Al Rashidiya',
    client: 'AWQAF / Al Futtaim Engineering',
    consultant: 'Al Futtaim Engineering Co. LLC',
    location: 'Dubai',
    scope: 'I. SPRS',
    scopeGroup: 'SPRS',
    sector: 'Government',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-038',
    name: 'Khalaf Atiq Al Hamari Mosque',
    client: 'Government of Dubai',
    consultant: 'Al Futtaim Engineering Co. LLC',
    location: 'Dubai',
    scope: 'I. SPRS',
    scopeGroup: 'SPRS',
    sector: 'Government',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-054',
    name: 'Fitness First Club — Ibn Battuta Mall',
    client: 'Fitness First',
    consultant: 'Fitness First Technical',
    location: 'Dubai',
    scope: 'VI. Wet Area Waterproofing',
    scopeGroup: 'Wet Area',
    sector: 'Commercial',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-055',
    name: 'Fitness First Club — Marina Mall',
    client: 'Fitness First',
    consultant: 'Fitness First Technical',
    location: 'Abu Dhabi',
    scope: 'VI. Wet Area Waterproofing',
    scopeGroup: 'Wet Area',
    sector: 'Commercial',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-056',
    name: 'Fitness First Club — Wahat Hili Mall',
    client: 'Fitness First',
    consultant: 'Fitness First Technical',
    location: 'Al Ain',
    scope: 'VI. Wet Area Waterproofing',
    scopeGroup: 'Wet Area',
    sector: 'Commercial',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-004',
    name: 'Tim Hortons Café & Bakery, Buhairah Corniche',
    client: 'Apparel Group',
    consultant: 'SMD Consultants',
    location: 'Sharjah',
    scope: 'I. SPRS',
    scopeGroup: 'SPRS',
    sector: 'Commercial',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-011',
    name: 'Indoor Basketball Court & Swimming Pool',
    client: 'Indian Academy School',
    consultant: 'Winner Consultants Engineering',
    location: 'Dubai',
    scope: 'I. SPRS',
    scopeGroup: 'SPRS',
    sector: 'Education',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-043',
    name: 'Mughaider Boys School Expansion Works',
    client: 'Directorate of Public Works, Sharjah',
    consultant: 'Cab Consultant Office',
    location: 'Sharjah',
    scope: 'I. SPRS',
    scopeGroup: 'SPRS',
    sector: 'Education',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-045',
    name: 'Dar Al Baida Mosque',
    client: 'UAQ Government',
    consultant: 'International Engineering Consultants',
    location: 'Umm Al Quwain',
    scope: 'I. SPRS',
    scopeGroup: 'SPRS',
    sector: 'Government',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-042',
    name: 'Quarantine Facilities, Al Aweer Central Prison',
    client: 'Government of Dubai',
    consultant: 'United Precast Concrete Dubai',
    location: 'Dubai',
    scope: 'V. Sealant Application',
    scopeGroup: 'Sealant',
    sector: 'Government',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-061',
    name: 'Industrial Warehouse B1179',
    client: 'Cateriya Catering Services',
    consultant: 'Direct Technical Package',
    location: 'Al Quoz, Dubai',
    scope: 'VII. Corrugated Waterproofing',
    scopeGroup: 'Metal Roof',
    sector: 'Industrial',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-010',
    name: 'Private G+1 Residence, Plot 394-505',
    client: 'Private Villa Owner',
    consultant: 'Al Khaozma Engineering Consultant',
    location: 'Emirates Hills, Dubai',
    scope: 'I. SPRS',
    scopeGroup: 'SPRS',
    sector: 'Residential',
    period: '2017 – 2019',
  },
  {
    id: 'PRJ-050',
    name: 'B+G+1+R Villa & Driver Block, Plot 3320808',
    client: 'Private Villa Owner',
    consultant: 'Emarati Engineering Consultancy',
    location: 'Jumeirah 1, Dubai',
    scope: 'I. SPRS & VI. Wet Area',
    scopeGroup: 'Wet Area',
    sector: 'Residential',
    period: '2017 – 2019',
  },
];

export const SECTORS = [
  'Commercial',
  'Government & Civic',
  'Residential Villas',
  'Industrial & Logistics',
  'Hospitality & Retail',
  'Education & Healthcare',
] as const;

export const PROJECT_SCOPES: Array<'All' | ProjectRecord['scopeGroup']> = [
  'All',
  'SPRS',
  'GRS',
  'Substructure',
  'GRP Lining',
  'Wet Area',
  'Sealant',
  'Metal Roof',
];
