/* Microsoft Clarity. Cookie choice banner removed for now, to be redesigned. */
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.id="tt-clarity";t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","s513fdkpmb");

/* Visitor analytics. Cloudflare Web Analytics counts visitors, countries, pages and where people arrive from, with no cookies.
   Clarity is given named moments (below) so recordings can be filtered by what people did. */
(function () {
  var s = document.createElement('script'); s.defer = true; s.src = 'https://static.cloudflareinsights.com/beacon.min.js'; s.setAttribute('data-cf-beacon', '{"token":"33f99d08e6df44ed86bae0db88ea5928"}'); document.head.appendChild(s);
  var ev = function (n) { try { if (window.clarity) window.clarity('event', n); } catch (e) { /* analytics never gets in the way */ } };
  var tag = function (k, v) { try { if (window.clarity) window.clarity('set', k, v); } catch (e) { /* ditto */ } };
  tag('page_type', (location.pathname.split('/')[1] || 'home').replace(/\.html$/, '').slice(0, 50));
  var seen = {}, once = function (n) { if (seen[n]) return; seen[n] = 1; ev(n); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button'); if (!a) return;
    var h = a.getAttribute('href') || '', t = (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40).toLowerCase();
    if (/^tel:/.test(h)) once('click_phone'); else if (/^mailto:/.test(h)) once('click_email');
    else if (/quote|upload|start|design|order|get started|book/.test(t)) ev('click_cta_' + t.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''));
  }, true);
  document.addEventListener('focusin', function (e) { if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.form) once('form_started'); }, true);
  document.addEventListener('submit', function () { ev('form_submitted'); }, true);
  var marks = [25, 50, 75, 90], onScroll = function () { var d = document.documentElement, p = (window.scrollY + window.innerHeight) / Math.max(1, d.scrollHeight) * 100; for (var i = 0; i < marks.length; i++) if (p >= marks[i]) once('scrolled_' + marks[i]); };
  window.addEventListener('scroll', onScroll, { passive: true });
  // The Garment Studio opens inside the page: note when it opens and how far the visitor gets in it.
  new MutationObserver(function () { if (document.querySelector('iframe[title="Garment Studio"]')) once('studio_opened'); }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('message', function (e) { var d = e.data; if (d && d.source === 'garment-studio' && /^(basket|checkout|order-complete)$/.test(d.type)) once('studio_' + d.type.replace('-', '_')); });
})();
