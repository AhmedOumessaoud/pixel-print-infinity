"use strict";
// Local translations: canonical product values and prices remain unchanged.
let currentLanguage = "fr";
const uiTranslations = {
  ar: {
    "Aller au contenu": "انتقل إلى المحتوى",
    "Nos produits": "منتجاتنا",
    "Devis instantané": "عرض سعر فوري",
    Réalisations: "أعمالنا",
    Contact: "اتصل بنا",
    "Impression, personnalisation": "الطباعة والتخصيص",
    "et supports publicitaires": "والمنتجات الإعلانية",
    "sur mesure.": "حسب الطلب.",
    "Demander un devis": "اطلب عرض سعر",
    "À CHAQUE BESOIN, SON SUPPORT": "لكل حاجة منتج مناسب",
    "Nos produits & services": "منتجاتنا وخدماتنا",
    "Choisissez votre support. Nous lui donnons votre signature.":
      "اختر منتجك، ونحن نمنحه هوية علامتك.",
    "Tout voir": "عرض الكل",
    "Sacs & packaging": "الأكياس والتغليف",
    Textile: "الملابس",
    Communication: "الإعلانات",
    "Un autre projet ?": "لديك مشروع آخر؟",
    "Boîtes pâtisserie, Étiquettes & stickers, sacs plastique imprimés, couture sur mesure.":
      "علب الحلويات، الملصقات، الأكياس البلاستيكية المطبوعة والخياطة حسب الطلب.",
    "Parlons-en sur WhatsApp": "تحدث معنا عبر واتساب",
    "Grille indicative": "لائحة الأسعار التقريبية",
    "Non-Tissé Poignée Découpée": "أكياس غير منسوجة بمقبض مفرغ",
    "Prix indicatifs par pièce dès 500 pièces. Choisissez un format pour le configurer.":
      "أسعار تقريبية للقطعة ابتداء من 500 قطعة. اختر المقاس لتخصيصه.",
    Format: "المقاس",
    "(L × H)": "(العرض × الارتفاع)",
    "Neutre / pc": "بدون طباعة / قطعة",
    "Imprimé / pc": "مطبوع / قطعة",
    "Tarifs indicatifs dès 500 pièces hors livraison, confirmés sur devis final avec maquette BAT offerte.":
      "أسعار تقريبية ابتداء من 500 قطعة دون التوصيل، تؤكد في العرض النهائي مع نموذج للموافقة مجانا.",
    "Calculateur de Devis": "حاسبة عرض السعر",
    Instantané: "الفوري",
    Produit: "المنتج",
    "Sac non-tissé": "كيس غير منسوج",
    "Sac Kraft": "كيس كرافت",
    "Autre produit / sur mesure": "منتج آخر / حسب الطلب",
    "Modèle & format": "النوع والمقاس",
    "Finition & impression": "التشطيب والطباعة",
    "1 couleur": "لون واحد",
    Incluse: "مشمول",
    "2 couleurs": "لونان",
    "+0,15 DH / pièce": "+0,15 درهم / قطعة",
    "Quadri CMJN": "طباعة رباعية CMYK",
    "+0,30 DH / pièce": "+0,30 درهم / قطعة",
    Neutre: "بدون طباعة",
    "Sans logo": "بدون شعار",
    Quantité: "الكمية",
    "(minimum 500 pièces)": "(الحد الأدنى 500 قطعة)",
    pièces: "قطعة",
    "Votre produit": "منتجك",
    "Quantité souhaitée": "الكمية المطلوبة",
    "Ajouter des précisions à mon devis": "أضف تفاصيل إلى طلبك",
    "Votre projet": "مشروعك",
    "(facultatif)": "(اختياري)",
    "Prix unitaire estimé :": "السعر التقريبي للقطعة:",
    "Quantité :": "الكمية:",
    "Remise volume :": "تخفيض الكمية:",
    "Total estimé :": "المجموع التقريبي:",
    "Tarifs indicatifs hors livraison, à confirmer sur devis final. Maquette BAT offerte.":
      "أسعار تقريبية دون التوصيل، تؤكد في عرض السعر النهائي. نموذج للموافقة مجانا.",
    "Envoyer à Saïd": "أرسل إلى سعيد",
    "Envoyer à Salah Eddine": "أرسل إلى صلاح الدين",
    "L’IMPRESSION PREND VIE": "الطباعة تنبض بالحياة",
    "Nos Réalisations": "أعمالنا",
    "Un aperçu visuel des personnalisations possibles.":
      "نماذج من خيارات التخصيص الممكنة.",
    "Visuels de présentation générés par IA, inspirés de notre univers graphique.":
      "صور توضيحية مولدة بالذكاء الاصطناعي ومستوحاة من هويتنا البصرية.",
    "PARLONS DE VOTRE PROJET": "لنتحدث عن مشروعك",
    "Un contact direct. Un conseil personnalisé.":
      "تواصل مباشر ونصيحة تناسب مشروعك.",
    "Choisissez votre interlocuteur.": "اختر المسؤول الذي تريد التواصل معه.",
    "Livraison partout au Maroc": "التوصيل لجميع أنحاء المغرب",
    "Ligne directe : 0661 68 88 68": "الخط المباشر: 0661 68 88 68",
    "Pourquoi nous choisir ?": "لماذا تختارنا؟",
    Qualité: "جودة",
    professionnelle: "احترافية",
    Personnalisation: "تخصيص",
    "à votre image": "يعكس هويتك",
    Délais: "آجال",
    rapides: "سريعة",
    Accompagnement: "مواكبة",
    "et conseil": "ونصيحة",
    "Comment commander ?": "كيف تطلب؟",
    Choisissez: "اختر",
    "votre produit": "منتجك",
    "Contactez-nous": "تواصل معنا",
    "sur WhatsApp": "عبر واتساب",
    Recevez: "توصل",
    "votre devis": "بعرض سعرك",
    "Demander un devis maintenant": "اطلب عرض سعرك الآن",
    Adresse: "العنوان",
    "Zone industrielle Mly Rechid - Casablanca":
      "المنطقة الصناعية مولاي رشيد - الدار البيضاء",
    Téléphone: "الهاتف",
    Email: "البريد الإلكتروني",
    "Suivez-nous": "تابعونا",
    WhatsApp: "واتساب",
    Appeler: "اتصل",
    "À VOTRE ÉCOUTE": "نحن رهن إشارتك",
    "Choisissez votre interlocuteur": "اختر المسؤول",
    "Parlons de votre projet.": "لنتحدث عن مشروعك.",
    "Votre message est préparé automatiquement.": "يتم تحضير رسالتك تلقائيا.",
    "Vous pourrez le modifier avant de l’envoyer.":
      "يمكنك تعديلها قبل الإرسال.",
    "Sachets en tissu": "أكياس قماشية",
    "Sachet en tissu": "كيس قماشي",
    "Tote bags & sacs non-tissés personnalisés":
      "أكياس قماشية وغير منسوجة مخصصة",
    "(Tote bag personnalisé)": "(كيس قماشي مخصص)",
    "Sachets Kraft": "أكياس كرافت",
    "Sachet Kraft": "كيس كرافت",
    "Des sacs papier qui portent votre marque": "أكياس ورقية تحمل علامتك",
    "(Sac papier avec logo)": "(كيس ورقي بشعارك)",
    "Flags publicitaires": "أعلام إعلانية",
    "Flag publicitaire": "علم إعلاني",
    "Pour vos événements et votre visibilité": "لفعالياتك وتعزيز حضورك",
    "(Pour événements et entreprises)": "(للفعاليات والشركات)",
    "T-shirts & Polos": "تيشرتات وبولو",
    "T-shirt & Polo": "تيشرت وبولو",
    "Votre identité, portée au quotidien": "هويتك حاضرة كل يوم",
    "(Personnalisés avec votre logo)": "(مخصصة بشعارك)",
    "Gilets jaunes": "سترات صفراء",
    "Gilet jaune": "سترة صفراء",
    "Haute visibilité, avec votre logo": "رؤية واضحة بشعارك",
    "(Haute visibilité)": "(رؤية عالية)",
    "Gilets en tissu": "سترات قماشية",
    "Gilet en tissu": "سترة قماشية",
    "Une tenue professionnelle à votre image": "زي مهني يعكس هويتك",
    "(Professionnel et personnalisé)": "(مهنية ومخصصة)",
    "Packaging parfum": "تغليف العطور",
    "Boîtes & emballages sur mesure": "علب وتغليف حسب الطلب",
    "(Boîtes et emballages sur mesure)": "(علب وتغليف حسب الطلب)",
    "Sérigraphie sur tous supports": "طباعة سيريغرافية على مختلف المواد",
    Sérigraphie: "السيريغرافيا",
    "Textile, sacs, tissu, plastique…": "ملابس وأكياس وقماش وبلاستيك…",
    "sur tous supports (textile, sac, tissu, plastique…)":
      "على مختلف المواد (ملابس، أكياس، قماش، بلاستيك…)",
    "Mugs personnalisés": "أكواب مخصصة",
    "Détail de broderie": "تفاصيل التطريز",
    "Boîtes pâtisserie": "علب الحلويات",
    "Étiquettes & stickers": "ملصقات",
    "Sacs plastique imprimés": "أكياس بلاستيكية مطبوعة",
    "Couture sur mesure": "خياطة حسب الطلب",
    "Sur devis": "حسب الطلب",
    "Un devis personnalisé selon votre support, vos dimensions et votre quantité. Contactez-nous pour recevoir votre tarif.":
      "عرض سعر مخصص حسب المنتج والمقاس والكمية. تواصل معنا لمعرفة السعر.",
    "1 couleur (incluse)": "لون واحد (مشمول)",
    "2 couleurs (+0,15 DH / pièce)": "لونان (+0,15 درهم / قطعة)",
    "Quadri CMJN (+0,30 DH / pièce)": "طباعة رباعية CMYK (+0,30 درهم / قطعة)",
    "Neutre (sans logo)": "بدون طباعة (بدون شعار)",
    "Qui souhaitez-vous appeler ?": "بمن تريد الاتصال؟",
    "Votre configuration sera ajoutée au message WhatsApp.":
      "ستضاف اختياراتك إلى رسالة واتساب.",
    "projet sur mesure": "مشروع حسب الطلب",
    "Non-Tissé Découpé": "غير منسوج بمقبض مفرغ",
    "Non-Tissé Anses": "غير منسوج بمقابض",
    "(Anses)": "(مقابض)",
    Fermer: "إغلاق",
    "Fermer l’aperçu": "إغلاق المعاينة",
    "Fermer les contacts": "إغلاق جهات الاتصال",
    "Choisir un contact WhatsApp": "اختر جهة اتصال واتساب",
    "Choisir un contact à appeler": "اختر جهة اتصال للاتصال",
    "Appeler le 0661 68 88 68": "اتصل على 0661 68 88 68",
    "Ouvrir le menu": "فتح القائمة",
    "Fermer le menu": "إغلاق القائمة",
    "Navigation principale": "القائمة الرئيسية",
    "Filtrer les produits": "تصفية المنتجات",
    "Réseaux sociaux": "شبكات التواصل الاجتماعي",
    "Dimensions, couleur du support, délai souhaité…":
      "الأبعاد، لون المنتج، الأجل المطلوب…",
    "Impression et personnalisation sur mesure": "الطباعة والتخصيص حسب الطلب",
    "Nos engagements, commande et coordonnées":
      "التزاماتنا والطلب وبيانات الاتصال",
    "Récapitulatif de votre estimation": "ملخص عرض سعرك التقريبي",
    "Aperçu du produit": "معاينة المنتج",
  },
  en: {
    "Aller au contenu": "Skip to content",
    "Nos produits": "Our products",
    "Devis instantané": "Instant quote",
    Réalisations: "Our work",
    Contact: "Contact",
    "Impression, personnalisation": "Printing, customisation",
    "et supports publicitaires": "and promotional products",
    "sur mesure.": "made to measure.",
    "Demander un devis": "Request a quote",
    "À CHAQUE BESOIN, SON SUPPORT": "THE RIGHT PRODUCT FOR EVERY NEED",
    "Nos produits & services": "Our products & services",
    "Choisissez votre support. Nous lui donnons votre signature.":
      "Choose your product. We add your signature.",
    "Tout voir": "View all",
    "Sacs & packaging": "Bags & packaging",
    Textile: "Clothing",
    Communication: "Advertising",
    "Un autre projet ?": "Another project?",
    "Boîtes pâtisserie, Étiquettes & stickers, sacs plastique imprimés, couture sur mesure.":
      "Pastry boxes, labels & stickers, printed plastic bags and custom sewing.",
    "Parlons-en sur WhatsApp": "Let’s talk on WhatsApp",
    "Grille indicative": "Indicative prices",
    "Non-Tissé Poignée Découpée": "Die-cut handle non-woven bags",
    "Prix indicatifs par pièce dès 500 pièces. Choisissez un format pour le configurer.":
      "Indicative unit prices from 500 pieces. Choose a size to configure it.",
    Format: "Size",
    "(L × H)": "(W × H)",
    "Neutre / pc": "Plain / pc",
    "Imprimé / pc": "Printed / pc",
    "Tarifs indicatifs dès 500 pièces hors livraison, confirmés sur devis final avec maquette BAT offerte.":
      "Indicative prices from 500 pieces, excluding delivery; confirmed in the final quote with a free artwork proof.",
    "Calculateur de Devis": "Quote calculator",
    Instantané: "Instant",
    Produit: "Product",
    "Sac non-tissé": "Non-woven bag",
    "Sac Kraft": "Kraft bag",
    "Autre produit / sur mesure": "Other product / custom",
    "Modèle & format": "Model & size",
    "Finition & impression": "Finish & printing",
    "1 couleur": "1 colour",
    Incluse: "Included",
    "2 couleurs": "2 colours",
    "+0,15 DH / pièce": "+0.15 DH / piece",
    "Quadri CMJN": "Full colour CMYK",
    "+0,30 DH / pièce": "+0.30 DH / piece",
    Neutre: "Plain",
    "Sans logo": "No logo",
    Quantité: "Quantity",
    "(minimum 500 pièces)": "(minimum 500 pieces)",
    pièces: "pieces",
    "Votre produit": "Your product",
    "Quantité souhaitée": "Desired quantity",
    "Ajouter des précisions à mon devis": "Add details to my quote",
    "Votre projet": "Your project",
    "(facultatif)": "(optional)",
    "Prix unitaire estimé :": "Estimated unit price:",
    "Quantité :": "Quantity:",
    "Remise volume :": "Volume discount:",
    "Total estimé :": "Estimated total:",
    "Tarifs indicatifs hors livraison, à confirmer sur devis final. Maquette BAT offerte.":
      "Indicative prices excluding delivery, subject to final quote. Free artwork proof.",
    "Envoyer à Saïd": "Send to Saïd",
    "Envoyer à Salah Eddine": "Send to Salah Eddine",
    "L’IMPRESSION PREND VIE": "PRINT COMES TO LIFE",
    "Nos Réalisations": "Our work",
    "Un aperçu visuel des personnalisations possibles.":
      "A visual preview of customisation possibilities.",
    "Visuels de présentation générés par IA, inspirés de notre univers graphique.":
      "AI-generated illustrative visuals inspired by our brand identity.",
    "PARLONS DE VOTRE PROJET": "LET’S TALK ABOUT YOUR PROJECT",
    "Un contact direct. Un conseil personnalisé.":
      "Direct contact. Personal advice.",
    "Choisissez votre interlocuteur.": "Choose your advisor.",
    "Livraison partout au Maroc": "Delivery throughout Morocco",
    "Ligne directe : 0661 68 88 68": "Direct line: 0661 68 88 68",
    "Pourquoi nous choisir ?": "Why choose us?",
    Qualité: "Professional",
    professionnelle: "quality",
    Personnalisation: "Customised",
    "à votre image": "for your brand",
    Délais: "Fast",
    rapides: "turnaround",
    Accompagnement: "Support",
    "et conseil": "& advice",
    "Comment commander ?": "How to order?",
    Choisissez: "Choose",
    "votre produit": "your product",
    "Contactez-nous": "Contact us",
    "sur WhatsApp": "on WhatsApp",
    Recevez: "Receive",
    "votre devis": "your quote",
    "Demander un devis maintenant": "Request your quote now",
    Adresse: "Address",
    "Zone industrielle Mly Rechid - Casablanca":
      "Mly Rechid Industrial Zone - Casablanca",
    Téléphone: "Phone",
    Email: "Email",
    "Suivez-nous": "Follow us",
    WhatsApp: "WhatsApp",
    Appeler: "Call",
    "À VOTRE ÉCOUTE": "HERE TO HELP",
    "Choisissez votre interlocuteur": "Choose your advisor",
    "Parlons de votre projet.": "Let’s talk about your project.",
    "Votre message est préparé automatiquement.":
      "Your message is prepared automatically.",
    "Vous pourrez le modifier avant de l’envoyer.":
      "You can edit it before sending.",
    "Sachets en tissu": "Fabric bags",
    "Sachet en tissu": "Fabric bag",
    "Tote bags & sacs non-tissés personnalisés": "Custom tote & non-woven bags",
    "(Tote bag personnalisé)": "(Custom tote bag)",
    "Sachets Kraft": "Kraft bags",
    "Sachet Kraft": "Kraft bag",
    "Des sacs papier qui portent votre marque":
      "Paper bags that carry your brand",
    "(Sac papier avec logo)": "(Paper bag with logo)",
    "Flags publicitaires": "Advertising flags",
    "Flag publicitaire": "Advertising flag",
    "Pour vos événements et votre visibilité": "For your events and visibility",
    "(Pour événements et entreprises)": "(For events & businesses)",
    "T-shirts & Polos": "T-shirts & polos",
    "T-shirt & Polo": "T-shirt & polo",
    "Votre identité, portée au quotidien": "Wear your brand every day",
    "(Personnalisés avec votre logo)": "(Customised with your logo)",
    "Gilets jaunes": "Safety vests",
    "Gilet jaune": "Safety vest",
    "Haute visibilité, avec votre logo": "High visibility with your logo",
    "(Haute visibilité)": "(High visibility)",
    "Gilets en tissu": "Fabric vests",
    "Gilet en tissu": "Fabric vest",
    "Une tenue professionnelle à votre image":
      "Workwear that reflects your brand",
    "(Professionnel et personnalisé)": "(Professional & customised)",
    "Packaging parfum": "Perfume packaging",
    "Boîtes & emballages sur mesure": "Custom boxes & packaging",
    "(Boîtes et emballages sur mesure)": "(Custom boxes & packaging)",
    "Sérigraphie sur tous supports": "Screen printing on all materials",
    Sérigraphie: "Screen printing",
    "Textile, sacs, tissu, plastique…": "Clothing, bags, fabric, plastic…",
    "sur tous supports (textile, sac, tissu, plastique…)":
      "on all materials (clothing, bags, fabric, plastic…)",
    "Mugs personnalisés": "Custom mugs",
    "Détail de broderie": "Embroidery detail",
    "Boîtes pâtisserie": "Pastry boxes",
    "Étiquettes & stickers": "Labels & stickers",
    "Sacs plastique imprimés": "Printed plastic bags",
    "Couture sur mesure": "Custom sewing",
    "Sur devis": "On request",
    "Un devis personnalisé selon votre support, vos dimensions et votre quantité. Contactez-nous pour recevoir votre tarif.":
      "A quote tailored to your product, dimensions and quantity. Contact us for your price.",
    "1 couleur (incluse)": "1 colour (included)",
    "2 couleurs (+0,15 DH / pièce)": "2 colours (+0.15 DH / piece)",
    "Quadri CMJN (+0,30 DH / pièce)": "Full colour CMYK (+0.30 DH / piece)",
    "Neutre (sans logo)": "Plain (no logo)",
    "Qui souhaitez-vous appeler ?": "Who would you like to call?",
    "Votre configuration sera ajoutée au message WhatsApp.":
      "Your configuration will be added to the WhatsApp message.",
    "projet sur mesure": "custom project",
    "Non-Tissé Découpé": "Die-cut non-woven",
    "Non-Tissé Anses": "Non-woven with handles",
    "(Anses)": "(Handles)",
    Fermer: "Close",
    "Fermer l’aperçu": "Close preview",
    "Fermer les contacts": "Close contacts",
    "Choisir un contact WhatsApp": "Choose a WhatsApp contact",
    "Choisir un contact à appeler": "Choose someone to call",
    "Appeler le 0661 68 88 68": "Call 0661 68 88 68",
    "Ouvrir le menu": "Open menu",
    "Fermer le menu": "Close menu",
    "Navigation principale": "Main navigation",
    "Filtrer les produits": "Filter products",
    "Réseaux sociaux": "Social media",
    "Dimensions, couleur du support, délai souhaité…":
      "Dimensions, product colour, desired deadline…",
    "Impression et personnalisation sur mesure":
      "Custom printing and personalisation",
    "Nos engagements, commande et coordonnées":
      "Our commitments, ordering and contact details",
    "Récapitulatif de votre estimation": "Your quote summary",
    "Aperçu du produit": "Product preview",
  },
};
function translateText(value) {
  const text = value.replace(/\s+/g, " ").trim();
  if (currentLanguage === "fr") return text;
  const dictionary = uiTranslations[currentLanguage];
  if (dictionary[text]) return dictionary[text];
  const model = text.match(
    /^(Non-Tissé Découpé|Non-Tissé Anses|Sac Kraft) — (.+)$/,
  );
  if (model)
    return (
      translateText(model[1]) +
      " — " +
      model[2].replace(/cm/g, currentLanguage === "ar" ? "سم" : "cm")
    );
  const size = text.match(/^(Kraft )?([\d ×]+)cm( \(Anses\))?$/);
  if (size)
    return (
      (size[1] ? (currentLanguage === "ar" ? "كرافت " : "Kraft ") : "") +
      size[2] +
      (currentLanguage === "ar" ? "سم" : "cm") +
      (size[3] ? " " + translateText("(Anses)") : "")
    );
  if (/^[\d\s,.]+ pièces$/.test(text))
    return text.replace(
      /pièces$/,
      currentLanguage === "ar" ? "قطعة" : "pieces",
    );
  if (/^[\d\s,.]+ DH$/.test(text))
    return text.replace(/DH$/, currentLanguage === "ar" ? "درهم" : "DH");
  if (text.startsWith("Votre demande : "))
    return (
      (currentLanguage === "ar" ? "طلبك: " : "Your request: ") +
      translateText(text.slice(16))
    );
  if (text.startsWith("Agrandir : "))
    return (
      (currentLanguage === "ar" ? "تكبير: " : "Enlarge: ") +
      translateText(text.slice(11))
    );
  if (text.startsWith("Choisir "))
    return (
      (currentLanguage === "ar" ? "اختر " : "Choose ") +
      translateText(text.slice(8))
    );
  return text;
}
function localizeInquiry(message) {
  if (currentLanguage === "fr") return message;
  if (message === "je souhaite un devis PIXEL PRINT INFINITY pour mon projet.")
    return currentLanguage === "ar"
      ? "أرغب في عرض سعر من PIXEL PRINT INFINITY لمشروعي."
      : "I would like a PIXEL PRINT INFINITY quote for my project.";
  const product = message.match(/^je souhaite un devis pour : (.+)\.$/);
  if (product)
    return (
      (currentLanguage === "ar"
        ? "أرغب في عرض سعر للمنتج: "
        : "I would like a quote for: ") +
      translateText(product[1]) +
      "."
    );
  return message;
}

