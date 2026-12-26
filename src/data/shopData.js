/**
 * SINGLE SOURCE OF TRUTH
 * All shop details, Marathi & English text, product cards, sample photo credits,
 * WhatsApp message templates, and contact links live here for easy editing.
 *
 * NOTE: Keep factual accuracy — do not add invented prices, reviews,
 * years of experience, or awards.
 */

export const WHATSAPP_NUMBER = '919511211410';

export const SHOP_INFO = {
  name: {
    mr: 'राखुंडे फर्निचर, अ‍ॅल्युमिनियम अ‍ॅन्ड ग्लास हाऊस',
    en: 'Rakhunde Furniture, Aluminium & Glass House, Wani',
  },
  shortName: {
    mr: 'राखुंडे फर्निचर',
    en: 'Rakhunde Furniture',
  },
  proprietor: {
    mr: 'प्रो. विठ्ठल राखुंडे',
    en: 'Vitthal Rakhunde',
  },
  primaryPhone: {
    display: '+91 95112 11410',
    tel: '+919511211410',
  },
  phones: [
    { display: '+91 95112 11410', tel: '+919511211410', primary: true },
    { display: '+91 99226 03343', tel: '+919922603343', primary: false },
    { display: '+91 83083 40431', tel: '+918308340431', primary: false },
  ],
  footerContact: {
    address: {
      mr: 'जैन ले-आऊट, विवेकानंद हायस्कूल समोर, ब्राह्मणी रोड, वणी',
      en: 'Jain Layout, In Front of Vivekanand High School, Brahmani Road, Wani',
    },
  },
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jain+Layout%2C+Brahmani+Road%2C+Wani%2C+Yavatmal',
  heroVideoSrc: '/videos/rakhunde_launch_labels.mp4',
  shopVideoSrc: '/videos/rakhunde_furniture_final.mp4',
};

export const UI_TEXT = {
  nav: {
    menuOpen: 'मेनू उघडा / Open menu',
    menuClose: 'मेनू बंद करा / Close menu',
  },
  hero: {
    heading: 'Rakhunde Furniture',
    subheading: 'Aluminium & Glass House, Wani',
    marathiName: 'राखुंडे फर्निचर, अ‍ॅल्युमिनियम अ‍ॅन्ड ग्लास हाऊस, वणी',
    line: 'Glass work, wooden and aluminium furniture, and wholesale aluminium material',
    ctaCall: 'Call Now',
    ctaProducts: 'Our Products',
  },
  shopVideo: {
    titleMr: 'आमचे काम पहा',
    titleEn: 'See Our Work',
    subtitleMr: 'आमच्या दुकानातील अ‍ॅल्युमिनियम खिडक्या, काच आणि फर्निचर कामाची झलक पहा.',
    unsupported: 'तुमचा ब्राउझर व्हिडिओ प्ले करण्यास समर्थन देत नाही.',
  },
  products: {
    titleMr: 'आमची उत्पादने',
    titleEn: 'Our Products',
    subtitleMr:
      'फोटोवर टॅप करून मोठा फोटो पहा. चौकशीसाठी थेट WhatsApp वर मेसेज पाठवा.',
    subtitleEn:
      'Tap any photo to view full screen, or tap WhatsApp to send a ready enquiry message.',
  },
  about: {
    titleMr: 'आमच्याबद्दल',
    titleEn: 'About Us',
    paragraphsMr: [
      'राखुंडे फर्निचर, अ‍ॅल्युमिनियम अ‍ॅन्ड ग्लास हाऊस हे वणी येथील घर, किचन, ऑफिस आणि दुकानासाठी लागणाऱ्या फर्निचर, अ‍ॅल्युमिनियम खिडक्या, दरवाजे, डिझाईन काच आणि हार्डवेअरचे विश्वासार्ह ठिकाण आहे.',
      'प्रो. विठ्ठल राखुंडे यांच्या मार्गदर्शनाखाली तुमच्या गरजेनुसार व मापानुसार मजबूत लाकडी फर्निचर, 2 ट्रॅक / 3 ट्रॅक / डोमल अ‍ॅल्युमिनियम खिडक्या, होलसेल अ‍ॅल्युमिनियम कच्चा माल (बॉटम, टॉप व खिडकी सेक्शन), तसेच सर्व प्रकारचे फर्निचर हार्डवेअर व अ‍ॅक्सेसरीज उपलब्ध आहेत.',
    ],
    paragraphEn:
      'Serving families, homes, and shops around Wani with sturdy wooden furniture, aluminium sliding windows, designer glass, wholesale aluminium sections, and furniture hardware.',
    highlights: [
      {
        titleMr: 'अ‍ॅल्युमिनियम खिडक्या व होलसेल माल',
        titleEn: 'Windows & Wholesale Material',
        descMr: '2 Track, 3 Track आणि Domal खिडक्या तसेच बॉटम, टॉप व खिडकी सेक्शन होलसेल.',
      },
      {
        titleMr: 'लाकडी फर्निचर व दरवाजे',
        titleEn: 'Wooden Furniture & Doors',
        descMr: 'सोफा सेट, लाकडी टेबल, कोरीव दरवाजे, पलंग व इतर लाकडी कामे.',
      },
      {
        titleMr: 'डिझाईन काच व केबिन वर्क',
        titleEn: 'Designer Glass & Cabins',
        descMr: 'इचिंग व डिझाईन काच, किचन कॅबिनेट आणि ऑफिस ग्लास केबिन.',
      },
      {
        titleMr: 'हार्डवेअर आणि अ‍ॅक्सेसरीज',
        titleEn: 'Hardware & Accessories',
        descMr: 'पडदा रॉड, ब्रॅकेट, एंड कॅप्स, हँडल, लॉक, बिजागरी व ड्रॉवर चॅनल.',
      },
    ],
  },
  contact: {
    titleMr: 'संपर्क',
    titleEn: 'Contact Us',
    subtitleMr:
      'थेट कॉल करा, नकाशावर दुकानाचा मार्ग पहा किंवा खालील फॉर्म भरून WhatsApp वर चौकशी पाठवा.',
  },
};

