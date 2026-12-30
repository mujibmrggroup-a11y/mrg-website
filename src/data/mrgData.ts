export {
  COMPLETED_PROJECTS,
  ONGOING_PROJECTS,
  PROJECT_REGISTER,
  type ProjectRecord,
  type ProjectScopeGroup,
  type ProjectStatus,
} from './projectsRegister';

import { PROJECT_REGISTER, type ProjectScopeGroup } from './projectsRegister';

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
  suppliers: string[];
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
  logo: '/mrg/logo_mrg.png',
  logoTransparent: '/mrg/logo_mrg_transparent.png',
  hero: '/mrg/b10.jpg',
  heroVilla: '/mrg/b16.jpg',
  substructure: '/mrg/srv_stw.jpg',
  substructureSite: '/mrg/services/ssw3.jpg',
  roofGrs3d: '/mrg/srv_grs.jpg',
  roofDeck: '/mrg/grs6.jpg',
  roofDeckAlt: '/mrg/grs7.jpg',
  flooring: '/mrg/srv_fwp.jpg',
  flooringEpoxy1: '/mrg/services/epoxy.jpg',
  flooringEpoxy2: '/mrg/services/epoxy8.jpg',
  wetArea3d: '/mrg/srv_wetarea.jpg',
  wetAreaSite: '/mrg/services/waw1.jpg',
  wetAreaAlt: '/mrg/waw3.jpg',
  grpLining: '/mrg/grp1.jpg',
  grpLiningAlt: '/mrg/grp3.jpg',
  swimmingPool: '/mrg/srv_wtsp.jpg',
  swimmingPool1: '/mrg/services/spw7.jpg',
  swimmingPool2: '/mrg/services/spw8.jpg',
  polyurea: '/mrg/puc1.jpg',
  polyureaAlt: '/mrg/puc4.jpg',
  eifs: '/mrg/eifs4.jpg',
  eifsAlt: '/mrg/services/eifs1.jpg',
  crackInjection3d: '/mrg/srv_icr.jpg',
  foamConcrete1: '/mrg/services/fc.jpg',
  foamConcrete2: '/mrg/services/fc1.jpg',
  metalRoof1: '/mrg/services/mrw10.jpg',
  metalRoof2: '/mrg/services/mrw8z.jpg',
  sectorCommercial: '/mrg/sectors/commercial1.jpg',
  sectorGovernment: '/mrg/sectors/government1.jpg',
  sectorTownhouses: '/mrg/sectors/townhouses.jpg',
  projectMajaz: '/mrg/proj_ak3.jpg',
  projectDewa: '/mrg/proj_p7.jpg',
  projectHotel: '/mrg/proj_p12.jpg',
  projectAmity: '/mrg/proj_p11.jpg',
  projectPodium: '/mrg/proj_ak2.jpg',
  projectWaterfrontGolf: '/mrg/projects/ak4.jpg',
  projectTowers: '/mrg/projects/p5.jpg',
  projectLuxuryVilla: '/mrg/projects/p9.jpg',
  projectTownhouses: '/mrg/projects/p17.jpg',
  projectCampus: '/mrg/projects/p18.jpg',
  videoPoster: '/mrg/video_pic1.jpg',
} as const;

