import pool from './db';
import {
  DEFAULT_ALAND_SETTINGS,
  type AlandCmsBundle,
  type AlandGalleryItem,
  type AlandHobli,
  type AlandMetric,
  type AlandPageSettings,
  type AlandRoadmapItem,
} from './aland-cms-defaults';

export {
  DEFAULT_ALAND_SETTINGS,
  type AlandCmsBundle,
  type AlandGalleryItem,
  type AlandHobli,
  type AlandMetric,
  type AlandPageSettings,
  type AlandRoadmapItem,
};

const SEED_HOBLIS: Omit<AlandHobli, 'id'>[] = [
  {
    name_kn: 'ಆಳಂದ ನಗರ & ಕೇಂದ್ರ',
    name_en: 'Aland Town & Center',
    tagline_kn: 'ಆಡಳಿತ ಮತ್ತು ಎಪಿಎಂಸಿ ವಾಣಿಜ್ಯ ಕೇಂದ್ರ',
    tagline_en: 'Administrative & APMC Trade Hub',
    description_kn:
      'ತಾಲೂಕು ಆಡಳಿತ ಕಚೇರಿಗಳು, ಮುಖ್ಯ ಎಪಿಎಂಸಿ ತೊಗರಿ ಮಾರುಕಟ್ಟೆ, ತಾಲೂಕು ಆಸ್ಪತ್ರೆ ಮತ್ತು ಪ್ರಮುಖ ಪದವಿ ಕಾಲೇಜುಗಳ ಹೃದಯ ಭಾಗ.',
    description_en:
      'Central seat of taluk administration, primary APMC pulse market yard, Aland Taluk Hospital, and higher education institutions.',
    villages_count: 28,
    key_highlights_kn: 'ಎಪಿಎಂಸಿ ವ್ಯಾಪಾರ ಕೇಂದ್ರ • ತಾಲೂಕು ಆಸ್ಪತ್ರೆ • ಗ್ರಂಥಾಲಯ ಜಾಲ',
    key_highlights_en: 'APMC Pulse Market • Taluk Hospital Upgrade • Digital Libraries',
    image_url: '/images/townhall-aland.jpg',
    sort_order: 1,
    is_active: 1,
  },
  {
    name_kn: 'ಖಜೂರಿ ಹೋಬಳಿ',
    name_en: 'Khajuri Hobli',
    tagline_kn: 'ತೊಗರಿ ಮತ್ತು ಜಲ ಸಂರಕ್ಷಣಾ ವಲಯ',
    tagline_en: 'Pulse Belt & Watershed Tanks',
    description_kn:
      'ಜಿಐ ಮಾನ್ಯತೆಯುಳ್ಳ ತೊಗರಿ ಮತ್ತು ದ್ವಿದಳ ಧಾನ್ಯಗಳ ಪ್ರಮುಖ ಕೃಷಿ ವಲಯ. ಕೆರೆಗಳ ಹೂಳೆತ್ತುವಿಕೆ ಮತ್ತು ರೈತ ಸಹಕಾರಿ ಸಂಘಗಳ ಬಲವರ್ಧನೆ.',
    description_en:
      'Key GI red gram and pulse production zone supported by tank rejuvenation projects and active farmer cooperative societies.',
    villages_count: 27,
    key_highlights_kn: 'ಜಿಐ ತೊಗರಿ ಉತ್ಪಾದನೆ • ಕೆರೆ ತುಂಬಿಸುವ ಯೋಜನೆ • ಎಫ್‌ಪಿಒ ಕೇಂದ್ರ',
    key_highlights_en: 'GI Tur Dal Zone • Irrigation Tanks • Farmer Producer Orgs',
    image_url: '/images/tur-dal-farms.jpg',
    sort_order: 2,
    is_active: 1,
  },
  {
    name_kn: 'ನಿಂಬರ್ಗಾ ಹೋಬಳಿ',
    name_en: 'Nimbaraga Hobli',
    tagline_kn: 'ಮಹಿಳಾ ಸ್ವಸಹಾಯ ಮತ್ತು ಏತ ನೀರಾವರಿ',
    tagline_en: 'Rural Enterprise & Lift Irrigation',
    description_kn:
      'ಗ್ರಾಮೀಣ ಕರಕುಶಲ ಕಲೆ, ಸ್ತ್ರೀಶಕ್ತಿ ಸಂಘಗಳಿಗೆ ಶೂನ್ಯ ಬಡ್ಡಿ ನೆರವು ಹಾಗೂ ಸಣ್ಣ ನೀರಾವರಿ ಕಾಲುವೆಗಳ ಆಧುನೀಕರಣ ವಲಯ.',
    description_en:
      'Home to vibrant rural craft, women self-help micro-credit federations, and agricultural lift irrigation development.',
    villages_count: 29,
    key_highlights_kn: 'ಸ್ತ್ರೀಶಕ್ತಿ ಸಂಘಗಳು • ಏತ ನೀರಾವರಿ • ಗ್ರಾಮೀಣ ರಸ್ತೆ ಸಂಪರ್ಕ',
    key_highlights_en: 'Women SHG Networks • Lift Irrigation • Rural Roads',
    image_url: '/images/ro-water-plant.jpg',
    sort_order: 3,
    is_active: 1,
  },
  {
    name_kn: 'ಮಾದನಹಿಪ್ಪರಗಾ ಹೋಬಳಿ',
    name_en: 'Madan Hipparga Hobli',
    tagline_kn: 'ಅಂತಾರಾಜ್ಯ ಗಡಿ ವಾಣಿಜ್ಯ ಸಂಪರ್ಕ',
    tagline_en: 'Border Corridor & Transit Commerce',
    description_kn:
      'ಮಹಾರಾಷ್ಟ್ರ ಗಡಿ ಸಂಪರ್ಕ ಹೆದ್ದಾರಿ, ಕೃಷಿ ಉತ್ಪನ್ನಗಳ ಅಂತಾರಾಜ್ಯ ಸಾಗಾಣಿಕೆ, ಶಾಲಾ ಕಾಲೇಜುಗಳು ಹಾಗೂ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು.',
    description_en:
      'Strategic Maharashtra border corridor driving interstate agro-trade, reliable highway connectivity, and rural clinics.',
    villages_count: 26,
    key_highlights_kn: 'ಗಡಿ ಹೆದ್ದಾರಿ ರಸ್ತೆ • ಅಂತಾರಾಜ್ಯ ವ್ಯಾಪಾರ • ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು',
    key_highlights_en: 'Interstate Corridor • Highway Transit • Primary Health Care',
    image_url: '/images/rural-roads.jpg',
    sort_order: 4,
    is_active: 1,
  },
  {
    name_kn: 'ನರೋಣಾ ಹೋಬಳಿ',
    name_en: 'Narona Hobli',
    tagline_kn: 'ಶುದ್ಧ ನೀರು ಮತ್ತು ಸಾವಯವ ಕೃಷಿ ವಲಯ',
    tagline_en: 'Heritage, RO Water & Pulse Clusters',
    description_kn:
      'ಐತಿಹಾಸಿಕ ಪರಂಪರೆ, ಗ್ರಾಮೀಣ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರಿನ ಘಟಕಗಳು ಮತ್ತು ಸಾವಯವ ತೊಗರಿ ಸಂಸ್ಕರಣಾ ಕೃಷಿ ಜಮೀನುಗಳು.',
    description_en:
      'Celebrated for cultural heritage sites, village-level RO drinking water plants, and clean sustainable farming initiatives.',
    villages_count: 28,
    key_highlights_kn: 'ಶುದ್ಧ ನೀರಿನ ಘಟಕಗಳು • ಸಾವಯವ ಕೃಷಿ • ಶಾಲಾ ಸೌಲಭ್ಯಗಳು',
    key_highlights_en: 'Community RO Plants • Sustainable Farming • School Hubs',
    image_url: '/images/health-camp.jpg',
    sort_order: 5,
    is_active: 1,
  },
];