// Contacts et tarifs vérifiés dans le code public de pixelprintinfinity.com le 20/12/2026.
// Les montants restent indicatifs, hors livraison. Aucun tarif extrapolé aux autres produits.
const advisors = [
  {
    name: "Salah Eddine",
    arabic: "صلاح الدين",
    initials: "SE",
    phone: "212663145903",
    display: "06 63 14 59 03",
    email: "Salaheddine@pixelprintinfinity.online",
  },
  {
    name: "Saïd",
    arabic: "سعيد",
    initials: "S",
    phone: "212663148389",
    display: "06 63 14 83 89",
    email: "Said@pixelprintinfinity.online",
  },
];
const products = [
  {
    name: "Sachets en tissu",
    description: "Tote bags & sacs non-tissés personnalisés",
    image: "tissu",
    label: "Sachet en tissu",
    caption: "(Tote bag personnalisé)",
    icon: "bag",
    category: "sacs",
  },
  {
    name: "Sachets Kraft",
    description: "Des sacs papier qui portent votre marque",
    image: "kraft",
    label: "Sachet Kraft",
    caption: "(Sac papier avec logo)",
    icon: "kraft",
    category: "sacs",
  },
  {
    name: "Flags publicitaires",
    description: "Pour vos événements et votre visibilité",
    image: "flags",
    label: "Flag publicitaire",
    caption: "(Pour événements et entreprises)",
    icon: "flag",
    category: "communication",
  },
  {
    name: "T-shirts & Polos",
    description: "Votre identité, portée au quotidien",
    image: "textile",
    label: "T-shirt & Polo",
    caption: "(Personnalisés avec votre logo)",
    icon: "shirt",
    category: "textile",
  },
  {
    name: "Gilets jaunes",
    description: "Haute visibilité, avec votre logo",
    image: "jaune",
    label: "Gilet jaune",
    caption: "(Haute visibilité)",
    icon: "vest",
    category: "textile",
  },
  {
    name: "Gilets en tissu",
    description: "Une tenue professionnelle à votre image",
    image: "gilet",
    label: "Gilet en tissu",
    caption: "(Professionnel et personnalisé)",
    icon: "vest",
    category: "textile",
  },
  {
    name: "Packaging parfum",
    description: "Boîtes & emballages sur mesure",
    image: "parfum",
    label: "Packaging parfum",
    caption: "(Boîtes et emballages sur mesure)",
    icon: "box",
    category: "sacs",
  },
  {
    name: "Sérigraphie sur tous supports",
    description: "Textile, sacs, tissu, plastique…",
    image: "serigraphie",
    label: "Sérigraphie",
    caption: "sur tous supports (textile, sac, tissu, plastique…)",
    icon: "printer",
    category: "communication",
  },
];
// Modèles, bases neutres et imprimées strictement identiques au calculateur original.
const models = [
  {
    name: "Non-Tissé Découpé — 20 × 30 cm",
    neutral: 0.26,
    printed: 0.7,
    type: "non-tisse",
  },
  {
    name: "Non-Tissé Découpé — 25 × 35 cm",
    neutral: 0.32,
    printed: 0.78,
    type: "non-tisse",
  },
  {
    name: "Non-Tissé Découpé — 30 × 40 cm",
    neutral: 0.4,
    printed: 0.88,
    type: "non-tisse",
  },
  {
    name: "Non-Tissé Découpé — 35 × 45 cm",
    neutral: 0.48,
    printed: 0.98,
    type: "non-tisse",
  },
  {
    name: "Non-Tissé Découpé — 40 × 50 cm",
    neutral: 0.58,
    printed: 1.1,
    type: "non-tisse",
  },
  {
    name: "Non-Tissé Anses — 30 × 35 × 10 cm",
    neutral: 0.55,
    printed: 1.15,
    type: "non-tisse",
  },
  {
    name: "Sac Kraft — 22 × 28 × 10 cm",
    neutral: 1.25,
    printed: 2.1,
    type: "kraft",
  },
];
const finishes = [
  { name: "1 couleur (incluse)", extra: 0 },
  { name: "2 couleurs (+0,15 DH / pièce)", extra: 0.15 },
  { name: "Quadri CMJN (+0,30 DH / pièce)", extra: 0.3 },
  { name: "Neutre (sans logo)", extra: 0 },
];
const volumes = [
  { quantity: 500, discount: 0 },
  { quantity: 1000, discount: 0.05 },
  { quantity: 2000, discount: 0.1 },
  { quantity: 5000, discount: 0.15 },
];
function calculateQuote(modelIndex, finishIndex, volumeIndex) {
  const model = models[modelIndex],
    finish = finishes[finishIndex],
    volume = volumes[volumeIndex];
  const base = finishIndex === 3 ? model.neutral : model.printed;
  const rawUnit = base + (finishIndex === 3 ? 0 : finish.extra);
  const unit = rawUnit * (1 - volume.discount);
  return { model, finish, ...volume, unit, total: unit * volume.quantity };
}
const money = (value) => value.toFixed(2).replace(".", ",") + " DH";
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
function waLink(advisor, message) {
  const greeting =
    currentLanguage === "ar"
      ? `السلام عليكم ${advisor.arabic}، `
      : currentLanguage === "en"
        ? `Hello ${advisor.name}, `
        : `Bonjour ${advisor.name}, `;
  return `https://wa.me/${advisor.phone}?text=${encodeURIComponent(greeting + localizeInquiry(message))}`;
}

