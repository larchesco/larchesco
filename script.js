function setLang(lang) {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.toLowerCase() === lang);
  });

  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });
}

function copyNick(btn) {
  navigator.clipboard.writeText('larchesco');
  const span = btn.querySelector('span');
  const originalText = span.textContent;
  span.textContent = 'COPIED!';
  btn.style.background = '#ffb703';
  btn.style.color = '#11151c';
  
  setTimeout(() => {
    span.textContent = originalText;
    btn.style.background = '';
    btn.style.color = '';
  }, 1500);
}
