import type { Locale } from "./locales";

export type InfoPageKind = "about" | "contact" | "privacy";
export const infoContent: Record<InfoPageKind, Record<Locale, { eyebrow: string; title: string; description: string; section: string; body: string; note: string; action?: string }>> = {
  about: {
    en: { eyebrow: "About", title: "Charge Anywhere. Drive Everywhere.", description: "Chargerrr is the public EV infrastructure brand of Zappkraft Mobility Private Limited.", section: "A clearer way to begin.", body: "Chargerrr helps people understand, plan and operate EV charging infrastructure around the site, its users and its operating needs.", note: "Company history, operating model and service scope remain subject to founder approval." },
    hi: { eyebrow: "हमारे बारे में", title: "Charge Anywhere. Drive Everywhere.", description: "Chargerrr, Zappkraft Mobility Private Limited का EV इंफ्रास्ट्रक्चर ब्रांड है।", section: "शुरुआत को सरल बनाना।", body: "Chargerrr लोगों को साइट, उपयोगकर्ताओं और रोज़मर्रा की ज़रूरतों के हिसाब से EV चार्जिंग इंफ्रास्ट्रक्चर समझने, प्लान करने और चलाने में मदद करता है।", note: "कंपनी का इतिहास, ऑपरेटिंग मॉडल और सेवा का दायरा संस्थापक की समीक्षा के अधीन है।" },
  },
  contact: {
    en: { eyebrow: "Contact", title: "Start with your site.", description: "Prepare the context for a useful EV infrastructure conversation.", section: "Enquiry delivery is not available yet.", body: "The enquiry channel is disabled until its CRM destination, privacy notice, consent, retention and follow-up responsibility are approved. This page does not accept or send personal information.", note: "Your site brief contains only the five availability answers and no personal information.", action: "Review your site brief" },
    hi: { eyebrow: "संपर्क", title: "अपनी साइट से शुरुआत करें।", description: "EV इंफ्रास्ट्रक्चर पर उपयोगी बातचीत के लिए शुरुआती जानकारी तैयार करें।", section: "Enquiry भेजने की सुविधा अभी उपलब्ध नहीं है।", body: "CRM का गंतव्य, privacy notice, consent, जानकारी रखने की अवधि और follow-up की ज़िम्मेदारी स्वीकृत होने तक enquiry बंद है। यह पेज व्यक्तिगत जानकारी नहीं लेता या भेजता।", note: "आपकी शुरुआती साइट जानकारी में सिर्फ पाँच जानकारी-उपलब्धता वाले जवाब हैं; कोई व्यक्तिगत जानकारी नहीं है।", action: "साइट की जानकारी फिर देखें" },
  },
  privacy: {
    en: { eyebrow: "Privacy", title: "Your information deserves clear terms.", description: "The approved privacy notice and consent language are not available yet.", section: "Enquiry submissions are disabled.", body: "The contact page does not accept personal information and the enquiry API does not forward or store submissions. The approved notice will be published before collection is enabled.", note: "Privacy, consent, retention and processor details still need approval." },
    hi: { eyebrow: "गोपनीयता", title: "आपकी जानकारी के लिए साफ नियम ज़रूरी हैं।", description: "स्वीकृत privacy notice और consent language अभी उपलब्ध नहीं हैं।", section: "Enquiry जमा करने की सुविधा बंद है।", body: "संपर्क पेज व्यक्तिगत जानकारी नहीं लेता और enquiry API जानकारी को आगे नहीं भेजती या सहेजती। जानकारी लेना शुरू करने से पहले स्वीकृत notice प्रकाशित होगा।", note: "Privacy, consent, जानकारी रखने की अवधि और processor की जानकारी की स्वीकृति बाकी है।" },
  },
};
