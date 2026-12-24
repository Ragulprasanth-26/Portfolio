from pathlib import Path
import re,base64,mimetypes,zipfile
p=Path(__file__).resolve().parent;d=p/'dist'
def asdata(f):return 'data:'+mimetypes.guess_type(f)[0]+';base64,'+base64.b64encode(f.read_bytes()).decode()
css=next(d.glob('assets/*.css')).read_text()
css=re.sub(r'url\(\./([^)]+)\)',lambda m:'url('+asdata(d/'assets'/m[1])+')',css)
js=next(d.glob('assets/*.js')).read_text()
s=(d/'index.html').read_text()
s=re.sub('<script[^>]*></script>|<link rel="stylesheet"[^>]*>','',s).replace('</head>','<style>'+css+'</style></head>').replace('</body>','<script>'+js+'</script></body>')
for f in (p/'public').iterdir():s=s.replace('./'+f.name,asdata(f))
s=s.replace('download:!0','download:"Ragul-Prasanth.pdf"')
(p/'Preview.html').write_text(s)
