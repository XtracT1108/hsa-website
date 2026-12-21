/**
 * Himalayan Synergy Academia (HSA) - Global Configuration
 * All contact endpoints, social links, and external endpoints.
 */

export const SITE_CONFIG = {
  name: 'Himalayan Synergy Academia',
  shortName: 'HSA',
  tagline: 'Based in Siliguri. Skilled for the world.',
  positioning: 'Language is the beginning',
  domain: 'hsacademia.in',
  url: 'https://hsacademia.in',
  legalEntity: 'Himalayan Synergy & Co.',
  
  // Contacts
  primaryPhone: '+91-7076071010',
  primaryPhoneDisplay: '+91 70760 71010',
  whatsappNumber: '+917076071010',
  whatsappDisplay: '+91 70760 71010',
  whatsappUrl: 'https://wa.me/917076071010?text=Hi%20HSA%2C%20I%20would%20like%20to%20learn%20more%20about%20global%20skills%20and%20language%20pathways.',
  secondaryWhatsApp: '+91-9242082657',
  siliguriOfficePhone: '+91-7001639397',
  email: 'info@hsacademia.in',

  // Social Links
  socials: {
    instagram: 'https://instagram.com/hsacademia',
    facebook: 'https://facebook.com/hsacademia',
    youtube: 'https://youtube.com/@hsacademia',
    linkedin: 'https://linkedin.com/company/hsacademia',
  },

  // Form Submission Mock Endpoint
  formEndpoint: 'https://api.hsacademia.in/v1/enquiry',

  // Credentials & Affiliations
  affiliations: {
    igcc: {
      title: 'Indo-German Chamber of Commerce (IGCC)',
      short: 'IGCC / AHK',
      badge: 'Member since 2025 · ID 143835',
      note: 'Registered Member of AHK Deutsch-Indische Handelskammer',
      verificationStatus: 'Verified Member [ID: 143835]',
    },
    nsdc: {
      title: 'National Skill Development Corporation (NSDC)',
      short: 'NSDC Skill India',
      badge: 'TC364522',
      note: 'Skill India Training Partner Accreditation',
      verificationStatus: 'TC364522',
    },
    wbGovt: {
      title: 'Government of West Bengal',
      short: 'Govt. of West Bengal',
      badge: 'GSTIN 19AAQFH0591K1ZT',
      note: 'State Registered Educational Entity',
      verificationStatus: 'GSTIN 19AAQFH0591K1ZT',
    },
    ral: {
      title: 'German RAL Standards',
      short: 'RAL Standards',
      badge: 'We follow German RAL standards.',
      note: 'We follow German RAL standards.',
      verificationStatus: 'German RAL Standards',
    },
    telc: {
      title: 'telc Language Tests partner alignment',
      short: 'telc Language Tests',
      badge: 'Curriculum Aligned',
      note: 'CEFR Standardized European Language Framework',
      verificationStatus: 'CEFR A1-C1',
    },
    furusawa: {
      title: 'Furusawa Language Academy',
      short: 'Furusawa Partner',
      badge: '2,500+ Students Trained',
      note: 'Regional Partner for North Bengal & Sikkim (Japanese & SSW)',
      verificationStatus: 'Official Regional Partner',
    },
  },

  // Office Locations
  offices: {
    siliguri: {
      name: 'Siliguri Headquarters',
      addressLine1: 'Siliguri, West Bengal',
      city: 'Siliguri',
      state: 'West Bengal',
      pin: '734009',
      country: 'India',
      cityOffice: 'Serving North Bengal, Sikkim & North East India',
      hours: 'Mon – Sat: 09:00 AM – 06:30 PM IST',
      mapUrl: 'https://maps.google.com/?q=Siliguri,West+Bengal',
    },
    kathmandu: {
      name: 'Kathmandu Pathway & Advisory Centre',
      addressLine1: 'P+93, Kamaladi Road',
      city: 'Kathmandu',
      pin: '44600',
      country: 'Nepal',
      hours: 'Sun – Fri: 09:30 AM – 06:00 PM NPT',
      mapUrl: 'https://maps.google.com/?q=Kamaladi,Kathmandu,Nepal',
    }
  }
};
