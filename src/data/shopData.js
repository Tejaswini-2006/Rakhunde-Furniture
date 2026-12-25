/**
 * SINGLE SOURCE OF TRUTH
 * All shop details, Marathi & English text, product listings, 3D showroom
 * presets, finishes, gallery placeholders, and WhatsApp message templates live
 * here for easy editing.
 *
 * NOTE: Keep factual accuracy — do not add invented prices, reviews,
 * years of experience, or awards.
 */

export const SHOP_INFO = {
  name: {
    mr: 'राखुंडे फर्निचर, अ‍ॅल्युमिनीयम अ‍ॅन्ड ग्लास हाऊस',
    en: 'Rakhunde Furniture, Aluminium & Glass House',
  },
  shortName: {
    mr: 'राखुंडे फर्निचर',
    en: 'Rakhunde Furniture',
  },
  subtitle: {
    mr: 'अ‍ॅल्युमिनीयम अ‍ॅन्ड ग्लास हाऊस',
    en: 'Aluminium & Glass House',
  },
  proprietorLabel: {
    mr: 'प्रोप्रायटर',
    en: 'Proprietor',
  },
  proprietor: {
    mr: 'प्रो. विठ्ठल राखुंडे',
    en: 'Vitthal Rakhunde',
  },
  phones: [
    { display: '9922603343', tel: '+919922603343', primary: true },
    { display: '8308340431', tel: '+918308340431', primary: false },
    { display: '9511211410', tel: '+919511211410', primary: false },
  ],
  whatsappNumber: '919922603343',
  whatsappDisplay: '+91 9922603343',
  address: {
    mr: 'जैन ले-आऊट, विवेकानंद महाविद्यालय समोर, वार्ड क्र. ६, वणी, जि. यवतमाळ',
    en: 'Jain Layout, opposite Vivekanand College, Ward No. 6, Wani, Dist. Yavatmal, Maharashtra',
  },
  googleMapsUrl: 'https://maps.app.goo.gl/BqgTaBzph6vG5dhbA',
};

