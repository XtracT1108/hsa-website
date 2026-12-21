// Utility for handling real-time photo uploads, compression, and persistence across ALL pages

export interface PhotoSlotItem {
  id: string;
  slot: string;
  name: string;
  category: 'Hero & Classroom' | 'Alumni & Students' | 'Faculty & Leadership' | 'Destinations & Programs' | 'Centres & Facilities' | 'Articles & Guides';
  page: string;
  description: string;
  defaultSrc: string;
  isCustomCreated?: boolean;
}

export const DEFAULT_PHOTO_SLOTS_CATALOG: PhotoSlotItem[] = [
  // --- HOME PAGE ---
  {
    id: 'hero-classroom',
    slot: 'hero-classroom',
    name: 'Siliguri Academic Centre · Batch B1',
    category: 'Hero & Classroom',
    page: 'Home Page',
    description: 'Main documentary hero photo of active classroom cohort learning German at HSA Siliguri.',
    defaultSrc: '/images/hero-classroom.jpg?v=batch-b1-202610',
  },
  {
    id: 'student-06',
    slot: 'student-06',
    name: 'Tenzing Norbu',
    category: 'Alumni & Students',
    page: 'Home Page',
    description: 'Hero floating alumni avatar & hospitality apprentice profile.',
    defaultSrc: '/images/tenzing.jpg?v=20261006',
  },
  {
    id: 'student-01',
    slot: 'student-01',
    name: 'Aashika (Munich, Germany)',
    category: 'Alumni & Students',
    page: 'Home Page',
    description: 'Nursing Ausbildung candidate in Munich (€1,300/mo stipend).',
    defaultSrc: '/images/student-01.jpg',
  },
  {
    id: 'student-02',
    slot: 'student-02',
    name: 'Pranab (Stuttgart, Germany)',
    category: 'Alumni & Students',
    page: 'Home Page',
    description: 'Mechatronics Dual Track apprentice at Stuttgart manufacturing plant.',
    defaultSrc: '/images/student-02.jpg',
  },
  {
    id: 'student-03',
    slot: 'student-03',
    name: 'Pema Wangchuk (Berlin)',
    category: 'Alumni & Students',
    page: 'Home Page',
    description: 'IT Systems Ausbildung trainee at Berlin tech enterprise.',
    defaultSrc: '/images/student-03.jpg',
  },
  {
    id: 'student-04',
    slot: 'student-04',
    name: 'Sunita Rai (Hamburg)',
    category: 'Alumni & Students',
    page: 'Home Page',
    description: 'Geriatric Nursing candidate in university hospital network.',
    defaultSrc: '/images/student-04.jpg',
  },
  {
    id: 'student-05',
    slot: 'student-05',
    name: 'Rohan Pradhan (Frankfurt)',
    category: 'Alumni & Students',
    page: 'Home Page',
    description: 'Studienkolleg T-Kurs scholar pursuing engineering degree.',
    defaultSrc: '/images/student-05.jpg',
  },

  // --- GERMANY AUSBILDUNG PAGE ---
  {
    id: 'destination-germany',
    slot: 'destination-germany',
    name: 'Germany Dual Ausbildung Hero',
    category: 'Destinations & Programs',
    page: 'Germany Ausbildung',
    description: 'Vocational training & German dual system curriculum showcase.',
    defaultSrc: '/images/destination-germany.jpg',
  },

  // --- STUDIENKOLLEG PAGE ---
  {
    id: 'destination-studienkolleg',
    slot: 'destination-studienkolleg',
    name: 'Studienkolleg & Public Universities',
    category: 'Destinations & Programs',
    page: 'Studienkolleg',
    description: 'T-Kurs, M-Kurs, W-Kurs foundation tracks for 12th graduates.',
    defaultSrc: '/images/og-studienkolleg-germany.jpg',
  },

  // --- HEALTHCARE & NURSING PAGE ---
  {
    id: 'healthcare-hero',
    slot: 'healthcare-hero',
    name: 'Healthcare & Nursing Licensing Hero',
    category: 'Destinations & Programs',
    page: 'Healthcare Professionals',
    description: 'Clinical nursing & physiotherapy dual qualification hero banner.',
    defaultSrc: '/images/healthcare-hero.jpg',
  },
  {
    id: 'student-09',
    slot: 'student-09',
    name: 'Anupama Tamang (Nursing)',
    category: 'Alumni & Students',
    page: 'Healthcare Professionals',
    description: 'GNM / BSc Nursing candidate placed in Munich hospital.',
    defaultSrc: '/images/anupama.jpg',
  },
  {
    id: 'student-07',
    slot: 'student-07',
    name: 'Subash Tamang (Physiotherapy)',
    category: 'Alumni & Students',
    page: 'Healthcare Professionals',
    description: 'BPT graduate undergoing clinical adaptation in Leipzig.',
    defaultSrc: '/images/student-07.jpg',
  },

  // --- JAPAN SSW PAGE ---
  {
    id: 'destination-japan',
    slot: 'destination-japan',
    name: 'Japan SSW Specified Skilled Worker Hero',
    category: 'Destinations & Programs',
    page: 'Japan SSW',
    description: 'Specified Skilled Worker tracks in Tokyo, Osaka & Nagoya.',
    defaultSrc: '/images/destination-japan.jpg',
  },
  {
    id: 'student-10',
    slot: 'student-10',
    name: 'Sangita Subba (Tokyo, Japan)',
    category: 'Alumni & Students',
    page: 'Japan SSW',
    description: 'Food Service SSW professional in Tokyo.',
    defaultSrc: '/images/student-10.jpg',
  },

  // --- ISRAEL HEBREW PAGE ---
  {
    id: 'destination-hebrew',
    slot: 'destination-hebrew',
    name: 'Israel Caregiving & Hebrew Foundation',
    category: 'Destinations & Programs',
    page: 'Hebrew Classes',
    description: 'Hebrew conversational skills and elderly caregiving pathways.',
    defaultSrc: '/images/destination-hebrew.jpg',
  },

  // --- LIVE CLASSES PAGE ---
  {
    id: 'live-cohort-1',
    slot: 'live-cohort-1',
    name: 'Small-Batch Live Language Cohort',
    category: 'Hero & Classroom',
    page: 'Live Classes',
    description: 'Strictly 10 desks per cohort live audio-visual training lab.',
    defaultSrc: '/images/live-cohort-1.jpg',
  },

  // --- INSTITUTIONAL PARTNERS PAGE ---
  {
    id: 'partner-talent-source',
    slot: 'partner-talent-source',
    name: 'Talent Source: Academia Induction',
    category: 'Hero & Classroom',
    page: 'Institutional Partners',
    description: 'School and college language clubs and career counselling seminars.',
    defaultSrc: '/images/event-seminar-1.jpg',
  },
  {
    id: 'partner-hsa-skilling',
    slot: 'partner-hsa-skilling',
    name: 'Central Skilling Engine: HSA Lab',
    category: 'Hero & Classroom',
    page: 'Institutional Partners',
    description: 'Intensive B1/B2 German immersion in Siliguri and Kathmandu.',
    defaultSrc: '/images/hero-classroom.jpg',
  },
  {
    id: 'partner-global-industry',
    slot: 'partner-global-industry',
    name: 'Career Receiving: Germany & Japan Industry',
    category: 'Destinations & Programs',
    page: 'Institutional Partners',
    description: 'Direct overseas deployment into hospital trusts and enterprises.',
    defaultSrc: '/images/destination-germany.jpg',
  },
  {
    id: 'igcc-certificate',
    slot: 'igcc-certificate',
    name: 'Indo-German Chamber of Commerce (IGCC) Membership Certificate',
    category: 'Centres & Facilities',
    page: 'Synergy & About Page',
    description: 'Official verified IGCC / AHK India membership certificate (Member No. 143835).',
    defaultSrc: '/images/igcc-cert.jpg',
  },

  // --- ABOUT HSA & FACULTY PAGE ---
  {
    id: 'team-ramesh',
    slot: 'team-ramesh',
    name: 'Ramesh Adhikari',
    category: 'Faculty & Leadership',
    page: 'About HSA',
    description: 'Lead German Faculty · 37+ years language pedagogy.',
    defaultSrc: '/images/team-ramesh.jpg',
  },
  {
    id: 'team-andrea',
    slot: 'team-andrea',
    name: 'Andrea Neussl',
    category: 'Faculty & Leadership',
    page: 'About HSA',
    description: 'Austrian Cultural Coach & Native Linguistic Mentor.',
    defaultSrc: '/images/team-andrea.jpg',
  },
  {
    id: 'team-dushyant',
    slot: 'team-dushyant',
    name: 'Dushyant Thapa',
    category: 'Faculty & Leadership',
    page: 'About HSA',
    description: 'Founder & Institutional Strategy Director.',
    defaultSrc: '/images/team-dushyant.jpg',
  },
  {
    id: 'team-rabindra',
    slot: 'team-rabindra',
    name: 'Rabindra Subba',
    category: 'Faculty & Leadership',
    page: 'About HSA',
    description: 'Japanese Language & Cultural Etiquette Instructor.',
    defaultSrc: '/images/team-rabindra.jpg',
  },

  // --- ADMISSIONS PAGE ---
  {
    id: 'parent-counseling',
    slot: 'parent-counseling',
    name: 'Transparent Admissions Desk',
    category: 'Hero & Classroom',
    page: 'Admissions',
    description: 'One-on-one parent and student consultation desk with verified fee disclosures.',
    defaultSrc: '/images/parent-counseling.jpg',
  },
  {
    id: 'admission-cohort',
    slot: 'admission-cohort',
    name: 'Upcoming Batch Enrolment Lab',
    category: 'Hero & Classroom',
    page: 'Admissions',
    description: 'Physical cohort desks and Goethe/ÖSD curriculum study packs.',
    defaultSrc: '/images/siliguri-batch-b1.jpg',
  },

  // --- CONTACT & PHYSICAL CENTRES PAGE ---
  {
    id: 'centre-siliguri',
    slot: 'centre-siliguri',
    name: 'Siliguri Academic Centre & Language Lab',
    category: 'Centres & Facilities',
    page: 'Physical Centres',
    description: 'Physical academy facilities in Siliguri (West Bengal), classrooms & audio booths.',
    defaultSrc: '/images/centre-siliguri.jpg',
  },
  {
    id: 'centre-kathmandu',
    slot: 'centre-kathmandu',
    name: 'Kathmandu Admissions & Orientation Desk',
    category: 'Centres & Facilities',
    page: 'Physical Centres',
    description: 'Nepal admissions guidance office & document verification centre.',
    defaultSrc: '/images/centre-kathmandu.jpg',
  },

  // --- GUIDES & BLOG PAGE ---
  {
    id: 'blog-defizitbescheid',
    slot: 'blog-defizitbescheid',
    name: 'Defizitbescheid Nursing Guide Thumbnail',
    category: 'Articles & Guides',
    page: 'Guides & Blog',
    description: 'Featured visual for German nursing recognition & B2 medical requirements.',
    defaultSrc: '/images/blog-defizitbescheid.jpg',
  },
  {
    id: 'blog-section-16a',
    slot: 'blog-section-16a',
    name: 'Section 16a Residence Act Visual',
    category: 'Articles & Guides',
    page: 'Guides & Blog',
    description: 'Official German Embassy visa requirements for dual apprenticeships.',
    defaultSrc: '/images/blog-section-16a.jpg',
  },
  {
    id: 'blog-japan-ssw',
    slot: 'blog-japan-ssw',
    name: 'Japan SSW Category 1 Visual',
    category: 'Articles & Guides',
    page: 'Guides & Blog',
    description: 'JFT-Basic and Prometric skills evaluation overview visual.',
    defaultSrc: '/images/blog-japan-ssw.jpg',
  },
  {
    id: 'blog-goethe-b1',
    slot: 'blog-goethe-b1',
    name: 'Goethe B1 Modular Strategy Visual',
    category: 'Articles & Guides',
    page: 'Guides & Blog',
    description: 'Study methodology and scoring blueprint for Goethe-Zertifikat B1.',
    defaultSrc: '/images/blog-goethe-b1.jpg',
  },
];