const SEED_ROADMAP: Omit<AlandRoadmapItem, 'id'>[] = [
  {
    badge_kn: 'ಕೃಷಿ',
    badge_en: 'Agriculture',
    title_kn: 'ಕೃಷಿ ಮತ್ತು ನೀರಾವರಿ',
    title_en: 'Agriculture & Irrigation',
    description_kn:
      'ಅಮರಜಾ ಯೋಜನೆ ಮತ್ತು ಕೆರೆ ತುಂಬಿಸುವ ಯೋಜನೆಗಳನ್ನು ಸಮರ್ಪಕವಾಗಿ ಜಾರಿಗೊಳಿಸಿ ಕಟ್ಟಕಡೆಯ ಒಣಭೂಮಿಗೂ ನೀರಾವರಿ. ಅರ್ಹ ರೈತರ ಖಾತೆಗೆ ನೇರವಾಗಿ ಬೆಳೆ ಹಾನಿ ಪರಿಹಾರ ಜಮೆ.',
    description_en:
      "Implementing Amarja dam and lake-filling schemes to irrigate dry farmland, alongside direct DBT crop insurance relief to farmers' bank accounts.",
    icon_name: 'Sprout',
    accent_theme: 'emerald',
    image_url: '/images/tur-dal-farms.jpg',
    highlights_kn: ['ಅಮರಜಾ ಕಾಲುವೆ ಹೂಳೆತ್ತುವಿಕೆ', 'ನೇರ ಬೆಳೆ ವಿಮೆ ಜಮೆ'],
    highlights_en: ['Amarja canal revival', 'Direct crop relief DBT'],
    sort_order: 1,
    is_active: 1,
  },
  {
    badge_kn: 'ಶಿಕ್ಷಣ',
    badge_en: 'Education',
    title_kn: 'ಶಿಕ್ಷಣ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿ ಸೌಲಭ್ಯಗಳು',
    title_en: 'Education & Student Facilities',
    description_kn:
      'ಆಳಂದದ ಪ್ರತಿಯೊಂದು ಸರ್ಕಾರಿ ಶಾಲೆಯನ್ನು ಹೈಟೆಕ್ ಆಧುನೀಕರಣಗೊಳಿಸುವುದು. ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಗುಣಮಟ್ಟದ ಉಚಿತ ವಸತಿ ನಿಲಯ ಹಾಗೂ ಸಾರಿಗೆ ಸೌಲಭ್ಯ.',
    description_en:
      'Modernizing every government school with digital classrooms while expanding free residential hostels and rural bus passes for students.',
    icon_name: 'GraduationCap',
    accent_theme: 'saffron',
    image_url: '/images/taluk-library.jpg',
    highlights_kn: ['ಹೈಟೆಕ್ ಸರ್ಕಾರಿ ಶಾಲೆಗಳು', 'ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯಗಳು'],
    highlights_en: ['Smart school labs', 'Free student hostels'],
    sort_order: 2,
    is_active: 1,
  },
  {
    badge_kn: 'ಆರೋಗ್ಯ',
    badge_en: 'Healthcare',
    title_kn: 'ಆರೋಗ್ಯ ಮತ್ತು ಪೌಷ್ಟಿಕತೆ',
    title_en: 'Healthcare & Nutrition',
    description_kn:
      'ಆಳಂದ ತಾಲೂಕು ಆಸ್ಪತ್ರೆಯನ್ನು 24 ಗಂಟೆಯೂ ಕಾರ್ಯಾಚರಿಸುವ ತಜ್ಞ ವೈದ್ಯರು ಹಾಗೂ ಉಚಿತ ಔಷಧಿ ಕೇಂದ್ರಗಳೊಂದಿಗೆ ಮೇಲ್ದರ್ಜೆಗೆ ಏರಿಸುವುದು.',
    description_en:
      'Upgrading Aland Taluk Hospital with 24/7 specialist doctors, free medicine counters, and rapid rural ambulance networks.',
    icon_name: 'Hospital',
    accent_theme: 'crimson',
    image_url: '/images/health-camp.jpg',
    highlights_kn: ['24/7 ತಜ್ಞ ವೈದ್ಯರ ಸೇವೆ', 'ಗ್ರಾಮೀಣ ಆಂಬುಲೆನ್ಸ್'],
    highlights_en: ['24/7 specialist care', 'Mobile clinic vans'],
    sort_order: 3,
    is_active: 1,
  },
  {
    badge_kn: 'ಜಲ ಭದ್ರತೆ',
    badge_en: 'Clean Water',
    title_kn: 'ಕುಡಿಯುವ ನೀರು ಮತ್ತು ನೈರ್ಮಲ್ಯ',
    title_en: 'Drinking Water & Sanitation',
    description_kn:
      'ಪ್ರತಿಯೊಂದು ಹಳ್ಳಿಗೂ ಶುದ್ಧೀಕರಿಸಿದ ಫ್ಲೋರೈಡ್ ಮುಕ್ತ ನೀರನ್ನು ನಳದ ಮೂಲಕ ತಲುಪಿಸುವುದು ಹಾಗೂ ವೈಜ್ಞಾನಿಕ ಒಳಚರಂಡಿ ವ್ಯವಸ್ಥೆ.',
    description_en:
      'Delivering purified fluoride-free piped tap water to every household with scientific village drainage and sanitation systems.',
    icon_name: 'Droplets',
    accent_theme: 'blue',
    image_url: '/images/ro-water-plant.jpg',
    highlights_kn: ['ಫ್ಲೋರೈಡ್ ಮುಕ್ತ ನಳ ನೀರು', 'ಗ್ರಾಮ ಸ್ವಚ್ಛತೆ & ಒಳಚರಂಡಿ'],
    highlights_en: ['Fluoride-free RO water', 'Modern village drainage'],
    sort_order: 4,
    is_active: 1,
  },
  {
    badge_kn: 'ಮೂಲಸೌಕರ್ಯ',
    badge_en: 'Infrastructure',
    title_kn: 'ರಸ್ತೆ ಮತ್ತು ಸಾರಿಗೆ',
    title_en: 'Roads & Rural Transport',
    description_kn:
      'ಭ್ರಷ್ಟಾಚಾರ ಮುಕ್ತ ಆಡಳಿತದ ಮೂಲಕ ದೀರ್ಘಕಾಲ ಬಾಳಿಕೆ ಬರುವ ಗುಣಮಟ್ಟದ ಡಾಂಬರು ಮತ್ತು ಸಿಸಿ ರಸ್ತೆಗಳ ನಿರ್ಮಾಣ ಹಾಗೂ ನಿಯಮಿತ ಬಸ್ ಸೇವೆ.',
    description_en:
      'Constructing durable CC and asphalt roads free from percentage politics, paired with regular state bus connectivity to remote hamlets.',
    icon_name: 'Building2',
    accent_theme: 'terracotta',
    image_url: '/images/rural-roads.jpg',
    highlights_kn: ['ಗುಣಮಟ್ಟದ ಡಾಂಬರು-ಸಿಸಿ ರಸ್ತೆ', 'ಹಳ್ಳಿಗಳಿಗೆ ಬಸ್ ಸಂಪರ್ಕ'],
    highlights_en: ['Zero-corruption road audits', 'All-village bus routes'],
    sort_order: 5,
    is_active: 1,
  },
  {
    badge_kn: 'ಉದ್ಯೋಗ',
    badge_en: 'Youth & Jobs',
    title_kn: 'ಉದ್ಯೋಗ ಮತ್ತು ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ',
    title_en: 'Employment & Skill Development',
    description_kn:
      'ತಾಲೂಕಿನಲ್ಲಿ ಸಣ್ಣ ಕೈಗಾರಿಕಾ ವಲಯ ಸ್ಥಾಪಿಸಿ ಮುಂಬೈ-ಪುಣೆ ವಲಸೆ ತಡೆಗಟ್ಟುವುದು ಹಾಗೂ ಯುವಕರಿಗೆ ಉಚಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ.',
    description_en:
      'Stopping distress migration by establishing local agro-industrial parks, job skill academies, and subsidized startup loans for youth.',
    icon_name: 'Users',
    accent_theme: 'violet',
    image_url: '/images/youth-skill-drive.jpg',
    highlights_kn: ['ಕೃಷಿ ಕೈಗಾರಿಕಾ ವಲಯ', 'ಉಚಿತ ಕೌಶಲ್ಯ ತರಬೇತಿ'],
    highlights_en: ['Agro-processing jobs', 'Free vocational coaching'],
    sort_order: 6,
    is_active: 1,
  },
  {
    badge_kn: 'ಮಹಿಳಾ ಸಬಲೀಕರಣ',
    badge_en: 'Women & Child',
    title_kn: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಕಲ್ಯಾಣ',
    title_en: 'Women & Child Welfare',
    description_kn:
      'ಸ್ತ್ರೀಶಕ್ತಿ ಸಂಘಗಳಿಗೆ ಶೂನ್ಯ ಬಡ್ಡಿ ಸಾಲ ಒದಗಿಸಿ ಆರ್ಥಿಕವಾಗಿ ಸಬಲರನ್ನಾಗಿಸುವುದು ಹಾಗೂ ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳಲ್ಲಿ ಸಿಸಿಟಿವಿ ಸುರಕ್ಷತೆ.',
    description_en:
      'Empowering women SHGs with zero-interest credit linkages and installing CCTV safety grids across key markets and schools.',
    icon_name: 'ShieldCheck',
    accent_theme: 'crimson',
    image_url: '/images/public-rally.jpg',
    highlights_kn: ['ಶೂನ್ಯ ಬಡ್ಡಿ ಸಾಲ ಸೌಲಭ್ಯ', 'ಸಾರ್ವಜನಿಕ ಸಿಸಿಟಿವಿ ಜಾಲ'],
    highlights_en: ['0% interest SHG loans', 'Public safety CCTV'],
    sort_order: 7,
    is_active: 1,
  },
  {
    badge_kn: 'ಪಾರದರ್ಶಕತೆ',
    badge_en: 'Housing & Civic',
    title_kn: 'ಗ್ರಾಮೀಣ ಅಭಿವೃದ್ಧಿ & ವಸತಿ',
    title_en: 'Rural Housing & Development',
    description_kn:
      'ಅರ್ಹ ಫಲಾನುಭವಿಗಳಿಗೆ ಪಾರದರ್ಶಕವಾಗಿ ಆಶ್ರಯ ಮನೆಗಳ ಹಂಚಿಕೆ ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯತಿಗಳ ಸಂಪೂರ್ಣ ಡಿಜಿಟಲೀಕರಣ.',
    description_en:
      'Transparent allocation of Ashraya homes to deserving families and end-to-end digital service counters in Gram Panchayats.',
    icon_name: 'Landmark',
    accent_theme: 'saffron',
    image_url: '/images/processing-hub.jpg',
    highlights_kn: ['ಪಾರದರ್ಶಕ ಆಶ್ರಯ ಮನೆಗಳು', 'ಡಿಜಿಟಲ್ ಗ್ರಾಮ ಪಂಚಾಯತಿ'],
    highlights_en: ['Bias-free Ashraya housing', 'Digital Gram Panchayats'],
    sort_order: 8,
    is_active: 1,
  },
];