export const COMPANY_INFO = {
  brandName: 'MRG Waterproofing & Flooring',
  legalName: 'M R G Insulation Works L.L.C',
  foundedYear: 2008,
  certificationCode: 'BS EN 14315-1:2013',
  dclLicense: 'CL16020394',
  certificationAuthority: 'Dubai Central Laboratory & Dubai Municipality Green Building Regulations',
  addressCompound: 'Al Hadi Compound',
  addressLine1: 'Warehouse 10',
  addressLine2: 'Al Quoz Industrial Area 3',
  poBox: 'Dubai, P.O. Box 234675',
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
  { value: '2008', label: 'Established in Dubai, UAE', accent: 'blue' as const },
  { value: '10', label: 'Specialized building envelope divisions', accent: 'green' as const },
  { value: `${PROJECT_REGISTER.length}+`, label: 'Documented project records across UAE', accent: 'amber' as const },
  { value: '7', label: 'Emirates served nationwide', accent: 'green' as const },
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
    imageAlt: 'Amity School Dubai commercial and educational facility completed by MRG Waterproofing & Flooring',
    accent: 'blue' as const,
  },
  {
    id: 'government',
    title: 'Government & Civic',
    subtitle: 'Utilities, ministries, mosques, healthcare & housing',
    description:
      'Municipality- and DCL-certified waterproofing and insulation packages delivered for DEWA, DPW Sharjah, Ministry of Public Works, and Sheikh Zayed Housing Program.',
    image: MEDIA_ASSETS.sectorGovernment,
    imageAlt: 'Government of Dubai and DEWA utility headquarters facility from MRG Waterproofing & Flooring portfolio',
    accent: 'green' as const,
  },
  {
    id: 'townhouses',
    title: 'Villas & Townhouses',
    subtitle: 'Private residences, compounds & master communities',
    description:
      'Complete villa envelope protection covering combo GRS roofs, wet area membranes, swimming pool tanking, and potable water tank GRP lining.',
    image: MEDIA_ASSETS.sectorTownhouses,
    imageAlt: 'Residential townhouse community featuring roof waterproofing and thermal insulation by MRG Waterproofing & Flooring',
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
    suppliers: [
      'Awazel',
      'Bitumat',
      'Sheridan',
      'Sodamco Weber',
      'Synuthane',
      'JK Cement',
      'Duproof',
      'Petrozo',
      'Asian Paints Berger',
    ],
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
        alt: '3D cutaway diagram of MRG Waterproofing & Flooring Green Roofing System showing structural slab, polyurethane foam, rubberized coating, geotextile, and protective screed',
        caption: '3D Green Roofing System multi-layer assembly',
        fit: 'contain',
      },
      {
        src: MEDIA_ASSETS.roofDeck,
        alt: '3D Green Roofing System technical layer diagram from MRG Waterproofing & Flooring',
        caption: '3D GRS cross-section & slope detailing',
        fit: 'contain',
      },
      {
        src: MEDIA_ASSETS.roofDeckAlt,
        alt: '3D roof waterproofing & insulation assembly diagram from MRG Waterproofing & Flooring',
        caption: '3D multi-layer thermal roof assembly',
        fit: 'contain',
      },
    ],
    image: MEDIA_ASSETS.roofGrs3d,
    imageAlt: '3D cutaway diagram of MRG Waterproofing & Flooring Green Roofing System showing structural slab, polyurethane foam, rubberized coating, geotextile, and protective screed',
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
    suppliers: ['Awazel', 'Bitumat', 'Soprema', 'Duproof', 'Petrozo', 'Sika'],
    advantages: [
      'Resists high hydrostatic groundwater pressure beneath deep basements',
      'Shields concrete against aggressive saline soil contaminants and gases',
      'Accommodates unequal static settlement and uplift forces',
      'Prevents rebar corrosion, mold growth, and structural dampness',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.substructure,
        alt: 'Torch-applied bituminous waterproofing membrane installation from MRG Waterproofing & Flooring',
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
    imageAlt: 'Torch-applied bituminous waterproofing membrane installation from MRG Waterproofing & Flooring',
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
    suppliers: ['Sika', 'Asian Paints Berger', 'Sheridan'],
    advantages: [
      'High durability and wide temperature tolerance for Gulf warehouses',
      'Resistant to oils, fuels, chemicals, cleansers, and abrasion',
      'Fast curing schedules with seamless, easy-to-clean finishes',
      'Available in anti-slip multi-storey car park and decorative color systems',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.flooring,
        alt: 'Multi-storey car park protective epoxy flooring coating in blue and green from MRG Waterproofing & Flooring',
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
    imageAlt: 'Multi-storey car park protective epoxy flooring coating in blue and green from MRG Waterproofing & Flooring',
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
    suppliers: ['Sika', 'Sodamco Weber', 'Sheridan', 'Asian Paints Berger'],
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
    suppliers: ['Awazel', 'Sika', 'Sodamco Weber', 'Sheridan', 'JK Cement', 'Synuthane'],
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
    suppliers: ['Sika', 'Sheridan', 'Asian Paints Berger'],
    advantages: [
      'Prevents water leakage, concrete corrosion, and stored-water contamination',
      'Dedicated primer coat ensures lasting adhesion across cleaned substrates',
      'Multi-layer resin and fiberglass lamination tailored to tank capacity',
      'Smooth, hygienic finish resisting algae growth and hydrostatic pressure',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.grpLining,
        alt: 'Completed potable water tank interior finished with white GRP fiberglass lining by MRG Waterproofing & Flooring',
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
    imageAlt: 'Completed potable water tank interior finished with white GRP fiberglass lining by MRG Waterproofing & Flooring',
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
    suppliers: ['Sika', 'Sodamco Weber', 'Sheridan', 'Al Gurg Fosroc LLC'],
    advantages: [
      'Maintains pool water hygiene, clarity, and cleanliness',
      'Preserves structural concrete integrity against constant hydrostatic load',
      'Prevents continuous water loss, leakage, and adjacent soil damage',
      'Enhances long-term asset longevity and lowers maintenance cost',
    ],
    gallery: [
      {
        src: MEDIA_ASSETS.swimmingPool,
        alt: 'MRG Waterproofing & Flooring applicators spraying blue waterproof membrane coating inside a concrete swimming pool',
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
    imageAlt: 'MRG Waterproofing & Flooring applicators spraying blue waterproof membrane coating inside a concrete swimming pool',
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
    suppliers: ['Sika', 'Soprema', 'Awazel'],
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
    suppliers: ['Emirates Extruded Polystyrene (EEP)', 'Sodamco Weber'],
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
    suppliers: ['Awazel', 'Sheridan', 'Asian Paints Berger', 'Petrozo'],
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
      'Transparent BOQ pricing, realistic schedules, and direct engineering accountability serving the Emirates since 2008.',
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

export type SupplierGroup =
  | 'Membranes & bitumen'
  | 'PU foam & insulation'
  | 'Coatings & polyurea'
  | 'Grouts & sealants';

export const SUPPLIER_GROUPS: readonly SupplierGroup[] = [
  'Membranes & bitumen',
  'PU foam & insulation',
  'Coatings & polyurea',
  'Grouts & sealants',
] as const;

export interface SupplierItem {
  id: string;
  legalName: string;
  displayName: string;
  materials: string;
  groups: SupplierGroup[];
  website?: string;
  logo?: string;
  darkLogoBg?: boolean;
  alt: string;
  permissionStatus: 'owned by MRG' | 'permission received' | 'published terms allow' | 'owner requested display' | 'unknown';
  approvedToPublish: boolean;
}

/**
 * Main material manufacturers and UAE suppliers recorded in MRG procurement.
 * Downloaded logos display directly from public/mrg/suppliers/.
 */
export const MAIN_SUPPLIERS: SupplierItem[] = [
  {
    id: 'awazel',
    legalName: 'Awazel International Co LLC',
    displayName: 'Awazel',
    materials: 'Membranes, insulation boards, foam concrete, PU coating',
    groups: ['Membranes & bitumen', 'PU foam & insulation', 'Coatings & polyurea'],
    website: 'https://www.awazel.com',
    logo: '/mrg/suppliers/awazel-logo.jpg',
    alt: 'Awazel logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'bitumat',
    legalName: 'Bitumat Company Limited Dubai Branch',
    displayName: 'Bitumat',
    materials: 'Membranes, bitumen, insulation boards',
    groups: ['Membranes & bitumen', 'PU foam & insulation'],
    website: 'https://www.bitumat.com',
    logo: '/mrg/suppliers/bitumat-logo.png',
    darkLogoBg: true,
    alt: 'Bitumat logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'sheridan',
    legalName: 'Sheridan Specialized Building Products L.L.C',
    displayName: 'Sheridan',
    materials: 'PU foam, cementitious and acrylic coatings, membranes',
    groups: ['PU foam & insulation', 'Coatings & polyurea', 'Membranes & bitumen'],
    website: 'https://sheridanuae.com',
    alt: 'Sheridan logo',
    permissionStatus: 'unknown',
    approvedToPublish: false,
  },
  {
    id: 'sika',
    legalName: 'Sika UAE LLC',
    displayName: 'Sika',
    materials: 'Cementitious coatings, membranes, polyurea, grouts',
    groups: ['Coatings & polyurea', 'Membranes & bitumen', 'Grouts & sealants'],
    website: 'https://gcc.sika.com',
    logo: '/mrg/suppliers/sika-logo.jpg',
    alt: 'Sika logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'soprema',
    legalName: 'Soprema for Manufacturing Materials',
    displayName: 'Soprema',
    materials: 'Membranes, bitumen, protection board',
    groups: ['Membranes & bitumen'],
    website: 'https://soprema.com',
    logo: '/mrg/suppliers/soprema-logo.png',
    alt: 'Soprema logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'sodamco-weber',
    legalName: 'Sodamco S.A.L Abu Dhabi',
    displayName: 'Sodamco Weber',
    materials: 'Grouts, PU foam, cementitious coatings, sealants',
    groups: ['Grouts & sealants', 'PU foam & insulation', 'Coatings & polyurea'],
    website: 'https://www.middleeast.weber',
    logo: '/mrg/suppliers/sodamco-weber-logo.png',
    alt: 'Sodamco Weber (Saint-Gobain) logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'petrozo',
    legalName: 'Petrozo Energy L.L.C',
    displayName: 'Petrozo',
    materials: 'Membranes, bitumen, protection board',
    groups: ['Membranes & bitumen'],
    website: 'https://www.petrozoenergy.com',
    logo: '/mrg/suppliers/petrozo-logo.png',
    alt: 'Petrozo logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'al-gurg-fosroc',
    legalName: 'Al Gurg Fosroc LLC',
    displayName: 'Al Gurg Fosroc',
    materials: 'Cementitious coating & structural waterproofing systems',
    groups: ['Coatings & polyurea', 'Grouts & sealants'],
    website: 'https://algurgfosroc.com',
    logo: '/mrg/suppliers/al-gurg-fosroc-logo.jpg',
    alt: 'Al Gurg Fosroc logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'asian-paints-berger',
    legalName: 'Berger Paints Emirates Ltd Co (L.L.C)',
    displayName: 'Asian Paints Berger',
    materials: 'Membranes, bitumen, cementitious and PU coatings',
    groups: ['Membranes & bitumen', 'Coatings & polyurea'],
    website: 'https://www.asianpaints.com/content/uae/en/home/about-us.html',
    logo: '/mrg/suppliers/asian-paints-berger-logo.svg',
    alt: 'Asian Paints Berger logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'duproof',
    legalName: 'Duproof L.L.C',
    displayName: 'Duproof',
    materials: 'Membranes, sealants, protection board',
    groups: ['Membranes & bitumen', 'Grouts & sealants'],
    website: 'https://www.duproof.ae',
    logo: '/mrg/suppliers/duproof-logo.jpg',
    alt: 'Duproof logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'eep',
    legalName: 'Emirates Extruded Polystyrene L.L.C',
    displayName: 'Emirates Extruded Polystyrene (EEP)',
    materials: 'Insulation boards',
    groups: ['PU foam & insulation'],
    website: 'https://www.eepdubai.com/',
    logo: '/mrg/suppliers/eep-logo.jpg',
    alt: 'Emirates Extruded Polystyrene logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'jk-cement',
    legalName: 'JK Cement Work (Fujairah) FZC',
    displayName: 'JK Cement',
    materials: 'PU foam',
    groups: ['PU foam & insulation'],
    website: 'https://www.jkcementuae.com',
    logo: '/mrg/suppliers/jk-cement-logo.png',
    alt: 'JK Cement logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'huntsman',
    legalName: 'Huntsman Corporation',
    displayName: 'Huntsman',
    materials: 'PU foam',
    groups: ['PU foam & insulation'],
    website: 'https://www.huntsman.com',
    logo: '/mrg/suppliers/huntsman-logo.svg',
    alt: 'Huntsman logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'corrotech',
    legalName: 'Corrotech Construction Chemicals (MCT Group)',
    displayName: 'Corrotech',
    materials: 'SBS membranes, protection board',
    groups: ['Membranes & bitumen'],
    website: 'https://www.mctuae.com',
    logo: '/mrg/suppliers/corrotech-logo.webp',
    alt: 'Corrotech logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'geobit',
    legalName: 'Geobit Industries',
    displayName: 'Geobit Industries',
    materials: 'Membranes',
    groups: ['Membranes & bitumen'],
    website: 'https://geobitgroup.com',
    logo: '/mrg/suppliers/geobit-logo.svg',
    alt: 'Geobit Industries logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'synuthane',
    legalName: 'Synuthane Building Materials L.L.C',
    displayName: 'Synuthane',
    materials: 'PU foam',
    groups: ['PU foam & insulation'],
    website: 'https://synuthanebuildingmaterials.com/',
    logo: '/mrg/suppliers/synuthane-logo.png',
    darkLogoBg: true,
    alt: 'Synuthane logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
];

export const OTHER_SUPPLIERS: SupplierItem[] = [
  {
    id: 'grand-seal',
    legalName: 'Grand Seal Building & Construction Materials L.L.C',
    displayName: 'Grand Seal',
    materials: 'PU foam',
    groups: ['PU foam & insulation'],
    website: 'https://grandseal.ae/',
    logo: '/mrg/suppliers/grand-seal-logo.png',
    alt: 'Grand Seal logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'kanz-chemical',
    legalName: 'Kanz Chemical Ind LLC',
    displayName: 'Kanz Chemical',
    materials: 'PU foam, geotextile',
    groups: ['PU foam & insulation', 'Membranes & bitumen'],
    website: 'https://kanzme.com/',
    logo: '/mrg/suppliers/kanz-chemical-logo.png',
    alt: 'Kanz Chemical logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'gs-enterprises',
    legalName: 'GS Enterprises FZ LLC',
    displayName: 'GS Enterprises',
    materials: 'Geotextile',
    groups: ['Membranes & bitumen'],
    alt: 'GS Enterprises logo',
    permissionStatus: 'unknown',
    approvedToPublish: false,
  },
  {
    id: 'srr-building-material',
    legalName: 'S.R.R. Building Material Trading LLC',
    displayName: 'S.R.R. Building Material Trading',
    materials: 'PU foam, coatings, protection board',
    groups: ['PU foam & insulation', 'Coatings & polyurea'],
    website: 'https://srr-bmt.com/',
    logo: '/mrg/suppliers/srr-logo.jpg',
    alt: 'S.R.R. Building Material Trading logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
  {
    id: 'pychem',
    legalName: 'Pychem Co. LLC',
    displayName: 'Pychem',
    materials: 'Grouts',
    groups: ['Grouts & sealants'],
    website: 'https://www.pychem-cc.com',
    alt: 'Pychem logo',
    permissionStatus: 'unknown',
    approvedToPublish: false,
  },
  {
    id: 'matex',
    legalName: 'Matex Construction Chemicals Manufacturing L.L.C',
    displayName: 'Matex',
    materials: 'Screed',
    groups: ['Grouts & sealants'],
    website: 'https://matex-global.com/',
    logo: '/mrg/suppliers/matex-logo.png',
    alt: 'Matex logo',
    permissionStatus: 'owner requested display',
    approvedToPublish: true,
  },
];

export const ALL_SUPPLIERS: SupplierItem[] = [...MAIN_SUPPLIERS, ...OTHER_SUPPLIERS];

export type OrganizationCategory =
  | 'developers'
  | 'contractors'
  | 'consultants'
  | 'government'
  | 'commercial';

export interface ProjectOrganization {
  id: string;
  name: string;
  category: OrganizationCategory;
  projectSearchQuery: string;
  website?: string;
  logo?: string;
  darkLogoBg?: boolean;
  alt: string;
  needsLegalConfirmation?: boolean;
  permissionStatus: 'owned by MRG' | 'permission received' | 'published terms allow' | 'owner requested display' | 'unknown';
  approvedToPublish: boolean;
}

export interface OrganizationGroupDef {
  id: OrganizationCategory;
  title: string;
  shortLabel: string;
  description: string;
  accent: 'green' | 'blue' | 'amber';
  items: ProjectOrganization[];
}

/**
 * Organizations appearing on projects MRG has worked on.
 * Downloaded logos display directly from public/mrg/clients/.
 */
export const ORGANIZATION_GROUPS: OrganizationGroupDef[] = [
  {
    id: 'developers',
    title: 'Developers',
    shortLabel: 'Developers',
    description: 'Master developers and real estate owners across UAE communities.',
    accent: 'green',
    items: [
      { id: 'emaar', name: 'Emaar Properties', category: 'developers', projectSearchQuery: 'emaar', website: 'https://www.emaar.com', logo: '/mrg/clients/emaar-logo.jpg', alt: 'Emaar Properties logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'damac', name: 'DAMAC Properties', category: 'developers', projectSearchQuery: 'damac', website: 'https://www.damacproperties.com', logo: '/mrg/clients/damac-logo.jpg', alt: 'DAMAC Properties logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'dubai-holding', name: 'Dubai Holding', category: 'developers', projectSearchQuery: 'dubai holding', website: 'https://www.dubaiholding.com', logo: '/mrg/clients/dubai-holding-logo.svg', darkLogoBg: true, alt: 'Dubai Holding logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'sobha', name: 'Sobha Realty', category: 'developers', projectSearchQuery: 'sobha', website: 'https://sobharealty.com', logo: '/mrg/clients/sobha-logo.svg', alt: 'Sobha Realty logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'modon', name: 'Modon Holding', category: 'developers', projectSearchQuery: 'modon', website: 'https://www.modon.com', logo: '/mrg/clients/modon-logo.svg', darkLogoBg: true, alt: 'Modon Holding logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'nakheel', name: 'Nakheel', category: 'developers', projectSearchQuery: 'nakheel', website: 'https://www.nakheel.com', logo: '/mrg/clients/nakheel-logo.jpg', alt: 'Nakheel logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'meraas', name: 'Meraas', category: 'developers', projectSearchQuery: 'meraas', website: 'https://www.dubaiholding.com', logo: '/mrg/clients/meraas-logo.jpg', alt: 'Meraas logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'dubai-properties', name: 'Dubai Properties', category: 'developers', projectSearchQuery: 'dubai properties', website: 'https://www.dubaiholding.com', logo: '/mrg/clients/dubai-properties-logo.jpg', alt: 'Dubai Properties logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'aldar', name: 'Aldar', category: 'developers', projectSearchQuery: 'aldar', logo: '/mrg/clients/aldar-logo.jpg', alt: 'Aldar logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'wasl', name: 'wasl', category: 'developers', projectSearchQuery: 'wasl', logo: '/mrg/clients/wasl-logo.jpg', alt: 'wasl logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'meydan', name: 'Meydan', category: 'developers', projectSearchQuery: 'meydan', logo: '/mrg/clients/meydan-logo.jpg', alt: 'Meydan logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'majid-al-futtaim', name: 'Majid Al Futtaim', category: 'developers', projectSearchQuery: 'majid', logo: '/mrg/clients/majid-al-futtaim-logo.jpg', alt: 'Majid Al Futtaim logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'al-zahia', name: 'Al Zahia Sharjah', category: 'developers', projectSearchQuery: 'zahia', logo: '/mrg/clients/al-zahia-sharjah-logo.jpg', alt: 'Al Zahia Sharjah logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'al-ghurair', name: 'Al Ghurair', category: 'developers', projectSearchQuery: 'ghurair', logo: '/mrg/clients/al-ghurair-logo.jpg', alt: 'Al Ghurair logo', permissionStatus: 'owner requested display', approvedToPublish: true },
    ],
  },
  {
    id: 'contractors',
    title: 'Main Contractors',
    shortLabel: 'Contractors',
    description: 'General and civil contractors with whom MRG has delivered specialist packages.',
    accent: 'blue',
    items: [
      { id: 'ginco', name: 'Ginco General Contracting', category: 'contractors', projectSearchQuery: 'ginco', website: 'https://gccginco.ae/', logo: '/mrg/clients/ginco-logo.png', alt: 'Ginco General Contracting logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'fibrex', name: 'Fibrex', category: 'contractors', projectSearchQuery: 'fibrex', website: 'https://fibrex.ae/', logo: '/mrg/clients/fibrex-logo.png', alt: 'Fibrex logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'dutco', name: 'Dutco Construction', category: 'contractors', projectSearchQuery: 'dutco', website: 'https://www.dutcoconstruction.com/', logo: '/mrg/clients/dutco-logo.jpg', alt: 'Dutco Construction logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'al-shafar-gc', name: 'Al Shafar General Contracting', category: 'contractors', projectSearchQuery: 'shafar', alt: 'Al Shafar General Contracting', needsLegalConfirmation: true, permissionStatus: 'unknown', approvedToPublish: false },
      { id: 'al-shafar-nc', name: 'Al Shafar National Contracting', category: 'contractors', projectSearchQuery: 'shafar', alt: 'Al Shafar National Contracting', needsLegalConfirmation: true, permissionStatus: 'unknown', approvedToPublish: false },
      { id: 'china-nuclear', name: 'China Nuclear', category: 'contractors', projectSearchQuery: 'china nuclear', alt: 'China Nuclear', needsLegalConfirmation: true, permissionStatus: 'unknown', approvedToPublish: false },
      { id: 'shaanxi', name: 'Shaanxi', category: 'contractors', projectSearchQuery: 'shaanxi', alt: 'Shaanxi', needsLegalConfirmation: true, permissionStatus: 'unknown', approvedToPublish: false },
      { id: 'kmh', name: 'KMH', category: 'contractors', projectSearchQuery: 'kmh', alt: 'KMH', needsLegalConfirmation: true, permissionStatus: 'unknown', approvedToPublish: false },
      { id: 'unec', name: 'UNEC', category: 'contractors', projectSearchQuery: 'unec', website: 'https://unec.co/', logo: '/mrg/clients/unec-logo.svg', darkLogoBg: true, alt: 'UNEC logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'laing-orourke', name: "Laing O'Rourke", category: 'contractors', projectSearchQuery: 'laing', website: 'https://www.laingorourke.com', logo: '/mrg/clients/laing-orourke-logo.svg', darkLogoBg: true, alt: "Laing O'Rourke logo", permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'al-basti-muktha', name: 'Al Basti & Muktha (ABM)', category: 'contractors', projectSearchQuery: 'basti', website: 'https://www.abmgroup.ae', logo: '/mrg/clients/al-basti-muktha-logo.png', alt: 'Al Basti & Muktha logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'al-futtaim', name: 'Al-Futtaim', category: 'contractors', projectSearchQuery: 'futtaim', logo: '/mrg/clients/al-futtaim-logo.jpg', alt: 'Al-Futtaim logo', permissionStatus: 'owner requested display', approvedToPublish: true },
    ],
  },
  {
    id: 'consultants',
    title: 'Engineers & Consultants',
    shortLabel: 'Consultants',
    description: 'Architectural, structural, and project management consultancies.',
    accent: 'amber',
    items: [
      { id: 'mirage', name: 'Mirage Leisure & Development', category: 'consultants', projectSearchQuery: 'mirage', website: 'https://www.mirageglobal.com', alt: 'Mirage Leisure & Development logo', permissionStatus: 'unknown', approvedToPublish: false },
      { id: 'bhns', name: 'BHNS', category: 'consultants', projectSearchQuery: 'bhns', alt: 'BHNS logo', permissionStatus: 'unknown', approvedToPublish: false },
      { id: 'dar-consult', name: 'DAR Consult', category: 'consultants', projectSearchQuery: 'dar', alt: 'DAR Consult', needsLegalConfirmation: true, permissionStatus: 'unknown', approvedToPublish: false },
      { id: 'x-architects', name: 'X Architects', category: 'consultants', projectSearchQuery: 'x architects', website: 'https://x-architects.com/', logo: '/mrg/clients/x-architects-logo.png', alt: 'X Architects logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'atkinsrealis', name: 'AtkinsRéalis', category: 'consultants', projectSearchQuery: 'atkins', website: 'https://www.atkinsrealis.com', logo: '/mrg/clients/atkinsrealis-logo.svg', alt: 'AtkinsRéalis logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'aecom', name: 'AECOM', category: 'consultants', projectSearchQuery: 'aecom', website: 'https://aecom.com', logo: '/mrg/clients/aecom-logo.svg', alt: 'AECOM logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'kling-consult', name: 'Kling Consult', category: 'consultants', projectSearchQuery: 'kling', website: 'https://www.klingconsult.com/', logo: '/mrg/clients/kling-consult-logo.svg', darkLogoBg: true, alt: 'Kling Consult logo', permissionStatus: 'owner requested display', approvedToPublish: true },
    ],
  },
  {
    id: 'government',
    title: 'Government & Public Authorities',
    shortLabel: 'Government',
    description: 'Public authorities, utilities, and federal entities across MRG project records.',
    accent: 'green',
    items: [
      { id: 'dewa', name: 'DEWA (Dubai Electricity & Water Authority)', category: 'government', projectSearchQuery: 'dewa', logo: '/mrg/clients/dewa-logo.jpg', alt: 'DEWA logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'sewa', name: 'SEWA (Sharjah Electricity & Water Authority)', category: 'government', projectSearchQuery: 'sewa', logo: '/mrg/clients/sewa-logo.jpg', alt: 'SEWA logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'dubai-municipality', name: 'Dubai Municipality', category: 'government', projectSearchQuery: 'municipality', logo: '/mrg/clients/dubai-municipality-logo.svg', alt: 'Dubai Municipality logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'sheikh-zayed-housing', name: 'Sheikh Zayed Housing Programme', category: 'government', projectSearchQuery: 'zayed', logo: '/mrg/clients/sheikh-zayed-housing-programme-logo.jpg', alt: 'Sheikh Zayed Housing Programme logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'ministry-public-works', name: 'Ministry of Public Works (UAE)', category: 'government', projectSearchQuery: 'public works', logo: '/mrg/clients/ministry-of-public-works-uae-logo.jpg', alt: 'Ministry of Public Works UAE logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'ministry-infrastructure', name: 'Ministry of Infrastructure Development (UAE)', category: 'government', projectSearchQuery: 'infrastructure', logo: '/mrg/clients/ministry-of-infrastructure-development-logo.jpg', alt: 'Ministry of Infrastructure Development UAE logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'ministry-interior', name: 'Ministry of Interior (UAE)', category: 'government', projectSearchQuery: 'interior', logo: '/mrg/clients/ministry-of-interior-uae-logo.jpg', alt: 'Ministry of Interior UAE logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'ministry-presidential-affairs', name: 'Ministry of Presidential Affairs (UAE)', category: 'government', projectSearchQuery: 'presidential', logo: '/mrg/clients/ministry-of-presidential-affairs-logo.jpg', alt: 'Ministry of Presidential Affairs UAE logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'dubai-courts', name: 'Dubai Courts', category: 'government', projectSearchQuery: 'courts', logo: '/mrg/clients/dubai-courts-logo.jpg', alt: 'Dubai Courts logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'awqaf', name: 'General Authority of Islamic Affairs & Endowments (Awqaf)', category: 'government', projectSearchQuery: 'awqaf', logo: '/mrg/clients/awqaf-uae-logo.jpg', alt: 'Awqaf UAE logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'mbr-charity', name: 'Mohammed Bin Rashid Al Maktoum Humanitarian & Charity Est.', category: 'government', projectSearchQuery: 'charity', logo: '/mrg/clients/mbr-humanitarian-charity-logo.jpg', alt: 'MBR Humanitarian & Charity Est. logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'hh-rulers-court', name: "H.H. The Ruler's Court (Dubai)", category: 'government', projectSearchQuery: 'ruler', logo: '/mrg/clients/hh-rulers-court-dubai-logo.jpg', alt: "H.H. The Ruler's Court Dubai logo", permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'crown-prince-office', name: 'The Office of H.H. The Crown Prince of Dubai', category: 'government', projectSearchQuery: 'crown prince', logo: '/mrg/clients/crown-prince-of-dubai-office-logo.jpg', alt: 'Office of H.H. The Crown Prince of Dubai logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'sharjah-holding', name: 'Sharjah Holding', category: 'government', projectSearchQuery: 'sharjah', logo: '/mrg/clients/sharjah-holding-logo.jpg', alt: 'Sharjah Holding logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'shurooq', name: 'SHUROOQ (Sharjah Investment & Development Authority)', category: 'government', projectSearchQuery: 'shurooq', logo: '/mrg/clients/shurooq-logo.jpg', alt: 'SHUROOQ logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'dso', name: 'Dubai Silicon Oasis Authority', category: 'government', projectSearchQuery: 'silicon oasis', logo: '/mrg/clients/dubai-silicon-oasis-logo.jpg', alt: 'Dubai Silicon Oasis Authority logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'trakhees', name: 'Trakhees', category: 'government', projectSearchQuery: 'trakhees', logo: '/mrg/clients/trakhees-logo.jpg', alt: 'Trakhees logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'jafza', name: 'Jafza (Jebel Ali Free Zone)', category: 'government', projectSearchQuery: 'jafza', logo: '/mrg/clients/jafza-logo.jpg', alt: 'Jafza logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'adnoc', name: 'ADNOC', category: 'government', projectSearchQuery: 'adnoc', logo: '/mrg/clients/adnoc-logo.jpg', alt: 'ADNOC logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'eo-office', name: 'EO (The Executive Office)', category: 'government', projectSearchQuery: 'executive', logo: '/mrg/clients/eo-executive-office-logo.jpg', alt: 'EO logo', needsLegalConfirmation: true, permissionStatus: 'owner requested display', approvedToPublish: true },
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial, Hospitality & Retail',
    shortLabel: 'Commercial & Retail',
    description: 'Brands and facilities listed from MRG project references.',
    accent: 'blue',
    items: [
      { id: 'amity-university', name: 'Amity University Dubai', category: 'commercial', projectSearchQuery: 'amity', logo: '/mrg/clients/amity-university-dubai-logo.jpg', alt: 'Amity University Dubai logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'palazzo-versace', name: 'Palazzo Versace Dubai', category: 'commercial', projectSearchQuery: 'versace', logo: '/mrg/clients/palazzo-versace-dubai-logo.jpg', alt: 'Palazzo Versace Dubai logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'grand-hyatt', name: 'Grand Hyatt Dubai', category: 'commercial', projectSearchQuery: 'hyatt', logo: '/mrg/clients/grand-hyatt-dubai-logo.jpg', alt: 'Grand Hyatt Dubai logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'fitness-first', name: 'Fitness First', category: 'commercial', projectSearchQuery: 'fitness first', logo: '/mrg/clients/fitness-first-logo.jpg', alt: 'Fitness First logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'al-wahda-mall', name: 'Al Wahda Mall', category: 'commercial', projectSearchQuery: 'wahda', logo: '/mrg/clients/al-wahda-mall-logo.jpg', alt: 'Al Wahda Mall logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'carrefour', name: 'Carrefour', category: 'commercial', projectSearchQuery: 'carrefour', logo: '/mrg/clients/carrefour-logo.jpg', alt: 'Carrefour logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'al-ain-farms', name: 'Al Ain Farms', category: 'commercial', projectSearchQuery: 'al ain', logo: '/mrg/clients/al-ain-farms-logo.jpg', alt: 'Al Ain Farms logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'mcdonalds', name: "McDonald's", category: 'commercial', projectSearchQuery: 'mcdonald', logo: '/mrg/clients/mcdonalds-logo.jpg', alt: "McDonald's logo", permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'al-madina', name: 'Al Madina Hypermarket', category: 'commercial', projectSearchQuery: 'madina', logo: '/mrg/clients/al-madina-hypermarket-logo.jpg', alt: 'Al Madina Hypermarket logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'gargash', name: 'Gargash Enterprises', category: 'commercial', projectSearchQuery: 'gargash', logo: '/mrg/clients/gargash-enterprises-logo.jpg', alt: 'Gargash Enterprises logo', permissionStatus: 'owner requested display', approvedToPublish: true },
      { id: 'gemini', name: 'Gemini (Building Trust)', category: 'commercial', projectSearchQuery: 'gemini', logo: '/mrg/clients/gemini-building-trust-logo.jpg', alt: 'Gemini Building Trust logo', needsLegalConfirmation: true, permissionStatus: 'owner requested display', approvedToPublish: true },
    ],
  },
];

export interface FeaturedProjectItem {
  id: string;
  title: string;
  organization: string;
  scope: string;
  detail: string;
  location: string;
  status: 'Completed' | 'Ongoing';
  image: string;
  imageAlt: string;
  approvedToPublish: boolean;
}

/**
 * Legacy featured portfolio entries from mrggroup.ae.
 * Only files recorded as "owned by MRG" / approved_to_publish = yes display images.
 * Remaining renders show clean text project cards until origin & permission are verified.
 */
export const FEATURED_PROJECTS: FeaturedProjectItem[] = [
  {
    id: 'dewa-szr',
    title: 'DEWA Building, Sheikh Zayed Road',
    organization: 'Dubai Electricity & Water Authority (DEWA)',
    scope: 'SPRS & Joint Sealant Systems',
    detail: 'Utility-grade G+3 facility thermal roofing and distribution campus sealant protection delivered with Arch Group Consultant.',
    location: 'Dubai, UAE',
    status: 'Completed',
    image: MEDIA_ASSETS.projectDewa,
    imageAlt: 'DEWA Building on Sheikh Zayed Road, Dubai',
    approvedToPublish: true,
  },
  {
    id: 'amity-school-dubai',
    title: 'Amity School Dubai',
    organization: 'Educational Facility Package',
    scope: 'Roof Waterproofing & Insulation',
    detail: 'Full institutional roof envelope and thermal protection system engineered for high-occupancy campus efficiency.',
    location: 'Dubai, UAE',
    status: 'Completed',
    image: MEDIA_ASSETS.projectAmity,
    imageAlt: 'Amity School Dubai exterior entrance facade',
    approvedToPublish: true,
  },
  {
    id: 'al-majaz-waterfront',
    title: 'Al Majaz Waterfront Complex',
    organization: 'Government of Sharjah · Directorate of Public Works',
    scope: 'SPRS Thermal Roofing',
    detail: 'Envelope waterproofing and thermal insulation across 9 buildings, 6 kiosks, 2 public facilities, and play areas.',
    location: 'Sharjah, UAE',
    status: 'Completed',
    image: MEDIA_ASSETS.projectMajaz,
    imageAlt: 'Al Majaz Waterfront Complex night architectural view',
    approvedToPublish: false,
  },
  {
    id: 'studio-city-hotel',
    title: 'Studio City Hotel (B+G+9)',
    organization: 'Vice Versa Facilities Management LLC',
    scope: 'GRS, Substructure & GRP Lining',
    detail: 'Three coordinated packages covering foundation tanking, green roofing thermal assembly, and potable water tank GRP lining.',
    location: 'Dubai Studio City',
    status: 'Completed',
    image: MEDIA_ASSETS.projectHotel,
    imageAlt: 'Studio City Hotel complex exterior architectural view',
    approvedToPublish: false,
  },
  {
    id: 'waterfront-golf-community',
    title: 'Waterfront & Golf Residences',
    organization: 'Master Community Development',
    scope: 'GRS, Podium & Fountain Tanking',
    detail: 'Coordinated podium deck waterproofing, rooftop thermal assemblies, and decorative water feature membranes.',
    location: 'Dubai, UAE',
    status: 'Completed',
    image: MEDIA_ASSETS.projectWaterfrontGolf,
    imageAlt: 'Waterfront and golf residential community development',
    approvedToPublish: false,
  },
  {
    id: 'multi-storey-towers',
    title: 'Multi-Storey Residential Towers',
    organization: 'Commercial High-Rise Package',
    scope: 'Substructure & Roof Systems',
    detail: 'Multi-layer below-ground tanking, podium insulation, and wet area sealing across twin high-rise residential towers.',
    location: 'Dubai, UAE',
    status: 'Completed',
    image: MEDIA_ASSETS.projectTowers,
    imageAlt: 'Twin modern multi-storey residential towers',
    approvedToPublish: false,
  },
  {
    id: 'podium-apartments',
    title: 'Twin-Block Podium Residences',
    organization: 'Residential Development',
    scope: 'Podium, Pool & GRS Roofing',
    detail: 'Integrated landscaped podium waterproofing, swimming pool tanking, and flat roof thermal insulation.',
    location: 'Dubai, UAE',
    status: 'Completed',
    image: MEDIA_ASSETS.projectPodium,
    imageAlt: 'Twin-block residential buildings with landscaped podium pool deck',
    approvedToPublish: false,
  },
  {
    id: 'luxury-villa-pool',
    title: 'Private Villa & Swimming Pool',
    organization: 'Private Residential Development',
    scope: 'SPRS, Wet Area & Pool Sealing',
    detail: 'Turnkey residence roof insulation, bathroom moisture protection, and positive-pressure pool tanking.',
    location: 'Emirates Hills, Dubai',
    status: 'Completed',
    image: MEDIA_ASSETS.projectLuxuryVilla,
    imageAlt: 'Contemporary luxury villa with private swimming pool',
    approvedToPublish: false,
  },
  {
    id: 'townhouse-cluster',
    title: 'Master-Planned Townhouse Community',
    organization: 'Residential Housing Program',
    scope: 'SPRS & Wet Area Packages',
    detail: 'Standardized, DCL-certified roof thermal insulation and wet area waterproofing across multi-unit townhouse clusters.',
    location: 'UAE',
    status: 'Completed',
    image: MEDIA_ASSETS.projectTownhouses,
    imageAlt: 'Master-planned residential townhouse community street',
    approvedToPublish: false,
  },
  {
    id: 'radial-campus',
    title: 'Institutional Domed Campus',
    organization: 'Civic & Institutional Sector',
    scope: 'Full Roof Envelope & Sealants',
    detail: 'Complex curved-roof and radial slab waterproofing engineered for long-span civic and institutional buildings.',
    location: 'UAE',
    status: 'Completed',
    image: MEDIA_ASSETS.projectCampus,
    imageAlt: 'Aerial view of radial domed institutional campus',
    approvedToPublish: false,
  },
];

export interface DeveloperProjectCard {
  id: string;
  name: string;
  developer: string;
  location: string;
  system: string;
  status: 'Ongoing / Recent' | 'Completed';
  officialSource?: string;
  approvedToPublish: false;
}

/**
 * Part 3 developer projects displayed as clean text cards until MRG site photos
 * or written developer image permissions are supplied.
 */
export const DEVELOPER_PROJECTS: DeveloperProjectCard[] = [
  { id: 'clearpoint', name: 'Clearpoint', developer: 'Emaar Properties', location: 'Rashid Yachts & Marina, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.emaar.com/en/properties/clearpoint', approvedToPublish: false },
  { id: 'ocean-point', name: 'Ocean Point', developer: 'Emaar Properties', location: 'Rashid Yachts & Marina, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.emaar.com/en/properties/ocean-point', approvedToPublish: false },
  { id: 'address-villas-tierra', name: 'Address Villas Tierra', developer: 'Emaar Properties', location: 'The Oasis, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.emaar.com', approvedToPublish: false },
  { id: 'palmiera-2', name: 'Palmiera 2', developer: 'Emaar Properties', location: 'The Oasis, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.emaar.com', approvedToPublish: false },
  { id: 'palmiera-community-centre', name: 'Palmiera Community Centre', developer: 'Emaar Properties', location: 'The Oasis, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.emaar.com', approvedToPublish: false },
  { id: 'golf-lane', name: 'Golf Lane', developer: 'Emaar Properties', location: 'Emaar South, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.emaar.com', approvedToPublish: false },
  { id: 'fairway-villas-3', name: 'Fairway Villas 3', developer: 'Emaar Properties', location: 'Emaar South, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.emaar.com', approvedToPublish: false },
  { id: 'golf-villas', name: 'Golf Villas', developer: 'Emaar Properties', location: 'Dubai Hills Estate, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.emaar.com', approvedToPublish: false },
  { id: 'sidra-1-2', name: 'Sidra 1 and 2', developer: 'Emaar Properties', location: 'Dubai Hills Estate, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Completed', officialSource: 'https://www.emaar.com', approvedToPublish: false },
  { id: 'palm-jebel-ali', name: 'Palm Jebel Ali', developer: 'Nakheel / Dubai Holding', location: 'Dubai, UAE', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.nakheel.com', approvedToPublish: false },
  { id: 'damac-islands-maldives', name: 'DAMAC Islands (Maldives)', developer: 'DAMAC Properties', location: 'Dubai, UAE', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.damacproperties.com', approvedToPublish: false },
  { id: 'damac-lagoons', name: 'DAMAC Lagoons (Monte Carlo, Ibiza)', developer: 'DAMAC Properties', location: 'Dubai, UAE', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.damacproperties.com', approvedToPublish: false },
  { id: 'damac-riverside', name: 'DAMAC Riverside', developer: 'DAMAC Properties', location: 'Dubai, UAE', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.damacproperties.com', approvedToPublish: false },
  { id: 'al-hudayriyat-island', name: 'Al Hudayriyat Island', developer: 'Modon Holding', location: 'Abu Dhabi, UAE', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://www.modon.com', approvedToPublish: false },
  { id: 'sobha-mall', name: 'Sobha Mall', developer: 'Sobha Realty', location: 'Dubai, UAE', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://sobharealty.com', approvedToPublish: false },
  { id: 'sobha-hartland', name: 'Sobha Hartland', developer: 'Sobha Realty', location: 'Mohammed Bin Rashid City, Dubai', system: 'Waterproofing & insulation package (confirm scope)', status: 'Completed', officialSource: 'https://sobharealty.com', approvedToPublish: false },
  { id: 'khazna-qaj01', name: 'Khazna Data Centre QAJ01', developer: 'Khazna Data Centers', location: 'UAE', system: 'Waterproofing & insulation package (confirm scope)', status: 'Ongoing / Recent', officialSource: 'https://khaznadatacenters.com', approvedToPublish: false },
  { id: 'expo-2020-pavilions', name: 'Expo 2020 Pavilions', developer: 'Expo City Dubai', location: 'Dubai South, UAE', system: 'Waterproofing & insulation package (confirm scope)', status: 'Completed', officialSource: 'https://www.expocitydubai.com', approvedToPublish: false },
];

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
