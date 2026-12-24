function esc(s) {
  var map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  };
  return String(s).replace(/[&<>"']/g, function (c) { return map[c]; });
}
document.querySelectorAll("[data-menu]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const nav = document.querySelector("nav.mobile");
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close" : "Menu";
  });
});
const clock = document.querySelector("[data-count]");
if (clock) {
  const target = new Date("2027-04-03T09:00:00+11:00").getTime();
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    const parts = [
      Math.floor(diff / 86400000),
      Math.floor((diff % 86400000) / 3600000),
      Math.floor((diff % 3600000) / 60000),
      Math.floor((diff % 60000) / 1000),
    ];
    clock.querySelectorAll("b").forEach((el, i) => { el.textContent = String(parts[i]); });
  };
  tick();
  setInterval(tick, 1000);
}
document.querySelectorAll("[data-tier]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-tier]").forEach((el) => el.classList.remove("on"));
    btn.classList.add("on");
    const custom = document.querySelector("#custom");
    if (custom) custom.value = "";
    const out = document.querySelector("[data-amount]");
    if (out) out.textContent = btn.dataset.tier;
  });
});
const custom = document.querySelector("#custom");
if (custom) {
  custom.addEventListener("input", () => {
    custom.value = custom.value.replace(/[^\d]/g, "");
    if (custom.value) {
      document.querySelectorAll("[data-tier]").forEach((el) => el.classList.remove("on"));
      const out = document.querySelector("[data-amount]");
      if (out) out.textContent = custom.value;
    }
  });
}
function save(key, record) {
  const prev = JSON.parse(localStorage.getItem(key) || "[]");
  localStorage.setItem(key, JSON.stringify([record, ...prev].slice(0, 20)));
}
const pledge = document.querySelector("#pledge");
if (pledge) {
  pledge.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = pledge.name.value.trim();
    const email = pledge.email.value.trim();
    const note = pledge.note.value.trim();
    const typed = Number(pledge.custom.value);
    const selected = document.querySelector("[data-tier].on");
    const amount = pledge.custom.value && typed >= 5 ? typed : Number(selected ? selected.dataset.tier : 50);
    const err = pledge.querySelector(".error");
    if (name.length < 2) { err.textContent = "We need a name, even a nickname."; return; }
    if (!email.includes("@") || !email.includes(".")) { err.textContent = "That email won't carry a receipt."; return; }
    const id = "TBD-" + Date.now().toString(36).toUpperCase();
    save("tbd-pledges", { id, amount, name, email, note, at: new Date().toISOString() });
    pledge.outerHTML = '<div class="panel ball"><p class="kicker">Pledge locked in</p><h2 style="font-size:3rem;margin-top:8px">$' + amount + '</h2><p>' + esc(name) + ', reference <strong>' + esc(id) + '</strong>.</p><p>Nothing was charged. Keep the code. A human still collects the money — gifts are not tax deductible.</p></div>';
  });
}
const host = document.querySelector("#host");
if (host) {
  host.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = host.city.value.trim();
    const ground = host.ground.value.trim();
    const name = host.name.value.trim();
    const email = host.email.value.trim();
    const err = host.querySelector(".error");
    if (city.length < 2 || ground.length < 2 || name.length < 2) { err.textContent = "City, ground, and your name."; return; }
    if (!email.includes("@")) { err.textContent = "Need an email so we can come back to you."; return; }
    const id = "HOST-" + Date.now().toString(36).toUpperCase();
    save("tbd-hosts", { id, city, ground, name, email, phone: host.phone.value.trim(), note: host.note.value.trim() });
    host.outerHTML = '<div class="panel ink"><p class="kicker">You\'re on the list</p><h2 style="font-size:2.4rem;margin-top:8px">' + esc(city) + '</h2><p>' + esc(ground) + '</p><p>Reference ' + esc(id) + '. Saved on this device. This form does not email anyone by itself.</p></div>';
  });
}
const noteForm = document.querySelector("#note");
if (noteForm) {
  noteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = noteForm.name.value.trim();
    const email = noteForm.email.value.trim();
    const message = noteForm.message.value.trim();
    const err = noteForm.querySelector(".error");
    if (name.length < 2 || message.length < 8 || !email.includes("@")) { err.textContent = "Name, a real email, and a message longer than a grunt."; return; }
    const id = "MSG-" + Date.now().toString(36).toUpperCase();
    save("tbd-notes", { id, name, email, about: noteForm.about.value, message, at: new Date().toISOString() });
    noteForm.outerHTML = '<div class="panel" style="border:1px solid var(--line);background:var(--card)"><h2>Got it.</h2><p class="muted">Reference ' + id + '. Stored in this browser, not sent across the internet. On Hostinger you can point this form at an email forwarder when you want it to leave the device.</p></div>';
  });
}
