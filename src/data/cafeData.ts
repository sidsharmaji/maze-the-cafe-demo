export type Lang = 'en' | 'hi';
export type MenuCategory = 'all' | 'coffee' | 'asian' | 'bites' | 'mains';

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  name: { en: string; hi: string };
  desc: { en: string; hi: string };
  price: number | null; // null = confirm current price at cafe
  priceVerified: boolean;
  tag?: { en: string; hi: string };
  veg: boolean;
}

export interface ReviewItem {
  id: string;
  source: string;
  quote: { en: string; hi: string };
  favorite: { en: string; hi: string };
}

export interface FaqItem {
  id: string;
  q: { en: string; hi: string };
  a: { en: string; hi: string };
}

export const CAFE_PHONE = '9109994982';
export const CAFE_PHONE_DISPLAY = '+91 91099 94982';
export const WHATSAPP_NUMBER = '919109994982';

export const MENU_CATEGORIES: { id: MenuCategory; label: { en: string; hi: string } }[] = [
  { id: 'all', label: { en: 'All Picks', hi: 'सभी' } },
  { id: 'coffee', label: { en: 'Coffee & Shakes', hi: 'कॉफी व शेक्स' } },
  { id: 'asian', label: { en: 'Asian & Noodles', hi: 'एशियन व नूडल्स' } },
  { id: 'bites', label: { en: 'Garlic Bread & Bites', hi: 'गार्लिक ब्रेड व बाइट्स' } },
  { id: 'mains', label: { en: 'Pizza & Comfort', hi: 'पिज़्ज़ा व मेन्स' } },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'cafe-latte',
    category: 'coffee',
    name: { en: 'Cafe Latte', hi: 'कैफे लाते' },
    desc: {
      en: 'Velvety steamed milk poured over fresh espresso — customizable with your favourite flavour shot.',
      hi: 'ताज़ी एस्प्रेसो के ऊपर मखमली स्टीम्ड मिल्क — आपकी पसंद के फ्लेवर के साथ उपलब्ध।',
    },
    price: 150,
    priceVerified: true,
    tag: { en: 'Signature', hi: 'सिग्नेचर' },
    veg: true,
  },
  {
    id: 'cappuccino',
    category: 'coffee',
    name: { en: 'Classic Cappuccino', hi: 'क्लासिक कैपुचीनो' },
    desc: {
      en: 'Rich crema espresso balanced with warm microfoam for slow Bilaspur evenings.',
      hi: 'गाढ़ी क्रीमा एस्प्रेसो और हल्के फोम का परफेक्ट संतुलन।',
    },
    price: 127,
    priceVerified: true,
    veg: true,
  },
  {
    id: 'cold-shakes',
    category: 'coffee',
    name: { en: 'House Thick Shakes & Iced Brews', hi: 'थिक शेक्स एवं आइस्ड कॉफी' },
    desc: {
      en: 'Chilled chocolate, caramel, and specialty shakes crafted for group hangouts & summer afternoons.',
      hi: 'ग्रुप हैंगआउट और गर्मी की दोपहर के लिए ठंडे चॉकलेट, कैरेमल व स्पेशल शेक्स।',
    },
    price: null,
    priceVerified: false,
    veg: true,
  },
  {
    id: 'honey-chilli-potato',
    category: 'asian',
    name: { en: 'Honey Chilli Potato', hi: 'हनी चिली पोटैटो' },
    desc: {
      en: 'Crispy golden strips glazed in sweet-spicy chilli sauce with toasted sesame — a crowd favourite.',
      hi: 'तिल के साथ मीठी-तीखी चिली सॉस में टॉस किए गए क्रिस्पी पोटैटो — सबसे ज्यादा पसंद की जाने वाली डिश।',
    },
    price: null,
    priceVerified: false,
    tag: { en: 'Guest Favourite', hi: 'फेवरेट' },
    veg: true,
  },
  {
    id: 'thai-noodles',
    category: 'asian',
    name: { en: 'Thai Wok Noodles', hi: 'थाई वॉक नूडल्स' },
    desc: {
      en: 'Aromatic wok-tossed noodles with crisp vegetables and bold house Thai seasonings.',
      hi: 'ताज़ी सब्जियों और खास थाई मसालों के साथ तैयार खुशबूदार वॉक नूडल्स।',
    },
    price: null,
    priceVerified: false,
    tag: { en: 'Popular', hi: 'पॉपुलर' },
    veg: true,
  },
  {
    id: 'mexican-sushi',
    category: 'asian',
    name: { en: 'Mexican Rice Sushi', hi: 'मेक्सिकन राइस सुशी' },
    desc: {
      en: 'Our signature fusion roll combining zesty seasoned Mexican rice with fresh crisp textures.',
      hi: 'चटपटे मेक्सिकन राइस और ताज़े फ्लेवर्स का अनोखा फ्यूज़न रोल।',
    },
    price: null,
    priceVerified: false,
    veg: true,
  },
  {
    id: 'garlic-bread',
    category: 'bites',
    name: { en: 'Cheesy Herb Garlic Bread', hi: 'चीज़ी हर्ब गार्लिक ब्रेड' },
    desc: {
      en: 'Toasted artisan slices loaded with golden melted cheese, garlic butter, and herbs.',
      hi: 'गार्लिक बटर, हर्ब्स और पिघले हुए गोल्डन चीज़ से भरपूर क्रिस्पी ब्रेड।',
    },
    price: 253,
    priceVerified: true,
    tag: { en: 'Bestseller', hi: 'बेस्टसेलर' },
    veg: true,
  },
  {
    id: 'tandoori-maggi',
    category: 'bites',
    name: { en: 'Tandoori Masala Maggi', hi: 'तंदूरी मसाला मैगी' },
    desc: {
      en: 'Comfort noodles upgraded with smoky tandoori spices and café-style richness.',
      hi: 'स्मोकी तंदूरी मसालों और खास कैफे स्टाइल में तैयार गरमा-गरम मैगी।',
    },
    price: 173,
    priceVerified: true,
    tag: { en: 'Must Try', hi: 'मस्ट ट्राई' },
    veg: true,
  },
  {
    id: 'cafe-pizza',
    category: 'mains',
    name: { en: 'Wood-Style Loaded Pizza & Pasta', hi: 'लोडेड पिज़्ज़ा एवं पास्ता' },
    desc: {
      en: 'Freshly baked pizzas, creamy white/red pastas, and stacked grilled sandwiches made to share.',
      hi: 'दोस्तों के साथ शेयर करने के लिए ताज़े पिज़्ज़ा, क्रीमी पास्ता और ग्रिल्ड सैंडविच।',
    },
    price: null,
    priceVerified: false,
    veg: true,
  },
  {
    id: 'north-indian',
    category: 'mains',
    name: { en: 'North Indian Combos & Mains', hi: 'नॉर्थ इंडियन कॉम्बो व मेन्स' },
    desc: {
      en: 'Hearty dinner plates, paneer specials, and Chinese-Indian favourites for family evenings.',
      hi: 'फैमिली डिनर के लिए पनीर स्पेशल और चाइनीज़-इंडियन का भरपूर स्वाद।',
    },
    price: null,
    priceVerified: false,
    veg: true,
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'mr-1',
    source: 'Google / Wanderboat Review',
    quote: {
      en: 'The ambience took us back to the good old 9XM days — such a vibe! Honey Chilli Potato, Tandoori Maggi, Thai Noodles and shakes were all fresh and worth it.',
      hi: 'एम्बिएंस और म्यूज़िक प्लेलिस्ट ने कमाल का वाइब दिया! हनी चिली पोटैटो, तंदूरी मैगी, थाई नूडल्स और शेक्स सब बेहद ताज़े और स्वादिष्ट थे।',
    },
    favorite: { en: 'Music & Thai Noodles', hi: 'म्यूज़िक व थाई नूडल्स' },
  },
  {
    id: 'mr-2',
    source: 'Justdial Bilaspur Review',
    quote: {
      en: 'Both interior and exterior location look great. Authentic fresh food served on time, with very friendly and polite staff behaviour.',
      hi: 'अंदर और बाहर दोनों की लोकेशन बेहद शानदार है। खाना समय पर और ताज़ा मिलता है, और स्टाफ का व्यवहार बहुत दोस्ताना है।',
    },
    favorite: { en: 'Ambience & Service', hi: 'एम्बिएंस व सर्विस' },
  },
  {
    id: 'mr-3',
    source: 'Magicpin Guest Review',
    quote: {
      en: 'Cozy atmosphere for meeting friends, working, or taking a coffee break. Surprisingly loved the Mexican Rice Sushi — balanced flavours and fresh ingredients.',
      hi: 'दोस्तों से मिलने, काम करने या कॉफी ब्रेक के लिए बहुत आरामदायक जगह। मेक्सिकन राइस सुशी का स्वाद बेहतरीन और ताज़ा लगा।',
    },
    favorite: { en: 'Work-Friendly & Sushi', hi: 'कोज़ी वाइब व सुशी' },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'mf-1',
    q: {
      en: 'Where is Maze The Cafe located and what are the timings?',
      hi: 'मेज़ द कैफे कहाँ स्थित है और खुलने का समय क्या है?',
    },
    a: {
      en: 'Our flagship cafe is on the Ground Floor of Hotel Grand Amba Building, Telephone Exchange Road, Telipara, Bilaspur (495001) — open daily from 11:00 AM to 11:00 PM. We also have listings near Rama Magneto Mall; call +91 91099 94982 to confirm counter availability.',
      hi: 'हमारा मुख्य कैफे होटल ग्रैंड अंबा बिल्डिंग, ग्राउंड फ्लोर, टेलीफोन एक्सचेंज रोड, तेलीपारा, बिलासपुर (495001) में है — रोज़ सुबह 11:00 से रात 11:00 बजे तक खुला। रामा मैग्नेटो मॉल आउटलेट की जानकारी के लिए +91 91099 94982 पर कॉल करें।',
    },
  },
  {
    id: 'mf-2',
    q: {
      en: 'Why order directly on WhatsApp instead of delivery apps?',
      hi: 'ऐप की जगह सीधे WhatsApp से ऑर्डर करने का क्या फायदा है?',
    },
    a: {
      en: 'Direct takeaway and table pre-orders carry zero aggregator commission — faster prep, freshly plated food waiting when you arrive, and easier customization for spice level or group combos.',
      hi: 'सीधे WhatsApp पर टेकअवे या टेबल प्री-ऑर्डर करने से कोई अतिरिक्त ऐप कमीशन नहीं लगता, खाना ताज़ा तैयार मिलता है और आप मसाले/कॉम्बो आसानी से बता सकते हैं।',
    },
  },
  {
    id: 'mf-3',
    q: {
      en: 'Can I book a birthday setup or group table for 8–20 friends?',
      hi: 'क्या मैं बर्थडे डेकोरेशन या 8–20 लोगों के ग्रुप के लिए टेबल बुक कर सकता हूँ?',
    },
    a: {
      en: 'Yes! Use the "Reserve Table / Party" button on this page, pick your guest count and occasion, and send your request directly to our team on WhatsApp to lock your slot.',
      hi: 'जी हां! ऊपर "टेबल / पार्टी बुक करें" बटन दबाएं, मेहमानों की संख्या और अवसर चुनें और WhatsApp पर तुरंत स्लॉट कन्फर्म करें।',
    },
  },
  {
    id: 'mf-4',
    q: {
      en: 'What is the average cost for two?',
      hi: 'दो लोगों के लिए औसत खर्च कितना आता है?',
    },
    a: {
      en: 'Depending on coffee vs full multi-cuisine meals, most guests spend between ₹250 and ₹1,000 for two. Note that items marked "Check price" are confirmed live on WhatsApp.',
      hi: 'कॉफी या फुल मील के अनुसार अधिकतर गेस्ट्स का औसत खर्च दो लोगों के लिए ₹250 से ₹1,000 के बीच रहता है। जिन आइटम्स पर कीमत नहीं लिखी है, उनकी ताज़ा कीमत WhatsApp पर बता दी जाती है।',
    },
  },
];

export const OCCASIONS = [
  { id: 'casual', en: 'Table / Coffee Hangout', hi: 'कॉफी / टेबल बुकिंग' },
  { id: 'birthday', en: 'Birthday Celebration', hi: 'बर्थडे सेलिब्रेशन' },
  { id: 'date', en: 'Date Evening Booth', hi: 'डेट इवनिंग बूथ' },
  { id: 'group', en: 'Friends Reunion / Party (6+)', hi: 'ग्रुप पार्टी (6+ लोग)' },
];
