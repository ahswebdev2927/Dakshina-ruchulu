export type Language = 'en' | 'te';

export interface ProductItem {
  id: string;
  category: string;
  nameEn: string;
  nameTe: string;
  taglineEn: string;
  taglineTe: string;
  weight: string;
  type: 'veg' | 'non-veg';
  highlights: { en: string[]; te: string[] };
  image: string;
}

export const productsData: ProductItem[] = [
  // 1. Snacks
  {
    id: 'snack-1',
    category: 'snacks',
    nameEn: 'Traditional Murukku / Jantikalu',
    nameTe: 'సాంప్రదాయ మురుకులు / జంతికలు',
    taglineEn: 'Crispy rice & roasted gram flour spirals made in cold-pressed oil',
    taglineTe: 'గానుగ నూనెతో చేసిన కరకరలాడే స్వచ్ఛమైన జంతికలు',
    weight: '250g / 500g',
    type: 'veg',
    highlights: {
      en: ['Pure Cold-Pressed Groundnut Oil', 'Authentic Andhra Spices', 'Zero Palm Oil & Preservatives'],
      te: ['స్వచ్ఛమైన గానుగ నూనె', 'ఆంధ్రా సాంప్రదాయ మసాలాలు', 'ఎలాంటి రసాయనాలు లేవు']
    },
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'snack-2',
    category: 'snacks',
    nameEn: 'Crispy Chekodilu',
    nameTe: 'క్రిస్పీ చెకోడీలు',
    taglineEn: 'Classic golden rings with roasted sesame seeds and cumin warmth',
    taglineTe: 'నువ్వులు, జీలకర్ర సువాసనతో గోల్డెన్ చెకోడీలు',
    weight: '250g / 500g',
    type: 'veg',
    highlights: {
      en: ['Crunchy Texture', 'Infused with Roasted Sesame', 'Grandma Recipe Perfection'],
      te: ['కరకరలాడే రుచి', 'వేపిన నువ్వుల మేళవింపు', 'అమ్మమ్మ చేతి వంట రుచి']
    },
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'snack-3',
    category: 'snacks',
    nameEn: 'Special Spicy Ribbon Pakoda',
    nameTe: 'స్పెషల్ రిబ్బన్ పకోడా',
    taglineEn: 'Melt-in-mouth ribbon crisps seasoned with hand-pounded red chilies',
    taglineTe: 'చేతితో దంచిన ఎర్ర మిరపకాయలతో కరకరలాడే రిబ్బన్ పకోడా',
    weight: '250g / 500g',
    type: 'veg',
    highlights: {
      en: ['Melt in Mouth Crispiness', 'Hand-ground Spices', 'Fresh Batch Everyday'],
      te: ['నోట్లో కరిగిపోయే క్రిస్పీనెస్', 'సొంతంగా తయారుచేసిన మసాలా', 'రోజూ ఫ్రెష్ బ్యాచ్']
    },
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'snack-4',
    category: 'snacks',
    nameEn: 'Royal South Indian Mixture',
    nameTe: 'రాయల్ సౌత్ ఇండియన్ మిక్చర్',
    taglineEn: 'Loaded with cashews, curry leaves, roasted peanuts, and crunchy sev',
    taglineTe: 'జీడిపప్పు, కరివేపాకు, వేరుశెనగ గుళ్లతో రాయల్ మిక్చర్',
    weight: '250g / 500g / 1kg',
    type: 'veg',
    highlights: {
      en: ['Premium Roasted Cashews', 'Fresh Curry Leaves Aromatics', 'Perfect Tea-Time Companion'],
      te: ['ప్రీమియం జీడిపప్పు', 'తాజా కరివేపాకు సువాసన', 'సాయంత్రం టీకి సరైన స్నాక్']
    },
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80'
  },

  // 2. Chikkis
  {
    id: 'chikki-1',
    category: 'chikkis',
    nameEn: 'Organic Jaggery Peanut Chikki',
    nameTe: 'స్వచ్ఛమైన బెల్లం పల్లీ పట్టీ (చిక్కీ)',
    taglineEn: 'Slow-roasted premium peanuts bound in pure organic mineral jaggery',
    taglineTe: 'సేంద్రీయ తాటి బెల్లం, వేయించిన పల్లీలతో పోషకాల గని',
    weight: '200g / 400g',
    type: 'veg',
    highlights: {
      en: ['Zero Refined Sugar', 'High Protein Energy Snack', 'Mineral-Rich Organic Jaggery'],
      te: ['చక్కెర రహితం', 'హై ప్రొటీన్ శక్తినిచ్చే స్నాక్', 'సేంద్రీయ బెల్లం తయారీ']
    },
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'chikki-2',
    category: 'chikkis',
    nameEn: 'Sesame & Honey Til Chikki',
    nameTe: 'నువ్వుల చిక్కీ (తిల్ పట్టీ)',
    taglineEn: 'Golden roasted sesame seeds packed with calcium and natural iron',
    taglineTe: 'కాల్షియం, ఐరన్ సమృద్ధిగా ఉండే గోల్డెన్ నువ్వుల చిక్కీ',
    weight: '200g / 400g',
    type: 'veg',
    highlights: {
      en: ['Bone Health & High Calcium', 'Ancient Winter Energy Food', 'Crisp & Aromatic Bite'],
      te: ['ఎముకల బలానికి కాల్షియం', 'సాంప్రదాయ బలాన్నిచ్చే ఆహారం', 'కరకరలాడే రుచి']
    },
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=800&q=80'
  },

  // 3. Pickles (Veg & Non-Veg)
  {
    id: 'pickle-1',
    category: 'pickles',
    nameEn: 'Royal Avakaya Mango Pickle',
    nameTe: 'రాయల్ ఆవకాయ మామిడి పచ్చడి',
    taglineEn: 'Tender raw mango cubes marinated in Guntur mustard and cold-pressed sesame oil',
    taglineTe: 'గుంటూరు ఆవపిండి, నువ్వుల నూనెతో పెట్టిన అసలైన ఆవకాయ',
    weight: '250g / 500g / 1kg',
    type: 'veg',
    highlights: {
      en: ['Authentic Andhra Taste', 'Cold-Pressed Gingelly Oil', 'Traditional Jar Cured'],
      te: ['అచ్చమైన ఆంధ్రా ఘాటు', 'స్వచ్ఛమైన నువ్వుల నూనె', 'సాంప్రదాయ జాడీల్లో నిల్వ']
    },
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pickle-2',
    category: 'pickles',
    nameEn: 'Spicy Gongura Boneless Mutton Pickle',
    nameTe: 'గోంగూర బోన్‌లెస్ మటన్ పచ్చడి',
    taglineEn: 'Succulent tender mutton pieces slow-cooked with tangy red sorrel leaves',
    taglineTe: 'ఎర్ర గోంగూర, మటన్ ముక్కల మేళవింపుతో అదిరిపోయే ఘాటు',
    weight: '250g / 500g',
    type: 'non-veg',
    highlights: {
      en: ['100% Tender Boneless Meat', 'Tangy Heirloom Gongura Leaves', 'Cooked in Pure Groundnut Oil'],
      te: ['100% బోన్‌లెస్ లేత మాంసం', 'సాంప్రదాయ ఎర్ర గోంగూర', 'గానుగ నూనెతో వండినది']
    },
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pickle-3',
    category: 'pickles',
    nameEn: 'Coastal Spicy Prawn Pickle (రొయ్యల పచ్చడి)',
    nameTe: 'కోస్తా స్పైసీ రొయ్యల పచ్చడి',
    taglineEn: 'Fresh sea prawns slow-roasted with coastal spices and garlic cloves',
    taglineTe: 'తాజా సముద్రపు రొయ్యలు, వెల్లుల్లి, ఘాటైన మసాలాలతో తయారుచేసినది',
    weight: '250g / 500g',
    type: 'non-veg',
    highlights: {
      en: ['Fresh Marine Catch', 'Aromatic Garlic & Cumin Cloves', 'Rich Flavor Profile'],
      te: ['సముద్రపు తాజా రొయ్యలు', 'ఘాటైన వెల్లుల్లి సువాసన', 'నోరూరించే అద్భుత రుచి']
    },
    image: 'https://images.unsplash.com/photo-1559737558-245cb75ff19e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'pickle-4',
    category: 'pickles',
    nameEn: 'Country Chicken Pickle (నాటుకోడి పచ్చడి)',
    nameTe: 'స్పైసీ నాటుకోడి పచ్చడి',
    taglineEn: 'Country chicken infused with roasted coriander, cloves, and ginger-garlic paste',
    taglineTe: 'వేయించిన ధనియాలు, లవంగాలు, తాజా అల్లం వెల్లుల్లితో నాటుకోడి రుచి',
    weight: '250g / 500g',
    type: 'non-veg',
    highlights: {
      en: ['Traditional Desi Flavors', 'Zero Preservatives', 'Rich Spicy Gravy Coating'],
      te: ['నాటుకోడి అచ్చమైన రుచి', 'ఎలాంటి రసాయనాలు లేవు', 'ఘాటైన మసాలా కోటింగ్']
    },
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80'
  },

  // 4. Masalas & Powders
  {
    id: 'masala-1',
    category: 'masalas',
    nameEn: 'Ghee Kandi Podi (Gunpowder)',
    nameTe: 'నెయ్యి కంది పొడి (గన్‌పౌడర్)',
    taglineEn: 'Roasted lentils, red chilies, and cumin ground on traditional stone mills',
    taglineTe: 'రోట్లో దంచిన కందిపప్పు, జీలకర్ర, ఎండుమిరపకాయల కమ్మని పొడి',
    weight: '200g / 500g',
    type: 'veg',
    highlights: {
      en: ['Stone Ground Lentils', 'Heavenly with Hot Rice & Ghee', 'No Artificial Flavors'],
      te: ['రోట్లో దంచిన కందిపప్పు', 'వేడివేడి అన్నం, నెయ్యితో అమృతం', 'పూర్తిగా సహజ సిద్ధమైనది']
    },
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'masala-2',
    category: 'masalas',
    nameEn: 'Garlic Karampodi (వెల్లుల్లి కారప్పొడి)',
    nameTe: 'వెల్లుల్లి కారప్పొడి',
    taglineEn: 'Pungent hill garlic and sun-dried chilies for idli, dosa, and rice',
    taglineTe: 'ఇడ్లీ, దోశ, వేడి అన్నంలోకి అదిరిపోయే వెల్లుల్లి ఘాటు',
    weight: '200g / 500g',
    type: 'veg',
    highlights: {
      en: ['Immunity-Boosting Garlic', 'Perfect for Breakfast Tiffins', 'Authentic Rayalaseema Flavor'],
      te: ['రోగనిరోధక శక్తినిచ్చే వెల్లుల్లి', 'ఉదయపు టిఫిన్లకు బెస్ట్ జత', 'రాయలసీమ అసలైన ఘాటు']
    },
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=800&q=80'
  },

  // 5. Millets & Health By-Products
  {
    id: 'millet-1',
    category: 'millets',
    nameEn: 'Organic Foxtail Millet (కొర్రలు)',
    nameTe: 'సేంద్రీయ కొర్రలు (Foxtail Millet)',
    taglineEn: 'Unpolished ancient grains rich in fiber and low glycemic index',
    taglineTe: 'పాలిష్ చేయని సహజమైన కొర్రలు, సుగర్ కంట్రోల్ కు ఉత్తమం',
    weight: '1kg / 5kg',
    type: 'veg',
    highlights: {
      en: ['Unpolished & Whole Grain', 'Low GI for Diabetics', 'Direct from AP Farmers'],
      te: ['పాలిష్ చేయని నిండు గింజలు', 'మధుమేహులకు శ్రేష్టం', 'రైతుల నుండి నేరుగా']
    },
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'millet-2',
    category: 'millets',
    nameEn: 'Sprouted Ragi Flour (రాగి పిండి)',
    nameTe: 'మొలకెత్తిన రాగి పిండి',
    taglineEn: 'Stone-milled sprouted finger millet packed with bioavailable calcium',
    taglineTe: 'మొలకలు కట్టి ఎండబెట్టి విసిరిన పోషకాల రాగి పిండి',
    weight: '1kg',
    type: 'veg',
    highlights: {
      en: ['High Calcium for Bones', 'Ideal for Ragi Malt & Sangati', 'Easy Digestion for All Ages'],
      te: ['ఎముకల దృఢత్వానికి కాల్షియం', 'రాగి జావా, సంకటికి శ్రేష్టం', 'సులభంగా జీర్ణమవుతుంది']
    },
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80'
  },

  // 6. Kitchen Staples & Rice Varieties
  {
    id: 'staple-1',
    category: 'staples',
    nameEn: 'Traditional BPT / Sona Masoori Rice',
    nameTe: 'సాంప్రదాయ సోనా మసూరి బియ్యం',
    taglineEn: 'Aged, single-polished aromatic rice with low starch content',
    taglineTe: 'పాతబడిన, ఒకే పాలిష్ చేసిన సుగంధభరిత సోనా మసూరి బియ్యం',
    weight: '5kg / 10kg / 25kg',
    type: 'veg',
    highlights: {
      en: ['Naturally Aged 12+ Months', 'Non-Sticky Slender Grains', 'Retains Natural Nutrients'],
      te: ['12 నెలలు సహజంగా పాతబడినది', 'పొడిపొడిగా ఉండే నాణ్యమైన బియ్యం', 'సహజ పోషకాలు భద్రం']
    },
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'staple-2',
    category: 'staples',
    nameEn: 'A2 Vedic Cultured Cow Ghee',
    nameTe: 'స్వచ్ఛమైన వేద పద్ధతి ఆవు నెయ్యి (A2 Ghee)',
    taglineEn: 'Bilona churned golden cow ghee with fragrant granular texture',
    taglineTe: 'సాంప్రదాయ బిల్వోనా పద్ధతిలో చిలికిన పూసపూస నెయ్యి',
    weight: '500ml / 1 Litre',
    type: 'veg',
    highlights: {
      en: ['Traditional Bilona Churned', 'Rich Aroma & Granular Texture', '100% Pure & Unadulterated'],
      te: ['సాంప్రదాయ కవ్వంతో చిలికినది', 'పూసపూసగా అద్భుతమైన సువాసన', '100% స్వచ్ఛమైన ఆవు నెయ్యి']
    },
    image: 'https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?auto=format&fit=crop&w=800&q=80'
  }
];

