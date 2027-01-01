# Робить перекладені схеми: бере images/<назва>.svg і міняє в ній написи за списком ru/images.json чи tr/images.json.
# Запуск: python3 tools/images.py ru box-lamp route   (без назв — усі схеми, у яких перекладено кожен напис)
import json,re,sys,glob,os
l=sys.argv[1];D=json.load(open(f'{l}/images.json',encoding='utf-8'));names=sys.argv[2:] or [os.path.basename(f)[:-4] for f in sorted(glob.glob('images/*.svg'))]
norm=lambda s:re.sub(r'[’ʼ]',"'",re.sub(r'\s+',' ',s)).strip()
os.makedirs(f'{l}/images',exist_ok=True)
for n in names:
    t=open(f'images/{n}.svg',encoding='utf-8').read();miss=[]
    def r(m):
        k=norm(m[3])
        if not re.search('[А-Яа-яІіЇїЄєҐґ]',k):return m[0]
        v=D.get(n+': '+k,D.get(k))                     # «box-mix: напис» — переклад лише для цієї схеми
        if v is None:miss.append(k);return m[0]
        fs=x=None
        if isinstance(v,list):v,fs,x=(v+[None])[:3]       # ["напис", 12] або ["напис", 12, 190] — свій розмір шрифту і місце (x), якщо рядок довший
        a=re.sub(r'font-size="[^"]*"',f'font-size="{fs}"',m[2]) if fs else m[2]
        if x is not None:a=re.sub(r'(^|\s)x="[^"]*"',rf'\1x="{x}"',a,count=1)
        return f'<{m[1]}{a}>{v}</{m[1]}>'
    t=re.sub(r'<(title|text)([^>]*)>(.*?)</\1>',r,t,flags=re.S)
    if miss:
        if sys.argv[2:]:print(n,'не перекладено:',miss)
        continue
    open(f'{l}/images/{n}.svg','w',encoding='utf-8').write(t);print(n,'ок')