const genericMessage =
  "je souhaite un devis PIXEL PRINT INFINITY pour mon projet.";
$("#product-grid").innerHTML = products
  .map(
    (p) =>
      `<article class="product-card" data-category="${p.category}"><img src="assets/${p.image}-hd.webp" width="1000" height="1000" alt="${p.name} personnalisés PIXEL PRINT INFINITY" loading="lazy"><div class="product-info"><span class="product-icon">${icon(p.icon)}</span><h3>${p.label || p.name}</h3><p>${p.caption || p.description}</p><button class="button whatsapp" data-product="${p.name}">${icon("wa")}Demander un devis</button></div></article>`,
  )
  .join("");
$("#contacts").innerHTML = advisors
  .map(
    (a) =>
      `<article class="contact-card"><div class="contact-card-top"><div class="avatar" aria-hidden="true">${a.initials}</div><div><h3>${a.name} <span lang="ar" dir="rtl">${a.arabic}</span></h3><p>${a.display}</p></div></div><div class="contact-buttons"><a class="button whatsapp" href="${waLink(a, genericMessage)}" target="_blank" rel="noopener noreferrer" aria-label="Contacter ${a.name} sur WhatsApp">${icon("wa")}WhatsApp</a><a class="button call-button" href="tel:+${a.phone}" aria-label="Appeler ${a.name}">${icon("phone")}Appeler</a></div><a class="email" href="mailto:${a.email}">${a.email}</a></article>`,
  )
  .join("");