export function buildWhatsAppUrl(productName) {
  const msg = productName
    ? `नमस्कार विठ्ठलजी, मला "${productName}" बद्दल माहिती व चौकशी करायची आहे. — राखुंडे फर्निचर, वणी`
    : 'नमस्कार विठ्ठलजी, मला राखुंडे फर्निचर, वणी येथून फर्निचर / अ‍ॅल्युमिनियम / काच / हार्डवेअर बद्दल चौकशी करायची आहे.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export const CATEGORIES = [
  { id: 'all', mr: 'सर्व', en: 'All' },
  { id: 'windows', mr: 'अ‍ॅल्युमिनियम खिडक्या', en: 'Aluminium Windows' },
  { id: 'doors', mr: 'लाकडी दरवाजे', en: 'Wooden Doors' },
  { id: 'glass', mr: 'डिझाईन काच', en: 'Designer Glass' },
  { id: 'wooden', mr: 'लाकडी फर्निचर', en: 'Wooden Furniture' },
  { id: 'interior', mr: 'किचन व ऑफिस', en: 'Kitchen & Office' },
  { id: 'wholesale', mr: 'होलसेल कच्चा माल', en: 'Wholesale' },
  { id: 'hardware', mr: 'हार्डवेअर आणि अ‍ॅक्सेसरीज', en: 'Hardware & Accessories' },
];

