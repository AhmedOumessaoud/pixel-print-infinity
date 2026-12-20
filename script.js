"use strict";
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
  return `https://wa.me/${advisor.phone}?text=${encodeURIComponent(`Bonjour ${advisor.name}, ${message}`)}`;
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
  let message = "je souhaite un devis PIXEL PRINT INFINITY :\n";
  if ($("#quote-product").value === "custom") {
    message += `Produit : ${$("#custom-product").value}\nQuantité souhaitée : ${$("#custom-quantity").value} pièces\nTarif à confirmer sur devis.`;
  } else {
    const q = currentQuote();
    message += `Modèle : ${q.model.name}\nFinition : ${q.finish.name}\nQuantité : ${q.quantity} pièces\nRemise volume : ${Math.round(q.discount * 100)} %\nPrix unitaire estimé après remise : ${money(q.unit)}\nTotal estimé : ${money(q.total)}\nEstimation indicative hors livraison, à confirmer sur devis final. Maquette BAT offerte.`;
  }
  const notes = $("#notes").value.trim();
  if (notes) message += `\nMon projet : ${notes}`;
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