const SEED_GALLERY: Omit<AlandGalleryItem, 'id'>[] = [
  {
    title_kn: 'ಆಳಂದ ಜನಸಂಪರ್ಕ ಮಹಾಸಭೆ',
    title_en: 'Aland Citizen Townhall Assembly',
    caption_kn: 'ಹಳ್ಳಿ ಹಳ್ಳಿಗಳ ನಾಗರಿಕರು ಮತ್ತು ಹಿರಿಯರೊಂದಿಗೆ ನೇರ ಸಂವಾದ ಸಭೆ.',
    caption_en: 'Open public consultation listening directly to villagers across Aland.',
    category: 'outreach',
    image_url: '/images/townhall-aland.jpg',
    sort_order: 1,
    is_active: 1,
  },
  {
    title_kn: 'ಆಳಂದ ತೊಗರಿ ಕೃಷಿ ವಲಯ',
    title_en: 'GI Red Gram Pulse Heartland',
    caption_kn: 'ಆಳಂದದ ಸಮೃದ್ಧ ತೊಗರಿ ಹೊಲಗಳು ಮತ್ತು ರಫ್ತು ಗುಣಮಟ್ಟದ ಬೆಳೆ.',
    caption_en: 'High-yield GI-tagged Tur Dal crops powering Aland’s farm economy.',
    category: 'agriculture',
    image_url: '/images/tur-dal-farms.jpg',
    sort_order: 2,
    is_active: 1,
  },
  {
    title_kn: 'ಶುದ್ಧ ಕುಡಿಯುವ ನೀರಿನ ಘಟಕ',
    title_en: 'Community RO Drinking Water Plant',
    caption_kn: 'ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳಿಗೆ ಶುದ್ಧ ಫ್ಲೋರೈಡ್ ಮುಕ್ತ ಕುಡಿಯುವ ನೀರಿನ ಪೂರೈಕೆ.',
    caption_en: 'Safe solar-powered clean drinking water access across villages.',
    category: 'infrastructure',
    image_url: '/images/ro-water-plant.jpg',
    sort_order: 3,
    is_active: 1,
  },
  {
    title_kn: 'ಗುಣಮಟ್ಟದ ಗ್ರಾಮೀಣ ರಸ್ತೆ ಜಾಲ',
    title_en: 'All-Weather Rural Road Corridors',
    caption_kn: 'ರೈತರ ಬೆಳೆ ಸಾಗಾಣಿಕೆಗೆ ನೆರವಾಗುವ ಬಾಳಿಕೆ ಬರುವ ಡಾಂಬರು ರಸ್ತೆಗಳು.',
    caption_en: 'Connecting agricultural mandis and border villages reliably.',
    category: 'infrastructure',
    image_url: '/images/rural-roads.jpg',
    sort_order: 4,
    is_active: 1,
  },
  {
    title_kn: 'ಉಚಿತ ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ ಶಿಬಿರ',
    title_en: 'Free Medical & Eye Care Camps',
    caption_kn: 'ಎಸ್.ಆರ್.ಜಿ ಫೌಂಡೇಶನ್ ವತಿಯಿಂದ ಹಳ್ಳಿಗಳಲ್ಲಿ ಉಚಿತ ಆರೋಗ್ಯ ತಪಾಸಣೆ.',
    caption_en: 'Doorstep specialist screening and medicine support by SRG Foundation.',
    category: 'outreach',
    image_url: '/images/health-camp.jpg',
    sort_order: 5,
    is_active: 1,
  },
  {
    title_kn: 'ಆಳಂದ ಡಿಜಿಟಲ್ ಅಧ್ಯಯನ ಕೇಂದ್ರ',
    title_en: 'Aland Digital Library & Youth Hub',
    caption_kn: 'ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳ ಸಿದ್ಧತೆಗಾಗಿ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯ.',
    caption_en: 'Equipping rural youth for civil services, banking, and technical careers.',
    category: 'landmarks',
    image_url: '/images/taluk-library.jpg',
    sort_order: 6,
    is_active: 1,
  },
];