export const PRODUCTS = [
  // === USER'S OWN PHOTOS (isSample: false) ===
  {
    id: 'alu-win-1',
    category: 'windows',
    image: '/images/products/aluminium-window-1.jpg',
    isSample: false,
    nameMr: 'अ‍ॅल्युमिनियम खिडकी (स्लायडिंग)',
    nameEn: 'Aluminium Window — Sliding',
    descMr: 'मजबूत फ्रेम व डिझाईन काचेसह गुळगुळीत स्लायडिंग खिडक्या.',
    details: ['2 Track', '3 Track', 'Domal', 'Black', 'White', 'Golden'],
  },
  {
    id: 'alu-win-2',
    category: 'windows',
    image: '/images/products/aluminium-window-2.jpg',
    isSample: false,
    nameMr: 'अ‍ॅल्युमिनियम खिडक्या',
    nameEn: 'Aluminium Windows (2 Track / 3 Track / Domal)',
    descMr: 'घर व दुकानासाठी टिकाऊ पांढऱ्या, काळ्या आणि गोल्डन रंगात उपलब्ध.',
    details: ['2 Track', '3 Track', 'Domal', 'Black', 'White', 'Golden'],
  },
  {
    id: 'wood-door-1',
    category: 'doors',
    image: '/images/products/wooden-door-1.jpg',
    isSample: false,
    nameMr: 'लाकडी दरवाजे',
    nameEn: 'Wooden Doors',
    descMr: 'मुख्य दरवाजा व खोल्यांसाठी आकर्षक पॅनेल डिझाईनचे मजबूत लाकडी दरवाजे.',
    details: ['मुख्य दार', 'पॅनेल डिझाईन'],
  },
  {
    id: 'wood-door-2',
    category: 'doors',
    image: '/images/products/wooden-door-2.jpg',
    isSample: false,
    nameMr: 'कोरीव लाकडी दरवाजे',
    nameEn: 'Carved Wooden Doors',
    descMr: 'सुंदर नक्षीकाम व मजबूत फिनिश असलेले पारंपरिक लाकडी दरवाजे.',
    details: ['नक्षीकाम', 'टिकाऊ लाकूड'],
  },
  {
    id: 'glass-1',
    category: 'glass',
    image: '/images/products/glass-design-1.jpg',
    isSample: false,
    nameMr: 'डिझाईन काच',
    nameEn: 'Designer Glass',
    descMr: 'दारे, खिडक्या व पार्टीशनसाठी आकर्षक नक्षीदार डिझाईन काच.',
    details: ['डिझाईन काच', 'फिटिंग उपलब्ध'],
  },
  {
    id: 'glass-2',
    category: 'glass',
    image: '/images/products/glass-design-2.jpg',
    isSample: false,
    nameMr: 'डिझाईन काच व इचिंग आर्ट',
    nameEn: 'Glass Art & Etching Designs',
    descMr: 'घर व देवघरासाठी कलात्मक रंगीत आणि फ्रॉस्टेड इचिंग काचेचे नमुने.',
    details: ['इचिंग डिझाईन', 'रंगीत काच'],
  },
  {
    id: 'sofa-set',
    category: 'wooden',
    image: '/images/products/sofa-set.jpg',
    isSample: false,
    nameMr: 'सोफा सेट',
    nameEn: 'Sofa Set',
    descMr: 'कुटुंबासाठी आरामदायी व मजबूत लाकडी फ्रेमचा सोफा सेट.',
    details: ['लाकडी फ्रेम', 'आरामदायी कुशन'],
  },
  {
    id: 'wooden-tables',
    category: 'wooden',
    image: '/images/products/tables.jpg',
    isSample: false,
    nameMr: 'लाकडी टेबल',
    nameEn: 'Wooden Tables',
    descMr: 'ग्लास टॉपसह मजबूत लाकडी सेंटर टेबल आणि टीपॉय.',
    details: ['ग्लास टॉप', 'मजबूत पाय'],
  },

  // === VERIFIED FREE-LICENSED SAMPLE PHOTOS (Wikimedia Commons) ===
  {
    id: 'wooden-bed',
    category: 'wooden',
    image: '/images/samples/wooden-bed.jpg',
    isSample: true,
    nameMr: 'लाकडी पलंग (बेड)',
    nameEn: 'Wooden Bed',
    descMr: 'घरासाठी मजबूत सिंगल व डबल लाकडी पलंग मापानुसार तयार केले जातात.',
    details: ['डबल / सिंगल', 'ऑर्डरनुसार काम'],
  },
  {
    id: 'modern-sofa',
    category: 'wooden',
    image: null,
    isSample: true,
    nameMr: 'मॉडर्न सोफा',
    nameEn: 'Modern Sofa',
    descMr: 'हॉलसाठी आधुनिक व आरामदायी डिझाईनचे सोफा सेट.',
    details: ['कस्टम रंग', 'ऑर्डरनुसार काम'],
  },
  {
    id: 'office-cabin',
    category: 'interior',
    image: '/images/samples/office-cabin.jpg',
    isSample: true,
    nameMr: 'ऑफिस केबिन / पार्टीशन',
    nameEn: 'Office Cabin & Glass Partition',
    descMr: 'ऑफिस आणि दुकानासाठी अ‍ॅल्युमिनियम व ग्लास केबिन काम.',
    details: ['ग्लास केबिन', 'अ‍ॅल्युमिनियम फ्रेम'],
  },
  {
    id: 'kitchen-cabinet',
    category: 'interior',
    image: '/images/samples/kitchen-cabinet.jpg',
    isSample: true,
    nameMr: 'किचन कॅबिनेट व फर्निचर',
    nameEn: 'Kitchen Furniture',
    descMr: 'किचनच्या मापानुसार कॅबिनेट व स्टोरेज व्यवस्था.',
    details: ['कस्टम मोजमाप', 'स्टोरेज'],
  },
  {
    id: 'alu-sections',
    category: 'wholesale',
    image: '/images/samples/aluminium-sections.jpg',
    isSample: true,
    nameMr: 'अ‍ॅल्युमिनियम सेक्शन (होलसेल)',
    nameEn: 'Aluminium Raw Material Sections',
    descMr: 'बॉटम (Bottom), टॉप (Top) आणि खिडकी सेक्शन होलसेल दरात उपलब्ध.',
    details: ['Bottom Section', 'Top Section', 'Window Section'],
  },

  // === HARDWARE & ACCESSORIES ===
  {
    id: 'curtain-rods',
    category: 'hardware',
    image: '/images/samples/curtain-rods.jpg',
    isSample: true,
    nameMr: 'पडदा रॉड',
    nameEn: 'Curtain Rods',
    descMr: 'खिडक्या व दरवाजांसाठी मजबूत स्टील व अ‍ॅल्युमिनियम पडदा रॉड.',
    details: ['स्टील / मेटल', 'विविध लांबी'],
  },
  {
    id: 'curtain-brackets',
    category: 'hardware',
    image: null,
    isSample: true,
    nameMr: 'पडदा ब्रॅकेट',
    nameEn: 'Curtain Brackets',
    descMr: 'पडदा रॉड बसवण्यासाठी मजबूत सिंगल आणि डबल ब्रॅकेट.',
    details: ['सिंगल', 'डबल'],
  },
  {
    id: 'rod-end-caps',
    category: 'hardware',
    image: null,
    isSample: true,
    nameMr: 'रॉड एंड कॅप्स आणि होल्डर',
    nameEn: 'Rod End Caps & Holders',
    descMr: 'पडदा रॉडसाठी आकर्षक एंड कॅप्स (फिनियल) व होल्डर.',
    details: ['एंड कॅप्स', 'होल्डर'],
  },
  {
    id: 'door-handles',
    category: 'hardware',
    image: '/images/samples/door-handles.jpg',
    isSample: true,
    nameMr: 'दरवाज्याचे हँडल',
    nameEn: 'Door Handles',
    descMr: 'लाकडी व अ‍ॅल्युमिनियम दरवाजांसाठी स्टेनलेस स्टील आणि गोल्डन हँडल.',
    details: ['स्टील', 'लिव्हर हँडल'],
  },
  {
    id: 'door-locks',
    category: 'hardware',
    image: '/images/samples/door-locks.jpg',
    isSample: true,
    nameMr: 'दरवाज्याचे लॉक',
    nameEn: 'Locks',
    descMr: 'मुख्य दरवाजा व खोल्यांसाठी सुरक्षित मॉर्टिस आणि सिलेंडर लॉक.',
    details: ['मॉर्टिस लॉक', 'सुरक्षित'],
  },
  {
    id: 'hinges',
    category: 'hardware',
    image: null,
    isSample: true,
    nameMr: 'बिजागरी',
    nameEn: 'Hinges',
    descMr: 'दरवाजे व कपाटांसाठी मजबूत मेटल आणि स्टील बिजागरी.',
    details: ['दरवाजा बिजागरी', 'कपाट बिजागरी'],
  },
  {
    id: 'drawer-channels',
    category: 'hardware',
    image: '/images/samples/drawer-channels.jpg',
    isSample: true,
    nameMr: 'ड्रॉवर चॅनल',
    nameEn: 'Drawer Channels',
    descMr: 'किचन व फर्निचर ड्रॉवरसाठी स्मूद चालणारे चॅनल.',
    details: ['रोलर चॅनल', 'स्मूद मूव्हमेंट'],
  },
];

