import pool from './db';
import {
  DEFAULT_INITIATIVES_SETTINGS,
  type InitiativeItemCms,
  type InitiativesCmsBundle,
  type InitiativesPageSettings,
} from './initiatives-cms-defaults';

export {
  DEFAULT_INITIATIVES_SETTINGS,
  type InitiativeItemCms,
  type InitiativesCmsBundle,
  type InitiativesPageSettings,
};

const SEED_INITIATIVES: Omit<InitiativeItemCms, 'id'>[] = [
  {
    category: 'economy',
    badge_kn: 'ಕೃಷಿ ಆರ್ಥಿಕತೆ',
    badge_en: 'Agro-Economy',
    title_kn: 'ಆರ್ಥಿಕ ಸಮೃದ್ಧಿ & ಕೃಷಿ ವಾಣಿಜ್ಯ',
    title_en: 'Economic prosperity',
    description_kn:
      'ಆಳಂದದ ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಿಗಳಿಗೆ ನೆರವು, ಕೃಷಿ ಸಂಸ್ಕರಣಾ ಕೈಗಾರಿಕೆಗಳಿಗೆ ಹೂಡಿಕೆ ಆಕರ್ಷಣೆ ಮತ್ತು ಉನ್ನತ ಗುಣಮಟ್ಟದ ಸ್ಥಳೀಯ ಉದ್ಯೋಗ ಸೃಷ್ಟಿ.',
    description_en:
      'We will support local businesses, encourage agro-industrial investment, and create quality employment across Aland.',
    icon_name: 'TrendingUp',
    accent_theme: 'crimson',
    image_url: '/images/processing-hub.jpg',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 1,
    is_active: 1,
  },
  {
    category: 'health',
    badge_kn: 'ಸಂಚಾರಿ ಆಸ್ಪತ್ರೆ',
    badge_en: 'Mobile Clinics',
    title_kn: 'ಉಚಿತ & ಗುಣಮಟ್ಟದ ಗ್ರಾಮೀಣ ಆರೋಗ್ಯ',
    title_en: 'Affordable healthcare',
    description_kn:
      'ಗ್ರಾಮೀಣ ಭಾಗದ ಜನರಿಗೆ ಸಂಚಾರಿ ಆಸ್ಪತ್ರೆಗಳು, ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳ ಉನ್ನತೀಕರಣ ಮತ್ತು ಉಚಿತ ಔಷಧ ವಿತರಣೆ.',
    description_en:
      'We are committed to expanding access to quality healthcare, modern mobile rural clinics, and ensuring families thrive.',
    icon_name: 'HeartPulse',
    accent_theme: 'emerald',
    image_url: '/images/health-camp.jpg',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 2,
    is_active: 1,
  },
  {
    category: 'education',
    badge_kn: 'ಸ್ಮಾರ್ಟ್ ಶಾಲೆ',
    badge_en: 'Smart Schools',
    title_kn: 'ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣ & ಮಾದರಿ ಶಾಲೆಗಳು',
    title_en: 'Education excellence',
    description_kn:
      'ಸರ್ಕಾರಿ ಶಾಲೆಗಳಲ್ಲಿ ಡಿಜಿಟಲ್ ಸ್ಮಾರ್ಟ್ ತರಗತಿಗಳು, ವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯಗಳು ಮತ್ತು ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಶಾಲಾ ಬಸ್ ಸೌಲಭ್ಯ.',
    description_en:
      'Upgrading government schools with digital learning tools, modern science labs, and free transport support for rural students.',
    icon_name: 'GraduationCap',
    accent_theme: 'saffron',
    image_url: '/images/taluk-library.jpg',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 3,
    is_active: 1,
  },
  {
    category: 'governance',
    badge_kn: 'ದಕ್ಷ ಸೇವೆ',
    badge_en: 'Efficiency',
    title_kn: 'ಆಡಳಿತ ಸುಧಾರಣೆ & ದಕ್ಷತೆ',
    title_en: 'Government reform',
    description_kn:
      'ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳಲ್ಲಿ ವಿಳಂಬ ತಪ್ಪಿಸುವುದು, ಅನಗತ್ಯ ಮಧ್ಯವರ್ತಿಗಳ ನಿರ್ಮೂಲನೆ ಮತ್ತು ತ್ವರಿತ ಕಡತ ವಿಲೇವಾರಿ ಖಾತರಿ.',
    description_en:
      'Reducing administrative inefficiency, increasing public service speed, and ensuring prompt, corruption-free file clearance.',
    icon_name: 'Landmark',
    accent_theme: 'terracotta',
    image_url: '',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 4,
    is_active: 1,
  },
  {
    category: 'governance',
    badge_kn: '24/7 ಕಣ್ಗಾವಲು',
    badge_en: '24/7 Safety',
    title_kn: 'ಸಾರ್ವಜನಿಕ ಸುರಕ್ಷತೆ & ಮಹಿಳಾ ರಕ್ಷಣೆ',
    title_en: 'Public safety & security',
    description_kn:
      'ಪ್ರಮುಖ ಸಾರ್ವಜನಿಕ ಸ್ಥಳಗಳಲ್ಲಿ ಸಿಸಿಟಿವಿ ಕಣ್ಗಾವಲು, ಮಹಿಳಾ ಸುರಕ್ಷತಾ ಸಹಾಯವಾಣಿ ಮತ್ತು ಶಾಂತಿ ಸುವ್ಯವಸ್ಥೆ ಕಾಪಾಡುವ ಕ್ರಮಗಳು.',
    description_en:
      "We will work to create safer communities through modern surveillance, dedicated women's helplines, and prompt response teams.",
    icon_name: 'ShieldAlert',
    accent_theme: 'blue',
    image_url: '',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 5,
    is_active: 1,
  },
  {
    category: 'governance',
    badge_kn: 'ಮುಕ್ತ ಲೆಕ್ಕಪರಿಶೋಧನೆ',
    badge_en: 'Open Audits',
    title_kn: 'ಪಾರದರ್ಶಕ ಜನಸಂಪರ್ಕ & ಹೊಣೆಗಾರಿಕೆ',
    title_en: 'Government transparency',
    description_kn:
      'ಸಾರ್ವಜನಿಕ ಅನುದಾನ ಬಳಕೆಯ ಮುಕ್ತ ವರದಿ, ನಿಯಮಿತ ಗ್ರಾಮ ಸಭೆಗಳು ಮತ್ತು ಶ್ರೀ ಹರ್ಷಾನಂದ ಗುತ್ತೇದಾರ ಅವರ ನೇರ ಜನಸಂಪರ್ಕ ಕಚೇರಿ.',
    description_en:
      "Strengthening accountability, ethical leadership, open developmental audits, and direct citizen access to the leader's office.",
    icon_name: 'Scale',
    accent_theme: 'violet',
    image_url: '',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 6,
    is_active: 1,
  },
  {
    category: 'infrastructure',
    badge_kn: 'ಸರ್ವಋತು ರಸ್ತೆಗಳು',
    badge_en: 'All-Weather Roads',
    title_kn: 'ಗ್ರಾಮೀಣ ರಸ್ತೆಗಳು & ಸಂಪರ್ಕ ಕ್ರಾಂತಿ',
    title_en: 'Infrastructure',
    description_kn:
      'ಪ್ರತಿ ಹಳ್ಳಿಯನ್ನು ಸಂಪರ್ಕಿಸುವ ಸುಸಜ್ಜಿತ ಡಾಂಬರು ರಸ್ತೆಗಳು, ಸೇತುವೆ ನಿರ್ಮಾಣ, ನಿರಂತರ ವಿದ್ಯುತ್ ಮತ್ತು ಹೈ-ಸ್ಪೀಡ್ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ.',
    description_en:
      'Investing in all-weather village roads, durable bridges, round-the-clock utilities, and digital broadband connectivity.',
    icon_name: 'Building2',
    accent_theme: 'terracotta',
    image_url: '/images/rural-roads.jpg',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 7,
    is_active: 1,
  },
  {
    category: 'health',
    badge_kn: 'ಸ್ತ್ರೀಶಕ್ತಿ ಸಂಘಗಳು',
    badge_en: 'Women SHGs',
    title_kn: 'ಸ್ತ್ರೀಶಕ್ತಿ & ಸಮುದಾಯ ಸಬಲೀಕರಣ',
    title_en: 'Community empowerment',
    description_kn:
      'ಮಹಿಳಾ ಸ್ವಸಹಾಯ ಸಂಘಗಳಿಗೆ ಬಡ್ಡಿರಹಿತ ಆರ್ಥಿಕ ನೆರವು, ಗುಡಿ ಕೈಗಾರಿಕೆಗಳಿಗೆ ಪ್ರೋತ್ಸಾಹ ಮತ್ತು ಸಮುದಾಯ ಭವನಗಳ ನಿರ್ಮಾಣ.',
    description_en:
      "Supporting local women's self-help groups through micro-capital, village craft incubation, and community centers.",
    icon_name: 'Users',
    accent_theme: 'crimson',
    image_url: '/images/townhall-aland.jpg',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 8,
    is_active: 1,
  },
  {
    category: 'economy',
    badge_kn: 'ಸೋಲಾರ್ ಪಂಪ್‌ಸೆಟ್',
    badge_en: 'Solar Pumps',
    title_kn: 'ಸೌರ ವಿದ್ಯುತ್ & ಹಸಿರು ಇಂಧನ',
    title_en: 'Energy independence',
    description_kn:
      'ರೈತರ ಪಂಪ್‌ಸೆಟ್‌ಗಳಿಗೆ ಸೋಲಾರ್ ವಿದ್ಯುತ್ ಸಬ್ಸಿಡಿ, ಸಾರ್ವಜನಿಕ ಕಟ್ಟಡಗಳಿಗೆ ಸೌರಫಲಕ ಅಳವಡಿಕೆ ಮತ್ತು ನಿರಂತರ ಕೃಷಿ ವಿದ್ಯುತ್.',
    description_en:
      'Investing in reliable solar agricultural pump subsidies and clean energy microgrids that strengthen farm power security.',
    icon_name: 'SunMedium',
    accent_theme: 'saffron',
    image_url: '',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 9,
    is_active: 1,
  },
  {
    category: 'education',
    badge_kn: 'ಉಚಿತ ತರಬೇತಿ',
    badge_en: 'Free Coaching',
    title_kn: 'ಯುವ ಉದ್ಯೋಗಾವಕಾಶ & ಸ್ಪರ್ಧಾತ್ಮಕ ತರಬೇತಿ',
    title_en: 'Youth opportunity',
    description_kn:
      'ಕೆಪಿಎಸ್‌ಸಿ, ಯುಪಿಎಸ್‌ಸಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಉಚಿತ ಮಾರ್ಗದರ್ಶನ ಕೇಂದ್ರಗಳು, ಸುಸಜ್ಜಿತ ಗ್ರಂಥಾಲಯಗಳು ಮತ್ತು ಬೃಹತ್ ಉದ್ಯೋಗ ಮೇಳಗಳು.',
    description_en:
      'Creating free career coaching hubs for competitive exams, modern study libraries, and large-scale regional job fairs.',
    icon_name: 'Briefcase',
    accent_theme: 'violet',
    image_url: '/images/youth-skill-drive.jpg',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 10,
    is_active: 1,
  },
  {
    category: 'infrastructure',
    badge_kn: 'ಜಲ ಸಂರಕ್ಷಣೆ',
    badge_en: 'Water Mission',
    title_kn: 'ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು & ಕೆರೆ ಅಭಿವೃದ್ಧಿ',
    title_en: 'Clean drinking water & lakes',
    description_kn:
      'ಪ್ರತಿ ಮನೆಗೂ ಜಲಜೀವನ್ ನಲ್ಲಿ ನೀರು, ಶುದ್ಧ ಕುಡಿಯುವ ನೀರಿನ ಶುದ್ಧೀಕರಣ ಘಟಕಗಳು ಮತ್ತು ಐತಿಹಾಸಿಕ ಕೆರೆ-ಬಾವಿಗಳ ಹೂಳೆತ್ತುವ ಯೋಜನೆ.',
    description_en:
      'Ensuring pure piped drinking water in every village, installing community RO plants, and desilting historical water bodies.',
    icon_name: 'Droplets',
    accent_theme: 'blue',
    image_url: '/images/ro-water-plant.jpg',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 11,
    is_active: 1,
  },
  {
    category: 'economy',
    badge_kn: 'ರಫ್ತು ಮಂಡಿ',
    badge_en: 'Global Trade',
    title_kn: 'ಆಳಂದ ತೊಗರಿ ರಫ್ತು ಕೇಂದ್ರ',
    title_en: 'GI Tur Dal export mission',
    description_kn:
      'ಜಿಐ ಮಾನ್ಯತೆಯುಳ್ಳ ತೊಗರಿ ಬೆಳೆಗೆ ಜಾಗತಿಕ ಮಾರುಕಟ್ಟೆ, ದಲ್ಲಾಳಿಗಳ ಹಾವಳಿ ಮುಕ್ತ ನೇರ ಖರೀದಿ ಮತ್ತು ಆಧುನಿಕ ಶೀತಲ ಗೋದಾಮುಗಳು.',
    description_en:
      "Elevating Aland's GI-tagged red gram to global markets with direct port connectivity and modern cold-storage facilities.",
    icon_name: 'Sprout',
    accent_theme: 'emerald',
    image_url: '/images/gi-dal-export.jpg',
    status_label_kn: 'ಸಕ್ರಿಯ ಯೋಜನೆ',
    status_label_en: 'Active Priority',
    sort_order: 12,
    is_active: 1,
  },
];

