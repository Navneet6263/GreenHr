// West + South India location content. Every intro, challenge, FAQ and native text is written for that place.
// LWF figures were checked on 2026-12-01 against the sourceUrl given; states without a verified figure omit `lwf`.
import type { CityInfo, StateInfo } from './types';

export const WS_STATES: StateInfo[] = [
  // ---------------------------------------------------------------- MAHARASHTRA
  {
    slug: 'maharashtra',
    name: 'Maharashtra',
    nativeName: 'महाराष्ट्र',
    lang: 'mr',
    langName: 'Marathi',
    intro:
      "Maharashtra's HR teams deal with two very different payrolls. Mumbai and Pune run on salaried office staff in banking, IT and media, while MIDC estates from Chakan and Talegaon to Waluj in Chhatrapati Sambhajinagar and Butibori near Nagpur run on shift workers, many of them on contract. The state's professional tax has its own quirks: women earning up to ₹25,000 a month are exempt, and the top slab pays ₹300 in February. GreenHR keeps shifts, leave, PF, ESIC and professional tax in one system, so a head office and a plant can close payroll together.",
    industries: [
      'Banking and financial services',
      'Automobiles and auto components',
      'IT and IT-enabled services',
      'Pharmaceuticals',
      'Film, TV and media',
      'Engineering and capital goods',
    ],
    shopsAct: 'Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017',
    lwf: {
      text: 'Maharashtra LWF is paid twice a year, for employees on the register on 30 June and 31 December: ₹25 from the employee and ₹75 from the employer each time, under the rates revised in 2024.',
      sourceUrl:
        'https://lexplosion.in/maharashtra-labour-welfare-fund-amendment-act-2024-notified-by-state-government-enhances-contribution-rates/',
    },
    nativeTitle: 'महाराष्ट्रातील व्यवसायांसाठी सोपे HR आणि payroll',
    nativeText:
      'मुंबईच्या ऑफिसपासून MIDC मधील कारखान्यापर्यंत सर्व कर्मचाऱ्यांची हजेरी, रजा आणि पगार एकाच GreenHR मध्ये. व्यवसाय कर, PF आणि ESIC ची कपात दर महिन्याच्या पगारासोबतच होते.',
    faqs: [
      {
        q: 'Does GreenHR deduct Maharashtra professional tax correctly, including the ₹300 February deduction?',
        a: 'Yes. Payroll applies the Maharashtra slabs (₹175 for men earning ₹7,501–10,000 a month, ₹200 above that and ₹300 in February). Under Maharashtra rules, women earning up to ₹25,000 a month have been exempt since April 2023.',
      },
      {
        q: 'Can GreenHR produce statutory registers for our Maharashtra establishments?',
        a: "Yes. GreenHR's statutory compliance module builds Form A–D registers (employees, wages, deductions and attendance) from the data already in attendance and payroll, alongside PF and ESIC reports.",
      },
      {
        q: 'Do we need a separate payroll for staff in Maharashtra and staff in other states?',
        a: 'No. One GreenHR payroll run covers employees in several states and applies each state’s professional tax slabs, so a Pune employee gets the Maharashtra slab and a Bengaluru employee gets Karnataka’s.',
      },
    ],
    photo: 'mumbai',
  },

  // ---------------------------------------------------------------- KARNATAKA
  {
    slug: 'karnataka',
    name: 'Karnataka',
    nativeName: 'ಕರ್ನಾಟಕ',
    lang: 'kn',
    langName: 'Kannada',
    intro:
      "Karnataka's workforce splits sharply between Bengaluru's IT services firms, global capability centres and startups, and an industrial base spread across the state: machine tools and garments in Peenya, aerospace precision work and foundries in Belagavi, steel around Ballari, and the port and refinery at Mangaluru. Since April 2025, professional tax is nil below ₹25,000 a month and ₹200 above it, with ₹300 in February. Employers also pay an annual Labour Welfare Fund contribution. GreenHR handles hiring, attendance, payroll and statutory deductions for both the tech office and the factory floor.",
    industries: [
      'IT services and global capability centres',
      'Startups and SaaS',
      'Aerospace and defence',
      'Garments and apparel',
      'Machine tools and engineering',
      'Biotechnology',
    ],
    shopsAct: 'Karnataka Shops and Commercial Establishments Act, 1961',
    lwf: {
      text: 'Karnataka LWF is paid once a year: ₹50 from the employee and ₹100 from the employer for each employee, deposited with the Karnataka Labour Welfare Board by 15 January (raised from ₹20 and ₹40 in January 2025).',
      sourceUrl:
        'https://greythr.freshdesk.com/support/solutions/articles/1060000148594-what-is-the-revised-karnataka-labour-welfare-fund-lwf-contribution-as-per-the-recent-amendment-',
    },
    nativeTitle: 'ಕರ್ನಾಟಕದ ಉದ್ಯಮಗಳಿಗೆ ಸರಳ HR ಮತ್ತು payroll',
    nativeText:
      'ಹಾಜರಾತಿ, ರಜೆ, ಸಂಬಳ ಮತ್ತು PF, ESIC, ವೃತ್ತಿ ತೆರಿಗೆ ಕಡಿತ — ಎಲ್ಲವೂ GreenHR ನಲ್ಲಿ ಒಂದೇ ಕಡೆ. ಬೆಂಗಳೂರಿನ ಕಚೇರಿಯಿಂದ ಬೆಳಗಾವಿಯ ಕಾರ್ಖಾನೆಯವರೆಗೆ ಪ್ರತಿ ಉದ್ಯೋಗಿಯ ದಾಖಲೆ ಸ್ಪಷ್ಟವಾಗಿರುತ್ತದೆ.',
    faqs: [
      {
        q: 'An employee in Karnataka earns ₹24,000 a month. Will GreenHR deduct professional tax?',
        a: "No. Under the slabs in force since April 2025, Karnataka professional tax starts at ₹25,000 a month, at ₹200 a month and ₹300 in February. GreenHR's payroll picks the slab from each employee's monthly salary.",
      },
      {
        q: 'We run a software office in Bengaluru and a manufacturing unit in Hubballi. Can leave rules differ between them?',
        a: 'Yes. GreenHR lets you create as many leave types as you need, each with its own carry-forward and monthly credit rules, so office staff and plant workers can follow different policies.',
      },
      {
        q: 'Does GreenHR cover the new labour codes for a Karnataka establishment?',
        a: "GreenHR's compliance module is built around the new labour codes and produces Form A–D registers, PF and ESIC records from your attendance and payroll data. Shops and offices are still registered under the Karnataka Shops and Commercial Establishments Act, 1961.",
      },
    ],
    photo: 'bengaluru',
  },

  // ---------------------------------------------------------------- TELANGANA
  {
    slug: 'telangana',
    name: 'Telangana',
    nativeName: 'తెలంగాణ',
    lang: 'te',
    langName: 'Telugu',
    intro:
      "Telangana's economy is concentrated around Hyderabad, but its HR problems are not all IT problems. Alongside the tech corridor in HITEC City and the Financial District, the state has bulk-drug and formulation plants in Patancheru, Pashamylaram, Bollaram and Jeedimetla, life-sciences research in Genome Valley, aerospace units at Adibatla, a large seed industry and the Kakatiya Mega Textile Park near Warangal. Professional tax is ₹150 a month for salaries of ₹15,001–20,000 and ₹200 above that. GreenHR runs shift attendance, site geo-fences and payroll for this mix from one login.",
    industries: [
      'IT and global capability centres',
      'Bulk drugs and pharmaceuticals',
      'Life sciences and biotech',
      'Aerospace and defence',
      'Seeds and agri-business',
      'Textiles',
    ],
    shopsAct: 'Telangana Shops and Establishments Act, 1988',
    lwf: {
      text: 'Telangana LWF is an annual contribution of ₹2 from the employee and ₹5 from the employer for each employee on the rolls on 31 December, paid to the Welfare Commissioner by 31 January.',
      sourceUrl: 'https://factohr.com/labour-welfare-fund/telangana/',
    },
    nativeTitle: 'తెలంగాణ వ్యాపారాలకు సులభమైన HR, payroll',
    nativeText:
      'హాజరు, సెలవులు, జీతాలు, PF, ESIC, వృత్తి పన్ను — అన్నీ GreenHR లో ఒకే చోట. హైదరాబాద్ ఆఫీసు నుంచి వరంగల్ యూనిట్ వరకు ప్రతి ఉద్యోగి వివరాలు మీ ఫోన్‌లోనే చూడవచ్చు.',
    faqs: [
      {
        q: 'How is professional tax calculated for a Hyderabad employee earning ₹18,000 a month?',
        a: "Telangana charges ₹150 a month on salaries from ₹15,001 to ₹20,000 and ₹200 above ₹20,000; nothing is due at ₹15,000 or below. So this employee pays ₹150, and GreenHR's payroll picks the slab from each month's gross salary.",
      },
      {
        q: 'Our pharma plant already uses biometric machines. Can GreenHR take that data?',
        a: "Yes. GreenHR's attendance module works with biometric devices, so punches from the plant's existing machines feed straight into shifts, overtime and late marks.",
      },
      {
        q: 'Which Shops Act applies to our office in Telangana?',
        a: 'Shops and commercial offices register under the Telangana Shops and Establishments Act, 1988, which the state adapted from the earlier Andhra Pradesh law. GreenHR keeps the employee, wage and attendance records your establishment maintains under it.',
      },
    ],
    photo: 'hyderabad',
  },

  // ---------------------------------------------------------------- ANDHRA PRADESH
  {
    slug: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    nativeName: 'ఆంధ్రప్రదేశ్',
    lang: 'te',
    langName: 'Telugu',
    intro:
      "Andhra Pradesh's employers are spread along a long coastline and an inland industrial belt, so few of them run a single-site workforce. Visakhapatnam has the port, the steel plant and the pharma units at Parawada; Sri City near the Tamil Nadu border hosts factories for many multinational brands; a car plant at Penukonda anchors an auto cluster in the south-west; and the Godavari and Krishna deltas drive aquaculture and seafood processing. Professional tax follows the same slabs as Telangana. GreenHR gives these scattered teams geo-fenced attendance, field tracking and a single payroll.",
    industries: [
      'Ports and logistics',
      'Steel and heavy engineering',
      'Pharmaceuticals',
      'Aquaculture and seafood processing',
      'Automobiles and components',
      'Electronics manufacturing',
    ],
    shopsAct: 'Andhra Pradesh Shops and Establishments Act, 1988',
    lwf: {
      text: 'Andhra Pradesh LWF is paid once a year: ₹30 from the employee and ₹70 from the employer for each employee, deducted in December and deposited by 31 January.',
      sourceUrl: 'https://www.greythr.com/wiki/acts/andhra-pradesh-labour-welfare-fund-act',
    },
    nativeTitle: 'ఆంధ్రప్రదేశ్ వ్యాపారాలకు HR, payroll ఇప్పుడు సులభం',
    nativeText:
      'పోర్టు, ఫార్మా, ఆక్వా — ఏ రంగమైనా ఉద్యోగుల హాజరు, సెలవులు, జీతాలను GreenHR లో ఒకే చోట నిర్వహించండి. PF, ESIC, వృత్తి పన్ను కోతలు జీతంతో పాటే లెక్కించబడతాయి.',
    faqs: [
      {
        q: "Are Andhra Pradesh professional tax slabs different from Telangana's?",
        a: "No. Both states charge nothing up to ₹15,000 a month, ₹150 from ₹15,001 to ₹20,000 and ₹200 above that. If you have staff in both states, GreenHR applies the right state to each employee's payroll.",
      },
      {
        q: 'Our shrimp processing unit near Bhimavaram hires seasonal workers. Can we onboard them quickly?',
        a: 'Send each new worker a self-onboarding link from GreenHR. They fill in their details and upload documents from their phone, and the record lands in core HR ready for payroll.',
      },
      {
        q: 'Can staff at our Sri City plant punch only when they are inside the plant?',
        a: "Yes. Set a geo-fence around each plant or site, and GreenHR accepts the punch only when the employee's phone is inside that boundary.",
      },
    ],
    photo: 'visakhapatnam',
  },

  // ---------------------------------------------------------------- TAMIL NADU
  {
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    nativeName: 'தமிழ்நாடு',
    lang: 'ta',
    langName: 'Tamil',
    intro:
      "Tamil Nadu has one of India's widest manufacturing bases, and much of it runs on shifts. Cars and electronics are made around Sriperumbudur and Oragadam, two-wheelers and electronics in Hosur, knitwear in Tiruppur, leather goods in Ambur and Ranipet, pumps and castings in Coimbatore, and fireworks and printing in Sivakasi, while Chennai's OMR corridor holds a large IT workforce. Professional tax is levied half-yearly by each local body, so the rate can differ between Chennai and a town panchayat. GreenHR carries shift attendance, overtime and leave into payroll with PF, ESIC and professional tax.",
    industries: [
      'Automobiles and auto components',
      'Electronics manufacturing',
      'Textiles and knitwear',
      'IT and IT-enabled services',
      'Pumps, motors and foundries',
      'Leather and footwear',
    ],
    shopsAct: 'Tamil Nadu Shops and Establishments Act, 1947',
    nativeTitle: 'தமிழ்நாட்டு நிறுவனங்களுக்கு எளிய HR மற்றும் payroll',
    nativeText:
      'வருகைப் பதிவு, விடுப்பு, சம்பளம், PF, ESIC — அனைத்தும் GreenHR-இல் ஒரே இடத்தில். சென்னை அலுவலகம் முதல் கோவை தொழிற்சாலை வரை ஒவ்வொரு ஊழியரின் பதிவும் தெளிவாக இருக்கும்.',
    faqs: [
      {
        q: "How does GreenHR handle Tamil Nadu's half-yearly professional tax?",
        a: "Tamil Nadu professional tax is charged on half-yearly income and is due by 30 September and 31 March, with each corporation, municipality or panchayat fixing its own rates. GreenHR deducts it in payroll; confirm your local body's current schedule when you set it up.",
      },
      {
        q: 'Our Tiruppur knitwear unit runs overtime in peak export months. Can GreenHR track it?',
        a: 'Yes. Attendance records shift timings and overtime for each worker, and approved overtime flows into the provisional payroll so you can check it before finalising.',
      },
      {
        q: 'Can a Hosur plant and a Chennai sales office run on one GreenHR account?',
        a: 'Yes. Each site gets its own geo-fence and shift roster, while payroll, PF and ESIC for both are processed together each month.',
      },
    ],
    photo: 'chennai',
  },

  // ---------------------------------------------------------------- KERALA
  {
    slug: 'kerala',
    name: 'Kerala',
    nativeName: 'കേരളം',
    lang: 'ml',
    langName: 'Malayalam',
    intro:
      "Kerala's private employers are mostly mid-sized: seafood exporters around Aroor and Kochi, spice traders, hospitals, hotels and houseboat operators, IT firms in Infopark and Technopark, and port and shipbuilding work at Kochi. Two workforce facts shape HR here. Many Keralites work in the Gulf, while much of the manual labour in construction, Perumbavoor's plywood mills and fish processing comes from other states, the workers Kerala calls guest workers. Professional tax is charged half-yearly by panchayats and municipalities. GreenHR helps employers onboard, track and pay both groups without paper files.",
    industries: [
      'Seafood processing and export',
      'Tourism and hospitality',
      'Healthcare',
      'IT and IT-enabled services',
      'Shipbuilding and port services',
      'Spices and plantation crops',
    ],
    shopsAct: 'Kerala Shops and Commercial Establishments Act, 1960',
    nativeTitle: 'കേരളത്തിലെ സ്ഥാപനങ്ങൾക്ക് ലളിതമായ HR, payroll',
    nativeText:
      'ഹാജർ, അവധി, ശമ്പളം, PF, ESIC എന്നിവയെല്ലാം GreenHR-ൽ ഒരിടത്ത്. കൊച്ചിയിലെ ഓഫീസ് മുതൽ തിരുവനന്തപുരത്തെ ശാഖ വരെ എല്ലാ ജീവനക്കാരുടെയും വിവരങ്ങൾ ഫോണിൽ തന്നെ കാണാം.',
    faqs: [
      {
        q: 'Kerala revised professional tax rates in October 2024. Which rates does GreenHR use?',
        a: 'The half-yearly slabs in force since 1 October 2024 run from ₹320 to ₹1,250 per half-year depending on income, with nothing due on half-yearly income below ₹12,000. GreenHR deducts state professional tax in payroll using these revised slabs.',
      },
      {
        q: 'Many of our workers are guest workers from other states. Can we keep their ID documents in GreenHR?',
        a: "Yes. Core HR stores each employee's records and documents, and the self-onboarding link lets a new worker upload ID proof from their own phone.",
      },
      {
        q: 'Our hotels in Kochi and Munnar work in rotating shifts. Can GreenHR manage the rosters?',
        a: "Yes. You can set shifts and rosters for each property, and attendance flags late arrivals and overtime against each employee's own shift.",
      },
    ],
    photo: 'kochi',
  },

  // ---------------------------------------------------------------- GUJARAT
  {
    slug: 'gujarat',
    name: 'Gujarat',
    nativeName: 'ગુજરાત',
    lang: 'gu',
    langName: 'Gujarati',
    intro:
      'Gujarat is a state of industrial estates. GIDC estates at Vatva, Naroda, Ankleshwar, Vapi and Dahej host chemical and pharma units; Morbi makes ceramic tiles; Rajkot makes engines and auto parts; Surat cuts diamonds and weaves synthetic fabric; and Jamnagar, Mundra and Kandla handle refining and cargo. Many of these units employ migrant workers. Professional tax is a flat ₹200 a month from ₹12,000 of salary, and inside municipal corporation limits such as Ahmedabad and Surat it is paid to the corporation rather than the state. GreenHR brings attendance, leave and payroll for such units into one place.',
    industries: [
      'Chemicals and petrochemicals',
      'Pharmaceuticals',
      'Textiles',
      'Diamond cutting and polishing',
      'Ceramics',
      'Ports and logistics',
    ],
    shopsAct: 'Gujarat Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2019',
    lwf: {
      text: 'Gujarat LWF is paid twice a year: ₹6 from the employee and ₹12 from the employer for each employee, deducted on 30 June and 31 December and deposited by 15 July and 15 January.',
      sourceUrl: 'https://www.greythr.com/wiki/acts/gujarat-labour-welfare-fund-act-1965',
    },
    nativeTitle: 'ગુજરાતના વેપાર-ઉદ્યોગ માટે સરળ HR અને payroll',
    nativeText:
      'હાજરી, રજા, પગાર અને PF, ESIC, વ્યવસાય વેરાની કપાત — બધું GreenHR માં એક જ જગ્યાએ. અમદાવાદની ઓફિસથી લઈને GIDC ના યુનિટ સુધી દરેક કર્મચારીનો હિસાબ સ્પષ્ટ રહે છે.',
    faqs: [
      {
        q: 'Professional tax in Gujarat changed in 2022. What does GreenHR deduct now?',
        a: "Since 1 April 2022, Gujarat charges nothing below ₹12,000 a month and a flat ₹200 a month at ₹12,000 and above. GreenHR's payroll applies that slab to each employee.",
      },
      {
        q: 'Can workers in a GIDC unit mark attendance on a biometric device instead of a phone?',
        a: "Yes. GreenHR's attendance module works with biometric devices as well as phone-based face attendance, and both feed the same shift and overtime records.",
      },
      {
        q: 'Can managers rate monthly targets for our sales team across Saurashtra?',
        a: 'Yes. Managers rate each person’s KPIs every month in GreenHR, and you can add 360° feedback where peers and reportees also review.',
      },
    ],
    photo: 'ahmedabad',
  },

  // ---------------------------------------------------------------- MADHYA PRADESH
  {
    slug: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    nativeName: 'मध्य प्रदेश',
    lang: 'hi',
    langName: 'Hindi',
    intro:
      "Madhya Pradesh sits at the centre of the country, and its employers lean on that. Pithampur near Indore and Mandideep near Bhopal are large auto, pharma and engineering clusters, while Dewas, Malanpur, Jabalpur and Gwalior add their own industrial areas. Cement around Satna and Katni, coal and power in Singrauli, soybean processing across Malwa, and warehousing fill out the picture. Professional tax works on annual salary: nothing up to ₹2.25 lakh, then ₹1,500, ₹2,000 or ₹2,500 a year, recovered in monthly instalments. GreenHR calculates this inside payroll along with PF and ESIC.",
    industries: [
      'Automobiles and auto components',
      'Pharmaceuticals',
      'Food processing and soybean',
      'Cement',
      'Textiles',
      'Logistics and warehousing',
    ],
    shopsAct: 'Madhya Pradesh Shops and Establishments Act, 1958',
    nativeTitle: 'मध्य प्रदेश के कारोबार के लिए आसान HR और payroll',
    nativeText:
      'हाज़िरी, छुट्टी, वेतन और PF, ESIC, वृत्ति कर की कटौती — सब कुछ GreenHR में एक ही जगह। इंदौर के दफ़्तर से पीथमपुर की फ़ैक्टरी तक हर कर्मचारी का हिसाब साफ़ रहता है।',
    faqs: [
      {
        q: 'How does GreenHR deduct Madhya Pradesh professional tax when the slabs are annual?',
        a: "MP professional tax is set on annual salary and recovered monthly: ₹125 a month for ₹2.25–3 lakh, and for higher slabs ₹166 or ₹208 a month with a slightly larger last instalment. GreenHR's payroll spreads the deduction this way.",
      },
      {
        q: 'Our agri-input company has field officers across Malwa and Nimar. Can GreenHR track their visits?',
        a: 'Yes. The field tracking app records each officer’s route, geo-tagged visits to dealers and farmers, and the distance covered, which helps when you settle travel claims.',
      },
      {
        q: 'Can employees in smaller MP towns without laptops use GreenHR?',
        a: 'Yes. The self-service portal runs on Android and iOS phones and on WhatsApp, so staff can check payslips and apply for leave without a computer.',
      },
    ],
    photo: 'indore',
  },
];