export const getCustomCreatedSlots = (): PhotoSlotItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('hsa_custom_page_slots');
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    return [];
  }
  return [];
};

export const addCustomPhotoSlot = (item: PhotoSlotItem) => {
  if (typeof window === 'undefined') return;
  try {
    const existing = getCustomCreatedSlots();
    const updated = [...existing.filter((s) => s.slot !== item.slot), item];
    localStorage.setItem('hsa_custom_page_slots', JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('hsa-photo-updated', { detail: { slot: item.slot } }));
  } catch (e) {
    console.error('Failed to add custom slot', e);
  }
};

export const getAllPhotoSlots = (): PhotoSlotItem[] => {
  const customSlots = getCustomCreatedSlots();
  return [...DEFAULT_PHOTO_SLOTS_CATALOG, ...customSlots];
};

export const getStorageKeyForSlot = (slot: string): string => {
  if (slot === 'hero-classroom') return 'hsa_custom_hero_classroom_photo';
  if (slot === 'student-06' || slot === 'tenzing' || slot === 'hero-tile-2') return 'hsa_custom_tenzing_photo';
  return `hsa_custom_photo_${slot}`;
};

export const getCustomPhoto = (slot: string): string | null => {
  if (typeof window === 'undefined') return null;
  try {
    const key = getStorageKeyForSlot(slot);
    const val = localStorage.getItem(key);
    if (val && (val.startsWith('data:image') || val.startsWith('/images/'))) {
      return val;
    }
    const genericKey = `hsa_custom_photo_${slot}`;
    const genericVal = localStorage.getItem(genericKey);
    if (genericVal && (genericVal.startsWith('data:image') || genericVal.startsWith('/images/'))) {
      return genericVal;
    }
  } catch {
    return null;
  }
  return null;
};