let cmsInitPromise: Promise<void> | null = null;

function parseJsonArray(val: unknown, fallback: any[]): any[] {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }
  return fallback;
}

/**
 * Ensures the 4 Aland CMS tables exist in MySQL and seeds initial bilingual content if empty.
 */
export async function ensureAlandCmsReady(): Promise<void> {
  if (!cmsInitPromise) {
    cmsInitPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS aland_page_settings (
          id INT PRIMARY KEY,
          settings_json JSON NOT NULL,
          updated_by INT NULL,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS aland_hoblis (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name_kn VARCHAR(200) NOT NULL,
          name_en VARCHAR(200) NOT NULL,
          tagline_kn VARCHAR(255) NOT NULL DEFAULT '',
          tagline_en VARCHAR(255) NOT NULL DEFAULT '',
          description_kn TEXT NOT NULL,
          description_en TEXT NOT NULL,
          villages_count INT NOT NULL DEFAULT 0,
          key_highlights_kn VARCHAR(255) NOT NULL DEFAULT '',
          key_highlights_en VARCHAR(255) NOT NULL DEFAULT '',
          image_url VARCHAR(500) NOT NULL DEFAULT '/images/townhall-aland.jpg',
          sort_order INT NOT NULL DEFAULT 0,
          is_active TINYINT(1) NOT NULL DEFAULT 1,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS aland_roadmap_items (
          id INT AUTO_INCREMENT PRIMARY KEY,
          badge_kn VARCHAR(120) NOT NULL DEFAULT '',
          badge_en VARCHAR(120) NOT NULL DEFAULT '',
          title_kn VARCHAR(255) NOT NULL,
          title_en VARCHAR(255) NOT NULL,
          description_kn TEXT NOT NULL,
          description_en TEXT NOT NULL,
          icon_name VARCHAR(60) NOT NULL DEFAULT 'Landmark',
          accent_theme VARCHAR(40) NOT NULL DEFAULT 'crimson',
          image_url VARCHAR(500) NOT NULL DEFAULT '',
          highlights_kn JSON NULL,
          highlights_en JSON NULL,
          sort_order INT NOT NULL DEFAULT 0,
          is_active TINYINT(1) NOT NULL DEFAULT 1,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS aland_gallery (
          id INT AUTO_INCREMENT PRIMARY KEY,
          title_kn VARCHAR(255) NOT NULL,
          title_en VARCHAR(255) NOT NULL,
          caption_kn TEXT NOT NULL,
          caption_en TEXT NOT NULL,
          category VARCHAR(60) NOT NULL DEFAULT 'landmarks',
          image_url VARCHAR(500) NOT NULL,
          sort_order INT NOT NULL DEFAULT 0,
          is_active TINYINT(1) NOT NULL DEFAULT 1,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      // Seed singleton settings row
      const [settingsCountRows]: any = await pool.query(
        'SELECT COUNT(*) as cnt FROM aland_page_settings WHERE id = 1'
      );
      if (Number(settingsCountRows?.[0]?.cnt || 0) === 0) {
        await pool.query(
          'INSERT IGNORE INTO aland_page_settings (id, settings_json) VALUES (1, ?)',
          [JSON.stringify(DEFAULT_ALAND_SETTINGS)]
        );
      }

      // Seed Hoblis
      const [hobliCountRows]: any = await pool.query('SELECT COUNT(*) as cnt FROM aland_hoblis');
      if (Number(hobliCountRows?.[0]?.cnt || 0) === 0) {
        for (const h of SEED_HOBLIS) {
          await pool.query(
            `INSERT INTO aland_hoblis
             (name_kn, name_en, tagline_kn, tagline_en, description_kn, description_en, villages_count, key_highlights_kn, key_highlights_en, image_url, sort_order, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              h.name_kn,
              h.name_en,
              h.tagline_kn,
              h.tagline_en,
              h.description_kn,
              h.description_en,
              h.villages_count,
              h.key_highlights_kn,
              h.key_highlights_en,
              h.image_url,
              h.sort_order,
              h.is_active,
            ]
          );
        }
      }

      // Seed Roadmap Pillars
      const [roadmapCountRows]: any = await pool.query(
        'SELECT COUNT(*) as cnt FROM aland_roadmap_items'
      );
      if (Number(roadmapCountRows?.[0]?.cnt || 0) === 0) {
        for (const r of SEED_ROADMAP) {
          await pool.query(
            `INSERT INTO aland_roadmap_items
             (badge_kn, badge_en, title_kn, title_en, description_kn, description_en, icon_name, accent_theme, image_url, highlights_kn, highlights_en, sort_order, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              r.badge_kn,
              r.badge_en,
              r.title_kn,
              r.title_en,
              r.description_kn,
              r.description_en,
              r.icon_name,
              r.accent_theme,
              r.image_url,
              JSON.stringify(r.highlights_kn),
              JSON.stringify(r.highlights_en),
              r.sort_order,
              r.is_active,
            ]
          );
        }
      }

      // Seed Gallery Photos
      const [galleryCountRows]: any = await pool.query('SELECT COUNT(*) as cnt FROM aland_gallery');
      if (Number(galleryCountRows?.[0]?.cnt || 0) === 0) {
        for (const g of SEED_GALLERY) {
          await pool.query(
            `INSERT INTO aland_gallery
             (title_kn, title_en, caption_kn, caption_en, category, image_url, sort_order, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              g.title_kn,
              g.title_en,
              g.caption_kn,
              g.caption_en,
              g.category,
              g.image_url,
              g.sort_order,
              g.is_active,
            ]
          );
        }
      }
    })().catch((err) => {
      cmsInitPromise = null;
      throw err;
    });
  }

  return cmsInitPromise;
}

/**
 * Fetches full Aland CMS bundle (settings + Hoblis + Roadmap + Gallery).
 * When activeOnly is true, filters out inactive rows for public rendering.
 */
export async function getAlandCmsBundle(activeOnly: boolean): Promise<AlandCmsBundle> {
  await ensureAlandCmsReady();

  const activeClause = activeOnly ? 'WHERE is_active = 1' : '';

  const [settingsRows]: any = await pool.query(
    'SELECT settings_json FROM aland_page_settings WHERE id = 1 LIMIT 1'
  );
  const rawSettings = settingsRows?.[0]?.settings_json;
  let parsedSettings: Partial<AlandPageSettings> = {};
  if (typeof rawSettings === 'string') {
    try {
      parsedSettings = JSON.parse(rawSettings);
    } catch {
      parsedSettings = {};
    }
  } else if (rawSettings && typeof rawSettings === 'object') {
    parsedSettings = rawSettings;
  }

  const settings: AlandPageSettings = {
    ...DEFAULT_ALAND_SETTINGS,
    ...parsedSettings,
    metrics:
      Array.isArray(parsedSettings.metrics) && parsedSettings.metrics.length > 0
        ? parsedSettings.metrics
        : DEFAULT_ALAND_SETTINGS.metrics,
  };

  const [hobliRows]: any = await pool.query(
    `SELECT id, name_kn, name_en, tagline_kn, tagline_en, description_kn, description_en,
            villages_count, key_highlights_kn, key_highlights_en, image_url, sort_order, is_active
     FROM aland_hoblis
     ${activeClause}
     ORDER BY sort_order ASC, id ASC`
  );

  const [roadmapRows]: any = await pool.query(
    `SELECT id, badge_kn, badge_en, title_kn, title_en, description_kn, description_en,
            icon_name, accent_theme, image_url, highlights_kn, highlights_en, sort_order, is_active
     FROM aland_roadmap_items
     ${activeClause}
     ORDER BY sort_order ASC, id ASC`
  );

  const [galleryRows]: any = await pool.query(
    `SELECT id, title_kn, title_en, caption_kn, caption_en, category, image_url, sort_order, is_active
     FROM aland_gallery
     ${activeClause}
     ORDER BY sort_order ASC, id ASC`
  );

  const roadmap: AlandRoadmapItem[] = (roadmapRows || []).map((row: any) => ({
    ...row,
    highlights_kn: parseJsonArray(row.highlights_kn, []),
    highlights_en: parseJsonArray(row.highlights_en, []),
  }));

  return {
    settings,
    hoblis: hobliRows || [],
    roadmap,
    gallery: galleryRows || [],
  };
}
