"""Paints flower pictures from nothing but numbers: no source image is read. Usage: paint.py OUT [name...]"""
import sys, numpy as np, cv2
S=2
def C(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (4,2,0)],np.float32)
TEAL=[C(x) for x in ('1c8398','0f6384','3fa3b4','07505f','69bccb')]; GREEN=[C(x) for x in ('1f6244','4a8a4a','8dac55','0d4a38','b3c988')]
SKY=[C(x) for x in ('a9cbe0','bcd8e6','8fb9cf','cfe0ea','9fc6cf')]; WARM=[C(x) for x in ('f2b45c','f0a052','f8d892','efa06a','f9e2b4')]
WHITE=[C(x) for x in ('ffffff','f3f4ee','e3edf3','fbf3df','cfe1ee')]; PINK=[C(x) for x in ('f4b3a0','e8c1c2','f5d4c6')]
class P:
    def __init__(s,w,h,seed): s.w,s.h=w*S,h*S; s.r=np.random.default_rng(seed); s.im=np.zeros((s.h,s.w,3),np.float32); s.ht=np.zeros((s.h,s.w),np.float32)
    def pick(s,p,j=9): return p[s.r.integers(len(p))]+s.r.normal(0,j,3)
    def ground(s,top,low,blobs):
        t=np.linspace(0,1,s.h)[:,None,None]; s.im[:]=top*(1-t)+low*t
        q=8; w,h=s.w//q,s.h//q; im=cv2.resize(s.im,(w,h)); yy,xx=np.mgrid[0:h,0:w].astype(np.float32)
        for n,pal,x0,x1,y0,y1,sz,a in blobs:
            for _ in range(n):
                cx,cy=s.r.uniform(x0,x1)*w,s.r.uniform(y0,y1)*h; rx=sz*w*s.r.uniform(.4,1.2); ry=rx*s.r.uniform(.9,2.4); th=s.r.uniform(-.6,.6)
                u=(xx-cx)*np.cos(th)+(yy-cy)*np.sin(th); v=-(xx-cx)*np.sin(th)+(yy-cy)*np.cos(th)
                m=np.exp(-((u/rx)**2+(v/ry)**2))[...,None]*a*s.r.uniform(.5,1); im=im*(1-m)+s.pick(pal,6)*m
        s.im=cv2.resize(im,(s.w,s.h),interpolation=cv2.INTER_CUBIC)
    def drag(s,ang,L,amt=.8):
        """Pulls the wet ground in one direction, with streaks of the brush."""
        n=s.r.normal(0,1,(s.h//4,s.w//4)).astype(np.float32); n=cv2.resize(n,(s.w,s.h))
        k=np.zeros((L,L),np.float32); c=L//2; d=np.array([np.cos(ang),np.sin(ang)])*c
        cv2.line(k,(int(c-d[0]),int(c-d[1])),(int(c+d[0]),int(c+d[1])),1,1); k/=k.sum()
        n=cv2.filter2D(n,-1,k); n/=n.std()+1e-6
        s.im=s.im*(1-amt)+cv2.filter2D(s.im,-1,k)*amt+n[...,None]*3.4; s.ht+=n*.35
    def curve(s,p0,p1,p2,n=26):
        t=np.linspace(0,1,n)[:,None]; return (1-t)**2*np.array(p0)+2*t*(1-t)*np.array(p1)+t*t*np.array(p2)
    def brush(s,pts,width,col,wet=.35,taper=(1,.1),dens=1.0,j=10):
        """One stroke: hairs beside each other, each with its own colour, mixed with what lies under it."""
        pts=np.asarray(pts,np.float32); d=np.gradient(pts,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-6; nrm=np.stack([-d[:,1],d[:,0]],1)
        prof=np.linspace(taper[0],taper[1],len(pts))[:,None]; hairs=max(1,int(width*dens/1.15))
        mid=pts[len(pts)//2].astype(int); under=s.im[np.clip(mid[1],0,s.h-1),np.clip(mid[0],0,s.w-1)].copy()
        for o in (s.r.permutation(hairs)/max(1,hairs-1)-.5 if hairs>1 else [0]):
            a=int(s.r.integers(0,max(1,len(pts)//6))); b=len(pts)-int(s.r.integers(0,max(1,len(pts)//4)))
            if b-a<2: continue
            q=pts[a:b]+nrm[a:b]*prof[a:b]*o*width; w=wet*s.r.uniform(.4,1.5); c=np.clip((col+s.r.normal(0,j))*(1-w)+under*w,0,255)
            c=c*(1-.12*(o+.5)); q=(q*8).astype(np.int32).reshape(-1,1,2); th=int(s.r.integers(1,3))
            cv2.polylines(s.im,[q],False,tuple(map(float,c)),th,cv2.LINE_AA,3); cv2.polylines(s.ht,[q],False,float(s.r.uniform(.3,1.6)),th,cv2.LINE_AA,3)
    def dab(s,x,y,L,W,ang,col,a=.8,dry=.5):
        """A dry, flat stroke of a wide brush: paint only where the canvas catches it."""
        x,y,L,W=x*s.w,y*s.h,L*s.h,W*s.h; R=int(L+W)+4; X0,Y0=int(x)-R,int(y)-R; a0,b0,a1,b1=max(X0,0),max(Y0,0),min(X0+2*R,s.w),min(Y0+2*R,s.h)
        if a1<=a0 or b1<=b0: return
        yy,xx=np.mgrid[b0:b1,a0:a1].astype(np.float32); u=(xx-x)*np.cos(ang)+(yy-y)*np.sin(ang); v=-(xx-x)*np.sin(ang)+(yy-y)*np.cos(ang); v=v+u*u/L*s.r.uniform(-.12,.12)
        hair=np.interp(v,np.linspace(-W,W,int(W*1.3)+4),s.r.random(int(W*1.3)+4)); gr=cv2.resize(s.r.random(((b1-b0)//3+1,(a1-a0)//3+1)).astype(np.float32),(a1-a0,b1-b0))
        t=(u+L)/(2*L); m=np.clip(1-np.abs(v/W)**4,0,1)*((t>0)&(t<1))*np.clip((hair*.7+gr*.6-dry*(.15+1.25*np.clip(t,0,1)))*4,0,1)*a
        s.im[b0:b1,a0:a1]=s.im[b0:b1,a0:a1]*(1-m[...,None])+(col+(hair[...,None]-.5)*26)*m[...,None]; s.ht[b0:b1,a0:a1]=np.maximum(s.ht[b0:b1,a0:a1]*(1-m),m*(hair+.4))
    def petal(s,p0,p1,W,col,heart,hot,a=.95,dry=.45):
        """A petal pressed on with a knife: warm where it starts, ragged and dry where the knife left."""
        p0,p1=np.asarray(p0),np.asarray(p1); d=p1-p0; L=float(np.hypot(*d)); 
        if L<3: return
        d/=L; R=int(L+W)+6; X0,Y0=int(p0[0])-R,int(p0[1])-R; a0,b0,a1,b1=max(X0,0),max(Y0,0),min(X0+2*R,s.w),min(Y0+2*R,s.h)
        if a1<=a0 or b1<=b0: return
        yy,xx=np.mgrid[b0:b1,a0:a1].astype(np.float32); u=(xx-p0[0])*d[0]+(yy-p0[1])*d[1]; v=-(xx-p0[0])*d[1]+(yy-p0[1])*d[0]; t=u/L; v=v+s.r.uniform(-.22,.22)*W*4*t*(1-t)
        prof=W*np.clip(.3+1.5*t-.75*t*t,.05,1.1); n=int(W/1.6)+4; hair=np.interp(v/np.maximum(prof,1),np.linspace(-1,1,n),s.r.random(n)); end=.86+.2*np.interp(v/np.maximum(prof,1),np.linspace(-1,1,n),s.r.random(n))-.16*np.abs(v/np.maximum(prof,1))**2
        gr=cv2.resize(s.r.random(((b1-b0)//4+1,(a1-a0)//4+1)).astype(np.float32),(a1-a0,b1-b0)); m=np.clip((1-np.abs(v/prof))*W/2.5,0,1)*np.clip((end-t)*14,0,1)*np.clip(t*8,0,1)*np.clip((hair*.8+gr*.5+.55-dry*2.1*np.clip(t-.25,0,1)**1.2)*4,0,1)*a
        g=np.clip(hot*(1.05-2.1*t)+(hair-.5)*.25*hot,0,1)[...,None]; c=col*(1-g)+heart*g+(hair[...,None]-.55)*30-np.clip(-v/prof,0,1)[...,None]*np.array([4,12,16],np.float32)
        s.im[b0:b1,a0:a1]=s.im[b0:b1,a0:a1]*(1-m[...,None])+np.clip(c,0,255)*m[...,None]; s.ht[b0:b1,a0:a1]=np.maximum(s.ht[b0:b1,a0:a1]*(1-m),m*(hair*1.5+.3))
    def sweep(s,ang,L,y0,amt=.85):
        """Drags the lower part along the wind while it is wet."""
        k=np.zeros((L,L),np.float32); c=L//2; d=np.array([np.cos(ang),np.sin(ang)])*c; cv2.line(k,(int(c-d[0]),int(c-d[1])),(int(c+d[0]),int(c+d[1])),1,1); k/=k.sum()
        m=np.clip((np.linspace(0,1,s.h)-y0)/.2,0,1)[:,None,None]*amt; s.im=s.im*(1-m)+cv2.filter2D(s.im,-1,k)*m
    def warp(s,amt):
        f=np.zeros((2,s.h,s.w),np.float32)
        for q,k in ((90,1.),(4,.16)):
            for i in (0,1): f[i]+=cv2.resize(s.r.normal(0,1,(s.h//q+2,s.w//q+2)).astype(np.float32),(s.w,s.h),interpolation=cv2.INTER_CUBIC)*k*amt*S
        yy,xx=np.mgrid[0:s.h,0:s.w].astype(np.float32); s.im=cv2.remap(s.im,xx+f[0],yy+f[1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT); s.ht=cv2.remap(s.ht,xx+f[0],yy+f[1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    def soft(s,k):
        k=k*S|1; s.im=cv2.GaussianBlur(s.im,(k,k),0); s.ht=cv2.GaussianBlur(s.ht,(k,k),0)
    def grass(s,n,x0,x1,y0,y1,L,lean,pals,width=(2,7),ears=0.,wet=.35):
        order=np.sort(s.r.uniform(y0,y1,n))
        for y in order:
            x=s.r.uniform(x0,x1)*s.w; Y=y*s.h; l=L*s.h*s.r.uniform(.45,1.15); a=lean+s.r.normal(0,.16); bend=s.r.uniform(.1,.55)*np.sign(lean or 1)
            p1=(x+np.sin(a)*l*.5,Y-np.cos(a)*l*.6); p2=(x+np.sin(a+bend)*l,Y-np.cos(a+bend)*l)
            pal=pals[s.r.choice(len(pals))]; c=s.pick(pal); pts=s.curve((x,Y),p1,p2); s.brush(pts,s.r.uniform(*width)*S/1.4,c,wet,(1,.15))
            if s.r.random()<ears:
                e=pts[-1]; dr=pts[-1]-pts[-5]; dr/=np.linalg.norm(dr)+1e-6
                for i in range(9):
                    b=e+dr*i*5*S; sd=1 if i%2 else -1; u=dr*9*S+np.array([-dr[1],dr[0]])*sd*5*S*(1-i/12)
                    s.brush([b,b+u*.6,b+u],3.2*S,s.pick(WARM[2:]+WHITE[3:4]),.15,(1,.3))
    def stem(s,x,y,bx,by,w=4.,pal=None):
        c=s.pick(pal or GREEN[:2]+TEAL[1:2]); m=((x+bx)/2+s.r.normal(0,30)*S,(y+by)/2); s.brush(s.curve((bx,by),m,(x,y+4*S),40),w*S,c*.8,.1,(1,.55))
    def flower(s,x,y,R,tilt=.6,rot=0.,petals=13,pal=WHITE,shade=SKY,core=WARM,ragged=.18,fluff=False,wet=.12):
        x*=s.w; y*=s.h; R*=s.h
        def at(a,r): u=np.array([np.cos(a)*r,np.sin(a)*r*tilt]); c,q=np.cos(rot),np.sin(rot); return np.array([x+u[0]*c-u[1]*q,y+u[0]*q+u[1]*c])
        def tip(a,r): q=at(a,r); q[1]+=R*.30*(r/R)**2*(np.sin(a)>-.2)+s.r.normal(0,R*.02); return q
        for ring,(f,pp,n,hot) in enumerate(((1.12,shade+pal[:1],1.,.35),(1.,pal,1.2,.95),(.74,pal,.8,1.),(.5,pal[:2]+core[2:3],.5,1.))):
            k=max(5,int(petals*n*(3.4 if fluff else 1))); order=sorted(range(k),key=lambda i:np.sin(2*np.pi*i/k+ring*.3)+s.r.normal(0,.35))
            for i in order:
                a=2*np.pi*i/k+s.r.normal(0,.16)+ring*.3; r=R*f*(1+s.r.normal(0,ragged*(.6 if fluff else 1))); W=R*(.10 if fluff else s.r.uniform(.15,.27))
                s.petal(at(a,R*.03),tip(a,r),W,np.clip(s.pick(pp,6)*(1.02-.10*(np.sin(a)>.3)*s.r.random()),0,255),s.pick(core[:2]+core[2:3],8),hot*s.r.uniform(.45,1),.7 if ring==0 else .96,.62 if ring==0 or fluff else .42)
        for i in range(90):
            a,r=s.r.uniform(0,6.28),abs(s.r.normal(0,.13))*R; p=at(a,r); dk=s.r.random()<.38; d=s.r.normal(0,R*.05,2)
            s.brush([p,p+d*.5,p+d],R*.05,(s.pick([C('5a3d1c'),GREEN[3],C('8a5a20')]) if dk else s.pick(core+core[:2])),.05,(1,.6))
    def bokeh(s,n,pal,x0,x1,y0,y1,r):
        for _ in range(n):
            x,y=s.r.uniform(x0,x1)*s.w,s.r.uniform(y0,y1)*s.h; R=r*s.h*s.r.uniform(.5,1.2); c=s.pick(pal)
            for _ in range(14):
                a=s.r.uniform(0,6.28); d=np.array([np.cos(a),np.sin(a)*.7])*R; p=np.array([x,y]); s.brush([p,p+d*.5,p+d],R*.5,c+s.r.normal(0,8,3),.35,(.6,.8))
    def finish(s,path):
        g=cv2.GaussianBlur(s.ht,(0,0),1.1); e=cv2.Sobel(g,cv2.CV_32F,1,0)+cv2.Sobel(g,cv2.CV_32F,0,1)
        im=s.im+np.clip(e*4.2,-20,20)[...,None]
        yy,xx=np.mgrid[0:s.h,0:s.w]; weave=(np.sin(xx*2*np.pi/6)+np.sin(yy*2*np.pi/6))*1.6+cv2.GaussianBlur(s.r.normal(0,1,(s.h,s.w)).astype(np.float32),(0,0),1.0)*4
        im=np.clip(im+weave[...,None],0,255)/255; l=im.mean(2,keepdims=True); im=l+(im-l)*1.02; im=np.clip(im,0,1); im=im+.34*(im*im*(3-2*im)-im)+.025; im=np.clip(im*255,0,255); im=cv2.resize(im,(s.w//S,s.h//S),interpolation=cv2.INTER_AREA).astype(np.uint8); cv2.imwrite(path,im)
def scene(seed,w=1200,h=800,flowers=(),lean=.45,ears=0.,warm=1.,low=TEAL,top='b4d0dc',grass=1.,streak=1.5,warmx=(.05,.95)):
    p=P(w,h,seed); p.ground(C(top),SKY[2],[(9,SKY,0,1,0,.6,.22,.8),(5,GREEN[2:3]+GREEN[4:],0,1,.0,.6,.10,.5),(3,TEAL[:3],0,1,0,.4,.10,.55),(10,low+TEAL[3:4],0,1,.74,1.05,.13,.95),(6,GREEN[:2]+GREEN[3:4],.1,1,.75,1.05,.09,.85),(int(7*warm),WARM,*warmx,.35,.85,.055,.75),(int(3*warm),PINK,*warmx,.3,.9,.05,.6)])
    p.drag(streak,61,.7); p.drag(streak+.5,31,.4)
    p.bokeh(int(6*warm),WARM+WHITE[3:4],*warmx,.4,.85,.05)
    for _ in range(int(46*grass)): p.dab(p.r.uniform(-.05,1.05),p.r.uniform(.72,1.05),p.r.uniform(.10,.26),p.r.uniform(.015,.05),-1.57+lean+p.r.normal(0,.3),p.pick([low,GREEN,WHITE,SKY][p.r.integers(4)]),.75,.45)
    p.grass(int(150*grass),-.1,1.05,.8,1.15,.42,lean,[low,GREEN,SKY],(4,13),wet=.3); p.soft(9); p.sweep(-1.57+lean*1.5,101,.4)
    p.grass(int(170*grass),-.1,1.05,.88,1.2,.46,lean,[low,GREEN,SKY,WHITE],(3,9),wet=.25); p.sweep(-1.57+lean*1.7,61,.45); p.soft(3)
    for f in flowers:
        if f.get('far'): 
            q={k:v for k,v in f.items() if k not in('far','bx')}; p.stem(f['x']*p.w,f['y']*p.h,f.get('bx',f['x']-.05)*p.w,1.05*p.h,3); p.flower(**q)
    p.sweep(-1.57+lean*1.7,31,.5,.7)
    for _ in range(int(60*grass)): p.dab(p.r.uniform(-.05,1.05),p.r.uniform(.8,1.1),p.r.uniform(.08,.2),p.r.uniform(.006,.022),-1.57+lean+p.r.normal(0,.28),p.pick([low,low,GREEN,WHITE,SKY][p.r.integers(5)]),.6,.62)
    p.sweep(-1.57+lean*1.6,41,.5,.7); p.warp(1.6)
    p.grass(int(120*grass),-.1,1.05,.95,1.25,.5,lean,[low,GREEN,WHITE,WARM[2:3]+GREEN[4:]],(1.5,5),ears,.25)
    for f in flowers:
        if not f.get('far'):
            q={k:v for k,v in f.items() if k!='bx'}; p.stem(f['x']*p.w,f['y']*p.h,f.get('bx',f['x']-.06)*p.w,1.05*p.h,4.5); p.flower(**q)
    p.grass(int(45*grass),-.1,1.05,1.0,1.25,.42,lean,[low,GREEN[:2],WHITE],(1.5,4),ears,.15)
    p.warp(1.0); return p
F=lambda x,y,R,**k:dict(x=x,y=y,R=R,**k)
W3=WHITE[3:4]; YEL=WARM[:1]+WARM[2:3]; CREAM=[C('fbe9bd'),C('fff6e0'),C('f6dca0'),C('ffffff')]; BLUSH=PINK+CREAM[1:2]; PALE=[C('8fc3cf'),C('a9d3da'),C('5f9fae'),C('c3dfe6')]
SC={
 'field':lambda:scene(11,flowers=[F(.80,.20,.085,petals=9,pal=YEL+W3,shade=WHITE),F(.93,.36,.075,petals=9,pal=WARM[:2]+PINK,shade=WHITE,tilt=.7),F(.68,.38,.07,petals=9,pal=WARM[:3],shade=WHITE),F(.86,.55,.055,far=1,pal=BLUSH,petals=9),F(.74,.60,.05,far=1,pal=YEL,petals=9)],lean=.3,grass=.75,warmx=(.05,.5),top='c0d9e4'),
 'daisies':lambda:scene(24,flowers=[F(.16,.42,.125,petals=13,bx=.24),F(.36,.24,.14,tilt=.58,petals=14,bx=.33),F(.55,.55,.085,tilt=.55,petals=12,bx=.48),F(.80,.62,.06,far=1,pal=CREAM)],lean=.25,grass=.8,warmx=(.45,.95)),
 'grass':lambda:scene(31,flowers=[],lean=.75,grass=1.6,ears=.10,low=PALE+TEAL[:3],streak=-.7,warmx=(.3,.9)),
 'blooms':lambda:scene(42,flowers=[F(.22,.62,.05,far=1,pal=YEL),F(.55,.55,.055,far=1,pal=WARM[:3])],lean=.6,grass=1.3,ears=.22,warm=1.6,top='a9c9dc'),
 'blossoms':lambda:scene(53,flowers=[F(.62,.22,.095,pal=WHITE,petals=8),F(.80,.14,.085,petals=8,pal=CREAM),F(.90,.36,.10,petals=8),F(.72,.46,.10,petals=8,pal=CREAM+PINK[2:]),F(.55,.52,.075,petals=8,pal=WHITE),F(.86,.64,.085,petals=8,pal=WHITE+PINK[2:]),F(.45,.32,.05,far=1,pal=YEL),F(.38,.66,.055,far=1,pal=WARM[:3])],lean=.35,grass=.7,warmx=(.1,.6),top='bcd3e4'),
 'blue':lambda:scene(64,flowers=[F(.14,.46,.11,petals=15,fluff=True),F(.36,.53,.085,petals=15,fluff=True),F(.62,.62,.05,far=1,pal=CREAM),F(.85,.60,.05,far=1,pal=YEL)],lean=.7,grass=1.2,low=[C('3f86bd'),C('2f6fa6')]+PALE[:2]+TEAL[:1],top='b3cde2'),
 'flowers':lambda:scene(75,flowers=[F(.16,.62,.075),F(.33,.44,.08,petals=12),F(.52,.60,.07),F(.66,.28,.085,petals=12),F(.80,.52,.09),F(.92,.22,.085,petals=12),F(.44,.72,.045,far=1),F(.74,.72,.05,far=1,pal=YEL),F(.25,.30,.04,far=1,pal=CREAM)],lean=.15,grass=1.1,low=TEAL[:1]+GREEN[1:3]+PALE[:2],top='b5cfd2',warm=1.4),
 'mist':lambda:scene(86,flowers=[F(.76,.27,.15,petals=17,fluff=True,tilt=.7),F(.33,.47,.095,petals=16,fluff=True),F(.60,.68,.07,pal=CREAM),F(.93,.55,.06,far=1,pal=PINK),F(.56,.86,.06,far=1,pal=PINK)],lean=.6,grass=1.0,low=PALE+TEAL[:1],top='adcbd3'),
 'pastel':lambda:scene(97,flowers=[F(.17,.52,.20,petals=18,fluff=True,tilt=.8,pal=WHITE+CREAM[:1]),F(.52,.40,.12,petals=17,fluff=True,tilt=.75),F(.74,.70,.09,petals=16,fluff=True)],lean=.55,grass=.9,top='bdcfe8',warm=1.5,warmx=(.1,.7)),
 'peonies':lambda:scene(108,flowers=[F(.20,.40,.115,petals=15,ragged=.12,pal=WHITE+PINK[2:],tilt=.75),F(.58,.32,.14,petals=16,ragged=.12,tilt=.75,shade=SKY+PALE[1:2]),F(.78,.52,.13,petals=16,ragged=.12,pal=CREAM+WHITE,tilt=.75)],lean=.3,grass=.55,low=TEAL+PALE[:2]+GREEN[:1],top='a5cbdc',warm=.7),
 'meadow':lambda:scene(119,896,896,flowers=[F(.30,.24,.12,pal=CREAM,petals=8,tilt=.75),F(.54,.15,.085,pal=CREAM,petals=8,tilt=.75),F(.86,.24,.11,pal=CREAM+WHITE,petals=8,tilt=.75),F(.50,.44,.10,pal=CREAM,petals=8,tilt=.75),F(.12,.46,.075,pal=CREAM+WHITE,petals=8),F(.68,.30,.05,far=1,pal=CREAM),F(.70,.55,.06,far=1,pal=PINK),F(.32,.62,.05,far=1,pal=PINK)],lean=.6,grass=1.1,low=GREEN+TEAL[:1],top='b2cfd0'),
 'green':lambda:scene(130,896,1344,flowers=[F(.66,.16,.05,pal=YEL+W3,petals=9),F(.30,.33,.058,pal=YEL,petals=9),F(.76,.29,.055,petals=10),F(.84,.47,.055,petals=10),F(.60,.42,.045,pal=PINK+WHITE,petals=9),F(.70,.62,.05,pal=WARM[:3],petals=9),F(.44,.55,.04,far=1,pal=PINK),F(.18,.55,.035,far=1,pal=WHITE)],lean=.12,grass=.9,low=TEAL+GREEN[:3],warm=1.6),
}
if __name__=='__main__':
    out=sys.argv[1]
    for n in sys.argv[2:] or SC: SC[n]().finish(f'{out}/{n}.png')