const portfolio = [
  products[0],
  products[1],
  products[3],
  { name: "Mugs personnalisés", image: "mugs" },
  { name: "Détail de broderie", image: "broderie" },
];
$("#gallery").innerHTML = portfolio
  .map(
    (p, i) =>
      `<button data-preview="${i}" aria-label="Agrandir : ${p.name}"><img src="assets/${p.image}-hd.webp" width="1000" height="1000" alt="${p.name}" loading="lazy"><span>${p.name}</span></button>`,
  )
  .join("");
$("#custom-product").replaceChildren(
  ...[
    ...products.map((p) => p.name),
    "Boîtes pâtisserie",
    "Étiquettes & stickers",
    "Sacs plastique imprimés",
    "Couture sur mesure",
  ].map((name) => new Option(name, name)),
);
$("#quote-price-rows").innerHTML = models
  .map((model, index) => {
    const dimensions = model.name.split(" — ")[1];
    const label =
      model.type === "kraft"
        ? "Kraft " + dimensions
        : dimensions + (index === 5 ? " (Anses)" : "");
    return `<tr data-price-model="${index}"><th scope="row"><button type="button" data-model="${index}" aria-pressed="false" aria-label="Choisir ${model.name}">${label}</button></th><td>${money(model.neutral)}</td><td><strong>${money(model.printed)}</strong></td></tr>`;
  })
  .join("");
