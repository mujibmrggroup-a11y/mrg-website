export {
  COMPLETED_PROJECTS,
  ONGOING_PROJECTS,
  PROJECT_REGISTER,
  type ProjectRecord,
  type ProjectScopeGroup,
  type ProjectStatus,
} from './projectsRegister';

import type { ProjectScopeGroup } from './projectsRegister';

export type ServiceCategory = 'all' | 'waterproofing' | 'roofing' | 'coatings';

export interface ServiceGalleryItem {
  src: string;
  alt: string;
  caption: string;
  fit?: 'cover' | 'contain';
}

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
  advantages: string[];
  gallery: ServiceGalleryItem[];
  warranty?: string;
  approvals?: string[];
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  featured?: boolean;
  code: string;
  accent: 'green' | 'blue' | 'amber';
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
 * Genuine logo, 3D system cutaways, 3D architectural renders, and site
 * photography sourced directly from mrggroup.ae and served from public/mrg/.
 */
export const MEDIA_ASSETS = {
  logo: './mrg/logo_mrg.png',
  logoTransparent: './mrg/logo_mrg_transparent.png',
  hero: './mrg/b10.jpg',
  heroVilla: './mrg/b16.jpg',
  substructure: './mrg/srv_stw.jpg',
  substructureSite: './mrg/services/ssw3.jpg',
  roofGrs3d: './mrg/srv_grs.jpg',
  roofDeck: './mrg/grs6.jpg',
  roofDeckAlt: './mrg/grs7.jpg',
  flooring: './mrg/srv_fwp.jpg',
  flooringEpoxy1: './mrg/services/epoxy.jpg',
  flooringEpoxy2: './mrg/services/epoxy8.jpg',
  wetArea3d: './mrg/srv_wetarea.jpg',
  wetAreaSite: './mrg/services/waw1.jpg',
  wetAreaAlt: './mrg/waw3.jpg',
  grpLining: './mrg/grp1.jpg',
  grpLiningAlt: './mrg/grp3.jpg',
  swimmingPool: './mrg/srv_wtsp.jpg',
  swimmingPool1: './mrg/services/spw7.jpg',
  swimmingPool2: './mrg/services/spw8.jpg',
  polyurea: './mrg/puc1.jpg',
  polyureaAlt: './mrg/puc4.jpg',
  eifs: './mrg/eifs4.jpg',
  eifsAlt: './mrg/services/eifs1.jpg',
  crackInjection3d: './mrg/srv_icr.jpg',
  foamConcrete1: './mrg/services/fc.jpg',
  foamConcrete2: './mrg/services/fc1.jpg',
  metalRoof1: './mrg/services/mrw10.jpg',
  metalRoof2: './mrg/services/mrw8z.jpg',
  sectorCommercial: './mrg/sectors/commercial1.jpg',
  sectorGovernment: './mrg/sectors/government1.jpg',
  sectorTownhouses: './mrg/sectors/townhouses.jpg',
  projectMajaz: './mrg/proj_ak3.jpg',
  projectDewa: './mrg/proj_p7.jpg',
  projectHotel: './mrg/proj_p12.jpg',
  projectAmity: './mrg/proj_p11.jpg',
  projectPodium: './mrg/proj_ak2.jpg',
  projectWaterfrontGolf: './mrg/projects/ak4.jpg',
  projectTowers: './mrg/projects/p5.jpg',
  projectLuxuryVilla: './mrg/projects/p9.jpg',
  projectTownhouses: './mrg/projects/p17.jpg',
  projectCampus: './mrg/projects/p18.jpg',
  videoPoster: './mrg/video_pic1.jpg',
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

export const AUTHORITY_APPROVALS = [
  { name: 'Dubai Central Laboratory', code: 'DCL #CL16020394' },
  { name: 'Dubai Municipality', code: 'Green Building Regulations' },
  { name: 'Sharjah Municipality', code: 'Approved GRS System' },
  { name: 'SEWA', code: 'Sharjah Electricity & Water Authority' },
] as const;

export const SECTORS_WE_SERVE = [
  {
    id: 'commercial',
    title: 'Commercial & Education',
    subtitle: 'Schools, hotels, offices, retail & industrial sheds',
    description:
      'High-performance thermal roofing, industrial epoxy flooring, polyurea coatings, and wet area sealing engineered for continuous commercial occupancy.',
    image: MEDIA_ASSETS.sectorCommercial,
    imageAlt: 'Amity School Dubai commercial and educational facility completed by MRG Group',
    accent: 'blue' as const,
  },
  {
    id: 'government',
    title: 'Government & Civic',
    subtitle: 'Utilities, ministries, mosques, healthcare & housing',
    description:
      'Municipality- and DCL-certified waterproofing and insulation packages delivered for DEWA, DPW Sharjah, Ministry of Public Works, and Sheikh Zayed Housing Program.',
    image: MEDIA_ASSETS.sectorGovernment,
    imageAlt: 'Government of Dubai and DEWA utility headquarters facility from MRG Group portfolio',
    accent: 'green' as const,
  },
  {
    id: 'townhouses',
    title: 'Villas & Townhouses',
    subtitle: 'Private residences, compounds & master communities',
    description:
      'Complete villa envelope protection covering combo GRS roofs, wet area membranes, swimming pool tanking, and potable water tank GRP lining.',
    image: MEDIA_ASSETS.sectorTownhouses,
    imageAlt: 'Residential townhouse community featuring roof waterproofing and thermal insulation by MRG Group',
    accent: 'amber' as const,
  },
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
    summary: 'DCL-certified 3D multi-layer Green Roofing Systems with a 25-year leakage warranty.',
    description:
      'Green Roofing System (GRS) is a comprehensive waterproofing, thermal insulation, and finishing assembly fully bonded to the roof slab with zero joints. Our DCL-certified in-situ spray rigid polyurethane (PUR/PIR) foam meets the latest UAE thermal insulation regulations and is trusted by major developers, consultants, and contractors nationwide.',
    substrates: ['Flat RC commercial roofs', 'Villa & majlis roof decks', 'Terraces & podium gardens'],
    standards: ['BS EN 14315-1:2013', 'DCL Cert #CL16020394', 'Inverted & combo systems'],
    warranty: '25-year warranty against leakage',
    approvals: ['Dubai Municipality', 'Sharjah Municipality', 'SEWA', 'Dubai Central Laboratory'],
    advantages: [
      'Joint-free waterproofing and thermal insulation fully bonded to the roof slab',
      '25-year system warranty against water leakage',
      'Meets UAE Green Building thermal insulation standards',
      'Approved by Dubai Municipality, Sharjah Municipality, and SEWA',
      'Rapid, no-hassle spray application built for Gulf solar loads',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.roofGrs3d,
        alt: '3D cutaway diagram of MRG Group Green Roofing System showing structural slab, polyurethane foam, rubberized coating, geotextile, and protective screed',
        caption: '3D Green Roofing System multi-layer assembly',
        fit: 'contain',
      },
      {
        src: MEDIA_ASSETS.roofDeck,
        alt: '3D Green Roofing System technical layer diagram from MRG Group',
        caption: '3D GRS cross-section & slope detailing',
        fit: 'contain',
      },
      {
        src: MEDIA_ASSETS.roofDeckAlt,
        alt: '3D roof waterproofing & insulation assembly diagram from MRG Group',
        caption: '3D multi-layer thermal roof assembly',
        fit: 'contain',
      },
    ],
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
    summary: 'Below-ground tanking and torch-applied membrane barriers halting hydrostatic groundwater ingress.',
    description:
      'High-rise developments and deep basements carry the entire superstructure load, making substructure protection critical against high water pressure, aggressive soil contaminants, gases, settlement, and structural movement. We install multi-layer torch-applied bituminous membranes, self-adhesive sheets, and crystalline tanking barriers to prevent corrosion, mold, and moisture damage.',
    substrates: ['Raft footings & pile caps', 'Retaining walls & basements', 'Lift pits & podium slabs'],
    standards: ['BS 8102 Type A Barrier', 'Dubai Municipality Approved', 'Full seam-weld inspection'],
    advantages: [
      'Resists high hydrostatic groundwater pressure beneath deep basements',
      'Shields concrete against aggressive saline soil contaminants and gases',
      'Accommodates unequal static settlement and uplift forces',
      'Prevents rebar corrosion, mold growth, and structural dampness',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.substructure,
        alt: 'Torch-applied bituminous waterproofing membrane installation from MRG Group',
        caption: 'Torch-applied bituminous membrane tanking',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.substructureSite,
        alt: 'Below-ground foundation and retaining wall waterproofing site installation',
        caption: 'Substructure foundation membrane detailing',
        fit: 'cover',
      },
    ],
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
      'High-build self-leveling epoxy, polyurethane screed, and anti-slip car park deck coatings engineered for warehouses, workshops, cold stores, parking structures, and food facilities. Surfaces resist petroleum products, oils, transmission fluids, cleansers, thermal shock, and continuous forklift traffic.',
    substrates: ['Logistics warehouses & factories', 'Multi-storey car parks', 'Commercial kitchens & clinics'],
    standards: ['Chemical & oil resistant', 'Slip-rated deck textures', 'Fast-return cure schedules'],
    advantages: [
      'High durability and wide temperature tolerance for Gulf warehouses',
      'Resistant to oils, fuels, chemicals, cleansers, and abrasion',
      'Fast curing schedules with seamless, easy-to-clean finishes',
      'Available in anti-slip multi-storey car park and decorative color systems',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.flooring,
        alt: 'Multi-storey car park protective epoxy flooring coating in blue and green from MRG Group',
        caption: 'Multi-storey car park deck coating',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.flooringEpoxy1,
        alt: 'Seamless high-gloss industrial epoxy floor coating application',
        caption: 'High-build self-leveling epoxy floor',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.flooringEpoxy2,
        alt: 'Heavy-duty protective polyurethane and epoxy flooring finish',
        caption: 'Abrasion-resistant industrial warehouse floor',
        fit: 'cover',
      },
    ],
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
    summary: 'Impermeable cementitious and liquid membrane protection for high-moisture interior zones.',
    description:
      'Bathrooms, toilets, kitchens, laundries, and balconies face constant water exposure around weak wall joints, cisterns, and pipe penetrations. Without an impermeable barrier over concrete, moisture reaches embedded rebars and causes costly structural damage. Every area undergoes water ponding testing prior to tiling.',
    substrates: ['Bathrooms & shower enclosures', 'Commercial kitchens & gyms', 'Balconies & ablution areas'],
    standards: ['24–48 hr ponding test', 'Crack-bridging elastomeric coat', 'Approved primer & angle fillets'],
    advantages: [
      'Protects concrete slabs and embedded steel rebars from vital moisture damage',
      'Eliminates leaks around wall joints, cisterns, and floor drains',
      'Prevents damp staining, odor, and debonding beneath ceramic tiles',
      'Verified with 24–48 hour water ponding tests before handover',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.wetArea3d,
        alt: '3D cutaway diagram showing layered wet area bathroom waterproofing beneath tiles and wall drains',
        caption: '3D wet area membrane cross-section',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.wetAreaSite,
        alt: 'On-site wet area waterproofing membrane application before tiling',
        caption: 'Liquid membrane application on wet area slab',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.wetAreaAlt,
        alt: 'Completed wet area waterproofing ready for flood testing',
        caption: 'Flood-test-ready interior moisture barrier',
        fit: 'cover',
      },
    ],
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
    summary: 'Lightweight cellular foam concrete (>50% air content) and high-pressure urethane leak injection.',
    description:
      'Foamed concrete blends foaming agent into truck-mixed mortar to produce a lightweight (>50% air content), free-flowing, low-permeability void filler and roof slope screed placed without compaction. Paired with high-pressure polyurethane and epoxy crack injection, we permanently shut off active groundwater leaks in basements, retaining walls, and expansion joints.',
    substrates: ['Roof drainage slope screeds', 'Leaking basement cracks', 'Void filling & trench backfill'],
    standards: ['Active leak shutoff', 'Structural epoxy bonding', 'Density-controlled screed pours'],
    advantages: [
      'Lightweight (>50% air content) imposing minimal dead load on slabs',
      'Low thermal conductivity and superior acoustic insulation properties',
      'Free-flowing placement conforming to every subgrade contour without compaction',
      'Pumpable over long distances with low permeability and rock-like durability',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.crackInjection3d,
        alt: '3D cutaway diagram of high-pressure polyurethane crack injection repair into a concrete foundation wall',
        caption: '3D crack injection pressure repair diagram',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.foamConcrete1,
        alt: 'Lightweight foam concrete roof slope screed pouring on site',
        caption: 'Foam concrete roof gradient pour',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.foamConcrete2,
        alt: 'Completed cellular foam concrete surface before waterproofing layers',
        caption: 'Levelled cellular foam concrete substrate',
        fit: 'cover',
      },
    ],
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
    summary: 'Multi-layer Glass Reinforced Plastic lining protecting concrete and steel storage tanks.',
    description:
      'GRP (Glass Reinforced Plastic) lining prevents leakage, corrosion, and contamination of potable, firefighting, and irrigation water tanks. Our process starts with thorough surface preparation and suitable primer application, followed by multiple hand-laid layers of resin and fiberglass reinforcement calibrated to tank size and hydraulic load.',
    substrates: ['Potable water concrete tanks', 'Firefighting & irrigation tanks', 'Drainage chambers & pits'],
    standards: ['Potable-water compliant resin', 'High chemical resistance', 'Holiday & adhesion tested'],
    advantages: [
      'Prevents water leakage, concrete corrosion, and stored-water contamination',
      'Dedicated primer coat ensures lasting adhesion across cleaned substrates',
      'Multi-layer resin and fiberglass lamination tailored to tank capacity',
      'Smooth, hygienic finish resisting algae growth and hydrostatic pressure',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.grpLining,
        alt: 'Completed potable water tank interior finished with white GRP fiberglass lining by MRG Group',
        caption: 'Finished white potable-water GRP tank interior',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.grpLiningAlt,
        alt: 'Multi-layer fiberglass and resin lamination inside concrete storage tank',
        caption: 'Resin and fiberglass tank lamination works',
        fit: 'cover',
      },
    ],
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
      'Swimming pools, balance tanks, and infinity edges endure continuous structural water load and chemical treatment. We install specialized multi-coat crystalline and elastomeric cementitious barriers around pipe penetrations, lighting niches, and movement joints to protect structural integrity and guarantee leak-free tiling foundations.',
    substrates: ['Rooftop & villa swimming pools', 'Balance tanks & infinity edges', 'Fountains & reflecting basins'],
    standards: ['Chlorine & salt resistant', 'Pipe collar detailing', 'Continuous hydrostatic seal'],
    advantages: [
      'Maintains pool water hygiene, clarity, and cleanliness',
      'Preserves structural concrete integrity against constant hydrostatic load',
      'Prevents continuous water loss, leakage, and adjacent soil damage',
      'Enhances long-term asset longevity and lowers maintenance cost',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.swimmingPool,
        alt: 'MRG Group applicators spraying blue waterproof membrane coating inside a concrete swimming pool',
        caption: 'Sprayed waterproof membrane inside pool shell',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.swimmingPool1,
        alt: 'Swimming pool waterproofing preparation and wall coating application',
        caption: 'Multi-coat elastomeric pool basin lining',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.swimmingPool2,
        alt: 'Finished waterproofed concrete swimming pool ready for mosaic tiling',
        caption: 'Completed leak-tested pool waterproof barrier',
        fit: 'cover',
      },
    ],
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
    summary: 'Fast-cure, seamless elastomeric lining with high elongation and potable-water capability.',
    description:
      'Hot-applied pure polyurea forms a monolithic, waterproof membrane within seconds of spraying — bridging active cracks while delivering high durability, temperature tolerance, and chemical resistance across industrial roofs, foundations, decks, secondary containment bunds, and potable water storage surfaces.',
    substrates: ['Industrial roofs & podiums', 'Secondary containment bunds', 'Water features & parking decks'],
    standards: ['Zero-VOC spray application', 'Rapid foot-traffic return', 'High tensile elongation'],
    advantages: [
      'High durability and extreme Gulf temperature tolerance',
      'Strong yet highly flexible seamless membrane with zero joints',
      'Fast curing time and vast choice of finishes and colors',
      'High chemical resistance and suitable for potable water contact',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.polyurea,
        alt: 'Two technicians spraying seamless grey polyurea waterproof coating onto a commercial flat roof',
        caption: 'Hot-applied pure polyurea roof spray',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.polyureaAlt,
        alt: 'Seamless elastomeric polyurea coating finish on industrial concrete surface',
        caption: 'Monolithic fast-cure polyurea membrane',
        fit: 'cover',
      },
    ],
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
    summary: 'Exterior Insulation and Finish Systems (including EIFS with Drainage) for building facades.',
    description:
      'Multi-layered continuous exterior wall cladding combining adhesively or mechanically fixed insulation boards, integrally reinforced fiberglass mesh base coats, and textured protective finishes — available with integrated drainage cavities to eliminate moisture before it enters the wall while renovating building aesthetics.',
    substrates: ['Blockwork & precast elevations', 'Commercial retail facades', 'Villa external envelopes'],
    standards: ['Thermal bridge mitigation', 'Weather & crack resistant', 'Dubai Green Building aligned'],
    advantages: [
      'Substantially reduces cooling & heating energy costs and GHG emissions',
      'Enhances acoustic soundproofing and exterior impact resistance',
      'Occupants can remain inside while retrofitting existing elevations',
      'Reduces structural movement, cracking risk, and improves facade aesthetics',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.eifs,
        alt: 'External facade fitted with pinned EPS thermal insulation boards during EIFS installation',
        caption: 'Mechanically pinned EPS facade insulation boards',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.eifsAlt,
        alt: 'Reinforced base coat and architectural finish applied to EIFS building elevation',
        caption: 'Reinforced EIFS exterior cladding installation',
        fit: 'cover',
      },
    ],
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
    summary: 'Reflective elastomeric sealing, rust treatment, and fastener encapsulation for steel roofs.',
    description:
      'Commercial and industrial tin, steel, and aluminium corrugated roofs face intense temperature swings, rust, corrosion, and fastener leakage. We treat laps, ridge caps, skylights, and cracks with durable weather-resistant elastomeric coatings that protect interiors and boost solar energy efficiency with minimal downtime.',
    substrates: ['Corrugated steel warehouse roofs', 'Standing-seam industrial decks', 'Cold-store & factory roofs'],
    standards: ['UV solar reflectance', 'Corrosion barrier treatment', 'Minimal operational downtime'],
    advantages: [
      'Extends durability and longevity of steel, tin, and aluminium roofs',
      'Superior weather resistance stopping rust, corrosion, and lap leaks',
      'Improves building energy efficiency via solar reflectance',
      'Lightweight, low-maintenance protection available in varied finishes',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.metalRoof1,
        alt: 'Corrugated industrial metal roof waterproofing coating installation',
        caption: 'Corrugated warehouse roof sealing works',
        fit: 'cover',
      },
      {
        src: MEDIA_ASSETS.metalRoof2,
        alt: 'Reflective elastomeric finish across industrial steel roof cladding',
        caption: 'UV-reflective elastomeric metal roof barrier',
        fit: 'cover',
      },
    ],
    image: MEDIA_ASSETS.metalRoof1,
    imageAlt: 'Corrugated industrial metal roof waterproofing coating installation',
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
    'To establish and sustain leadership in our business segment and continually improve our quality management system by investing in technology, staff training, innovative approaches, coordination, and teamwork.',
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

