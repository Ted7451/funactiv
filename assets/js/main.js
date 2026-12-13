/* Fun Active V1.2 — header prototype */
"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const status = document.querySelector("#header-status");
  const notify = message => { if(status){status.hidden=false;status.textContent=message;} };
  const toggle = document.querySelector(".fa-menu-toggle");
  const menu = document.querySelector("#world-menu");
  if(toggle && menu) toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("[data-demo]").forEach(button => button.addEventListener("click", () => {
    notify(button.dataset.demo + " — Bu bölüm sonraki sürümlerde etkinleştirilecek.");
    const account = button.closest("details"); if(account) account.open=false;
  }));
  document.addEventListener("keydown", event => { if(event.key === "Escape") { document.querySelectorAll(".fa-account[open]").forEach(el=>el.open=false); if(menu && toggle && menu.classList.contains("is-open")){menu.classList.remove("is-open");toggle.setAttribute("aria-expanded","false");toggle.focus();} } });
});