all("[data-model]").forEach((button) =>
  button.addEventListener("click", () => {
    const index = Number(button.dataset.model);
    $("#quote-product").value = models[index].type;
    populateModels();
    $("#model").value = String(index);
    updateQuote();
  }),
);
function updateAdvisorLinks() {
  all("[data-quote-advisor]").forEach((link) => {
    const advisor = advisors[Number(link.dataset.quoteAdvisor)];
    link.href = waLink(advisor, quoteMessage());
    link.setAttribute(
      "aria-label",
      `Envoyer mon devis à ${advisor.name} sur WhatsApp (nouvel onglet)`,
    );
  });
}
function populateModels() {
  const type = $("#quote-product").value;
  $("#model").replaceChildren(
    ...models
      .map((m, i) => ({ m, i }))
      .filter(({ m }) => m.type === type)
      .map(({ m, i }) => new Option(m.name, String(i))),
  );
  updateQuote();
}
function currentQuote() {
  return calculateQuote(
    Number($("#model").value),
    Number($("input[name=finish]:checked").value),
    Number($("input[name=quantity]:checked").value),
  );
}
function updateQuote() {
  const custom = $("#quote-product").value === "custom";
  $("#priced-options").hidden = custom;
  $("#custom-options").hidden = !custom;
  $("#price-details").hidden = custom;
  $("#custom-quantity").disabled = !custom;
  if (custom) {
    $("#summary-model").textContent = $("#custom-product").value;
    $("#total-price").textContent = "Sur devis";
    $("#price-note").textContent =
      "Un devis personnalisé selon votre support, vos dimensions et votre quantité. Contactez-nous pour recevoir votre tarif.";
  } else {
    const q = currentQuote();
    $("#summary-model").textContent = q.model.name;
    $("#unit-price").textContent = money(q.unit);
    $("#quantity-out").textContent =
      q.quantity.toLocaleString("fr-FR") + " pièces";
    $("#discount-out").textContent = Math.round(q.discount * 100) + " %";
    $("#total-price").textContent = money(q.total);
    $("#price-note").textContent =
      "Tarifs indicatifs hors livraison, à confirmer sur devis final. Maquette BAT offerte.";
  }
  all("[data-model]").forEach((button) => {
    const selected =
      !custom && Number(button.dataset.model) === Number($("#model").value);
    button.setAttribute("aria-pressed", String(selected));
    button.closest("tr").classList.toggle("selected", selected);
  });
  updateAdvisorLinks();
}
function quoteMessage() {
  const labels = {
    fr: {
      intro: "je souhaite un devis PIXEL PRINT INFINITY :",
      product: "Produit",
      model: "Modèle",
      finish: "Finition",
      quantity: "Quantité",
      pieces: "pièces",
      discount: "Remise volume",
      unit: "Prix unitaire estimé après remise",
      total: "Total estimé",
      notes: "Mon projet",
      custom: "Tarif à confirmer sur devis.",
      note: "Estimation indicative hors livraison, à confirmer sur devis final. Maquette BAT offerte.",
    },
    ar: {
      intro: "أرغب في عرض سعر من PIXEL PRINT INFINITY:",
      product: "المنتج",
      model: "النوع والمقاس",
      finish: "الطباعة",
      quantity: "الكمية",
      pieces: "قطعة",
      discount: "تخفيض الكمية",
      unit: "سعر القطعة التقريبي بعد التخفيض",
      total: "المجموع التقريبي",
      notes: "مشروعي",
      custom: "يؤكد السعر في عرض السعر.",
      note: "تقدير تقريبي دون التوصيل، يؤكد في عرض السعر النهائي. نموذج للموافقة مجانا.",
    },
    en: {
      intro: "I would like a PIXEL PRINT INFINITY quote:",
      product: "Product",
      model: "Model",
      finish: "Finish",
      quantity: "Quantity",
      pieces: "pieces",
      discount: "Volume discount",
      unit: "Estimated unit price after discount",
      total: "Estimated total",
      notes: "My project",
      custom: "Price to be confirmed by quote.",
      note: "Indicative estimate excluding delivery, subject to final quote. Free artwork proof.",
    },
  }[currentLanguage];
  let message = labels.intro + "\n";
  if ($("#quote-product").value === "custom") {
    message += `${labels.product} : ${translateText($("#custom-product").value)}\n${labels.quantity} : ${$("#custom-quantity").value} ${labels.pieces}\n${labels.custom}`;
  } else {
    const q = currentQuote();
    message += `${labels.model} : ${translateText(q.model.name)}\n${labels.finish} : ${translateText(q.finish.name)}\n${labels.quantity} : ${q.quantity} ${labels.pieces}\n${labels.discount} : ${Math.round(q.discount * 100)} %\n${labels.unit} : ${translateText(money(q.unit))}\n${labels.total} : ${translateText(money(q.total))}\n${labels.note}`;
  }
  const notes = $("#notes").value.trim();
  if (notes) message += `\n${labels.notes} : ${notes}`;
  return message;
}