export const content = {
  en: {
    nav: {
      brandName: 'Dakshina Ruchulu',
      phone: '8885993088',
      email: 'dakshinaruchulu9@gmail.com',
      home: 'Home',
      franchise: 'FOCO Franchise',
      districtHub: 'District Stock Point',
      products: 'Products',
      landSecurity: 'Land Security',
      about: 'About Us',
      promise: 'Our Promise',
      contact: 'Contact',
      enquireBtn: 'Enquire for Franchise',
      callNow: 'Call 8885993088',
      whatsapp: 'WhatsApp Us',
      langLabel: 'తెలుగు'
    },
    hero: {
      badge: 'South India’s Premier Heritage Food & Franchise Ecosystem',
      titlePrimary: 'Traditional Taste.',
      titleSecondary: 'Modern Business Opportunity.',
      description: 'Experience South India’s finest snacks, authentic pickles, and heritage staples—backed by an unprecedented FOCO franchise opportunity with Company-Provided Land Security.',
      btnFranchise: 'Explore ₹6 Lakhs FOCO Franchise',
      btnProducts: 'View 6 Product Categories',
      stats: {
        focoInvestment: '₹6 Lakhs',
        focoInvestmentLabel: 'FOCO Investment',
        commission: '10%',
        commissionLabel: 'Commission on Sales',
        companyManaged: '100%',
        companyManagedLabel: 'Company Operated',
        landSecurity: 'Guaranteed',
        landSecurityLabel: 'Land Security Backing'
      }
    },
    foco: {
      sectionBadge: 'Franchisee Owned, Company Operated',
      headline: 'Tired of Working for Someone Else?',
      subheadline: 'Own a thriving business identity without leaving your corporate career or managing daily store headaches.',
      teluguQuote: '“ఎంత కాలం వేరే వాళ్ళ కోసం వర్క్ చేస్తారు? మీకంటూ ఒక బిజినెస్ ఉండాలి... ఒక ఐడెంటిటీ ఉండాలి... బిజినెస్ ఓనర్ గా ఎదగాలని ఉందా?”',
      slogan: 'Mee Investment. Mee Franchise. Maa Management!',
      sloganSub: 'Your Career. Your Franchise. Our Management.',
      investmentCard: {
        badge: 'Low Risk, High Return',
        investmentAmount: '₹6,00,000',
        investmentLabel: 'One-Time Investment',
        commissionRate: '10%',
        commissionLabel: 'Commission on Outlet Sales',
        landSecurityText: 'Company-Provided Land Security Included*',
        landSecurityNote: '*Subject to bilateral documentation & agreement terms'
      },
      responsibilities: {
        title: 'Company Manages Everything End-to-End',
        description: 'You never have to stand in the shop or hire employees. Our corporate operations team handles the entire store execution:',
        items: [
          { title: 'Shop Rent & Lease', desc: 'Prime location identification, lease signing, and monthly rent payments handled by company.' },
          { title: 'Staff Recruitment & Salaries', desc: 'Hiring professional retail staff, training in customer service, and payroll disbursement.' },
          { title: 'Daily Business Operations', desc: 'Billing, POS machines, stock refills, hygiene, and electricity bills 100% managed.' },
          { title: 'Daily Sales Transparency', desc: 'Track daily outlet turnover directly through digital sales reports delivered to your mobile.' }
        ]
      },
      ctaCall: 'Call Now: 8885993088',
      ctaBrochure: 'Request FOCO Franchise Dossier'
    },
    districtHub: {
      badge: 'Super Stockist & Regional Distribution',
      title: 'District Stock Point Opportunity',
      tagline: 'One Stock Point. Two High-Volume Sales Channels.',
      investment: '₹20,00,000',
      investmentLabel: 'District Hub Investment',
      returns: [
        { rate: '2%', label: 'Commission on Total District Sales' },
        { rate: '1%', label: 'Retaining Bonus on Investment*' }
      ],
      features: [
        { title: 'EV Auto Provided by Company', desc: 'Company equips the district hub with a commercial Electric Vehicle for retail store delivery and partner replenishment.' },
        { title: 'Channel 1: Retail Outlets', desc: 'Supplying all Dakshina Ruchulu branded outlets across your assigned district for steady high-volume reorders.' },
        { title: 'Channel 2: Direct Selling Partners', desc: 'Empowering local field sales agents and household distributors to reach consumers directly in every neighborhood.' },
        { title: 'Land Security Safeguard', desc: 'Company-provided land security backed by formal documentation to protect your capital investment.' }
      ],
      ctaBtn: 'Apply for District Stock Point'
    },
    roiCalculator: {
      title: 'Interactive FOCO Earnings Estimator',
      subtitle: 'See how much passive income your Dakshina Ruchulu franchise can generate every month:',
      sliderLabel: 'Estimated Monthly Outlet Sales Turnover:',
      monthlyCommissionLabel: 'Your Monthly 10% Commission:',
      annualReturnLabel: 'Projected Annual Return:',
      disclaimer: 'Note: Calculations are illustrative based on the 10% gross sales commission agreement. Actual earnings depend on location footfall and sales volume.'
    },
    categories: {
      title: 'Our 6 Culinary Heritage Ranges',
      subtitle: 'Pure, authentic flavors of Dakshina Bharatham made with heirloom recipes, wood-pressed oils, and zero preservatives.',
      tabs: {
        all: 'All Products',
        snacks: 'Snacks & Savouries',
        chikkis: 'Traditional Chikkis',
        pickles: 'Pickles (Veg & Non-Veg)',
        masalas: 'Masalas & Podis',
        millets: 'Millets & Health',
        staples: 'Kitchen Staples & Rice'
      },
      enquireWhatsapp: 'Enquire on WhatsApp',
      callToOrder: 'Call Store to Order'
    },
    landSecurity: {
      badge: 'Capital Protection Assurance',
      title: 'Why "Land Security" Makes All The Difference',
      description: 'Most franchises leave you with total capital risk if a retail venture fails. Dakshina Ruchulu provides an unprecedented layer of reassurance through Company-Provided Land Security.',
      pillars: [
        {
          title: 'Asset-Backed Reassurance',
          desc: 'Your financial investment is backed by verifiable land asset security provided by the company during the agreement tenure.'
        },
        {
          title: 'Formal Bilateral Agreement',
          desc: 'Clear legal documentation and transparent contractual terms detailing security clauses and operational standards.'
        },
        {
          title: 'Aligned Long-Term Interests',
          desc: 'Because the company manages operations and provides land security, our corporate team is 100% incentivized to make your outlet profitable.'
        }
      ]
    },
    about: {
      badge: 'Heritage & Vision',
      title: 'Preserving South India’s Culinary Soul',
      story: 'Dakshina Ruchulu was born from a deep reverence for the culinary heritage of Andhra Pradesh and Telangana. In a world of commercial food filled with chemical preservatives and artificial essence, we return to the roots: stone-pounded spices, cold-pressed oils from local farmers, and grandmother recipes perfected over generations.',
      missionTitle: 'Our Double Mission:',
      missionPoints: [
        'To supply pure, unadulterated, wholesome traditional food to every Telugu household worldwide.',
        'To empower salaried corporate professionals to build genuine business wealth through stress-free, professionally managed FOCO franchises.'
      ]
    },
    promise: {
      badge: 'Our Golden Quality Standard',
      title: 'The Dakshina Ruchulu Purity Promise',
      items: [
        { title: 'Zero Palm Oil', desc: 'We only cook in cold-pressed groundnut oil, sesame oil, and pure cow ghee.' },
        { title: 'No Chemical Preservatives', desc: 'Naturally preserved using rock salt, cold-pressed oil, turmeric, and lemon juice.' },
        { title: '100% Traditional Stone Grinding', desc: 'Slow-ground podis and masalas to retain essential volatile oils and deep fragrance.' },
        { title: 'FSSAI Certified Kitchens', desc: 'State-of-the-art hygiene, stainless steel machinery, and rigorous quality audits.' }
      ]
    },
    leadForm: {
      badge: 'Take the First Step',
      title: 'Request a Franchise Callback',
      subtitle: 'Leave your details to receive the comprehensive FOCO dossier and speak directly with our senior expansion director.',
      nameLabel: 'Full Name',
      phoneLabel: 'Mobile Number (WhatsApp Preferred)',
      cityLabel: 'Preferred City / District',
      modelLabel: 'Interested Investment Opportunity',
      models: {
        foco: 'FOCO Retail Franchise (₹6,00,000)',
        stockPoint: 'District Stock Point Hub (₹20,00,000)',
        general: 'Product Inquiry / Retail Partnership'
      },
      submitBtn: 'Submit & Get Callback',
      successMessage: 'Thank you! Our franchise leadership team will call you within 24 hours.',
      callImmediate: 'Need immediate answers? Call directly:'
    },
    footer: {
      tagline: 'Traditional Taste. Modern Business Opportunity.',
      description: 'South India’s trusted brand for authentic snacks, native pickles, millets, and asset-backed FOCO franchises.',
      contactHeader: 'Direct Contacts',
      quickLinksHeader: 'Quick Navigation',
      legalHeader: 'Legal & Disclaimer',
      disclaimerText: 'Earnings and commissions are performance-based as per FOCO agreement terms. Land security is provided under specific bilateral documentation. Dakshina Ruchulu does not offer guaranteed investment schemes.',
      rights: 'All Rights Reserved. Dakshina Ruchulu.'
    }
  },

  te: {
    nav: {
      brandName: 'దక్షిణ రుచులు',
      phone: '8885993088',
      email: 'dakshinaruchulu9@gmail.com',
      home: 'హోమ్',
      franchise: 'ఫోకో ఫ్రాంచైజ్',
      districtHub: 'డిస్ట్రిక్ట్ స్టాక్ పాయింట్',
      products: 'రుచులు & ఉత్పత్తులు',
      landSecurity: 'ల్యాండ్ సెక్యూరిటీ',
      about: 'మా గురించి',
      promise: 'మా ప్రమాణం',
      contact: 'సంప్రదించండి',
      enquireBtn: 'ఫ్రాంచైజ్ వివరాలు',
      callNow: 'కాల్ 8885993088',
      whatsapp: 'వాట్సాప్ చేయండి',
      langLabel: 'English'
    },
    hero: {
      badge: 'దక్షిణ భారతదేశపు ప్రముఖ ఆహార బ్రాండ్ & ఫ్రాంచైజ్ అవకాశం',
      titlePrimary: 'సాంప్రదాయ రుచులు.',
      titleSecondary: 'సువర్ణ వ్యాపార అవకాశం.',
      description: 'అచ్చమైన తెలుగు పిండివంటలు, ఘాటైన పచ్చళ్ళు, సహజసిద్ధమైన ఆహార ఉత్పత్తులు. కంపెనీ ద్వారా ల్యాండ్ సెక్యూరిటీ భరోసాతో FOCO ఫ్రాంచైజ్ వ్యాపార అవకాశం!',
      btnFranchise: '₹6 లక్షల FOCO ఫ్రాంచైజ్ వివరాలు',
      btnProducts: '6 రకాల ఉత్పత్తులను చూడండి',
      stats: {
        focoInvestment: '₹6,00,000',
        focoInvestmentLabel: 'FOCO పెట్టుబడి',
        commission: '10%',
        commissionLabel: 'అమ్మకాలపై కమీషన్',
        companyManaged: '100%',
        companyManagedLabel: 'కంపెనీయే నిర్వహిస్తుంది',
        landSecurity: 'భరోసా',
        landSecurityLabel: 'ల్యాండ్ సెక్యూరిటీ రక్షణ'
      }
    },
    foco: {
      sectionBadge: 'ఫ్రాంచైజీ ఓనర్ - కంపెనీ ఆపరేటెడ్ (FOCO)',
      headline: 'ఎంత కాలం వేరే వాళ్ళ కోసం పని చేస్తారు?',
      subheadline: 'మీకంటూ ఒక బిజినెస్ ఉండాలి... ఒక ఐడెంటిటీ ఉండాలి... బిజినెస్ ఓనర్ గా ఎదగాలని ఉందా?',
      teluguQuote: '“కానీ బిజినెస్ స్టార్ట్ చేయాలంటే ఇన్వెస్ట్‌మెంట్‌తో పాటు ల్యాండ్ సెక్యూరిటీ కూడా ఉంటే ఎంత బాగుంటుంది కదా? షాప్ రెంట్, స్టాఫ్ శాలరీలు, రోజువారీ ఆపరేషన్స్... అన్నీ కంపెనీయే హ్యాండిల్ చేస్తే ఎంత సౌకర్యం!”',
      slogan: 'మీ ఇన్వెస్ట్‌మెంట్. మీ ఫ్రాంచైజ్. మా మేనేజ్‌మెంట్!',
      sloganSub: 'మీ ఉద్యోగం మీదే. మీ ఫ్రాంచైజ్ మీదే. వ్యాపార నిర్వహణ మాదే.',
      investmentCard: {
        badge: 'అత్యల్ప రిస్క్ - ఉత్తమ రాబడి',
        investmentAmount: '₹6,00,000',
        investmentLabel: 'ఒకేసారి పెట్టుబడి',
        commissionRate: '10%',
        commissionLabel: 'అవుట్‌లెట్ సేల్స్ పై కమీషన్',
        landSecurityText: 'కంపెనీ ద్వారా ల్యాండ్ సెక్యూరిటీ భరోసా*',
        landSecurityNote: '*అగ్రిమెంట్ మరియు డాక్యుమెంటేషన్ నిబంధనలకు లోబడి'
      },
      responsibilities: {
        title: 'కంపెనీయే అన్ని బాధ్యతలను నిర్వహిస్తుంది',
        description: 'మీరు రోజూ షాప్ లో కూర్చోవలసిన అవసరం లేదు. మా ప్రొఫెషనల్ టీమ్ పూర్తి కార్యకలాపాలను చూసుకుంటుంది:',
        items: [
          { title: 'షాప్ రెంట్ & లీజు', desc: 'మంచి లొకేషన్ ఎంపిక, అగ్రిమెంట్ మరియు నెలవారీ రెంట్లు కంపెనీయే చెల్లిస్తుంది.' },
          { title: 'సిబ్బంది రిక్రూట్మెంట్ & శాలరీలు', desc: 'స్టాఫ్ ని నియమించడం, శిక్షణ ఇవ్వడం, శాలరీలు కంపెనీయే చెల్లిస్తుంది.' },
          { title: 'రోజువారీ బిజినెస్ ఆపరేషన్స్', desc: 'బిల్లింగ్, స్టాక్ నింపడం, కస్టమర్ సర్వీస్, కరెంటు బిల్లులు అన్నీ కంపెనీయే చూసుకుంటుంది.' },
          { title: 'రోజువారీ సేల్స్ రిపోర్ట్స్', desc: 'మీ మొబైల్ లోనే రోజూ ఎంత సేల్స్ జరిగాయో రిపోర్ట్స్ ద్వారా సులభంగా ట్రాక్ చేసుకోవచ్చు.' }
        ]
      },
      ctaCall: 'ఇప్పుడే కాల్ చేయండి: 8885993088',
      ctaBrochure: 'ఫ్రాంచైజ్ బ్రోచర్ పొందండి'
    },
    districtHub: {
      badge: 'జిల్లా సూపర్ స్టాకిస్ట్ & రీజినల్ డిస్ట్రిబ్యూషన్',
      title: 'డిస్ట్రిక్ట్ స్టాక్ పాయింట్ అవకాశం',
      tagline: 'ఒకే స్టాక్ పాయింట్. రెండు రెట్లు అమ్మకాల మార్గాలు.',
      investment: '₹20,00,000',
      investmentLabel: 'డిస్ట్రిక్ట్ స్టాక్ పాయింట్ పెట్టుబడి',
      returns: [
        { rate: '2%', label: 'మొత్తం జిల్లా సేల్స్ పై కమీషన్' },
        { rate: '1%', label: 'పెట్టుబడిపై నెలవారీ రీటెయినింగ్ బోనస్*' }
      ],
      features: [
        { title: 'కంపెనీ ద్వారా ఈవీ ఆటో (EV Auto) ఉచితం', desc: 'షాపులకు సరుకు డెలివరీ కోసం కంపెనీయే ఒక కమర్షియల్ ఎలక్ట్రిక్ ఆటోను అందిస్తుంది.' },
        { title: 'మార్గం 1: రిటైల్ అవుట్‌లెట్లు', desc: 'మీ జిల్లాలోని అన్ని దక్షిణ రుచులు స్టోర్లకు మీరు మెయిన్ సప్లయర్ గా ఉంటారు.' },
        { title: 'మార్గం 2: డైరెక్ట్ సెల్లింగ్ పార్టనర్స్', desc: 'ఇంటింటికీ సరుకు చేర్చే సేల్స్ ఏజెంట్లు మీ వద్దే స్టాక్ తీసుకుంటారు.' },
        { title: 'ల్యాండ్ సెక్యూరిటీ రక్షణ', desc: 'మీ ₹20 లక్షల పెట్టుబడికి కంపెనీ చట్టబద్ధమైన ల్యాండ్ సెక్యూరిటీని అందిస్తుంది.' }
      ],
      ctaBtn: 'డిస్ట్రిక్ట్ స్టాక్ పాయింట్ కు దరఖాస్తు చేయండి'
    },
    roiCalculator: {
      title: 'FOCO ఆదాయ కాలిక్యులేటర్',
      subtitle: 'మీ అవుట్‌లెట్ అమ్మకాల ఆధారంగా మీకు నెలకు ఎంత ఆదాయం వస్తుందో చూడండి:',
      sliderLabel: 'అవుట్‌లెట్ నెలవారీ అంచనా సేల్స్ టర్నోవర్:',
      monthlyCommissionLabel: 'మీ నెలవారీ 10% కమీషన్ ఆదాయం:',
      annualReturnLabel: 'సంవత్సరానికి అంచనా ఆదాయం:',
      disclaimer: 'గమనిక: ఈ లెక్కలు 10% గ్రాస్ సేల్స్ కమీషన్ ఆధారంగా ఉదాహరణ కోసం చూపబడ్డాయి. వాస్తవ ఆదాయం స్టోర్ అమ్మకాలపై ఆధారపడి ఉంటుంది.'
    },
    categories: {
      title: 'మా 6 రకాల సాంప్రదాయ ఆహార శ్రేణి',
      subtitle: 'అమ్మ చేతి కమ్మదనం, గానుగ నూనెలు, స్వచ్ఛమైన పదార్ధాలతో తయారుచేసిన దక్షిణ భారత రుచులు.',
      tabs: {
        all: 'అన్ని రకాలు',
        snacks: 'పిండివంటలు & స్నాక్స్',
        chikkis: 'సాంప్రదాయ చిక్కీలు',
        pickles: 'పచ్చళ్ళు (వెజ్ & నాన్-వెజ్)',
        masalas: 'మసాలాలు & పొడులు',
        millets: 'మిల్లెట్స్ & ఆరోగ్య ఉత్పత్తులు',
        staples: 'బియ్యం రకాలు & నిత్యావసరాలు'
      },
      enquireWhatsapp: 'వాట్సాప్ లో ఆర్డర్ / వివరాలు',
      callToOrder: 'స్టోర్ కి కాల్ చేయండి'
    },
    landSecurity: {
      badge: 'పెట్టుబడి భద్రత భరోసా',
      title: 'ల్యాండ్ సెక్యూరిటీ అంటే ఏమిటి? ఎందుకు ప్రత్యేకం?',
      description: 'సాధారణంగా ఏదైనా ఫ్రాంచైజీ తీసుకుంటే వ్యాపారం సరిగా నడవకపోతే మొత్తం పెట్టుబడి రిస్క్ లో పడుతుంది. కానీ దక్షిణ రుచులు మీ పెట్టుబడికి కంపెనీ ద్వారా ల్యాండ్ సెక్యూరిటీ భరోసాను కల్పిస్తుంది.',
      pillars: [
        {
          title: 'ఆస్తి ఆధారిత రక్షణ (Asset-Backed)',
          desc: 'అగ్రిమెంట్ ఉన్నంత కాలం మీ పెట్టుబడికి కంపెనీ ఆస్తిని సెక్యూరిటీగా చూపుతుంది.'
        },
        {
          title: 'స్పష్టమైన చట్టబద్ధ అగ్రిమెంట్',
          desc: 'పారదర్శకమైన నిబంధనలతో కూడిన లీగల్ అగ్రిమెంట్ సంతకం చేయబడుతుంది.'
        },
        {
          title: 'బాధ్యతాయుత నిర్వహణ',
          desc: 'కంపెనీయే అన్ని ఆపరేషన్స్ చూడటంతో పాటు సెక్యూరిటీ ఇవ్వడం వల్ల స్టోర్ ని విజయవంతం చేయడంపై కంపెనీకి పూర్తి నిబద్ధత ఉంటుంది.'
        }
      ]
    },
    about: {
      badge: 'వారసత్వం & లక్ష్యం',
      title: 'తెలుగు వారి సాంప్రదాయ ఆహార పరిమళం',
      story: 'రసాయనాలు, కృత్రిమ రంగులు నిండిన నేటి కాలంలో... మన ప్రాచీన తెలుగు రుచులను, గానుగ నూనెలను, రోట్లో దంచిన పొడులను మళ్లీ ప్రతి ఇంటికీ అందించాలనే సంకల్పంతో "దక్షిణ రుచులు" ప్రారంభమైంది.',
      missionTitle: 'మా రెండు ముఖ్య ఉద్దేశాలు:',
      missionPoints: [
        'ప్రపంచవ్యాప్తంగా ఉన్న ప్రతి తెలుగు కుటుంబానికి స్వచ్ఛమైన, ఆరోగ్యకరమైన ఆహారాన్ని అందించడం.',
        'ఉద్యోగం చేస్తూనే అదనపు ఆదాయం కోరుకునే వారికి ఎటువంటి టెన్షన్ లేని లాభదాయకమైన FOCO బిజినెస్ అవకాశాన్ని కల్పించడం.'
      ]
    },
    promise: {
      badge: 'మా నాణ్యతా ప్రమాణాలు',
      title: 'దక్షిణ రుచులు స్వచ్ఛతా ప్రతిజ్ఞ',
      items: [
        { title: 'పామాయిల్ వాడకం సున్నా', desc: 'కేవలం గానుగ వేరుశెనగ నూనె, నువ్వుల నూనె మరియు స్వచ్ఛమైన ఆవు నెయ్యితో మాత్రమే వంటలు.' },
        { title: 'ఎలాంటి ప్రిజర్వేటివ్స్ లేవు', desc: 'సహజసిద్ధమైన రాతి ఉప్పు, పసుపు, నిమ్మరసం, నూనెతో సాంప్రదాయ నిల్వ.' },
        { title: 'రోకటి పోటుతో విసిరిన పొడులు', desc: 'మసాలాల్లోని సహజ సువాసన పోకుండా రోట్లో దంచిన సాంప్రదాయ పద్ధతి.' },
        { title: 'FSSAI సర్టిఫైడ్ పరిశుభ్రత', desc: 'అత్యాధునిక స్టెయిన్‌లెస్ స్టీల్ కిచెన్లు మరియు కఠినమైన నాణ్యతా ప్రమాణాలు.' }
      ]
    },
    leadForm: {
      badge: 'వ్యాపార ఓనర్ గా మారండి',
      title: 'ఫ్రాంచైజ్ కాల్‌బ్యాక్ అభ్యర్థించండి',
      subtitle: 'మీ వివరాలను నమోదు చేయండి. మా సీనియర్ మేనేజ్‌మెంట్ బృందం స్వయంగా మీకు కాల్ చేసి పూర్తి వివరాలు అందిస్తుంది.',
      nameLabel: 'మీ పూర్తి పేరు',
      phoneLabel: 'మొబైల్ నంబర్ (WhatsApp)',
      cityLabel: 'మీ పట్టణం / జిల్లా',
      modelLabel: 'మీకు ఆసక్తి ఉన్న అవకాశం',
      models: {
        foco: 'FOCO రిటైల్ ఫ్రాంచైజ్ (₹6,00,000)',
        stockPoint: 'డిస్ట్రిక్ట్ స్టాక్ పాయింట్ హబ్ (₹20,00,000)',
        general: 'ఉత్పత్తుల సమాచారం / డీలర్‌షిప్'
      },
      submitBtn: 'వివరాలు పంపండి - కాల్ బ్యాక్ పొందండి',
      successMessage: 'ధన్యవాదాలు! మా ఫ్రాంచైజ్ టీమ్ 24 గంటలలోపు మీకు కాల్ చేస్తుంది.',
      callImmediate: 'వెంటనే మాట్లాడటానికి నేరుగా కాల్ చేయండి:'
    },
    footer: {
      tagline: 'సాంప్రదాయ రుచులు. సువర్ణ వ్యాపార అవకాశం.',
      description: 'దక్షిణ భారతదేశపు ప్రముఖ సాంప్రదాయ పిండివంటలు, ఘాటైన పచ్చళ్ళు, చిక్కీలు మరియు FOCO ఫ్రాంచైజ్ నెట్‌వర్క్.',
      contactHeader: 'సంప్రదించవలసిన నంబర్లు',
      quickLinksHeader: 'ముఖ్యమైన లింకులు',
      legalHeader: 'చట్టపరమైన సమాచారం',
      disclaimerText: 'అన్ని ఆదాయాలు మరియు కమీషన్లు FOCO ఒప్పంద నిబంధనల ప్రకారం స్టోర్ అమ్మకాలపై ఆధారపడి ఉంటాయి. ల్యాండ్ సెక్యూరిటీ నిబంధనలు అగ్రిమెంట్ డాక్యుమెంటేషన్‌కు లోబడి ఉంటాయి.',
      rights: 'సర్వహక్కులు ప్రత్యేకించబడ్డాయి. దక్షిణ రుచులు.'
    }
  }
};
export type ContentType = typeof content.en;