export const UI_TEXT = {
  langToggle: {
    toEn: 'EN',
    toMr: 'मराठी',
    ariaToEn: 'Switch language to English',
    ariaToMr: 'भाषा मराठीमध्ये बदला',
  },
  nav: {
    home: { mr: 'मुख्य', en: 'Home' },
    showroom: { mr: '3D शोरूम', en: '3D Showroom' },
    products: { mr: 'उत्पादने', en: 'Products' },
    gallery: { mr: 'गॅलरी', en: 'Gallery' },
    about: { mr: 'आमच्याबद्दल', en: 'About' },
    contact: { mr: 'संपर्क', en: 'Contact' },
    menuOpen: { mr: 'मेनू उघडा', en: 'Open menu' },
    menuClose: { mr: 'मेनू बंद करा', en: 'Close menu' },
  },
  hero: {
    badge: {
      mr: 'वणी, जि. यवतमाळ',
      en: 'Wani, Dist. Yavatmal',
    },
    tagline: {
      mr: 'घर, किचन व ऑफिससाठी दर्जेदार लाकडी फर्निचर, डोमल व अ‍ॅल्युमिनीयम खिडक्या, दारे आणि डिझाईन काचेचे कामे.',
      en: 'Quality wooden furniture, Domal & aluminium windows, doors, and designer glass work for homes, kitchens, and offices.',
    },
    ctaShowroom: {
      mr: '3D शोरूम पहा',
      en: 'Explore 3D Showroom',
    },
    ctaWhatsapp: {
      mr: 'WhatsApp चौकशी',
      en: 'WhatsApp Enquiry',
    },
    ctaCall: {
      mr: 'आता कॉल करा',
      en: 'Call Now',
    },
    scrollHint: {
      mr: 'खाली स्क्रोल करा',
      en: 'Scroll to explore',
    },
    fallbackBadge: {
      mr: '3D पूर्वावलोकन उपलब्ध नसल्याने स्थिर दृश्य दाखवत आहे',
      en: 'Showing static preview (3D WebGL unavailable on this device)',
    },
  },
  showroom: {
    eyebrow: {
      mr: 'इंटरअ‍ॅक्टिव्ह 3D दृश्य',
      en: 'Interactive 3D View',
    },
    title: {
      mr: '3D शोरूम',
      en: '3D Showroom',
    },
    subtitle: {
      mr: 'कोणतेही उत्पादन निवडा, बोटाने फिरवून व झूम करून पहा आणि लाकडाचा रंग किंवा अ‍ॅल्युमिनीयम फिनिश बदला. दारे व खिडक्या टॅप करून उघडा व बंद करा.',
      en: 'Pick any item, drag to rotate and pinch to zoom, and switch wood colour or aluminium finish. Tap doors and windows to open and close them.',
    },
    selectProductLabel: {
      mr: 'उत्पादन निवडा',
      en: 'Choose Product',
    },
    woodFinishLabel: {
      mr: 'लाकडाचा रंग',
      en: 'Wood Colour',
    },
    aluminiumFinishLabel: {
      mr: 'अ‍ॅल्युमिनीयम फिनिश',
      en: 'Aluminium Finish',
    },
    fabricFinishLabel: {
      mr: 'कापड / कुशन रंग',
      en: 'Cushion Fabric',
    },
    openAction: {
      mr: 'उघडा',
      en: 'Open',
    },
    closeAction: {
      mr: 'बंद करा',
      en: 'Close',
    },
    tapHintDoor: {
      mr: 'टॅप करून दार/खिडकी उघडा किंवा बंद करा',
      en: 'Tap the door/window or button to open & close',
    },
    dragHint: {
      mr: 'फिरवण्यासाठी ड्रॅग करा • झूम करा',
      en: 'Drag to rotate • Pinch/scroll to zoom',
    },
    resetView: {
      mr: 'पुन्हा सेट करा',
      en: 'Reset View',
    },
    enquireSelected: {
      mr: 'या उत्पादनाची WhatsApp चौकशी',
      en: 'Enquire About This on WhatsApp',
    },
    loading3d: {
      mr: '3D मॉडेल लोड होत आहे…',
      en: 'Loading 3D model…',
    },
    stateOpen: {
      mr: 'सध्या: उघडे',
      en: 'State: Open',
    },
    stateClosed: {
      mr: 'सध्या: बंद',
      en: 'State: Closed',
    },
  },
  products: {
    eyebrow: {
      mr: 'आमची कामे व सेवा',
      en: 'What We Craft & Supply',
    },
    title: {
      mr: 'उत्पादने',
      en: 'Products',
    },
    subtitle: {
      mr: 'आपल्या आवडीनुसार श्रेणी निवडा. कोणत्याही उत्पादनाची माहिती किंवा ऑर्डरसाठी थेट WhatsApp वर संपर्क साधा.',
      en: 'Filter by category below. Select any item to preview in 3D or enquire directly on WhatsApp.',
    },
    filterAll: {
      mr: 'सर्व',
      en: 'All',
    },
    preview3dBtn: {
      mr: '3D मध्ये पहा',
      en: 'View in 3D',
    },
    enquireBtn: {
      mr: 'चौकशी करा',
      en: 'Enquire',
    },
    selectedBadge: {
      mr: 'निवडलेले',
      en: 'Selected',
    },
  },
  gallery: {
    eyebrow: {
      mr: 'प्रत्यक्ष कामाचे नमुने',
      en: 'Our Work Showcase',
    },
    title: {
      mr: 'वर्क गॅलरी',
      en: 'Work Gallery',
    },
    subtitle: {
      mr: 'खालील जागी दुकानातील प्रत्यक्ष कामाचे फोटो दिसतील. फोटो पाहण्यासाठी कोणत्याही कार्डवर टॅप करा.',
      en: 'Real shop work photos go here inside /public/gallery. Tap any card to view in the lightbox.',
    },
    placeholderLabel: {
      mr: 'फोटोची जागा (Placeholder)',
      en: 'Photo Placeholder',
    },
    placeholderHint: {
      mr: 'फोटो जोडण्यासाठी फाइल नाव:',
      en: 'Add real photo as:',
    },
    closeLightbox: {
      mr: 'बंद करा',
      en: 'Close',
    },
    prevPhoto: {
      mr: 'मागील',
      en: 'Previous',
    },
    nextPhoto: {
      mr: 'पुढील',
      en: 'Next',
    },
    enquireThisWork: {
      mr: 'अशा कामाबद्दल चौकशी करा',
      en: 'Enquire About Similar Work',
    },
  },
  about: {
    eyebrow: {
      mr: 'परिचय',
      en: 'About Us',
    },
    title: {
      mr: 'आमच्याबद्दल',
      en: 'About the Shop',
    },
    paragraphs: {
      mr: [
        'राखुंडे फर्निचर, अ‍ॅल्युमिनीयम अ‍ॅन्ड ग्लास हाऊस हे वणी येथील घर, किचन व ऑफिससाठी लागणाऱ्या फर्निचर, अ‍ॅल्युमिनीयम खिडक्या, दारे आणि ग्लास कामांचे विश्वासार्ह केंद्र आहे.',
        'प्रो. विठ्ठल राखुंडे यांच्या मार्गदर्शनाखाली आम्ही तुमच्या जागेच्या मोजमापानुसार आणि आवडीनुसार मजबूत लाकडी फर्निचर, डोमल व अ‍ॅल्युमिनीयम स्लायडिंग खिडक्या, लाकडी, अ‍ॅल्युमिनीयम आणि केमिकल (PVC/WPC) दारे तसेच इचिंग व डिझाईन काचेची कामे करून देतो.',
      ],
      en: [
        'Rakhunde Furniture, Aluminium & Glass House in Wani offers complete solutions for wooden furniture, modular kitchen setups, office & cabin work, aluminium windows, doors, and glass work.',
        'Led by Vitthal Rakhunde, we craft and fit sturdy furniture, Domal and aluminium sliding windows, wooden, aluminium, and chemical (PVC/WPC) doors, along with etching and design glass tailored to your space and preference.',
      ],
    },
    highlights: [
      {
        title: { mr: 'लाकडी व महाराजा फर्निचर', en: 'Wooden & Maharaja Furniture' },
        desc: {
          mr: 'पलंग, सोफा, महाराजा सोफा, डायनिंग टेबल, कपाट, शोकेस व इतर सर्व लाकडी कामे.',
          en: 'Beds, sofas, Maharaja sofas, dining tables, almirahs, showcases, and custom wooden work.',
        },
      },
      {
        title: { mr: 'किचन, ऑफिस व केबिन वर्क', en: 'Kitchen, Office & Cabin Work' },
        desc: {
          mr: 'घरगुती किचन कॅबिनेट, होम फर्निचर, ऑफिस टेबल व केबिन पार्टीशन कामे.',
          en: 'Kitchen furniture, home interiors, office desks, and complete cabin work.',
        },
      },
      {
        title: { mr: 'डोमल खिडक्या व विविध दारे', en: 'Domal Windows & Doors' },
        desc: {
          mr: 'डोमल आणि अ‍ॅल्युमिनीयम खिडक्या तसेच लाकडी, अ‍ॅल्युमिनीयम व केमिकल (PVC/WPC) दारे.',
          en: 'Domal & aluminium windows, plus wooden, aluminium, and chemical (PVC/WPC) doors.',
        },
      },
      {
        title: { mr: 'ग्लास सप्लाय व इचिंग डिझाईन', en: 'Glass Supply & Etching' },
        desc: {
          mr: 'काच सप्लाय, इचिंग डिझाईन्स आणि आकर्षक डिझाईन ग्लास कामे.',
          en: 'Glass supply, custom etching designs, and decorative design glass work.',
        },
      },
    ],
  },
  contact: {
    eyebrow: {
      mr: 'थेट संपर्क साधा',
      en: 'Get in Touch',
    },
    title: {
      mr: 'संपर्क',
      en: 'Contact',
    },
    subtitle: {
      mr: 'मोजमाप, डिझाईन किंवा चौकशीसाठी खालील नंबरवर कॉल करा किंवा थेट WhatsApp मेसेज पाठवा.',
      en: 'Call any of our numbers or send a WhatsApp enquiry with your selected product for quick assistance.',
    },
    callHeading: {
      mr: 'कॉल करा (टॅप करून डायल करा)',
      en: 'Tap to Call',
    },
    primaryTag: {
      mr: 'मुख्य नंबर / WhatsApp',
      en: 'Primary / WhatsApp',
    },
    whatsappHeading: {
      mr: 'WhatsApp चौकशी',
      en: 'WhatsApp Enquiry',
    },
    selectedProductLabel: {
      mr: 'निवडलेले उत्पादन / काम',
      en: 'Selected Product / Work',
    },
    noProductOption: {
      mr: 'सामान्य चौकशी (General Enquiry)',
      en: 'General Enquiry',
    },
    whatsappBtn: {
      mr: 'WhatsApp वर मेसेज पाठवा',
      en: 'Send WhatsApp Enquiry',
    },
    whatsappPreviewLabel: {
      mr: 'तयार होणारा मेसेज:',
      en: 'Prefilled message:',
    },
    addressHeading: {
      mr: 'दुकानाचा पत्ता',
      en: 'Shop Address',
    },
    openMapsBtn: {
      mr: 'Google Maps वर मार्ग पहा',
      en: 'Open in Google Maps',
    },
  },
  footer: {
    quickLinks: { mr: 'द्रुत दुवे', en: 'Quick Links' },
    copyright: {
      mr: 'सर्व हक्क राखीव.',
      en: 'All rights reserved.',
    },
    whatsappFloatAria: {
      mr: 'WhatsApp वर संपर्क साधा',
      en: 'Contact on WhatsApp',
    },
    heroFallbackAlt: {
      mr: 'राखुंडे फर्निचर शोरूम दृश्य',
      en: 'Rakhunde Furniture showroom illustration',
    },
  },
};