const contactDialog = $("#contact-dialog");
function openContacts(
  message = genericMessage,
  mode = "wa",
  context = "Parlons de votre projet.",
) {
  $("#dialog-title").textContent =
    mode === "call"
      ? "Qui souhaitez-vous appeler ?"
      : "Choisissez votre interlocuteur";
  $("#dialog-context").textContent = context;
  $(".dialog-note").hidden = mode === "call";
  $("#dialog-contacts").innerHTML = advisors
    .map(
      (a) =>
        `<a href="${mode === "call" ? `tel:+${a.phone}` : waLink(a, message)}" ${mode === "call" ? "" : 'target="_blank" rel="noopener noreferrer"'}><span class="avatar" aria-hidden="true">${a.initials}</span><span>${a.name} <span lang="ar" dir="rtl">${a.arabic}</span><small>${a.display}</small></span>${icon(mode === "call" ? "phone" : "wa")}</a>`,
    )
    .join("");
  contactDialog.showModal();
}
document.addEventListener("click", (event) => {
  const productButton = event.target.closest("[data-product]");
  if (productButton) {
    const name = productButton.dataset.product;
    openContacts(
      `je souhaite un devis pour : ${name}.`,
      "wa",
      `Votre demande : ${name}`,
    );
  }
  const contactButton = event.target.closest("[data-contact]");
  if (contactButton)
    openContacts(
      genericMessage,
      contactButton.dataset.contact === "call" ? "call" : "wa",
    );
  const previewButton = event.target.closest("[data-preview]");
  if (previewButton) {
    const p = portfolio[Number(previewButton.dataset.preview)];
    $("#preview-image").src = `assets/${p.image}-hd.webp`;
    $("#preview-image").alt = p.name;
    $("#preview-caption").textContent = p.name;
    $("#image-dialog").showModal();
  }
});
all("dialog").forEach((dialog) => {
  dialog
    .querySelector(".dialog-close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      )
        dialog.close();
    }
  });
  dialog.addEventListener("close", () => {
    if (!all("dialog").some((d) => d.open)) document.body.style.overflow = "";
  });
  new MutationObserver(() => {
    if (dialog.open) document.body.style.overflow = "hidden";
  }).observe(dialog, { attributes: true, attributeFilter: ["open"] });
});
all("[data-quote-advisor]").forEach((link) =>
  link.addEventListener("click", (event) => {
    if (!$("#quote-form").reportValidity()) event.preventDefault();
  }),
);
$("#quote-form").addEventListener("submit", (event) => event.preventDefault());
$("#quote-product").addEventListener("change", populateModels);
$("#quote-form").addEventListener("input", updateQuote);
$("#quote-form").addEventListener("change", updateQuote);
all("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    all("[data-filter]").forEach((b) => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    all(".product-card").forEach((card) => {
      card.hidden =
        button.dataset.filter !== "all" &&
        card.dataset.category !== button.dataset.filter;
    });
  }),
);
const menuButton = $(".menu-button");
function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  $("#navigation").classList.remove("open");
  menuButton.setAttribute("aria-label", "Ouvrir le menu");
}
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute(
    "aria-label",
    open ? "Fermer le menu" : "Ouvrir le menu",
  );
  $("#navigation").classList.toggle("open", open);
});
all("#navigation a").forEach((link) =>
  link.addEventListener("click", closeMenu),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("header")) closeMenu();
});
if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.08 },
  );
  all(".section-heading,.benefits article,.steps li").forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}
