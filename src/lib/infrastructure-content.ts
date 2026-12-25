import type { Locale } from "./locales";

export const infrastructureContent = {
  en: {
    flowTitle: "How power reaches the vehicle",
    flow: ["Site electrical supply", "Charging equipment", "Electric vehicle"],
    flowNote: "This shows the basic connection. The equipment and electrical design depend on the site and vehicles.",
    journeyTitle: "From site brief to live charging",
    stages: [
      ["Requirements", "List who will charge, when vehicles are parked and how the site is used."],
      ["Assessment", "Review parking, available power and site constraints before choosing equipment."],
      ["Proposal", "Agree on scope, costs, approvals and who is responsible for each part of the work."],
      ["Installation", "Coordinate site preparation, electrical work and charger installation with qualified partners."],
      ["Go live", "Check the installation and hand over user instructions and operating responsibilities."],
    ],
  },
  hi: {
    flowTitle: "गाड़ी तक बिजली कैसे पहुँचती है",
    flow: ["साइट की बिजली आपूर्ति", "चार्जिंग उपकरण", "इलेक्ट्रिक वाहन"],
    flowNote: "यह बुनियादी कनेक्शन दिखाता है। उपकरण और बिजली की व्यवस्था साइट और वाहनों पर निर्भर करती है।",
    journeyTitle: "साइट की शुरुआती जानकारी से चालू चार्जिंग तक",
    stages: [
      ["ज़रूरतें", "लिखें कि कौन चार्ज करेगा, गाड़ियाँ कब पार्क होती हैं और साइट का इस्तेमाल कैसे होता है।"],
      ["साइट की जाँच", "उपकरण चुनने से पहले पार्किंग, उपलब्ध बिजली और साइट की सीमाएँ देखें।"],
      ["प्रस्ताव", "काम का दायरा, खर्च, मंज़ूरियाँ और हर काम की ज़िम्मेदारी तय करें।"],
      ["इंस्टॉलेशन", "योग्य पार्टनरों के साथ साइट की तैयारी, बिजली का काम और चार्जर लगाना तय करें।"],
      ["चार्जिंग शुरू", "इंस्टॉलेशन की जाँच करें और इस्तेमाल के निर्देश व संचालन की ज़िम्मेदारियाँ सौंपें।"],
    ],
  },
} as const satisfies Record<Locale, object>;
