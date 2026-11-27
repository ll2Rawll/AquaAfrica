"use strict";

const programs = [
  {
    country: "Uganda", title: "Community water systems",
    description: "Piped water networks and trained local operators in Kamwenge and Luuka.",
    detail: "In Kamwenge, Water For People supports piped water services and trains local entrepreneurs to operate and repair systems. The country program also supports water services in Luuka and hygiene education in schools.",
    alt: "Girls collecting water at a hand pump in Moroto, Uganda"
  },
  {
    country: "Rwanda", title: "Water across the hills",
    description: "District-led water services that reach households across hilly terrain.",
    detail: "Water For People works with districts including Rulindo and Gicumbi to extend piped networks. Local governments co-invest in infrastructure, and district staff and system operators receive training to keep water flowing.",
    alt: "A woman using a water tap at a primary school in Rwanda"
  },
  {
    country: "Malawi", title: "Solar-powered water",
    description: "A solar-powered network serving homes and public facilities in Neno.",
    detail: "Water For People documents a five-kilometer solar-powered network in Neno District that supplies homes, schools, markets, and a hospital maternity wing. Its Malawi program works with districts on long-term financing and maintenance.",
    alt: "Community members and officials at a borehole handover in Malawi"
  }
];
const givingUrl = "https://give.waterforpeople.org/page/50578/donate/1";
const icons = {
  drop: '<path d="M12 2S4.5 10.4 4.5 15A7.5 7.5 0 0 0 19.5 15C19.5 10.4 12 2 12 2Z"/><path d="M8 15a4 4 0 0 0 4 4"/>',
  bookmark: '<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"/>',
  sliders: '<path d="M3 7h5m5 0h8M3 17h10m5 0h3"/><circle cx="10.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>', x: '<path d="m6 6 12 12M6 18 18 6"/>'
};
function drawIcons(root) {
  for (const icon of root.querySelectorAll("i[data-icon]")) {
    icon.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + icons[icon.dataset.icon] + '</svg>';
  }
}

const countryFilter = document.querySelector("#country");
const panel = document.querySelector("#panel");
const content = document.querySelector("#panel-content");
const storageKey = "aquaa.saved.v1";
let saved = new Set();
try {
  const list = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(list)) saved = new Set(programs.map(p => p.country).filter(country => list.includes(country)));
} catch { /* A private browsing session can still use the directory. */ }
let toastTimer;
function announce(message) {
  clearTimeout(toastTimer);
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toastTimer = setTimeout(() => { toast.textContent = ""; }, 2800);
}
function renderCards() {
  const visible = programs.filter(p => !countryFilter.value || p.country === countryFilter.value);
  const cards = document.querySelector("#cards");
  cards.innerHTML = visible.map(p => {
    const active = saved.has(p.country);
    return `<article class="card"><div class="pic"><img src="assets/${p.country.toLowerCase()}.webp" alt="${p.alt}"><span class="tag"><i data-icon="pin"></i>${p.country}</span>
    <button class="bookmark" data-save="${p.country}" aria-label="Save ${p.country} program" aria-pressed="${active}"><i data-icon="bookmark"></i></button></div>
    <div class="card-body"><span class="org">Water For People</span><h3>${p.title}</h3><p>${p.description}</p><button class="details" data-program="${p.country}" aria-label="View ${p.country} program">View program</button></div></article>`;
  }).join("");
  drawIcons(cards);
  document.querySelector("#filter-status").textContent = `${visible.length} programs shown`;
  document.querySelector("#saved-count").textContent = saved.size ? `(${saved.size})` : "";
}

function showPanel(view, country) {
  let title, label, body;
  if (view === "program") {
    const p = programs.find(item => item.country === country);
    title = p.title;
    label = p.country + " · Water For People";
    body = `<p>${p.detail}</p><p><a href="https://www.waterforpeople.org/${p.country.toLowerCase()}/">Read the official country report</a></p><button class="btn primary" data-open="give">Support this work</button>`;
  } else if (view === "saved") {
    title = "Saved programs";
    label = "Your shortlist";
    body = saved.size ? programs.filter(p => saved.has(p.country)).map(p =>
      `<div class="saved-item"><button data-program="${p.country}"><strong>${p.country}</strong><br>${p.title}</button><button data-remove="${p.country}" aria-label="Remove ${p.country}">Remove</button></div>`).join("")
      : '<p>Use the bookmark on a program to save it here on this device.</p><button class="btn secondary" data-browse>Browse programs</button>';
  } else {
    title = "Give water";
    label = "Support the work";
    body = `<p>Make a gift through Water For People’s official donation page. Gifts to its general fund support work across its programs. The organization sets the available giving options and sends your receipt.</p><a class="btn primary" href="${givingUrl}">Give through Water For People</a>`;
  }
  content.innerHTML = `<div class="kicker"><span></span>${label}</div><h2 id="panel-title" tabindex="-1">${title}</h2>${body}`;
  panel.setAttribute("aria-labelledby","panel-title");
  if (!panel.open) panel.showModal();
  document.querySelector("#panel-title").focus();
}
function toggleSaved(country) {
  if (saved.has(country)) saved.delete(country);
  else saved.add(country);
  let message = saved.has(country) ? country + " program saved" : country + " program removed";
  try { localStorage.setItem(storageKey,JSON.stringify([...saved])); }
  catch { message += " for this visit"; }
  renderCards();
  announce(message);
}
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.save) {
    toggleSaved(button.dataset.save);
    document.querySelector(`[data-save="${button.dataset.save}"]`).focus({preventScroll:true});
  } else if (button.dataset.remove) {
    toggleSaved(button.dataset.remove);
    showPanel("saved");
  } else if (button.dataset.program) showPanel("program",button.dataset.program);
  else if (button.dataset.open) showPanel(button.dataset.open);
  else if (button.classList.contains("close")) panel.close();
  else if (button.hasAttribute("data-browse")) {
    panel.close();
    location.hash = "programs";
    countryFilter.focus();
  }
});
panel.addEventListener("click", event => { if (event.target === panel) panel.close(); });
countryFilter.addEventListener("change",renderCards);
drawIcons(document);
renderCards();
