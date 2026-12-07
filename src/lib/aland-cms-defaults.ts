export interface AlandMetric {
  value: string;
  label_kn: string;
  label_en: string;
  sublabel_kn?: string;
  sublabel_en?: string;
}

export interface AlandPageSettings {
  hero_badge_kn: string;
  hero_badge_en: string;
  hero_title_kn: string;
  hero_title_en: string;
  hero_highlight_kn: string;
  hero_highlight_en: string;
  hero_subtitle_kn: string;
  hero_subtitle_en: string;
  hero_image_url: string;
  hero_cta_primary_kn: string;
  hero_cta_primary_en: string;
  hero_cta_primary_href: string;
  hero_cta_secondary_kn: string;
  hero_cta_secondary_en: string;
  hero_cta_secondary_href: string;
  overview_eyebrow_kn: string;
  overview_eyebrow_en: string;
  overview_title_kn: string;
  overview_title_en: string;
  overview_highlight_kn: string;
  overview_highlight_en: string;
  overview_body_kn: string;
  overview_body_en: string;
  overview_image_url: string;
  overview_caption_tag_kn: string;
  overview_caption_tag_en: string;
  overview_caption_text_kn: string;
  overview_caption_text_en: string;
  metrics: AlandMetric[];
  hoblis_eyebrow_kn: string;
  hoblis_eyebrow_en: string;
  hoblis_title_kn: string;
  hoblis_title_en: string;
  hoblis_subtitle_kn: string;
  hoblis_subtitle_en: string;
  roadmap_eyebrow_kn: string;
  roadmap_eyebrow_en: string;
  roadmap_title_kn: string;
  roadmap_title_en: string;
  roadmap_subtitle_kn: string;
  roadmap_subtitle_en: string;
  gallery_eyebrow_kn: string;
  gallery_eyebrow_en: string;
  gallery_title_kn: string;
  gallery_title_en: string;
  gallery_subtitle_kn: string;
  gallery_subtitle_en: string;
  office_badge_kn: string;
  office_badge_en: string;
  office_title_kn: string;
  office_title_en: string;
  office_address_kn: string;
  office_address_en: string;
  office_helpline: string;
  office_hours_kn: string;
  office_hours_en: string;
  office_cta_label_kn: string;
  office_cta_label_en: string;
  office_cta_href: string;
}

export interface AlandHobli {
  id: number;
  name_kn: string;
  name_en: string;
  tagline_kn: string;
  tagline_en: string;
  description_kn: string;
  description_en: string;
  villages_count: number;
  key_highlights_kn: string;
  key_highlights_en: string;
  image_url: string;
  sort_order: number;
  is_active: number;
}

export interface AlandRoadmapItem {
  id: number;
  badge_kn: string;
  badge_en: string;
  title_kn: string;
  title_en: string;
  description_kn: string;
  description_en: string;
  icon_name: string;
  accent_theme: 'crimson' | 'emerald' | 'saffron' | 'terracotta' | 'blue' | 'violet';
  image_url: string;
  highlights_kn: string[];
  highlights_en: string[];
  sort_order: number;
  is_active: number;
}

export interface AlandGalleryItem {
  id: number;
  title_kn: string;
  title_en: string;
  caption_kn: string;
  caption_en: string;
  category: 'landmarks' | 'agriculture' | 'infrastructure' | 'outreach';
  image_url: string;
  sort_order: number;
  is_active: number;
}

export interface AlandCmsBundle {
  settings: AlandPageSettings;
  hoblis: AlandHobli[];
  roadmap: AlandRoadmapItem[];
  gallery: AlandGalleryItem[];
}

