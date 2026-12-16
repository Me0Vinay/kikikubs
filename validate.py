"""Validate generated site files without installing dependencies."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json
import xml.etree.ElementTree as ET

root=Path(__file__).parent/'docs'
errors=[]
titles=[]
class Check(HTMLParser):
 def __init__(self,file):
  super().__init__();self.file=file;self.h1=0;self.title=False;self.title_text='';self.meta=False;self.canonical=False;self.schema=False;self.script=''
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='h1':self.h1+=1
  if tag=='title':self.title=True
  if tag=='meta' and a.get('name')=='description':self.meta=bool(a.get('content'))
  if tag=='link' and a.get('rel')=='canonical':self.canonical=True
  if tag=='script' and a.get('type')=='application/ld+json':self.schema=True;self.script=''
  if tag=='img' and not a.get('alt'):errors.append(f'{self.file.name}: missing image alt')
  refs=[a[k] for k in ['href','src'] if k in a]
  if a.get('srcset'):refs += [v.strip().split()[0] for v in a['srcset'].split(',')]
  for ref in refs:
   u=urlsplit(ref)
   if u.scheme or u.netloc or not u.path:continue
   target=root/unquote(u.path).lstrip('/')
   if u.path=='/':target=root/'index.html'
   if not target.exists():errors.append(f'{self.file.name}: broken {ref}')
 def handle_data(self,text):
  if self.title:self.title_text+=text
  if self.schema:self.script+=text
 def handle_endtag(self,tag):
  if tag=='title':self.title=False
  if tag=='script' and self.schema:
   try:json.loads(self.script)
   except ValueError:errors.append(f'{self.file.name}: invalid JSON-LD')
   self.schema=False

for file in root.glob('*.html'):
 p=Check(file);p.feed(file.read_text(encoding='utf-8'))
 if p.h1!=1:errors.append(f'{file.name}: expected exactly one H1')
 if not p.meta or not p.canonical or not p.title_text:errors.append(f'{file.name}: missing metadata')
 titles.append(p.title_text)
if len(titles)!=len(set(titles)):errors.append('Duplicate page titles')
tree=ET.parse(root/'sitemap.xml')
locations=[x.text for x in tree.findall('.//{*}loc')]
if len(locations)!=len(titles)-1:errors.append('Sitemap coverage mismatch')
if errors:raise SystemExit('\n'.join(errors))
print(f'PASS: {len(titles)} pages; internal links, images, H1s, metadata, JSON-LD, and {len(locations)} sitemap URLs.')