export interface OrgDivision {
  head: string;
  accent: 'green' | 'blue' | 'amber';
  roles: string[];
  notes?: string[];
}

/**
 * Exact organizational structure sourced from mrggroup.ae/ourteam.aspx.
 */
export const ORGANIZATION_STRUCTURE: {
  topRole: string;
  divisions: OrgDivision[];
  siteChain: string[];
  fieldCrew: string[];
} = {
  topRole: 'General Manager',
  divisions: [
    {
      head: 'Head of Project & Sales',
      accent: 'amber',
      roles: ['Sales Manager', 'Purchase Manager'],
      notes: ['Sales Executive', 'Store / Office'],
    },
    {
      head: 'Operation Manager',
      accent: 'blue',
      roles: ['Planning Manager', 'QA / QC Engineer', 'Quantity Surveyor (QS)'],
      notes: ['Project Coordinator', 'Site Planning'],
    },
    {
      head: 'Manager Admin / HR',
      accent: 'green',
      roles: ['Logistics Officer', 'PRO', 'Camp Boss'],
      notes: ['Fleet & Drivers'],
    },
    {
      head: 'Accounts / Finance',
      accent: 'amber',
      roles: ['Billing & Receivables', 'Cost Control & Payroll'],
      notes: ['Direct GM Reporting'],
    },
  ],
  siteChain: ['General Foreman', 'Site Foreman'],
  fieldCrew: [
    'Skilled & Unskilled Crew',
    'Machine Operators',
    'Torchers & Sprayers',
    'Specialized Coating Applicators',
  ],
};

