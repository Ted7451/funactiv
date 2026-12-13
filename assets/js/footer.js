"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector(".fa-footer");
  if (!footer) return;
  const status = footer.querySelector(".fa-footer-status");
  footer.querySelectorAll("[data-footer-demo]").forEach(button => button.addEventListener("click", () => {
    status.textContent = button.dataset.footerDemo + " — Bu bölüm henüz yayında değil.";
  }));
  const form = footer.querySelector(".fa-newsletter-form");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.textContent = "Demo formu doğrulandı. Abonelik oluşturulmadı; veri gönderilmedi veya kaydedilmedi.";
    form.reset();
  });
});

// Merkezi profil adresleri: ÖRNEK hedef adresler; yayın öncesinde hesap sahipliğini doğrulayın.
const FA_SOCIAL_LINKS = {"instagram": "https://www.instagram.com/funactive/", "facebook": "https://www.facebook.com/funactive/", "pinterest": "https://www.pinterest.com/funactive/", "youtube": "https://www.youtube.com/@funactive", "threads": "https://www.threads.com/@funactive", "tiktok": "https://www.tiktok.com/@funactive", "twitter-x": "https://x.com/funactive"};
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-social-link]').forEach(b=>{
 const url=FA_SOCIAL_LINKS[b.dataset.socialLink];
 if(url && /^https:\/\//i.test(url)) {const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',b.getAttribute('aria-label')+' (yeni sekme)');a.title=b.title;a.innerHTML=b.innerHTML;b.replaceWith(a);}
 else b.addEventListener('click',()=>{const status=b.closest('footer').querySelector('.fa-footer-status');if(status)status.textContent=b.title+' profil adresi henüz tanımlanmadı.';});
 });
});
