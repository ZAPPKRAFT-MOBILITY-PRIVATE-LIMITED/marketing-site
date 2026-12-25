import type { Locale } from "./locales";

export const portfolioInputs = { capital: 1000000, locations: 5, utilization: .18, tariff: 18, electricityCost: 9, operatingCosts: 45000, reservePercent: .1 };

export const investmentContent = {
  en: {
    allocation: {
      eyebrow: "Illustrative example",
      title: "{capital} across five sites",
      note: "Each site can have different demand, costs and results.",
      site: "Site",
      breakdown: "How the allocation is calculated",
      calculation: "{capital} ÷ {locations} sites = {amount} per site in this equal split.",
      calculator: "See example calculator",
    },
    cash: {
      eyebrow: "Example calculator",
      title: "See how site costs change cash flow.",
      intro: "This fixed, hypothetical example shows the difference between revenue and cash after running costs.",
      comparison: "Monthly cash flow comparison",
      labels: ["Charging revenue", "Running costs", "Reserve", "Cash available to distribute"],
      assumptions: "View example assumptions",
      inputs: ["Charging sites", "Utilisation", "Charging tariff", "Electricity cost", "Monthly operating costs", "Reserve share of positive cash after costs"],
      risk: "This is an example, not a promised return. Utilization, electricity prices, downtime, maintenance and demand can change.",
    },
  },
  hi: {
    allocation: {
      eyebrow: "काल्पनिक उदाहरण",
      title: "पाँच साइटों में {capital} का बँटवारा",
      note: "हर साइट की माँग, खर्च और नतीजे अलग हो सकते हैं।",
      site: "साइट",
      breakdown: "रकम का बँटवारा कैसे निकाला गया",
      calculation: "{capital} ÷ {locations} साइटें = बराबर के बँटवारे में हर साइट के लिए {amount}।",
      calculator: "उदाहरण कैलकुलेटर देखें",
    },
    cash: {
      eyebrow: "उदाहरण कैलकुलेटर",
      title: "साइट के खर्च कैश फ़्लो को कैसे बदलते हैं?",
      intro: "यह काल्पनिक उदाहरण दिखाता है कि चार्जिंग की कमाई में से संचालन खर्च घटाने के बाद कितनी नकदी बचती है।",
      comparison: "मासिक नकदी की तुलना",
      labels: ["चार्जिंग से कमाई", "संचालन खर्च", "अलग रखी गई रकम", "बाँटने के लिए उपलब्ध नकदी"],
      assumptions: "उदाहरण के आधार देखें",
      inputs: ["चार्जिंग साइटें", "उपयोग", "चार्जिंग दर", "बिजली की लागत", "मासिक संचालन खर्च", "खर्च के बाद बची नकदी में से अलग रखा जाने वाला हिस्सा"],
      risk: "यह उदाहरण है, पक्का रिटर्न नहीं। उपयोग, बिजली की कीमत, डाउनटाइम, रखरखाव और साइट की माँग बदल सकती है।",
    },
  },
} as const satisfies Record<Locale, object>;
