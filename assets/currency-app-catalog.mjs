export const siteOrigin = "https://leonovde.github.io";

export const locales = {
  en: "English",
  "bn-BD": "বাংলা",
  id: "Bahasa Indonesia",
  ms: "Bahasa Melayu",
  ne: "नेपाली",
  vi: "Tiếng Việt",
};

export const apps = {
  "ringgit-today": {
    name: "Ringgit Today",
    baseCurrency: "MYR",
    style: "ringgit",
    packageId: "com.leonov_dev.ringgittoday",
    rateSource: "https://www.bnm.gov.my/latest-rates",
    aliases: /\b(?:myr|ringgit|malaysia)\b|\brm(?=\b|\d)|রিঙ্গি[তট]|রিংগি[তট]|रिङ्गिट|रिंगिट/iu,
    descriptions: {
      en: "Track Malaysian ringgit (MYR) exchange rates, convert currencies in both directions, and see your chosen rate in an Android home-screen widget.",
      "bn-BD": "মালয়েশিয়ান রিঙ্গিতের (MYR) বিনিময় হার দেখুন। রিঙ্গিত থেকে বাংলাদেশি টাকায় (BDT) বা টাকা থেকে রিঙ্গিতে হিসাব করুন। অ্যান্ড্রয়েড উইজেটে পছন্দের হার দেখুন।",
      id: "Cek kurs ringgit Malaysia (MYR) ke rupiah (IDR) atau sebaliknya. Gunakan konverter mata uang dan pantau kurs pilihan di widget layar utama Android.",
      ms: "Semak kadar pertukaran ringgit Malaysia (MYR) dan dolar Singapura (SGD). Kira nilai dalam kedua-dua mata wang dan pantau kadar pada widget Android.",
      ne: "मलेसियाली रिङ्गिट (MYR) को विनिमय दर हेर्नुहोस्। रिङ्गिटलाई नेपाली रुपैयाँ (NPR) मा वा उल्टो हिसाब गर्नुहोस्। एन्ड्रोइड विजेटमा आफूले रोजेको दर हेर्नुहोस्।",
      vi: "Tra cứu tỷ giá ringgit Malaysia (MYR), quy đổi giữa ringgit và đồng Việt Nam (VND) và xem tỷ giá trên tiện ích màn hình chính Android.",
    },
  },
  "sgd-today": {
    name: "SGD Today",
    baseCurrency: "SGD",
    style: "sgd",
    packageId: "com.leonov_dev.sgdtoday",
    rateSource: "https://eservices.mas.gov.sg/Statistics/msb/ExchangeRates.aspx",
    aliases: /\b(?:sgd|singapore|singapura)\b|\bS\$|সিঙ্গাপুর|सिङ्गापुर|सिंगापुर/iu,
    descriptions: {
      en: "Track Singapore dollar (SGD) exchange rates, convert currencies in both directions, and see your chosen rate in an Android home-screen widget.",
      "bn-BD": "সিঙ্গাপুর ডলারের (SGD) বিনিময় হার দেখুন। সিঙ্গাপুর ডলার থেকে বাংলাদেশি টাকায় (BDT) বা টাকা থেকে ডলারে হিসাব করুন। অ্যান্ড্রয়েড উইজেটে পছন্দের হার দেখুন।",
      id: "Cek kurs dolar Singapura (SGD) ke rupiah (IDR) atau sebaliknya. Gunakan konverter mata uang dan pantau kurs pilihan di widget layar utama Android.",
      ms: "Semak kadar pertukaran dolar Singapura (SGD) dan ringgit Malaysia (MYR). Kira nilai dalam kedua-dua mata wang dan pantau kadar pada widget Android.",
      ne: "सिङ्गापुर डलर (SGD) को विनिमय दर हेर्नुहोस्। सिङ्गापुर डलर र मलेसियाली रिङ्गिट (MYR) बीच रकम रूपान्तरण गर्नुहोस् र एन्ड्रोइड विजेटमा दर हेर्नुहोस्।",
      vi: "Tra cứu tỷ giá đô la Singapore (SGD), quy đổi giữa đô la Singapore và đô la Mỹ (USD) và xem tỷ giá trên tiện ích màn hình chính Android.",
    },
  },
};

export function resolveLocale(value) {
  const language = typeof value === "string" ? value.trim().toLowerCase().split(/[-_]/)[0] : "";
  return Object.keys(locales).find(locale => locale.toLowerCase().split("-")[0] === language);
}

export function appPath(slug, locale = "en") {
  return `/android-apps/${slug}/${locale === "en" ? "" : `${locale.toLowerCase()}/`}`;
}

export function playUrl(app) {
  return `https://play.google.com/store/apps/details?id=${app.packageId}`;
}
