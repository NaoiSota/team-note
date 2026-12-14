import json,re,sys
d=json.load(open(sys.argv[1]));TITLES=json.load(open(sys.argv[4]));TL={k.lower():v for k,v in TITLES.items()}
html=open(sys.argv[2]).read()
md=lambda s:(lambda p:f"{int(p[1])}/{int(p[2])}")(s.split("/")) if s else ""
ST={"今週の重点":"now","継続中":"on","定着":"done"}
cell=lambda r,i:(r[i] if len(r)>i else "").strip()
URLS=lambda s:re.findall(r"https://.+?(?=https://|[\s　]|$)",s)
th=[]
for r in sorted([r for r in d["themes"] if cell(r,0) and cell(r,2)!="非表示"],key=lambda r:int(cell(r,9)) if cell(r,9).isdigit() else 999):
    o={"id":r[0],"name":cell(r,1),"st":ST.get(cell(r,2),"on"),"since":md(cell(r,3)),"aim":cell(r,4),"pts":[p for p in (cell(r,5),cell(r,6),cell(r,7)) if p]}
    docs=URLS(cell(r,8))
    if docs:o["docs"]=[[TL.get(u.lower(),"参考資料"),u] for u in docs]
    th.append(o)
ids={t["id"] for t in th}
refs=[]
for r in d["refs"]:
    if not cell(r,3):continue
    urls=URLS(cell(r,4)) or [""]
    for i,u in enumerate(urls):
        refs.append({"th":cell(r,1) if cell(r,1) in ids else "","tech":cell(r,2),"title":cell(r,3)+(f"（{i+1}/{len(urls)}）" if len(urls)>1 else ""),"start":cell(r,5),"memo":cell(r,6),"url":u})
CAT={"公式戦":"of","練習試合":"pg","練習":"pr","練習風景":"pr"}
games=[]
for g in sorted(d["games"],key=lambda g:cell(g,1),reverse=True):
    v=re.findall(r"/file/d/([\w-]+)",cell(g,7))
    if v:games.append({"d":cell(g,1).replace("/","-"),"g":cell(g,9) or cell(g,0),"cat":CAT.get(cell(g,2),"of"),"v":v,"opp":cell(g,4),"at":cell(g,10)})
terms=[{"w":cell(r,1),"en":cell(r,2),"cat":cell(r,3),"d":cell(r,4),"th":cell(r,5) if cell(r,5) in ids else "","star":cell(r,6)!=""} for r in d.get("terms",[]) if cell(r,1) and cell(r,4)]
J=lambda x:json.dumps(x,ensure_ascii=False).replace("<","\\u003c")
import os
MP=os.path.join(os.path.dirname(sys.argv[1]),"meetings.json")
meet=sorted(json.load(open(MP)),key=lambda m:m["date"],reverse=True) if os.path.exists(MP) else []
block=f"const MEETINGS={J(meet)};\nconst THEMES={J(th)};\nconst CLIPS=[];\nconst GAMES={J(games)};\nconst REFS={J(refs)};\nconst TERMS={J(terms)};\n"
out=html.replace("/*DATA*/",block)
if "--artifact" in sys.argv: out=out.replace("const EMBED=true;","const EMBED=false;")
if "--notrain" in sys.argv: out=re.sub(r'\s*<button role="tab" data-tab="train"[^\n]*</button>',"",out)
open(sys.argv[3],"w").write(out)
print(len(th),len(refs),len(games),len(terms))
