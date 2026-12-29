import type { CityInfo, StateInfo } from './types';

// North and East India. Facts checked on 2026-12-01; PT figures mirror src/lib/professionalTax.ts.

export const NE_STATES: StateInfo[] = [
  // ------------------------------------------------------------------ DELHI (city-state)
  {
    slug: 'delhi',
    name: 'Delhi',
    nativeName: 'दिल्ली',
    lang: 'hi',
    langName: 'Hindi',
    intro:
      "Delhi's payrolls are split between office towers and workshop lanes. Connaught Place and Nehru Place hold corporate offices, CA firms and IT-hardware traders; Okhla Industrial Area runs garment-export and printing units; Naraina, Mayapuri and Wazirpur make auto spares, light engineering goods and steel utensils; Sadar Bazar and Chandni Chowk keep large wholesale staffs; Aerocity runs hotels and aviation services. Many employees commute daily from Noida, Ghaziabad, Gurugram and Faridabad. Delhi levies no professional tax, but it revises the dearness allowance on minimum wages every April and October, and Labour Welfare Fund is collected twice a year.",
    industries: [
      'Garment export and printing (Okhla)',
      'IT hardware trade (Nehru Place)',
      'Light engineering and auto spares (Naraina, Mayapuri, Wazirpur)',
      'Wholesale trade (Sadar Bazar, Chandni Chowk)',
      'Corporate and professional services (Connaught Place)',
      'Hotels and aviation services (Aerocity)',
    ],
    shopsAct: 'Delhi Shops and Establishments Act, 1954',
    lwf: {
      text: 'Collected half-yearly for the periods ending 30 June and 31 December: ₹0.75 from the employee and ₹2.25 from the employer, with returns due by 15 July and 15 January.',
      sourceUrl: 'https://www.greythr.com/wiki/acts/delhi-labour-welfare-fund-rules',
    },
    nativeTitle: 'दिल्ली के दफ़्तरों और यूनिट्स के लिए HR और payroll',
    nativeText:
      'ओखला की यूनिट हो या कनॉट प्लेस का ऑफ़िस, हाज़िरी, छुट्टी और सैलरी अब एक ही जगह। NCR से रोज़ आने-जाने वाले स्टाफ़ की हाज़िरी भी सिर्फ़ ऑफ़िस की तय सीमा के अंदर ही लगती है।',
    faqs: [
      {
        q: 'Do we deduct professional tax for staff working in Delhi?',
        a: 'No. Delhi does not levy professional tax on salaries, so GreenHR runs Delhi payroll with PF, ESIC and TDS only. Staff you post in a state that does levy it have their PT worked out under that state\'s slabs.',
      },
      {
        q: 'Our Okhla unit and our Connaught Place office keep different hours. Can one system handle both?',
        a: 'Yes. Each location gets its own shifts and its own geo-fence, so factory staff punch at the unit and office staff at their building, and both feed a single payroll.',
      },
      {
        q: 'Delhi minimum wages change twice a year. How do we check the impact before paying?',
        a: 'Update the salary structure when the new rates are notified, then run provisional payroll. It shows every employee\'s revised pay before you lock the final run with one click.',
      },
    ],
    photo: 'delhi',
  },

  // ------------------------------------------------------------------ UTTAR PRADESH
  {
    slug: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    nativeName: 'उत्तर प्रदेश',
    lang: 'hi',
    langName: 'Hindi',
    intro:
      "Uttar Pradesh's employers range from mobile-phone assembly lines in Noida and Greater Noida to leather tanneries in Kanpur and Unnao, footwear workshops in Agra, brassware in Moradabad, glassworks in Firozabad and carpet looms around Bhadohi. Lucknow adds government, healthcare and a growing services sector. Much of the factory work is done in shifts by contract workers, many of them migrants from eastern UP and Bihar, so proof of attendance and correct PF and ESIC coverage are the daily HR headaches. The state does not levy professional tax on salaries.",
    industries: [
      'Electronics and mobile manufacturing (Noida, Greater Noida)',
      'Leather and footwear (Kanpur, Unnao, Agra)',
      'Brassware and handicrafts (Moradabad)',
      'Glass and bangles (Firozabad)',
      'Carpets (Bhadohi, Mirzapur)',
      'IT and services (Noida, Lucknow)',
    ],
    shopsAct: 'Uttar Pradesh Dookan Aur Vanijya Adhishthan Adhiniyam, 1962',
    nativeTitle: 'उत्तर प्रदेश के छोटे-बड़े हर कारोबार के लिए HR और payroll',
    nativeText:
      'हाज़िरी, छुट्टी, ओवरटाइम और सैलरी का हिसाब अब मोटे रजिस्टरों में नहीं, एक ऐप में। PF, ESIC और TDS के साथ फ़ाइनल payroll बस एक क्लिक में तैयार।',
    faqs: [
      {
        q: 'Is professional tax deducted in Uttar Pradesh?',
        a: 'No. UP does not levy professional tax on salaries, so it never appears on UP payslips in GreenHR. PF, ESIC and TDS are calculated as usual.',
      },
      {
        q: 'Which Shops Act applies to our office or shop in UP?',
        a: 'Shops and commercial establishments in UP come under the Uttar Pradesh Dookan Aur Vanijya Adhishthan Adhiniyam, 1962. GreenHR keeps the attendance, leave and wage records an inspector asks for, including Form A–D registers.',
      },
      {
        q: 'Do we need a separate tool for our sales staff who travel across UP districts?',
        a: 'No. Field tracking is part of GreenHR, so each rep\'s route, geo-tagged visits and distance sit alongside their attendance and payroll.',
      },
    ],
    photo: 'noida',
  },

  // ------------------------------------------------------------------ HARYANA
  {
    slug: 'haryana',
    name: 'Haryana',
    nativeName: 'हरियाणा',
    lang: 'hi',
    langName: 'Hindi',
    intro:
      "Most of Haryana's HR workload sits in the arc around Delhi. Gurugram runs IT, BPO and global capability centres from Cyber City and Udyog Vihar; Manesar, Bawal and Dharuhera build cars, two-wheelers and the parts that go into them; Faridabad has been an engineering town for decades. Further north, Panipat weaves home textiles and spins recycled yarn, and Yamunanagar makes plywood. Plants in the auto belt lean heavily on contract labour, while Gurugram's offices deal with night shifts and steady attrition. Haryana charges no professional tax, but Labour Welfare Fund is deducted every month.",
    industries: [
      'IT, BPO and GCCs (Gurugram)',
      'Automobiles and auto components (Manesar, Bawal, Dharuhera)',
      'Engineering and fabrication (Faridabad)',
      'Home textiles and recycled yarn (Panipat)',
      'Plywood (Yamunanagar)',
    ],
    shopsAct: 'Punjab Shops and Commercial Establishments Act, 1958 (as applicable in Haryana)',
    lwf: {
      text: 'Deducted monthly: the employee pays 0.2% of salary, capped at ₹35 a month from 1 January 2026, and the employer pays twice the employee\'s share.',
      sourceUrl: 'https://www.scconline.com/blog/post/2026/05/11/haryana-labour-welfare-fund-contribution-revised-2026/',
    },
    nativeTitle: 'हरियाणा की कंपनियों के लिए HR और payroll, एक ही जगह',
    nativeText:
      'गुरुग्राम के दफ़्तर से मानेसर के प्लांट तक, हर कर्मचारी की हाज़िरी और शिफ्ट एक ही ऐप में दर्ज होती है। PF, ESIC और TDS के साथ सैलरी बनाना अब घंटों का नहीं, मिनटों का काम है।',
    faqs: [
      {
        q: 'Does Haryana have professional tax?',
        a: 'No. Haryana does not levy professional tax on salaries, so GreenHR leaves it off Haryana payslips.',
      },
      {
        q: 'Our Faridabad unit pays a lot of overtime. How does GreenHR work it out?',
        a: 'Overtime is calculated from actual punches against each shift\'s timing, then carried into the provisional payroll so you can review it before the final run.',
      },
      {
        q: 'Which Shops Act applies to offices in Haryana?',
        a: 'Haryana follows the Punjab Shops and Commercial Establishments Act, 1958 as amended for the state. GreenHR keeps the attendance, overtime and wage records an inspection asks for.',
      },
    ],
    photo: 'gurugram',
  },

  // ------------------------------------------------------------------ RAJASTHAN
  {
    slug: 'rajasthan',
    name: 'Rajasthan',
    nativeName: 'राजस्थान',
    lang: 'hi',
    langName: 'Hindi',
    intro:
      "Rajasthan's workforce is spread out and seasonal. Jaipur cuts and sets gemstones and prints textiles in Sanganer and Bagru; Bhilwara weaves suiting fabric; Makrana and Kishangarh quarry and process marble; Chittorgarh makes cement; Neemrana and Bhiwadi host Japanese and Indian auto and engineering plants. Udaipur, Jodhpur and Jaisalmer run hotels whose staffing rises from October to March. Quarries and mines sit far from any head office, and hotels rehire every season, so knowing who worked where is half the HR job. Rajasthan does not levy professional tax on salaries.",
    industries: [
      'Gems and jewellery (Jaipur)',
      'Textiles and block printing (Bhilwara, Sanganer, Bagru)',
      'Marble and stone (Makrana, Kishangarh)',
      'Cement (Chittorgarh)',
      'Auto and engineering (Neemrana, Bhiwadi)',
      'Tourism and hotels (Jaipur, Udaipur, Jaisalmer)',
    ],
    shopsAct: 'Rajasthan Shops and Commercial Establishments Act, 1958',
    nativeTitle: 'राजस्थान के व्यापार के लिए सरल HR और payroll',
    nativeText:
      'खदान की साइट हो, होटल हो या जयपुर की वर्कशॉप, हर कर्मचारी तय जगह से ही हाज़िरी लगाता है। छुट्टी, ओवरटाइम और तनख़्वाह का हिसाब GreenHR अपने आप जोड़ देता है।',
    faqs: [
      {
        q: 'Do Rajasthan employers deduct professional tax?',
        a: 'No. Rajasthan has no professional tax on salaries, so GreenHR payroll for Rajasthan staff covers PF, ESIC and TDS only.',
      },
      {
        q: 'Which Shops Act covers our Rajasthan showroom or office?',
        a: 'The Rajasthan Shops and Commercial Establishments Act, 1958. GreenHR stores the attendance, leave and wage records it requires, and generates Form A–D registers.',
      },
      {
        q: 'Our marble quarry is hours from the office. How do we know workers were actually on site?',
        a: 'Set a geo-fence around the quarry. Punches only register inside it, with face verification on the phone, and the site manager sees the daily attendance report live.',
      },
    ],
    photo: 'jaipur',
  },

  // ------------------------------------------------------------------ PUNJAB
  {
    slug: 'punjab',
    name: 'Punjab',
    nativeName: 'ਪੰਜਾਬ',
    lang: 'pa',
    langName: 'Punjabi',
    intro:
      "Punjab's industry clusters in a few towns, each with a clear speciality: Ludhiana for hosiery, bicycles and auto parts, Jalandhar for sports goods and hand tools, Mandi Gobindgarh for steel re-rolling, Amritsar for textiles and tourism, and Mohali for IT and pharma. Rice mills and agro-processing units run flat out through the paddy season. A large share of factory labour comes from UP and Bihar and travels home for festivals. Instead of a professional tax, Punjab collects a State Development Tax of ₹200 a month from employees earning above ₹2.5 lakh a year.",
    industries: [
      'Hosiery and knitwear (Ludhiana)',
      'Bicycles and auto parts (Ludhiana)',
      'Sports goods and hand tools (Jalandhar)',
      'Steel re-rolling (Mandi Gobindgarh)',
      'Rice milling and agro-processing',
      'IT and pharma (Mohali)',
    ],
    shopsAct: 'Punjab Shops and Commercial Establishments Act, 1958',
    nativeTitle: 'ਪੰਜਾਬ ਦੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਸੌਖਾ HR ਅਤੇ ਪੇਰੋਲ',
    nativeText:
      'ਹਾਜ਼ਰੀ, ਛੁੱਟੀਆਂ ਅਤੇ ਤਨਖ਼ਾਹ ਦਾ ਸਾਰਾ ਹਿਸਾਬ ਹੁਣ ਇੱਕੋ ਐਪ ਵਿੱਚ। ਫ਼ੈਕਟਰੀ ਹੋਵੇ ਜਾਂ ਦਫ਼ਤਰ, GreenHR ਨਾਲ PF ਅਤੇ ESIC ਸਮੇਤ ਮਹੀਨੇ ਦੀ ਪੇਰੋਲ ਮਿੰਟਾਂ ਵਿੱਚ ਤਿਆਰ ਹੁੰਦੀ ਹੈ।',
    faqs: [
      {
        q: 'Is there professional tax in Punjab?',
        a: 'Punjab calls it the State Development Tax: ₹200 a month from employees whose annual income is above ₹2.5 lakh. GreenHR applies it as Punjab\'s state deduction alongside PF, ESIC and TDS.',
      },
      {
        q: 'Many of our workers go home to UP and Bihar for Diwali and Chhath. How do we manage long leave?',
        a: 'Create a custom leave type for it with your own rules, let workers apply from the app or WhatsApp, and see who will be away before you plan production.',
      },
      {
        q: 'Which Shops Act covers our Punjab offices and showrooms?',
        a: 'The Punjab Shops and Commercial Establishments Act, 1958. GreenHR keeps the attendance, leave and wage records it requires in one place.',
      },
    ],
    photo: 'ludhiana',
  },

  // ------------------------------------------------------------------ CHANDIGARH (city-state)
  {
    slug: 'chandigarh',
    name: 'Chandigarh',
    nativeName: 'चंडीगढ़',
    lang: 'hi',
    langName: 'Hindi',
    intro:
      "Chandigarh is a planned city with a small industrial base and a large office and services economy. Industrial Area Phase I and II house light engineering, printing works and auto dealerships; the Chandigarh IT Park near Kishangarh hosts software and BPO teams; Sector 17 and Sector 35 carry retail and hotels, and Sector 34 is known for coaching institutes. Most employers here work across the tricity, with staff or branches in Mohali (Punjab) and Panchkula (Haryana), which can mean three sets of rules on one payroll. Chandigarh itself levies no professional tax.",
    industries: [
      'IT and ITES (Chandigarh IT Park)',
      'Light engineering and printing (Industrial Area Phase I and II)',
      'Education and coaching (Sector 34)',
      'Healthcare and diagnostics',
      'Retail and hospitality (Sector 17, Sector 35)',
      'Automobile dealerships',
    ],
    shopsAct: 'Punjab Shops and Commercial Establishments Act, 1958 (as extended to Chandigarh)',
    nativeTitle: 'ट्राइसिटी के कारोबार के लिए एक HR सिस्टम',
    nativeText:
      'चंडीगढ़, मोहाली और पंचकूला, तीनों जगह के स्टाफ़ की हाज़िरी और सैलरी अब एक ही ऐप में। PF, ESIC और राज्य के टैक्स का हिसाब GreenHR में साथ-साथ बनता है।',
    faqs: [
      {
        q: 'We have staff in Chandigarh and in Mohali. Are their deductions the same?',
        a: 'No. Chandigarh has no professional tax, while Punjab\'s State Development Tax of ₹200 a month applies to Mohali staff earning above ₹2.5 lakh a year. Set each employee\'s work location in GreenHR and payroll applies that state\'s rules.',
      },
      {
        q: 'Can we run monthly performance reviews for our IT Park team?',
        a: 'Yes. Managers rate each person\'s KPIs every month, and 360° reviews add feedback from peers and reportees.',
      },
      {
        q: 'Can staff apply for leave or get payslips without logging into a computer?',
        a: 'Yes. Employees apply for leave, check balances and download payslips on WhatsApp or the Android and iOS apps, and approvers see requests straight away.',
      },
    ],
    photo: 'chandigarh',
  },

  // ------------------------------------------------------------------ UTTARAKHAND
  {
    slug: 'uttarakhand',
    name: 'Uttarakhand',
    nativeName: 'उत्तराखंड',
    lang: 'hi',
    langName: 'Hindi',
    intro:
      "Uttarakhand's factory jobs grew with the SIDCUL estates at Haridwar, Pantnagar, Sitarganj and Selaqui, which house pharma, FMCG, two-wheeler, truck and component plants. The rest of the economy runs on tourism and pilgrimage: hotels in Mussoorie, Nainital and Rishikesh, and the Char Dham yatra through the warmer months. Dehradun adds schools, research institutes and a modest IT park. Plants run round-the-clock shifts with many workers from the plains, while hill hotels hire and release staff by the season. The state does not levy professional tax on salaries.",
    industries: [
      'Pharmaceuticals (Haridwar, Selaqui)',
      'FMCG manufacturing (Haridwar, Pantnagar)',
      'Automobiles and components (Pantnagar, Sitarganj)',
      'Tourism and pilgrimage hospitality (Mussoorie, Nainital, Rishikesh)',
      'Schools and research institutes (Dehradun)',
    ],
    shopsAct: 'Uttarakhand Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017',
    nativeTitle: 'उत्तराखंड के उद्योग और होटलों के लिए आसान HR',
    nativeText:
      'हरिद्वार के प्लांट से पहाड़ के होटल तक, हर कर्मचारी की हाज़िरी फ़ोन पर दर्ज होती है। सीज़न में आने वाले स्टाफ़ की जॉइनिंग और सैलरी भी GreenHR से आसान हो जाती है।',
    faqs: [
      {
        q: 'Is professional tax deducted in Uttarakhand?',
        a: 'No. Uttarakhand does not levy professional tax on salaries; GreenHR payroll here covers PF, ESIC and TDS.',
      },
      {
        q: 'Does the Uttarakhand Shops Act apply to a small office?',
        a: 'The 2017 Act applies to shops and establishments with ten or more employees. Whatever your size, GreenHR keeps attendance, leave and wage records in one place.',
      },
      {
        q: 'Our hotels close for part of the year. How do we handle staff who return each season?',
        a: 'Their records and documents stay in core HR between seasons. Send returning or new staff a self-onboarding link, and record exits when the season ends.',
      },
    ],
    photo: 'dehradun',
  },

  // ------------------------------------------------------------------ WEST BENGAL
  {
    slug: 'west-bengal',
    name: 'West Bengal',
    nativeName: 'পশ্চিমবঙ্গ',
    lang: 'bn',
    langName: 'Bengali',
    intro:
      "West Bengal's workforce sits in three very different settings. Jute mills line the Hooghly through Howrah, Hooghly and North 24 Parganas districts; tea estates cover the Darjeeling hills, the Terai and the Dooars; and Kolkata's Salt Lake Sector V and New Town run IT and BPO offices. Add the leather complex at Bantala, steel and engineering in Durgapur and Asansol, and the port and petrochemicals at Haldia. Mills and plantations carry large permanent labour forces, so small errors in wages or attendance multiply quickly. Professional tax slabs for salaries changed on 1 October 2026.",
    industries: [
      'Jute mills (Hooghly belt)',
      'Tea plantations (Darjeeling, Terai, Dooars)',
      'IT and ITES (Salt Lake, New Town)',
      'Leather (Kolkata Leather Complex, Bantala)',
      'Steel and engineering (Durgapur, Asansol)',
      'Port and petrochemicals (Haldia)',
    ],
    shopsAct: 'West Bengal Shops and Establishments Act, 1963',
    lwf: {
      text: 'Paid half-yearly: ₹3 from the employee and ₹30 from the employer (raised from ₹15 with effect from 1 January 2024), due by 15 July and 15 January.',
      sourceUrl: 'https://www.labour.wb.gov.in/sites/default/files/upload/notice/Labr-576641%20Dated-19-11-2024.pdf',
    },
    nativeTitle: 'পশ্চিমবঙ্গের ব্যবসার জন্য সহজ HR ও পে-রোল',
    nativeText:
      'হাজিরা, ছুটি আর মাইনের হিসাব এখন এক জায়গায়, মোবাইল থেকেই। নতুন প্রফেশনাল ট্যাক্স স্ল্যাব থেকে PF-ESIC পর্যন্ত, GreenHR প্রতি মাসের পে-রোল সহজ করে দেয়।',
    faqs: [
      {
        q: 'What are the new West Bengal professional tax slabs?',
        a: 'From 1 October 2026, monthly salary up to ₹20,000 pays nil, then ₹100 up to ₹30,000, ₹140 up to ₹50,000, ₹170 up to ₹1 lakh and ₹208 above that. GreenHR deducts PT by the slab each salary falls in.',
      },
      {
        q: 'Can our tea estate workers and our Kolkata office staff be on one payroll?',
        a: 'Yes. Each estate and the city office get their own geo-fence and shift rules, and everyone is paid from one payroll run with PF and ESIC worked out per employee.',
      },
      {
        q: 'Our jute mill runs three shifts a day. Can attendance be tracked shift by shift?',
        a: 'Yes. Define the shifts and rosters, connect existing biometric devices if you have them, and GreenHR marks late arrivals and overtime against each shift.',
      },
    ],
    photo: 'kolkata',
  },

  // ------------------------------------------------------------------ ODISHA
  {
    slug: 'odisha',
    name: 'Odisha',
    nativeName: 'ଓଡ଼ିଶା',
    lang: 'or',
    langName: 'Odia',
    intro:
      "Odisha's industry follows its minerals. Iron ore from Keonjhar and Sundargarh feeds steel plants at Kalinganagar, Angul and Rourkela; bauxite supports alumina and aluminium at Damanjodi, Angul and Jharsuguda; Paradip handles the port and an oil refinery. Bhubaneswar holds the corporate and IT offices, Cuttack the older trading base, and the coast a seafood-processing sector. Mine and plant sites are remote and depend on contract labour, so head offices need proof of who worked where. Odisha abolished professional tax on salaries from 1 April 2026.",
    industries: [
      'Steel (Kalinganagar, Angul, Rourkela)',
      'Aluminium (Angul, Jharsuguda, Damanjodi)',
      'Iron ore mining (Keonjhar, Sundargarh)',
      'Port and refinery (Paradip)',
      'IT and ITES (Bhubaneswar)',
      'Seafood processing',
    ],
    shopsAct: 'Odisha Shops and Commercial Establishments Act, 1956',
    nativeTitle: 'ଓଡ଼ିଶାର ବ୍ୟବସାୟ ପାଇଁ ସହଜ HR ଓ ପେରୋଲ',
    nativeText:
      'ହାଜିରା, ଛୁଟି ଓ ଦରମାର ହିସାବ ଏବେ ଗୋଟିଏ ଆପରେ। ପ୍ଲାଣ୍ଟ ହେଉ କି ଅଫିସ, GreenHR ସହିତ ମାସିକ ପେରୋଲ ଓ PF-ESIC କାମ ଅଳ୍ପ ସମୟରେ ସରିଯାଏ।',
    faqs: [
      {
        q: 'Do we still deduct professional tax in Odisha?',
        a: 'No. Odisha repealed professional tax with effect from 1 April 2026, so deductions should stop from April 2026 salaries. Any dues for periods up to March 2026 still have to be cleared.',
      },
      {
        q: 'Our contract workers are spread across mine sites. How do we confirm attendance?',
        a: 'Draw a geo-fence around each site and have workers verify their face on the phone when they punch. Site in-charges and head office see the same live daily report.',
      },
      {
        q: 'Which Shops Act applies to our Odisha office?',
        a: 'The Odisha Shops and Commercial Establishments Act, 1956. GreenHR keeps attendance, leave and wage records together, along with Form A–D registers.',
      },
    ],
    photo: 'bhubaneswar',
  },

  // ------------------------------------------------------------------ ASSAM
  {
    slug: 'assam',
    name: 'Assam',
    nativeName: 'অসম',
    lang: 'as',
    langName: 'Assamese',
    intro:
      "Tea estates define much of Assam's workforce: gardens across Upper Assam, the north bank and the Barak Valley employ large resident labour forces with their own wage and welfare obligations. Oil and gas comes next, with Digboi, Duliajan and Numaligarh in the east, while Guwahati acts as the trade, logistics and wholesale gateway for the whole Northeast. Sualkuchi weaves silk and Kaziranga draws tourists. Assam revised its professional tax slabs from 1 April 2025, raising the nil threshold to ₹15,000 a month, and replaced its old Shops Act in 2025.",
    industries: [
      'Tea plantations (Upper Assam, Barak Valley)',
      'Oil and gas (Digboi, Duliajan, Numaligarh)',
      'Trade and logistics (Guwahati)',
      'Silk weaving (Sualkuchi)',
      'Tourism (Kaziranga)',
    ],
    shopsAct: 'Assam Shops and Establishment Act, 2022',
    nativeTitle: 'চাহ বাগিচাৰ পৰা কাৰ্যালয়লৈকে, অসমৰ বাবে সহজ HR',
    nativeText:
      'হাজিৰা, ছুটী আৰু দৰমহাৰ হিচাপ এতিয়া এটা এপতে, মোবাইলৰ পৰাই। PF, ESIC আৰু প্ৰফেচনেল টেক্সৰ কাম GreenHR-এ সহজ কৰি তোলে।',
    faqs: [
      {
        q: 'What are the current Assam professional tax slabs?',
        a: 'Nil up to ₹15,000 a month, ₹180 from ₹15,001 to ₹24,999, and ₹208 from ₹25,000 upwards. These apply from 1 April 2025; many older references still show the earlier slabs.',
      },
      {
        q: 'Our garden managers report to a Guwahati office. Can head office see estate attendance every day?',
        a: 'Yes. Each garden gets its own geo-fence, workers punch with face verification, and the daily attendance report is visible live to both the estate manager and head office.',
      },
      {
        q: 'Which Shops Act applies in Assam now?',
        a: 'The Assam Shops and Establishment Act, 2022, which replaced the 1971 Act in 2025. GreenHR keeps the attendance, leave and wage records an inspection is likely to ask for.',
      },
    ],
    photo: 'guwahati',
  },

  // ------------------------------------------------------------------ BIHAR
  {
    slug: 'bihar',
    name: 'Bihar',
    nativeName: 'बिहार',
    lang: 'hi',
    langName: 'Hindi',
    intro:
      "Bihar's organised employers gather around a handful of clusters. Patna runs hospitals, coaching institutes, retail and government-linked services; Hajipur and Bihta host food processing and light manufacturing; Begusarai has the Barauni refinery and fertiliser plant; Muzaffarpur is known for litchi, the Mithila region for makhana, and Bhagalpur for tussar silk. Construction runs across the state, and FMCG and pharma companies keep large field teams on district roads. Many workers have also spent years in other states and expect payslips and PF records they can check. Professional tax is charged on annual income, nil up to ₹3 lakh.",
    industries: [
      'Healthcare and coaching (Patna)',
      'Food processing (Hajipur, Bihta, makhana, litchi)',
      'Oil refining and fertiliser (Barauni)',
      'Construction and real estate',
      'Tussar silk (Bhagalpur)',
      'FMCG and pharma distribution',
    ],
    shopsAct: 'Bihar Shops and Establishments Act, 1953',
    nativeTitle: 'बिहार के कारोबार के लिए आसान HR और payroll',
    nativeText:
      'पटना का अस्पताल हो या हाजीपुर की फ़ूड यूनिट, स्टाफ़ की हाज़िरी और छुट्टी एक ही ऐप में दर्ज होती है। सालाना प्रोफ़ेशनल टैक्स, PF और ESIC जोड़कर हर महीने की सैलरी GreenHR तैयार करता है।',
    faqs: [
      {
        q: 'How does professional tax work in Bihar?',
        a: 'It is set on annual salary: nil up to ₹3 lakh, ₹1,000 up to ₹5 lakh, ₹2,000 up to ₹10 lakh and ₹2,500 above that. Most employers spread the annual amount across monthly payroll.',
      },
      {
        q: 'Our medical reps cover several districts. Can we see their daily visits?',
        a: 'Yes. The field tracking app shows each rep\'s route on a map, every geo-tagged visit and the distance travelled that day.',
      },
      {
        q: 'Which Shops Act applies to our Bihar shops and offices?',
        a: 'The Bihar Shops and Establishments Act, 1953. GreenHR keeps attendance, leave and wage records in one place for inspections.',
      },
    ],
    photo: 'patna',
  },

  // ------------------------------------------------------------------ JHARKHAND
  {
    slug: 'jharkhand',
    name: 'Jharkhand',
    nativeName: 'झारखंड',
    lang: 'hi',
    langName: 'Hindi',
    intro:
      "Jharkhand runs on coal, iron and steel. Dhanbad, Bokaro and Ramgarh mine and wash coal; Jamshedpur and Bokaro make steel; West Singhbhum supplies iron ore; and the Adityapur cluster near Jamshedpur machines and forges parts for trucks and steel plants. Ranchi holds the state government, colleges and heavy engineering. Mines and plants depend on contractors for much of their shop-floor labour, and principal employers are expected to check that contract workers get their PF and ESIC. Professional tax is levied on annual salary above ₹3 lakh.",
    industries: [
      'Steel (Jamshedpur, Bokaro)',
      'Coal mining (Dhanbad, Ramgarh)',
      'Iron ore mining (West Singhbhum)',
      'Auto components and forging (Adityapur)',
      'Heavy engineering (Ranchi)',
    ],
    shopsAct: '',
    nativeTitle: 'झारखंड के प्लांट और खदानों के लिए HR',
    nativeText:
      'खदान, प्लांट या वेंडर यूनिट, हर साइट की हाज़िरी उसकी तय सीमा के अंदर ही लगती है। ठेका मज़दूरों का PF-ESIC और महीने की सैलरी GreenHR में एक साथ तैयार होती है।',
    faqs: [
      {
        q: 'What are the professional tax slabs in Jharkhand?',
        a: 'They are on annual salary: nil up to ₹3 lakh, ₹1,200 up to ₹5 lakh, ₹1,800 up to ₹8 lakh, ₹2,100 up to ₹10 lakh and ₹2,500 above. Employers usually deduct it in monthly instalments.',
      },
      {
        q: 'Our mine sites are far from the office. How do supervisors mark attendance?',
        a: 'Workers punch with face verification inside a geo-fence drawn around each site, so a punch from anywhere else is rejected. Head office sees every site\'s daily report live.',
      },
      {
        q: 'We hire graduate engineer trainees every year. Can their joining paperwork be done in advance?',
        a: 'Yes. Issue offer letters from GreenHR and send each trainee a self-onboarding link to submit documents and bank details before they report.',
      },
    ],
    photo: 'jamshedpur',
  },
];

