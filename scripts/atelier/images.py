"""Convertit les rendus de vue_dessus.py en images du site (à lancer depuis la racine) : python3 scripts/atelier/images.py <rendus> <pixels par mètre>"""
import sys,os
from PIL import Image
S,O,U=sys.argv[1],'public/atelier/plan',float(sys.argv[2]) # U px/m source
os.makedirs(O,exist_ok=True)
W=(2880,1800) if U>=60 else (1440,900)
im={}
for f in ['veille','lumiere']:
    a=Image.open(f'{S}/{f}.png').convert('RGB'); im[f]=a; a.save(f'{O}/{f}.webp',quality=82,method=6)
cars={}
for f in ['super5','205','2cv','golf','4l','gtturbo']:
    c=Image.open(f'{S}/voiture-{f}.png').convert('RGBA'); cars[f]=c; c.resize((400,800),Image.LANCZOS).save(f'{O}/voiture-{f}.webp',quality=86,method=6)
def poser(a,l):
    a=a.convert('RGBA')
    for f,x,y in l:
        c=cars[f].resize((round(2.6*U),round(5.2*U)),Image.LANCZOS)
        a.alpha_composite(c,(round((x+4-1.3)*U),round((y+3-2.6)*U)))
    return a.convert('RGB')
L=[('super5',10,15.1),('205',15.5,15.1),('2cv',4.1,14.75),('4l',21,15.1),('golf',25.55,14.9)]
ap=poser(im['lumiere'],L)
ap.resize((1440,900),Image.LANCZOS).save(f'{O}/apercu.webp',quality=80,method=6)
def crop(a,x,y,w,h): return a.crop(tuple(round(v*U) for v in (x+4,y+3,x+4+w,y+3+h)))
crop(ap,6.4,11.4,13,7.3).resize((1000,562),Image.LANCZOS).save(f'{O}/poste.webp',quality=82,method=6)
Z=dict(planning=(.6,.6,9.4,7),direction=(10,.6,18.2,7),facturation=(18.8,.6,26.2,7),equipe=(26.8,.6,39.4,7),atelier=(.6,7.6,28.2,21.4),pieces=(28.8,7.6,39.4,11.9),conformite=(28.8,12.5,39.4,16.5),clients=(28.8,17.1,39.4,21.4))
for k,(a,b,c,d) in Z.items():
    src=f'{S}/salle-{k}.png'
    if os.path.exists(src):
        s=Image.open(src).convert('RGB')
        if k=='atelier': pass
        s.save(f'{O}/salle-{k}.webp',quality=80,method=6); print(k,s.size)
    w=c-a; h=w*0.36; y=(b+d)/2-h/2
    if k=='atelier': y=11.6
    crop(ap,a,max(b,y),w,min(h,d-b)).resize((1100,round(1100*min(h,d-b)/w)),Image.LANCZOS).save(f'{O}/bandeau-{k}.webp',quality=80,method=6)
