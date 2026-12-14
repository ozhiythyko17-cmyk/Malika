#!/usr/bin/env python3
"""Sisipkan lapisan standar (gestur) ke file layout HTML. Pemakaian: terapkan.py file.html [file2.html ...]
Idempoten: bila sudah ada, diganti dengan versi terbaru."""
import sys,re,os
here=os.path.dirname(os.path.abspath(__file__))
js=open(os.path.join(here,'gestur-seragam.js')).read()+'\n'+open(os.path.join(here,'menu-ramping.js')).read()
blok='<script id="standar-gestur">\n'+js+'\n</script>\n'
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    s=re.sub(r'<script id="standar-gestur">.*?</script>\n?','',s,flags=re.S)
    i=s.rfind('</body>')
    s=(s[:i]+blok+s[i:]) if i>=0 else s+blok
    open(f,'w',encoding='utf-8').write(s);print('ok',f)