export const NE_CITIES: CityInfo[] = [
  // ------------------------------------------------------------------ NOIDA
  {
    slug: 'noida',
    name: 'Noida',
    nativeName: 'नोएडा',
    state: 'uttar-pradesh',
    landmark: 'Noida skyline',
    intro:
      'GreenHR is built in Noida, so this is the city whose HR problems we see up close. Employers here live in two worlds: mobile-phone and electronics assembly, garment export and auto-parts units in Sectors 57 to 65 and Phase II, and IT, media and software teams in Sector 62, Film City and along the Noida Expressway. Factory floors run two or three shifts with large contract workforces, while IT offices juggle hybrid attendance and constant hiring. Both still close payroll at the same month-end.',
    industries: [
      'Mobile and electronics manufacturing',
      'IT and software services',
      'Garment export',
      'Auto components',
      'Media and broadcasting (Film City)',
      'Real estate and construction',
    ],
    hubs: ['Sector 62', 'Sector 63', 'Phase II (NSEZ and Hosiery Complex)', 'Film City, Sector 16A', 'Noida Expressway (Sectors 125–135)'],
    challenges: [
      {
        title: 'Proxy punches on assembly lines',
        text: 'Electronics and garment units in Sector 63 and Phase II run back-to-back shifts where one worker can punch for another. Face verification on the phone ties every punch to the right person, and supervisors see the shift\'s attendance live.',
        feature: 'face-recognition-attendance',
      },
      {
        title: 'PF and ESIC for a moving workforce',
        text: 'Line workers join and leave mid-month, which makes PF and ESIC easy to get wrong. GreenHR runs a provisional payroll first, so HR can check every deduction before the one-click final run.',
        feature: 'payroll-software',
      },
      {
        title: 'Payslips for staff without email',
        text: 'Most shop-floor workers never open a company inbox. GreenHR sends payslips, leave balances and requests over WhatsApp and the mobile app, so the HR desk stops answering the same questions every week.',
        feature: 'employee-self-service-portal',
      },
    ],
    nativeTitle: 'नोएडा में बना, नोएडा के कारोबार के लिए',
    nativeText:
      'GreenHR नोएडा में ही बनता है, यहाँ की फैक्ट्रियों और IT कंपनियों के रोज़ के काम को देखकर। हाज़िरी, छुट्टी, सैलरी और PF-ESIC, सब कुछ एक ही ऐप में।',
    faqs: [
      {
        q: 'Is GreenHR actually based in Noida?',
        a: 'Yes. GreenHR is built by Green Call Technology at A-43, Sector 67, Noida. The software runs in the cloud, so it works the same for teams anywhere in India.',
      },
      {
        q: 'Does Uttar Pradesh deduct professional tax from Noida salaries?',
        a: 'No. UP has no professional tax on salaries, so Noida payslips in GreenHR carry PF, ESIC and TDS where they apply.',
      },
      {
        q: 'We have a plant in Noida and a sales office in Gurugram. Can both use one account?',
        a: 'Yes. Each location gets its own geo-fence and shifts, and payroll for both runs together. Gurugram staff fall under Haryana rules, and Haryana has no professional tax either.',
      },
    ],
    nearby: ['gurugram', 'jaipur', 'dehradun'],
    // Search Console (Dec 2026): "hrm software in noida", "hr software in noida", "payroll software in noida" sit at positions 6–13.
    office: {
      title: 'HRMS Software in Noida: Local HR & Payroll | GreenHR',
      description: 'HR and payroll software built in Noida (Sector 67): face attendance, leave rules, one-click payroll with PF, ESIC and TDS. Talk to the local team or book a free demo.',
      keywords: ['HR software in Noida', 'HRM software company in Noida', 'payroll software in Noida'],
      faqs: [
        {
          q: 'Is GreenHR an HRM software or a payroll software?',
          a: 'Both. GreenHR is one HRMS for attendance, leave, payroll with PF, ESIC and TDS, monthly performance reviews, hiring and onboarding, and an employee app, so Noida teams do not need separate tools for HR and payroll.',
        },
        {
          q: 'Can companies in Greater Noida and Ghaziabad use GreenHR?',
          a: 'Yes. GreenHR runs in the cloud, so a unit in Greater Noida, a warehouse in Ghaziabad and an office in Sector 62 work in the same account, each with its own geo-fence and shifts.',
        },
        {
          q: 'How do we start with GreenHR in Noida?',
          a: 'Book a free demo and the team plans it around your shifts, leave rules and salary structure. Or register your company for the 7-day free trial; the login ID and password come to your email.',
        },
      ],
    },
  },

  // ------------------------------------------------------------------ LUCKNOW
  {
    slug: 'lucknow',
    name: 'Lucknow',
    nativeName: 'लखनऊ',
    state: 'uttar-pradesh',
    landmark: 'Bara Imambara',
    intro:
      'Lucknow employs mostly in services. Government offices and PSUs set the city\'s rhythm, large hospitals run round the clock, and Gomti Nagar has become the address for IT firms, banking back offices and corporate branches. Manufacturing is smaller and sits in the Amausi, Chinhat and Talkatora industrial areas, while chikankari workshops still supply garment buyers across India. Lucknow is also the distribution base for central UP, so pharma and FMCG companies send field teams from here into districts across Awadh.',
    industries: [
      'Hospitals and healthcare',
      'Government and PSU services',
      'IT, banking and back offices',
      'Pharma and FMCG distribution',
      'Chikankari and handicrafts',
      'Hospitality and food',
    ],
    hubs: ['Gomti Nagar', 'Hazratganj', 'Amausi Industrial Area', 'Chinhat Industrial Area', 'Talkatora Industrial Area'],
    challenges: [
      {
        title: 'Round-the-clock hospital rosters',
        text: 'Hospitals and nursing homes rotate nurses, technicians and support staff through day and night shifts. GreenHR builds the rosters, flags late marks and counts overtime per shift, so duty records match what payroll pays.',
        feature: 'attendance-management-software',
      },
      {
        title: 'Sales reps across Awadh districts',
        text: 'Medical reps and FMCG salesmen based in Lucknow cover Barabanki, Sitapur, Rae Bareli and beyond. The field app records each geo-tagged visit, the route taken and the distance, which also makes travel claims easy to check.',
        feature: 'field-employee-tracking-app',
      },
      {
        title: 'Batch hiring for new branches',
        text: 'Companies opening offices in Gomti Nagar often hire a whole team at once. GreenHR sends offer letters and a self-onboarding link, so documents and bank details are in before the first working day.',
        feature: 'recruitment-onboarding-software',
      },
    ],
    nativeTitle: 'लखनऊ के दफ़्तरों और अस्पतालों के लिए HR',
    nativeText:
      'अस्पताल के रोस्टर और नाइट शिफ्ट से लेकर दफ़्तर की छुट्टियों तक, सब कुछ एक ऐप में दर्ज। अवध के ज़िलों में घूमने वाली सेल्स टीम की विज़िट और दूरी भी GreenHR में दिखती है।',
    faqs: [
      {
        q: 'Our Lucknow hospital runs three shifts. Can overtime be calculated automatically?',
        a: 'Yes. Set shift timings and overtime rules once; GreenHR counts overtime from actual punches and carries it into payroll.',
      },
      {
        q: 'Can we see where our field reps were during the day?',
        a: 'Yes. The field tracking app shows each rep\'s route on a map with geo-tagged visits and total distance travelled.',
      },
      {
        q: 'Our head office is in Lucknow but we have branches in other states. Does payroll handle each state\'s professional tax?',
        a: 'Yes. GreenHR\'s statutory module applies the professional tax rules of the state each employee works in. UP itself has none.',
      },
    ],
    nearby: ['kanpur', 'noida'],
  },

  // ------------------------------------------------------------------ KANPUR
  {
    slug: 'kanpur',
    name: 'Kanpur',
    nativeName: 'कानपुर',
    state: 'uttar-pradesh',
    landmark: 'JK Temple',
    intro:
      'Kanpur was once called the Manchester of the East for its textile mills, and it is still an industrial city. Tanneries in Jajmau and the Unnao–Banthar cluster process hides for export, saddlery and footwear makers work around them, and Panki, Dada Nagar and Fazalganj host engineering, plastics, chemical and detergent units. Defence production units add another large employer base. Most private units run on daily-wage and contract labour, and in many workshops attendance is still a register the contractor fills in.',
    industries: [
      'Leather tanning and leather goods',
      'Saddlery and footwear',
      'Defence production',
      'Textiles and hosiery',
      'Chemicals, plastics and detergents',
      'Engineering',
    ],
    hubs: ['Jajmau', 'Panki Industrial Area', 'Dada Nagar', 'Fazalganj', 'Banthar Leather Cluster (Unnao)'],
    challenges: [
      {
        title: 'Register-based attendance in tanneries',
        text: 'When the contractor keeps the attendance register, disputes at wage time are inevitable. Face verification on the phone records each worker\'s own punch with time and photo, so the record is not one person\'s word.',
        feature: 'face-recognition-attendance',
      },
      {
        title: 'Buyer audits on wage compliance',
        text: 'Leather exporters face buyer audits that ask for PF, ESIC and wage registers. GreenHR keeps statutory deductions and Form A–D registers ready to show, built from the same data used for payroll.',
        feature: 'statutory-compliance-software',
      },
      {
        title: 'Overtime during export peaks',
        text: 'When a large export order lands, shifts stretch and overtime piles up. GreenHR calculates overtime from real punches per shift, so extra hours are paid on actual time, not an estimate.',
        feature: 'attendance-management-software',
      },
    ],
    nativeTitle: 'कानपुर की फैक्ट्रियों के लिए सीधा-सादा HR',
    nativeText:
      'जाजमऊ की टेनरी से पनकी के प्लांट तक, हर मज़दूर की हाज़िरी चेहरे से पक्की होती है। कटौतियों और रजिस्टरों की फ़िक्र छोड़िए, महीने का पूरा हिसाब GreenHR तैयार रखता है।',
    faqs: [
      {
        q: 'Overtime swings a lot between peak and lean months. Can we see the pay impact before paying?',
        a: 'Yes. Provisional payroll shows each worker\'s overtime and net pay for the month, and you lock the final payroll with one click only after checking it.',
      },
      {
        q: 'Buyers audit us for wage compliance. What can GreenHR produce?',
        a: 'Form A–D registers, PF and ESIC records and payslips for every worker, all from the data that ran payroll.',
      },
      {
        q: 'Is GreenHR updated for the new labour codes?',
        a: 'Yes. The statutory compliance module covers the new labour codes, along with PF, ESIC and the registers that go with them.',
      },
    ],
    nearby: ['lucknow'],
  },

  // ------------------------------------------------------------------ GURUGRAM
  {
    slug: 'gurugram',
    name: 'Gurugram',
    nativeName: 'गुरुग्राम',
    state: 'haryana',
    landmark: 'DLF Cyber City',
    intro:
      'Gurugram carries two very different payrolls. DLF Cyber City, Golf Course Road and Udyog Vihar hold IT services firms, BPOs, global capability centres and corporate headquarters, many of them working US or UK hours. Further down NH-48, IMT Manesar runs car, two-wheeler and component plants staffed heavily through contractors, and Udyog Vihar still houses garment exporters. Attrition is the office problem; overtime and proxy attendance are the plant problems. And a large share of staff commute in from Delhi every day.',
    industries: [
      'IT services and BPO',
      'Global capability centres',
      'Automobiles and auto components',
      'Garment export',
      'Real estate and construction',
      'Hospitality',
    ],
    hubs: ['DLF Cyber City', 'Udyog Vihar', 'IMT Manesar', 'Golf Course Road', 'Sohna Road'],
    challenges: [
      {
        title: 'Night shifts on US hours',
        text: 'Support and BPO teams in Cyber City work rotating night shifts. GreenHR builds the rosters and tracks late marks and overtime for each shift, so night allowances rest on real attendance.',
        feature: 'attendance-management-software',
      },
      {
        title: 'Hiring all year round',
        text: 'Office teams here replace people constantly. GreenHR generates offer letters and sends a self-onboarding link, so new joiners submit documents before their first shift rather than during it.',
        feature: 'recruitment-onboarding-software',
      },
      {
        title: 'Contract workers at Manesar plants',
        text: 'Component makers in IMT Manesar take workers from several contractors, and buddy punching is common. Face verification on the phone ties each punch to the worker who was actually there.',
        feature: 'face-recognition-attendance',
      },
    ],
    nativeTitle: 'गुरुग्राम की टीमों के लिए तेज़ HR और payroll',
    nativeText:
      'नाइट शिफ्ट की BPO टीम हो या मानेसर की असेंबली लाइन, हर शिफ्ट का हिसाब अपने आप बनता है। नई भर्ती का ऑफ़र लेटर और जॉइनिंग के काग़ज़ भी एक लिंक से पूरे हो जाते हैं।',
    faqs: [
      {
        q: 'Is Labour Welfare Fund deducted for Gurugram employees?',
        a: 'Yes. Haryana collects LWF every month: 0.2% of salary from the employee, capped at ₹35 a month from 1 January 2026, and twice that amount from the employer.',
      },
      {
        q: 'Can our BPO staff check rosters and apply for leave from their phones?',
        a: 'Yes. Employees see their shifts, apply for leave and download payslips on Android, iOS, the web or WhatsApp.',
      },
      {
        q: 'Our office is in Gurugram but many staff live in Delhi. Does that change their deductions?',
        a: 'No. State deductions follow where the employee works, so Gurugram staff are on Haryana rules, which include no professional tax.',
      },
    ],
    nearby: ['noida', 'jaipur'],
  },

  // ------------------------------------------------------------------ JAIPUR
  {
    slug: 'jaipur',
    name: 'Jaipur',
    nativeName: 'जयपुर',
    state: 'rajasthan',
    landmark: 'Hawa Mahal',
    intro:
      'In Jaipur, workshops matter as much as offices. Gem cutting and jewellery making run out of Johari Bazar and the Sitapura industrial area and SEZ, block printers work in Sanganer and Bagru, and handicraft and furniture exporters fill the Vishwakarma Industrial Area. Mahindra World City on Ajmer Road houses IT and engineering firms. Then there are the hotels: tourism peaks from October to March, so hospitality headcount rises and falls with the season, and karigars work long hours before Diwali and the wedding months.',
    industries: [
      'Gems and jewellery',
      'Block printing and textiles',
      'Handicrafts and furniture export',
      'Tourism and hotels',
      'IT and engineering (Mahindra World City)',
    ],
    hubs: ['Sitapura Industrial Area', 'Mahindra World City', 'Vishwakarma Industrial Area (VKI)', 'Johari Bazar', 'Sanganer'],
    challenges: [
      {
        title: 'Seasonal hiring for hotels',
        text: 'Hotels and restaurants add staff before the October rush and let many go after March. GreenHR\'s self-onboarding link collects documents and bank details quickly, and offer letters go out from the same screen.',
        feature: 'recruitment-onboarding-software',
      },
      {
        title: 'Proving who sat at the bench',
        text: 'Gem-cutting and jewellery workshops pay for attendance and overtime, and buddy punching costs real money. Face verification on the phone confirms each karigar\'s own punch.',
        feature: 'face-recognition-attendance',
      },
      {
        title: 'Staff across several showrooms',
        text: 'Jewellers and handicraft sellers often run more than one showroom in the city. A geo-fence around each outlet means staff can punch only at the one they are posted to.',
        feature: 'geo-fencing-attendance',
      },
    ],
    nativeTitle: 'जयपुर के कारीगरों, होटलों और दफ़्तरों के लिए HR',
    nativeText:
      'होटल का सीज़नल स्टाफ़ हो या जेम-कटिंग वर्कशॉप के कारीगर, सबकी हाज़िरी और सैलरी एक जगह। ओवरटाइम और छुट्टी का झंझट GreenHR के साथ ख़त्म।',
    faqs: [
      {
        q: 'We hire extra hotel staff every winter. How fast can they be onboarded?',
        a: 'Send each new hire a self-onboarding link: they fill in details and upload documents from their phone, and offer letters go out from GreenHR. When the season ends, exits are recorded in core HR.',
      },
      {
        q: 'Our karigars work extra hours before Diwali and the wedding season. How is overtime paid?',
        a: 'Overtime is counted from actual punches beyond the shift and flows into provisional payroll, where you can check it before the final run.',
      },
      {
        q: 'Our showroom in Johari Bazar and our workshop in Sitapura keep different timings. Can each have its own shift?',
        a: 'Yes. Create separate shifts for each location, with their own late-mark and overtime rules, and pay everyone from one payroll.',
      },
    ],
    nearby: ['gurugram', 'noida'],
  },

  // ------------------------------------------------------------------ LUDHIANA
  {
    slug: 'ludhiana',
    name: 'Ludhiana',
    nativeName: 'ਲੁਧਿਆਣਾ',
    state: 'punjab',
    landmark: 'Clock Tower (Ghanta Ghar)',
    intro:
      'Ludhiana makes things. Focal Point and the older industrial areas house bicycle and bicycle-parts makers, auto-component, fastener and hand-tool units, and the hosiery and knitwear factories the city is best known for, with dyeing houses along Bahadurke Road. Knitwear output peaks before winter, when shifts lengthen and extra hands are hired. A large share of shop-floor labour comes from UP and Bihar and goes home for Diwali and Chhath, which turns leave planning into a production issue.',
    industries: [
      'Hosiery and knitwear',
      'Bicycles and bicycle parts',
      'Auto components',
      'Hand tools and fasteners',
      'Textile dyeing and processing',
    ],
    hubs: ['Focal Point', 'Industrial Area A and B', 'Bahadurke Road', 'Dhandari Kalan', 'Giaspura'],
    challenges: [
      {
        title: 'Pre-winter knitwear rush',
        text: 'From late summer, knitwear units add shifts and overtime to finish winter orders. GreenHR tracks every shift and calculates overtime from punches, so extra hours are paid on time actually worked.',
        feature: 'attendance-management-software',
      },
      {
        title: 'Festival leave for migrant workers',
        text: 'Workers from UP and Bihar take long leave around Diwali and Chhath. Custom leave types and carry-forward rules show who is away and for how long, so production can be planned around it.',
        feature: 'leave-management-system',
      },
      {
        title: 'Development tax on top of PF',
        text: 'Punjab\'s ₹200-a-month State Development Tax sits alongside PF, ESIC and TDS for higher earners. GreenHR\'s provisional payroll shows every deduction before the final run, so mistakes are caught first.',
        feature: 'payroll-software',
      },
    ],
    nativeTitle: 'ਲੁਧਿਆਣੇ ਦੀਆਂ ਫ਼ੈਕਟਰੀਆਂ ਲਈ HR ਅਤੇ ਪੇਰੋਲ',
    nativeText:
      'ਹੌਜ਼ਰੀ ਯੂਨਿਟ ਹੋਵੇ ਜਾਂ ਸਾਈਕਲ ਪਾਰਟਸ ਦੀ ਫ਼ੈਕਟਰੀ, ਹਾਜ਼ਰੀ ਤੋਂ ਓਵਰਟਾਈਮ ਤੱਕ ਸਭ ਕੁਝ ਫ਼ੋਨ ਉੱਤੇ ਦਰਜ ਹੁੰਦਾ ਹੈ। ਮਹੀਨੇ ਦੇ ਅਖ਼ੀਰ ਵਿੱਚ GreenHR, PF ਅਤੇ ESIC ਸਮੇਤ ਤਨਖ਼ਾਹ ਇੱਕ ਕਲਿੱਕ ਵਿੱਚ ਤਿਆਰ ਕਰ ਦਿੰਦਾ ਹੈ।',
    faqs: [
      {
        q: 'Does the State Development Tax apply to every worker?',
        a: 'No. It applies only to employees whose annual income is above ₹2.5 lakh, who pay ₹200 a month. Shop-floor workers below that limit are not liable.',
      },
      {
        q: 'Our unit already has a biometric machine. Do we have to replace it?',
        a: 'Usually not. GreenHR connects to biometric attendance devices, so punches from the machine feed shifts, overtime and payroll directly.',
      },
      {
        q: 'We have two units in Focal Point and one in Dhandari Kalan. Can attendance be locked to each unit?',
        a: 'Yes. Draw a geo-fence around each unit and assign workers to theirs; a punch from outside the boundary is not accepted.',
      },
    ],
    nearby: [],
  },

  // ------------------------------------------------------------------ DEHRADUN
  {
    slug: 'dehradun',
    name: 'Dehradun',
    nativeName: 'देहरादून',
    state: 'uttarakhand',
    landmark: 'Forest Research Institute',
    intro:
      'Dehradun has an unusual employer mix for a hill-state capital: pharma and FMCG plants in the Selaqui SIDCUL estate, boarding schools and national research institutes, an IT park on Sahastradhara Road, and hotels that serve Mussoorie and Rishikesh traffic. Schools work on academic terms with long vacations, plants run continuous shifts, and hotel staffing swells in summer and over long weekends. One HR team often handles more than one of these patterns at once.',
    industries: [
      'Pharmaceuticals',
      'FMCG manufacturing',
      'Schools and education',
      'Hospitality and tourism',
      'IT and ITES',
      'Research institutes',
    ],
    hubs: ['Selaqui Industrial Area (SIDCUL)', 'IT Park, Sahastradhara Road', 'Rajpur Road', 'Mohabewala Industrial Area'],
    challenges: [
      {
        title: 'Shift attendance at Selaqui plants',
        text: 'Pharma plants in Selaqui run round-the-clock shifts with contract workers from the plains. Face verification on the phone records each worker\'s own punch, shift after shift.',
        feature: 'face-recognition-attendance',
      },
      {
        title: 'Leave that follows the school term',
        text: 'Schools need leave rules that respect vacations, earned leave and teaching days. GreenHR lets you create as many leave types as you need, each with its own monthly credit and carry-forward rule.',
        feature: 'leave-management-system',
      },
      {
        title: 'Hotels up the hill',
        text: 'Hotel groups based in Dehradun run properties in Mussoorie and down towards Rishikesh. A geo-fence per property means staff punch only where they are rostered.',
        feature: 'geo-fencing-attendance',
      },
    ],
    nativeTitle: 'देहरादून के प्लांट, स्कूल और होटल, सबके लिए एक HR',
    nativeText:
      'सेलाकुई की फार्मा यूनिट से मसूरी के होटल तक, हाज़िरी सिर्फ़ तय जगह से ही लगती है। स्कूल स्टाफ़ की छुट्टियाँ और तनख़्वाह भी GreenHR अपने आप संभालता है।',
    faqs: [
      {
        q: 'Our school staff are away during vacations. How is their leave tracked?',
        a: 'Set up vacation and earned leave as separate leave types with their own credit rules, and GreenHR keeps each teacher\'s balance up to date month by month.',
      },
      {
        q: 'Our plant is in Selaqui and the head office is on Rajpur Road. Can HR see both?',
        a: 'Yes. Both sites report into one account; each site manager sees their own daily report live, and HR sees everything.',
      },
      {
        q: 'Can new plant staff or teachers finish joining formalities before they arrive?',
        a: 'Yes. Send an offer letter and a self-onboarding link from GreenHR; they upload documents and bank details from their phone.',
      },
    ],
    nearby: ['noida'],
  },

  // ------------------------------------------------------------------ KOLKATA
  {
    slug: 'kolkata',
    name: 'Kolkata',
    nativeName: 'কলকাতা',
    state: 'west-bengal',
    landmark: 'Howrah Bridge',
    intro:
      'Kolkata\'s private jobs split three ways: the IT and BPO offices of Salt Lake Sector V and New Town, the trading houses of Burrabazar and Dalhousie, and the factories on the city\'s edges, from the leather complex at Bantala to the foundries and engineering works across the river in Howrah. The city is also the eastern base for FMCG, pharma and tea companies whose sales teams cover Bengal, Odisha and the Northeast. Durga Puja shapes the leave calendar every autumn.',
    industries: [
      'IT and ITES',
      'Leather and leather goods',
      'Engineering and foundries (Howrah)',
      'Tea trading',
      'Wholesale trade (Burrabazar)',
      'FMCG and pharma distribution',
    ],
    hubs: ['Salt Lake Sector V', 'New Town (Rajarhat)', 'Kolkata Leather Complex, Bantala', 'Burrabazar', 'Howrah'],
    challenges: [
      {
        title: 'New professional tax slabs',
        text: 'West Bengal changed its PT slabs from 1 October 2026, raising the nil limit to ₹20,000 a month. GreenHR applies state PT by slab, so each salary is taxed under the band it actually falls in.',
        feature: 'statutory-compliance-software',
      },
      {
        title: 'Everyone wants Puja week off',
        text: 'Leave requests bunch up around Durga Puja. GreenHR shows balances and pending approvals in one view, and custom leave types cover any Puja holidays your policy grants.',
        feature: 'leave-management-system',
      },
      {
        title: 'Sales teams across the East',
        text: 'Distributors and pharma companies run reps from Kolkata into Bengal, Odisha and the Northeast. The field app maps each route, logs geo-tagged visits and records distance covered.',
        feature: 'field-employee-tracking-app',
      },
    ],
    nativeTitle: 'কলকাতার অফিস আর কারখানার জন্য HR ও পে-রোল',
    nativeText:
      'সল্টলেকের IT অফিস হোক বা হাওড়ার কারখানা, হাজিরা থেকে মাইনে পর্যন্ত সব হিসাব এক অ্যাপে। পুজোর ছুটি থেকে প্রফেশনাল ট্যাক্স, GreenHR সবকিছু নিয়ম মেনে সামলায়।',
    faqs: [
      {
        q: 'We deducted PT on the old slabs until September 2026. What changes now?',
        a: 'The old slabs applied to salaries up to September 2026 and the new ones apply from October 2026. GreenHR\'s provisional payroll lets you check each employee\'s PT before you run the final payroll.',
      },
      {
        q: 'Is Labour Welfare Fund applicable to our Kolkata staff?',
        a: 'Yes. West Bengal LWF is ₹3 from the employee and ₹30 from the employer for each half-year, paid by 15 July and 15 January.',
      },
      {
        q: 'Which Shops Act do Kolkata offices register under?',
        a: 'The West Bengal Shops and Establishments Act, 1963. GreenHR holds the attendance and leave records that inspections usually ask for, plus Form A–D registers.',
      },
    ],
    nearby: ['jamshedpur', 'bhubaneswar'],
  },

  // ------------------------------------------------------------------ BHUBANESWAR
  {
    slug: 'bhubaneswar',
    name: 'Bhubaneswar',
    nativeName: 'ଭୁବନେଶ୍ୱର',
    state: 'odisha',
    landmark: 'Lingaraja Temple',
    intro:
      'Bhubaneswar is Odisha\'s office town. Infocity and the Chandaka area hold IT and ITES companies, while steel, aluminium, mining and power companies keep corporate and regional offices here for plants and mines in Angul, Jharsuguda, Keonjhar and Kalinganagar. Universities, hospitals, construction projects and the Puri–Konark tourist circuit add more hiring. For many employers the real HR problem is distance: most of their people work hours away from the Bhubaneswar desk that pays them.',
    industries: [
      'IT and ITES',
      'Mining and metals (corporate offices)',
      'Education',
      'Healthcare',
      'Construction and real estate',
      'Tourism and hospitality',
    ],
    hubs: ['Infocity (Chandrasekharpur)', 'Chandaka Industrial Estate', 'Mancheswar Industrial Estate', 'Saheed Nagar'],
    challenges: [
      {
        title: 'Head office here, sites far away',
        text: 'Companies managing plants and mines from Bhubaneswar need to know who was actually on each site. GreenHR sets a geo-fence per site, so a punch only counts inside it.',
        feature: 'geo-fencing-attendance',
      },
      {
        title: 'Stopping PT from April 2026',
        text: 'Odisha abolished professional tax from 1 April 2026, yet old payroll templates can keep deducting it. GreenHR\'s provisional payroll lists every deduction before you finalise, so a stray PT line gets caught.',
        feature: 'payroll-software',
      },
      {
        title: 'Campus hiring for IT teams',
        text: 'IT firms in Infocity take freshers in batches from engineering colleges around the city. GreenHR issues offer letters and a self-onboarding link, so paperwork is done before the batch reports.',
        feature: 'recruitment-onboarding-software',
      },
    ],
    nativeTitle: 'ଭୁବନେଶ୍ୱରର କମ୍ପାନୀମାନଙ୍କ ପାଇଁ HR ଓ ପେରୋଲ',
    nativeText:
      'ଇନ୍ଫୋସିଟି ଅଫିସ ହେଉ କି ଦୂର ଖଣି ସାଇଟ, ପ୍ରତ୍ୟେକ କର୍ମଚାରୀଙ୍କ ହାଜିରା ମୋବାଇଲରେ ରେକର୍ଡ ହୁଏ। ଦରମା, PF ଓ ESIC ହିସାବ GreenHR ନିଜେ କରିଦିଏ।',
    faqs: [
      {
        q: 'Can site engineers posted in Angul or Keonjhar apply for leave from the site?',
        a: 'Yes. They apply from the Android or iOS app or WhatsApp, and their Bhubaneswar manager approves from the phone.',
      },
      {
        q: 'Can we track survey or sales staff travelling across Odisha?',
        a: 'Yes. The field tracking app shows each person\'s route on a map, the geo-tagged visits they logged and the distance covered.',
      },
      {
        q: 'Do we need to deduct professional tax for Bhubaneswar staff from April 2026?',
        a: 'No. Odisha repealed professional tax from 1 April 2026, so it should not appear on payslips from that month onwards.',
      },
    ],
    nearby: ['kolkata', 'visakhapatnam'],
  },

  // ------------------------------------------------------------------ GUWAHATI
  {
    slug: 'guwahati',
    name: 'Guwahati',
    nativeName: 'গুৱাহাটী',
    state: 'assam',
    landmark: 'Kamakhya Temple',
    intro:
      'Guwahati is the commercial gateway to the Northeast. The wholesalers of Fancy Bazar, the warehouses and transport yards around Amingaon and Changsari, and the tea auction centre all run on trade with the rest of the region. Tea companies keep head offices here for gardens in Upper Assam, the refinery operates at Noonmati, and hospitals, colleges and hotels line GS Road. Sales and logistics staff spend much of each month on the road to Shillong, Itanagar and beyond.',
    industries: [
      'Tea trade and auctions',
      'Logistics and warehousing',
      'Wholesale trade',
      'Oil refining',
      'Healthcare and education',
      'Hospitality',
    ],
    hubs: ['Fancy Bazar', 'GS Road', 'Bamunimaidam Industrial Estate', 'Amingaon', 'Changsari'],
    challenges: [
      {
        title: 'Reps covering the whole Northeast',
        text: 'Distributor and pharma reps from Guwahati travel into Meghalaya, Arunachal and Nagaland for days at a time. The field app logs their route, geo-tagged visits and distance covered.',
        feature: 'field-employee-tracking-app',
      },
      {
        title: 'Gardens managed from the city',
        text: 'Tea companies run estates in Upper Assam from a Guwahati office. A geo-fence around each garden keeps punches tied to the estate, and head office sees the daily report live.',
        feature: 'geo-fencing-attendance',
      },
      {
        title: 'Revised Assam PT slabs',
        text: 'Assam raised its PT nil limit to ₹15,000 a month from April 2025, but older payroll set-ups still use the previous slabs. GreenHR works out PT by the slab that applies to each salary.',
        feature: 'statutory-compliance-software',
      },
    ],
    nativeTitle: 'গুৱাহাটীৰ কাৰবাৰৰ বাবে HR আৰু পে-ৰোল',
    nativeText:
      'ফেন্সী বজাৰৰ দোকান হওক বা আমিনগাঁৱৰ গুদাম, প্ৰতিজন কৰ্মচাৰীৰ হাজিৰা মোবাইলতে লিখা হয়। ফিল্ডত থকা বিক্ৰী দলৰ গতিবিধি আৰু দৰমহাৰ হিচাপ GreenHR-এ নিজেই ৰাখে।',
    faqs: [
      {
        q: 'Do our staff posted in Meghalaya pay Assam professional tax?',
        a: 'No. Professional tax follows where the employee works, so staff based in Meghalaya fall under Meghalaya\'s own employment tax, not Assam\'s slabs.',
      },
      {
        q: 'Our Amingaon warehouse runs rotating shifts. Can GreenHR handle that?',
        a: 'Yes. Build weekly rosters, and GreenHR marks late arrivals and overtime against each worker\'s assigned shift.',
      },
      {
        q: 'Can staff apply for leave on WhatsApp?',
        a: 'Yes. Employees can apply for leave, check balances and get payslips on WhatsApp as well as the Android, iOS and web apps.',
      },
    ],
    nearby: [],
  },

  // ------------------------------------------------------------------ PATNA
  {
    slug: 'patna',
    name: 'Patna',
    nativeName: 'पटना',
    state: 'bihar',
    landmark: 'Golghar',
    intro:
      'Patna\'s private employers are mostly in services: hospitals and diagnostic centres along Bailey Road and in Kankarbagh, coaching institutes around Boring Road and Musallahpur, retail on Fraser Road, and wholesale traders who supply much of the state. Industry sits on the edges, in the Patliputra industrial area, across the Ganga at Hajipur, and in newer food-processing units at Bihta. Construction sites are everywhere, and pharma and FMCG companies run reps from here into every district.',
    industries: [
      'Healthcare and diagnostics',
      'Coaching and education',
      'Retail and wholesale trade',
      'Construction',
      'Food processing',
      'Pharma and FMCG distribution',
    ],
    hubs: ['Patliputra Industrial Area', 'Bihta Industrial Area', 'Hajipur Industrial Area', 'Fraser Road', 'Boring Road'],
    challenges: [
      {
        title: 'Workers spread across construction sites',
        text: 'Builders run several sites in and around Patna at once, with supervisors moving between them. A geo-fence per site makes sure every punch comes from where the worker is actually deployed.',
        feature: 'geo-fencing-attendance',
      },
      {
        title: 'Faculty leave before exam season',
        text: 'Coaching institutes cannot have several teachers away in the weeks before entrance exams. GreenHR shows every pending request and balance in one place, so heads can arrange cover early.',
        feature: 'leave-management-system',
      },
      {
        title: 'Reps on district routes',
        text: 'Pharma and FMCG reps from Patna spend their days on the road to Gaya, Muzaffarpur, Darbhanga and Bhagalpur. The field app records routes, geo-tagged visits and distance for each day.',
        feature: 'field-employee-tracking-app',
      },
    ],
    nativeTitle: 'पटना के अस्पताल, कोचिंग और दुकानों के लिए HR',
    nativeText:
      'हर ड्यूटी, हर नाइट शिफ्ट और हर छुट्टी का रिकॉर्ड अब फ़ोन पर। अलग-अलग साइटों पर तैनात स्टाफ़ की हाज़िरी भी उसी जगह से लगती है जहाँ वे काम कर रहे हैं।',
    faqs: [
      {
        q: 'Our hospital has night duty and rotating shifts. Can GreenHR manage the rosters?',
        a: 'Yes. Build rosters for each ward or department; GreenHR records late marks, overtime and missed punches, and staff can request regularisation from the app.',
      },
      {
        q: 'Can staff download their own payslips?',
        a: 'Yes. Payslips, leave balances and requests are available on the Android and iOS apps, the web and WhatsApp.',
      },
      {
        q: 'Do staff earning under ₹3 lakh a year pay professional tax in Bihar?',
        a: 'No. Bihar\'s professional tax is nil on annual salary up to ₹3 lakh; above that it rises in slabs to ₹2,500 a year.',
      },
    ],
    nearby: [],
  },

  // ------------------------------------------------------------------ JAMSHEDPUR
  {
    slug: 'jamshedpur',
    name: 'Jamshedpur',
    nativeName: 'जमशेदपुर',
    state: 'jharkhand',
    landmark: 'Jubilee Park',
    intro:
      'Jamshedpur grew around a steel plant and a truck factory, and much of the city\'s private employment still depends on them. Vendor units in the Adityapur industrial area and Gamharia machine, forge and fabricate parts for the steel and automobile makers, and their production plans follow their customers\'. Bistupur and Sakchi carry the city\'s offices, shops and hospitals. Contract labour is common on shop floors, and large customers ask their vendors to show PF and ESIC compliance.',
    industries: [
      'Steel',
      'Commercial vehicles',
      'Auto components and forging',
      'Engineering and fabrication',
      'Healthcare and education',
    ],
    hubs: ['Adityapur Industrial Area', 'Gamharia', 'Bistupur', 'Sakchi'],
    challenges: [
      {
        title: 'Shifts that follow customer schedules',
        text: 'When a customer plant changes its production plan, vendor units in Adityapur change shifts with it. GreenHR rebuilds rosters quickly and counts late marks and overtime against the new shifts.',
        feature: 'attendance-management-software',
      },
      {
        title: 'Proving PF and ESIC to customers',
        text: 'Principal employers ask vendors for evidence that contract workers are covered. GreenHR keeps PF and ESIC records for every worker and produces Form A–D registers on demand.',
        feature: 'statutory-compliance-software',
      },
      {
        title: 'Rating supervisors on output',
        text: 'Vendor units live on quality and delivery numbers, so supervisors need monthly feedback. Managers rate KPIs every month in GreenHR, with 360° reviews where you want them.',
        feature: 'performance-management-system',
      },
    ],
    nativeTitle: 'जमशेदपुर की वेंडर यूनिट्स के लिए HR और payroll',
    nativeText:
      'आदित्यपुर और गम्हरिया की यूनिट्स में शिफ्ट, ओवरटाइम और लेट मार्क का हिसाब अपने आप बनता है। सुपरवाइज़रों की हर महीने की KPI रेटिंग भी GreenHR में ही होती है।',
    faqs: [
      {
        q: 'Our OEM customer audits PF and ESIC for our contract workers. What can GreenHR show?',
        a: 'PF and ESIC details for every worker, payslips, and Form A–D registers, all generated from the same data used to run payroll.',
      },
      {
        q: 'Can we rate line supervisors every month?',
        a: 'Yes. Set KPIs for each role; managers rate them monthly, and you can add 360° feedback from peers and team members.',
      },
      {
        q: 'Shifts at our Adityapur unit change every week. Can workers see their roster?',
        a: 'Yes. Workers see their shift on the mobile app or WhatsApp, along with leave balances and payslips.',
      },
    ],
    nearby: ['kolkata', 'bhubaneswar'],
  },
];
