#!/usr/bin/env python3
"""One header for every page: logo on the left, Shop by garment and Design your garment on the right (hamburger on phones).
Shop, Case studies, How it works, About and Find us live in the footer. Run it again after changing the list: it rewrites the header, so there is one source."""
import glob, re
B = 'https://garmentstudio.co.uk/embed?category='
LOGO = ('<a href="./"><svg class="lg" viewBox="0 0 142 40" height="26" role="img" aria-label="TwoTone"><g font-family="Inter,sans-serif" font-size="34" letter-spacing="-2">'
        '<text x="0" y="30" font-weight="300" fill="#fff">two</text><text x="54" y="30" font-weight="800" fill="#fff">tone</text><circle cx="130" cy="26.5" r="3.8" fill="#ff2e7e"/></g></svg></a>')
def g(t, c): return f'<a href="{B}{c}" data-gs-open="{c}">{t}</a>'
def pg(t, h): return f'<a href="{h}">{t}</a>'
mega = ('<div class="mega" id="mega" role="region" aria-label="Shop by garment"><div class="mg">'
        '<div><h4>Clothing</h4>' + g('T-shirts', 'tees') + g('Hoodies', 'hoodies') + g('Sweatshirts', 'sweatshirts') + g('Workwear', 'workwear') + g('Polos', 'polos') + '</div>'
        '<div><h4>Headwear and bags</h4>' + g('Caps', 'caps') + g('Beanies', 'beanies') + g('Tote bags', 'totes') + '</div>'
        '<div><h4>Ways to print</h4>' + pg('DTF printing', 'dtf-printing') + pg('Embroidery', 'custom-embroidery') + pg('Bulk orders', 'bulk-t-shirt-printing') + pg('Cheap T-shirt printing', 'cheap-t-shirt-printing') + '</div>'
        '</div></div>')
arrow = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg>'
burger = '<svg class="bg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="cl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
header = ('<header class="nav" id="nv">' + LOGO + '<div class="r">'
          f'<button type="button" class="sb2" aria-expanded="false" aria-controls="mega">Shop by garment {arrow}</button>'
          f'<button type="button" class="mn" id="mnu" aria-expanded="false" aria-controls="mega" aria-label="Shop by garment menu">{burger}</button>'
          f'<a class="btn" href="{B}all" data-gs-open="all">Design your garment</a></div>' + mega + '</header>')
link = '<link rel="stylesheet" href="/site-nav.css">'
js = '<script src="/site-nav.js" defer></script>'
n = 0
for p in sorted(glob.glob('*.html')):
    s = open(p, encoding='utf8').read(); o = s
    s = re.sub(r'<!--cats-->.*?<!--/cats-->', '', s, flags=re.S)
    s = re.sub(r'<header class="nav" id="nv">.*?</header>', lambda m: header, s, count=1, flags=re.S)
    s = re.sub(r'\$\("#mn"\)\.onclick=\(\)=>\{.*?\};\s*', '', s, count=1, flags=re.S)  # old Menu button handler
    if '<a href="./#shop">Shop</a><a href="about">About us</a>' not in s:
        s = s.replace('<h4>About TwoTone</h4><div class="fl"><a href="about">About us</a>', '<h4>About TwoTone</h4><div class="fl"><a href="./#shop">Shop</a><a href="about">About us</a>', 1)
    if link not in s: s = s.replace('</head>', link + '</head>', 1)
    if js not in s: s = s.replace('</head>', js + '</head>', 1)
    if s != o: open(p, 'w', encoding='utf8').write(s); n += 1
print(n, 'pages updated')