let initiativesInitPromise: Promise<void> | null = null;

/**
 * Ensures the Initiatives CMS tables exist in MySQL and seeds initial items/settings if empty.
 */
export async function ensureInitiativesCmsReady(): Promise<void> {
  if (!initiativesInitPromise) {
    initiativesInitPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS initiatives_page_settings (
          id INT PRIMARY KEY,
          settings_json JSON NOT NULL,
          updated_by INT NULL,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS initiatives_items (
          id INT AUTO_INCREMENT PRIMARY KEY,
          category VARCHAR(60) NOT NULL DEFAULT 'economy',
          badge_kn VARCHAR(120) NOT NULL DEFAULT '',
          badge_en VARCHAR(120) NOT NULL DEFAULT '',
          title_kn VARCHAR(255) NOT NULL,
          title_en VARCHAR(255) NOT NULL,
          description_kn TEXT NOT NULL,
          description_en TEXT NOT NULL,
          icon_name VARCHAR(60) NOT NULL DEFAULT 'Landmark',
          accent_theme VARCHAR(40) NOT NULL DEFAULT 'crimson',
          image_url VARCHAR(500) NOT NULL DEFAULT '',
          status_label_kn VARCHAR(120) NOT NULL DEFAULT 'ಸಕ್ರಿಯ ಯೋಜನೆ',
          status_label_en VARCHAR(120) NOT NULL DEFAULT 'Active Priority',
          sort_order INT NOT NULL DEFAULT 0,
          is_active TINYINT(1) NOT NULL DEFAULT 1,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      const [settingsCountRows]: any = await pool.query(
        'SELECT COUNT(*) as cnt FROM initiatives_page_settings WHERE id = 1'
      );
      if (Number(settingsCountRows?.[0]?.cnt || 0) === 0) {
        await pool.query(
          'INSERT IGNORE INTO initiatives_page_settings (id, settings_json) VALUES (1, ?)',
          [JSON.stringify(DEFAULT_INITIATIVES_SETTINGS)]
        );
      }

      const [itemsCountRows]: any = await pool.query(
        'SELECT COUNT(*) as cnt FROM initiatives_items'
      );
      if (Number(itemsCountRows?.[0]?.cnt || 0) === 0) {
        for (const item of SEED_INITIATIVES) {
          await pool.query(
            `INSERT INTO initiatives_items
             (category, badge_kn, badge_en, title_kn, title_en, description_kn, description_en, icon_name, accent_theme, image_url, status_label_kn, status_label_en, sort_order, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              item.category,
              item.badge_kn,
              item.badge_en,
              item.title_kn,
              item.title_en,
              item.description_kn,
              item.description_en,
              item.icon_name,
              item.accent_theme,
              item.image_url,
              item.status_label_kn,
              item.status_label_en,
              item.sort_order,
              item.is_active,
            ]
          );
        }
      }
    })().catch((err) => {
      initiativesInitPromise = null;
      throw err;
    });
  }

  return initiativesInitPromise;
}

/**
 * Fetches Initiatives CMS bundle (settings + ordered initiative items).
 */
export async function getInitiativesCmsBundle(
  activeOnly: boolean
): Promise<InitiativesCmsBundle> {
  await ensureInitiativesCmsReady();

  const [settingsRows]: any = await pool.query(
    'SELECT settings_json FROM initiatives_page_settings WHERE id = 1 LIMIT 1'
  );
  const rawSettings = settingsRows?.[0]?.settings_json;
  let parsedSettings: Partial<InitiativesPageSettings> = {};
  if (typeof rawSettings === 'string') {
    try {
      parsedSettings = JSON.parse(rawSettings);
    } catch {
      parsedSettings = {};
    }
  } else if (rawSettings && typeof rawSettings === 'object') {
    parsedSettings = rawSettings;
  }

  const settings: InitiativesPageSettings = {
    ...DEFAULT_INITIATIVES_SETTINGS,
    ...parsedSettings,
  };

  const whereClause = activeOnly ? 'WHERE is_active = 1' : '';
  const [items]: any = await pool.query(
    `SELECT id, category, badge_kn, badge_en, title_kn, title_en,
            description_kn, description_en, icon_name, accent_theme,
            image_url, status_label_kn, status_label_en, sort_order, is_active
     FROM initiatives_items
     ${whereClause}
     ORDER BY sort_order ASC, id ASC`
  );

  return {
    settings,
    items: items || [],
  };
}