$("#year").textContent = new Date().getFullYear();
populateModels();

// Keep the mobile poster sequence while retaining the full quote and contact tools.
const mobilePosterQuery = window.matchMedia("(max-width: 760px)");
const mobileTools = [{ section: $("#contact"), dialog: $("#advisors-dialog") }];
mobileTools.forEach((tool) => {
  tool.home = document.createComment("Original position: " + tool.section.id);
  tool.section.before(tool.home);
});
function syncMobileTools() {
  mobileTools.forEach((tool) => {
    if (mobilePosterQuery.matches) {
      tool.dialog.append(tool.section);
    } else {
      if (tool.dialog.open) tool.dialog.close();
      tool.home.after(tool.section);
    }
  });
}
syncMobileTools();
mobilePosterQuery.addEventListener?.("change", syncMobileTools);
function openMobileTool(id) {
  if (!mobilePosterQuery.matches) return false;
  const tool = mobileTools.find((item) => item.section.id === id);
  if (!tool) return false;
  if (!tool.dialog.open) tool.dialog.showModal();
  return true;
}
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href="#devis"], a[href="#contact"]');
  if (link && openMobileTool(link.hash.slice(1))) {
    event.preventDefault();
    closeMenu();
  }
});
if (["#devis", "#contact"].includes(window.location.hash)) {
  openMobileTool(window.location.hash.slice(1));
}