export const WHATSAPP_TEMPLATES = {
  mr: (productName) =>
    productName
      ? `नमस्कार विठ्ठलजी, मला "${productName}" बद्दल माहिती व चौकशी करायची आहे. — राखुंडे फर्निचर, वणी`
      : 'नमस्कार विठ्ठलजी, मला फर्निचर / अ‍ॅल्युमिनीयम / ग्लास कामाबद्दल माहिती व चौकशी करायची आहे.',
  en: (productName) =>
    productName
      ? `Hello Vitthal ji, I would like to enquire about "${productName}" at Rakhunde Furniture, Wani.`
      : 'Hello Vitthal ji, I would like to enquire about furniture, aluminium, or glass work at Rakhunde Furniture, Wani.',
};

export function buildWhatsAppUrl(lang, productName) {
  const text = WHATSAPP_TEMPLATES[lang](productName || '');
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Finish presets for the interactive 3D showroom */
export const WOOD_FINISHES = [
  { id: 'teak', color: '#8C5226', grainDark: '#5A3012', grainLight: '#AE703A', name: { mr: 'सागवान (Teak)', en: 'Teak' } },
  { id: 'walnut', color: '#5A3825', grainDark: '#362013', grainLight: '#7A4F36', name: { mr: 'अक्रोड (Walnut)', en: 'Walnut' } },
  { id: 'rosewood', color: '#5C1E1C', grainDark: '#340E0D', grainLight: '#7E2E2B', name: { mr: 'शिसम (Rosewood)', en: 'Rosewood' } },
  { id: 'honey', color: '#B57A3C', grainDark: '#825220', grainLight: '#D09958', name: { mr: 'हनी ओक', en: 'Honey Oak' } },
  { id: 'mahogany', color: '#6E261C', grainDark: '#42130D', grainLight: '#91382B', name: { mr: 'महोगनी', en: 'Mahogany' } },
  { id: 'ivory', color: '#E8DFCF', grainDark: '#CFC2AC', grainLight: '#F4EFE4', name: { mr: 'क्रीम WPC', en: 'Cream WPC' } },
];

export const ALUMINIUM_FINISHES = [
  { id: 'champagne', color: '#C5AE82', metalness: 0.78, roughness: 0.28, name: { mr: 'शॅम्पेन गोल्ड', en: 'Champagne Gold' } },
  { id: 'silver', color: '#CFD5DC', metalness: 0.85, roughness: 0.24, name: { mr: 'सिल्व्हर', en: 'Silver Anodized' } },
  { id: 'matte-black', color: '#282A2E', metalness: 0.62, roughness: 0.42, name: { mr: 'मॅट ब्लॅक', en: 'Matte Black' } },
  { id: 'bronze', color: '#5A4332', metalness: 0.75, roughness: 0.34, name: { mr: 'ब्रॉन्झ', en: 'Bronze' } },
  { id: 'ivory-alu', color: '#EFECE6', metalness: 0.35, roughness: 0.36, name: { mr: 'आयव्हरी व्हाईट', en: 'Ivory White' } },
];

export const FABRIC_FINISHES = [
  { id: 'maroon', color: '#7A111B', accent: '#E0AC28', name: { mr: 'महरून मखमल', en: 'Maroon Velvet' } },
  { id: 'crimson', color: '#9E1B24', accent: '#F2CA52', name: { mr: 'गडद लाल', en: 'Deep Red' } },
  { id: 'gold', color: '#B5831B', accent: '#4D0A14', name: { mr: 'गोल्डन', en: 'Royal Gold' } },
  { id: 'cream', color: '#E7DAC0', accent: '#8B151B', name: { mr: 'क्रीम', en: 'Warm Cream' } },
];

/** Product Categories */
export const CATEGORIES = [
  { id: 'all', name: { mr: 'सर्व', en: 'All' } },
  { id: 'wooden', name: { mr: 'लाकडी फर्निचर', en: 'Wooden Furniture' } },
  { id: 'interior', name: { mr: 'किचन व ऑफिस', en: 'Kitchen & Office' } },
  { id: 'windows', name: { mr: 'खिडक्या', en: 'Windows' } },
  { id: 'doors', name: { mr: 'दारे', en: 'Doors' } },
  { id: 'glass', name: { mr: 'ग्लास व इचिंग', en: 'Glass & Etching' } },
];

/** 3D Showroom selectable models */
export const SHOWROOM_ITEMS = [
  {
    id: 'maharaja-sofa',
    name: { mr: 'महाराजा सोफा', en: 'Maharaja Sofa' },
    desc: {
      mr: 'नक्षीकाम केलेली लाकडी फ्रेम, सोन्याचे कोरीव काम व मखमली कुशन.',
      en: 'Carved wooden frame with golden crest detailing and velvet cushions.',
    },
    supportsWood: true,
    supportsAluminium: false,
    supportsFabric: true,
    interactiveOpen: false,
    cameraPos: [2.8, 1.8, 3.6],
    target: [0, 0.55, 0],
  },
  {
    id: 'dining-table',
    name: { mr: 'डायनिंग टेबल', en: 'Dining Table' },
    desc: {
      mr: 'मजबूत लाकडी टॉप आणि मॅचिंग कुशन खुर्च्यांचा सेट.',
      en: 'Sturdy wooden tabletop with matching cushioned dining chairs.',
    },
    supportsWood: true,
    supportsAluminium: false,
    supportsFabric: true,
    interactiveOpen: false,
    cameraPos: [3.2, 2.1, 3.4],
    target: [0, 0.5, 0],
  },
  {
    id: 'bed',
    name: { mr: 'लाकडी पलंग (बेड)', en: 'Wooden Bed' },
    desc: {
      mr: 'उंच हेडबोर्ड, गोल्डन इनले पट्टी व आरामदायी रचना.',
      en: 'Tall panelled headboard with gold inlay strip and solid frame.',
    },
    supportsWood: true,
    supportsAluminium: false,
    supportsFabric: true,
    interactiveOpen: false,
    cameraPos: [3.1, 2.1, 3.5],
    target: [0, 0.45, 0],
  },
  {
    id: 'almirah',
    name: { mr: 'कपाट (अल्मिरा)', en: 'Almirah' },
    desc: {
      mr: 'दोन दरवाज्यांचे मजबूत कपाट — आतील कप्पे पाहण्यासाठी टॅप करून उघडा.',
      en: 'Double-door wooden wardrobe — tap to open and inspect shelves inside.',
    },
    supportsWood: true,
    supportsAluminium: false,
    supportsFabric: false,
    interactiveOpen: true,
    cameraPos: [2.6, 1.9, 3.6],
    target: [0, 1.0, 0],
  },
  {
    id: 'showcase',
    name: { mr: 'शोकेस', en: 'Showcase' },
    desc: {
      mr: 'वरच्या भागात काचेचे दार व खालील भागात लाकडी ड्रॉवर्स — टॅप करून उघडा.',
      en: 'Glass-front display unit with lower wooden drawers — tap to open.',
    },
    supportsWood: true,
    supportsAluminium: false,
    supportsFabric: false,
    interactiveOpen: true,
    cameraPos: [2.6, 1.9, 3.6],
    target: [0, 1.0, 0],
  },
  {
    id: 'domal-window',
    name: { mr: 'डोमल स्लायडिंग खिडकी', en: 'Domal Sliding Window' },
    desc: {
      mr: 'हेवी-ड्युटी अ‍ॅल्युमिनीयम सेक्शन आणि गुळगुळीत स्लायडिंग पॅनल — टॅप करून उघडा.',
      en: 'Heavy-duty extruded frame with smooth sliding glass sashes — tap to slide.',
    },
    supportsWood: false,
    supportsAluminium: true,
    supportsFabric: false,
    interactiveOpen: true,
    cameraPos: [2.1, 1.6, 3.4],
    target: [0, 1.05, 0],
  },
  {
    id: 'alu-window',
    name: { mr: 'अ‍ॅल्युमिनीयम खिडकी', en: 'Aluminium Window' },
    desc: {
      mr: 'स्वच्छ लूक, मजबूत ट्रॅक व टिकाऊ ग्लास खिडकी — टॅप करून स्लाईड करा.',
      en: 'Clean two-track aluminium sliding window — tap to slide open or closed.',
    },
    supportsWood: false,
    supportsAluminium: true,
    supportsFabric: false,
    interactiveOpen: true,
    cameraPos: [2.1, 1.6, 3.4],
    target: [0, 1.05, 0],
  },
  {
    id: 'wooden-door',
    name: { mr: 'लाकडी दार', en: 'Wooden Door' },
    desc: {
      mr: 'पॅनेल डिझाईनचे मजबूत लाकडी दार व ब्रास हँडल — टॅप करून उघडा.',
      en: 'Panelled solid-look wooden door with brass handle — tap to swing open.',
    },
    supportsWood: true,
    supportsAluminium: false,
    supportsFabric: false,
    interactiveOpen: true,
    cameraPos: [2.1, 1.5, 3.4],
    target: [0, 1.08, 0],
  },
  {
    id: 'alu-glass-door',
    name: { mr: 'अ‍ॅल्युमिनीयम ग्लास दार', en: 'Aluminium Glass Door' },
    desc: {
      mr: 'फ्रोस्टेड पट्टी व अ‍ॅल्युमिनीयम फ्रेमचे आधुनिक दार — टॅप करून उघडा.',
      en: 'Slim aluminium-framed glass door with frosted band — tap to swing open.',
    },
    supportsWood: false,
    supportsAluminium: true,
    supportsFabric: false,
    interactiveOpen: true,
    cameraPos: [2.1, 1.5, 3.4],
    target: [0, 1.08, 0],
  },
  {
    id: 'pvc-door',
    name: { mr: 'केमिकल (PVC/WPC) दार', en: 'Chemical (PVC/WPC) Door' },
    desc: {
      mr: 'वॉटरप्रूफ आणि टिकाऊ PVC/WPC पॅनेल दार — टॅप करून उघडा.',
      en: 'Moisture-resistant composite PVC/WPC door with groove detailing — tap to open.',
    },
    supportsWood: true,
    supportsAluminium: false,
    supportsFabric: false,
    interactiveOpen: true,
    cameraPos: [2.1, 1.5, 3.4],
    target: [0, 1.08, 0],
  },
  {
    id: 'etched-glass',
    name: { mr: 'इचिंग व डिझाईन काच', en: 'Etched Design Glass' },
    desc: {
      mr: 'नाजूक नक्षीकाम व फ्रॉस्टेड पॅटर्न असलेली सजावटीची काच.',
      en: 'Decorative framed glass panel featuring fine frosted floral etching.',
    },
    supportsWood: false,
    supportsAluminium: true,
    supportsFabric: false,
    interactiveOpen: false,
    cameraPos: [1.8, 1.45, 3.2],
    target: [0, 1.05, 0],
  },
];

/** Complete Products Catalog (strictly matching user request) */
export const PRODUCTS = [
  // Wooden
  {
    id: 'p-bed',
    category: 'wooden',
    showroomId: 'bed',
    name: { mr: 'लाकडी पलंग (बेड)', en: 'Wooden Beds' },
    desc: {
      mr: 'सिंगल, डबल आणि बॉक्स स्टोरेजसह मजबूत लाकडी पलंग.',
      en: 'Strong single, double, and storage wooden beds crafted to order.',
    },
    tags: { mr: ['बेड', 'लाकडी काम'], en: ['Beds', 'Wooden'] },
  },
  {
    id: 'p-sofa',
    category: 'wooden',
    showroomId: 'maharaja-sofa',
    name: { mr: 'सोफा सेट', en: 'Sofas' },
    desc: {
      mr: 'घरासाठी आरामदायी व आकर्षक डिझाईनचे लाकडी सोफा सेट.',
      en: 'Comfortable and stylish wooden sofa sets for living rooms.',
    },
    tags: { mr: ['सोफा', 'लिव्हिंग रूम'], en: ['Living Room', 'Wooden'] },
  },
  {
    id: 'p-maharaja',
    category: 'wooden',
    showroomId: 'maharaja-sofa',
    name: { mr: 'महाराजा सोफा', en: 'Maharaja Sofa' },
    desc: {
      mr: 'खास कोरीव काम, मखमली कुशन आणि रॉयल फिनिशचा महाराजा सोफा.',
      en: 'Ornate carved Maharaja sofa with royal gold highlights and plush upholstery.',
    },
    tags: { mr: ['रॉयल कोरीव काम', 'विशेष'], en: ['Carved', 'Royal'] },
  },
  {
    id: 'p-dining',
    category: 'wooden',
    showroomId: 'dining-table',
    name: { mr: 'डायनिंग टेबल', en: 'Dining Table' },
    desc: {
      mr: 'कुटुंबासाठी मजबूत लाकडी डायनिंग टेबल आणि आरामदायी खुर्च्या.',
      en: 'Durable family dining tables paired with matching upholstered chairs.',
    },
    tags: { mr: ['डायनिंग', 'खुर्च्या'], en: ['Dining', 'Set'] },
  },
  {
    id: 'p-almirah',
    category: 'wooden',
    showroomId: 'almirah',
    name: { mr: 'कपाट (अल्मिरा)', en: 'Almirah' },
    desc: {
      mr: 'आतील सुव्यवस्थित कप्पे व मजबूत लॉकिंगसह लाकडी कपाटे.',
      en: 'Spacious wooden wardrobes with organized shelving and sturdy hardware.',
    },
    tags: { mr: ['स्टोरेज', 'बेडरूम'], en: ['Storage', 'Bedroom'] },
  },
  {
    id: 'p-showcase',
    category: 'wooden',
    showroomId: 'showcase',
    name: { mr: 'शोकेस', en: 'Showcase' },
    desc: {
      mr: 'काचेचे दरवाजे व खाली ड्रॉवर्स असलेले आकर्षक हॉल शोकेस.',
      en: 'Glass-front display showcases with drawers for living rooms.',
    },
    tags: { mr: ['डिस्प्ले', 'हॉल'], en: ['Display', 'Hall'] },
  },
  {
    id: 'p-other-wood',
    category: 'wooden',
    showroomId: null,
    name: { mr: 'इतर सर्व लाकडी कामे', en: 'All Other Wooden Work' },
    desc: {
      mr: 'टीव्ही युनिट, देवघर, ड्रेसिंग टेबल, स्टडी टेबल व कस्टम कारपेंटरी कामे.',
      en: 'TV units, pooja mandir, dressing tables, study tables, and custom carpentry.',
    },
    tags: { mr: ['कस्टम काम', 'लाकडी'], en: ['Custom', 'Carpentry'] },
  },
  // Kitchen, Home & Office, Cabin
  {
    id: 'p-kitchen',
    category: 'interior',
    showroomId: null,
    name: { mr: 'किचन फर्निचर', en: 'Kitchen Furniture' },
    desc: {
      mr: 'तुमच्या किचनच्या मोजमापानुसार कॅबिनेट, ट्रॉली व स्टोरेज व्यवस्था.',
      en: 'Custom-measured kitchen cabinets, storage units, and utility furniture.',
    },
    tags: { mr: ['किचन', 'स्टोरेज'], en: ['Kitchen', 'Modular'] },
  },
  {
    id: 'p-home-office',
    category: 'interior',
    showroomId: 'dining-table',
    name: { mr: 'होम आणि ऑफिस फर्निचर', en: 'Home & Office Furniture' },
    desc: {
      mr: 'घरासाठी व कार्यालयासाठी टेबल, खुर्च्या, फाईल रॅक व वर्कस्टेशन्स.',
      en: 'Desks, workstations, storage racks, and complete home & office setups.',
    },
    tags: { mr: ['होम', 'ऑफिस'], en: ['Home', 'Office'] },
  },
  {
    id: 'p-cabin',
    category: 'interior',
    showroomId: 'alu-glass-door',
    name: { mr: 'केबिन वर्क', en: 'Cabin Work' },
    desc: {
      mr: 'अ‍ॅल्युमिनीयम व ग्लास पार्टीशनसह ऑफिस केबिन आणि शॉप काउंटर कामे.',
      en: 'Aluminium & glass office cabins, partitions, and commercial interiors.',
    },
    tags: { mr: ['केबिन', 'पार्टीशन'], en: ['Cabin', 'Partition'] },
  },
  // Windows
  {
    id: 'p-domal',
    category: 'windows',
    showroomId: 'domal-window',
    name: { mr: 'डोमल खिडक्या', en: 'Domal Windows' },
    desc: {
      mr: 'मजबूत डोमल सेक्शन, स्मूद स्लायडिंग ट्रॅक आणि उत्कृष्ट फिनिशिंग.',
      en: 'Heavy-section Domal sliding windows built for smooth movement and durability.',
    },
    tags: { mr: ['डोमल', 'स्लायडिंग'], en: ['Domal', 'Sliding'] },
  },
  {
    id: 'p-alu-win',
    category: 'windows',
    showroomId: 'alu-window',
    name: { mr: 'अ‍ॅल्युमिनीयम खिडक्या', en: 'Aluminium Windows' },
    desc: {
      mr: 'टू-ट्रॅक, थ्री-ट्रॅक आणि मॉस्किटो नेट पर्यायांसह अ‍ॅल्युमिनीयम खिडक्या.',
      en: 'Powder-coated and anodized aluminium windows in multiple finishes.',
    },
    tags: { mr: ['अ‍ॅल्युमिनीयम', 'ट्रॅक'], en: ['Aluminium', 'Track'] },
  },
  // Doors
  {
    id: 'p-wood-door',
    category: 'doors',
    showroomId: 'wooden-door',
    name: { mr: 'लाकडी दारे', en: 'Wooden Doors' },
    desc: {
      mr: 'मुख्य दरवाजे व खोल्यांसाठी आकर्षक पॅनेल डिझाईनची मजबूत लाकडी दारे.',
      en: 'Sturdy panelled wooden doors for main entrances and interior rooms.',
    },
    tags: { mr: ['मुख्य दार', 'पॅनेल'], en: ['Main Door', 'Panel'] },
  },
  {
    id: 'p-alu-door',
    category: 'doors',
    showroomId: 'alu-glass-door',
    name: { mr: 'अ‍ॅल्युमिनीयम दारे', en: 'Aluminium Doors' },
    desc: {
      mr: 'दुकान, ऑफिस आणि बाथरूमसाठी हलकी, मजबूत व गंज-मुक्त अ‍ॅल्युमिनीयम दारे.',
      en: 'Rust-resistant aluminium doors ideal for shops, offices, and homes.',
    },
    tags: { mr: ['ग्लास फ्रेम', 'मजबूत'], en: ['Glass Frame', 'Durable'] },
  },
  {
    id: 'p-pvc-door',
    category: 'doors',
    showroomId: 'pvc-door',
    name: { mr: 'केमिकल (PVC/WPC) दारे', en: 'Chemical (PVC/WPC) Doors' },
    desc: {
      mr: 'बाथरूम व ओलाव्याच्या जागेसाठी वॉटरप्रूफ आणि टिकाऊ PVC/WPC दारे.',
      en: 'Water-resistant chemical (PVC/WPC) doors suited for bathrooms and damp areas.',
    },
    tags: { mr: ['वॉटरप्रूफ', 'PVC/WPC'], en: ['Waterproof', 'PVC/WPC'] },
  },
  // Glass
  {
    id: 'p-glass-supply',
    category: 'glass',
    showroomId: 'alu-glass-door',
    name: { mr: 'ग्लास सप्लाय', en: 'Glass Supply' },
    desc: {
      mr: 'खिडक्या, दारे, टेबल टॉप व शॉप फ्रंटसाठी विविध प्रकारच्या काचेचा सप्लाय.',
      en: 'Supply and fitting of glass for windows, doors, tabletops, and storefronts.',
    },
    tags: { mr: ['क्लियर काच', 'फिटिंग'], en: ['Clear Glass', 'Fitting'] },
  },
  {
    id: 'p-etching',
    category: 'glass',
    showroomId: 'etched-glass',
    name: { mr: 'इचिंग डिझाईन्स', en: 'Etching Designs' },
    desc: {
      mr: 'मुख्य दार, खिडकी व देवघरासाठी कलात्मक फ्रॉस्टेड इचिंग डिझाईन्स.',
      en: 'Artistic frosted etching patterns for main doors, partitions, and interiors.',
    },
    tags: { mr: ['इचिंग', 'फ्रॉस्टेड'], en: ['Etching', 'Frosted'] },
  },
  {
    id: 'p-design-glass',
    category: 'glass',
    showroomId: 'etched-glass',
    name: { mr: 'डिझाईन ग्लास', en: 'Design Glass' },
    desc: {
      mr: 'घर व ऑफिसला आधुनिक रूप देणारे आकर्षक रंगीत व टेक्स्चर डिझाईन ग्लास.',
      en: 'Decorative textured and patterned design glass for modern spaces.',
    },
    tags: { mr: ['डेकोरेटिव्ह', 'डिझाईन'], en: ['Decorative', 'Modern'] },
  },
];

/**
 * Work Gallery placeholders.
 * Place matching real image files inside /public/gallery/ to replace these automatically.
 */
export const GALLERY_ITEMS = [
  {
    id: 'g-1',
    file: 'maharaja-sofa.jpg',
    src: '/gallery/maharaja-sofa.jpg',
    category: 'wooden',
    title: { mr: 'महाराजा सोफा सेट', en: 'Maharaja Sofa Set' },
    caption: { mr: 'कोरीव लाकडी काम व मखमली फिनिश', en: 'Carved wooden frame with velvet finish' },
  },
  {
    id: 'g-2',
    file: 'wooden-bed.jpg',
    src: '/gallery/wooden-bed.jpg',
    category: 'wooden',
    title: { mr: 'लाकडी डबल पलंग', en: 'Wooden Double Bed' },
    caption: { mr: 'आकर्षक हेडबोर्ड व मजबूत रचना', en: 'Stylish headboard and solid structure' },
  },
  {
    id: 'g-3',
    file: 'dining-table.jpg',
    src: '/gallery/dining-table.jpg',
    category: 'wooden',
    title: { mr: 'डायनिंग टेबल सेट', en: 'Dining Table Set' },
    caption: { mr: 'लाकडी टेबल आणि मॅचिंग खुर्च्या', en: 'Wooden table with matching chairs' },
  },
  {
    id: 'g-4',
    file: 'almirah-showcase.jpg',
    src: '/gallery/almirah-showcase.jpg',
    category: 'wooden',
    title: { mr: 'कपाट आणि शोकेस', en: 'Almirah & Showcase' },
    caption: { mr: 'घरासाठी आकर्षक स्टोरेज फर्निचर', en: 'Custom home storage furniture' },
  },
  {
    id: 'g-5',
    file: 'modular-kitchen.jpg',
    src: '/gallery/modular-kitchen.jpg',
    category: 'interior',
    title: { mr: 'किचन फर्निचर', en: 'Kitchen Furniture' },
    caption: { mr: 'मोजमापानुसार किचन कॅबिनेट काम', en: 'Made-to-measure kitchen cabinet work' },
  },
  {
    id: 'g-6',
    file: 'office-cabin.jpg',
    src: '/gallery/office-cabin.jpg',
    category: 'interior',
    title: { mr: 'ऑफिस व केबिन वर्क', en: 'Office & Cabin Work' },
    caption: { mr: 'व्यावसायिक केबिन व पार्टीशन', en: 'Commercial cabin and partition work' },
  },
  {
    id: 'g-7',
    file: 'domal-window.jpg',
    src: '/gallery/domal-window.jpg',
    category: 'windows',
    title: { mr: 'डोमल स्लायडिंग खिडकी', en: 'Domal Sliding Window' },
    caption: { mr: 'हेवी सेक्शन स्लायडिंग फिटिंग', en: 'Heavy-section sliding fitting' },
  },
  {
    id: 'g-8',
    file: 'aluminium-window.jpg',
    src: '/gallery/aluminium-window.jpg',
    category: 'windows',
    title: { mr: 'अ‍ॅल्युमिनीयम खिडकी', en: 'Aluminium Window' },
    caption: { mr: 'गुळगुळीत ट्रॅक व मजबूत काच', en: 'Smooth track with durable glazing' },
  },
  {
    id: 'g-9',
    file: 'wooden-door.jpg',
    src: '/gallery/wooden-door.jpg',
    category: 'doors',
    title: { mr: 'लाकडी दार', en: 'Wooden Door' },
    caption: { mr: 'पॅनेल डिझाईनचे मुख्य दार', en: 'Panelled main wooden door' },
  },
  {
    id: 'g-10',
    file: 'pvc-wpc-door.jpg',
    src: '/gallery/pvc-wpc-door.jpg',
    category: 'doors',
    title: { mr: 'केमिकल (PVC/WPC) दार', en: 'Chemical (PVC/WPC) Door' },
    caption: { mr: 'वॉटरप्रूफ आणि टिकाऊ फिनिश', en: 'Water-resistant durable finish' },
  },
  {
    id: 'g-11',
    file: 'aluminium-door.jpg',
    src: '/gallery/aluminium-door.jpg',
    category: 'doors',
    title: { mr: 'अ‍ॅल्युमिनीयम ग्लास दार', en: 'Aluminium Glass Door' },
    caption: { mr: 'ऑफिस व शॉपसाठी आधुनिक दार', en: 'Modern door for offices and shops' },
  },
  {
    id: 'g-12',
    file: 'etched-glass.jpg',
    src: '/gallery/etched-glass.jpg',
    category: 'glass',
    title: { mr: 'इचिंग व डिझाईन काच', en: 'Etched & Design Glass' },
    caption: { mr: 'कलात्मक नक्षीकाम फ्रॉस्टेड काच', en: 'Artistic frosted etched glass' },
  },
];
