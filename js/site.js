// Analytics (same IDs as the 2025 site). Runs only on the live domain, so local previews are not counted.
if (/(^|\.)yipinglee\.com$/.test(location.hostname)) {
  const load = (src) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); };
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  gtag('js', new Date());
  gtag('config', 'G-H239Z3R5DY');
  load('https://www.googletagmanager.com/gtm.js?id=GTM-P8RKKG4');
  load('https://www.googletagmanager.com/gtag/js?id=G-H239Z3R5DY');
  window.clarity = window.clarity || function () { (clarity.q = clarity.q || []).push(arguments); };
  load('https://www.clarity.ms/tag/er5488qzcy');
}
