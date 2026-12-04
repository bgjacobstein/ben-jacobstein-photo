/* ---------- SETTINGS: change these two lines ---------- */
const CONTACT_EMAIL = "your-email@example.com";      // where inquiries go
const FORMSPREE_ID = "";                              // optional: e.g. "xyzabcde" from formspree.io; leave "" to use email instead
/* ------------------------------------------------------ */

// mobile nav
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
if (toggle && nav) {
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
}

// email links
document.querySelectorAll("[data-email]").forEach((a) => {
  a.href = "mailto:" + CONTACT_EMAIL;
  if (!a.textContent.trim()) a.textContent = CONTACT_EMAIL;
});

// year
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// gallery + lightbox
const gallery = document.querySelector("[data-gallery]");
if (gallery && window.PHOTOS) {
  const photos = window.PHOTOS[gallery.dataset.gallery] || [];
  photos.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Open photo " + (i + 1) + " of " + photos.length);
    const img = document.createElement("img");
    img.src = p.src;
    img.alt = p.alt || "";
    img.loading = i < 3 ? "eager" : "lazy";
    img.decoding = "async";
    b.appendChild(img);
    b.addEventListener("click", () => openBox(i));
    gallery.appendChild(b);
  });

  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Photo viewer");
  box.innerHTML =
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-btn lb-close" type="button" aria-label="Close">&times;</button>' +
    '<button class="lb-btn lb-prev" type="button" aria-label="Previous photo">&lsaquo;</button>' +
    '<button class="lb-btn lb-next" type="button" aria-label="Next photo">&rsaquo;</button>';
  document.body.appendChild(box);
  const bImg = box.querySelector("img");
  const bCap = box.querySelector("figcaption");
  let cur = 0, lastFocus = null;

  function show(i) {
    cur = (i + photos.length) % photos.length;
    const p = photos[cur];
    bImg.src = p.src;
    bImg.alt = p.alt || "";
    bCap.textContent = p.caption || "";
    bCap.hidden = !p.caption;
    // load the neighbours now so swiping doesn't show a blank frame
    [cur + 1, cur - 1].forEach((j) => { new Image().src = photos[(j + photos.length) % photos.length].src; });
  }
  function openBox(i) {
    lastFocus = document.activeElement;
    show(i);
    box.classList.add("open");
    document.body.style.overflow = "hidden";
    box.querySelector(".lb-close").focus();
  }
  function closeBox() {
    box.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  box.querySelector(".lb-close").addEventListener("click", closeBox);
  box.querySelector(".lb-prev").addEventListener("click", () => show(cur - 1));
  box.querySelector(".lb-next").addEventListener("click", () => show(cur + 1));
  box.addEventListener("click", (e) => { if (e.target === box) closeBox(); });
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") closeBox();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "Tab") {
      // keep keyboard focus inside the viewer
      const btns = [...box.querySelectorAll("button")];
      const i = btns.indexOf(document.activeElement);
      e.preventDefault();
      btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
    }
  });
  let x0 = null;
  box.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}

// contact form
const form = document.querySelector("#inquiry");
if (form) {
  const status = form.querySelector(".form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (FORMSPREE_ID) {
      status.textContent = "Sending…";
      try {
        const r = await fetch("https://formspree.io/f/" + FORMSPREE_ID, {
          method: "POST", body: data, headers: { Accept: "application/json" }
        });
        if (!r.ok) throw new Error();
        form.reset();
        status.textContent = "Inquiry sent. I'll reply within two days.";
      } catch {
        status.textContent = "That didn't go through. Email me directly at " + CONTACT_EMAIL + ".";
      }
      return;
    }
    // no form service set up: open the visitor's email app with everything filled in
    const subject = "Photo inquiry: " + (data.get("type") || "") + (data.get("date") ? " on " + data.get("date") : "");
    const body = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Shoot: " + data.get("type"),
      "Date: " + (data.get("date") || "Flexible"),
      "Location: " + (data.get("location") || ""),
      "",
      data.get("details") || ""
    ].join("\n");
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "Your email app should open with the inquiry filled in.";
  });
}
