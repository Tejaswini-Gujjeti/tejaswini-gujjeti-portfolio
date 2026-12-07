const cfg = window.PORTFOLIO_CONFIG || {};
document.querySelectorAll("[data-link]").forEach(a => {
  const url = cfg[a.dataset.link];
  if (url) a.href = url; else a.hidden = true;
});
document.querySelectorAll("[data-project]").forEach(a => {
  const url = cfg[a.dataset.project];
  if (url) a.href = url;
  else { a.href = "#contact"; a.textContent = "Add demo link"; a.classList.add("disabled"); }
});
if (cfg.googleDriveResume) {
  const view = document.getElementById("viewResume");
  view.href = cfg.googleDriveResume;
}
const photo = document.getElementById("profilePhoto");
if (photo) document.getElementById("portraitPlaceholder").hidden = true;
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("viewMore").addEventListener("click", e => {
  document.querySelectorAll(".extra-project").forEach(card => card.hidden = false);
  e.currentTarget.hidden = true;
});
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
  window.location.href = `mailto:tejaswinigujjeti2005@gmail.com?subject=${subject}&body=${body}`;
});