// Translate text nodes, preserving SVGs, controls, canonical values and event handlers.
const originalUiText = new WeakMap();
const originalUiAttributes = new WeakMap();
const languageTrigger = $("#language-trigger");
const languageOptions = $("#language-options");
const languageMeta = {
  ar: { flag: "ma", name: "العربية", label: "اختيار اللغة: العربية" },
  fr: { flag: "fr", name: "Français", label: "Choisir la langue : Français" },
  en: { flag: "gb", name: "English", label: "Choose language: English" },
};
const heroHeadings = {
  fr: "Donnez vie à<br>votre <span>image<br>de marque !</span>",
  ar: "امنح الحياة<br>لـ<span>علامتك<br>التجارية !</span>",
  en: "Bring your<br><span>brand<br>to life!</span>",
};
function translateInterface() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (
      !node.parentElement ||
      node.parentElement.closest(
        "script, style, svg, textarea, [data-language-ui], [data-i18n-static]",
      )
    )
      continue;
    if (!originalUiText.has(node)) originalUiText.set(node, node.nodeValue);
    const original = originalUiText.get(node);
    if (!original.trim()) continue;
    const translated =
      currentLanguage === "fr"
        ? original
        : original.match(/^\s*/)[0] +
          translateText(original) +
          original.match(/\s*$/)[0];
    if (node.nodeValue !== translated) node.nodeValue = translated;
  }
  all("[aria-label], [placeholder], img[alt]").forEach((element) => {
    if (element.closest("[data-language-ui]")) return;
    if (!originalUiAttributes.has(element))
      originalUiAttributes.set(element, new Map());
    const originals = originalUiAttributes.get(element);
    ["aria-label", "placeholder", "alt"].forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const current = element.getAttribute(attribute);
      if (
        !originals.has(attribute) ||
        uiTranslations.ar[current] ||
        uiTranslations.en[current]
      )
        originals.set(attribute, current);
      const original = originals.get(attribute);
      const translated =
        currentLanguage === "fr" ? original : translateText(original);
      if (current !== translated) element.setAttribute(attribute, translated);
    });
  });
}
function closeLanguageOptions(returnFocus = false) {
  languageOptions.hidden = true;
  languageTrigger.setAttribute("aria-expanded", "false");
  if (returnFocus) languageTrigger.focus();
}
function openLanguageOptions(focusOption = false) {
  closeMenu();
  languageOptions.hidden = false;
  languageTrigger.setAttribute("aria-expanded", "true");
  if (focusOption)
    languageOptions
      .querySelector(`[data-language="${currentLanguage}"]`)
      .focus();
}
function setLanguage(language, persist = true) {
  if (!Object.hasOwn(languageMeta, language)) return;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title =
    language === "ar"
      ? "PIXEL PRINT INFINITY — طباعة وتخصيص احترافي"
      : language === "en"
        ? "PIXEL PRINT INFINITY — Premium printing & personalisation"
        : "PIXEL PRINT INFINITY — L’imprimeur de l’élite";
  $("#current-language-flag").src =
    `assets/icons/flag-${languageMeta[language].flag}.svg`;
  $("#current-language-code").textContent = language.toUpperCase();
  languageTrigger.setAttribute("aria-label", languageMeta[language].label);
  languageOptions.setAttribute(
    "aria-label",
    language === "ar"
      ? "اختيار اللغة"
      : language === "en"
        ? "Choose language"
        : "Choisir la langue",
  );
  all("[data-language]").forEach((button) =>
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.language === language),
    ),
  );
  $("[data-i18n-static]").innerHTML = heroHeadings[language];
  updateQuote();
  all("#contacts a[href^='https://wa.me/']").forEach((link, index) => {
    link.href = waLink(advisors[index], genericMessage);
  });
  if (contactDialog.open) contactDialog.close();
  translateInterface();
  if (persist) {
    try {
      localStorage.setItem("ppi-language", language);
    } catch {}
  }
}
languageTrigger.addEventListener("click", () => {
  if (languageOptions.hidden) openLanguageOptions();
  else closeLanguageOptions();
});
languageTrigger.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    openLanguageOptions(true);
  }
});
all("[data-language]").forEach((button) =>
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
    closeLanguageOptions(true);
  }),
);
languageOptions.addEventListener("keydown", (event) => {
  const buttons = all("[data-language]");
  const index = buttons.indexOf(document.activeElement);
  if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? buttons.length - 1
          : (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) %
            buttons.length;
    buttons[next].focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".language-switcher")) closeLanguageOptions();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !languageOptions.hidden) {
    event.preventDefault();
    closeLanguageOptions(true);
  }
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".language-switcher")) closeLanguageOptions();
});
let translationPending = false;
const translationObserver = new MutationObserver(() => {
  if (translationPending) return;
  translationPending = true;
  queueMicrotask(() => {
    translationPending = false;
    translateInterface();
  });
});
// Capture the French originals before restoring the saved choice.
translateInterface();
let savedLanguage = "fr";
try {
  savedLanguage = localStorage.getItem("ppi-language") || "fr";
} catch {}
setLanguage(
  Object.hasOwn(languageMeta, savedLanguage) ? savedLanguage : "fr",
  false,
);
translationObserver.observe(document.body, {
  childList: true,
  characterData: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["aria-label", "placeholder", "alt"],
});