export const WS_CITIES: CityInfo[] = [
  // ================================================================ MAHARASHTRA
  {
    slug: 'mumbai',
    name: 'Mumbai',
    nativeName: 'मुंबई',
    state: 'maharashtra',
    landmark: 'Gateway of India',
    intro:
      "Mumbai's employers carry a mix that few cities have in one place: bank and insurance head offices at Nariman Point and BKC, media houses and production crews in Andheri and Goregaon, jewellery units at SEEPZ, and warehousing tied to the Mumbai and JNPA ports. Most of their staff commute long distances by local train, so a flooded track in July shows up as a wave of late marks the next morning. HR here needs flexible attendance rules, branch-level control and payroll that applies Maharashtra professional tax without manual fixes.",
    industries: [
      'Banking and financial services',
      'Film, TV and advertising',
      'Gems and jewellery',
      'Shipping and logistics',
      'Retail',
      'Pharmaceutical head offices',
    ],
    hubs: ['Bandra Kurla Complex', 'Nariman Point', 'Lower Parel', 'SEEPZ, Andheri East', 'Thane–Belapur MIDC, Navi Mumbai'],
    challenges: [
      {
        title: 'Late marks after train disruptions',
        text: 'When local trains stop during heavy rain, half an office can walk in late. Employees raise a regularisation request from the app, the manager approves it, and the late mark is cleared before payroll.',
        feature: 'attendance-management-software',
      },
      {
        title: 'Staff spread across many outlets',
        text: 'Retail and jewellery businesses run stores from Borivali to Vashi with a few people in each. A geo-fence around every store means staff can punch only from their own outlet.',
        feature: 'geo-fencing-attendance',
      },
      {
        title: 'Sales calls across the MMR',
        text: 'Insurance, pharma and distribution reps cover Thane, Navi Mumbai and the western suburbs in a day. GreenHR maps their route, tags each visit with its location and totals the distance.',
        feature: 'field-employee-tracking-app',
      },
    ],
    nativeTitle: 'मुंबईतील कंपन्यांसाठी GreenHR',
    nativeText:
      'लोकल उशिरा आली तरी कर्मचारी ॲपवरून हजेरी दुरुस्तीची विनंती पाठवतात आणि मॅनेजर ती लगेच मंजूर करतात. पगार, PF आणि व्यवसाय कराचा हिशोबही त्याच ठिकाणी होतो.',
    faqs: [
      {
        q: 'Our staff commute by local train. Can we excuse late arrivals on days the lines are disrupted without editing attendance by hand?',
        a: 'Yes. Employees raise a regularisation request from their phone, the manager approves it, and the corrected record goes into payroll.',
      },
      {
        q: 'Can employees at our BKC office check payslips and apply for leave on WhatsApp?',
        a: "Yes. GreenHR's self-service portal works on WhatsApp as well as Android, iOS and web, so staff can view payslips, check leave balances and apply for leave from their phone.",
      },
      {
        q: 'Our production house hires people for each project. Can GreenHR send offer letters and collect joining documents?',
        a: 'Yes. Generate offer letters in GreenHR, then send a self-onboarding link where the new hire fills in personal, bank and PF details and uploads documents.',
      },
    ],
    nearby: ['pune', 'surat'],
  },
  {
    slug: 'pune',
    name: 'Pune',
    nativeName: 'पुणे',
    state: 'maharashtra',
    landmark: 'Shaniwar Wada',
    intro:
      "Pune runs on two very different shift patterns. In Hinjewadi, Kharadi and Magarpatta, IT and engineering-services teams work general and late shifts with hybrid weeks. Out in Chakan, Talegaon and Pimpri-Chinchwad, auto and component plants rotate workers through A, B and C shifts, with contract labour alongside permanent staff. Pune's colleges also feed a steady supply of freshers, so joining paperwork never really stops. HR teams need rosters, overtime and contractor records on the plant side, and quick onboarding on the office side.",
    industries: [
      'Automobiles and auto components',
      'IT and engineering services',
      'Vaccines and pharmaceuticals',
      'Industrial machinery',
      'Education',
    ],
    hubs: ['Hinjewadi', 'Chakan MIDC', 'Magarpatta', 'Kharadi', 'Pimpri-Chinchwad MIDC'],
    challenges: [
      {
        title: 'Rotating shifts at Chakan plants',
        text: "Plant workers move between morning, afternoon and night shifts every week. Build the roster once in GreenHR and it marks late arrivals and calculates overtime against each worker's own shift.",
        feature: 'attendance-management-software',
      },
      {
        title: 'Contract labour on the same floor',
        text: 'Many plants run contractor-supplied workers next to permanent staff. GreenHR keeps PF, ESIC and Form A–D registers so the records are ready when an inspector or auditor asks.',
        feature: 'statutory-compliance-software',
      },
      {
        title: 'Fresher batches joining every quarter',
        text: 'IT and engineering firms in Hinjewadi bring in graduates in batches. Offer letters go out from GreenHR, and each hire completes documents through a self-onboarding link before day one.',
        feature: 'recruitment-onboarding-software',
      },
    ],
    nativeTitle: 'पुण्यातील IT कंपन्या आणि कारखान्यांसाठी HRMS',
    nativeText:
      'चाकणच्या प्लांटमधील तीन शिफ्ट असोत की हिंजवडीतील IT टीम, सर्वांची हजेरी आणि रजा GreenHR मध्ये एकत्र दिसते. नवीन कर्मचारी जॉइनिंगआधीच ऑनलाइन लिंकवरून आपली कागदपत्रे भरतात.',
    faqs: [
      {
        q: 'Our Chakan plant runs A, B and C shifts with weekly rotation. Can GreenHR handle the roster and overtime?',
        a: "Yes. You define the shifts and the rotation once; attendance then checks every punch against the worker's shift and records late marks and overtime for payroll.",
      },
      {
        q: 'Can a plant supervisor in Pimpri-Chinchwad see who has not reported before the shift starts?',
        a: 'Yes. With face-recognition attendance on the phone, the supervisor sees a live daily report of who has punched in and who has not.',
      },
      {
        q: 'We review our Hinjewadi engineers every month. Can GreenHR replace our spreadsheets?',
        a: 'Yes. Managers rate each engineer against KPIs monthly in GreenHR, and you can add 360° feedback from peers and team members.',
      },
    ],
    nearby: ['mumbai'],
  },
  {
    slug: 'nagpur',
    name: 'Nagpur',
    nativeName: 'नागपूर',
    state: 'maharashtra',
    landmark: 'Deekshabhoomi',
    intro:
      'Nagpur sits close to the geographic centre of India, which makes it a natural base for distribution. Warehouses at Wadi on the Amravati Road, the MIHAN SEZ beside the airport, and manufacturing units in Butibori and Hingna MIDC all employ people who serve the whole of Vidarbha. The city is also the headquarters of Western Coalfields, with thermal power stations at Koradi and Khaperkheda nearby. For HR, that means sales staff on the road across several districts, warehouse teams on shifts, and plant payrolls that mix salaried and contract workers.',
    industries: [
      'Logistics and warehousing',
      'Coal mining and power',
      'Food processing and oranges',
      'Textiles and manufacturing',
      'IT and aviation services in MIHAN',
    ],
    hubs: ['MIHAN SEZ', 'Butibori MIDC', 'Hingna MIDC', 'Wadi'],
    challenges: [
      {
        title: 'Distribution teams across Vidarbha',
        text: "Sales and distribution staff cover Wardha, Chandrapur, Amravati and Yavatmal from Nagpur. GreenHR's field app records the route, tags every dealer visit and calculates distance for travel claims.",
        feature: 'field-employee-tracking-app',
      },
      {
        title: 'Warehouses on the city edge',
        text: 'Godowns in Wadi and around MIHAN are often spread over several sheds. A geo-fence around each site lets loaders and supervisors punch only when they are actually there.',
        feature: 'geo-fencing-attendance',
      },
      {
        title: 'Checking plant payroll before closing',
        text: 'MIDC units in Butibori and Hingna deal with overtime, arrears and deductions every month. GreenHR runs a provisional payroll you can check line by line, then closes the final payroll in one click.',
        feature: 'payroll-software',
      },
    ],
    nativeTitle: 'नागपूरच्या व्यवसायांसाठी हजेरी आणि पगार सोपा',
    nativeText:
      'विदर्भात फिरणाऱ्या सेल्स टीमच्या भेटी आणि प्रवासाचे अंतर ॲपमध्येच नोंदवले जाते. बुटीबोरी किंवा हिंगणा MIDC मधील युनिटचा पगार आधी तात्पुरता तपासा, मग एका क्लिकवर अंतिम करा.',
    faqs: [
      {
        q: 'Our salespeople travel from Nagpur to Chandrapur and Amravati. Can GreenHR show the distance they covered?',
        a: "Yes. The field tracking app shows each person's route on a map, with geo-tagged visits and the total distance travelled for the day.",
      },
      {
        q: 'Can we review payroll before it is final? Our Butibori unit often has overtime corrections.',
        a: 'Yes. GreenHR first creates a provisional payroll so you can fix overtime or deductions, and then generates the final payroll in one click.',
      },
      {
        q: 'Do women employees in our Nagpur office pay professional tax?',
        a: "Under Maharashtra rules, women earning up to ₹25,000 a month are exempt. Above that they pay ₹200 a month and ₹300 in February.",
      },
    ],
    nearby: ['bhopal', 'hyderabad'],
  },

  // ================================================================ KARNATAKA
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    nativeName: 'ಬೆಂಗಳೂರು',
    state: 'karnataka',
    landmark: 'Vidhana Soudha',
    intro:
      "Bengaluru's employers compete for one of India's largest pools of software engineers. IT services firms, global capability centres and startups along the Outer Ring Road, Whitefield, Manyata and Electronic City hire constantly and lose people just as fast. The city also has an older industrial side: machine-tool and garment units in Peenya, aerospace and defence suppliers around HAL, and biotech firms in Electronic City. HR teams have to onboard quickly, review performance often, and still run shift attendance for factory workers.",
    industries: [
      'IT services and GCCs',
      'Startups and SaaS',
      'Aerospace and defence',
      'Electronics and semiconductor design',
      'Garments',
      'Biotechnology',
    ],
    hubs: ['Outer Ring Road', 'Whitefield', 'Electronic City', 'Manyata Tech Park', 'Peenya Industrial Area'],
    challenges: [
      {
        title: 'Hiring that never pauses',
        text: 'Startups and GCCs on the Outer Ring Road may have new joiners every week. Offer letters and self-onboarding links from GreenHR get PAN, bank and PF details in before the laptop is issued.',
        feature: 'recruitment-onboarding-software',
      },
      {
        title: 'Reviews that keep engineers',
        text: 'With other offers always on the table, waiting a year for feedback costs people. Managers rate KPIs monthly in GreenHR and can run 360° reviews, so appraisals rest on the whole year.',
        feature: 'performance-management-system',
      },
      {
        title: 'Garment and machine-tool shifts in Peenya',
        text: "Peenya's units run shift floors with overtime in busy months. Biometric punches flow into GreenHR's attendance module, which marks late arrivals and calculates overtime per shift.",
        feature: 'attendance-management-software',
      },
    ],
    nativeTitle: 'ಬೆಂಗಳೂರಿನ ಕಂಪನಿಗಳಿಗೆ GreenHR',
    nativeText:
      'ಹೊಸ ನೇಮಕಾತಿಗೆ ಆಫರ್ ಲೆಟರ್ ಕಳುಹಿಸುವುದರಿಂದ ಹಿಡಿದು ತಿಂಗಳ ಸಂಬಳದವರೆಗೆ ಎಲ್ಲವೂ ಒಂದೇ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ. ಉದ್ಯೋಗಿಗಳು ತಮ್ಮ ಫೋನ್‌ನಿಂದಲೇ ರಜೆ ಕೇಳಬಹುದು ಮತ್ತು payslip ನೋಡಬಹುದು.',
    faqs: [
      {
        q: 'We are a 40-person startup in HSR Layout with no HR team. Can the founders run payroll on GreenHR?',
        a: 'Yes. GreenHR prepares a provisional payroll with PF, ESIC, professional tax and TDS for you to check, and the final payroll is one click after that.',
      },
      {
        q: 'Can our Whitefield office and our Peenya plant follow different leave policies?',
        a: 'Yes. Create separate leave types with their own carry-forward and monthly credit rules, and assign them to office and plant staff as needed.',
      },
      {
        q: 'Does GreenHR calculate TDS for our engineers?',
        a: 'Yes. Payroll calculates TDS along with PF, ESIC and Karnataka professional tax, and the deductions show on each payslip.',
      },
    ],
    nearby: ['mysuru', 'chennai', 'coimbatore'],
  },
  {
    slug: 'mysuru',
    name: 'Mysuru',
    nativeName: 'ಮೈಸೂರು',
    state: 'karnataka',
    landmark: 'Mysore Palace',
    intro:
      "Mysuru's economy is smaller than Bengaluru's but more mixed. Tourism and hospitality peak around Dasara, when hotels and travel operators need extra hands. Engineering, auto-component and electronics plants operate in the Hebbal, Metagalli and Hootagalli industrial areas, with food and FMCG units at Nanjangud. The city is also known for Mysore silk and sandalwood, and its IT and training campuses employ engineers from across India. HR here means seasonal rosters, plant compliance and field staff covering Mandya, Hassan and Chamarajanagar.",
    industries: [
      'Tourism and hospitality',
      'Auto components and engineering',
      'Silk and sandalwood products',
      'IT and training',
      'Food processing',
    ],
    hubs: ['Hebbal Industrial Area', 'Metagalli Industrial Area', 'Hootagalli Industrial Area', 'Nanjangud Industrial Area'],
    challenges: [
      {
        title: 'Dasara season rosters',
        text: "Hotels and tour operators stretch their shifts through Dasara and the weeks around it. GreenHR rosters can be changed for the season, and overtime is counted against each person's shift.",
        feature: 'attendance-management-software',
      },
      {
        title: 'Compliance for industrial-area plants',
        text: 'Plants in Hootagalli and Nanjangud employ permanent and contract workers under PF and ESIC. GreenHR keeps those contributions and the Form A–D registers in order every month.',
        feature: 'statutory-compliance-software',
      },
      {
        title: 'Sales staff across south Karnataka',
        text: 'Distributors and agri-input firms send staff to Mandya, Hassan and Chamarajanagar. The field app shows each visit with a geo-tag and the kilometres covered.',
        feature: 'field-employee-tracking-app',
      },
    ],
    nativeTitle: 'ಮೈಸೂರಿನ ಉದ್ಯಮಗಳಿಗೆ ಸುಲಭ ಹಾಜರಾತಿ',
    nativeText:
      'ದಸರಾ ಸಮಯದಲ್ಲಿ ಹೋಟೆಲ್ ಸಿಬ್ಬಂದಿಯ ಶಿಫ್ಟ್ ಬದಲಾದರೂ ರೋಸ್ಟರ್ ಮತ್ತು ಓವರ್‌ಟೈಮ್ ಲೆಕ್ಕವನ್ನು GreenHR ನೋಡಿಕೊಳ್ಳುತ್ತದೆ. ಹೆಬ್ಬಾಳ ಮತ್ತು ಹೂಟಗಳ್ಳಿ ಕೈಗಾರಿಕಾ ಪ್ರದೇಶದ ಘಟಕಗಳ PF, ESIC ದಾಖಲೆಗಳೂ ಸಿದ್ಧವಾಗಿರುತ್ತವೆ.',
    faqs: [
      {
        q: 'We add temporary staff at our hotel during Dasara. Can they be onboarded and exited quickly?',
        a: 'Yes. Send them a self-onboarding link to fill in their details, and when the season ends, record the exit in core HR so the records stay complete.',
      },
      {
        q: 'Our plant is in Hootagalli and our office is in the city. Can attendance be restricted to each location?',
        a: 'Yes. Set separate geo-fences for the plant and the office; employees can punch only inside the boundary assigned to them.',
      },
      {
        q: 'Does GreenHR deduct the ₹300 February professional tax for Karnataka employees?',
        a: "Yes, for employees earning ₹25,000 or more a month. Karnataka's ₹200 monthly deduction becomes ₹300 in February, taking the year to ₹2,500, and GreenHR's payroll handles that month.",
      },
    ],
    nearby: ['bengaluru', 'coimbatore'],
  },

  // ================================================================ TELANGANA
  {
    slug: 'hyderabad',
    name: 'Hyderabad',
    nativeName: 'హైదరాబాద్',
    state: 'telangana',
    landmark: 'Charminar',
    intro:
      "Hyderabad's two big employer groups sit on opposite sides of the city. To the west, HITEC City, Gachibowli and the Financial District hold IT firms and global capability centres. On the northern edges, bulk-drug and formulation plants run around Patancheru, Pashamylaram and Jeedimetla, and research labs cluster in Genome Valley near Shamirpet. One side needs fast hiring and structured reviews; the other runs round-the-clock shifts, often with contract workers on biometric machines. Many companies have both and want them on one HR system.",
    industries: [
      'IT and global capability centres',
      'Bulk drugs and formulations',
      'Biotech and life-sciences research',
      'Aerospace and defence',
      'Healthcare',
    ],
    hubs: [
      'HITEC City',
      'Gachibowli and Financial District',
      'Genome Valley',
      'Patancheru–Pashamylaram industrial area',
      'IDA Jeedimetla',
    ],
    challenges: [
      {
        title: 'Round-the-clock pharma shifts',
        text: 'API and formulation plants run three shifts with strict handovers. GreenHR takes punches from biometric devices and checks them against each roster, flagging late marks and overtime.',
        feature: 'attendance-management-software',
      },
      {
        title: 'Several sites, one company',
        text: 'A pharma group may have a plant in Pashamylaram, a lab in Genome Valley and an office in Gachibowli. A geo-fence for each site stops anyone punching from the wrong campus.',
        feature: 'geo-fencing-attendance',
      },
      {
        title: 'Keeping IT reviews regular',
        text: 'Product and GCC teams in the Financial District expect frequent feedback. Monthly KPI ratings and 360° reviews in GreenHR give managers a record to base increments on.',
        feature: 'performance-management-system',
      },
    ],
    nativeTitle: 'హైదరాబాద్ కంపెనీలకు GreenHR',
    nativeText:
      'ఫార్మా ప్లాంట్ షిఫ్టులైనా, HITEC City లోని IT టీమ్ అయినా, ప్రతి ఉద్యోగి హాజరు తన సైట్ పరిధిలోనే నమోదవుతుంది. నెలాఖరున జీతాల లెక్క ఒక్క క్లిక్‌తో పూర్తవుతుంది.',
    faqs: [
      {
        q: 'Can staff across our Genome Valley and Patancheru sites punch only inside their own site?',
        a: "Yes. Each site gets its own geo-fence, and GreenHR accepts a punch only when the employee's phone is inside their assigned boundary.",
      },
      {
        q: 'Our contract workers at the plant do not carry smartphones. How do they mark attendance?',
        a: "They can keep using the plant's biometric machines. GreenHR's attendance module reads those punches alongside app-based attendance from other staff.",
      },
      {
        q: 'Can we issue offer letters and onboard new hires remotely?',
        a: 'Yes. Offer letters are issued from GreenHR, and joiners complete personal, bank and statutory details through a link on their phone, so HR is not chasing paper on joining day.',
      },
    ],
    nearby: ['vijayawada'],
  },

  // ================================================================ ANDHRA PRADESH
  {
    slug: 'visakhapatnam',
    name: 'Visakhapatnam',
    nativeName: 'విశాఖపట్నం',
    state: 'andhra-pradesh',
    landmark: 'RK Beach',
    intro:
      'Visakhapatnam is a port city with heavy industry behind it. The port, the Visakhapatnam Steel Plant, the HPCL refinery and Hindustan Shipyard employ large workforces, and the pharma units of Jawaharlal Nehru Pharma City at Parawada and the SEZ at Atchutapuram add many more. The Eastern Naval Command is headquartered here, and IT firms work out of the Rushikonda hills. Much of the private-sector work is shift-based and contract-heavy, with logistics firms moving people between docks, yards and warehouses.',
    industries: [
      'Ports and shipping',
      'Steel',
      'Pharmaceuticals',
      'Petroleum refining',
      'Shipbuilding',
      'IT and IT-enabled services',
    ],
    hubs: ['Visakhapatnam Port area', 'Jawaharlal Nehru Pharma City, Parawada', 'Atchutapuram SEZ', 'Rushikonda IT Park'],
    challenges: [
      {
        title: 'Shift crews at pharma units',
        text: 'Units in Parawada run continuous production with rotating crews. GreenHR rosters each crew and records overtime when a shift runs long.',
        feature: 'attendance-management-software',
      },
      {
        title: 'Contract workers in port logistics',
        text: 'Stevedoring and logistics firms rely on contract labour whose PF and ESIC must be accounted for. GreenHR calculates the contributions and keeps the statutory registers ready.',
        feature: 'statutory-compliance-software',
      },
      {
        title: 'Punching from the right yard',
        text: 'Logistics staff move between the port, container freight stations and warehouses. Geo-fences around each yard make sure punches come only from the site a person is posted to.',
        feature: 'geo-fencing-attendance',
      },
    ],
    nativeTitle: 'విశాఖపట్నం సంస్థలకు GreenHR',
    nativeText:
      'పరవాడ ఫార్మా యూనిట్ల నుంచి పోర్టు లాజిస్టిక్స్ వరకు, షిఫ్టుల వారీగా హాజరు, ఓవర్‌టైమ్ ఆటోమేటిక్‌గా నమోదవుతాయి. కాంట్రాక్ట్ కార్మికుల PF, ESIC రికార్డులు కూడా సిద్ధంగా ఉంటాయి.',
    faqs: [
      {
        q: 'Our pharma unit at Parawada uses contract workers through agencies. Can GreenHR keep their PF and ESIC records?',
        a: 'If you add them to GreenHR, their attendance, PF and ESIC sit in the same compliance records and Form A–D registers as your direct staff.',
      },
      {
        q: 'Can managers see each morning who has reported at the yard?',
        a: 'Yes. With face-recognition attendance, staff punch on their phones after a face check, and the manager gets a live report of who is present.',
      },
      {
        q: 'How much professional tax does a Visakhapatnam employee on ₹25,000 a month pay?',
        a: "₹200 a month, since Andhra Pradesh charges ₹200 on salaries above ₹20,000. GreenHR's payroll deducts it every month along with PF and ESIC.",
      },
    ],
    nearby: ['vijayawada', 'bhubaneswar'],
  },
  {
    slug: 'vijayawada',
    name: 'Vijayawada',
    nativeName: 'విజయవాడ',
    state: 'andhra-pradesh',
    landmark: 'Prakasam Barrage',
    intro:
      "Vijayawada is Andhra Pradesh's trading and transport centre. Its railway junction is one of the busiest in South India, its Autonagar is a large automobile-repair and spare-parts hub, and wholesale trade in rice, cloth and hardware moves through its markets. Kondapalli has an industrial development area with a thermal power station nearby, and the capital region of Amaravati sits just upriver. Employers here are mostly traders, dealers, transporters and coaching institutes, with sales teams covering the delta towns.",
    industries: [
      'Wholesale trade',
      'Automobile dealers and workshops',
      'Transport and logistics',
      'Education and coaching',
      'Rice and agri-processing',
    ],
    hubs: ['Autonagar', 'Kondapalli Industrial Development Area', 'Governorpet', 'Benz Circle'],
    challenges: [
      {
        title: 'Sales staff in the delta towns',
        text: "Dealers and distributors send staff to Gudivada, Machilipatnam, Eluru and Guntur. GreenHR's field app logs each visit with a location tag and the distance driven.",
        feature: 'field-employee-tracking-app',
      },
      {
        title: 'Showrooms and workshops on one payroll',
        text: 'An automobile dealer may run a showroom on the highway and a workshop in Autonagar. Provisional payroll lets you check both sets of salaries and deductions before you finalise.',
        feature: 'payroll-software',
      },
      {
        title: 'Leave rules for teaching staff',
        text: 'Coaching institutes give faculty different leave from office staff and often restrict leave near exams. Separate leave types in GreenHR carry their own credit and carry-forward rules.',
        feature: 'leave-management-system',
      },
    ],
    nativeTitle: 'విజయవాడ వ్యాపారాలకు సులభమైన హాజరు, జీతాలు',
    nativeText:
      'చుట్టుపక్కల జిల్లాల్లో తిరిగే సేల్స్ సిబ్బంది విజిట్లు, ప్రయాణ దూరం యాప్‌లోనే కనిపిస్తాయి. ఆటోనగర్ వర్క్‌షాప్‌ల నుంచి షోరూమ్‌ల వరకు అందరి జీతాలు ఒకే సిస్టమ్‌లో లెక్కించవచ్చు.',
    faqs: [
      {
        q: 'Can we confirm our godown staff are actually at the godown when they punch in?',
        a: 'Yes. Put a geo-fence around the godown, and GreenHR accepts a punch only from inside that boundary.',
      },
      {
        q: 'Our teachers follow different leave rules from our admin staff. Can GreenHR handle that?',
        a: 'Yes. Leave types are unlimited and each can have its own monthly credit and carry-forward rule; HR can also grant leave directly to any employee.',
      },
      {
        q: 'Most of our employees use WhatsApp more than email. Can they apply for leave there?',
        a: "Yes. GreenHR's self-service portal works on WhatsApp, so staff can apply for leave and check their balance in the app they already use.",
      },
    ],
    nearby: ['hyderabad', 'visakhapatnam'],
  },

  // ================================================================ TAMIL NADU
  {
    slug: 'chennai',
    name: 'Chennai',
    nativeName: 'சென்னை',
    state: 'tamil-nadu',
    landmark: 'Kapaleeshwarar Temple',
    intro:
      "Chennai's industrial belt runs west and south-west of the city along the Sriperumbudur–Oragadam corridor, where car makers, component suppliers and electronics plants run three shifts. Older estates at Guindy and Ambattur house engineering units, while the IT corridor on Old Mahabalipuram Road employs a large salaried workforce from Sholinganallur to Siruseri. The port and Ennore handle cargo, and large hospitals draw patients from across India. Each keeps a different clock, and HR teams have to run shift plants and office teams side by side.",
    industries: [
      'Automobiles and auto components',
      'Electronics manufacturing',
      'IT and IT-enabled services',
      'Healthcare',
      'Ports and logistics',
      'Engineering',
    ],
    hubs: ['Sriperumbudur', 'Oragadam', 'Old Mahabalipuram Road (OMR)', 'Ambattur Industrial Estate', 'Guindy Industrial Estate'],
    challenges: [
      {
        title: 'No proxy punches on big shop floors',
        text: "Plants around Oragadam and Sriperumbudur put hundreds of workers on a shift, which makes buddy punching easy. GreenHR verifies each punch against the worker's face and gives supervisors a live report of who is in.",
        feature: 'face-recognition-attendance',
      },
      {
        title: 'Half-yearly professional tax',
        text: "Greater Chennai Corporation collects professional tax on half-yearly income, due by 30 September and 31 March. GreenHR includes it in payroll, so each employee's deduction follows the corporation's slab.",
        feature: 'statutory-compliance-software',
      },
      {
        title: 'Leave policies for hospital staff',
        text: 'Hospitals run nurses and technicians on shifts with different leave entitlements from office staff. Custom leave types with their own credit and carry-forward rules keep each group separate.',
        feature: 'leave-management-system',
      },
    ],
    nativeTitle: 'சென்னை நிறுவனங்களுக்கு GreenHR',
    nativeText:
      'ஒரகடம், ஸ்ரீபெரும்புதூர் ஆலைகளின் ஷிஃப்ட் வருகையும் ஓவர்டைமும் தானாகக் கணக்கிடப்படும். OMR அலுவலக ஊழியர்கள் தங்கள் போனிலேயே விடுப்புக்கு விண்ணப்பிக்கலாம், payslip பார்க்கலாம்.',
    faqs: [
      {
        q: 'Which professional tax rates does GreenHR use for employees in Chennai?',
        a: "Greater Chennai Corporation's half-yearly slabs, effective from 1 October 2024, start at ₹180 for half-yearly income of ₹21,001–30,000 and go up to ₹1,250 above ₹75,000. GreenHR's payroll applies these to staff in Chennai.",
      },
      {
        q: 'Our plant is in Oragadam and our sales office is on OMR. Can each team punch only from its own premises?',
        a: 'Yes. Draw a geo-fence around each location and assign employees to it; punches from outside the boundary are not accepted.',
      },
      {
        q: 'Can new operators join without coming to the HR desk for paperwork?',
        a: 'Yes. Send a self-onboarding link; the operator fills in personal, bank and PF details and uploads documents from their phone.',
      },
    ],
    nearby: ['bengaluru', 'vijayawada'],
  },
  {
    slug: 'coimbatore',
    name: 'Coimbatore',
    nativeName: 'கோயம்புத்தூர்',
    state: 'tamil-nadu',
    landmark: 'Marudamalai Temple',
    intro:
      "Coimbatore is a city of small and mid-sized manufacturers. It makes a large share of India's pumps and motors, along with wet grinders, castings from its foundries, textile machinery, and yarn from spinning mills around the district. Many of these are family-run firms that have grown to a few hundred workers, with sales networks across Tamil Nadu and Kerala. IT has grown too, around Saravanampatti and the Tidel Park. HR here is often one person handling attendance, overtime and statutory compliance for a factory that never had a system.",
    industries: [
      'Pumps and motors',
      'Textiles and spinning mills',
      'Foundries and castings',
      'Wet grinders and home appliances',
      'Textile machinery',
      'IT services',
    ],
    hubs: ['SIDCO Industrial Estate, Kurichi', 'Ganapathy', 'Peelamedu', 'Saravanampatti', 'Avinashi Road'],
    challenges: [
      {
        title: 'Shifts and overtime in foundries',
        text: "Foundries and machine shops run long shifts with overtime in busy months. GreenHR records each worker's shift, late arrival and overtime and passes them straight into payroll.",
        feature: 'attendance-management-software',
      },
      {
        title: 'Dealer networks in two states',
        text: 'Pump and motor makers keep sales staff on the road across Tamil Nadu and Kerala. The field app records routes, geo-tagged dealer visits and the distance for each day.',
        feature: 'field-employee-tracking-app',
      },
      {
        title: 'Mill workers and statutory records',
        text: 'Spinning mills employ large numbers of workers, many of them hired from other states. GreenHR keeps PF, ESIC and the Form A–D registers current for every worker.',
        feature: 'statutory-compliance-software',
      },
    ],
    nativeTitle: 'கோவை தொழில்களுக்கு எளிய வருகை, சம்பள மேலாண்மை',
    nativeText:
      'பம்ப், மோட்டார் மற்றும் ஃபவுண்டரி ஆலைகளின் ஷிஃப்ட் வாரியான வருகையும் ஓவர்டைம் கணக்கும் GreenHR-இல் நேரடியாகத் தெரியும். மாநிலம் முழுவதும் சுற்றும் விற்பனை ஊழியர்களின் பயணமும் ஆப்பிலேயே பதிவாகும்.',
    faqs: [
      {
        q: 'We are a family-run pump manufacturer with one HR person. Can GreenHR replace our attendance register and Excel payroll?',
        a: 'Yes. Attendance, leave and payroll sit in one place; GreenHR prepares a provisional payroll with PF, ESIC and professional tax, and you finalise it in one click.',
      },
      {
        q: 'Can our salespeople in Kerala and Tamil Nadu record dealer visits?',
        a: 'Yes. Each visit is geo-tagged in the field app, and managers see the route and kilometres covered on a map.',
      },
      {
        q: 'Does Coimbatore follow the same professional tax rates as Chennai?',
        a: "Not necessarily. In Tamil Nadu each local body sets its own half-yearly rates within the law, so Coimbatore Corporation's schedule can differ from Chennai's; enter your corporation's slabs when you set up payroll in GreenHR.",
      },
    ],
    nearby: ['kochi', 'mysuru', 'bengaluru'],
  },

  // ================================================================ KERALA
  {
    slug: 'kochi',
    name: 'Kochi',
    nativeName: 'കൊച്ചി',
    state: 'kerala',
    landmark: 'Chinese fishing nets',
    intro:
      "Kochi is Kerala's commercial capital and its busiest port. Container traffic moves through the Vallarpadam terminal, ships are built and repaired at Cochin Shipyard, and the refinery at Ambalamugal and the chemical units of Eloor–Edayar run continuous operations. Seafood processors around Aroor and plywood mills in Perumbavoor rely heavily on workers from other states, while Infopark and the SEZ in Kakkanad employ IT staff. Employers here juggle shift workers, a fast-changing migrant workforce and white-collar teams.",
    industries: [
      'Ports and logistics',
      'Shipbuilding',
      'Seafood processing and export',
      'Petroleum refining and chemicals',
      'IT and IT-enabled services',
      'Tourism',
    ],
    hubs: ['Infopark, Kakkanad', 'Cochin Special Economic Zone', 'Willingdon Island', 'Eloor–Edayar industrial belt', 'Vallarpadam'],
    challenges: [
      {
        title: 'Onboarding guest workers quickly',
        text: 'Seafood and plywood units take on workers from Assam, West Bengal and Odisha, some of whom stay only a season. A self-onboarding link collects ID and bank details from their own phone on day one.',
        feature: 'recruitment-onboarding-software',
      },
      {
        title: 'Attendance that cannot be proxied',
        text: 'Processing sheds with many new faces make buddy punching easy. Face recognition on the phone confirms each worker and shows supervisors a live list of who is present.',
        feature: 'face-recognition-attendance',
      },
      {
        title: 'Records that stay after workers leave',
        text: 'When guest workers move on, their documents, wage history and exit details still matter for PF queries and audits. GreenHR’s core HR keeps every record, including exits, in one place.',
        feature: 'core-hr-software',
      },
    ],
    nativeTitle: 'കൊച്ചിയിലെ സ്ഥാപനങ്ങൾക്ക് GreenHR',
    nativeText:
      'സീഫുഡ് യൂണിറ്റുകളിലും തുറമുഖ ലോജിസ്റ്റിക്സിലും ജോലി ചെയ്യുന്ന അതിഥി തൊഴിലാളികളെ ഒരു ലിങ്ക് വഴി വേഗത്തിൽ ചേർക്കാം. ഇൻഫോപാർക്കിലെ ടീമിന്റെ ഹാജരും ശമ്പളവും അതേ സംവിധാനത്തിൽ തന്നെ കൈകാര്യം ചെയ്യാം.',
    faqs: [
      {
        q: 'Our seafood unit near Aroor hires workers from Assam and Odisha. Can they register without filling in paper forms?',
        a: 'Yes. Each worker gets a self-onboarding link, fills in their details and uploads ID and bank documents from their phone.',
      },
      {
        q: 'Can our Infopark employees use GreenHR from their phones?',
        a: 'Yes. The self-service portal runs on Android, iOS, web and WhatsApp, so staff can request leave and download payslips wherever they are.',
      },
      {
        q: 'Who collects professional tax for a Kochi office?',
        a: 'In Kerala, professional tax is levied half-yearly by the local body, so an office pays the corporation or municipality it sits in; Kakkanad, for example, falls under Thrikkakara Municipality. GreenHR deducts it in payroll using the slabs revised in October 2024.',
      },
    ],
    nearby: ['thiruvananthapuram', 'coimbatore'],
  },
  {
    slug: 'thiruvananthapuram',
    name: 'Thiruvananthapuram',
    nativeName: 'തിരുവനന്തപുരം',
    state: 'kerala',
    landmark: 'Padmanabhaswamy Temple',
    intro:
      "Thiruvananthapuram is Kerala's capital, and public institutions shape much of its working life: ISRO's Vikram Sarabhai Space Centre at Thumba, central and state government offices, research institutes and large hospitals. In the private sector, Technopark at Kazhakoottam holds most of the city's IT jobs, and the deep-water transhipment port at Vizhinjam, commissioned in 2025, sits to the south. Tourism around Kovalam and Varkala adds hotels and resorts. Many candidates here weigh private offers against government jobs, so clear leave rules and fair reviews matter.",
    industries: [
      'IT and IT-enabled services',
      'Space research and allied engineering',
      'Healthcare',
      'Tourism and hospitality',
      'Government and public sector',
      'Ports and logistics',
    ],
    hubs: ['Technopark, Kazhakoottam', 'Thumba', 'Vizhinjam', 'Pappanamcode Industrial Estate'],
    challenges: [
      {
        title: 'Fair reviews for Technopark teams',
        text: 'IT firms here compete for the same engineers, and candidates compare private offers with government jobs. Monthly KPI ratings and 360° feedback in GreenHR give people a clear, documented review.',
        feature: 'performance-management-system',
      },
      {
        title: 'Rosters for hospitals and resorts',
        text: 'Hospitals in the city and resorts in Kovalam and Varkala are staffed round the clock. GreenHR builds shift rosters and records late arrivals and overtime for each nurse, technician or housekeeper.',
        feature: 'attendance-management-software',
      },
      {
        title: 'Leave rules written down',
        text: 'Staff from public-sector backgrounds expect leave rules to be written down and applied evenly. Unlimited leave types with monthly auto-credit and carry-forward rules make the policy visible to everyone in the app.',
        feature: 'leave-management-system',
      },
    ],
    nativeTitle: 'തിരുവനന്തപുരത്തെ സ്ഥാപനങ്ങൾക്ക് എളുപ്പമുള്ള ഹാജരും ശമ്പളവും',
    nativeText:
      'ടെക്നോപാർക്കിലെ IT ടീമിന്റെ പ്രകടന വിലയിരുത്തലും ആശുപത്രികളിലെ ഷിഫ്റ്റ് റോസ്റ്ററും GreenHR-ൽ ഒരുമിച്ച് നടത്താം. ജീവനക്കാർക്ക് ഫോണിൽ നിന്ന് തന്നെ അവധിക്ക് അപേക്ഷിക്കാം.',
    faqs: [
      {
        q: 'We are an IT company in Technopark. Can GreenHR run monthly performance reviews?',
        a: "Yes. Managers rate each employee's KPIs every month, and you can add 360° reviews where peers and team members give feedback too.",
      },
      {
        q: 'Can our resort staff in Kovalam punch only from the property?',
        a: 'Yes. A geo-fence around the resort means a punch counts only when the employee is inside its boundary.',
      },
      {
        q: 'Can HR give special leave to one employee without changing the whole policy?',
        a: 'Yes. GreenHR lets HR grant leave to any individual employee directly, outside the regular monthly credit.',
      },
    ],
    nearby: ['kochi'],
  },

  // ================================================================ GUJARAT
  {
    slug: 'ahmedabad',
    name: 'Ahmedabad',
    nativeName: 'અમદાવાદ',
    state: 'gujarat',
    landmark: 'Sabarmati Riverfront',
    intro:
      "Ahmedabad's industry is spread in a ring around the city. Chemical, dye and engineering units fill the GIDC estates at Vatva, Naroda and Odhav; pharma plants line Changodar and the Sarkhej–Bavla road; and Sanand has grown into an automobile hub. Corporate offices sit along SG Highway, while GIFT City in nearby Gandhinagar is adding finance jobs, and textile trading continues in the old city markets. Many employers run a head office in the city and one or more plants outside it, with migrant workers on the factory side.",
    industries: [
      'Chemicals and dyes',
      'Pharmaceuticals',
      'Automobiles',
      'Textiles',
      'Engineering',
      'Financial services',
    ],
    hubs: ['Vatva GIDC', 'Naroda GIDC', 'Changodar', 'Sanand GIDC', 'SG Highway'],
    challenges: [
      {
        title: 'Head office in the city, plant outside',
        text: 'A firm may sit on SG Highway with a plant in Changodar or Sanand. Separate geo-fences let each group punch only at its own location, while payroll stays combined.',
        feature: 'geo-fencing-attendance',
      },
      {
        title: 'Chemical units and compliance records',
        text: 'Units in Vatva and Naroda face labour inspections and PF and ESIC audits. GreenHR keeps contributions and the Form A–D registers updated from attendance and payroll data.',
        feature: 'statutory-compliance-software',
      },
      {
        title: 'Distributor sales across Gujarat',
        text: "FMCG and pharma companies based in Ahmedabad run sales teams through Saurashtra and north Gujarat. The field app shows each rep's route, geo-tagged calls and distance.",
        feature: 'field-employee-tracking-app',
      },
    ],
    nativeTitle: 'અમદાવાદના ઉદ્યોગો માટે GreenHR',
    nativeText:
      'ચાંગોદર અને સાણંદના પ્લાન્ટમાં શિફ્ટ મુજબ હાજરી અને ઓવરટાઇમ આપમેળે ગણાય છે. SG હાઇવેની ઓફિસના કર્મચારીઓ ફોનથી જ રજા માંગી શકે છે.',
    faqs: [
      {
        q: 'Is professional tax for our Ahmedabad office paid to the state or to the municipal corporation?',
        a: 'Inside Ahmedabad Municipal Corporation limits, professional tax is paid to the corporation. The rate is the Gujarat rate, nothing below ₹12,000 a month and ₹200 a month from ₹12,000, which GreenHR deducts in payroll.',
      },
      {
        q: 'Our sales reps work across Saurashtra. Can they apply for leave on WhatsApp?',
        a: "Yes. GreenHR's employee self-service works on WhatsApp as well as Android, iOS and web, so a rep on the road can apply for leave and check the balance.",
      },
      {
        q: 'Our Changodar plant pays overtime every month. Does it reach payroll without manual entry?',
        a: "Yes. Overtime recorded in attendance flows into GreenHR's provisional payroll, where you can review it before running the final payroll.",
      },
    ],
    nearby: ['vadodara', 'surat'],
  },
  {
    slug: 'surat',
    name: 'Surat',
    nativeName: 'સુરત',
    state: 'gujarat',
    landmark: 'Surat Castle',
    intro:
      "Surat's two big industries are both labour-heavy and largely paid by the piece. Diamond cutting and polishing units in Varachha, Katargam and Mahidharpura employ workers from Saurashtra, and the Surat Diamond Bourse at Khajod houses traders' offices. Powerloom and processing units in Pandesara and Sachin GIDC weave and dye synthetic fabric that is sold through the wholesale markets on Ring Road, with many workers from Odisha and other states. Hazira adds steel, petrochemicals and a port. Diamond units close for a long Diwali vacation that HR must plan around.",
    industries: [
      'Diamond cutting and polishing',
      'Synthetic textiles and powerlooms',
      'Textile trading',
      'Steel and petrochemicals',
      'Ports and logistics',
    ],
    hubs: ['Varachha', 'Katargam', 'Ring Road textile markets', 'Sachin GIDC', 'Hazira'],
    challenges: [
      {
        title: 'Verifying who is actually at the bench',
        text: 'Polishing units seat many workers at rows of benches, and proxy attendance is easy. Face recognition on the phone checks each worker and gives the owner a live daily report.',
        feature: 'face-recognition-attendance',
      },
      {
        title: 'Planning around Diwali vacation',
        text: 'Diamond units shut for several weeks around Diwali. Create a separate leave type for the vacation, grant it to the workers concerned and track balances when work restarts.',
        feature: 'leave-management-system',
      },
      {
        title: 'PF and ESIC for loom workers',
        text: 'Units in Sachin and Pandesara GIDC must cover eligible workers under PF and ESIC even when turnover is high. GreenHR calculates contributions each month and keeps the registers ready.',
        feature: 'statutory-compliance-software',
      },
    ],
    nativeTitle: 'સુરતના હીરા અને કાપડ ઉદ્યોગ માટે હાજરી અને પગાર',
    nativeText:
      'હીરાનું કારખાનું હોય કે રિંગ રોડની કાપડ માર્કેટ, દરેક કારીગરની હાજરી ચહેરાની ઓળખથી નોંધાય છે. દિવાળી વેકેશન અને રજાના નિયમો પણ GreenHR માં તમારી રીતે ગોઠવી શકાય છે.',
    faqs: [
      {
        q: 'Can a diamond unit in Varachha track attendance with face recognition instead of a register?',
        a: 'Yes. Workers punch on a phone after an AI face check, and the owner sees a live report each day of who has come in.',
      },
      {
        q: 'How do we handle the Diwali vacation in leave records?',
        a: 'Create a separate leave type for the vacation with its own rules, credit it to the workers concerned, and GreenHR tracks what each person has used.',
      },
      {
        q: 'Our textile shop on Ring Road has only 12 staff. Is GreenHR suitable for a business that small?',
        a: 'Yes. The same attendance, leave and payroll modules work for a small shop; staff use the mobile app and you run payroll with PF and ESIC where they apply.',
      },
    ],
    nearby: ['vadodara', 'mumbai', 'ahmedabad'],
  },
  {
    slug: 'vadodara',
    name: 'Vadodara',
    nativeName: 'વડોદરા',
    state: 'gujarat',
    landmark: 'Laxmi Vilas Palace',
    intro:
      'Vadodara is an engineering and chemicals city. The Gujarat Refinery at Koyali and fertiliser and petrochemical plants anchor its north, chemical units cluster in Nandesari GIDC, and power-equipment, transformer and rail-equipment makers operate in Makarpura, Savli and Por. The Maharaja Sayajirao University supplies engineers and commerce graduates to these employers. Many plants rely on contractors for maintenance and loading, and equipment makers keep project engineers at customer sites. HR has to cover shift workers, contractors and engineers in the field.',
    industries: [
      'Petrochemicals and refining',
      'Chemicals and fertilisers',
      'Power and electrical equipment',
      'Rail and transport equipment',
      'Pharmaceuticals',
      'Engineering services',
    ],
    hubs: ['Makarpura GIDC', 'Nandesari GIDC', 'Savli GIDC', 'Por GIDC', 'Manjusar'],
    challenges: [
      {
        title: 'Engineers posted at customer sites',
        text: 'Transformer and equipment makers send engineers to install and commission at customer sites across India. The field app records each site visit with its location and the distance travelled.',
        feature: 'field-employee-tracking-app',
      },
      {
        title: 'Punches limited to the plant',
        text: 'Large chemical sites have several gates and blocks spread over a wide area. A geo-fence around the site boundary accepts punches only from inside the premises.',
        feature: 'geo-fencing-attendance',
      },
      {
        title: 'Monthly KPIs for engineering teams',
        text: 'Design and project engineers are judged on deliveries and site milestones. Managers rate those KPIs monthly in GreenHR, with 360° input from the project team.',
        feature: 'performance-management-system',
      },
    ],
    nativeTitle: 'વડોદરાના એકમો માટે સરળ HR',
    nativeText:
      'નંદેસરી અને મકરપુરા GIDC ના પ્લાન્ટમાં કોન્ટ્રાક્ટ કામદારોના PF, ESIC રેકોર્ડ અને રજિસ્ટર તૈયાર રહે છે. સાઇટ પરના કર્મચારીઓ નક્કી કરેલી હદમાં રહીને જ હાજરી પૂરી શકે છે.',
    faqs: [
      {
        q: 'Our commissioning engineers spend weeks at customer sites. Can GreenHR track their attendance?',
        a: 'Yes. They mark attendance and log site visits through the field app, which records location, route and distance for each day.',
      },
      {
        q: 'Can workers at our Nandesari plant punch only inside the premises?',
        a: 'Yes. Set a geo-fence around the plant boundary, and GreenHR rejects punches made from outside it.',
      },
      {
        q: 'How much is the Labour Welfare Fund for our Vadodara employees?',
        a: "Gujarat LWF is ₹6 from the employee and ₹12 from the employer for each employee, twice a year for the June and December periods. Keeping employee records current in GreenHR's core HR makes the headcount for each period easy to pull.",
      },
    ],
    nearby: ['ahmedabad', 'surat'],
  },

  // ================================================================ MADHYA PRADESH
  {
    slug: 'indore',
    name: 'Indore',
    nativeName: 'इंदौर',
    state: 'madhya-pradesh',
    landmark: 'Rajwada',
    intro:
      "Indore is Madhya Pradesh's commercial capital. Pithampur, on its edge in Dhar district, is a large cluster of automobile, component and pharma plants, while Sanwer Road and Polo Ground have older industrial areas. The Super Corridor near the airport hosts IT campuses, and the wholesale markets around Siyaganj and Rajwada move grain, cloth and consumer goods across Malwa. Indore's namkeen and food-processing firms, and its distributors, run large sales and delivery teams. HR has to keep shift plants, IT offices and field teams in one set of records.",
    industries: [
      'Automobiles and auto components',
      'Pharmaceuticals',
      'Food processing and namkeen',
      'IT and IT-enabled services',
      'Wholesale trade',
      'Education',
    ],
    hubs: ['Pithampur', 'Sanwer Road Industrial Area', 'Super Corridor', 'Polo Ground Industrial Area', 'Siyaganj'],
    challenges: [
      {
        title: 'Shift plants at Pithampur',
        text: "Auto and pharma plants in Pithampur run rotating shifts with contract workers. GreenHR's attendance module reads biometric punches, applies the roster and totals overtime for payroll.",
        feature: 'attendance-management-software',
      },
      {
        title: 'Delivery and sales across Malwa',
        text: 'Namkeen and FMCG distributors send vans and salespeople to Ujjain, Dewas and Dhar every day. The field app maps their route and records geo-tagged visits at each retailer.',
        feature: 'field-employee-tracking-app',
      },
      {
        title: 'Annual professional tax in monthly parts',
        text: "Madhya Pradesh sets professional tax on annual salary, which has to be split into monthly deductions. GreenHR's payroll works out the monthly amount and the final-month adjustment.",
        feature: 'payroll-software',
      },
    ],
    nativeTitle: 'इंदौर के कारोबारियों के लिए GreenHR',
    nativeText:
      'पीथमपुर की फ़ैक्टरी की शिफ़्ट हो या सियागंज के थोक कारोबार का स्टाफ़, सबकी हाज़िरी और वेतन एक ही सिस्टम में। मालवा भर में घूमने वाली सेल्स टीम की हर विज़िट भी ऐप पर दर्ज होती है।',
    faqs: [
      {
        q: 'Our IT office on the Super Corridor works five days a week but our plant works six. Can GreenHR handle both?',
        a: 'Yes. Each location gets its own shift and roster settings, so the office and the plant follow their own working days and timings.',
      },
      {
        q: 'An employee in Indore earns ₹3.5 lakh a year. How much professional tax is deducted?',
        a: "For annual salary between ₹3 lakh and ₹4 lakh, MP professional tax is ₹2,000 a year, deducted as ₹166 a month for 11 months and ₹174 in the last month. GreenHR's payroll applies this split.",
      },
      {
        q: 'Can we track our delivery staff in Ujjain and Dewas during the day?',
        a: 'Yes. The field app records their route and geo-tagged stops, and managers can see the distance covered by each person.',
      },
    ],
    nearby: ['bhopal'],
  },
  {
    slug: 'bhopal',
    name: 'Bhopal',
    nativeName: 'भोपाल',
    state: 'madhya-pradesh',
    landmark: 'Taj-ul-Masajid',
    intro:
      "Bhopal is a government city with a manufacturing edge. As the state capital it has the secretariat, directorates and many public offices, along with AIIMS Bhopal, large private hospitals and a cluster of engineering and nursing colleges. BHEL's heavy-electricals plant at Piplani shaped the city's industry, and the Govindpura industrial area grew up beside it. Just south-east of the city, in Raisen district, Mandideep hosts textile, pharma, food and engineering plants. Private employers here run hospitals, colleges and factories, each with its own shift and leave patterns.",
    industries: [
      'Heavy electrical engineering',
      'Healthcare',
      'Education',
      'Textiles',
      'Pharmaceuticals',
      'Food processing',
    ],
    hubs: ['Mandideep', 'Govindpura Industrial Area', 'BHEL Piplani', 'MP Nagar'],
    challenges: [
      {
        title: 'Night rosters in hospitals',
        text: "Hospitals rotate nurses and technicians through morning, evening and night duties. GreenHR builds the roster and flags late arrivals and overtime against each person's duty.",
        feature: 'attendance-management-software',
      },
      {
        title: 'Leave rules for colleges',
        text: 'Engineering and nursing colleges give faculty vacation leave that office staff do not get. Separate leave types with their own credit and carry-forward rules keep both policies in one system.',
        feature: 'leave-management-system',
      },
      {
        title: 'Plant compliance at Mandideep',
        text: 'Textile and pharma plants in Mandideep employ permanent and contract staff under PF and ESIC. GreenHR keeps contributions, Form A–D registers and new labour code records in order.',
        feature: 'statutory-compliance-software',
      },
    ],
    nativeTitle: 'भोपाल की संस्थाओं के लिए आसान हाज़िरी और वेतन',
    nativeText:
      'मंडीदीप और गोविंदपुरा की इकाइयों में शिफ़्ट, ओवरटाइम और कॉन्ट्रैक्ट कर्मचारियों का रिकॉर्ड GreenHR में अपने-आप तैयार होता है। अस्पताल और कॉलेज भी अपने स्टाफ़ के रोस्टर और छुट्टियाँ यहीं संभाल सकते हैं।',
    faqs: [
      {
        q: 'Our hospital in Bhopal runs three duty shifts. Can GreenHR roster nurses and technicians?',
        a: 'Yes. Set morning, evening and night shifts, assign staff to a roster, and attendance records late marks and overtime against each duty.',
      },
      {
        q: 'Can our Mandideep plant staff see payslips without a computer?',
        a: 'Yes. Employees get payslips and leave balances through the self-service app on Android or iOS, or on WhatsApp.',
      },
      {
        q: 'Is professional tax deducted for an employee earning ₹2 lakh a year in Bhopal?',
        a: "No. Madhya Pradesh charges no professional tax on annual salary up to ₹2.25 lakh; above that the annual amount is ₹1,500, ₹2,000 or ₹2,500 depending on the slab, and GreenHR's payroll handles the monthly split.",
      },
    ],
    nearby: ['indore', 'nagpur'],
  },
];
