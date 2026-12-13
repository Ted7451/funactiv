'use strict';
const statusBox = document.querySelector('#sg-status');
document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(button.dataset.copy); statusBox.textContent = button.dataset.copy + ' kopyalandı.'; }
  catch { statusBox.textContent = 'Kopyalama izni yok. Kod: ' + button.dataset.copy; }
}));
document.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => { statusBox.textContent = button.dataset.demo + ' — örnek etkileşim.'; }));
document.querySelector('#sg-form').addEventListener('submit', event => { event.preventDefault(); document.querySelector('#sg-form-result').textContent = 'Demo filtre uygulandı: ' + document.querySelector('#sg-search').value + ' / ' + document.querySelector('#sg-format').value; });
