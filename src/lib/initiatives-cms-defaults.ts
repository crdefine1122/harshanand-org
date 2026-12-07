export type InitiativeCategory =
  | 'economy'
  | 'infrastructure'
  | 'education'
  | 'health'
  | 'governance';

export type InitiativeAccentTheme =
  | 'crimson'
  | 'emerald'
  | 'saffron'
  | 'terracotta'
  | 'blue'
  | 'violet';

export interface InitiativesPageSettings {
  hero_badge_kn: string;
  hero_badge_en: string;
  hero_title_kn: string;
  hero_title_en: string;
  hero_highlight_kn: string;
  hero_highlight_en: string;
  hero_subtitle_kn: string;
  hero_subtitle_en: string;
  section_eyebrow_kn: string;
  section_eyebrow_en: string;
  section_title_kn: string;
  section_title_en: string;
  section_highlight_kn: string;
  section_highlight_en: string;
  section_subtitle_kn: string;
  section_subtitle_en: string;
  cta_title_kn: string;
  cta_title_en: string;
  cta_highlight_kn: string;
  cta_highlight_en: string;
  cta_subtitle_kn: string;
  cta_subtitle_en: string;
  cta_button_kn: string;
  cta_button_en: string;
  cta_button_href: string;
  cta_helpline: string;
}

export interface InitiativeItemCms {
  id: number;
  category: InitiativeCategory;
  badge_kn: string;
  badge_en: string;
  title_kn: string;
  title_en: string;
  description_kn: string;
  description_en: string;
  icon_name: string;
  accent_theme: InitiativeAccentTheme;
  image_url: string;
  status_label_kn: string;
  status_label_en: string;
  sort_order: number;
  is_active: number;
}

export interface InitiativesCmsBundle {
  settings: InitiativesPageSettings;
  items: InitiativeItemCms[];
}

export const DEFAULT_INITIATIVES_SETTINGS: InitiativesPageSettings = {
  hero_badge_kn: 'ಆಳಂದ ಪ್ರಗತಿ ಯೋಜನೆಗಳು',
  hero_badge_en: 'ALAND GROWTH ACTION PLAN',
  hero_title_kn: 'ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳು &',
  hero_title_en: 'Development Initiatives &',
  hero_highlight_kn: 'ಪ್ರಗತಿಯ ಹೆಜ್ಜೆಗಳು',
  hero_highlight_en: 'Community Impact',
  hero_subtitle_kn:
    'ಆಳಂದದ ಸಮಗ್ರ ಅಭಿವೃದ್ಧಿ, ರಸ್ತೆಗಳು, ಶಿಕ್ಷಣ, ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ ಮತ್ತು ಕೃಷಿ ವಾಣಿಜ್ಯ ಸಬಲೀಕರಣಕ್ಕಾಗಿ ಕೈಗೊಂಡ ಕಾರ್ಯಕ್ರಮಗಳು.',
  hero_subtitle_en:
    'Dedicated programs advancing infrastructure, smart education, healthcare access, and agricultural prosperity across Aland.',
  section_eyebrow_kn: 'ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳು',
  section_eyebrow_en: 'DEVELOPMENT INITIATIVES',
  section_title_kn: 'ಆಳಂದದ ಸಮಗ್ರ ಪ್ರಗತಿಗಾಗಿ',
  section_title_en: 'Transformative Initiatives for',
  section_highlight_kn: 'ನಮ್ಮ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆಗಳು',
  section_highlight_en: "Aland's Future",
  section_subtitle_kn:
    'ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ ನೇತೃತ್ವದಲ್ಲಿ ಪ್ರತಿಯೊಂದು ವರ್ಗದ ನಾಗರಿಕರ ಬದುಕು ಸುಧಾರಿಸಲು, ಹಳ್ಳಿಗಳ ಮೂಲಸೌಕರ್ಯ ಬಲಪಡಿಸಲು ಮತ್ತು ಪಾರದರ್ಶಕ ಆಡಳಿತ ನೀಡಲು ರೂಪಿಸಲಾದ ಕಾರ್ಯಕ್ರಮಗಳು.',
  section_subtitle_en:
    'Strategic, accountable development programs designed by Harshanand Guttedar to uplift every community, strengthen infrastructure, and empower rural livelihoods.',
  cta_title_kn: 'ಆಳಂದದ ಸಮಗ್ರ ಪ್ರಗತಿಯಲ್ಲಿ',
  cta_title_en: 'Ready to build a stronger',
  cta_highlight_kn: 'ಜೊತೆಯಾಗಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
  cta_highlight_en: 'Aland together?',
  cta_subtitle_kn:
    'ನಿಮ್ಮ ವಾರ್ಡ್ ಅಥವಾ ಗ್ರಾಮದ ಸಮಸ್ಯೆ ಪರಿಹರಿಸಲು ಅಥವಾ ಕಚೇರಿ ಭೇಟಿಗೆ ಉಚಿತವಾಗಿ ನೋಂದಾಯಿಸಿ.',
  cta_subtitle_en:
    'Book a consultation with our public office, share local development ideas, or report a civic issue in your ward.',
  cta_button_kn: 'ಕಚೇರಿ ಭೇಟಿ ನಿಗದಿಪಡಿಸಿ',
  cta_button_en: 'Reserve Office Visit',
  cta_button_href: '/contact',
  cta_helpline: '+91 8472 250148',
};