export interface ClientLogo {
  id: string;
  logo: string;
  group: 'government' | 'private';
  alt: string;
}

export const MATERIAL_PARTNERS = [
  { name: 'BASF', specialty: 'Construction Chemicals', logo: './mrg/suppliers/basf.jpg' },
  { name: 'Sika', specialty: 'Waterproofing & Sealants', logo: './mrg/suppliers/sika1.jpg' },
  { name: 'Fosroc', specialty: 'Structural Systems', logo: './mrg/suppliers/Fosroc.jpg' },
  { name: 'Awazel', specialty: 'Bituminous Membranes', logo: './mrg/suppliers/Awazel-Logo.jpg' },
  { name: 'Pidilite', specialty: 'Specialty Adhesives', logo: './mrg/suppliers/Pidilite.jpg' },
  { name: 'Falcon', specialty: 'Insulation Systems', logo: './mrg/suppliers/falcon.jpg' },
  { name: 'Styro', specialty: 'EPS & PIR Thermal Boards', logo: './mrg/suppliers/styro.jpg' },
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
  logo: `./mrg/clients/${id}.jpg`,
  group: 'government',
  alt: `MRG Group government and public sector client ${idx + 1}`,
}));

export const PRIVATE_CLIENTS: ClientLogo[] = PRIVATE_CLIENT_IDS.map((id, idx) => ({
  id,
  logo: `./mrg/clients/${id}.jpg`,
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
  {
    id: 'amity-school-dubai',
    title: 'Amity School Dubai',
    client: 'Educational Facility Package',
    scope: 'Roof Waterproofing & Insulation',
    detail: 'Full institutional roof envelope and thermal protection system engineered for high-occupancy campus efficiency.',
    location: 'Dubai, UAE',
    image: MEDIA_ASSETS.projectAmity,
    imageAlt: 'Amity School Dubai exterior entrance facade from MRG Group portfolio',
  },
  {
    id: 'waterfront-golf-community',
    title: 'Waterfront & Golf Residences',
    client: 'Master Community Development',
    scope: 'GRS, Podium & Fountain Tanking',
    detail: 'Coordinated podium deck waterproofing, rooftop thermal assemblies, and decorative water feature membranes.',
    location: 'Dubai, UAE',
    image: MEDIA_ASSETS.projectWaterfrontGolf,
    imageAlt: '3D architectural render of waterfront residential buildings beside golf course and fountains',
  },
  {
    id: 'damac-towers',
    title: 'Multi-Storey Residential Towers',
    client: 'Commercial High-Rise Package',
    scope: 'Substructure & Roof Systems',
    detail: 'Multi-layer below-ground tanking, podium insulation, and wet area sealing across twin high-rise residential towers.',
    location: 'Dubai, UAE',
    image: MEDIA_ASSETS.projectTowers,
    imageAlt: '3D architectural render of twin modern residential towers with glass facades',
  },
  {
    id: 'podium-apartments',
    title: 'Twin-Block Podium Residences',
    client: 'Residential Development',
    scope: 'Podium, Pool & GRS Roofing',
    detail: 'Integrated landscaped podium waterproofing, swimming pool tanking, and flat roof thermal insulation.',
    location: 'Dubai, UAE',
    image: MEDIA_ASSETS.projectPodium,
    imageAlt: '3D render of twin contemporary residential blocks sharing a landscaped podium pool deck',
  },
  {
    id: 'luxury-villa-pool',
    title: 'Private Villa & Swimming Pool',
    client: 'Private Residential Client',
    scope: 'SPRS, Wet Area & Pool Sealing',
    detail: 'Turnkey residence roof insulation, bathroom moisture protection, and positive-pressure pool tanking.',
    location: 'Emirates Hills, Dubai',
    image: MEDIA_ASSETS.projectLuxuryVilla,
    imageAlt: '3D render of contemporary luxury villa with private swimming pool and landscaped terrace',
  },
  {
    id: 'townhouse-cluster',
    title: 'Master-Planned Townhouse Community',
    client: 'Residential Housing Program',
    scope: 'SPRS & Wet Area Packages',
    detail: 'Standardized, DCL-certified roof thermal insulation and wet area waterproofing across multi-unit townhouse clusters.',
    location: 'UAE',
    image: MEDIA_ASSETS.projectTownhouses,
    imageAlt: '3D architectural render of desert-toned townhouse residential street lined with palms',
  },
  {
    id: 'radial-campus',
    title: 'Institutional Domed Campus',
    client: 'Civic & Institutional Sector',
    scope: 'Full Roof Envelope & Sealants',
    detail: 'Complex curved-roof and radial slab waterproofing engineered for long-span civic and institutional buildings.',
    location: 'UAE',
    image: MEDIA_ASSETS.projectCampus,
    imageAlt: 'Aerial 3D architectural model of radial domed institutional campus surrounded by parking and greenery',
  },
] as const;

export const SECTORS = [
  'Commercial',
  'Government & Civic',
  'Residential Villas',
  'Industrial & Logistics',
  'Hospitality & Retail',
  'Education & Healthcare',
] as const;

export const PROJECT_SCOPES: Array<'All' | ProjectScopeGroup> = [
  'All',
  'SPRS',
  'GRS',
  'Substructure',
  'Wet Area',
  'GRP Lining',
  'Metal Roof',
  'Crack Injection',
  'Coatings & Flooring',
  'Sealant',
];
