import type { Locale } from "./locales";

export type InfoPageKind = "about" | "contact" | "privacy";
export const infoContent: Record<InfoPageKind, Record<Locale, { eyebrow: string; title: string; description: string; section: string; body: string; note: string; action?: string }>> = {
  about: {
    en: { eyebrow: "About", title: "Charge Anywhere. Drive Everywhere.", description: "Chargerrr is the public EV infrastructure brand of Zappkraft Mobility Private Limited.", section: "A clearer way to begin.", body: "Chargerrr helps people understand, plan and operate EV charging infrastructure around the site, its users and its operating needs.", note: "Company history, operating model and service scope remain subject to founder approval." },
    hi: { eyebrow: "हमारे बारे में", title: "Charge Anywhere. Drive Everywhere.", description: "Chargerrr, Zappkraft Mobility Private Limited का EV इंफ्रास्ट्रक्चर ब्रांड है।", section: "शुरुआत को सरल बनाना।", body: "Chargerrr लोगों को साइट, उपयोगकर्ताओं और रोज़मर्रा की ज़रूरतों के हिसाब से EV चार्जिंग इंफ्रास्ट्रक्चर समझने, प्लान करने और चलाने में मदद करता है।", note: "कंपनी का इतिहास, ऑपरेटिंग मॉडल और सेवा का दायरा संस्थापक की समीक्षा के अधीन है।" },
  },
  contact: {
    en: { eyebrow: "Contact", title: "Start with your site.", description: "Prepare the context for a useful EV infrastructure conversation.", section: "A thoughtful first conversation.", body: "A future enquiry will ask only for the information needed to understand your site: location, site type, intended users, operating context and what you already know.", note: "Contact details, lead persistence, privacy terms, consent and rate-limit ownership remain pending.", action: "Check your site first" },
    hi: { eyebrow: "संपर्क", title: "अपनी साइट से शुरुआत करें।", description: "EV इंफ्रास्ट्रक्चर पर उपयोगी बातचीत के लिए शुरुआती जानकारी तैयार करें।", section: "पहली बातचीत सोच-समझकर होनी चाहिए।", body: "भविष्य का enquiry flow आपकी साइट को समझने के लिए ज़रूरी जानकारी ही पूछेगा: जगह, साइट का प्रकार, उपयोगकर्ता, ऑपरेशन और उपलब्ध जानकारी।", note: "संपर्क विवरण, lead persistence, privacy terms, consent और rate-limit की समीक्षा बाकी है।", action: "पहले अपनी साइट देखें" },
  },
  privacy: {
    en: { eyebrow: "Privacy", title: "Your information deserves clear terms.", description: "The approved privacy notice and consent language are not available yet.", section: "Privacy notice pending approval.", body: "This site currently has no enquiry form and no analytics collection. The approved notice will be published before personal information is collected.", note: "Do not enable lead collection or analytics until privacy, consent, retention and processor details are reviewed and published." },
    hi: { eyebrow: "गोपनीयता", title: "आपकी जानकारी के लिए साफ नियम ज़रूरी हैं।", description: "स्वीकृत privacy notice और consent language अभी उपलब्ध नहीं हैं।", section: "Privacy notice की समीक्षा बाकी है।", body: "इस साइट पर अभी enquiry form या analytics collection नहीं है। व्यक्तिगत जानकारी लेने से पहले स्वीकृत notice प्रकाशित किया जाएगा।", note: "Privacy, consent, retention और processor details की समीक्षा पूरी होने तक lead collection या analytics शुरू न करें।" },
  },
};
