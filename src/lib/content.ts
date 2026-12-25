import type { Locale } from "./locales";

export const content = {
  en: {
    nav: { solutions: "Solutions", chargers: "EV chargers", tools: "Tools", investments: "Investments", partners: "Partners", about: "About", contact: "Contact" },
    brand: "Charge Anywhere. Drive Everywhere.",
    hero: { eyebrow: "EV infrastructure for India", title: "Plan charging around the place it serves.", body: "Chargerrr helps property owners, fleets and businesses understand, plan and operate EV charging infrastructure.", primary: "Plan your charging site", secondary: "Explore EV chargers" },
    principles: ["Start with the site", "Use facts before promises", "Leave with a clear next step"],
    solutionsTitle: "Choose the journey closest to you.",
    solutionsBody: "Simple starting points for the people who need charging to work in the real world.",
    solutions: [
      ["Residential communities", "Apartments, RWAs and shared parking", "Plan access, parking and resident needs before choosing equipment.", "residential"],
      ["Commercial properties", "Retail, workplace and visitor sites", "Make charging fit the way customers and employees use the site.", "commercial"],
      ["Fleet operations", "Depots, logistics and operating sites", "Start with vehicles, routes, dwell time and the operating day.", "fleet"],
      ["Partners", "EPC, electrical, reseller and property partners", "Understand the roles, information and next steps for collaboration.", "partners"],
    ],
    toolsTitle: "Understand the practical numbers.",
    toolsBody: "Use simple examples to estimate charging time and explore a site brief. These are indicative tools, not engineering assessments.",
    tools: [["Site assessment", "Organise the information a first site discussion needs.", "site-assessment"], ["Charging-time calculator", "Estimate how long a vehicle may take to charge.", "calculator"]],
    investmentTitle: "One example. Several charging locations.",
    investmentBody: "Learn how money could be spread across hypothetical sites, what expenses affect cash flow and why actual results can be lower. This is education, not an offering.",
    investmentCta: "Explore the example portfolio",
    risk: "Illustrative only. This is not a promised return, investment advice or an invitation to invest. You could lose money.",
    footer: "EV infrastructure planning for residential, commercial, fleet and enterprise sites.",
  },
  hi: {
    nav: { solutions: "समाधान", chargers: "EV चार्जर", tools: "टूल्स", investments: "निवेश", partners: "पार्टनर", about: "हमारे बारे में", contact: "संपर्क" },
    brand: "Charge Anywhere. Drive Everywhere.",
    hero: { eyebrow: "भारत के लिए EV इंफ्रास्ट्रक्चर", title: "चार्जिंग की योजना उस जगह के हिसाब से बनाइए जहाँ वह काम करेगी।", body: "Chargerrr प्रॉपर्टी मालिकों, फ्लीट और व्यवसायों को EV चार्जिंग इंफ्रास्ट्रक्चर समझने, प्लान करने और चलाने में मदद करता है।", primary: "अपनी चार्जिंग साइट प्लान करें", secondary: "EV चार्जर देखें" },
    principles: ["जगह से शुरुआत करें", "वादों से पहले सही जानकारी देखें", "अगला कदम साफ रखें"],
    solutionsTitle: "अपने लिए सही रास्ता चुनें।", solutionsBody: "उन लोगों के लिए सरल शुरुआत, जिन्हें चार्जिंग असली दुनिया में भरोसे के साथ काम करते देखनी है।",
    solutions: [["रेज़िडेंशियल कम्युनिटी", "अपार्टमेंट, RWA और साझा पार्किंग", "उपकरण चुनने से पहले पहुँच, पार्किंग और निवासियों की ज़रूरत समझें।", "residential"], ["कमर्शियल प्रॉपर्टी", "रिटेल, ऑफिस और विज़िटर साइट", "चार्जिंग को ग्राहकों और कर्मचारियों के इस्तेमाल के हिसाब से रखें।", "commercial"], ["फ्लीट ऑपरेशन", "डिपो, लॉजिस्टिक्स और ऑपरेशनल साइट", "वाहन, रूट, रुकने का समय और रोज़ के काम से शुरुआत करें।", "fleet"], ["पार्टनर", "EPC, इलेक्ट्रिकल, रीसेलर और प्रॉपर्टी पार्टनर", "सहयोग के लिए भूमिका, ज़रूरी जानकारी और अगले कदम समझें।", "partners"]],
    toolsTitle: "ज़रूरी नंबर आसानी से समझें।", toolsBody: "चार्जिंग का समय और साइट की शुरुआती जानकारी समझने के लिए सरल उदाहरण इस्तेमाल करें। ये अनुमान हैं, इंजीनियरिंग असेसमेंट नहीं।", tools: [["साइट असेसमेंट", "पहली साइट बातचीत के लिए ज़रूरी जानकारी व्यवस्थित करें।", "site-assessment"], ["चार्जिंग का समय", "गाड़ी को चार्ज होने में लगने वाले अनुमानित समय को समझें।", "calculator"]],
    investmentTitle: "एक उदाहरण। कई चार्जिंग लोकेशन।", investmentBody: "समझें कि पैसा काल्पनिक साइटों में कैसे बाँटा जा सकता है, कौन से खर्च कैश फ्लो को बदलते हैं और असली नतीजे कम क्यों हो सकते हैं। यह जानकारी है, ऑफर नहीं।", investmentCta: "निवेश का उदाहरण देखें", risk: "सिर्फ उदाहरण के लिए। यह पक्का रिटर्न, निवेश सलाह या निवेश का निमंत्रण नहीं है। आपको नुकसान हो सकता है।", footer: "रेज़िडेंशियल, कमर्शियल, फ्लीट और एंटरप्राइज़ साइटों के लिए EV इंफ्रास्ट्रक्चर प्लानिंग।",
  },
} satisfies Record<Locale, object>;

export function getContent(locale: Locale) { return content[locale] as typeof content.en; }