/**
 * Attribution credits for free-licensed Wikimedia Commons sample photographs.
 * Only lists photos actually used inside /public/images/samples/.
 */
export const PHOTO_CREDITS = [
  {
    file: 'wooden-bed.jpg',
    label: 'Wooden Bed',
    author: 'linhvan',
    license: 'CC BY 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bedroom_with_wooden_bed_(1133).jpg',
  },
  {
    file: 'office-cabin.jpg',
    label: 'Glass Partition Wall',
    author: 'MaarsLivingWalls',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Glass_Partition_Wall.jpg',
  },
  {
    file: 'kitchen-cabinet.jpg',
    label: 'Kitchen Cabinets',
    author: 'Pbroks13',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Modern_Kitchen.jpg',
  },
  {
    file: 'aluminium-sections.jpg',
    label: 'Aluminium Sections',
    author: 'User Mike1024',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Extruded_aluminium_section_x3.jpg',
  },
  {
    file: 'curtain-rods.jpg',
    label: 'Curtain Rod',
    author: 'Johanny11147',
    license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jednoduch%C3%A1_kovov%C3%A1_garn%C3%BD%C5%BE.jpg',
  },
  {
    file: 'door-handles.jpg',
    label: 'Door Handle',
    author: 'Belchers Albert',
    license: 'CC BY-SA 3.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Stainless_steel_room_door_handle_lock_keys_Oct-2011_HK_Ip4.jpg',
  },
  {
    file: 'door-locks.jpg',
    label: 'Mortise Door Lock',
    author: 'Frank C. Müller, Baden-Baden',
    license: 'CC BY-SA 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Einsteckschloss_02_(fcm).jpg',
  },
  {
    file: 'drawer-channels.jpg',
    label: 'Drawer Slide Rails',
    author: 'Fructibus',
    license: 'CC0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Bottom_mounting_wheel_drawer_slide_rails_-_50_cm_-_A.jpg',
  },
];