export const compressAndStorePhoto = (slot: string, file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (!dataUrl) {
        reject(new Error('Empty file content'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file format'));
      img.onload = () => {
        const maxDim = 1280;
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          saveToStorage(slot, dataUrl);
          resolve(dataUrl);
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
        saveToStorage(slot, compressedDataUrl);
        resolve(compressedDataUrl);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
};

const saveToStorage = (slot: string, dataUrl: string) => {
  const primaryKey = getStorageKeyForSlot(slot);
  try {
    localStorage.setItem(primaryKey, dataUrl);
    localStorage.setItem(`hsa_custom_photo_${slot}`, dataUrl);
  } catch (err) {
    console.warn('LocalStorage quota limit reached, attempting cleanup of old photos', err);
    try {
      localStorage.setItem(primaryKey, dataUrl);
    } catch {
      // ignore
    }
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('hsa-photo-updated', {
        detail: { slot, src: dataUrl },
      })
    );
  }
};

export const removeCustomPhoto = (slot: string) => {
  if (typeof window === 'undefined') return;
  const primaryKey = getStorageKeyForSlot(slot);
  try {
    localStorage.removeItem(primaryKey);
    localStorage.removeItem(`hsa_custom_photo_${slot}`);
  } catch {
    // ignore
  }

  window.dispatchEvent(
    new CustomEvent('hsa-photo-updated', {
      detail: { slot, src: null },
    })
  );
};

export const resetAllCustomPhotos = () => {
  if (typeof window === 'undefined') return;
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith('hsa_custom_') || key.startsWith('hsa_custom_photo_'))) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  } catch {
    // ignore
  }

  window.dispatchEvent(new CustomEvent('hsa-all-photos-reset'));
};
