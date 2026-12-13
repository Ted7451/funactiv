import {enabled,firebaseConfig,providers} from './firebase-config.js';
if(enabled){
 const form=document.querySelector('[data-account-form]');
 const page=location.pathname.split('/').pop();
 const status=document.querySelector('[data-status]')||document.querySelector('[data-social-status]');
 window.FA_AUTH_ACTIVE=true;
 const buttons=[...document.querySelectorAll('[data-social-provider], [data-account-form] button[type=submit]')];
 buttons.forEach(b=>b.disabled=true);
 try{
 const {initializeApp}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js');
 const A=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
 const auth=A.getAuth(initializeApp(firebaseConfig));
 await A.setPersistence(auth,A.browserSessionPersistence);
 const banner=document.querySelector('.fa-account-demo');
 if(banner)banner.textContent='Kimlik doğrulama etkin. Sipariş, lisans ve ürün kütüphanesi hâlâ demodur.';
 const note=document.querySelector('.fa-social-note');if(note)note.textContent='Etkin sağlayıcılarla güvenli giriş veya kayıt yapabilirsiniz.';
 const report=(e,target=status)=>{if(target)target.textContent=({'auth/popup-closed-by-user':'Giriş penceresi kapatıldı.','auth/account-exists-with-different-credential':'Bu e-posta başka bir giriş yöntemiyle kayıtlı. Önce o yöntemle giriş yapın.','auth/invalid-credential':'Giriş bilgileri geçersiz.'}[e.code]||'İşlem tamamlanamadı. Lütfen tekrar deneyin.');};
 if(form){const email=form.querySelector('input[type=email]'),pw=form.querySelector('[data-password]'),confirm=form.querySelector('[data-confirm]');email.autocomplete='email';if(pw)pw.autocomplete=page==='login.html'?'current-password':'new-password';form.querySelectorAll('label').forEach(l=>{if(l.firstChild?.nodeType===3)l.firstChild.textContent=l.firstChild.textContent.replace(/\s*\(örnek\)/gi,'').replace(/Örnek şifre/g,'Şifre');});const submit=form.querySelector('button[type=submit]');submit.textContent=page==='register.html'?'Üye ol':page==='login.html'?'Giriş yap':'Şifre yenileme bağlantısı gönder';submit.disabled=false;
 form.addEventListener('submit',async e=>{e.preventDefault();if(confirm&&confirm.value!==pw.value)return;if(!form.reportValidity())return;submit.disabled=true;try{if(page==='register.html'){const result=await A.createUserWithEmailAndPassword(auth,email.value,pw.value);await A.sendEmailVerification(result.user);status.textContent='Hesap oluşturuldu. E-posta doğrulama bağlantınızı kontrol edin.';}else if(page==='login.html'){await A.signInWithEmailAndPassword(auth,email.value,pw.value);location.href='account.html';}else{await A.sendPasswordResetEmail(auth,email.value);status.textContent='Adres kayıtlıysa şifre yenileme bağlantısı gönderilecektir.';}}catch(err){report(err);}finally{submit.disabled=false;}});}
 document.querySelectorAll('[data-social-provider]').forEach(b=>{const key=b.dataset.socialProvider;b.disabled=!providers[key];b.addEventListener('click',async()=>{const target=document.querySelector('[data-social-status]');b.disabled=true;try{const provider=key==='google'?new A.GoogleAuthProvider():key==='facebook'?new A.FacebookAuthProvider():new A.OAuthProvider('apple.com');await A.signInWithPopup(auth,provider);location.href='account.html';}catch(e){report(e,target);}finally{b.disabled=false;}});});
 if(page==='account.html'){const box=document.querySelector('.fa-account-box');const info=document.createElement('p');const logout=document.createElement('button');logout.textContent='Çıkış yap';logout.className='fa-btn-outline';logout.hidden=true;box.prepend(info,logout);A.onAuthStateChanged(auth,user=>{info.textContent=user?'Oturum: '+(user.email||'Sosyal hesap')+(user.emailVerified?'':' · E-posta doğrulanmadı'):'Oturum açık değil; örnek panel.';logout.hidden=!user;});logout.onclick=async()=>{try{await A.signOut(auth);location.href='login.html';}catch{info.textContent='Çıkış yapılamadı.';}};}
 }catch(e){buttons.forEach(b=>b.disabled=true);if(status)status.textContent='Kimlik doğrulama başlatılamadı. Firebase yapılandırmasını kontrol edin.';}
}
