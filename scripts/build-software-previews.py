"""Render individually art-directed software trailers.

Requires Pillow, NumPy and ffmpeg with libx264. Set FFMPEG to override PATH.
Fresh local app and Webots captures are in assets/software-previews/captures.
The routing visualization is illustrative, built from the portfolio's lab evidence.
Run with --project KEY to render just one trailer.
"""
from pathlib import Path
from functools import lru_cache
import argparse
import math
import os
import random
import shutil
import subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter

ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'assets/software-previews'
CAP=OUT/'captures'
W,H,S,FPS,SECONDS=1600,900,1.25,24,12
KEYS=['parcel-guard','deer-survey','picknic','photo-diary','playtestiq','routing-lab']
WHITE='#f4f5ee'

def ease(x):
    x=max(0,min(1,x));return x*x*(3-2*x)
def ramp(t,a,b): return ease((t-a)/(b-a))
def rgb(c): return tuple(bytes.fromhex(c.lstrip('#')))
def mix(a,b,p): return tuple(round(x+(y-x)*p) for x,y in zip(rgb(a),rgb(b)))
def sc(v): return round(v*S)
def coords(v): return tuple(sc(x) for x in v)

@lru_cache(None)
def font(n,b=False,mono=False):
    candidates=([('/System/Library/Fonts/Menlo.ttc',0),('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',0)]
      if mono else [('/System/Library/Fonts/HelveticaNeue.ttc',1 if b else 0),
      ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if b else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',0)])
    for p,i in candidates:
        try:return ImageFont.truetype(p,sc(n),index=i)
        except OSError:pass
    return ImageFont.load_default(size=sc(n))

class Art:
    def __init__(self,im): self.im=im;self.d=ImageDraw.Draw(im)
    def line(self,pts,c,w=1):
        self.d.line([coords(p) for p in pts],fill=c,width=max(1,sc(w)),joint='curve')
    def poly(self,pts,c,outline=None):
        self.d.polygon([coords(p) for p in pts],fill=c,outline=outline)
    def box(self,box,c,outline=None,r=0,w=1):
        self.d.rounded_rectangle(coords(box),radius=sc(r),fill=c,outline=outline,width=max(1,sc(w)))
    def ellipse(self,box,c=None,outline=None,w=1):
        self.d.ellipse(coords(box),fill=c,outline=outline,width=max(1,sc(w)))
    def text(self,x,y,s,n,c,b=False,mono=False,anchor='lt'):
        self.d.text(coords((x,y)),s,font=font(n,b,mono),fill=c,anchor=anchor)

@lru_cache(None)
def backdrop(top,bottom,glow=None):
    y,x=np.mgrid[0:H,0:W].astype(np.float32)
    p=(y/H*.75+x/W*.25)[...,None]
    a=np.array(rgb(top));b=np.array(rgb(bottom))
    data=a*(1-p)+b*p
    if glow:
        gx,gy,col=glow
        g=np.exp(-(((x/W-gx)/.44)**2+((y/H-gy)/.65)**2)*2)[...,None]*.55
        data=data*(1-g)+np.array(rgb(col))*g
    noise=np.random.default_rng(8).normal(0,1.05,(H,W,1))
    return Image.fromarray(np.uint8(np.clip(data+noise,0,255)))

@lru_cache(None)
def glow_sprite(c):
    size=100
    yy,xx=np.mgrid[-size:size,-size:size]
    alpha=np.uint8(np.clip(np.exp(-(xx*xx+yy*yy)/(size*.35)**2)*180,0,255))
    arr=np.empty((size*2,size*2,4),dtype=np.uint8)
    arr[:,:,:3]=rgb(c);arr[:,:,3]=alpha
    return Image.fromarray(arr)

def glow(im,x,y,c,size=70):
    g=glow_sprite(c).resize((sc(size*2),sc(size*2)),Image.Resampling.BILINEAR)
    im.paste(g,(sc(x-size),sc(y-size)),g)

def picture(path):
    return cached_picture(str(path))
@lru_cache(None)
def cached_picture(path):
    return Image.open(ROOT/path).convert('RGB')

def window(im,source,box,r=16,angle=0,fit=True):
    if source is None:return
    x,y,w,h=box;size=(max(2,sc(w)),max(2,sc(h)))
    src=ImageOps.fit(source,size,Image.Resampling.LANCZOS) if fit else ImageOps.contain(source,size,Image.Resampling.LANCZOS)
    layer=Image.new('RGBA',size,(20,25,30,255))
    layer.paste(src,((size[0]-src.width)//2,(size[1]-src.height)//2))
    mask=Image.new('L',size)
    ImageDraw.Draw(mask).rounded_rectangle((0,0,size[0]-1,size[1]-1),radius=sc(r),fill=255)
    layer.putalpha(mask)
    if angle:
        layer=layer.rotate(angle,Image.Resampling.BICUBIC,expand=True)
    im.paste(layer,(sc(x+w/2)-layer.width//2,sc(y+h/2)-layer.height//2),layer)

def tag(a,x,y,s,c,fg=WHITE):
    width=font(13,False,True).getlength(s)/S+24
    a.box((x,y,x+width,y+29),'#202b35',c,6)
    a.text(x+12,y+8,s,13,fg,False,True)

def headline(a,x,y,title,sub,c,light=False):
    a.text(x,y,title,54,'#202421' if light else WHITE,True)
    a.text(x,y+67,sub,20,'#526158' if light else '#a6b6be')

from PIL import ImageEnhance, ImageChops

def soften_edge(im, x, y, w, h, radius=14, border=None):
    if border:
        a=Art(im)
        a.box((x-2,y-2,x+w+2,y+h+2),border,None,radius+2)

def frame_image(im, src, x, y, w, h, zoom=1, center=(.5,.5), radius=12, border='#718997', grade=1):
    if src is None or w<2 or h<2:return
    # Keep the source aspect ratio and crop only the requested viewport.
    sw,sh=src.size
    aspect=w/h
    cw=min(sw,sh*aspect)/zoom;ch=cw/aspect
    cx=max(cw/2,min(sw-cw/2,sw*center[0]))
    cy=max(ch/2,min(sh-ch/2,sh*center[1]))
    crop=src.crop((round(cx-cw/2),round(cy-ch/2),round(cx+cw/2),round(cy+ch/2)))
    crop= crop.resize((sc(w),sc(h)),Image.Resampling.LANCZOS)
    if grade!=1:crop=ImageEnhance.Color(crop).enhance(grade)
    soften_edge(im,x,y,w,h,radius,border)
    window(im,crop,(x,y,w,h),radius,0,True)

def reticle(a,x,y,r,c):
    a.ellipse((x-r,y-r,x+r,y+r),None,c,1)
    a.line([(x-r-8,y),(x-r+8,y)],c,1)
    a.line([(x+r-8,y),(x+r+8,y)],c,1)
    a.line([(x,y-r-8),(x,y-r+8)],c,1)
    a.line([(x,y+r-8),(x,y+r+8)],c,1)

def corners(a,x,y,w,h,c,L=20):
    for xx,yy,sx,sy in [(x,y,1,1),(x+w,y,-1,1),(x,y+h,1,-1),(x+w,y+h,-1,-1)]:
        a.line([(xx,yy+sy*L),(xx,yy),(xx+sx*L,yy)],c,2)

def parcel(t,video):
    im=backdrop('#13242e','#0d1621',(.75,.4,'#26485a')).copy();a=Art(im)
    for i in range(-10,22):
        a.line([(680+i*27,435),(680+i*94,740)],'#284050')
    for j in range(12):
        yy=435+(j/11)**1.8*285;a.line([(0,yy),(1280,yy)],'#284050')
    # The live model is the hero. Drafting marks follow its frame.
    x=440+25*(1-ramp(t,0,1.4));y=130;w=780;h=439
    frame_image(im,video,x,y,w,h,1.02+.045*ramp(t,0,10),(.5,.5),10,'#7195a8',.78)
    a=Art(im);corners(a,x-10,y-10,w+20,h+20,'#8fdccd',24)
    # Animated optical sweep remains outside the model viewport.
    pos=x+(t*.14%1)*w
    a.line([(pos,y-17),(pos,y-7)],'#9de7d6',2)
    a.text(54,54,'FIELD SYSTEMS  /  01',15,'#91dbcb',False,True)
    a.text(50,188,'Parcel',76,WHITE,True)
    a.text(50,264,'Guard',76,WHITE,True)
    a.line([(54,357),(128,357)],'#84dec9',3)
    a.text(54,385,'Secure delivery',23,'#bdd3d8')
    a.text(54,415,'workflow',23,'#bdd3d8')
    step=min(3,int(t/3))
    labels=['ACCESS','DOOR OPEN','PLACEMENT','LOCK VERIFY']
    a.text(440,600,'WEBOTS  /  RECORDED SIMULATION',14,'#9cbbca',False,True)
    for i,label in enumerate(labels):
        xx=55+i*294
        a.line([(xx,654),(xx+245,654)],'#36505e',2)
        if i<=step:a.line([(xx,654),(xx+245,654)],'#78dcc7',2)
        a.text(xx,666,f'0{i+1}  {label}',14,'#a4c8cc' if i<=step else '#68828f',False,True)
    return im

def deer(t,video):
    im=backdrop('#142e30','#14232a',(.6,.3,'#326259')).copy();a=Art(im)
    for j in range(28):
        pts=[(x,15+j*28+28*math.sin(x/105+j*.2)+13*math.sin(x/47+j*.3)) for x in range(-20,1310,14)]
        a.line(pts,'#36534c' if j%4==0 else '#29423e',1)
    # Known project frame supplies the herd view. The thermal insert is a fresh simulation recording.
    herd=picture('assets/deer-population-monitoring/herd-detection.jpg')
    x,y,w,h=205,95,870,490
    frame_image(im,herd,x,y,w,h,1+.055*ramp(t,0,10),(.5,.55),3,'#93b89b',.88)
    a=Art(im);corners(a,x-8,y-8,w+16,h+16,'#a7e6b5',24)
    # Brackets mark visible animals in the supplied herd frame.
    for u,v in [(.125,.66),(.50,.60),(.67,.65),(.57,.91),(.95,.76)]:
        xx=x+u*w;yy=y+v*h
        corners(a,xx-13,yy-10,26,20,'#bce8a1',6)
    a.text(48,38,'DEER POPULATION MONITORING',24,WHITE,True)
    a.text(1098,122,'RGB',17,'#b9e6be',False,True)
    a.text(1098,150,'SURVEY',13,'#9fc6b5',False,True)
    for i in range(9):
        yy=197+i*25;a.line([(1100,yy),(1118+(i%3)*12,yy)],'#76a88e',2)
    if video and t>5.8:
        p=ramp(t,5.8,6.7)*(1-ramp(t,10.6,11.5))
        if p>.02:
            ww=260*p;hh=146*p
            frame_image(im,video,958,400,ww,hh,1,(.5,.5),5,'#b9a4df',1)
            a=Art(im)
            a.text(960,555,'THERMAL / WEBOTS',12,'#ddc9ed',False,True)
    a.text(55,625,'CATALINA ISLAND  /  SENSOR STUDY',15,'#afd6b7',False,True)
    a.line([(55,657),(1220,657)],'#517468',1)
    a.line([(55,657),(55+1165*t/12,657)],'#a9e6b0',3)
    return im

@lru_cache(None)
def food_layers():
    # Shaded, grain-textured ingredient plates, rendered independently for the exploded animation.
    size=(440,165);ww,hh=size
    yy,xx=np.mgrid[0:hh,0:ww].astype(float)
    rng=np.random.default_rng(42)
    nx=(xx-ww/2)/(ww*.48)
    ny=(yy-hh*.52)/(hh*.42)
    noise=rng.normal(0,1,(hh,ww))
    layers=[]
    for kind,base in [('bottom',(177,94,42)),('patty',(100,52,35)),('lettuce',(80,130,50)),
                      ('tomato',(202,60,37)),('cheese',(244,174,49)),('top',(220,141,58))]:
        wave=(.04*np.sin(xx/12)+.025*np.sin(xx/5)) if kind=='lettuce' else .012*np.sin(xx/13)
        ny2=ny+wave
        rr=nx*nx+ny2*ny2
        mask=rr<1
        dome=np.sqrt(np.maximum(0,1-rr))
        light=np.clip(.66+.23*dome-.19*nx-.17*ny2+noise*(.055 if kind=='patty' else .025),.25,1.25)
        if kind=='patty':light+=.055*np.sin(xx*1.8+np.sin(yy*.8))*np.cos(yy*1.3)
        if kind=='lettuce':light+=.08*np.sin(xx/5+yy/9)
        if kind in ('top','bottom'):light+=.025*np.sin(xx*.7+yy*.45)
        arr=np.zeros((hh,ww,4),dtype=np.uint8)
        arr[:,:,:3]=np.uint8(np.clip(np.array(base)[None,None,:]*light[:,:,None],0,255))
        arr[:,:,3]=np.uint8(mask)*255
        layer=Image.fromarray(arr)
        if kind=='top':
            d=ImageDraw.Draw(layer)
            for i in range(55):
                r=math.sqrt(rng.random())*.82;theta=rng.random()*math.tau
                x=ww/2+r*ww*.46*math.cos(theta);y=hh*.5+r*hh*.38*math.sin(theta)
                d.line((x-3,y+1,x+3,y-1),fill=(248,213,146,255),width=2)
        layers.append(layer)
    return layers

def picknic(t,video):
    im=backdrop('#f7e6cc','#e5b38a',(.25,.3,'#fff3da')).copy();a=Art(im)
    # Cookbook registration circles and fine radial rules.
    cx,cy=360,378
    for r in (205,220,233):
        a.ellipse((cx-r,cy-r*.6,cx+r,cy+r*.6),None,'#c99b75',1)
    for i in range(36):
        ang=i*math.tau/36+t*.035
        a.line([(cx+225*math.cos(ang),cy+136*math.sin(ang)),
                (cx+232*math.cos(ang),cy+141*math.sin(ang))],'#a77b56',1)
    spread=.35+.65*math.sin(math.pi*min(1,t/10))**2
    layers=food_layers()
    for i,layer in enumerate(layers):
        xx=sc(cx)-sc(320)//2
        yy=sc(460-i*(29+spread*19)-45)
        part=layer.resize((sc(320),sc(120)),Image.Resampling.LANCZOS)
        im.paste(part,(xx,yy),part)
    a=Art(im)
    a.text(54,48,'Picknic',62,'#50331f',True)
    a.text(57,121,'A meal, made yours.',22,'#785038')
    a.text(56,642,'01 / CHOOSE     02 / CUSTOMIZE     03 / REVIEW',14,'#68462e',False,True)
    # Full application view, with a gentle push toward the interaction.
    if video and t>1.4:
        p=ramp(t,1.4,2.4)
        xx=735+70*(1-p);yy=140
        frame_image(im,video,xx,yy,475,330,1+.03*ramp(t,2,10),(.5,.42),10,'#9f7957',.92)
        a=Art(im)
        a.text(738,498,'PICKNIC  /  LOCAL APP',14,'#68462e',False,True)
        a.line([(739,525),(1207,525)],'#b58a66')
        a.text(738,547,'Order review + dietary context',18,'#68462e')
    return im

def photo(t,video):
    im=backdrop('#e7d4b3','#b99a75',(.35,.3,'#f7e8cc')).copy();a=Art(im)
    for i in range(22):
        x=i*72-70;a.line([(x,0),(x-135,720)],'#bea582',1)
    for i in range(16):
        y=i*53;a.line([(0,y),(1280,y+35)],'#c3a986',1)
    route=[(70,500),(225,390),(420,475),(660,310),(850,355),(1125,180)]
    a.line(route,'#97704e',2)
    for x,y in route:a.ellipse((x-4,y-4,x+4,y+4),'#976b48')
    src=picture('assets/photo-diary/photo-diary-rebuild-list.jpg')
    sw,sh=src.size
    crops=[(190,345,645,690),(680,345,1120,690),(1150,345,1590,690)]
    for i,box in enumerate(crops):
        crop=src.crop(tuple(round(v*(sw/1800 if k%2==0 else sh/992)) for k,v in enumerate(box)))
        mount=Image.new('RGB',(sc(318),sc(250)),'#f5e8d1')
        mount.paste(ImageOps.fit(crop,(sc(290),sc(200)),Image.Resampling.LANCZOS),(sc(14),sc(12)))
        ImageDraw.Draw(mount).text(coords((15,224)),f'FRAME 0{i+1}',font=font(13,False,True),fill='#71543c')
        p=ramp(t,i*.35,i*.35+.8)
        mount=mount.rotate((-7,4,-4)[i]+math.sin(t*.45+i)*1.1,Image.Resampling.BICUBIC,expand=True)
        im.paste(mount,(sc(90+i*330),sc(230+(i%2)*65+45*(1-p))))
    a=Art(im);a.text(57,45,'Photo Diary',58,'#46341e',True)
    a.text(60,112,'A map of memories',23,'#6e5438')
    if video and t>3:
        p=ramp(t,3,4.2)*(1-ramp(t,9.7,10.8))
        if p>.01:
            xx=420+270*(1-p);yy=125+25*(1-p)
            frame_image(im,video,xx,yy,720*p,460*p,1,(.5,.5),8,'#765b40',.94)
            a=Art(im)
    a.text(59,656,'ARCHIVE  /  PLACES  /  ENTRIES',14,'#644c35',False,True)
    return im

def playtest(t,video):
    im=backdrop('#191432','#101326',(.52,.5,'#3b2862')).copy();a=Art(im)
    for j in range(18):
        pts=[(x,390+(j-8.5)*16+54*math.sin(x/165+j*.19+t*.8)) for x in range(0,1281,12)]
        a.line(pts,'#382953',1)
        for k in range(4):
            x=(k*310+t*(55+j*2)+j*27)%1300
            y=390+(j-8.5)*16+54*math.sin(x/165+j*.19+t*.8)
            a.ellipse((x-2,y-2,x+2,y+2),'#ac93ff' if j%3 else '#63dbcf')
    a.text(640,38,'PlaytestIQ',54,WHITE,True,False,'mt')
    a.text(640,100,'From events to insight',20,'#c1b1f1',False,False,'mt')
    if video:
        p=.96+.04*ramp(t,0,9)
        frame_image(im,video,640-380*p,145,760*p,456*p,1,(.5,.5),12,'#9d85ea',.9)
        a=Art(im);corners(a,640-390*p,135,780*p,476*p,'#a98cf3',18)
    a.text(60,637,'EVENT STREAM',14,'#b9a5fa',False,True)
    a.text(1220,637,'DASHBOARD / LOCAL RUN',14,'#b9a5fa',False,True,'rt')
    for i in range(30):
        xx=60+i*40
        a.line([(xx,673),(xx+24*(.5+.5*math.sin(t*2+i*.3)),673)],'#8c70d8',2)
    return im

def routing(t,video):
    im=backdrop('#121c35','#101426',(.55,.55,'#283f70')).copy();a=Art(im)
    for i in range(-12,20):
        a.line([(640+i*25,310),(640+i*100,740)],'#273a5d')
    for j in range(14):
        yy=310+(j/13)**1.7*420;a.line([(0,yy),(1280,yy)],'#273a5d')
    nodes=[(145,420),(355,245),(480,475),(655,285),(850,435),(1115,260)]
    edges=[(0,1),(0,2),(1,2),(1,3),(2,3),(2,4),(3,4),(3,5),(4,5)]
    for i,(u,v) in enumerate(edges):
        x,y=nodes[u];xx,yy=nodes[v]
        a.line([(x,y),(xx,yy)],'#4b6387',2)
    route=[0,2,4,5]
    for k in range(5):
        v=(t*.44+k*.6)%3;seg=int(v);p=v-seg
        x=nodes[route[seg]][0]*(1-p)+nodes[route[seg+1]][0]*p
        y=nodes[route[seg]][1]*(1-p)+nodes[route[seg+1]][1]*p
        glow(im,x,y,'#5cc8ff',32);a=Art(im)
        a.ellipse((x-4,y-4,x+4,y+4),'#c6f4ff')
    for i,(x,y) in enumerate(nodes):
        r=24+3*math.sin(t*2+i)
        a.ellipse((x-r,y-r,x+r,y+r),None,'#537eab',1)
        a.ellipse((x-16,y-16,x+16,y+16),'#183554','#79caff',2)
        a.text(x,y,str(i+1),15,WHITE,True,False,'mm')
    a.text(58,43,'Reliable Routing Lab',52,WHITE,True)
    a.text(60,108,'LINK-STATE  /  NEXT HOP  /  ACK',17,'#9bc9e9',False,True)
    if t>6:
        p=ramp(t,6,7)*(1-ramp(t,10.5,11.5))
        src=picture('assets/web-server-client/routing-lab-cover.jpg').crop((320,100,1700,650))
        if p>.01:frame_image(im,src,72,172,570*p,230*p,1,(.5,.5),8,'#7394b9',.9)
    a=Art(im);a.text(60,652,'ILLUSTRATIVE TOPOLOGY  /  SOURCE EVIDENCE',14,'#a2bfdc',False,True)
    return im

# Shot changes use a short optical dissolve. Each project has its own edit rhythm.
@lru_cache(None)
def shade(kind):
    y,x=np.mgrid[0:H,0:W].astype(float);x/=W;y/=H
    if kind=='left':
        alpha=np.clip((.54-x)/.38,0,1)*.88
        color=(12,24,34)
    elif kind=='bottom':
        alpha=np.clip((y-.53)/.38,0,1)*.8
        color=(26,20,38)
    else:
        alpha=np.clip((.27-y)/.27,0,1)*.64
        color=(18,22,32)
    a=np.empty((H,W,4),dtype=np.uint8);a[:,:,:3]=color;a[:,:,3]=np.uint8(alpha*255)
    return Image.fromarray(a)

def grade_shade(im,kind):
    overlay=shade(kind);im.paste(overlay,(0,0),overlay)

def full_frame(src,zoom=1,center=(.5,.5),saturation=1):
    sw,sh=src.size;aspect=W/H
    cw=min(sw,sh*aspect)/zoom;ch=cw/aspect
    cx=max(cw/2,min(sw-cw/2,sw*center[0]));cy=max(ch/2,min(sh-ch/2,sh*center[1]))
    im=src.crop((round(cx-cw/2),round(cy-ch/2),round(cx+cw/2),round(cy+ch/2))).resize((W,H),Image.Resampling.LANCZOS)
    return ImageEnhance.Color(im).enhance(saturation) if saturation!=1 else im

def dissolve(base,shot,p):
    if p<=0:return base
    if p>=1:return shot
    return Image.blend(base,shot,p)

parcel_base=parcel
def parcel(t,video):
    base=parcel_base(t,video)
    p=ramp(t,3.1,3.7)*(1-ramp(t,9.7,10.4))
    if not video or p<=0:return base
    shot=full_frame(video,1.015+.08*ramp(t,3.4,9.8),(.52,.5),.74)
    grade_shade(shot,'left');a=Art(shot)
    a.text(52,58,'PARCEL GUARD',15,'#a3f2df',False,True)
    label='Door opens' if t<6 else 'Parcel placed' if t<9 else 'Lock verification'
    a.text(48,500,label,48,WHITE,True)
    a.text(53,564,'Recorded Webots workflow',19,'#c1dbdf')
    # A moving measurement ruler at the frame edge.
    for i in range(24):
        yy=105+i*20
        a.line([(1238,yy),(1250 if i%4==0 else 1245,yy)],'#a9d9d8',1)
    yy=105+(t*.21%1)*460
    a.line([(1232,yy),(1257,yy)],'#b0f2d5',3)
    a.line([(54,641),(1220,641)],'#719a9e',1)
    a.line([(54,641),(54+1166*t/12,641)],'#a1e8d0',3)
    return dissolve(base,shot,p)

deer_base=deer
def deer(t,video):
    base=deer_base(t,video)
    p=ramp(t,2.5,3.2)*(1-ramp(t,8.4,9.2))
    if p<=0:return base
    src=picture('assets/deer-population-monitoring/herd-detection.jpg')
    shot=full_frame(src,1.03+.13*ramp(t,2.5,9),(.51,.62),.87)
    grade_shade(shot,'top');a=Art(shot)
    a.text(54,43,'CATALINA ISLAND',17,WHITE,False,True)
    a.text(53,77,'Aerial survey',38,WHITE,True)
    # Optical field marks track the source image's visible deer.
    zoom=1.03+.13*ramp(t,2.5,9)
    sw,sh=src.size;cw=min(sw,sh*W/H)/zoom;ch=cw/(W/H)
    cx=max(cw/2,min(sw-cw/2,sw*.51));cy=max(ch/2,min(sh-ch/2,sh*.62))
    for ux,uy in [(120,352),(480,332),(642,352),(546,496),(911,412)]:
        xx=((ux-(cx-cw/2))/cw)*1280;yy=((uy-(cy-ch/2))/ch)*720
        if 20<xx<1260 and 20<yy<700:corners(a,xx-16,yy-12,32,24,'#d4f7ae',7)
    a.text(55,658,'PROJECT FRAME  /  RGB',14,WHITE,False,True)
    return dissolve(base,shot,p)

picknic_base=picknic
def picknic(t,video):
    base=picknic_base(t,video)
    p=ramp(t,3.2,3.9)*(1-ramp(t,8.6,9.3))
    if not video or p<=0:return base
    shot=backdrop('#f2ddbd','#d69a70',(.65,.35,'#fff1d8')).copy()
    a=Art(shot)
    # A recipe-card margin gives the interface room to breathe.
    a.text(52,46,'PICKNIC',16,'#674329',False,True)
    a.text(50,90,'Make it yours.',47,'#4b3020',True)
    a.line([(53,153),(318,153)],'#936744',2)
    a.text(53,188,'Customize',25,'#70492f',True)
    a.text(53,225,'Review the order',20,'#70492f')
    a.text(53,260,'Create a ticket',20,'#70492f')
    for i in range(8):
        r=95+i*18
        a.ellipse((180-r,510-r*.55,180+r,510+r*.55),None,'#c08f68',1)
    # Preserve the full captured UI instead of cropping the controls.
    z=.97+.03*ramp(t,3.5,8.5)
    frame_image(shot,video,370,45,850*z,590*z,1,(.5,.5),12,'#906747',1)
    a=Art(shot);a.text(372,655,'LOCAL APPLICATION  /  ORDER FLOW',14,'#674329',False,True)
    return dissolve(base,shot,p)

photo_base=photo
def photo(t,video):
    base=photo_base(t,video)
    p=ramp(t,3.7,4.5)*(1-ramp(t,9.5,10.3))
    if not video or p<=0:return base
    shot=backdrop('#ecdbbf','#bda07e',(.75,.2,'#f6e7cc')).copy()
    a=Art(shot)
    for i in range(14):
        a.line([(i*100-40,0),(i*100-140,720)],'#c5ad8c',1)
    a.text(50,50,'PHOTO',47,'#493421',True)
    a.text(50,100,'DIARY',47,'#493421',True)
    a.line([(52,166),(200,166)],'#8a6948',2)
    a.text(54,191,'Places',22,'#6c5034')
    a.text(54,223,'and entries',22,'#6c5034')
    frame_image(shot,video,300,36,918,636,1,(.5,.5),10,'#745c42',1)
    a=Art(shot);a.text(300,685,'LOCAL APPLICATION  /  MAP + ARCHIVE',13,'#604a35',False,True)
    return dissolve(base,shot,p)

playtest_base=playtest
def playtest(t,video):
    base=playtest_base(t,video)
    p=ramp(t,2.7,3.4)*(1-ramp(t,9.8,10.5))
    if not video or p<=0:return base
    shot=backdrop('#15152d','#24163d',(.4,.4,'#51317a')).copy();a=Art(shot)
    for i in range(14):
        y=110+i*39
        a.line([(0,y),(1280,y)],'#382856',1)
        xx=(t*(70+i*4)+i*113)%1280
        a.line([(xx,y),(xx+20,y)],'#ac8af7',2)
    a.text(55,43,'PLAYTEST / IQ',16,'#c4aafa',False,True)
    a.text(1220,43,'ANALYTICS',16,'#c4aafa',False,True,'rt')
    frame_image(shot,video,186,92,910,600,1,(.5,.48),12,'#ae96f2',1)
    a=Art(shot)
    corners(a,176,82,930,620,'#c4a6ff',20)
    # Sample counts match the local seeded dashboard.
    a.text(65,330,'200',27,WHITE,True)
    a.text(65,367,'events',13,'#c4aafa',False,True)
    a.text(1120,330,'10',27,WHITE,True)
    a.text(1120,367,'players',13,'#c4aafa',False,True)
    result=dissolve(base,shot,p)
    q=ramp(t,6.25,6.8)*(1-ramp(t,9.25,9.8))
    if q>0:
        chart=backdrop('#191432','#101326',(.78,.5,'#452469')).copy();c=Art(chart)
        c.text(55,45,'PLAYTESTIQ / SAMPLE RUN',15,'#b8a4f5',False,True)
        c.text(52,83,'Top events',50,WHITE,True)
        c.text(55,151,'200 events  /  10 players',20,'#c6b9eb')
        events=[('player_died',38),('checkpoint_reached',37),('coin_collected',37),
                ('level_completed',32),('game_started',30),('level_started',26)]
        for i,(name,count) in enumerate(events):
            yy=225+i*69
            c.text(56,yy+9,name,17,'#e1d8f8',False,True)
            c.line([(360,yy+22),(1150,yy+22)],'#32294a',1)
            length=710*(count/40)*ramp(t,6.55+i*.10,7.55+i*.10)
            if length>1:
                c.box((360,yy+9,360+length,yy+35),'#8767e8' if i%2 else '#a58af7',None,5)
            c.text(1160,yy+10,str(count),19,WHITE,True)
        c.text(56,681,'COUNTS FROM THE LOCAL SEEDED DATABASE',13,'#b8a4f5',False,True)
        result=dissolve(result,chart,q)
    return result

routing_base=routing
def routing(t,video):
    base=routing_base(t,video)
    p=ramp(t,5.1,5.8)*(1-ramp(t,10,10.7))
    if p<=0:return base
    shot=backdrop('#111e36','#141329',(.6,.5,'#233f6c')).copy();a=Art(shot)
    a.text(55,43,'RELIABLE ROUTING LAB',17,'#a2cbe9',False,True)
    a.text(55,89,'Trace the packet.',42,WHITE,True)
    pts=[(135,425),(340,280),(495,490),(695,310),(860,480),(1100,305)]
    for i,j in [(0,1),(0,2),(1,2),(1,3),(2,3),(2,4),(3,4),(3,5),(4,5)]:
        a.line([pts[i],pts[j]],'#4b6485',2)
    route=[0,2,4,5]
    for k in range(4):
        q=(t*.56+k*.75)%3;seg=int(q);v=q-seg
        u=pts[route[seg]];w=pts[route[seg+1]]
        xx=u[0]*(1-v)+w[0]*v;yy=u[1]*(1-v)+w[1]*v
        glow(shot,xx,yy,'#69cfff',42);a=Art(shot)
        a.ellipse((xx-5,yy-5,xx+5,yy+5),'#d5f4ff')
    for i,(x,y) in enumerate(pts):
        a.ellipse((x-24,y-24,x+24,y+24),None,'#5380a8',1)
        a.ellipse((x-17,y-17,x+17,y+17),'#183554','#8bd9ff',2)
        a.text(x,y,str(i+1),15,WHITE,True,False,'mm')
    a.text(55,648,'ILLUSTRATIVE ROUTE  /  FORWARD + ACK',15,'#a2cbe9',False,True)
    result=dissolve(base,shot,p)
    q=ramp(t,7.15,7.8)*(1-ramp(t,10.4,11.1))
    if q>0:
        proof=backdrop('#101d31','#151527',(.7,.4,'#273b62')).copy();a=Art(proof)
        a.text(50,32,'ROUTING LAB / SOURCE EVIDENCE',15,'#a9cbea',False,True)
        src=picture('assets/web-server-client/routing-lab-cover.jpg')
        # Crop the actual code and terminal panes from the supplied screenshot.
        code=src.crop((235,88,1090,640))
        term=src.crop((1120,77,1775,490))
        frame_image(proof,code,50,89,735,475,1+.035*ramp(t,7.8,10.5),(.5,.48),8,'#587695',1)
        frame_image(proof,term,808,150,420,265,1,(.5,.5),8,'#587695',1)
        a=Art(proof)
        a.text(52,592,'C++ / connection handling',18,'#d3e5f4',False,True)
        a.text(810,445,'Terminal / netgraph',16,'#a9cbea',False,True)
        a.line([(52,649),(1224,649)],'#395675',1)
        a.line([(52,649),(52+1172*ramp(t,7.5,10.5),649)],'#74c9fa',3)
        result=dissolve(result,proof,q)
    return result

RENDER=dict(zip(KEYS,[parcel,deer,picknic,photo,playtest,routing]))

def decoder(ff,key):
    if key=='routing-lab':return None,None
    size=(960,540) if key in ('parcel-guard','deer-survey') else (960,666)
    w,h=size
    cmd=[ff,'-loglevel','error','-i',str(CAP/(key+'.mp4')),'-vf',
         f'fps={FPS},scale={w}:{h}:force_original_aspect_ratio=decrease,pad={w}:{h}:(ow-iw)/2:(oh-ih)/2',
         '-frames:v',str(FPS*SECONDS),'-f','rawvideo','-pix_fmt','rgb24','pipe:1']
    return subprocess.Popen(cmd,stdout=subprocess.PIPE),size

def render(ff,key):
    dec,size=decoder(ff,key)
    out=OUT/(key+'-trailer.mp4')
    enc=subprocess.Popen([ff,'-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
       '-s',f'{W}x{H}','-r',str(FPS),'-i','pipe:0','-an','-c:v','libx264','-preset','fast',
       '-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(out)],stdin=subprocess.PIPE)
    poster_at={'parcel-guard':5,'deer-survey':5,'picknic':5,'photo-diary':5,
               'playtestiq':5,'routing-lab':4}[key]
    last=None
    try:
        for n in range(FPS*SECONDS):
            if dec:
                raw=dec.stdout.read(size[0]*size[1]*3)
                if len(raw)==size[0]*size[1]*3:last=Image.frombytes('RGB',size,raw)
            im=RENDER[key](n/FPS,last)
            if n==round(poster_at*FPS):im.save(OUT/(key+'.webp'),quality=91,method=4)
            enc.stdin.write(im.tobytes())
    finally:
        enc.stdin.close()
        if dec:
            dec.stdout.close()
            dec.wait()
    if enc.wait():raise RuntimeError('Encoding failed')
    print(key,round(out.stat().st_size/1024),'KiB',flush=True)

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--project',choices=KEYS);args=p.parse_args()
    ff=os.environ.get('FFMPEG') or shutil.which('ffmpeg')
    if not ff:p.error('Set FFMPEG or install ffmpeg with libx264')
    for key in KEYS:
        if not args.project or key==args.project:render(ff,key)
