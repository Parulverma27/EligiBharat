import type { BiText } from "@/lib/copy";
import type { SchemeRecord } from "@/types/scheme";

export const SCHEME_EXPLANATIONS: Record<string, BiText> = {
  agr3fmsstf: {
    en: "A Gujarat state farming support scheme for Scheduled Tribe (ST) farmers. It helps eligible tribal farmers get support for buying agricultural tools and machinery from authorized sellers in covered talukas.",
    hi: "यह गुजरात राज्य की किसान सहायता योजना है जो अनुसूचित जनजाति (ST) के किसानों के लिए है। यह पात्र आदिवासी किसानों को तय तालुकाओं में अधिकृत विक्रेताओं से कृषि यंत्र खरीदने में मदद करती है।",
  },
  agr4fmsscf: {
    en: "A Gujarat state farming support scheme for Scheduled Caste (SC) farmers. It helps eligible farmers with support toward buying farm tools and machinery under state agriculture guidelines.",
    hi: "यह गुजरात राज्य की किसान सहायता योजना है जो अनुसूचित जाति (SC) के किसानों के लिए है। यह राज्य के कृषि नियमों के तहत पात्र किसानों को खेती के उपकरण और मशीनरी खरीदने में मदद करती है।",
  },
  apy: {
    en: "A central government pension scheme for Indian citizens in the unorganised sector. Members contribute regularly through their savings bank account during working years to receive a regular pension after turning 60.",
    hi: "यह असंगठित क्षेत्र के नागरिकों के लिए केंद्र सरकार की पेंशन योजना है। इसमें कामकाजी उम्र के दौरान बैंक खाते से नियमित योगदान करने पर 60 साल की उम्र के बाद नियमित पेंशन मिलती है।",
  },
  cmenspy: {
    en: "A Rajasthan state pension scheme for single women — including widows, divorced, or abandoned women — who live in Rajasthan and meet the state income rules. It provides regular monthly financial support.",
    hi: "यह राजस्थान की एकल महिलाओं (विधवा, तलाकशुदा या परित्यक्ता) के लिए राज्य सरकार की पेंशन योजना है। राज्य की आय और निवास शर्तें पूरी करने वाली महिलाओं को इसमें नियमित आर्थिक सहायता मिलती है।",
  },
  cmkry: {
    en: "An Arunachal Pradesh state scheme that supports farmers who take crop loans from banks. It helps reduce the interest burden on timely crop loan repayments as per state guidelines.",
    hi: "यह अरुणाचल प्रदेश राज्य की योजना है जो बैंक से फसल ऋण लेने वाले किसानों की मदद करती है। राज्य के नियमों के अनुसार समय पर ऋण चुकाने वाले किसानों का ब्याज बोझ कम किया जाता है।",
  },
  dpswdwp: {
    en: "A Delhi government pension scheme for women in distress, such as widows, divorced, separated, or abandoned women living in Delhi. It gives ongoing financial support to eligible households within the income limit.",
    hi: "यह दिल्ली सरकार की पेंशन योजना है जो ज़रूरतमंद महिलाओं (विधवा, तलाकशुदा, अलग रह रहीं या परित्यक्ता) के लिए है। आय सीमा और दिल्ली निवास की शर्त पूरी करने पर नियमित आर्थिक मदद मिलती है।",
  },
  gpmsup: {
    en: "An Uttar Pradesh state pre-matric scholarship for General category school students studying in Uttar Pradesh. It helps families within the annual income limit cover school education expenses.",
    hi: "यह उत्तर प्रदेश में पढ़ने वाले सामान्य वर्ग के स्कूली छात्रों के लिए राज्य सरकार की पूर्व-मैट्रिक छात्रवृत्ति है। यह तय सालाना आय सीमा वाले परिवारों को स्कूल की पढ़ाई के खर्च में मदद करती है।",
  },
  igndps: {
    en: "A central government pension scheme for persons with severe or multiple disabilities belonging to Below Poverty Line (BPL) families. It provides regular pension support to help with daily living expenses.",
    hi: "यह गरीबी रेखा से नीचे (BPL) परिवारों के गंभीर या बहु-दिव्यांग नागरिकों के लिए केंद्र सरकार की पेंशन योजना है। यह रोज़मर्रा के खर्चों में मदद के लिए नियमित पेंशन देती है।",
  },
  ignwps: {
    en: "A central government pension scheme for widows from Below Poverty Line (BPL) households in the eligible age group. It provides steady monthly financial support.",
    hi: "यह गरीबी रेखा से नीचे (BPL) परिवारों की पात्र उम्र की विधवा महिलाओं के लिए केंद्र सरकार की पेंशन योजना है। इससे उन्हें नियमित मासिक आर्थिक सहारा मिलता है।",
  },
  kcc: {
    en: "A central government credit card facility for farmers, tenant farmers, and sharecroppers. It helps farmers get timely bank credit for seeds, fertilisers, crop needs, and allied farming expenses.",
    hi: "यह किसानों, बटाईदारों और काश्तकारों के लिए केंद्र सरकार की कृषि ऋण सुविधा है। इसके ज़रिए किसानों को बीज, खाद और खेती से जुड़े खर्चों के लिए समय पर बैंक से कर्ज मिल सकता है।",
  },
  kpy: {
    en: "An Uttarakhand state pension scheme for elderly small farmers who own and cultivate land in Uttarakhand. It offers regular pension support in old age.",
    hi: "यह उत्तराखंड राज्य के बुज़ुर्ग छोटे किसानों के लिए पेंशन योजना है जो राज्य में खेती करते हैं। यह बुढ़ापे में नियमित आर्थिक सहारा देती है।",
  },
  "mcm-min": {
    en: "A central government Merit-cum-Means scholarship for students from notified minority communities pursuing professional or technical courses. It supports families within the scheme's income limit.",
    hi: "यह अधिसूचित अल्पसंख्यक समुदायों के छात्रों के लिए केंद्र सरकार की मेरिट-कम-मीन्स छात्रवृत्ति है। यह तकनीकी या व्यावसायिक पढ़ाई कर रहे पात्र छात्रों को फीस और पढ़ाई के खर्च में मदद करती है।",
  },
  msssgc: {
    en: "A CBSE merit scholarship for a single girl child who has passed Class 10 from a CBSE school and continues into Class 11 and 12. It encourages families to support girls' higher secondary schooling.",
    hi: "यह CBSE स्कूल से 10वीं पास करने वाली इकलौती बेटी के लिए मेरिट छात्रवृत्ति है जो 11वीं और 12वीं में पढ़ाई जारी रखती है। यह लड़कियों की आगे की स्कूल शिक्षा को बढ़ावा देती है।",
  },
  mvspy: {
    en: "A Rajasthan state old-age pension scheme for senior citizens living in Rajasthan who meet the age and family income rules. It provides regular monthly financial assistance.",
    hi: "यह राजस्थान के वरिष्ठ नागरिकों के लिए राज्य सरकार की वृद्धावस्था पेंशन योजना है। तय उम्र और पारिवारिक आय सीमा पूरी करने वाले बुज़ुर्गों को इसमें नियमित मासिक सहायता मिलती है।",
  },
  "nps-tsep": {
    en: "A central government voluntary pension scheme for retail traders, shopkeepers, and self-employed persons. Eligible small business owners contribute during working years to get a pension after age 60.",
    hi: "यह छोटे दुकानदारों, खुदरा व्यापारियों और स्व-रोज़गार करने वाले लोगों के लिए केंद्र सरकार की स्वैच्छिक पेंशन योजना है। कामकाजी उम्र में योगदान करने पर 60 साल के बाद पेंशन मिलती है।",
  },
  oap: {
    en: "An Uttarakhand state old-age pension scheme for senior citizens residing in Uttarakhand who meet the state's age and income rules. It provides ongoing monthly support for elderly citizens.",
    hi: "यह उत्तराखंड में रहने वाले वरिष्ठ नागरिकों के लिए राज्य सरकार की वृद्धावस्था पेंशन योजना है। राज्य की उम्र और आय शर्तें पूरी करने वाले बुज़ुर्गों को नियमित सहायता मिलती है।",
  },
  oapsp: {
    en: "A Punjab state old-age pension scheme for senior citizens living in Punjab who meet the state age and income rules. It offers regular financial assistance in old age.",
    hi: "यह पंजाब राज्य में रहने वाले बुज़ुर्ग नागरिकों के लिए वृद्धावस्था पेंशन योजना है। राज्य की उम्र और आय सीमा की शर्तें पूरी करने पर नियमित आर्थिक मदद मिलती है।",
  },
  obcpms: {
    en: "An Uttar Pradesh state pre-matric scholarship for Other Backward Class (OBC) school students studying in Uttar Pradesh. It helps eligible low-income families with school expenses.",
    hi: "यह उत्तर प्रदेश में पढ़ने वाले अन्य पिछड़ा वर्ग (OBC) के स्कूली छात्रों के लिए राज्य सरकार की पूर्व-मैट्रिक छात्रवृत्ति है। यह कम आय वाले परिवारों को स्कूल की पढ़ाई में आर्थिक मदद देती है।",
  },
  pmfby: {
    en: "A central government crop insurance scheme for farmers growing notified crops. It protects farmers against crop loss caused by natural calamities, pests, or diseases as per scheme rules.",
    hi: "यह किसानों के लिए केंद्र सरकार की फसल बीमा योजना है। यह प्राकृतिक आपदा, कीट या बीमारी से फसल को नुकसान होने पर किसानों को बीमा सुरक्षा देती है।",
  },
  "pm-kisan": {
    en: "A central government income support scheme for landholding farmer families across India. Eligible farmer families receive direct financial support in their bank accounts to help with farming and household needs.",
    hi: "यह देश भर के भूमिधारक किसान परिवारों के लिए केंद्र सरकार की आय सहायता योजना है। पात्र किसान परिवारों को खेती और घरेलू ज़रूरतों में मदद के लिए सीधे बैंक खाते में आर्थिक सहायता मिलती है।",
  },
  pmmvy: {
    en: "A central government maternity benefit scheme for pregnant women and lactating mothers. It provides direct cash assistance to support health, nutrition, and rest around childbirth.",
    hi: "यह गर्भवती महिलाओं और स्तनपान कराने वाली माताओं के लिए केंद्र सरकार की मातृत्व सहायता योजना है। यह प्रसव के समय पोषण, स्वास्थ्य और आराम के लिए सीधे आर्थिक मदद देती है।",
  },
  pmsfss: {
    en: "A central government post-matric scholarship for Scheduled Caste (SC) students studying after Class 10. It helps eligible students pay for college, diploma, or higher secondary education.",
    hi: "यह 10वीं के बाद पढ़ाई करने वाले अनुसूचित जाति (SC) के छात्रों के लिए केंद्र सरकार की पोस्ट-मैट्रिक छात्रवृत्ति है। यह कॉलेज, डिप्लोमा या उच्च माध्यमिक पढ़ाई के खर्च में मदद करती है।",
  },
  pmuy: {
    en: "A central government clean cooking fuel scheme for adult women from eligible low-income or BPL households without an existing LPG connection. It helps households get a deposit-free LPG connection.",
    hi: "यह पात्र कम आय या BPL परिवारों की वयस्क महिलाओं के लिए केंद्र सरकार की स्वच्छ ईंधन योजना है जिनके घर में पहले से LPG कनेक्शन नहीं है। यह बिना सिक्योरिटी जमा के गैस कनेक्शन पाने में मदद करती है।",
  },
  "post-dis": {
    en: "A central government post-matric scholarship for students with certified disabilities studying from Class 11 onward up to post-graduation. It supports tuition and study expenses for eligible families.",
    hi: "यह प्रमाणित दिव्यांग छात्रों के लिए केंद्र सरकार की पोस्ट-मैट्रिक छात्रवृत्ति है जो 11वीं से लेकर स्नातकोत्तर तक पढ़ाई कर रहे हैं। यह पात्र परिवारों को पढ़ाई के खर्च में आर्थिक मदद देती है।",
  },
  "pre-sc": {
    en: "A central government pre-matric scholarship for Scheduled Caste (SC) students studying in Classes 9 and 10. It supports families within the income limit so children can complete secondary school.",
    hi: "यह कक्षा 9 और 10 में पढ़ने वाले अनुसूचित जाति (SC) के छात्रों के लिए केंद्र सरकार की पूर्व-मैट्रिक छात्रवृत्ति है। यह तय आय सीमा वाले परिवारों को बच्चों की स्कूल पढ़ाई पूरी कराने में मदद करती है।",
  },
  presm: {
    en: "A central government pre-matric scholarship for school students from notified minority communities. It helps eligible families cover school fees and basic study costs.",
    hi: "यह अधिसूचित अल्पसंख्यक समुदायों के स्कूली छात्रों के लिए केंद्र सरकार की पूर्व-मैट्रिक छात्रवृत्ति है। यह पात्र परिवारों को स्कूल की फीस और पढ़ाई के खर्च में सहायता करती है।",
  },
  "pre-st": {
    en: "A central government pre-matric scholarship for Scheduled Tribe (ST) students studying in Classes 9 and 10. It helps eligible tribal families keep children in school through Class 10.",
    hi: "यह कक्षा 9 और 10 में पढ़ने वाले अनुसूचित जनजाति (ST) के छात्रों के लिए केंद्र सरकार की पूर्व-मैट्रिक छात्रवृत्ति है। यह पात्र आदिवासी परिवारों को बच्चों की 10वीं तक पढ़ाई जारी रखने में मदद करती है।",
  },
  "psgs-deg": {
    en: "An AICTE central scholarship for girl students admitted to technical degree courses in AICTE-approved colleges. It encourages young women from eligible families to pursue engineering and technical degrees.",
    hi: "यह AICTE से मान्यता प्राप्त कॉलेजों में तकनीकी डिग्री कोर्स में दाखिला लेने वाली छात्राओं के लिए छात्रवृत्ति है। यह पात्र परिवारों की लड़कियों को इंजीनियरिंग और तकनीकी शिक्षा में आगे बढ़ने में मदद करती है।",
  },
  rgkny: {
    en: "A Chhattisgarh state input-assistance scheme for registered farmers growing notified crops in Chhattisgarh. It provides direct farming support to eligible cultivators through the state portal.",
    hi: "यह छत्तीसगढ़ राज्य के पंजीकृत किसानों के लिए कृषि सहायता योजना है जो राज्य में तय फसलें उगाते हैं। यह पात्र किसानों को खेती की लागत में सीधी मदद देती है।",
  },
  ssy: {
    en: "A central government long-term savings account scheme opened by parents or guardians for a young girl child. It helps families save regularly for a daughter's future education and milestones.",
    hi: "यह छोटी बच्चियों के लिए माता-पिता या अभिभावक द्वारा खोला जाने वाला केंद्र सरकार का दीर्घकालिक बचत खाता है। यह परिवारों को बेटी की आगे की पढ़ाई और भविष्य के लिए नियमित बचत करने में मदद करता है।",
  },
  "csss-cus": {
    en: "A central government scholarship for meritorious students who score above the 80th percentile in Class 12 and enroll in regular college or university degree courses. It supports students from eligible families across India.",
    hi: "यह 12वीं में 80वें पर्सेंटाइल से ऊपर अंक लाने वाले और नियमित कॉलेज या विश्वविद्यालय डिग्री कोर्स में पढ़ने वाले मेधावी छात्रों के लिए केंद्र सरकार की छात्रवृत्ति है।",
  },
  "iu-sss-ner": {
    en: "A central government special scholarship for students domiciled in North Eastern states (including Assam, Meghalaya, Manipur, Mizoram, Nagaland, Tripura, Arunachal Pradesh, and Sikkim) pursuing regular first-year degree courses.",
    hi: "यह पूर्वोत्तर राज्यों (असम, मेघालय, मणिपुर, मिज़ोरम, नागालैंड, त्रिपुरा, अरुणाचल प्रदेश और सिक्किम) के मूल निवासी छात्रों के लिए विशेष कॉलेज छात्रवृत्ति है।",
  },
  "pm-yasasvipmsobcebcdnts": {
    en: "A central government post-matric scholarship for OBC, EBC, and DNT students studying recognized courses after Class 10 or 12. It helps eligible low-income families cover higher-education costs.",
    hi: "यह 10वीं या 12वीं के बाद मान्यता प्राप्त कोर्स पढ़ने वाले OBC, EBC और DNT छात्रों के लिए केंद्र सरकार की पोस्ट-मैट्रिक छात्रवृत्ति है।",
  },
  nmmss: {
    en: "A central government merit-based school scholarship for students entering Class 9 in government, government-aided, or local body schools who qualify the State selection test.",
    hi: "यह सरकारी, सहायता प्राप्त या स्थानीय निकाय के स्कूलों में कक्षा 9 में प्रवेश लेने वाले मेधावी छात्रों के लिए केंद्र सरकार की छात्रवृत्ति है जो राज्य चयन परीक्षा पास करते हैं।",
  },
  "sak-deg": {
    en: "An AICTE central scholarship for specially-abled (Divyangjan) students with at least 40% disability admitted to a technical degree course in an AICTE-approved college.",
    hi: "यह AICTE से मान्यता प्राप्त कॉलेजों में तकनीकी डिग्री कोर्स में दाखिला लेने वाले कम से कम 40% दिव्यांग छात्रों के लिए केंद्र सरकार की छात्रवृत्ति है।",
  },
  "nsap-ignoaps": {
    en: "A central government social security pension for Indian senior citizens aged 60 or above who belong to Below Poverty Line (BPL) households.",
    hi: "यह गरीबी रेखा से नीचे (BPL) परिवारों के 60 वर्ष या उससे अधिक उम्र के भारतीय वरिष्ठ नागरिकों के लिए केंद्र सरकार की वृद्धावस्था पेंशन योजना है।",
  },
  pmsby: {
    en: "A central government low-cost accidental insurance cover for individual bank account holders aged 18 to 70, enrolled with auto-debit consent through participating banks.",
    hi: "यह 18 से 70 वर्ष के बैंक खाताधारकों के लिए केंद्र सरकार की कम लागत वाली दुर्घटना बीमा योजना है, जिसे बैंक से ऑटो-डेबिट सहमति द्वारा लिया जा सकता है।",
  },
  pmjjby: {
    en: "A central government renewable one-year term life cover for bank or post office account holders aged 18 to 50, providing financial protection to the family.",
    hi: "यह 18 से 50 वर्ष के बैंक या डाकघर खाताधारकों के लिए केंद्र सरकार की वार्षिक जीवन बीमा योजना है, जो परिवार को आर्थिक सुरक्षा देती है।",
  },
  cmlby: {
    en: "A Madhya Pradesh state financial assistance scheme for local married, widowed, divorced, or abandoned women aged 23 to 59 from eligible non-taxpaying families.",
    hi: "यह मध्य प्रदेश की 23 से 59 वर्ष की पात्र विवाहित, विधवा, तलाकशुदा या परित्यक्ता महिलाओं के लिए राज्य सरकार की नियमित आर्थिक सहायता योजना है।",
  },
  dls: {
    en: "A Delhi government financial support and savings scheme for girl children born in Delhi to eligible resident families, encouraging education and empowerment.",
    hi: "यह दिल्ली में जन्मी पात्र निवासी परिवारों की बेटियों की शिक्षा और भविष्य को बढ़ावा देने के लिए दिल्ली सरकार की आर्थिक सहायता योजना है।",
  },
  "pmay-u": {
    en: "A central housing mission for urban EWS, LIG, and MIG families who do not own a pucca house anywhere in India, helping them build or purchase an affordable home.",
    hi: "यह शहरी EWS, LIG और MIG परिवारों के लिए केंद्र सरकार की आवास योजना है जिनके पास भारत में कहीं भी पक्का घर नहीं है।",
  },
  pmv: {
    en: "A central support scheme for traditional artisans and craftspeople working with hands and tools in 18 trades, offering recognition, skill training, toolkit support, and collateral-free credit.",
    hi: "यह 18 पारंपरिक व्यवसायों में हाथ और औज़ारों से काम करने वाले कारीगरों और शिल्पकारों के लिए प्रशिक्षण, टूलकिट और आसान ऋण की केंद्रीय योजना है।",
  },
  "pm-svanidhi": {
    en: "A central micro-credit scheme for urban street vendors holding a Certificate of Vending or ULB Letter of Recommendation to access affordable working-capital loans.",
    hi: "यह शहरी रेहड़ी-पटरी विक्रेताओं (स्ट्रीट वेंडर्स) को कामकाज के लिए आसान कार्यशील पूंजी ऋण देने की केंद्र सरकार की योजना है।",
  },
  pmmy: {
    en: "A central financing scheme helping non-corporate, non-farm small and micro businesses access collateral-free loans from banks and financial institutions.",
    hi: "यह छोटे और सूक्ष्म गैर-कृषि व्यवसायों को बैंकों और वित्तीय संस्थानों से बिना गारंटी आसान ऋण दिलाने की केंद्र सरकार की योजना है।",
  },
  sui: {
    en: "A central entrepreneurship scheme facilitating bank loans for setting up greenfield enterprises by women entrepreneurs or SC/ST entrepreneurs aged 18 and above.",
    hi: "यह 18 वर्ष या उससे अधिक उम्र की महिला उद्यमियों और SC/ST उद्यमियों को नया व्यवसाय शुरू करने के लिए बैंक ऋण दिलाने की केंद्रीय योजना है।",
  },
  bbbp: {
    en: "A national initiative encouraging families with a resident Indian girl child below 10 years to support her education and savings alongside Sukanya Samriddhi Account.",
    hi: "यह 10 वर्ष से कम उम्र की बेटियों की शिक्षा और भविष्य की बचत को बढ़ावा देने की राष्ट्रीय पहल है।",
  },
  "pm-kusum": {
    en: "A central clean-energy scheme helping farmers install solar agricultural pumps and decentralized solar power plants to lower irrigation costs.",
    hi: "यह किसानों को सिंचाई खर्च कम करने के लिए सोलर कृषि पंप और सौर ऊर्जा संयंत्र लगाने में मदद करने की केंद्र सरकार की योजना है।",
  },
  pmksypdmc: {
    en: "A central farm irrigation scheme supporting farmers to install BIS-marked drip and sprinkler micro-irrigation systems up to 5 hectares.",
    hi: "यह किसानों को 5 हेक्टेयर तक की भूमि में ड्रिप और स्प्रिंकलर सूक्ष्म सिंचाई प्रणाली लगाने में सहायता देने की केंद्रीय योजना है।",
  },
  pkvy: {
    en: "A central agricultural scheme promoting cluster-based organic farming for farmers with landholdings up to 2 hectares.",
    hi: "यह 2 हेक्टेयर तक की खेती वाले किसानों के लिए समूह-आधारित जैविक खेती को बढ़ावा देने की केंद्रीय योजना है।",
  },
  "tce-sc": {
    en: "A central scholarship supporting Scheduled Caste students studying full-time courses beyond Class 12 at notified top-class institutions.",
    hi: "यह 12वीं के बाद अधिसूचित शीर्ष संस्थानों में पूर्णकालिक पढ़ाई करने वाले अनुसूचित जाति (SC) छात्रों के लिए केंद्र सरकार की छात्रवृत्ति है।",
  },
  "tmtsbg-pme": {
    en: "A Meghalaya state post-matric book grant for Khasi, Jaintia, and Garo tribal students who scored at least 60% in their preceding board or university examination.",
    hi: "यह मेघालय के खासी, जयंतिया और गारो आदिवासी छात्रों के लिए पोस्ट-मैट्रिक पुस्तक अनुदान योजना है जिन्होंने पिछली परीक्षा में कम से कम 60% अंक पाए हों।",
  },
  hmneh: {
    en: "A Meghalaya horticulture support scheme for permanent-resident farmers engaged in agriculture with at least 200 sq.m. of owned or leased land.",
    hi: "यह मेघालय के स्थायी निवासी किसानों के लिए बागवानी सहायता योजना है जिनके पास कम से कम 200 वर्ग मीटर अपनी या पट्टे की भूमि है।",
  },
  "cbssc-msy": {
    en: "A central micro-finance scheme for women aged 18–55 from notified economically and socially backward groups to start or expand small self-employment activities.",
    hi: "यह अधिसूचित पिछड़े वर्गों की 18–55 वर्ष की महिलाओं को छोटा व्यवसाय या स्व-रोज़गार शुरू करने के लिए कम ब्याज ऋण सहायता देती है।",
  },
  "aicte-ssss": {
    en: "An AICTE scholarship supporting orphans, students who lost parents to COVID-19, or wards of martyred Armed Forces/CAPF personnel studying in AICTE-approved colleges.",
    hi: "यह अनाथ, कोविड-19 में माता-पिता खोने वाले या शहीद सैनिकों के बच्चों को AICTE मान्यता प्राप्त कॉलेजों में पढ़ाई के लिए छात्रवृत्ति देती है।",
  },
  "sak-dip": {
    en: "An AICTE central scholarship for specially-abled (Divyangjan) students with at least 40% disability admitted to a technical diploma course in an AICTE-approved institute.",
    hi: "यह कम से कम 40% दिव्यांग छात्रों को AICTE मान्यता प्राप्त संस्थानों में डिप्लोमा कोर्स की पढ़ाई के लिए केंद्र सरकार की छात्रवृत्ति है।",
  },
  csspostmsossi: {
    en: "A centrally sponsored post-matric scholarship helping OBC students from eligible families pursue recognized courses after Class 10 or 12 across India.",
    hi: "यह पात्र OBC परिवारों के छात्रों को 10वीं या 12वीं के बाद मान्यता प्राप्त कॉलेज या व्यावसायिक पढ़ाई में मदद करने वाली केंद्रीय छात्रवृत्ति है।",
  },
  csspremsobcsi: {
    en: "A centrally sponsored pre-matric scholarship supporting OBC school students from low-income families with regular school attendance.",
    hi: "यह कम आय वाले OBC परिवारों के स्कूली छात्रों को नियमित पढ़ाई जारी रखने में मदद करने वाली पूर्व-मैट्रिक छात्रवृत्ति है।",
  },
  dacsspostmsebcs: {
    en: "A central post-matric scholarship for General/Economically Backward Class (EBC) students studying recognized post-secondary courses in government institutions.",
    hi: "यह सरकारी संस्थानों में 10वीं/12वीं के बाद पढ़ाई करने वाले सामान्य/आर्थिक रूप से पिछड़े (EBC) छात्रों के लिए केंद्र सरकार की छात्रवृत्ति है।",
  },
  "pm-yasasvitcceobcebcdnts": {
    en: "A central scholarship under PM-YASASVI for OBC, EBC, and DNT students pursuing full-time college courses beyond Class 12 at notified top-class institutions.",
    hi: "यह 12वीं के बाद अधिसूचित शीर्ष कॉलेजों में पढ़ाई करने वाले OBC, EBC और DNT छात्रों के लिए PM-YASASVI छात्रवृत्ति है।",
  },
  pmyasasvipmsobcebcdnts: {
    en: "A central pre-matric scholarship under PM-YASASVI for OBC, EBC, and DNT students studying full-time in Classes 9 and 10 at government schools.",
    hi: "यह सरकारी स्कूलों में कक्षा 9 और 10 में पढ़ने वाले OBC, EBC और DNT छात्रों के लिए PM-YASASVI पूर्व-मैट्रिक छात्रवृत्ति है।",
  },
  ddugku: {
    en: "A central rural skill-development and placement programme for poor rural youth (aged 15–35, up to 45 for women, PwDs, and special groups) to gain job-ready training.",
    hi: "यह ग्रामीण गरीब युवाओं (15–35 वर्ष; महिलाओं व दिव्यांगों के लिए 45 वर्ष तक) को रोज़गार-आधारित कौशल प्रशिक्षण देने की केंद्रीय योजना है।",
  },
  kvps: {
    en: "A Government of India post-office savings certificate scheme open to resident Indians (and minors aged 10+ via guardians) for safe long-term savings.",
    hi: "यह भारत सरकार की डाकघर बचत प्रमाण-पत्र योजना है जिसमें निवासी भारतीय (और 10+ आयु के नाबालिग) सुरक्षित दीर्घकालिक बचत कर सकते हैं।",
  },
  amsmhsslc: {
    en: "A Meghalaya state merit award recognizing Khasi, Jaintia, Garo, Koch, and Hajong tribal students who score 60% or above in the HSSLC Science examination.",
    hi: "यह मेघालय की HSSLC विज्ञान परीक्षा में 60% या अधिक अंक लाने वाले आदिवासी छात्रों के लिए राज्य सरकार का मेधावी पुरस्कार है।",
  },
  ignoapstn: {
    en: "A Tamil Nadu social security pension providing monthly assistance to destitute senior citizens aged 60+ from Below Poverty Line (BPL) households.",
    hi: "यह तमिलनाडु के गरीबी रेखा से नीचे (BPL) परिवारों के 60+ आयु के निराश्रित वरिष्ठ नागरिकों के लिए मासिक वृद्धावस्था पेंशन योजना है।",
  },
  daps: {
    en: "A Tamil Nadu monthly pension scheme supporting residents aged 18+ with 40% or above certified disability who are not in government service.",
    hi: "यह तमिलनाडु के 18+ आयु के कम से कम 40% दिव्यांग निवासियों के लिए राज्य सरकार की मासिक पेंशन योजना है।",
  },
  lssas: {
    en: "A Haryana social security allowance providing monthly support to eligible parents aged 45+ who have only girl child(ren).",
    hi: "यह हरियाणा के 45+ आयु के उन पात्र माता-पिता को मासिक सहायता देती है जिनकी केवल बेटियाँ हैं।",
  },
  lly: {
    en: "A Madhya Pradesh flagship welfare scheme supporting the education and future milestones of girl children born to non-taxpaying native families.",
    hi: "यह मध्य प्रदेश के गैर-करदाता मूल निवासी परिवारों की बेटियों की पढ़ाई और उज्ज्वल भविष्य के लिए राज्य की प्रमुख योजना है।",
  },
  lbs: {
    en: "A Jammu & Kashmir state financial support scheme helping low-income resident families save for their daughter's education and future.",
    hi: "यह जम्मू और कश्मीर के कम आय वाले निवासी परिवारों को बेटी की शिक्षा और भविष्य के लिए बचत सहायता देने की योजना है।",
  },
  "dddps-assam": {
    en: "An Assam state monthly pension scheme for residents with 40% or above certified disability across all age groups.",
    hi: "यह असम के सभी आयु वर्ग के 40% या अधिक प्रमाणित दिव्यांग निवासियों के लिए राज्य सरकार की मासिक पेंशन योजना है।",
  },
  dpwb: {
    en: "A West Bengal state disability pension for residents with 40% or above certified disability who are medically declared unable to do physical work.",
    hi: "यह पश्चिम बंगाल के 40% या अधिक दिव्यांग निवासियों के लिए राज्य सरकार की मासिक पेंशन योजना है।",
  },
  dpyup: {
    en: "An Uttar Pradesh state monthly pension for permanent residents aged 18+ with at least 40% certified disability who do not receive another social security pension.",
    hi: "यह उत्तर प्रदेश के 18+ आयु के कम से कम 40% दिव्यांग स्थायी निवासियों के लिए राज्य की मासिक पेंशन योजना है।",
  },
  cmsasps: {
    en: "A Rajasthan state pension providing regular monthly financial support to specially-abled residents of any age with 40% or above certified disability.",
    hi: "यह राजस्थान के किसी भी उम्र के 40% या अधिक प्रमाणित दिव्यांग निवासियों को नियमित मासिक पेंशन सहायता देती है।",
  },
  cmkvy: {
    en: "A Chhattisgarh state assistance scheme helping Below Poverty Line (BPL) families, widows, and orphans with marriage expenses for up to two adult daughters.",
    hi: "यह छत्तीसगढ़ के BPL परिवारों, विधवाओं और अनाथ बेटियों के विवाह खर्च में मदद करने की राज्य सरकार की योजना है।",
  },
  cmnsy: {
    en: "A Bihar state empowerment programme supporting rural and urban adolescent girls and women across Bihar with social and economic assistance.",
    hi: "यह बिहार की ग्रामीण और शहरी किशोरियों व महिलाओं के सामाजिक और आर्थिक सशक्तिकरण के लिए राज्य सरकार की योजना है।",
  },
  cmossm: {
    en: "A Telangana state scholarship helping eligible minority students up to age 35 pursue higher education abroad (one student per family).",
    hi: "यह तेलंगाना के 35 वर्ष तक के पात्र अल्पसंख्यक छात्रों को विदेश में उच्च शिक्षा प्राप्त करने में मदद करने की छात्रवृत्ति है।",
  },
  "des-sdspdpgc": {
    en: "A Kerala state scholarship supporting differently-abled permanent residents pursuing Degree or PG courses via open university or distance education in Kerala.",
    hi: "यह केरल के दिव्यांग स्थायी निवासियों को ओपन यूनिवर्सिटी या दूरस्थ शिक्षा से डिग्री/पीजी पढ़ाई के लिए छात्रवृत्ति देती है।",
  },
  "ignoaps-sikkim": {
    en: "A Sikkim state old-age pension for BPL senior citizens aged 60+ who are not receiving another government or statutory pension.",
    hi: "यह सिक्किम के 60+ आयु के BPL वरिष्ठ नागरिकों के लिए मासिक वृद्धावस्था पेंशन योजना है।",
  },
  dpmsc: {
    en: "A Rajasthan pre-matric school scholarship for students from notified special backward communities (Banjara, Gadia-Lohar, Gurjar, Raika, Gadariya).",
    hi: "यह राजस्थान के अधिसूचित विशेष पिछड़े वर्गों के स्कूली छात्रों के लिए पूर्व-मैट्रिक छात्रवृत्ति योजना है।",
  },
  famdpwog: {
    en: "A Delhi government financial assistance scheme helping poor widows and orphan girls who have lived in Delhi for at least 5 years with marriage expenses.",
    hi: "यह दिल्ली में कम से कम 5 वर्षों से रह रही गरीब विधवाओं की बेटियों और अनाथ लड़कियों के विवाह के लिए आर्थिक सहायता योजना है।",
  },
  jsy: {
    en: "A Mizoram safe-motherhood incentive scheme supporting pregnant women aged 19+ from BPL households for institutional delivery (up to two live births).",
    hi: "यह मिज़ोरम के BPL परिवारों की 19+ आयु की गर्भवती महिलाओं को सुरक्षित प्रसव के लिए आर्थिक सहायता देने की योजना है।",
  },
};

export function getSchemeExplanation(scheme: SchemeRecord): BiText {
  const found = SCHEME_EXPLANATIONS[scheme.slug];
  if (found) return found;

  const scopeEn = scheme.scope_state
    ? `${scheme.scope_state} state`
    : "central government";
  const scopeHi = scheme.scope_state
    ? `${scheme.scope_state} राज्य सरकार`
    : "केंद्र सरकार";

  return {
    en: `${scheme.scheme} is a ${scopeEn} welfare scheme. Read the eligibility rules below and confirm full details on myscheme.gov.in before applying.`,
    hi: `${scheme.scheme} ${scopeHi} की एक कल्याणकारी योजना है। नीचे दिए गए नियम पढ़ें और आवेदन से पहले myscheme.gov.in पर पूरी जानकारी जाँचें।`,
  };
}
