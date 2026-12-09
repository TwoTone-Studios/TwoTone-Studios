#!/usr/bin/env python3
"""Puts the Shop by garment strip on every page. Run it again after changing the list: it replaces the old strip, so there is one source."""
import glob, re
CATS = [('T-shirts', 'tees'), ('Hoodies', 'hoodies'), ('Sweatshirts', 'sweatshirts'), ('Caps', 'caps'), ('Beanies', 'beanies'), ('Workwear', 'workwear')]
B = 'https://garmentstudio.co.uk/embed?category='
def g(t, c): return f'<a href="{B}{c}" data-gs-open="{c}">{t}</a>'
def pg(t, h): return f'<a href="{h}">{t}</a>'
mega = ('<div class="mega" id="mega" role="region" aria-label="Shop by garment"><div class="mg">'
        '<div><h4>Clothing</h4>' + g('T-shirts', 'tees') + g('Hoodies', 'hoodies') + g('Sweatshirts', 'sweatshirts') + g('Workwear and polos', 'workwear') + '</div>'
        '<div><h4>Headwear and bags</h4>' + g('Caps', 'caps') + g('Beanies', 'beanies') + g('Tote bags', 'totes') + '</div>'
        '<div><h4>Ways to print</h4>' + pg('DTF printing', 'dtf-printing') + pg('Embroidery', 'custom-embroidery') + pg('Bulk orders', 'bulk-t-shirt-printing') + pg('Cheap T-shirt printing', 'cheap-t-shirt-printing') + '</div>'
        '</div></div>')
arrow = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg>'
strip = ('<!--cats--><nav class="cats" aria-label="Shop by garment"><div class="ci2">'
         f'<button type="button" class="sb2" aria-expanded="false" aria-controls="mega">Shop by garment {arrow}</button>'
         + ''.join(g(t, c) for t, c in CATS)
         + f'<div class="pl"><a class="q" href="./#quote">Get a quote</a><a class="d" href="{B}all" data-gs-open="all">Design your garment</a></div>'
         + '</div>' + mega + '</nav><!--/cats-->')
link = '<link rel="stylesheet" href="/site-nav.css">'
js = '<script src="/site-nav.js" defer></script>'
n = 0
for p in sorted(glob.glob('*.html')):
    s = open(p, encoding='utf8').read(); o = s
    s = re.sub(r'<!--cats-->.*?<!--/cats-->', '', s, flags=re.S)
    if '</header>' not in s: continue
    s = s.replace('</header>', '</header>' + strip, 1)
    if link not in s: s = s.replace('</head>', link + '</head>', 1)
    if js not in s: s = s.replace('</head>', js + '</head>', 1)
    s = s.replace('data-gs-open="all">Design yours</a></div></header>', 'data-gs-open="all">Design your garment</a></div></header>')
    if s != o: open(p, 'w', encoding='utf8').write(s); n += 1
print(n, 'pages updated')
