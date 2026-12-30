'use strict';
const updateFragments = () => {
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });
  const page = document.body.dataset.page;
  document.querySelectorAll('header nav a, footer nav a').forEach(link => {
    const path = link.getAttribute('href');
    if ((path === './' && page === 'index.html') || path === page) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};
updateFragments();
if (location.protocol !== 'file:') {
  for (const [id, file] of [['site-header', 'header.html'], ['site-footer', 'footer.html']]) {
    fetch(file, { cache: 'no-cache' }).then(response => {
      if (!response.ok) throw new Error('Unable to load fragment');
      return response.text();
    }).then(html => {
      const element = document.getElementById(id);
      if (element) element.innerHTML = html;
      updateFragments();
    }).catch(() => { /* Keep the accessible static fallback. */ });
  }
}