export const DEFAULT_ALAND_SETTINGS: AlandPageSettings = {
  hero_badge_kn: 'ಕನಸಿನ ಆಳಂದ • ಕ್ಷೇತ್ರ ಪರಿಚಯ',
  hero_badge_en: 'DREAM ALAND • CONSTITUENCY HUB',
  hero_title_kn: 'ಜನರ ಆಶಯವೇ ಆದ್ಯತೆ,',
  hero_title_en: "People's Aspirations First,",
  hero_highlight_kn: 'ಆಳಂದದ ಅಭಿವೃದ್ಧಿಯೇ ಗುರಿ!',
  hero_highlight_en: "Aland's Progress Our Goal!",
  hero_subtitle_kn:
    'ಆಳಂದ ಇಂದು ಬದಲಾವಣೆಯ ನಿರೀಕ್ಷೆಯಲ್ಲಿದೆ. ರೈತರ ಸಮಸ್ಯೆಗಳಿಗೆ ಸ್ಪಂದಿಸುವ ಆಡಳಿತ, ಯುವಜನರಿಗೆ ಉದ್ಯೋಗಾವಕಾಶಗಳು ಹಾಗೂ ಪ್ರತಿಯೊಂದು ಗ್ರಾಮಕ್ಕೂ ಸಮಾನ ಅಭಿವೃದ್ಧಿ – ನಮ್ಮ ಕನಸು, ನಮ್ಮ ಆಳಂದ.',
  hero_subtitle_en:
    'Building an Aland that delivers water security to every farmer, meaningful opportunities to youth, and accountable infrastructure to all 138 villages.',
  hero_image_url: '/images/townhall-aland.jpg',
  hero_cta_primary_kn: 'ಭೇಟಿ ನಿಗದಿಪಡಿಸಿ',
  hero_cta_primary_en: 'Schedule Meeting',
  hero_cta_primary_href: '/contact',
  hero_cta_secondary_kn: '5 ಹೋಬಳಿಗಳನ್ನು ನೋಡಿ',
  hero_cta_secondary_en: 'Explore 5 Hoblis',
  hero_cta_secondary_href: '#hoblis',
  overview_eyebrow_kn: 'ಆಳಂದದ ಆತ್ಮ',
  overview_eyebrow_en: 'THE SPIRIT OF ALAND',
  overview_title_kn: 'ಧಾರ್ಮಿಕ ಸೌಹಾರ್ದತೆ, ಕೃಷಿ ಸಂಸ್ಕೃತಿ ಮತ್ತು',
  overview_title_en: 'A Land of Harmony, Resilient Soil &',
  overview_highlight_kn: 'ಪ್ರಗತಿಯ ಹೊಸ ಕನಸು',
  overview_highlight_en: 'Endless Potential',
  overview_body_kn:
    'ಆಳಂದ ತಾಲೂಕು ಶತಮಾನಗಳಿಂದ ಧಾರ್ಮಿಕ ಏಕತೆ ಮತ್ತು ಸಮನ್ವಯದ ನೆಲೆಯಾಗಿದೆ. ಕಲ್ಯಾಣ ಕರ್ನಾಟಕದ ತೊಗರಿ ಕಣಜ ಎಂದೇ ಪ್ರಸಿದ್ಧವಾಗಿರುವ ಈ ನೆಲದಲ್ಲಿ, ರೈತರಿಗೆ ನೀರಿನ ಭದ್ರತೆ, ಯುವಕರಿಗೆ ಸ್ಥಳೀಯ ಉದ್ಯೋಗ ಮತ್ತು ಉತ್ತಮ ಆಸ್ಪತ್ರೆ ಸೌಲಭ್ಯ ಒದಗಿಸುವುದು ನಮ್ಮ ಪ್ರಮುಖ ಸಂಕಲ್ಪವಾಗಿದೆ.',
  overview_body_en:
    'Aland stands as a historic beacon of communal harmony and the pulse production heartland of Kalyana Karnataka. Our mission under Shri Harshanand Guttedar guarantees water security, healthcare dignity, and export prosperity for every village.',
  overview_image_url: '/images/tur-dal-farms.jpg',
  overview_caption_tag_kn: 'ಕ್ಷೇತ್ರ ಪರಿಚಯ',
  overview_caption_tag_en: 'Constituency Profile',
  overview_caption_text_kn: '138 ಹಳ್ಳಿಗಳು • 5 ಹೋಬಳಿಗಳು • 3 ಲಕ್ಷ+ ಜನಸಂಖ್ಯೆ',
  overview_caption_text_en: '138 Villages • 5 Hoblis • 300,000+ Citizens',
  metrics: [
    {
      value: '138',
      label_kn: 'ಗ್ರಾಮಗಳು',
      label_en: 'Villages',
      sublabel_kn: 'ಸಮಗ್ರ ಗ್ರಾಮೀಣ ಸಂಪರ್ಕ',
      sublabel_en: 'Holistic rural coverage',
    },
    {
      value: '5',
      label_kn: 'ಪ್ರಮುಖ ಹೋಬಳಿಗಳು',
      label_en: 'Major Hoblis',
      sublabel_kn: 'ಆಡಳಿತ & ಕೃಷಿ ವಲಯಗಳು',
      sublabel_en: 'Administrative zones',
    },
    {
      value: '3,00,000+',
      label_kn: 'ನಾಗರಿಕರು',
      label_en: 'Citizens',
      sublabel_kn: 'ಸೌಹಾರ್ದತೆಯ ಕುಟುಂಬ',
      sublabel_en: 'United community',
    },
    {
      value: '85,000+',
      label_kn: 'ಕೃಷಿ ಕುಟುಂಬಗಳು',
      label_en: 'Farming Families',
      sublabel_kn: 'ತೊಗರಿ & ಕಬ್ಬು ಬೆಳೆಗಾರರು',
      sublabel_en: 'Pulse & cane growers',
    },
  ],
  hoblis_eyebrow_kn: 'ಆಳಂದ ತಾಲೂಕು ನಕ್ಷೆ & ವಲಯಗಳು',
  hoblis_eyebrow_en: 'HOUSES OF ALAND GOVERNANCE',
  hoblis_title_kn: 'ಆಳಂದದ 5 ಪ್ರಮುಖ ಹೋಬಳಿಗಳು',
  hoblis_title_en: 'Explore Aland’s 5 Hoblis',
  hoblis_subtitle_kn:
    'ಪ್ರತಿಯೊಂದು ಹೋಬಳಿಯ ವಿಶಿಷ್ಟ ಗುರುತು, ಗ್ರಾಮಗಳ ಸಂಖ್ಯೆ ಹಾಗೂ ಅಭಿವೃದ್ಧಿ ಅಗತ್ಯಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ ಪರಿಶೀಲಿಸಿ.',
  hoblis_subtitle_en:
    'Select any Hobli circle to inspect local agricultural strengths, villages served, and priority development plans.',
  roadmap_eyebrow_kn: 'ಆಳಂದ ದೂರದೃಷ್ಟಿ 2030',
  roadmap_eyebrow_en: 'ALAND VISION 2030',
  roadmap_title_kn: 'ಆಳಂದದ ಸಮಗ್ರ ಅಭಿವೃದ್ಧಿ ಕಾರ್ಯಸೂಚಿ',
  roadmap_title_en: '8 Development Pillars for Aland',
  roadmap_subtitle_kn:
    'ಕೃಷಿ, ನೀರಾವರಿ, ಶಿಕ್ಷಣ, ಆರೋಗ್ಯ, ಶುದ್ಧ ನೀರು, ರಸ್ತೆ ಹಾಗೂ ಮಹಿಳಾ ಸಬಲೀಕರಣಕ್ಕೆ ಸಮಗ್ರ ನೀಲನಕ್ಷೆ.',
  roadmap_subtitle_en:
    'Measured sector-by-sector infrastructure, agrarian reform, and citizen welfare commitments.',
  gallery_eyebrow_kn: 'ಕ್ಷೇತ್ರ ದರ್ಶನ & ಕಾಮಗಾರಿಗಳು',
  gallery_eyebrow_en: 'ALAND IN PICTURES',
  gallery_title_kn: 'ಆಳಂದದ ಪರಂಪರೆ & ಅಭಿವೃದ್ಧಿ ಚಿತ್ರಣ',
  gallery_title_en: 'Constituency Gallery & Ground Work',
  gallery_subtitle_kn:
    'ಗ್ರಾಮೀಣ ರಸ್ತೆ, ಕುಡಿಯುವ ನೀರು, ರೈತ ಸಭೆಗಳು ಮತ್ತು ಶಿಕ್ಷಣ ಕೇಂದ್ರಗಳ ನೈಜ ಚಿತ್ರಗಳು.',
  gallery_subtitle_en:
    'Snapshots from farms, public assemblies, irrigation works, and learning centers across Aland.',
  office_badge_kn: 'ಆಳಂದ ಸಾರ್ವಜನಿಕ ಕಚೇರಿ',
  office_badge_en: 'Aland Constituency Secretariat',
  office_title_kn: 'ಆಳಂದದ ನಾಗರಿಕರ ಸೇವೆಗೆ ಸದಾ ಮುಕ್ತ',
  office_title_en: 'Dedicated to Serving Every Aland Citizen',
  office_address_kn: 'ಮುಖ್ಯ ರಸ್ತೆ, ನ್ಯಾಯಾಲಯ ಸಂಕೀರ್ಣದ ಹತ್ತಿರ, ಆಳಂದ ಪಟ್ಟಣ - 585302',
  office_address_en: 'Main Road, Near Court Complex, Aland Town - 585302',
  office_helpline: '+91 8472 250148',
  office_hours_kn: 'ಸೋಮವಾರ – ಶನಿವಾರ • ಬೆಳಿಗ್ಗೆ 9:30 – ಸಂಜೆ 6:30',
  office_hours_en: 'Mon – Sat • 9:30 AM – 6:30 PM',
  office_cta_label_kn: 'ಸಂಪರ್ಕಿಸಿ & ಭೇಟಿ ನಿಗದಿಪಡಿಸಿ',
  office_cta_label_en: 'Schedule Meeting',
  office_cta_href: '/contact',
};
