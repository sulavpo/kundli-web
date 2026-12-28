((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={aMh:function aMh(){},b5a:function b5a(d){this.a=d},
byV(d,e,f,g,h,i){var x=A.bfv(),w=A.bfv(),v=A.bfv(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aoK(d,h,x,w,v,u,t,s)
x.aCt(g,e,f,i)
x.avF(D.kd)
return x},
bjU(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
bfv(){return new A.aTt()},
bGj(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bGk(r,s)
v&2&&B.G(d)
d[t]=r}},
bGk(d,e){var x,w=0
do{x=A.k9(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.k9(w,1)},
bp1(d){return d<256?$.bhK()[d]:$.bhK()[256+A.k9(d,7)]},
bfI(d,e,f,g,h){return new A.b2c(d,e,f,g,h)},
k9(d,e){if(d>=0)return C.d.DL(d,e)
else return C.d.DL(d,e)+C.d.l0(2,(~e>>>0)+65536&65535)},
yP:function yP(d,e){this.a=d
this.b=e},
aoK:function aoK(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=null
_.e=_.d=0
_.x=_.w=_.r=_.f=$
_.y=2
_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.k1=0
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=$
_.p4=f
_.R8=g
_.RG=h
_.rx=i
_.ry=j
_.x1=_.to=$
_.x2=k
_.aa=_.a7=_.Y=_.V=_.A=_.be=_.bp=_.y2=_.y1=_.xr=$},
lY:function lY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aTt:function aTt(){this.c=this.b=this.a=$},
b2c:function b2c(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8A:function a8A(){},
H9:function H9(d,e){this.a=d
this.b=e},
bdS(d,e,f,g){var x,w,v,u,t=new A.av3(e)
if(g==null)g=0
B.ed(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.cI(d))
u=J.hQ(C.v.gaH(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
av3:function av3(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
av4:function av4(){},
bCi(d,e){var x=e==null?32768:e
return new A.aAn(new Uint8Array(x),d)},
aAn:function aAn(d,e){this.b=0
this.c=d
this.a=e},
aAo:function aAo(){},
ei:function ei(d){this.a=-1
this.b=d},
mm:function mm(d,e){this.a=d
this.b=e},
An:function An(d){this.a=d},
byb(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.Ao(x)},
Ao:function Ao(d){this.a=d},
Ap:function Ap(d){this.a=d},
Aq:function Aq(d){this.a=d},
Ar:function Ar(d){this.a=d},
As:function As(d){this.a=d},
Au:function Au(d,e){this.a=d
this.b=e},
Av:function Av(d){this.a=d},
Aw:function Aw(d,e){this.a=d
this.b=e},
Ax:function Ax(d){this.a=d},
Ay:function Ay(d,e){this.a=d
this.b=e},
vK:function vK(d){this.a=d},
anR:function anR(d){this.a=d},
Wt:function Wt(d){this.a=d},
G4(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=D.Iq.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+C.d.bS(B.bF(d),1)
case 7:return d*10922+C.d.bS(B.bF(d),1)
case 8:return d*715827882+C.d.bS(B.bF(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bS(B.bF(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+C.d.bS(B.bF(d),1)
case 7:return d*2184+C.d.bS(B.bF(d),1)
case 8:return d*143165576+C.d.bS(B.bF(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bS(B.bF(d),6)
case 2:return C.d.bS(B.bF(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return C.d.bS(B.bF(d),1)
case 7:return d*128+C.d.bS(B.bF(d),1)
case 8:return d*8421504+C.d.bS(B.bF(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bS(B.bF(d),14)
case 2:return C.d.bS(B.bF(d),12)
case 3:return C.d.bS(B.bF(d),8)
case 4:return d
case 5:return d*65537
case 6:return C.d.bS(B.bF(d),9)
case 7:return C.d.bS(B.bF(d),1)
case 8:return d*32768+C.d.bS(B.bF(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bS(B.bF(d),30)
case 2:return C.d.bS(B.bF(d),28)
case 3:return C.d.bS(B.bF(d),24)
case 4:return C.d.bS(B.bF(d),16)
case 5:return d
case 6:return C.d.bS(B.bF(d),25)
case 7:return C.d.bS(B.bF(d),17)
case 8:return C.d.bS(B.bF(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bS(B.bF(d),5)
case 2:return d<=0?0:C.d.bS(B.bF(d),3)
case 3:return d<=0?0:d*2+C.d.bS(B.bF(d),6)
case 4:return d<=0?0:d*516+C.d.bS(B.bF(d),5)
case 5:return d<=0?0:d*33818640+C.d.bS(B.bF(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+C.d.bS(B.bF(d),6)
case 8:return d<0?d*16777216:d*16909320+C.d.bS(B.bF(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bS(B.bF(d),13)
case 2:return d<=0?0:C.d.bS(B.bF(d),11)
case 3:return d<=0?0:C.d.bS(B.bF(d),7)
case 4:return d<=0?0:d*2+C.d.bS(B.bF(d),14)
case 5:return d<=0?0:d*131076+C.d.bS(B.bF(d),13)
case 6:return C.d.bS(B.bF(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+C.d.bS(B.bF(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bS(B.bF(d),29)
case 2:return d<=0?0:C.d.bS(B.bF(d),27)
case 3:return d<=0?0:C.d.bS(B.bF(d),23)
case 4:return d<=0?0:C.d.bS(B.bF(d),15)
case 5:return d<=0?0:d*2+C.d.bS(B.bF(d),30)
case 6:return C.d.bS(B.bF(d),24)
case 7:return C.d.bS(B.bF(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return C.c.T(C.c.a1(d,0,1)*3)
case 2:return C.c.T(C.c.a1(d,0,1)*15)
case 3:return C.c.T(C.c.a1(d,0,1)*255)
case 4:return C.c.T(C.c.a1(d,0,1)*65535)
case 5:return C.c.T(C.c.a1(d,0,1)*4294967295)
case 6:return C.c.T(d<0?C.c.a1(d,-1,1)*128:C.c.a1(d,-1,1)*127)
case 7:return C.c.T(d<0?C.c.a1(d,-1,1)*32768:C.c.a1(d,-1,1)*32767)
case 8:return C.c.T(d<0?C.c.a1(d,-1,1)*2147483648:C.c.a1(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
i2:function i2(d,e){this.a=d
this.b=e},
Bj:function Bj(d,e){this.a=d
this.b=e},
Zm(d){var x,w=new A.Ix(B.t(y.N,y.P))
w.arW(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.cI(x))
return w},
Ix:function Ix(d){this.b=null
this.a=d},
ad(d,e,f){return new A.Zn(d,e)},
Zn:function Zn(d,e){this.a=d
this.b=e},
wz:function wz(d){this.a=d},
auz:function auz(d){this.a=d},
bl_(d){var x=new A.pF(B.t(y.S,y.r),new A.wz(B.t(y.N,y.P)))
x.aO9(d)
return x},
pF:function pF(d,e){this.a=d
this.b=e},
auA:function auA(d){this.a=d},
auB:function auB(d){this.a=d},
pG:function pG(d,e){this.a=d
this.b=e},
BB:function BB(){},
Uy(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gd5()
if(k==null||k===d)return e.gca()
x=C.c.T(e.gca())
w=k.gdg()
v=k.L1(x)/w
u=k.b
t=u>=3
s=t?k.KU(x)/w:v
r=t?k.KP(x)/w:v
q=u>=4?k.v1(x)/w:1
p=new A.bbc(d,d.gdg(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.f(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
bbc:function bbc(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bdL(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.iB(null,null,null,d,k,h,g,0)
x.gdT().push(x)
x.a43(n,i,e,f,j,l,m,D.cq,!1)
return x},
a_w(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.Zm(w)
w=new A.iB(x,x,w,x,d.r,d.w,d.y,d.z)
w.arZ(d,e,f,g)
return w},
mv(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.lZ(f)
x=d.e
x=x==null?w:A.Zm(x)
v=new A.iB(v,w,x,w,d.r,d.w,d.y,d.z)
v.arX(d,e,f)
return v},
bdN(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&C.d.l0(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
bl3(d,e,f){var x,w=d.k5(0,0)
for(x=e.a,x=x.gR(x);x.n();){A.brw(w,f,null,null,x.gI())
w.n()}},
bAX(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gd5()
if(!(f instanceof A.pH)||!(e instanceof A.pH)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.bdL(g,g,D.cq,0,D.lA,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.W
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.G(t)
t[s]=s}r=e.c
q=A.bdL(g,g,D.cq,0,D.lA,1,g,0,r,g,x,!1)
A.bl3(w,q,a2)
v=q.a
v.toString
p=u.a(v).d
o=f.d
n=e.d
m=f.a*f.b
if(r===4){for(v=n.$flags|0,s=0,l=0;s<m;++s,l+=4){k=o[s]
if(k>=x)return!1
j=k*4
u=p[j]
v&2&&B.G(n)
n[l]=u
n[l+1]=p[j+1]
n[l+2]=p[j+2]
n[l+3]=p[j+3]}return!0}for(v=n.$flags|0,s=0,l=0;s<m;++s){k=o[s]
if(k>=x)return!1
j=k*r
for(i=0;i<r;++i,l=h){h=l+1
u=p[j+i]
v&2&&B.G(n)
n[l]=u}}return!0},
ZG:function ZG(d,e){this.a=d
this.b=e},
iB:function iB(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=null
_.c=e
_.d=null
_.e=f
_.f=g
_.r=h
_.w=i
_.x=$
_.y=j
_.z=k},
auV:function auV(d,e){this.a=d
this.b=e},
auU:function auU(){},
i8:function i8(){},
Ji:function Ji(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jj:function Jj(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jk:function Jk(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jl:function Jl(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jm:function Jm(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jn:function Jn(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
BD:function BD(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
BE:function BE(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
BF:function BF(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Jo:function Jo(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
BG:function BG(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
pH:function pH(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
BQ:function BQ(d,e){this.a=d
this.b=e},
bmB(d){return new A.xf(-1,0,-d.c,d)},
xf:function xf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmC(d){return new A.xg(-1,0,-d.c,d)},
xg:function xg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmD(d){return new A.xh(-1,0,-d.c,d)},
xh:function xh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmE(d){return new A.xi(-1,0,-d.c,d)},
xi:function xi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmF(d){return new A.xj(-1,0,-d.c,d)},
xj:function xj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmG(d){return new A.xk(-1,0,-d.c,d)},
xk:function xk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBO(d){return new A.xl(-1,0,0,-1,0,d)},
xl:function xl(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bmH(d){return new A.xm(-1,0,-d.c,d)},
xm:function xm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBP(d){return new A.xn(-1,0,0,-2,0,d)},
xn:function xn(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bmI(d){return new A.xo(-1,0,-d.c,d)},
xo:function xo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBQ(d){return new A.xp(-1,0,0,-(d.c<<2>>>0),d)},
xp:function xp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bmJ(d){return new A.xq(-1,0,-d.c,d)},
xq:function xq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f7:function f7(){},
brt(d,e){var x
if(e===D.dA)x=A.oX(d)>0
else x=d.gcC()===D.cq&&!d.gBC()
return x},
bgS(d,e){return e>=5&&e<=8?d.gbl():d.gdi()},
bgR(d,e){return e>=5&&e<=8?d.gdi():d.gbl()},
bNZ(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.brt(d,f))return!1
x=d.xV()
w=A.oX(d)
v=new A.aVT(x,w,A.bgS(d,o),A.bgR(d,o))
v.asg(d,o)
u=e.xV()
t=e.a.giT()
if(f===D.dA){if(A.oX(e)!==w)return!1
A.bKl(v,u,t,g,h,i,j,m,n)
return!0}if(e.gcC()!==D.cq||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.bKj(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.bKg(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.bKi(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
bKl(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
for(x=d.f,w=0;w<i;++w){v=a1[w]
x===$&&B.b()
j[w]=v*x}for(x=e.$flags|0,v=d.e,u=d.r,t=g*l,s=0;s<a0;++s){r=a2[s]
v===$&&B.b()
u===$&&B.b()
q=v+r*u
p=(h+s)*f+t
for(w=0;w<i;++w){o=q+j[w]
for(n=0;n<l;++n,p=m){m=p+1
r=k[o+n]
x&2&&B.G(e)
e[p]=r}}}},
bKj(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=C.c.T(w)
h[x]=w-v
u=d.f
u===$&&B.b()
j[x]=v*u
i[x]=C.d.a1(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=C.c.T(r)
p=C.d.a1(q+1,0,k)
o=d.e
o===$&&B.b()
n=d.r
n===$&&B.b()
A.bJI(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
bJI(d,e,f,g,h,i,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=g.$flags|0,w=(i&1)===0,v=0;v<a0;++v){u=a1[v]
t=e+u
s=a2[v]
r=e+s
q=f+u
p=f+s
o=a3[v]
if(w){A.bLt(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=C.c.T(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.G(g)
g[h]=u}}},
b5r(d,e,f,g,h,i){return C.c.T(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bLt(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bHK(d,e,f,g,h,i,j,k,l,m)
return}x=A.b5r(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.G(k)
k[l]=x
if(m===4){k[l+1]=A.b5r(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.b5r(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bHK(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.b5r(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
x&2&&B.G(a3)
a3[a4+w]=v}else{u=a1*a2
t=(1-a1-a2+u)*l
s=(a1-u)*k
r=(a2-u)*j
q=u*i
if(s>t){p=s
o=f}else{p=t
o=e}if(r>p){p=r
o=g}if(q>p)o=a0
for(x=a3.$flags|0,w=0;w<m;++w){n=d[o+w]
v=C.c.T(n+(t*(d[e+w]-n)+s*(d[f+w]-n)+r*(d[g+w]-n)+q*(d[a0+w]-n))/h)
x&2&&B.G(a3)
a3[a4+w]=v}}x=C.c.T(h)
a3.$flags&2&&B.G(a3)
a3[a4+m]=x},
bKg(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=C.c.T(x*b1)
v=x+1
u=C.c.T(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}if((a1&1)===0){A.bKh(a4,a5,a6,a7,a8,a9,b0,b2,a2,a3)
return}t=new Int32Array(a1)
for(s=a5.$flags|0,r=a4.a,q=a7*a1,p=0;p<b0;p=n){o=C.c.T(p*b2)
n=p+1
m=C.c.T(n*b2)
if(m===o)++m
l=(a8+p)*a6+q
for(k=m-o,x=0;x<a9;++x){w=a2[x]
u=a3[x]
for(j=0;j<a1;++j)t[j]=0
for(i=u-w,h=o;h<m;++h){g=a4.e
g===$&&B.b()
f=a4.r
f===$&&B.b()
e=a4.f
e===$&&B.b()
A.bKL(r,g+h*f+w*e,i,e,a1,t)}d=k*i
for(j=0;j<a1;++j,l=a0){a0=l+1
i=C.d.dN(t[j],d)
s&2&&B.G(a5)
a5[l]=i}}}},
bKh(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0.a,d=a0.f
d===$&&B.b()
x=a0.b
w=a0.r
w===$&&B.b()
v=x===4
u=new A.alj()
for(t=a1.$flags|0,s=a3*x,r=0;r<a6;r=p){q=C.c.T(r*a7)
p=r+1
o=C.c.T(p*a7)
if(o===q)++o
n=(a4+r)*a2+s
for(m=o-q,l=q*w,k=0;k<a5;++k,n=f){j=a9[k]
i=a8[k]
h=j-i
j=a0.e
j===$&&B.b()
g=m*h
u.anm(e,j+l+i*d,d,w,h,m,x)
f=n+1
if(u.w){j=u.e
i=u.d
j=C.d.dN(j,i)
t&2&&B.G(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dN(u.f,i)
f=n+1
a1[n]=C.d.dN(u.r,i)
n=f}else n=f}else{j=C.d.dN(u.a,g)
t&2&&B.G(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dN(u.b,g)
f=n+1
a1[n]=C.d.dN(u.c,g)
n=f}else n=f}f=n+1
j=C.d.dN(u.d,g)
t&2&&B.G(a1)
a1[n]=j}}},
bKL(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&B.G(i)
i[v]=u+t}},
bKi(c7,c8,c9,d0,d1,d2,d3,d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=c7.b,c2=c7.a,c3=d2*4,c4=new Int32Array(c3),c5=new Uint8Array(c3),c6=new Float64Array(d2)
for(c3=c7.f,x=c7.c,w=0;w<d2;++w){v=w*d4
u=C.c.T(v)
c6[w]=v-u
for(t=w*4,s=0;s<4;++s){r=u+s-1
q=t+s
c3===$&&B.b()
c4[q]=r*c3
c5[q]=r<0||r>=x?0:1}}p=new Int32Array(4)
o=new Uint8Array(4)
n=new Int32Array(16)
m=new Float64Array(4)
l=new Float64Array(16)
k=(c1&1)===0
j=c1-1
for(c3=c8.$flags|0,x=d0*c1,t=c7.d,i=0;i<d3;++i){h=i*d5
g=C.c.T(h)
f=h-g
for(q=c7.e,e=c7.r,s=0;s<4;++s){d=g+s-1
q===$&&B.b()
e===$&&B.b()
p[s]=q+d*e
o[s]=d<0||d>=t?0:1}a0=(d1+i)*c9+x
for(w=0;w<d2;++w){q=w*4
a1=p[1]+c4[q+1]
for(a2=0;a2<4;++a2)for(e=a2*4,s=0;s<4;++s){a3=o[a2]===0||c5[q+s]===0?a1:p[a2]+c4[q+s]
n[e+s]=a3}a4=c6[w]
a5=!1
a6=5
a7=0
if(k){a8=c2[a1+j]
for(a9=!0,b0=0;b0<16;++b0)a9=a9&&c2[n[b0]+j]===a8
if(!a9){b1=A.bIm(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=C.d.l0(1,b0)
a6=A.brG(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&C.d.l0(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:C.c.T(b7)
c3&2&&B.G(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.FY(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.FY(f,m[0],m[1],m[2],m[3])
b9=a0+1
if(b7<0)q=0
else q=b7>255?255:C.c.T(b7)
c3&2&&B.G(c8)
c8[a0]=q}if(k){b9=a0+1
if(b1<0)q=0
else q=b1>255?255:C.c.T(b1)
c3&2&&B.G(c8)
c8[a0]=q
a0=b9}}}},
bIm(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.G(i)
i[w]=v}return A.FY(h,A.FY(g,i[0],i[1],i[2],i[3]),A.FY(g,i[4],i[5],i[6],i[7]),A.FY(g,i[8],i[9],i[10],i[11]),A.FY(g,i[12],i[13],i[14],i[15]))},
FY(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aVT:function aVT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
alj:function alj(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bHG(d){var x=d.gnL().h(0,"ifd0").gjt()
if(x==null)x=1
return new B.h(A.bgS(d,x),A.bgR(d,x))},
bKk(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.bNg(a4),a1=A.bHG(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=C.c.aD(b1*(a3/a2))}if(b1==null||b1<=0)b1=C.c.aD(a6*(a2/a3))
for(a0=a4.gdT(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.u)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.Ix(B.t(w,v)):o).a
if(!o.al(d))o.m(0,d,new A.pF(B.t(u,t),new A.wz(B.t(w,v))))
o=o.h(0,d).a.h(0,274)
n=o==null?e:o.T(0)
if(n==null)n=1
o=n>=5
m=o&&n<=8
l=p.a
if(m){m=l==null?e:l.b
k=m==null?0:m}else{m=l==null?e:l.a
k=m==null?0:m}if(o&&n<=8){o=l==null?e:l.a
j=o==null?0:o}else{o=l==null?e:l.b
j=o==null?0:o}i=Math.max(1,C.c.aD(b1*k/a2))
h=Math.max(1,C.c.aD(a6*j/a3))
g=p.x
f=A.brx((g===$?p.x=B.a([],s):g).length>1?A.mv(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.oU(f)
if(o)r=f}r.toString
return r},
brx(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.k(A.bl0("Invalid size"))
if(A.bMP(f9))return A.bKk(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gBC())f8.a=D.dA
w=1
if(f9.gnL().h(0,f7).a.al(274)&&f9.gnL().h(0,f7).gjt()!==1){v=f9.gnL().h(0,f7).gjt()
v.toString
if(v>=2&&v<=8&&C.b.eD(f9.gdT(),new A.ba7(f8)))w=v
else f9=A.bro(f9)}u=A.bgS(f9,w)
t=A.bgR(f9,w)
if(g1==null||g1<=0){g5.toString
g1=C.c.aD(g5*(t/u))}if(x||g5<=0)g5=C.c.aD(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.mv(f9,!1,!1):A.bro(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=C.d.dN(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=C.d.dN(p*t,g1)
o=f9.gdT().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.a([],v):k)[l]
i=A.a_w(j,g1,!0,g5)
h=m==null
if(!h)m.oU(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.bNZ(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===D.Y2){d=j.eZ(0,0)
a0=j.go0()===2||j.go0()===4
for(p=0;p<g1;p=a2){a1=C.c.T(p*f)
a2=p+1
a3=C.c.T(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=C.c.T(r*e)
a5=r+1
a6=C.c.T(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cM(b9,a7,d)
c0=d.gad()
c1=d.gav()
c2=d.gar()
c3=d.gaC()
if(b7){b3+=c0*c3
b4+=c1*c3
b5+=c2*c3}else if(b2===0){b6=c3
b7=!1}else{b7=a0&&c3!==b6
if(b7){b3=a8*b6+c0*c3
b4=a9*b6+c1*c3
b5=b0*b6+c2*c3}}b8=b8||c3<0
a8+=c0
a9+=c1
b0+=c2
b1+=c3}if(b7&&!b8){h=i.a
if(h!=null)h.ij(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.ij(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===D.dA){h=j.a
if((h==null?f6:h.gd5())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:C.c.T(g.k5(h,c4).gca())
if(h==null)h=0
g=i.a
if(g!=null)g.kK(r,p,h)}}else{d=j.eZ(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cM(h,a7,d)
h=d.gad()
g=d.gav()
c5=d.gar()
c6=d.gaC()
c7=i.a
if(c7!=null)c7.ij(r,p,h,g,c5,c6)}}}}else if(h===D.Y1){c8=j.eZ(0,0)
c9=j.eZ(0,0)
d0=j.eZ(0,0)
d1=j.eZ(0,0)
h=j.a
g=h==null
c5=g?f6:h.a
d2=(c5==null?0:c5)-1
h=g?f6:h.b
d3=(h==null?0:h)-1
for(p=0;p<g1;++p){d4=p*f
d5=C.c.T(d4)
d6=d4-d5
d7=C.d.a1(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=C.c.T(d8)
e0=d8-d9
e1=C.d.a1(d9+1,0,d2)
h=j.a
if(h!=null)h.cM(d9,d5,c8)
h=j.a
if(h!=null)h.cM(d9,d7,c9)
h=j.a
if(h!=null)h.cM(e1,d5,d0)
h=j.a
if(h!=null)h.cM(e1,d7,d1)
e2=c8.gaC()
e3=d0.gaC()
e4=c9.gaC()
e5=d1.gaC()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.Ur(c8.gad(),d0.gad(),c9.gad(),d1.gad(),e2,e3,e4,e5,e0,d6,e6)
g=A.Ur(c8.gav(),d0.gav(),c9.gav(),d1.gav(),e2,e3,e4,e5,e0,d6,e6)
c5=A.Ur(c8.gar(),d0.gar(),c9.gar(),d1.gar(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.ij(r,p,h,g,c5,e6)
continue}h=c8.gad()
g=d0.gad()
c5=c9.gad()
c6=d1.gad()
c7=c8.gav()
e7=d0.gav()
e8=c9.gav()
e9=d1.gav()
f0=c8.gar()
f1=d0.gar()
f2=c9.gar()
f3=d1.gar()
f4=i.a
if(f4!=null)f4.ij(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.yp(r,p,j.Xm(r*e,f5,f8.a))}}if(w!==1)m.gnL().h(0,f7).sjt(f6)
m.toString
return m},
ba7:function ba7(d){this.a=d},
bMk(d,e){switch(e.a){case 0:A.baq(d)
break
case 1:A.brQ(d)
break
case 2:A.bMn(d)
break}return d},
brQ(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdT().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=C.d.b1(q,2)
if(!s){o=J.dr(t.gaH(t))
if(o==null){t=u.a
t=t==null?d:t.gaH(t)
if(t==null)t=C.v.gaH(new Uint8Array(0))
o=J.dr(t)}n=u.a.giT()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
C.v.dd(m,0,n,o,j)
C.v.dd(o,j,j+n,o,i)
C.v.fI(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gd5())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cM(h,k,d)
if(g==null)g=new A.f7()
t=u.a
f=t==null?d:t.cM(h,l,d)
if(f==null)f=new A.f7()
e=g.gca()
g.sca(f.gca())
f.sca(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cM(h,k,d)
if(g==null)g=new A.f7()
t=u.a
f=t==null?d:t.cM(h,l,d)
if(f==null)f=new A.f7()
e=g.gad()
g.sad(f.gad())
f.sad(e)
e=g.gav()
g.sav(f.gav())
f.sav(e)
e=g.gar()
g.sar(f.gar())
f.sar(e)
e=g.gaC()
g.saC(f.gaC())
f.saC(e)}}return a1},
baq(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdT().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=C.d.b1(r,2)
o=A.oX(u)
if(o>0){t=u.a
n=t==null?e:J.dr(t.gaH(t))
if(n==null){t=u.a
t=t==null?e:t.gaH(t)
if(t==null)t=C.v.gaH(new Uint8Array(0))
n=J.dr(t)}m=u.a.giT()
for(l=0;l<q;++l)A.bsB(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gd5())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cM(i,l,e)
if(h==null)h=new A.f7()
t=u.a
g=t==null?e:t.cM(j,l,e)
if(g==null)g=new A.f7()
f=h.gca()
h.sca(g.gca())
g.sca(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cM(i,l,e)
if(h==null)h=new A.f7()
t=u.a
g=t==null?e:t.cM(j,l,e)
if(g==null)g=new A.f7()
f=h.gad()
h.sad(g.gad())
g.sad(f)
f=h.gav()
h.sav(g.gav())
g.sav(f)
f=h.gar()
h.sar(g.gar())
g.sar(f)
f=h.gaC()
h.saC(g.gaC())
g.saC(f)}}return a0},
bMn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdT().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.oX(u)
if(p>0){t=u.a
t=t==null?f:J.dr(t.gaH(t))
if(t==null){t=u.a
t=t==null?f:t.gaH(t)
if(t==null)t=C.v.gaH(new Uint8Array(0))
t=J.dr(t)}A.bsB(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gd5())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b1(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cM(j,m,f)
if(i==null)i=new A.f7()
t=u.a
h=t==null?f:t.cM(k,o,f)
if(h==null)h=new A.f7()
g=i.gca()
i.sca(h.gca())
h.sca(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b1(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cM(j,m,f)
if(i==null)i=new A.f7()
t=u.a
h=t==null?f:t.cM(k,o,f)
if(h==null)h=new A.f7()
g=i.gad()
i.sad(h.gad())
h.sad(g)
g=i.gav()
i.sav(h.gav())
h.sav(g)
g=i.gar()
i.sar(h.gar())
h.sar(g)
g=i.gaC()
i.saC(h.gaC())
h.saC(g)}}}return d},
Zw:function Zw(d,e){this.a=d
this.b=e},
bMP(d){return C.b.cV(d.gdT(),new A.bax(d))},
bNg(d){return C.b.h3(d.gdT(),new A.baO())},
bax:function bax(d){this.a=d},
baO:function baO(){},
bOX(d){var x,w,v,u,t,s,r
for(x=d.gdT(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gd5())!=null?t.aO7(!0,t.go0()):A.mv(t,!0,!1)
s=v==null
if(!s)v.oU(r)
if(s)v=r}v.toString
return v},
bOY(d){return C.b.cV(d.gdT(),new A.bc0())?A.bOX(d):d},
bc0:function bc0(){},
bl0(d){return new A.a_A(d)},
a_A:function a_A(d){this.a=d},
bCE(d){return new A.tK(d,null)},
akx(d){var x=0,w=B.A(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$akx=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:j=B.a([],y.m)
i=A.bCw(!0,null,D.kbf,!1,!1,D.IY)
u=d.length,t=y.ab,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a1(B.aN("RenderBox was not laid out: "+B.C(r).k(0)+"#"+B.bL(r)))
x=6
return B.v(q.CT(new B.w(0,0,0+p.a,0+p.b),3),$async$akx)
case 6:o=f
x=7
return B.v(o.oe(C.qb),$async$akx)
case 7:n=f
n.toString
p=J.dr(C.b6.gaH(n))
q=o.c
m=o.d
l=new A.iB(null,null,null,null,0,D.lA,0,0)
l.arY(null,C.v.gaH(p),p.byteOffset,null,D.cq,0,0,D.lA,m,null,0,4,null,null,D.cq,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.aAZ(D.kbe,D.kaK,D.Vg,null,!1,null)
p=new A.a2x(k,new A.bbb(new A.aDp(l,null,m,q,D.IU,new B.Bb(p))))
q=k.a
p.c=A.bCC(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.u)(d),++s
x=3
break
case 5:v=new A.apc(i,j).lE()
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$akx,w)},
bNe(d,e,f,g){var x,w,v=null,u=e.ex($.akV(),y.q),t=new A.baM(),s=new A.a_U(d,u,f,g,$.ah),r=new A.baL(t),q=y.p,p=B.a([t.$2(v,new A.VK(d,v))],q)
C.b.N(p,r.$1(s.gaN0()))
p.push(t.$2(f.gW_(),B.aA(B.a([B.bp(B.cc(new B.KI(d,u,!0,v),v,v),1,v),C.a9,new B.Lu(d,v)],q),C.o,C.f,C.i,0)))
C.b.N(p,r.$1(s.gaNr()))
p.push(t.$2(f.gW0(),new B.Ld(d,!0,v)))
x=s.Q
if(x===$){w=B.a([new B.h(f.gW1(),s.aJT()),new B.h(f.gVZ(),s.aCY())],y.I)
s.Q!==$&&B.a4()
s.Q=w
x=w}C.b.N(p,r.$1(x))
p.push(t.$2(f.gajD(),new A.aaD(d,v)))
C.b.N(p,r.$1(s.gaPs()))
return p},
tK:function tK(d,e){this.d=d
this.a=e},
adW:function adW(d,e){var _=this
_.w=d
_.x=e
_.y=!1
_.d=$
_.c=_.a=null},
aWo:function aWo(d){this.a=d},
aWp:function aWp(d){this.a=d},
aWq:function aWq(d,e){this.a=d
this.b=e},
aWr:function aWr(d,e){this.a=d
this.b=e},
aWs:function aWs(d,e,f){this.a=d
this.b=e
this.c=f},
bbb:function bbb(d){this.a=d},
baM:function baM(){},
baN:function baN(d,e){this.a=d
this.b=e},
baL:function baL(d){this.a=d},
aaD:function aaD(d,e){this.c=d
this.a=e},
aQ0:function aQ0(d){this.a=d},
VL:function VL(d,e,f){this.c=d
this.d=e
this.a=f},
amw:function amw(d){this.a=d},
amv:function amv(d){this.a=d},
VK:function VK(d,e){this.e=d
this.a=e},
ams:function ams(d){this.a=d},
amt:function amt(d){this.a=d},
amu:function amu(d){this.a=d},
amq:function amq(d,e,f){this.a=d
this.b=e
this.c=f},
amr:function amr(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a_U:function a_U(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.w=_.r=_.f=_.e=$
_.x=h
_.at=_.as=_.Q=_.z=_.y=$},
avT:function avT(d){this.a=d},
aw_:function aw_(d){this.a=d},
avM:function avM(d){this.a=d},
avV:function avV(d){this.a=d},
avU:function avU(d){this.a=d},
avO:function avO(d){this.a=d},
avP:function avP(d){this.a=d},
avQ:function avQ(d,e){this.a=d
this.b=e},
avN:function avN(d){this.a=d},
avW:function avW(d){this.a=d},
avX:function avX(){},
avY:function avY(d){this.a=d},
avS:function avS(d){this.a=d},
avR:function avR(d){this.a=d},
avZ:function avZ(){},
oJ:function oJ(d,e){this.c=d
this.a=e},
aRv:function aRv(d){this.a=d},
l1:function l1(d,e){this.c=d
this.a=e},
k4:function k4(d,e,f){this.c=d
this.d=e
this.a=f},
nj:function nj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b2P:function b2P(d){this.a=d},
a9N:function a9N(d,e){this.c=d
this.a=e},
a0e:function a0e(d,e,f){this.c=d
this.d=e
this.a=f},
abW:function abW(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a2M:function a2M(){},
bCw(d,e,f,g,h,i){var x=new A.aBh(B.aM(y.M),B.aM(y.v))
x.as5(!0,e,f,!1,!1,i)
return x},
a2T:function a2T(d,e){this.a=d
this.b=e},
aBh:function aBh(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
aBj:function aBj(d){this.a=d},
aBi:function aBi(){},
aBk:function aBk(d,e){this.a=d
this.b=e},
a2K(d,e){var x=B.a([],e.i("q<0>"))
if(d!=null)C.b.N(x,d)
return new A.kM(x,e.i("kM<0>"))},
bmu(d){var x=B.a_(d).i("X<1,eK>")
x=B.S(new B.X(d,new A.aBc(),x),x.i("ay.E"))
return A.a2K(x,y.z)},
ber(d){var x=B.a_(d).i("X<1,fX>")
x=B.S(new B.X(d,new A.aBb(),x),x.i("ay.E"))
return A.a2K(x,y.ac)},
kM:function kM(d,e){this.a=d
this.$ti=e},
aBc:function aBc(){},
aBb:function aBb(){},
Vm:function Vm(){},
c7:function c7(){},
xd:function xd(d){this.a=d},
a2N:function a2N(){},
Lj(d,e){var x=B.t(y.N,e)
if(d!=null)x.N(0,d)
return new A.cC(x,e.i("cC<0>"))},
xe(d,e){return new A.cC(d,e.i("cC<0>"))},
aBd(d){var x=y.z
return A.xe(d.uw(0,new A.aBe(),y.N,x),x)},
cC:function cC(d,e){this.a=d
this.$ti=e},
aBe:function aBe(){},
aBf:function aBf(){},
aBg:function aBg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmv(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.t(y.N,y.K):h
return new A.Lk(x,g,f,d,w)},
Lk:function Lk(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
eK:function eK(d,e){this.a=d
this.b=e},
ec:function ec(d){this.a=d},
bCA(d){var x,w,v=C.c.ao(d,5)
if(C.e.p(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=C.e.ak(v,0,(w==="."?x-1:x)+1)}return v},
bmy(d,e){var x,w,v,u
if(B.jk(e)){if(e>=0){$.bhy()
x=e<4096}else x=!1
if(x){x=$.bhy()
w=x[e]
if(w==null){w=C.d.k(e)
x[e]=w
x=w}else x=w
d.dA(new B.ct(x))}else d.dA(new B.ct(C.d.k(e)))
return}if(e===0){d.dA(new B.ct(C.c.gmZ(e)?"-0":"0"))
return}v=$.bes.h(0,e)
if(v!=null){d.dA(new B.ct(v))
return}u=A.bCA(e)
if($.bes.a<65536)$.bes.m(0,e,u)
d.dA(new B.ct(u))},
fX:function fX(d){this.a=d},
jQ:function jQ(d){this.a=d},
a2Y:function a2Y(d,e){this.a=d
this.b=e},
a2V:function a2V(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ex:function ex(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r7$=h
_.r8$=i
_.r9$=j
_.ra$=k
_.$ti=l},
adV:function adV(){},
CF:function CF(d){this.a=d
this.b=0},
a2W:function a2W(d,e){this.a=d
this.b=e},
tL:function tL(d,e,f){this.a=d
this.b=e
this.c=f},
Li:function Li(d,e){this.a=d
this.b=e},
ly:function ly(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
aBq:function aBq(d,e){this.a=d
this.b=e},
a2Z:function a2Z(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.r7$=g
_.r8$=h
_.r9$=i
_.ra$=j},
aBp:function aBp(){},
aBn:function aBn(){},
aBo:function aBo(){},
adX:function adX(){},
a2O:function a2O(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.r7$=j
_.r8$=k
_.r9$=l
_.ra$=m},
a2X:function a2X(d,e){this.a=d
this.b=e},
Ff:function Ff(d){this.a=d},
a2P:function a2P(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a2L:function a2L(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.r7$=k
_.r8$=l
_.r9$=m
_.ra$=n},
aBl:function aBl(){},
bCy(d,e,f,g,h,i){var x,w,v,u,t=A.bmw(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",D.IW)
s.m(0,"/Name",new A.ec("/I"+t.a))
s.m(0,"/ColorSpace",D.IV)
s.m(0,"/SMask",new A.eK(A.bCz(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.dA(w)
return t},
bmx(d,e){var x=e.ab4(D.cq,!0,4).xV(),w=e.gdi()
return A.bCy(d,!0,e.gbl(),x,D.IU,w)},
bCz(d,e,f,g,h){var x,w,v,u=A.bmw(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",D.IW)
t.m(0,"/Name",new A.ec("/I"+u.a))
t.m(0,"/ColorSpace",D.kb5)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.dA(w)
return u},
bmw(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.t(y.N,v)
u.m(0,"/Type",new A.ec("/XObject"))
v=A.xe(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.Ll(e,f,g,new A.CF(w),!0,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.D(0,x)
x.as6(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.fX(e))
v.m(0,"/Height",new A.fX(f))
return x},
a2Q:function a2Q(d,e){this.a=d
this.b=e},
Ll:function Ll(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.x1=d
_.y1=e
_.y2=f
_.cx=g
_.cy=h
_.x=i
_.y=!0
_.a=j
_.b=k
_.c=l
_.d=m
_.r7$=n
_.r8$=o
_.r9$=p
_.ra$=q},
a2R:function a2R(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.r7$=i
_.r8$=j
_.r9$=k
_.ra$=l},
fA:function fA(){},
bCB(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.t(y.N,v)
if(f!=null)u.m(0,"/Type",new A.ec(f))
v=A.xe(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.CE(new A.CF(w),e,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.D(0,x)
return x},
CE:function CE(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.r7$=k
_.r8$=l
_.r9$=m
_.ra$=n},
bCC(d,e,f){var x,w,v=B.a([],y.Y),u=B.a([],y.k),t=y.N,s=y.K
s=A.xe(B.an(["/Type",D.kb0],t,s),s)
x=d.b++
w=d.e
w===$&&B.b()
w=new A.Lm(f,v,u,B.t(y.M,y.bS),!1,!1,B.t(t,y.v),B.t(t,y.b0),B.t(t,y.cC),B.t(t,y.bG),!1,d,x,0,s,w,B.a([],y.s),null,null,0)
d.c.D(0,w)
v=d.d
v===$&&B.b()
v.cx.cx.push(w)
return w},
a2U:function a2U(d,e){this.a=d
this.b=e},
Lm:function Lm(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aYH$=h
_.aYI$=i
_.aQF$=j
_.aQG$=k
_.aQH$=l
_.acW$=m
_.Th$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.r7$=t
_.r8$=u
_.r9$=v
_.ra$=w},
aBm:function aBm(){},
R6:function R6(){},
a2S:function a2S(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.r7$=j
_.r8$=k
_.r9$=l
_.ra$=m},
CG:function CG(){},
Ln:function Ln(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hh:function hh(d,e){this.a=d
this.b=e},
bet:function bet(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Lo:function Lo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
VQ:function VQ(d,e){this.a=d
this.b=e},
apc:function apc(d,e){this.a=d
this.c=e
this.d=!1},
hN:function hN(d,e){this.a=d
this.b=e},
we:function we(d){this.a=d},
bjj(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
bxn(d,e){var x,w,v=d===-1
if(v&&e===-1)return"Alignment.topLeft"
x=d===0
if(x&&e===-1)return"Alignment.topCenter"
w=d===1
if(w&&e===-1)return"Alignment.topRight"
if(v&&e===0)return"Alignment.centerLeft"
if(x&&e===0)return"Alignment.center"
if(w&&e===0)return"Alignment.centerRight"
if(v&&e===1)return"Alignment.bottomLeft"
if(x&&e===1)return"Alignment.bottomCenter"
if(w&&e===1)return"Alignment.bottomRight"
return"Alignment("+C.d.ao(d,1)+", "+C.d.ao(e,1)+")"},
brk(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return D.Wb
switch(d.a){case 0:x=f
w=e
break
case 1:v=f.a
u=f.b
t=e.a
x=v/u>t/r?new A.hh(t*u/r,u):new A.hh(v,r*v/t)
w=e
break
case 2:v=f.a
u=f.b
t=e.a
w=v/u>t/r?new A.hh(t,t*u/v):new A.hh(r*v/u,r)
x=f
break
case 3:r=e.a
v=f.a
u=r*f.b/v
w=new A.hh(r,u)
x=new A.hh(v,u*v/r)
break
case 4:v=f.b
u=r*f.a/v
w=new A.hh(u,r)
x=new A.hh(u*v/r,v)
break
case 5:w=new A.hh(Math.min(e.a,f.a),Math.min(r,f.b))
x=w
break
case 6:s=e.a/r
v=f.b
x=r>v?new A.hh(v*s,v):e
r=f.a
if(x.a>r)x=new A.hh(r,r/s)
w=e
break
default:w=null
x=null}return new A.Zu(w,x)},
VP:function VP(d,e){this.b=d
this.d=e},
apB:function apB(){},
Il:function Il(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
alh:function alh(){},
alg:function alg(){},
Zu:function Zu(d,e){this.a=d
this.b=e},
Je:function Je(d,e){this.b=d
this.c=e
this.a=null},
auK:function auK(){},
auJ:function auJ(){},
aDp:function aDp(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
CA:function CA(d,e){this.a=d
this.b=e},
a2x:function a2x(d,e){this.a=d
this.b=e
this.c=null},
aAZ:function aAZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
bnY(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==D.hm&&r!==D.hn?j:t
else x=o
if(k==null)w=q!==D.hm&&r===D.hn?j:t
else w=k
if(n==null)v=q===D.hm&&r!==D.hn?j:t
else v=n
if(l==null)u=q===D.hm&&r===D.hn?j:t
else u=l
return new A.aKy(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
IQ:function IQ(d,e){this.a=d
this.b=e},
IP:function IP(d,e){this.a=d
this.b=e},
a5O:function a5O(d,e){this.a=d
this.b=e},
a5N:function a5N(d){this.a=d},
aKy:function aKy(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w},
a62:function a62(){},
aWa:function aWa(){},
AG:function AG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
BJ:function BJ(){},
a6D:function a6D(){},
bFz(d){return J.biH(d,0,null)},
bMG(d){var x=A.bMF(d.ahE(d.gC(0)).xV(),1)
return x},
bMF(d,e){var x=A.bHy(d,e)
return x},
bHy(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
for(x=0;k>0;){w=k<3800?k:3800
k-=w
v=x+w
u=v-8
for(;x<=u;m=n){m+=d[x]
t=m+d[x+1]
s=t+d[x+2]
r=s+d[x+3]
q=r+d[x+4]
p=q+d[x+5]
o=p+d[x+6]
n=o+d[x+7]
l=l+m+t+s+r+q+p+o+n
x+=8}for(;x<v;++x){m+=d[x]
l+=m}m=C.d.q(m,65521)
l=C.d.q(l,65521)}return(l<<16|m)>>>0},
bMI(d,e){var x,w,v=d.length
if(v>=32)return A.bIj(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.dF[(e^d[x])&255]^e>>>8
x=w+1
e=D.dF[(e^d[w])&255]^e>>>8
w=x+1
e=D.dF[(e^d[x])&255]^e>>>8
x=w+1
e=D.dF[(e^d[w])&255]^e>>>8
w=x+1
e=D.dF[(e^d[x])&255]^e>>>8
x=w+1
e=D.dF[(e^d[w])&255]^e>>>8
w=x+1
e=D.dF[(e^d[x])&255]^e>>>8
x=w+1
e=D.dF[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.dF[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
bHR(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bIj(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.br9
if(j==null)j=$.br9=A.bHR(D.dF)
x=d.length
w=J.zF(C.v.gaH(d),d.byteOffset,x)
v=e^4294967295
u=x-32
for(t=0;t<=u;){s=v^w.getUint32(t,!0)
r=w.getUint32(t+4,!0)
q=w.getUint32(t+8,!0)
p=w.getUint32(t+12,!0)
o=w.getUint32(t+16,!0)
n=w.getUint32(t+20,!0)
m=w.getUint32(t+24,!0)
l=w.getUint32(t+28,!0)
v=j[7936+(s&255)]^j[7680+(s>>>8&255)]^j[7424+(s>>>16&255)]^j[7168+(s>>>24)]^j[6912+(r&255)]^j[6656+(r>>>8&255)]^j[6400+(r>>>16&255)]^j[6144+(r>>>24)]^j[5888+(q&255)]^j[5632+(q>>>8&255)]^j[5376+(q>>>16&255)]^j[5120+(q>>>24)]^j[4864+(p&255)]^j[4608+(p>>>8&255)]^j[4352+(p>>>16&255)]^j[4096+(p>>>24)]^j[3840+(o&255)]^j[3584+(o>>>8&255)]^j[3328+(o>>>16&255)]^j[3072+(o>>>24)]^j[2816+(n&255)]^j[2560+(n>>>8&255)]^j[2304+(n>>>16&255)]^j[2048+(n>>>24)]^j[1792+(m&255)]^j[1536+(m>>>8&255)]^j[1280+(m>>>16&255)]^j[1024+(m>>>24)]^j[768+(l&255)]^j[512+(l>>>8&255)]^j[256+(l>>>16&255)]^j[l>>>24]
t+=32}for(;t<x;t=k){k=t+1
v=j[(v^d[t])&255]^v>>>8}return(v^4294967295)>>>0},
oX(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.glW()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.giT()===d.gdi()*v?v:0},
bOy(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.G(d)
d[v]=s
d[t]=u}},
bsB(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.bOy(d,w,x,g)},
bro(d){var x,w="ifd0"
if(!d.gnL().h(0,w).a.al(274)||d.gnL().h(0,w).gjt()===1)return A.mv(d,!1,!1)
switch(d.gnL().h(0,w).gjt()){case 2:x=A.baq(A.mv(d,!1,!1))
break
case 3:x=A.bMk(A.mv(d,!1,!1),D.Wi)
break
case 4:x=A.brQ(A.mv(d,!1,!1))
break
case 5:x=A.baq(A.ba8(d,90,D.dA))
break
case 6:x=A.ba8(d,90,D.dA)
break
case 7:x=A.baq(A.ba8(d,-90,D.dA))
break
case 8:x=A.ba8(d,-90,D.dA)
break
default:x=A.mv(d,!1,!1)
break}x.e=A.Zm(d.gnL())
x.gnL().h(0,w).sjt(null)
return x},
ba8(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.d.q(a7,360)
a6=a6.gBC()?a6:A.bOY(a6)
if(a6.gBC())a8=D.dA
if(C.d.q(a5,90)===0)switch(C.d.b1(a5,90)){case 1:return A.bKo(a6)
case 2:return A.bKm(a6)
case 3:return A.bKn(a6)
default:return A.mv(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gdi()
t=a6.gdi()
s=a6.gbl()
r=a6.gbl()
q=0.5*a6.gdi()
p=0.5*a6.gbl()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdT().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.a([],u):j)[k]
t=C.c.T(s)
h=A.a_w(i,C.c.T(r),!0,t)
t=l==null
if(!t)l.oU(h)
if(t)l=h
for(t=h.a,t=t.gR(t);t.n();){g=t.gI()
f=g.gk_()
e=g.glB()
d=f-o
a0=e-n
a1=q+d*w+a0*v
a2=p-d*v+a0*w
d=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?null:a0.a
if(a1<(a4==null?0:a4)){d=a3?null:a0.b
d=a2<(d==null?0:d)}}if(d)h.yp(f,e,i.Xm(a1,a2,a8))}}l.toString
return l},
bKo(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdT(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.a_w(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oU(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.oX(t)
if(n>0&&A.oX(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.dr(s.gaH(s))
if(l==null){s=t.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
l=J.dr(s)}s=p.a
k=s==null?g:J.dr(s.gaH(s))
if(k==null){s=p.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
k=J.dr(s)}j=0
for(;;){s=p.a
r=s==null
q=r?g:s.b
if(!(j<(q==null?0:q)))break
q=t.a
q=q==null?g:q.a
if(q==null)q=0
i=r?g:s.a
if(i==null)i=0
s=r?g:s.a
if(s==null)s=0
A.bfV(l,(o*q+j)*n,m,k,j*i*n,s,n);++j}continue}j=0
for(;;){s=p.a
s=s==null?g:s.b
if(!(j<(s==null?0:s)))break
h=0
for(;;){s=p.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.cM(j,o-h,g)
p.yp(h,j,s==null?new A.f7():s);++h}++j}}v.toString
return v},
bKm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdT(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.mv(t,!0,!0)
s=v==null
if(!s)v.oU(n)
if(s)v=n
m=A.oX(t)
if(m>0&&A.oX(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.dr(s.gaH(s))
if(s==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
s=J.dr(s)}r=n.a
r=r==null?h:J.dr(r.gaH(r))
if(r==null){r=n.a
r=r==null?h:r.gaH(r)
if(r==null)r=C.v.gaH(new Uint8Array(0))
r=J.dr(r)}A.bfV(s,(k-1)*m,-m,r,0,k,m)
continue}j=0
for(;;){s=n.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=o-j
i=0
for(;;){r=n.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.cM(p-i,s,h)
n.yp(i,j,r==null?new A.f7():r);++i}++j}}v.toString
return v},
bKn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdT(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.a_w(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oU(o)
if(s)v=o
n=A.oX(t)
s=!1
if(n>0)if(A.oX(o)===n){s=t.a
s=s==null?h:s.a
if(s==null)s=0
r=d.a
r=r==null?h:r.a
s=s===(r==null?0:r)}if(s){s=t.a
r=s==null
q=r?h:s.a
m=(q==null?0:q)*n
l=r?h:J.dr(s.gaH(s))
if(l==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
l=J.dr(s)}s=o.a
k=s==null?h:J.dr(s.gaH(s))
if(k==null){s=o.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
k=J.dr(s)}j=0
for(;;){s=o.a
r=s==null
q=r?h:s.b
if(!(j<(q==null?0:q)))break
q=r?h:s.a
if(q==null)q=0
s=r?h:s.a
if(s==null)s=0
A.bfV(l,(p-j)*n,m,k,j*q*n,s,n);++j}continue}j=0
for(;;){s=o.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=p-j
i=0
for(;;){r=o.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.cM(s,i,h)
o.yp(i,j,r==null?new A.f7():r);++i}++j}}v.toString
return v},
bfV(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.G(g)
g[h]=t}},
Ur(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
brG(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
for(i=d.$flags|0,x=0.5*(-l+k),w=3*k,v=0.5*(a0+4*l-w),w=1+0.5*(-5*l+w),u=0.5*(-a0+2*l-k),t=0;t<4;++t){if(t===0)s=u
else if(t===1)s=w
else{r=t===2?v:x
s=r}q=t*4
r=d[q]
i&2&&B.G(d)
d[q]=r*(s*j)
r=q+1
d[r]=d[r]*(s*h)
r=q+2
d[r]=d[r]*(s*g)
r=q+3
d[r]=d[r]*(s*f)}for(p=0,o=1;o<16;++o)if(d[o]>d[p])p=o
return p},
bgi(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
nl(d,e,f){var x,w,v,u,t,s=e.gC(e),r=e.gcC(),q=d.gd5(),p=q==null?null:q.gcC()
if(p==null)p=d.gcC()
x=d.gC(d)
if(s===1){w=d.gC(d)>2?d.gfd():d.h(0,0)
e.m(0,0,A.G4(!D.Nm.p(0,p)?C.c.af(w):w,p,r))}else if(s===2){w=x>2?d.gfd():d.h(0,0)
e.m(0,0,A.G4(!D.Nm.p(0,p)?C.c.af(w):w,p,r))
e.m(0,1,A.G4(x===2?d.h(0,1):d.gaC(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.G4(d.h(0,v),p,r))
else if(x===2){u=A.G4(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.G4(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.G4(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
brw(d,e,f,g,h){var x,w,v=d.gd5(),u=v==null?null:v.gcC()
if(u==null)u=d.gcC()
v=h==null
x=v?null:h.gcC()
f=x==null?f:x
if(f==null)f=d.gcC()
x=v?null:h.gC(h)
g=x==null?g:x
if(g==null)g=d.gC(d)
if(e==null)e=0
if(f===u&&g===d.gC(d)){if(v)return d.dq()
h.d9(d)
return h}switch(f.a){case 3:if(v)w=new A.vK(new Uint8Array(g))
else w=h
return A.nl(d,w,e)
case 0:return A.nl(d,v?new A.Au(g,0):h,e)
case 1:return A.nl(d,v?new A.Aw(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Ay(g,new Uint8Array(v))}else w=h
return A.nl(d,w,e)
case 4:if(v)w=new A.Av(new Uint16Array(g))
else w=h
return A.nl(d,w,e)
case 5:if(v)w=new A.Ax(new Uint32Array(g))
else w=h
return A.nl(d,w,e)
case 6:if(v)w=new A.As(new Int8Array(g))
else w=h
return A.nl(d,w,e)
case 7:if(v)w=new A.Aq(new Int16Array(g))
else w=h
return A.nl(d,w,e)
case 8:if(v)w=new A.Ar(new Int32Array(g))
else w=h
return A.nl(d,w,e)
case 9:if(v)w=new A.An(new Uint16Array(g))
else w=h
return A.nl(d,w,e)
case 10:if(v)w=new A.Ao(new Float32Array(g))
else w=h
return A.nl(d,w,e)
case 11:if(v)w=new A.Ap(new Float64Array(g))
else w=h
return A.nl(d,w,e)}},
fe(d){return d.gC(d)<3?d.gad():0.299*d.gad()+0.587*d.gav()+0.114*d.gar()},
hy(d){var x,w,v,u=$.bhS()
u.$flags&2&&B.G(u)
u[0]=d
x=$.bvq()[0]
if(d===0)return x>>>16
if($.hc==null)A.iy()
w=$.bkx.bG()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bAa(x)},
bAa(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|C.d.DL(t+(C.d.j1(1,x-1)-1)+(C.d.oN(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
iy(){var x,w,v,u,t=$.hc
if(t!=null)return t
x=new Uint32Array(65536)
$.hc=J.biE(C.hU.gaH(x),0,null)
t=new Uint16Array(512)
$.bkx.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.bAb(w)
t=$.hc
t.toString
return t},
bAb(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
bbd(d,e){return A.bNC(d,e,e)},
bNC(d,e,f){var x=0,w=B.A(f),v,u
var $async$bbd=B.B(function(g,h){if(g===1)return B.x(h,w)
for(;;)switch(x){case 0:u=B.dQ(null,y.as)
x=3
return B.v(u,$async$bbd)
case 3:v=d.$0()
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$bbd,w)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[5],A)
D=c[11]
A.aMh.prototype={}
A.b5a.prototype={
aQe(d,e,f,g,h){var x=e.a
e.a=D.ow
try{this.aM1(d,e,f,h)}finally{e.a=x}},
aM1(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.fz(w)
v=w*256
for(u=0;t=(u|0)>>>0,C.d.q(v+t,31)!==0;)++u
e.fz(t)
s=d.c
r=A.bMG(d)
d.c=s
t=d.gC(0)
A.byV(d,this.a,t,6,e,g)
e.aY4(r)}}
A.yP.prototype={
M(){return"_DeflateFlushMode."+this.b}}
A.aoK.prototype={
aCt(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.k(B.c0("Invalid Deflate parameters",null))
w=r.axI(d)
if(w==null)return!1
$.nD.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&C.d.l0(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&C.d.l0(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=C.d.l0(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.d.l0(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.bp=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.bva()
x=r.R8
x.a=r.p2
x.c=$.bv9()
x=r.RG
x.a=r.p3
x.c=$.bv8()
r.aa=r.a7=0
r.Y=8
r.a47()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
avF(d){var x,w,v,u,t=this,s=t.x
s===$&&B.b()
if(s!==0)t.NM()
s=t.a
x=s.c
s=s.d
s===$&&B.b()
w=!0
if(x>=s){s=t.k2
s===$&&B.b()
if(s===0)s=d!==D.nU&&t.c!==666
else s=w}else s=w
if(s){switch($.nD.bG().e){case 0:v=t.avI(d)
break
case 1:v=t.avG(d)
break
case 2:v=t.avH(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===D.kt0){t.hn(2,3)
s=$.bce()
t.w9(256,s)
t.aa8()
x=t.Y
x===$&&B.b()
w=t.aa
w===$&&B.b()
if(1+x+10-w<9){t.hn(2,3)
t.w9(256,s)
t.aa8()}t.Y=7}else{t.a81(0,0,!1)
if(d===D.kt1){s=t.cy
s===$&&B.b()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.b()
x.$flags&2&&B.G(x)
x[u]=0}}}t.NM()}}if(d!==D.kd)return 0
return 1},
a47(){var x=this,w=x.p1
w===$&&B.b()
C.dd.ud(w,0,572,0)
w=x.p2
w===$&&B.b()
C.dd.ud(w,0,60,0)
w=x.p3
w===$&&B.b()
C.dd.ud(w,0,38,0)
w=x.p1
w.$flags&2&&B.G(w)
w[512]=1
x.y2=x.V=x.be=x.A=0},
Po(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.b()
if(!(t<=x))break
if(t<x&&A.bjU(d,v[t+1],v[t],r))++t
if(A.bjU(d,u,v[t],r))break
x=v[t]
s&2&&B.G(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.G(v)
v[e]=u},
a6n(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&B.G(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&B.b()
p=n*2
o=v[p]
v.$flags&2&&B.G(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&B.b()
p=n*2
o=v[p]
v.$flags&2&&B.G(v)
v[p]=o+1}v===$&&B.b()
p=v[32]
v.$flags&2&&B.G(v)
v[32]=p+1}else if(s<=10){v===$&&B.b()
p=v[34]
v.$flags&2&&B.G(v)
v[34]=p+1}else{v===$&&B.b()
p=v[36]
v.$flags&2&&B.G(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
atq(){var x,w,v=this,u=v.p1
u===$&&B.b()
x=v.p4.b
x===$&&B.b()
v.a6n(u,x)
x=v.p2
x===$&&B.b()
u=v.R8.b
u===$&&B.b()
v.a6n(x,u)
v.RG.My(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.b()
if(u[$.bhL()[w]*2+1]!==0)break}u=v.be
u===$&&B.b()
v.be=u+(3*(w+1)+5+5+4)
return w},
aIM(d,e,f){var x,w,v,u=this
u.hn(d-257,5)
x=e-1
u.hn(x,5)
u.hn(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.b()
u.hn(v[$.bhL()[w]*2+1],3)}v=u.p1
v===$&&B.b()
u.a6T(v,d-1)
v=u.p2
v===$&&B.b()
u.a6T(v,x)},
a6T(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
if(m===0){x=138
w=3}else{x=7
w=4}for(v=0,u=-1,t=0;v<=e;m=s){++v
s=d[v*2+1];++t
if(t<x&&m===s)continue
else{r=3
if(t<w){q=m*2
p=q+1
do{o=n.p3
o===$&&B.b()
n.hn(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.b()
p=m*2
n.hn(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.b()
n.hn(q[32]&65535,q[33]&65535)
n.hn(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.b()
n.hn(q[34]&65535,q[35]&65535)
n.hn(t-3,3)}else{q===$&&B.b()
n.hn(q[36]&65535,q[37]&65535)
n.hn(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aGZ(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.b()
w=v.x
w===$&&B.b()
C.v.dd(x,w,w+f,d,e)
v.x=v.x+f},
lM(d){var x,w=this.f
w===$&&B.b()
x=this.x
x===$&&B.b()
this.x=x+1
w.$flags&2&&B.G(w)
w[x]=d},
w9(d,e){var x=d*2
this.hn(e[x]&65535,e[x+1]&65535)},
hn(d,e){var x,w=this,v=w.aa
v===$&&B.b()
x=w.a7
if(v>16-e){x===$&&B.b()
v=w.a7=(x|C.d.j1(d,v)&65535)>>>0
w.lM(v)
w.lM(A.k9(v,8))
w.a7=A.k9(d,16-w.aa)
w.aa=w.aa+(e-16)}else{x===$&&B.b()
w.a7=(x|C.d.j1(d,v)&65535)>>>0
w.aa=v+e}},
A8(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.b()
x=s.bp
x===$&&B.b()
w=s.y2
w===$&&B.b()
v=A.k9(d,8)
r.$flags&2&&B.G(r)
r[x+w*2]=v
v=s.f
w=s.bp
x=s.y2
v.$flags&2&&B.G(v)
v[w+x*2+1]=d
w=s.xr
w===$&&B.b()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&B.b()
x=e*2
w=r[x]
r.$flags&2&&B.G(r)
r[x]=w+1}else{r=s.V
r===$&&B.b()
s.V=r+1
r=s.p1
r===$&&B.b()
x=($.bhN()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.G(r)
r[x]=w+1
w=s.p2
w===$&&B.b()
x=A.bp1(d-1)*2
r=w[x]
w.$flags&2&&B.G(w)
w[x]=r+1}r=s.y2
if((r&8191)===0){x=s.k4
x===$&&B.b()
x=x>2}else x=!1
if(x){u=r*8
r=s.id
r===$&&B.b()
x=s.fr
x===$&&B.b()
for(t=0;t<30;++t){w=s.p2
w===$&&B.b()
u+=w[t*2]*(5+$.bcc()[t])}u=A.k9(u,3)
w=s.V
w===$&&B.b()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.b()
return r===x-1},
a1j(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.b()
if(q!==0){x=0
do{q=r.f
q===$&&B.b()
w=r.bp
w===$&&B.b()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.b()
u=q[w+x]&255;++x
if(v===0)r.w9(u,d)
else{t=$.bhN()[u]
r.w9(t+256+1,d)
s=$.bhM()[t]
if(s!==0)r.hn(u-$.bv2()[t],s);--v
t=A.bp1(v)
r.w9(t,e)
s=$.bcc()[t]
if(s!==0)r.hn(v-$.bv1()[t],s)}}while(x<r.y2)}r.w9(256,d)
r.Y=d[513]},
amq(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.b()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.b()
u+=x[w*2];++w}while(w<256){x===$&&B.b()
v+=x[w*2];++w}this.y=v>A.k9(u,2)?0:1},
aa8(){var x=this,w=x.aa
w===$&&B.b()
if(w===16){w=x.a7
w===$&&B.b()
x.lM(w)
x.lM(A.k9(w,8))
x.aa=x.a7=0}else if(w>=8){w=x.a7
w===$&&B.b()
x.lM(w)
x.a7=A.k9(x.a7,8)
x.aa=x.aa-8}},
a0l(){var x=this,w=x.aa
w===$&&B.b()
if(w>8){w=x.a7
w===$&&B.b()
x.lM(w)
x.lM(A.k9(w,8))}else if(w>0){w=x.a7
w===$&&B.b()
x.lM(w)}x.aa=x.a7=0},
qf(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.b()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.b()
r=w-r
w=s.k4
w===$&&B.b()
if(w>0){if(s.y===2)s.amq()
s.p4.My(s)
s.R8.My(s)
v=s.atq()
w=s.be
w===$&&B.b()
u=A.k9(w+3+7,3)
w=s.A
w===$&&B.b()
t=A.k9(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a81(x,r,d)
else if(t===u){s.hn(2+(d?1:0),3)
s.a1j($.bce(),$.bhP())}else{s.hn(4+(d?1:0),3)
r=s.p4.b
r===$&&B.b()
x=s.R8.b
x===$&&B.b()
s.aIM(r+1,x+1,v+1)
x=s.p1
x===$&&B.b()
r=s.p2
r===$&&B.b()
s.a1j(x,r)}s.a47()
if(d)s.a0l()
s.fr=s.id
s.NM()},
avI(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.b()
x=r-5
x=65535>x?x:65535
for(r=d===D.nU;;){w=s.k2
w===$&&B.b()
if(w<=1){s.NC()
w=s.k2
v=w===0
if(v&&r)return 0
if(v)break}v=s.id
v===$&&B.b()
w=s.id=v+w
s.k2=0
v=s.fr
v===$&&B.b()
u=v+x
if(w>=u){s.k2=w-u
s.id=u
s.qf(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.b()
if(w-v>=t-262)s.qf(!1)}r=d===D.kd
s.qf(r)
return r?3:1},
a81(d,e,f){var x,w=this
w.hn(f?1:0,3)
w.a0l()
w.Y=8
w.lM(e)
w.lM(A.k9(e,8))
x=(~e>>>0)+65536&65535
w.lM(x)
w.lM(A.k9(x,8))
x=w.ax
x===$&&B.b()
w.aGZ(x,d,e)},
NC(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
do{x=n.ay
x===$&&B.b()
w=n.k2
w===$&&B.b()
v=n.id
v===$&&B.b()
u=x-w-v
if(u===0&&v===0&&w===0){x=n.Q
x===$&&B.b()
u=x}else{x=n.Q
x===$&&B.b()
if(v>=x+x-262){w=n.ax
w===$&&B.b()
C.v.dd(w,0,x,w,x)
x=n.k1
t=n.Q
n.k1=x-t
n.id=n.id-t
x=n.fr
x===$&&B.b()
n.fr=x-t
x=n.cy
x===$&&B.b()
w=n.CW
w===$&&B.b()
v=w.$flags|0
s=x
r=s
do{--s
q=w[s]&65535
x=q>=t?q-t:0
v&2&&B.G(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&B.b()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&B.G(x)
x[s]=v}while(--r,r!==0)
u+=t}}x=m.c
w=m.d
w===$&&B.b()
if(x>=w)return
x=n.ax
x===$&&B.b()
r=n.aH7(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.b()
o=C.d.j1(p,o)
v=w[v+1]
w=n.dx
w===$&&B.b()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
avG(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.nU,w=$.nD.a,v=0;;){u=m.k2
u===$&&B.b()
if(u<262){m.NC()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.b()
t=m.dy
t===$&&B.b()
t=C.d.j1(u,t)
u=m.ax
u===$&&B.b()
s=m.id
s===$&&B.b()
u=u[s+2]
r=m.dx
r===$&&B.b()
r=m.cx=((t^u&255)&r)>>>0
u=m.CW
u===$&&B.b()
t=u[r]
v=t&65535
q=m.ch
q===$&&B.b()
p=m.at
p===$&&B.b()
q.$flags&2&&B.G(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.G(u)
u[r]=s}if(v!==0){u=m.id
u===$&&B.b()
t=m.Q
t===$&&B.b()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&B.b()
if(u!==2)m.fx=m.a4D(v)}u=m.fx
u===$&&B.b()
t=m.id
if(u>=3){t===$&&B.b()
o=m.A8(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.nD.b
if(s===$.nD)B.a1(B.wJ(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.b()
r=m.dy
r===$&&B.b()
r=C.d.j1(s,r)
s=m.ax
s===$&&B.b()
s=s[t+2]
q=m.dx
q===$&&B.b()
q=m.cx=((r^s&255)&q)>>>0
s=m.CW
s===$&&B.b()
r=s[q]
v=r&65535
p=m.ch
p===$&&B.b()
n=m.at
n===$&&B.b()
p.$flags&2&&B.G(p)
p[(t&n)>>>0]=r
s.$flags&2&&B.G(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&B.b()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&B.b()
r=C.d.j1(s,r)
u=t[u+1]
t=m.dx
t===$&&B.b()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.b()
t===$&&B.b()
o=m.A8(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.qf(!1)}x=d===D.kd
m.qf(x)
return x?3:1},
avH(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.nU,w=$.nD.a,v=0;;){u=l.k2
u===$&&B.b()
if(u<262){l.NC()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.b()
t=l.dy
t===$&&B.b()
t=C.d.j1(u,t)
u=l.ax
u===$&&B.b()
s=l.id
s===$&&B.b()
u=u[s+2]
r=l.dx
r===$&&B.b()
r=l.cx=((t^u&255)&r)>>>0
u=l.CW
u===$&&B.b()
t=u[r]
v=t&65535
q=l.ch
q===$&&B.b()
p=l.at
p===$&&B.b()
q.$flags&2&&B.G(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.G(u)
u[r]=s}u=l.fx
u===$&&B.b()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.nD.b
if(s===$.nD)B.a1(B.wJ(w))
if(u<s.b){u=l.id
u===$&&B.b()
t=l.Q
t===$&&B.b()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.b()
if(u!==2){u=l.a4D(v)
l.fx=u}else u=t
s=!1
if(u<=5)if(l.ok!==1){if(u===3){s=l.id
s===$&&B.b()
s=s-l.k1>4096}}else s=!0
if(s){l.fx=2
u=t}}else u=t
t=l.k3
if(t>=3&&u<=t){u=l.id
u===$&&B.b()
o=u+l.k2-3
n=l.A8(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.b()
r=l.dy
r===$&&B.b()
r=C.d.j1(s,r)
s=l.ax
s===$&&B.b()
s=s[t+2]
q=l.dx
q===$&&B.b()
q=l.cx=((r^s&255)&q)>>>0
s=l.CW
s===$&&B.b()
r=s[q]
v=r&65535
p=l.ch
p===$&&B.b()
m=l.at
m===$&&B.b()
p.$flags&2&&B.G(p)
p[(t&m)>>>0]=r
s.$flags&2&&B.G(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.qf(!1)}else{u=l.go
u===$&&B.b()
if(u!==0){u=l.ax
u===$&&B.b()
t=l.id
t===$&&B.b()
if(l.A8(0,u[t-1]&255))l.qf(!1)
l.id=l.id+1
l.k2=l.k2-1}else{l.go=1
u=l.id
u===$&&B.b()
l.id=u+1
l.k2=l.k2-1}}}x=l.go
x===$&&B.b()
if(x!==0){x=l.ax
x===$&&B.b()
w=l.id
w===$&&B.b()
l.A8(0,x[w-1]&255)
l.go=0}x=d===D.kd
l.qf(x)
return x?3:1},
a4D(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.nD.bG().d,g=i.id
g===$&&B.b()
x=i.k3
x===$&&B.b()
w=i.Q
w===$&&B.b()
w-=262
v=g>w?g-w:0
u=$.nD.bG().c
w=i.at
w===$&&B.b()
t=i.ax
t===$&&B.b()
s=i.ch
s===$&&B.b()
r=i.id+258
q=g+x
p=t[q-1]
o=t[q]
if(i.k3>=$.nD.bG().a)h=h>>>2
q=i.k2
q===$&&B.b()
if(u>q)u=q
n=r-258
m=x
l=g
do{A:{g=d+m
x=!0
if(t[g]===o)if(t[g-1]===p)if(t[d]===t[l]){k=d+1
g=t[k]!==t[l+1]}else{g=x
k=d}else{g=x
k=d}else{g=x
k=d}if(g)break A
l+=2;++k
do{++l;++k
g=!1
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
g=t[l]===t[k]&&l<r}}}}}}}}while(g)
j=258-(r-l)
if(j>m){i.k1=d
if(j>=u){m=j
break}g=n+j
p=t[g-1]
o=t[g]
m=j}l=n}d=s[d&w]&65535
if(d>v){--h
g=h!==0}else g=!1}while(g)
g=i.k2
if(m<=g)return m
return g},
aH7(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.b()
x=w>=x}else x=!0
if(x)return 0
v=r.a.ahE(f)
u=v.gC(0)
if(u===0)return 0
t=v.xV()
s=t.length
if(u>s)u=s
C.v.fI(d,e,e+u,t)
r.e+=u
r.d=A.bMI(t,r.d)
return u},
NM(){var x,w=this,v=w.x
v===$&&B.b()
x=w.f
x===$&&B.b()
w.b.aY3(x,v)
x=w.w
x===$&&B.b()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
axI(d){switch(d){case 0:return new A.lY(0,0,0,0,0)
case 1:return new A.lY(4,4,8,4,1)
case 2:return new A.lY(4,5,16,8,1)
case 3:return new A.lY(4,6,32,32,1)
case 4:return new A.lY(4,4,16,16,2)
case 5:return new A.lY(8,16,32,32,2)
case 6:return new A.lY(8,16,128,128,2)
case 7:return new A.lY(8,32,128,256,2)
case 8:return new A.lY(32,128,258,1024,2)
case 9:return new A.lY(32,258,258,4096,2)}return null}}
A.lY.prototype={}
A.aTt.prototype={
axx(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&B.b()
x=e.c
x===$&&B.b()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&B.G(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&B.b()
o=q[p]
d.$flags&2&&B.G(d)
d[o*2+1]=0
for(n=p+1,p=w!=null,m=0;n<573;++n){l=q[n]
o=l*2
k=o+1
r=d[d[k]*2+1]+1
if(r>t){++m
r=t}d[k]=r
j=e.b
j===$&&B.b()
if(l>j)continue
j=x[r]
s&2&&B.G(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.be
o===$&&B.b()
a0.be=o+h*(r+i)
if(p){o=a0.A
o===$&&B.b()
a0.A=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&B.G(x)
x[g]=p-1
p=g+1
x[p]=x[p]+2
x[t]=x[t]-1
m-=2}while(m>0)
for(r=t;r!==0;--r){l=x[r]
while(l!==0){--n
f=q[n]
s=e.b
s===$&&B.b()
if(f>s)continue
s=f*2
p=s+1
o=d[p]
if(o!==r){k=a0.be
k===$&&B.b()
a0.be=k+(r-o)*d[s]
d[p]=r}--l}}},
My(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&B.b()
x=h.c
x===$&&B.b()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&B.G(u)
u[o]=q
r&2&&B.G(s)
s[q]=0
p=q}else{x&2&&B.G(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&B.G(u)
u[n]=m
n=m*2
x&2&&B.G(g)
g[n]=1
r&2&&B.G(s)
s[m]=0
l=d.be
l===$&&B.b()
d.be=l-1
if(o){l=d.A
l===$&&B.b()
d.A=l-w[n+1]}}h.b=p
for(q=C.d.b1(n,2);q>=1;--q)d.Po(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.G(u)
u[1]=o
d.Po(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&B.G(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&B.G(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.Po(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.axx(d)
A.bGj(g,p,d.rx)}}
A.b2c.prototype={}
A.a8A.prototype={
acH(d,e,f){var x=d.length,w=A.bCi(D.ow,x<32768?x+64:null)
D.kur.aQe(A.bdS(d,D.un,null,null),w,e,!1,f)
return J.hQ(C.v.gaH(w.c),w.c.byteOffset,w.b)},
pe(d){return this.acH(d,null,15)}}
A.H9.prototype={
M(){return"ByteOrder."+this.b}}
A.av3.prototype={
gC(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
ank(d,e){var x=this.b
if(x==null)return A.bdS(B.a([],y.t),D.un,null,null)
return A.bdS(x,this.a,d,e)},
xV(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gC(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.k(B.dh(v,0,w,"position",null))
return J.hQ(C.v.gaH(s),t.b.byteOffset+t.c,x)}}
A.av4.prototype={
ahE(d){var x=this,w=x.ank(d,x.c)
x.c=x.c+w.gC(0)
return w}}
A.aAn.prototype={
fz(d){var x,w,v=this
if(v.b===v.c.length)v.awR()
x=v.c
w=v.b++
x.$flags&2&&B.G(x)
x[w]=d},
aY3(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.a2i(w-u)
C.v.fI(v,x,w,d)
t.b+=e},
a2i(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.v.fI(x,0,this.b,w)
this.c=x},
awR(){return this.a2i(null)},
gC(d){return this.b}}
A.aAo.prototype={
aY4(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===D.ow){x.fz(v)
x.fz(u)
x.fz(t)
x.fz(w)}else{x.fz(w)
x.fz(t)
x.fz(u)
x.fz(v)}}}
A.ei.prototype={
n(){var x=this.b
return++this.a<x.gC(x)},
gI(){return this.b.h(0,this.a)}}
A.mm.prototype={
M(){return"ChannelOrder."+this.b}}
A.An.prototype={
dq(){return new A.An(new Uint16Array(B.cI(this.a)))},
gcC(){return D.ht},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.hc
w=(x!=null?x:A.iy())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hy(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){return this.gad()},
gad(){var x,w=this.a
if(!C.dd.gX(w)){w=w[0]
x=$.hc
w=(x!=null?x:A.iy())[w]}else w=0
return w},
gav(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.hc
x=(w!=null?w:A.iy())[x]}else if(w>1){x=x[1]
w=$.hc
x=(w!=null?w:A.iy())[x]}else x=0
return x},
gar(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.hc
x=(w!=null?w:A.iy())[x]}else if(w>2){x=x[2]
w=$.hc
x=(w!=null?w:A.iy())[x]}else x=0
return x},
gaC(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.hc
x=(w!=null?w:A.iy())[x]}else if(w>3){x=x[3]
w=$.hc
x=(w!=null?w:A.iy())[x]}else x=0
return x},
gfd(){return this.a.length===2?this.gad():A.fe(this)},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1}
A.Ao.prototype={
dq(){return new A.Ao(new Float32Array(B.cI(this.a)))},
gcC(){return D.hq},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.G(x)
x[e]=f}},
gca(){var x=this.a
return!C.fB.gX(x)?x[0]:0},
gad(){var x=this.a
return!C.fB.gX(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.fB.gX(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1}
A.Ap.prototype={
dq(){return new A.Ap(new Float64Array(B.cI(this.a)))},
gcC(){return D.hr},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.G(x)
x[e]=f}},
gca(){var x=this.a
return!C.hT.gX(x)?x[0]:0},
gad(){var x=this.a
return!C.hT.gX(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.hT.gX(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1}
A.Aq.prototype={
dq(){return new A.Aq(new Int16Array(B.cI(this.a)))},
gcC(){return D.jc},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.mW.gX(x)?x[0]:0},
gad(){var x=this.a
return!C.mW.gX(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.mW.gX(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1}
A.Ar.prototype={
dq(){return new A.Ar(new Int32Array(B.cI(this.a)))},
gcC(){return D.jd},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.cd.gX(x)?x[0]:0},
gad(){var x=this.a
return!C.cd.gX(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.cd.gX(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1}
A.As.prototype={
dq(){return new A.As(new Int8Array(B.cI(this.a)))},
gcC(){return D.jb},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.mX.gX(x)?x[0]:0},
gad(){var x=this.a
return!C.mX.gX(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.mX.gX(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1}
A.Au.prototype={
dq(){var x=this.b
x===$&&B.b()
return new A.Au(this.a,x)},
gcC(){return D.ho},
gd5(){return null},
tb(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oN(x,7-d)&1}else x=0
return x},
vx(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.b()
this.b=e!==0?(x|C.d.j1(1,d))>>>0:(x&~(C.d.j1(1,d)&255))>>>0},
h(d,e){return this.tb(e)},
m(d,e,f){return this.vx(e,f)},
gca(){return this.tb(0)},
gad(){return this.tb(0)},
gav(){return this.tb(this.a===2?0:1)},
gar(){return this.tb(this.a===2?0:2)},
gaC(){return this.tb(this.a===2?1:3)},
gfd(){return this.a===2?this.tb(0):A.fe(this)},
yq(d,e,f,g){var x,w=this
w.vx(0,d)
x=w.a
if(x===2)w.vx(1,g)
else if(x>2){w.vx(1,e)
w.vx(2,f)
w.vx(3,g)}},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
gC(d){return this.a}}
A.Av.prototype={
dq(){return new A.Av(new Uint16Array(B.cI(this.a)))},
gcC(){return D.j9},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.dd.gX(x)?x[0]:0},
gad(){var x=this.a
return!C.dd.gX(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.dd.gX(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1}
A.Aw.prototype={
dq(){var x=this.b
x===$&&B.b()
return new A.Aw(this.a,x)},
gcC(){return D.hp},
gd5(){return null},
tc(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oN(x,6-(d<<1>>>0))&3}else x=0
return x},
vy(d,e){var x,w,v
if(d>=this.a)return
x=D.aSg[d]
w=C.c.T(e)
v=this.b
v===$&&B.b()
this.b=(v&x|C.d.j1(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.tc(e)},
m(d,e,f){return this.vy(e,f)},
gca(){return this.tc(0)},
gad(){return this.tc(0)},
gav(){return this.tc(this.a===2?0:1)},
gar(){return this.tc(this.a===2?0:2)},
gaC(){return this.tc(this.a===2?1:3)},
gfd(){return this.a===2?this.tc(0):A.fe(this)},
yq(d,e,f,g){var x,w=this
w.vy(0,d)
x=w.a
if(x===2)w.vy(1,g)
else if(x>2){w.vy(1,e)
w.vy(2,f)
w.vy(3,g)}},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
gC(d){return this.a}}
A.Ax.prototype={
dq(){return new A.Ax(new Uint32Array(B.cI(this.a)))},
gcC(){return D.ja},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.hU.gX(x)?x[0]:0},
gad(){var x=this.a
return!C.hU.gX(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.hU.gX(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1}
A.Ay.prototype={
dq(){return new A.Ay(this.a,new Uint8Array(B.cI(this.b)))},
gcC(){return D.hs},
gd5(){return null},
td(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?C.d.oN(x[0],4-(d<<2>>>0))&15:C.d.oN(x[1],4-((d&1)<<2))&15}return x},
vz(d,e){var x,w,v,u
if(d>=this.a)return
x=C.d.a1(C.c.T(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.G(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.G(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.td(e)},
m(d,e,f){return this.vz(e,f)},
gca(){return this.td(0)},
gad(){return this.td(0)},
gav(){return this.td(this.a===2?0:1)},
gar(){return this.td(this.a===2?0:2)},
gaC(){return this.td(this.a===2?1:3)},
gfd(){return this.a===2?this.td(0):A.fe(this)},
yq(d,e,f,g){var x,w=this
w.vz(0,d)
x=w.a
if(x===2)w.vz(1,g)
else if(x>2){w.vz(1,e)
w.vz(2,f)
w.vz(3,g)}},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
gC(d){return this.a}}
A.vK.prototype={
arN(d,e,f,g){var x=this.a
x.$flags&2&&B.G(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
dq(){return new A.vK(new Uint8Array(B.cI(this.a)))},
gcC(){return D.cq},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.v.gX(x)?x[0]:0},
gad(){var x=this.a
return!C.v.gX(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:255
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.v.gX(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.m(this).i("o.E"))
x=x===B.aC(w)}return x},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1}
A.anR.prototype={}
A.Wt.prototype={}
A.i2.prototype={
M(){return"Format."+this.b}}
A.Bj.prototype={
M(){return"FormatType."+this.b}}
A.Ix.prototype={
Dk(d){var x=$.bim()
if(!x.al(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dZ(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.n();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dZ(q,q.r,q.e);q.n();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Dk(o)+"\n"):r+("\t"+j.Dk(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dZ(q,q.r,q.e);o.n();){m=o.d
r+=m+"\n"
if(!q.al(m))q.m(0,m,new A.pF(B.t(v,u),new A.wz(B.t(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dZ(m,m.r,m.e);m.n();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Dk(k)+"\n"):r+("\t"+j.Dk(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.Zn.prototype={}
A.wz.prototype={
arW(d){d.a.aT(0,new A.auz(this))},
al(d){return this.a.al(d)},
h(d,e){var x=this.a
if(!x.al(e))x.m(0,e,new A.pF(B.t(y.S,y.r),new A.wz(B.t(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.pF.prototype={
aO9(d){d.a.aT(0,new A.auA(this))
d.b.a.aT(0,new A.auB(this))},
al(d){return this.a.al(d)},
h(d,e){if(typeof e=="string")e=D.HZ.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=D.HZ.h(0,e)
if(!B.jk(e))return
if(f instanceof A.BB)this.a.m(0,e,f)
else{x=$.bim().h(0,e)
if(x!=null)switch(x.b.a){case 1:break
case 2:break
case 3:break
case 4:break
case 5:break
case 6:break
case 7:break
case 8:break
case 9:break
case 10:break
case 11:break
case 12:break
case 13:break
case 0:break}}},
gjt(){var x=this.a.h(0,274)
return x==null?null:x.T(0)},
sjt(d){this.a.H(0,274)}}
A.pG.prototype={
M(){return"IfdValueType."+this.b}}
A.BB.prototype={}
A.ZG.prototype={
M(){return"FrameType."+this.b}}
A.iB.prototype={
gdT(){var x=this.x
return x===$?this.x=B.a([],y.g):x},
arZ(d,e,f,g){var x,w,v,u=this,t=d.gcC(),s=d.go0(),r=d.a
u.a1y(g,e,t,s,r==null?null:r.gd5())
t=d.b
if(t!=null)u.b=B.JX(t,y.N,y.u)
t=d.d
if(t!=null){s=y.N
u.d=B.JX(t,s,s)}u.gdT().push(u)
if(!f){x=d.gdT().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.oU(A.a_w((v===$?d.x=B.a([],t):v)[w],e,!1,g))}}},
arX(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.JX(s,y.N,y.u)
s=d.d
if(s!=null){x=y.N
t.d=B.JX(s,x,x)}t.gdT().push(t)
if(!e&&d.gdT().length>1){w=d.gdT().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.oU(A.mv((u===$?d.x=B.a([],s):u)[v],!1,!1))}}},
arY(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdT().push(j)
if(a5>4)throw B.k(A.bl0("An Image can only have 1-4 channels."))
if(a5===3)a6=D.oD
else if(a5===4)a6=D.oC
else{x=a5===1?D.uS:D.uR
a6=x}if(a5===1)a6=D.uS
else if(a5===2)a6=D.uR
else if(a5===3){if(a6!==D.oD&&a6!==D.uQ)a6=D.oD}else if(a5===4)if(a6!==D.uN&&a6!==D.oC&&a6!==D.uO&&a6!==D.uP)a6=D.oC
j.a43(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.dr(x.gaH(x))
v=J.hQ(e,f,null)
if(h===D.ho)a9=C.c.e1(b1*a5/8)
else if(h===D.hp){x=C.c.e1(b1*a5/4)
a9=x}else{x=b1*a5
if(h===D.hs)x=C.c.e1(x/2)
else{u=D.k8q.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.giT()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)C.v.fI(w,r,r+s,B.E9(v,q,q+s))
if(a5===3&&a6===D.uQ)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gad()
o.sad(o.gar())
o.sar(n)}else{x=a5===4
if(x&&a6===D.uO)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gad()
m=o.gav()
l=o.gar()
o.sad(o.gaC())
o.sav(l)
o.sar(m)
o.saC(n)}else if(x&&a6===D.uP)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gad()
m=o.gav()
l=o.gar()
o.sad(o.gaC())
o.sav(n)
o.sar(m)
o.saC(l)}else if(x&&a6===D.uN)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gad()
m=o.gav()
l=o.gar()
k=o.gaC()
o.sad(l)
o.sav(m)
o.sar(n)
o.saC(k)}}},
oU(d){var x=this
d.z=x.gdT().length
if(x.gdT().length===0||C.b.gab(x.gdT())!==d)x.gdT().push(d)
return d},
a43(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.k(B.c0("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.Zm(f)
this.a1y(d,e,g,i,j)},
a1y(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=C.c.e1(d*g/8)
w=new A.BD($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.e1(d/8)
w=new A.BD($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=C.c.e1(d*(g<<1>>>0)/8)
w=new A.BF($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.e1(d/4)
w=new A.BF($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?C.c.e1(d*1.5):C.c.e1(d/2)
w=new A.BG($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.e1(d/2)
w=new A.BG($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.pH(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.pH(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.BE(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.BE(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=new A.Jo(new Uint32Array(d*e*g),d,e,g)
break
case 6:v.a=new A.Jn(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.Jl(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.Jm(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=new A.Ji(new Uint16Array(d*e*g),d,e,g)
break
case 10:v.a=new A.Jj(new Float32Array(d*e*g),d,e,g)
break
case 11:v.a=new A.Jk(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gdi()+", "+x.gbl()+", "+x.gcC().b+", "+x.go0()+")"},
gdi(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbl(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gcC(){var x=this.a
x=x==null?null:x.gcC()
return x==null?D.cq:x},
gjK(){var x=this.a
x=x==null?null:x.gjK()
return x==null?D.fh:x},
gnL(){var x=this.e
return x==null?this.e=new A.Ix(B.t(y.N,y.P)):x},
gR(d){var x=this.a
return x.gR(x)},
xV(){var x=this.a
x=x==null?null:J.dr(x.gaH(x))
if(x==null){x=this.a
x=x==null?null:x.gaH(x)
if(x==null)x=C.v.gaH(new Uint8Array(0))
x=J.dr(x)}return x},
go0(){var x=this.a
x=x==null?null:x.gd5()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gBC(){var x=this.a
return(x==null?null:x.gd5())!=null},
hz(d,e,f,g){var x=this.a
x=x==null?null:x.hz(d,e,f,g)
if(x==null)x=new A.vK(new Uint8Array(0))
return x},
cM(d,e,f){var x=this.a
x=x==null?null:x.cM(d,e,f)
return x==null?new A.f7():x},
k5(d,e){return this.cM(d,e,null)},
eZ(d,e){if(d<0||d>=this.gdi()||e<0||e>=this.gbl())return new A.f7()
return this.cM(d,e,null)},
Xm(d,e,f){switch(f.a){case 0:return this.eZ(C.c.T(d),C.c.T(e))
case 1:case 3:return this.alA(d,e)
case 2:return this.alz(d,e)}},
alA(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=C.c.T(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=C.c.T(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.auV(v,u)
t=e.eZ(a0,x)
s=w>=e.gbl()?t:e.eZ(a0,w)
r=a1>=e.gdi()?t:e.eZ(a1,x)
q=a1>=e.gdi()||w>=e.gbl()?t:e.eZ(a1,w)
p=t.gaC()
o=r.gaC()
n=s.gaC()
m=q.gaC()
l=d.$4(p,o,n,m)
if(e.go0()===2||e.go0()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gaC()
o=r.gaC()
n=s.gaC()
m=q.gaC()
d=t.gad()
j=r.gad()
i=s.gad()
h=q.gad()
g=A.Ur(d,j,i,h,p,o,n,m,v,u,l)
d=t.gav()
j=r.gav()
i=s.gav()
h=q.gav()
f=A.Ur(d,j,i,h,p,o,n,m,v,u,l)
d=t.gar()
j=r.gar()
i=s.gar()
h=q.gar()
return e.hz(g,f,A.Ur(d,j,i,h,p,o,n,m,v,u,l),l)}return e.hz(d.$4(t.gad(),r.gad(),s.gad(),q.gad()),d.$4(t.gav(),r.gav(),s.gav(),q.gav()),d.$4(t.gar(),r.gar(),s.gar(),q.gar()),l)},
alz(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=C.c.T(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=C.c.T(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.auU()
r=e8.eZ(f0,x)
q=r.gaC()
p=f1<0
o=!p
n=!o||w<0?r:e8.eZ(f1,w)
m=w<0
l=m?r:e8.eZ(f0,w)
k=m||f2>=e8.gdi()?r:e8.eZ(f2,w)
j=f3>=e8.gdi()||m?r:e8.eZ(f3,w)
i=n.gaC()
h=l.gaC()
g=k.gaC()
f=j.gaC()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.eZ(f1,x)
a1=f2>=e8.gdi()?r:e8.eZ(f2,x)
a2=f3>=e8.gdi()?r:e8.eZ(f3,x)
a3=a0.gaC()
a4=a1.gaC()
a5=a2.gaC()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gbl()?r:e8.eZ(f1,v)
a9=v>=e8.gbl()?r:e8.eZ(f0,v)
b0=f2>=e8.gdi()||v>=e8.gbl()?r:e8.eZ(f2,v)
b1=f3>=e8.gdi()||v>=e8.gbl()?r:e8.eZ(f3,v)
b2=a8.gaC()
b3=a9.gaC()
b4=b0.gaC()
b5=b1.gaC()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gbl()?r:e8.eZ(f1,u)
b9=u>=e8.gbl()?r:e8.eZ(f0,u)
c0=f2>=e8.gdi()||u>=e8.gbl()?r:e8.eZ(f2,u)
c1=f3>=e8.gdi()||u>=e8.gbl()?r:e8.eZ(f3,u)
c2=b8.gaC()
c3=b9.gaC()
c4=c0.gaC()
c5=c1.gaC()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjK()!==D.ly
p=e8.a
d0=p==null?null:p.gdg()
if(d0==null)d0=0
d1=e8.gjK()===D.lx?-d0-1:0
if(e8.go0()===2||e8.go0()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aLU(B.a([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
d3=e9.$5(t,n.gad(),l.gad(),k.gad(),j.gad())
d4=e9.$5(t,n.gav(),l.gav(),k.gav(),j.gav())
d5=e9.$5(t,n.gar(),l.gar(),k.gar(),j.gar())
d6=e9.$5(t,a0.gad(),r.gad(),a1.gad(),a2.gad())
d7=e9.$5(t,a0.gav(),r.gav(),a1.gav(),a2.gav())
d8=e9.$5(t,a0.gar(),r.gar(),a1.gar(),a2.gar())
d9=e9.$5(t,a8.gad(),a9.gad(),b0.gad(),b1.gad())
e0=e9.$5(t,a8.gav(),a9.gav(),b0.gav(),b1.gav())
e1=e9.$5(t,a8.gar(),a9.gar(),b0.gar(),b1.gar())
e2=e9.$5(t,b8.gad(),b9.gad(),c0.gad(),c1.gad())
e3=e9.$5(t,b8.gav(),b9.gav(),c0.gav(),c1.gav())
e4=e9.$5(t,b8.gar(),b9.gar(),c0.gar(),c1.gar())
e5=e9.$5(s,d3,d6,d9,e2)
e6=e9.$5(s,d4,d7,e0,e3)
e7=e9.$5(s,d5,d8,e1,e4)
if(c9){if(e5<d1)e9=d1
else e9=e5>d0?d0:e5
if(e6<d1)p=d1
else p=e6>d0?d0:e6
if(e7<d1)o=d1
else o=e7>d0?d0:e7
if(c8<d1)m=d1
else m=c8>d0?d0:c8
return e8.hz(e9,p,o,m)}return e8.hz(e5,e6,e7,c8)},
aLU(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gaC()
p[w]=v
if(v!==0)x=(x|C.d.l0(1,w))>>>0}u=A.brG(p,e,f)
for(w=0;w<16;++w){t=d[w].gad()
o[w]=t}s=A.bdN(A.bgi(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gav()
o[w]=t}r=A.bdN(A.bgi(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gar()
o[w]=t}q=A.bdN(A.bgi(o,p,u,g),o,x)
if(!h)return this.hz(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.hz(s,r,q,t)},
yp(d,e,f){var x=this.a,w=x==null?null:x.gd5()
if(w!=null){x=this.a
if(x!=null)x.kK(d,e,A.Uy(w,f))
return}x=this.a
if(x!=null)x.ij(d,e,f.gad(),f.gav(),f.gar(),f.gaC())},
ab4(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gcC()
x=D.Iq.h(0,a3)
w=!1
if(a3===a1.gcC())if(a5===a1.go0()){v=a1.a
w=(v==null?a2:v.gd5())==null}if(w){u=A.mv(a1,!1,!1)
return u}w=a1.gdT()
v=y.N
s=y.S
for(;;){if(!(0<w.length)){t=a2
break}r=w[0]
q=r.a
p=q==null
o=p?a2:q.a
if(o==null)o=0
q=p?a2:q.b
if(q==null)q=0
p=r.e
p=p==null?a2:A.Zm(p)
u=A.bdL(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.JX(q,v,v):a2
q=u.a
n=q==null?a2:q.gd5()
q=u.a
q=q==null?a2:q.gd5()
m=q==null?a2:q.gcC()
if(m==null)m=a3
if(n!=null){l=B.t(s,s)
q=r.a
k=q==null?a2:q.cM(0,0,a2)
if(k==null)k=new A.f7()
for(q=u.a,q=q.gR(q),p=n.b>3,j=0;q.n();){i=q.gI()
h=C.c.af(k.glv()*255)
g=C.c.af(k.gkG()*255)
f=C.c.af(k.gl5()*255)
e=p?C.c.af(k.gl1()*255):0
d=(C.d.a1(h,0,255)|C.d.a1(g,0,255)<<8|C.d.a1(f,0,255)<<16|C.d.a1(e,0,255)<<24)>>>0
if(l.al(d)){o=l.h(0,d)
o.toString
i.sca(o)}else{l.m(0,d,j)
i.sca(j)
a0=A.brw(k,x,m,a5,a2)
if(p)n.aYd(j,a0.gad(),a0.gav(),a0.gar(),a0.gaC())
else n.aYc(j,a0.gad(),a0.gav(),a0.gar());++j}k.n()}}else if(!A.bAX(r,u,x))A.bl3(r,u,x)
t=u
break}t.toString
return t},
aO7(d,e){return this.ab4(null,d,e)}}
A.i8.prototype={
gd5(){return null}}
A.Ji.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.cI(w))
return new A.Ji(w,x.a,x.b,x.c)},
gcC(){return D.ht},
gjK(){return D.ly},
gaH(d){return C.dd.gaH(this.d)},
glW(){return 16},
giT(){return this.a*this.c*2},
gR(d){return A.bmB(this)},
gC(d){return this.d.byteLength},
gdg(){return 1},
hz(d,e,f,g){var x=new Uint16Array(4),w=new A.An(x)
x[0]=A.hy(d)
x[1]=A.hy(e)
x[2]=A.hy(f)
x[3]=A.hy(g)
x=w
return x},
cM(d,e,f){var x,w
if(f==null||!(f instanceof A.xf)||f.d!==this)f=A.bmB(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x=this.c,w=this.d,v=A.hy(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ij(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hy(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=A.hy(i)
else if(x>2){v[w+1]=A.hy(g)
v[w+2]=A.hy(h)
if(x>3)v[w+3]=A.hy(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.Jj.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.cI(w))
return new A.Jj(w,x.a,x.b,x.c)},
gcC(){return D.hq},
gjK(){return D.ly},
gaH(d){return C.fB.gaH(this.d)},
glW(){return 32},
gR(d){return A.bmC(this)},
gC(d){return this.d.byteLength},
gdg(){return 1},
giT(){return this.a*this.c*4},
hz(d,e,f,g){var x=A.byb(d,e,f,g)
return x},
cM(d,e,f){var x,w
if(f==null||!(f instanceof A.xg)||f.d!==this)f=A.bmC(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=f},
ij(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.G(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.Jk.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.cI(w))
return new A.Jk(w,x.a,x.b,x.c)},
gcC(){return D.hr},
gjK(){return D.ly},
gaH(d){return C.hT.gaH(this.d)},
gC(d){return this.d.byteLength},
glW(){return 64},
gR(d){return A.bmD(this)},
gdg(){return 1},
giT(){return this.a*this.c*8},
hz(d,e,f,g){var x=new Float64Array(4),w=new A.Ap(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cM(d,e,f){var x,w
if(f==null||!(f instanceof A.xh)||f.d!==this)f=A.bmD(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=f},
ij(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.G(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.Jl.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.cI(w))
return new A.Jl(w,x.a,x.b,x.c)},
gcC(){return D.jc},
gjK(){return D.lx},
gaH(d){return C.mW.gaH(this.d)},
gR(d){return A.bmE(this)},
gC(d){return this.d.byteLength},
gdg(){return 32767},
glW(){return 16},
giT(){return this.a*this.c*2},
hz(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int16Array(4),s=new A.Aq(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cM(d,e,f){var x,w
if(f==null||!(f instanceof A.xi)||f.d!==this)f=A.bmE(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ij(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.Jm.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.cI(w))
return new A.Jm(w,x.a,x.b,x.c)},
gcC(){return D.jd},
gjK(){return D.lx},
gaH(d){return C.cd.gaH(this.d)},
glW(){return 32},
giT(){return this.a*this.c*4},
gR(d){return A.bmF(this)},
gC(d){return this.d.byteLength},
gdg(){return 2147483647},
hz(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int32Array(4),s=new A.Ar(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cM(d,e,f){var x,w
if(f==null||!(f instanceof A.xj)||f.d!==this)f=A.bmF(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ij(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.Jn.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.cI(w))
return new A.Jn(w,x.a,x.b,x.c)},
gcC(){return D.jb},
gjK(){return D.lx},
gaH(d){return C.mX.gaH(this.d)},
giT(){return this.a*this.c},
gR(d){return A.bmG(this)},
gC(d){return this.d.byteLength},
gdg(){return 127},
glW(){return 8},
hz(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int8Array(4),s=new A.As(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cM(d,e,f){var x,w
if(f==null||!(f instanceof A.xk)||f.d!==this)f=A.bmG(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*(this.a*x)+d*x]=v},
ij(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.BD.prototype={
aYh(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aH()
this.d=x},
lZ(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cI(v))}x=w.f
x=x==null?null:x.dq()
return new A.BD(v,w.e,x,w.a,w.b,w.c)},
gcC(){return D.ho},
gjK(){return D.fh},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdg(){var x=this.f
x=x==null?null:x.gdg()
return x==null?1:x},
gaH(d){var x=this.d
x===$&&B.b()
return C.v.gaH(x)},
glW(){return 1},
gR(d){return A.aBO(this)},
hz(d,e,f,g){var x=new A.Au(4,0)
x.yq(C.c.T(d),C.c.T(e),C.c.T(f),C.c.T(g))
return x},
cM(d,e,f){if(f==null||!(f instanceof A.xl)||f.f!==this)f=A.aBO(this)
f.mt(d,e)
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aBO(w):x).mt(d,e)
w.r.iq(0,f)},
ij(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aBO(v):x).mt(d,e)
x=v.r
w=x.f.c
if(w>0){x.iq(0,f)
if(w===2)x.iq(1,i)
else if(w>2){x.iq(1,g)
x.iq(2,h)
if(w>3)x.iq(3,i)}}},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
giT(){return this.e},
gd5(){return this.f}}
A.BE.prototype={
lZ(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.cI(v))
x=w.e
x=x==null?null:x.dq()
return new A.BE(v,x,w.a,w.b,w.c)},
gcC(){return D.j9},
gjK(){return D.fh},
gaH(d){return C.dd.gaH(this.d)},
glW(){return 16},
gdg(){var x=this.e
x=x==null?null:x.gdg()
return x==null?65535:x},
giT(){return this.a*this.c*2},
gR(d){return A.bmH(this)},
gC(d){return this.d.byteLength},
hz(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Uint16Array(4),s=new A.Av(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cM(d,e,f){var x,w
if(f==null||!(f instanceof A.xm)||f.d!==this)f=A.bmH(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ij(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gd5(){return this.e}}
A.BF.prototype={
aYi(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aH()
this.d=x},
lZ(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cI(v))}x=w.f
x=x==null?null:x.dq()
return new A.BF(v,w.e,x,w.a,w.b,w.c)},
gcC(){return D.hp},
gjK(){return D.fh},
glW(){return 2},
gaH(d){var x=this.d
x===$&&B.b()
return C.v.gaH(x)},
gR(d){return A.aBP(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdg(){var x=this.f
x=x==null?null:x.gdg()
return x==null?3:x},
hz(d,e,f,g){var x=new A.Aw(4,0)
x.yq(C.c.T(d),C.c.T(e),C.c.T(f),C.c.T(g))
return x},
cM(d,e,f){if(f==null||!(f instanceof A.xn)||f.f!==this)f=A.aBP(this)
f.mt(d,e)
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aBP(w):x).mt(d,e)
w.r.ir(0,f)},
ij(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aBP(v):x).mt(d,e)
x=v.r
w=x.f.c
if(w>0){x.ir(0,f)
if(w===2)x.ir(1,i)
else if(w>2){x.ir(1,g)
x.ir(2,h)
if(w>3)x.ir(3,i)}}},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
giT(){return this.e},
gd5(){return this.f}}
A.Jo.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.cI(w))
return new A.Jo(w,x.a,x.b,x.c)},
gcC(){return D.ja},
gjK(){return D.fh},
gaH(d){return C.hU.gaH(this.d)},
giT(){return this.a*this.c*4},
glW(){return 32},
gdg(){return 4294967295},
gR(d){return A.bmI(this)},
gC(d){return this.d.byteLength},
hz(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Uint32Array(4),s=new A.Ax(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cM(d,e,f){var x,w
if(f==null||!(f instanceof A.xo)||f.d!==this)f=A.bmI(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ij(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.BG.prototype={
aYj(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aH()
this.d=x},
lZ(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cI(v))}x=w.f
x=x==null?null:x.dq()
return new A.BG(v,w.e,x,w.a,w.b,w.c)},
gcC(){return D.hs},
gjK(){return D.fh},
gaH(d){var x=this.d
x===$&&B.b()
return C.v.gaH(x)},
gR(d){return A.aBQ(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdg(){var x=this.f
x=x==null?null:x.gdg()
return x==null?15:x},
glW(){return 4},
hz(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new A.Ay(4,new Uint8Array(2))
t.yq(x,w,v,u)
x=t
return x},
cM(d,e,f){if(f==null||!(f instanceof A.xp)||f.e!==this)f=A.aBQ(this)
f.mt(d,e)
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aBQ(w):x).mt(d,e)
w.r.iu(0,f)},
ij(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aBQ(v):x).mt(d,e)
x=v.r
w=x.e.c
if(w>0){x.iu(0,f)
if(w===2)x.iu(1,i)
else if(w>2){x.iu(1,g)
x.iu(2,h)
if(w>3)x.iu(3,i)}}},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
giT(){return this.e},
gd5(){return this.f}}
A.pH.prototype={
lZ(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.cI(v))
x=w.e
x=x==null?null:x.dq()
return new A.pH(v,x,w.a,w.b,w.c)},
gcC(){return D.cq},
gjK(){return D.fh},
gaH(d){return C.v.gaH(this.d)},
giT(){return this.a*this.c},
glW(){return 8},
gR(d){return A.bmJ(this)},
gC(d){return this.d.byteLength},
gdg(){var x=this.e
x=x==null?null:x.gdg()
return x==null?255:x},
hz(d,e,f,g){var x=C.c.T(C.c.a1(d,0,255)),w=C.c.T(C.c.a1(e,0,255)),v=C.c.T(C.c.a1(f,0,255)),u=C.c.T(C.c.a1(g,0,255)),t=new A.Wt(new Uint8Array(4))
t.arN(x,w,v,u)
x=t
return x},
cM(d,e,f){var x,w
if(f==null||!(f instanceof A.xq)||f.d!==this)f=A.bmJ(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k5(d,e){return this.cM(d,e,null)},
kK(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*(this.a*x)+d*x]=v},
ij(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gd5(){return this.e}}
A.BQ.prototype={
M(){return"Interpolation."+this.b}}
A.xf.prototype={
dq(){var x=this
return new A.xf(x.a,x.b,x.c,x.d)},
gcC(){return D.ht},
gC(d){return this.d.c},
gd5(){return null},
gk_(){return this.a},
glB(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.hc
w=(x!=null?x:A.iy())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hy(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gad()},
sca(d){this.sad(d)},
gad(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.hc
w=(x!=null?x:A.iy())[w]}else w=0
return w},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hy(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.hc
x=(w!=null?w:A.iy())[x]}else if(w>1){x=x.d[this.c+1]
w=$.hc
x=(w!=null?w:A.iy())[x]}else x=0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hy(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=A.hy(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gar(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.hc
x=(w!=null?w:A.iy())[x]}else if(w>2){x=x.d[this.c+2]
w=$.hc
x=(w!=null?w:A.iy())[x]}else x=0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hy(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=A.hy(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.hc
x=(w!=null?w:A.iy())[x]}else if(w>3){x=x.d[this.c+3]
w=$.hc
x=(w!=null?w:A.iy())[x]}else x=1
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hy(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.hy(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glv(){return this.gad()/1},
gkG(){return this.gav()/1},
gl5(){return this.gar()/1},
gl1(){return this.gaC()/1},
gfd(){return this.d.c===2?this.gad():A.fe(this)},
d9(d){var x=this
if(x.d.c>0){x.sad(d.gad())
x.sav(d.gav())
x.sar(d.gar())
x.saC(d.gaC())}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xf){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=J.bh(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xg.prototype={
dq(){var x=this
return new A.xg(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcC(){return D.hq},
gk_(){return this.a},
glB(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&B.G(w)
w[x+e]=f}},
gca(){return this.gad()},
sca(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.G(w)
w[x]=d}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+1]=d}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sar(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+2]=d}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saC(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+3]=d}},
glv(){return this.gad()/1},
gkG(){return this.gav()/1},
gl5(){return this.gar()/1},
gl1(){return this.gaC()/1},
gfd(){return this.d.c===2?this.gad():A.fe(this)},
d9(d){var x=this
x.sad(d.gad())
x.sav(d.gav())
x.sar(d.gar())
x.saC(d.gaC())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xg){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=J.bh(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xh.prototype={
dq(){var x=this
return new A.xh(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcC(){return D.hr},
gk_(){return this.a},
glB(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&B.G(w)
w[x+e]=f}},
gca(){return this.gad()},
sca(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.G(w)
w[x]=d}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+1]=d}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sar(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+2]=d}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saC(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+3]=d}},
glv(){return this.gad()/1},
gkG(){return this.gav()/1},
gl5(){return this.gar()/1},
gl1(){return this.gaC()/1},
gfd(){return this.d.c===2?this.gad():A.fe(this)},
d9(d){var x=this
x.sad(d.gad())
x.sav(d.gav())
x.sar(d.gar())
x.saC(d.gaC())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xh){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=J.bh(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xi.prototype={
dq(){var x=this
return new A.xi(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcC(){return D.jc},
gk_(){return this.a},
glB(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gad()},
sca(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:32767
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glv(){return this.gad()/32767},
gkG(){return this.gav()/32767},
gl5(){return this.gar()/32767},
gl1(){return this.gaC()/32767},
gfd(){return this.d.c===2?this.gad():A.fe(this)},
d9(d){var x=this
x.sad(d.gad())
x.sav(d.gav())
x.sar(d.gar())
x.saC(d.gaC())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xi){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=J.bh(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xj.prototype={
dq(){var x=this
return new A.xj(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcC(){return D.jd},
gk_(){return this.a},
glB(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gad()},
sca(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:2147483647
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glv(){return this.gad()/2147483647},
gkG(){return this.gav()/2147483647},
gl5(){return this.gar()/2147483647},
gl1(){return this.gaC()/2147483647},
gfd(){return this.d.c===2?this.gad():A.fe(this)},
d9(d){var x=this
x.sad(d.gad())
x.sav(d.gav())
x.sar(d.gar())
x.saC(d.gaC())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xj){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=J.bh(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xk.prototype={
dq(){var x=this
return new A.xk(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcC(){return D.jb},
gk_(){return this.a},
glB(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gad()},
sca(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:127
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glv(){return this.gad()/127},
gkG(){return this.gav()/127},
gl5(){return this.gar()/127},
gl1(){return this.gaC()/127},
gfd(){return this.d.c===2?this.gad():A.fe(this)},
d9(d){var x=this
x.sad(d.gad())
x.sav(d.gav())
x.sar(d.gar())
x.saC(d.gaC())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xk){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=J.bh(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xl.prototype={
dq(){var x=this
return new A.xl(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.f.f},
gcC(){return D.ho},
gk_(){return this.a},
glB(){return this.b},
mt(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+C.d.bS(x,3)
v.d=x&7},
gI(){return this},
n(){var x,w=this,v=++w.a,u=w.f
if(v===u.a){w.a=0
v=++w.b
w.d=0
w.c=w.e=w.e+u.e
return v<u.b}x=u.c
if(u.f!=null||x===1){if(++w.d>7){w.d=0;++w.c}}else{v*=x
w.d=v&7
w.c=w.e+C.d.bS(v,3)}v=w.c
u=u.d
u===$&&B.b()
return v<u.byteLength},
FG(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
if(w>=x.length)return 0
return C.d.oN(x[w],v)&1},
kh(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FG(d):0
else x=w.D8(this.FG(0),d)
return x},
iq(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a1(C.c.T(e),0,1)
s=D.d2H[w]
v=C.d.j1(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kh(e)},
m(d,e,f){return this.iq(e,f)},
gca(){return this.FG(0)},
sca(d){this.iq(0,d)},
gad(){return this.kh(0)},
sad(d){this.iq(0,d)},
gav(){return this.f.c===2?this.kh(0):this.kh(1)},
sav(d){this.iq(this.f.c===2?0:1,d)},
gar(){return this.f.c===2?this.kh(0):this.kh(2)},
sar(d){this.iq(this.f.c===2?0:2,d)},
gaC(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.v1(x.FG(0))
else{v=w.c
if(v===2)w=x.kh(1)
else w=v<4?w.gdg():x.kh(3)}return w},
saC(d){this.iq(this.f.c===2?1:3,d)},
glv(){return this.kh(0)/this.f.gdg()},
gkG(){return this.gav()/this.f.gdg()},
gl5(){return this.gar()/this.f.gdg()},
gl1(){return this.gaC()/this.f.gdg()},
gfd(){return this.f.c===2?this.kh(0):A.fe(this)},
d9(d){var x=this,w=x.f,v=w.f
if(v!=null)x.iq(0,A.Uy(v,d))
else{x.iq(0,d.gad())
v=d.gav()
w=w.c===2
x.iq(w?0:1,v)
v=d.gar()
x.iq(w?0:2,v)
v=d.gaC()
x.iq(w?1:3,v)}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xl){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.kh(0)!==x.h(e,0))return!1
if(v>1){if(u.kh(1)!==x.h(e,1))return!1
if(v>2){if(u.kh(2)!==x.h(e,2))return!1
if(v>3)if(u.kh(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xm.prototype={
dq(){var x=this
return new A.xm(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.d.e},
gcC(){return D.j9},
gk_(){return this.a},
glB(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
ey(d){var x=this.d,w=x.e
if(w!=null)x=w.D8(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.ey(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){this.sad(d)},
gad(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.L1(x.d[this.c])
return x},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gav(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.KU(w.d[x.c])
return w},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gar(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.KP(w.d[x.c])
return w},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaC(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:w.gdg()}else w=v.v1(w.d[x.c])
return w},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glv(){return this.gad()/this.d.gdg()},
gkG(){return this.gav()/this.d.gdg()},
gl5(){return this.gar()/this.d.gdg()},
gl1(){return this.gaC()/this.d.gdg()},
gfd(){return this.d.c===2?this.gad():A.fe(this)},
d9(d){var x=this,w=x.d.e
if(w!=null)x.sad(A.Uy(w,d))
else{x.sad(d.gad())
x.sav(d.gav())
x.sar(d.gar())
x.saC(d.gaC())}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xm){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.ey(0)!==x.h(e,0))return!1
if(v>1){if(u.ey(1)!==x.h(e,1))return!1
if(v>2){if(u.ey(2)!==x.h(e,2))return!1
if(v>3)if(u.ey(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xn.prototype={
dq(){var x=this
return new A.xn(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.f.f},
gcC(){return D.hp},
gaaa(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gk_(){return this.a},
glB(){return this.b},
mt(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.gaaa()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+C.d.bS(v,3)
u.d=v&7},
gI(){return this},
n(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gaaa()
x.d=w&7
x.c=x.e+C.d.bS(w,3)}w=x.c
v=v.d
v===$&&B.b()
return w<v.length},
FH(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
return C.d.oN(x[w],v)&3},
ki(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FH(d):0
else x=w.D8(this.FH(0),d)
return x},
ir(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a1(C.c.T(e),0,3)
s=D.agv[C.d.bS(w,1)]
v=C.d.j1(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ki(e)},
m(d,e,f){return this.ir(e,f)},
gca(){return this.FH(0)},
sca(d){this.ir(0,d)},
gad(){return this.ki(0)},
sad(d){this.ir(0,d)},
gav(){return this.f.c===2?this.ki(0):this.ki(1)},
sav(d){this.ir(this.f.c===2?0:1,d)},
gar(){return this.f.c===2?this.ki(0):this.ki(2)},
sar(d){this.ir(this.f.c===2?0:2,d)},
gaC(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.v1(x.FH(0))
else{v=w.c
if(v===2)w=x.ki(1)
else w=v<4?w.gdg():x.ki(3)}return w},
saC(d){this.ir(this.f.c===2?1:3,d)},
glv(){return this.ki(0)/this.f.gdg()},
gkG(){return this.gav()/this.f.gdg()},
gl5(){return this.gar()/this.f.gdg()},
gl1(){return this.gaC()/this.f.gdg()},
gfd(){return this.f.c===2?this.ki(0):A.fe(this)},
d9(d){var x=this,w=x.f,v=w.f
if(v!=null)x.ir(0,A.Uy(v,d))
else{x.ir(0,d.gad())
v=d.gav()
w=w.c===2
x.ir(w?0:1,v)
v=d.gar()
x.ir(w?0:2,v)
v=d.gaC()
x.ir(w?1:3,v)}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xn){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.ki(0)!==x.h(e,0))return!1
if(v>1){if(u.ki(1)!==x.h(e,1))return!1
if(v>2){if(u.ki(2)!==x.h(e,2))return!1
if(v>3)if(u.ki(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xo.prototype={
dq(){var x=this
return new A.xo(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcC(){return D.ja},
gk_(){return this.a},
glB(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gad()},
sca(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:4294967295
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glv(){return this.gad()/4294967295},
gkG(){return this.gav()/4294967295},
gl5(){return this.gar()/4294967295},
gl1(){return this.gaC()/4294967295},
gfd(){return this.d.c===2?this.gad():A.fe(this)},
d9(d){var x=this
x.sad(d.gad())
x.sav(d.gav())
x.sar(d.gar())
x.saC(d.gaC())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xo){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=J.bh(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xp.prototype={
dq(){var x=this
return new A.xp(x.a,x.b,x.c,x.d,x.e)},
gC(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.e.f},
gcC(){return D.hs},
gk_(){return this.a},
glB(){return this.b},
mt(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.e
w=x.c*4
v=x.e
if(w===4)x=e*v+C.d.bS(d,1)
else if(w===8)x=e*v+d
else{x=e*v
x=w===16?x+(d<<1>>>0):x+C.d.bS(d*w,3)}u.c=x
x=d*w
u.d=w>7?x&4:x&7},
gI(){return this},
n(){var x,w,v,u=this,t=u.e
if(++u.a===t.a){u.a=0
x=++u.b
u.d=0
u.c=x*t.e
return x<t.b}w=t.c
x=t.f!=null||w===1
v=u.d
if(x){x=v+4
u.d=x
if(x>7){u.d=0;++u.c}}else{x=u.d=v+(w<<2>>>0)
while(x>7){x-=8
u.d=x;++u.c}}x=u.c
t=t.d
t===$&&B.b()
return x<t.length},
FI(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.b()
return C.d.oN(x[w],v)&15},
kf(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.FI(d):0
else x=w.D8(this.FI(0),d)
return x},
iu(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a1(C.c.T(e),0,15)
s=w===4?15:240
v=C.d.j1(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kf(e)},
m(d,e,f){return this.iu(e,f)},
gca(){return this.FI(0)},
sca(d){this.iu(0,d)},
gad(){return this.kf(0)},
sad(d){this.iu(0,d)},
gav(){return this.e.c===2?this.kf(0):this.kf(1)},
sav(d){this.iu(this.e.c===2?0:1,d)},
gar(){return this.e.c===2?this.kf(0):this.kf(2)},
sar(d){this.iu(this.e.c===2?0:2,d)},
gaC(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.v1(x.FI(0))
else{v=w.c
if(v===2)w=x.kf(1)
else w=v<4?w.gdg():x.kf(3)}return w},
saC(d){this.iu(this.e.c===2?1:3,d)},
glv(){return this.kf(0)/this.e.gdg()},
gkG(){return this.gav()/this.e.gdg()},
gl5(){return this.gar()/this.e.gdg()},
gl1(){return this.gaC()/this.e.gdg()},
gfd(){return this.e.c===2?this.kf(0):A.fe(this)},
d9(d){var x=this,w=x.e,v=w.f
if(v!=null)x.iu(0,A.Uy(v,d))
else{x.iu(0,d.gad())
v=d.gav()
w=w.c===2
x.iu(w?0:1,v)
v=d.gar()
x.iu(w?0:2,v)
v=d.gaC()
x.iu(w?1:3,v)}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xp){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){v=u.e.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.kf(0)!==x.h(e,0))return!1
if(v>1){if(u.kf(1)!==x.h(e,1))return!1
if(v>2){if(u.kf(2)!==x.h(e,2))return!1
if(v>3)if(u.kf(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.xq.prototype={
dq(){var x=this
return new A.xq(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.d.e},
gcC(){return D.cq},
gk_(){return this.a},
glB(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
ey(d){var x=this.d,w=x.e
if(w!=null)x=w.D8(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.ey(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(C.c.a1(f,0,255))
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){var x=this.d.d,w=this.c,v=C.c.T(C.c.a1(d,0,255))
x.$flags&2&&B.G(x)
x[w]=v},
gad(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.L1(x.d[this.c])
return x},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(C.c.a1(d,0,255))
v.$flags&2&&B.G(v)
v[x]=w}},
gav(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.KU(w.d[x.c])
return w},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(C.c.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v+1]=x}},
gar(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.KP(w.d[x.c])
return w},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(C.c.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaC(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.v1(w.d[x.c])
return w},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(C.c.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v+3]=x}},
glv(){return this.gad()/this.d.gdg()},
gkG(){return this.gav()/this.d.gdg()},
gl5(){return this.gar()/this.d.gdg()},
gl1(){return this.gaC()/this.d.gdg()},
gfd(){return this.d.c===2?this.gad():A.fe(this)},
d9(d){var x=this,w=x.d.e
if(w!=null)x.sca(A.Uy(w,d))
else{x.sad(d.gad())
x.sav(d.gav())
x.sar(d.gar())
x.saC(d.gaC())}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xq){x=B.S(u,B.m(u).i("o.E"))
x=B.aC(x)
w=B.S(e,B.m(e).i("o.E"))
return x===B.aC(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.ey(0)!==x.h(e,0))return!1
if(v>1){if(u.ey(1)!==x.h(e,1))return!1
if(v>2){if(u.ey(2)!==x.h(e,2))return!1
if(v>3)if(u.ey(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.m(this).i("o.E"))
return B.aC(x)},
$icd:1,
$ica:1}
A.f7.prototype={
dq(){return new A.f7()},
gk_(){return 0},
glB(){return 0},
gC(d){return 0},
gcC(){return D.cq},
gd5(){return null},
h(d,e){return 0},
m(d,e,f){},
gca(){return 0},
sca(d){},
gad(){return 0},
sad(d){},
gav(){return 0},
sav(d){},
gar(){return 0},
sar(d){},
gaC(){return 0},
saC(d){},
glv(){return 0},
gkG(){return 0},
gl5(){return 0},
gl1(){return 0},
gfd(){return 0},
d9(d){},
gI(){return this},
n(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.f7},
gv(d){return 0},
gR(d){return new A.ei(this)},
$icd:1,
$ica:1}
A.aVT.prototype={
asg(d,e){var x=this,w=d.a.giT(),v=x.b,u=(d.gdi()-1)*v,t=(d.gbl()-1)*w,s=x.e
switch(e){case 2:s!==$&&B.aH()
x.e=u
x.f!==$&&B.aH()
x.f=-v
x.r!==$&&B.aH()
x.r=w
break
case 3:s!==$&&B.aH()
x.e=t+u
x.f!==$&&B.aH()
x.f=-v
x.r!==$&&B.aH()
x.r=-w
break
case 4:s!==$&&B.aH()
x.e=t
x.f!==$&&B.aH()
x.f=v
x.r!==$&&B.aH()
x.r=-w
break
case 5:s!==$&&B.aH()
x.e=0
x.f!==$&&B.aH()
x.f=w
x.r!==$&&B.aH()
x.r=v
break
case 6:s!==$&&B.aH()
x.e=t
x.f!==$&&B.aH()
x.f=-w
x.r!==$&&B.aH()
x.r=v
break
case 7:s!==$&&B.aH()
x.e=t+u
x.f!==$&&B.aH()
x.f=-w
x.r!==$&&B.aH()
x.r=-v
break
case 8:s!==$&&B.aH()
x.e=u
x.f!==$&&B.aH()
x.f=w
x.r!==$&&B.aH()
x.r=-v
break
default:s!==$&&B.aH()
x.e=0
x.f!==$&&B.aH()
x.f=v
x.r!==$&&B.aH()
x.r=w
break}}}
A.alj.prototype={
anm(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
for(x=a1,w=0,v=0,u=0,t=0,s=0,r=0,q=0,p=0,o=255,n=0;n<a5;++n,x=m){m=x+a3
for(l=x,k=0;k<a4;++k,l+=a2){j=a0[l+e]
i=a0[l]
t+=j
p|=j
o&=j
w+=i
s+=i*j
if(d){h=a0[l+1]
g=a0[l+2]
v+=h
u+=g
r+=h*j
q+=g*j}}}f.a=w
f.b=v
f.c=u
f.d=t
f.e=s
f.f=r
f.r=q
f.w=p!==o}}
A.Zw.prototype={
M(){return"FlipDirection."+this.b}}
A.a_A.prototype={
k(d){return"ImageException: "+this.a},
$ibQ:1}
A.tK.prototype={
a4(){return new A.adW(B.a([],y._),B.aku())}}
A.adW.prototype={
w5(d){return this.aI3(d)},
aI3(a0){var x=0,w=B.A(y.o),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$w5=B.B(function(a1,a2){if(a1===1){u.push(a2)
x=v}for(;;)switch(x){case 0:e=s.c
e.toString
e=B.b0(e,C.H,y.J)
e.toString
r=e
q=s.c.aM(y.cB).f
s.U(new A.aWo(s))
x=2
return B.v(B.wm(C.cn,y.o),$async$w5)
case 2:v=4
p=B.a([],y.a7)
for(e=s.w,j=e.length,i=y.cU,h=0;h<e.length;e.length===j||(0,B.u)(e),++h){o=e[h]
g=$.a6.ai$.x.h(0,o).gae()
g.toString
J.dj(p,i.a(g))}x=7
return B.v(A.akx(p),$async$w5)
case 7:n=a2
p=B.b1('[\\\\/:*?"<>|]',!0,!1,!1)
m=C.e.ff(B.df(a0.b,p," "))
p=J.cz(m)===0?"kundali":B.n(m)+" - kundali"
x=8
return B.v($.bt8().vb(null,n,C.Qu,null,p+".pdf",null,C.R0,"application/pdf",null,C.Rt,C.Ru),$async$w5)
case 8:l=a2
if(l!=null)q.LH(B.aIV(null,null,null,null,null,C.L,null,B.R(r.gah1(),null,null,null,null,null,null,null,null),null,C.pf,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
d=u.pop()
k=B.af(d)
B.bsx().$1("PDF: "+B.n(k))
q.LH(B.aIV(null,null,null,null,null,C.L,null,B.R(r.gah0(),null,null,null,null,null,null,null,null),null,C.pf,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.U(new A.aWp(s))
x=t.pop()
break
case 6:return B.y(null,w)
case 1:return B.x(u.at(-1),w)}})
return B.z($async$w5,w)},
F(d){var x,w,v,u,t,s=this,r=null,q=B.b0(d,C.H,y.J)
q.toString
x=s.ghu().ex($.akX().$1(s.a.d),y.F)
w=B.js(x)
v=B.rx(r,B.vs(r,new A.aWq(s,d)),B.R(q.gH5(),r,r,r,r,r,r,r,r),r)
u=w==null
if(u)t=r
else{t=s.y?B.N4(new B.pf(2,r,r,B.K(d).ax.c,r,r,r,r),20):D.Xm
t=B.ary(t,B.R(q.gHW(),r,r,r,r,r,r,r,r),new A.aWr(s,w))}if(u){if(x.gjr())q=C.iN
else q=B.R(x.gkn()!=null?q.gHz():q.gAy(),r,r,r,r,r,r,r,r)
q=B.cc(q,r,r)}else q=B.asq(new A.aWs(s,w,q),s.x,y.cg)
return B.n_(v,r,q,t,C.uI,r)},
aFG(d){var x,w,v,u,t,s,r=null
for(x=this.w,w=y.cl;x.length<d.length;)x.push(new B.bw(r,w))
w=B.a([],y.p)
for(v=B.eT(d,0,y.l),u=J.b2(v.a),v=v.b,t=new B.ea(u,v);t.n();){s=t.c
s=s>=0?new B.h(v+s,u.gI()):B.a1(B.bR())
w.push(new B.aJ(C.vK,new B.kr(C.ky,C.N,new B.fC(s.b,x[s.a]),r),r))}return B.lJ(B.cc(new B.cB(new B.a5(0,640,0,1/0),B.aA(w,C.o,C.f,C.i,0),r),r,r),r,D.VD,C.a4)}}
A.aaD.prototype={
F(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.H.a(B.K(a1).c.h(0,B.am(y.x)))
a0.toString
x=B.b0(a1,C.H,y.J)
x.toString
w=new B.cS(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aQ0(this)
s=this.c
s=B.Or(s.z,s.d)
r=B.eN(s,0,B.is(9,"count",y.S),B.a_(s).c).eN(0)
x=x.gabB()
s=v.h(0,600)
s.toString
q=y.p
s=B.a([B.R(x,d,d,d,d,B.ag(s,13,C.j,1.4,d),d,d,d),C.ao],q)
for(p=0;p<r.length;p=o){x=B.a([],q)
for(o=p+3,n=p;n<o;++n){m=B.a([],q)
if(n>p)m.push(C.fL)
if(n>=r.length)l=C.ih
else{l=w.cO(r[n].a)
l=B.a([B.R(l,d,d,d,d,B.c4().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,C.S,15,C.z,$.ah?1.5499999999999998:1.4,d),d,d,d),B.bP(d,d,C.q,a0,d,d,d,1.2,d,d,d,d,d),C.bX],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.u)(k),++i){h=k[i]
g=w.cO(h.a)
g=B.R(g,d,d,d,d,B.c4().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,C.S,13,C.j,$.ah?1.5499999999999998:1.4,d),d,d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.b5(B.a([g,B.R(f,d,d,d,d,B.c4().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.S,13,C.j,$.ah?1.5499999999999998:1.4,d),d,d,d)],q),C.o,C.eP,C.i,0))}l=B.aA(l,C.an,C.f,C.i,0)}m.push(new B.d8(1,C.aJ,l,d))
C.b.N(x,m)}s.push(new B.d8(1,C.aJ,B.b5(x,C.F,C.f,C.i,0),d))}return B.aA(s,C.o,C.f,C.i,0)}}
A.VL.prototype={
F(d){var x,w,v,u,t,s=null,r=y.H.a(B.K(d).c.h(0,B.am(y.x))),q=r.c.h(0,500)
q.toString
q=new A.amw(q)
x=y.p
w=B.a([],x)
v=this.c
if(v!=null){u=q.$0()
t=r.d.h(0,500)
t.toString
C.b.N(w,B.a([B.b5(B.a([u,new B.aJ(C.lf,B.R(v,s,s,s,s,B.cE(17,1.35,t),s,s,s),s),q.$0()],x),C.o,C.f,C.i,0),C.ao],x))}w.push(B.bp(B.ew(new A.amv(this)),1,s))
return new B.aJ(D.Vw,new A.a0e(B.aA(w,C.an,C.f,C.i,0),D.Vx,s),s)}}
A.VK.prototype={
lY(a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=y.H.a(B.K(a8).c.h(0,B.am(y.x)))
a7.toString
x=B.b0(a8,C.H,y.J)
x.toString
w=new B.cS(x)
v=$.ah
u=a7.d.h(0,500)
u.toString
t=a7.b.h(0,950)
t.toString
s=this.e
r=s.z
q=s.c
p=new A.amt(r)
o=p.$1(C.x)
n=B.CC(o.a,p.$1(C.M).a)
p=r.a.b
m=C.b.b9(C.u,p)
l=v?x.gqR()+" (\u0935\u093f.\u0938\u0902.)":x.gqR()+" (BS)"
k=B.dN(q,!0,!1,v)
j=v?x.gqR()+" (\u0908.\u0938\u0902.)":x.gqR()+" (AD)"
i=B.dN(q,!1,!1,v)
h=x.gxQ()
g=B.iD(q,v)
f=x.gxy()
s=B.v8(s.e,s.f,s.r,v)
e=x.gH1()
p=w.dR(0,p)
d=x.gC5()
a0=w.dR(0,o.b)
a1=x.gkC()
a2=w.hP(o.d)
a3=x.guC()
a4=B.n(new A.ams(v).$1(o.e))
a5=x.gCS()
a6=n.a==="Shukla"?x.gpE():x.gpD()
return B.ew(new A.amr(this,B.a([new B.h(l,k),new B.h(j,i),new B.h(h,g),new B.h(f,s),new B.h(e,p),new B.h(d,a0),new B.h(a1,a2+" \xb7 "+a3+" "+a4),new B.h(a5,a6+" "+w.rz(n.c))],y.h),new A.amq(u,a7,t),a9,m,r,u,x,t))}}
A.a_U.prototype={
gn6(){var x=this.e
return x===$?this.e=new B.cS(this.c):x},
gbB(){var x=this.f
return x===$?this.f=this.a.z:x},
gjw(){var x,w=this,v=w.r
if(v===$){x=B.bdF(w.gbB(),w.a.d,new B.ac(Date.now(),0,!1).ev())
w.r!==$&&B.a4()
w.r=x
v=x}return v},
gI3(){var x,w,v,u,t,s=this,r=s.w
if(r===$){x=B.nf(s.gjw(),s.a,!1)
w=x.gVR()
v=x.gSs()
u=x.gof()
t=x.gaa7()
s.w!==$&&B.a4()
r=s.w=new B.afg([t,v,w,u])}return r},
OH(d){var x=this.d.h(0,d)
if(x==null)x=null
else x=J.cR(x,this.x?1:0)
B.cK(x)
return x==null?"":x},
aJo(d){return C.c.af(C.c.q(d,360)/30)},
a1K(d){var x=C.c.af(d*60),w=""+C.d.b1(x,60)+"\xb0"+C.e.fe(C.d.k(C.d.q(x,60)),2,"0")+"'"
return this.x?B.aU(w):w},
a4U(d,e){return new B.X(B.a([d,e],y.X),new A.avT(this),y.A).b_(0," \u2013 ")},
gaN0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.y
if(h===$){x=j.c
w=x.gRC()
v=j.atb()
u=x.gAm()
t=j.aGI()
x=x.gahi()
s=y.p
r=B.a([],s)
for(q=j.x,p=j.a,o=0;o<9;++o){n=C.ah[o]
m=j.gn6().cO(n)
l=B.nf(j.gjw(),p,!1).aW0(n)
l=q?l.b:l.a
C.b.N(r,B.a([new A.l1(m,i),new A.k4(l,i,i)],s))}k=B.a([new B.h(w,v),new B.h(u,t),new B.h(x,new A.oJ(r,i))],y.I)
j.y!==$&&B.a4()
j.y=k
h=k}return h},
gaNr(){var x,w,v,u,t,s=this,r=s.z
if(r===$){x=B.a([],y.I)
for(w=s.gayu(),v=J.d5(w),w=[v.ig(w,9),v.jx(w,9)],v=s.c,u=0;u<2;++u){t=w[u]
x.push(new B.h(v.gST(),new A.a9N(t.eN(0),null)))}s.z!==$&&B.a4()
s.z=x
r=x}return r},
gaPs(){var x,w=this,v=w.as
if(v===$){x=new A.aw_(w).$0()
w.as!==$&&B.a4()
w.as=x
v=x}return v},
atb(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gbB(),g=h.az(C.x).b,f=g.d,e=C.b.b9(C.cU,f),d=g.b,a0=C.b.b9(C.u,d),a1=j.a,a2=B.rm(a1).a,a3=Math.abs(C.d.b1(a2,6e7)),a4=B.brK(j.gjw(),a1),a5=new A.avM(j),a6=y.E,a7=B.a([],a6),a8=j.c,a9=a8.gxy(),b0=j.x,b1=B.v8(a1.e,a1.f,a1.r,b0),b2=a8.gUx(),b3=C.c.ao(a1.w,4)
if(b0)b3=B.aU(b3)
x=a8.gUG()
w=C.c.ao(a1.x,4)
if(b0)w=B.aU(w)
v=a8.gaiA()
a2=a2<0?"-":"+"
a2="UTC"+a2+C.d.b1(a3,60)+":"+C.e.fe(C.d.k(C.d.q(a3,60)),2,"0")
if(b0)a2=B.aU(a2)
u=a8.goV()
t=j.gn6()
h=t.dR(0,h.a.b)
s=a8.guL()
r=t.dR(0,d)
q=a8.gt0()
d=C.T.h(0,C.b.b9(C.u,d))
d.toString
d=t.cO(d)
p=a8.gkC()
o=t.hP(f)
n=a8.guC()
m=g.e
l=""+m
b0=b0?B.aU(l):l
a1=[new B.h(a9,b1),new B.h(b2,b3),new B.h(x,w),new B.h(v,a2),new B.h(u,h),new B.h(s,r),new B.h(q,d),new B.h(p,o+" \xb7 "+n+" "+b0),new B.h(a8.gLN(),t.cO(C.c4[C.d.q(C.b.b9(C.cU,f),9)])),new B.h(a8.gAj(),C.mr[e][m-1]),new B.h(a8.gD7(),t.WZ(C.qF[e])),new B.h(a8.gJj(),t.afM(C.qx[e])),new B.h(a8.gKM(),t.akC(C.qL[e])),new B.h(a8.gUn(),t.ajt(C.qr[a0])),new B.h(a8.gWz(),t.KG(a1.gv0()))]
t=y.s
k=0
for(;k<15;++k){h=a1[k]
a7.push(B.a([h.a,h.b],t))}h=a4.a
return new A.oJ(B.a([new A.nj(i,a7,i,i),new A.l1(a8.gSU(),i),new A.nj(i,B.a([B.a([a8.gJa(),a5.$1(h[1])],t),B.a([a8.gJb(),a5.$1(h[2])],t),B.a([a8.guo(),a5.$1(h[0])],t),B.a([a8.gDo(),a5.$1(h[4])],t)],a6),i,i),new A.k4(j.OH(h[3]),i,i)],y.p),i)},
aGI(){var x,w,v,u=this,t=null,s=new A.avV(u),r=u.gbB(),q=r.a,p=q.b,o=C.b.b9(C.u,p),n=C.c.af(C.c.q(r.az(C.x).b.a,360)/30),m=u.c,l=B.a([m.gAC(),m.gHn(),m.gS1(),m.gt0(),m.gkC(),m.gLN(),m.gx3()],y.s)
q=B.a([s.$3(m.goV(),q,1)],y.E)
for(x=0;x<9;++x){w=C.ah[x]
q.push(s.$3(u.gn6().cO(w),r.az(w).b,r.az(w).c))}r=u.gn6()
v=y.p
q=B.a([new A.nj(l,q,D.cXP,t),new A.k4(new B.dg(new B.ao(C.ah,new A.avU(u),y.j),r.gXH(),y.cF).b_(0,", "),m.gaii(),t)],v)
l=u.d
if(l.gcI(l))C.b.N(q,B.a([new A.l1(m.goV()+": "+r.dR(0,p),t),new A.k4(u.OH("t_lagna"+o),t,t),new A.l1(m.guL()+": "+r.dR(0,C.u[n]),t),new A.k4(u.OH("t_moon"+n),t,t)],v))
return new A.oJ(q,t)},
gayu(){var x,w=this,v=w.at
if(v===$){x=new A.avO(w).$0()
w.at!==$&&B.a4()
w.at=x
v=x}return v},
aJT(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.gbB(),m=B.Vp(n),l=new A.avW(p),k=new A.avY(p),j=p.c,i=j.gLD(),h=y.s,g=B.a([j.gAC(),j.gRx(),j.gRt(),j.gRv(),j.gRw(),j.gRu(),j.gKq()],h),f=y.E,e=B.a([],f)
for(x=p.gI3().a[0].gfZ(),x=x.gR(x);x.n();){w=x.gI()
v=w.a
u=w.b
w=B.a([p.gn6().cO(v)],h)
for(t=u.a,t=[t[4],t[0],t[2],t[3],t[1],t[5]],s=0;s<6;++s)w.push(k.$1(t[s]))
e.push(w)}x=j.gLE()
w=j.gRm()
h=B.a([j.gx3()],h)
for(t=p.x,r=1;r<=12;++r){q=""+r
h.push(t?B.aU(q):q)}h.push(j.gKq())
f=B.a([],f)
for(s=0;s<7;++s){v=C.cu[s]
f.push(l.$2(p.gn6().cO(v),B.alA(v,n)))}f.push(l.$2(j.gKq(),m))
return new A.oJ(B.a([new A.l1(i,o),new A.nj(g,e,D.dHi,o),new A.k4(x,o,o),new A.l1(w,o),new A.nj(h,f,D.bUB,o)],y.p),o)},
aCY(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new A.avS(k),h=new A.avR(k),g=k.gbB(),f=B.avJ(g,k.a.gv0()),e=k.gn6()
f=new B.X(f,e.gXH(),B.a_(f).i("X<1,d>")).b_(0,", ")
x=k.c
w=x.gUr()
v=x.gUs()
u=h.$1(x.gAC())
t=y.E
s=B.a([],t)
for(r=0;r<9;++r){q=C.ah[r]
s.push(i.$2(e.cO(q),g.az(q).b.a))}g=x.gUq()
x=h.$1(x.gx3())
t=B.a([],t)
for(e=B.eT(k.gI3().a[1],0,y.i),p=J.b2(e.a),e=e.b,o=new B.ea(p,e),n=k.x;o.n();){m=o.c
m=m>=0?new B.h(e+m,p.gI()):B.a1(B.bR())
l=""+(m.a+1)
if(n)l=B.aU(l)
t.push(i.$2(l,m.b))}return new A.oJ(B.a([new A.k4(f,w,j),new A.l1(v,j),new A.nj(u,s,D.xL,j),new A.l1(g,j),new A.nj(x,t,D.xL,j)],y.p),j)},
aM0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gbB(),g=B.bfm(h,j.a.d,3,1),f=B.eN(g,0,B.is(24,"count",y.S),B.a_(g).c).eN(0)
h=B.bfl(h)
g=new A.avZ()
x=y.p
w=B.a([],x)
for(v=B.a_(f),u=v.c,v=v.i("fa<1>"),t=y.s,s=y.E,r=0;r<f.length;r+=8){q=B.a([],x)
if(r>0)q.push(C.fL)
p=B.a([],s)
for(o=new B.fa(f,r,i,v),o.oz(f,r,i,u),o=o.ig(0,8),n=o.$ti,o=new B.bC(o,o.gC(0),n.i("bC<ay.E>")),n=n.i("ay.E");o.n();){m=o.d
if(m==null)m=n.a(m)
l=j.gn6()
k=m.d
k.toString
p.push(B.a([l.KL(k),j.a4U(m.b,m.c)],t))}q.push(new B.d8(1,C.aJ,new A.nj(i,p,D.au0,i),i))
C.b.N(w,q)}v=j.c
x=B.a([B.b5(w,C.F,C.f,C.i,0),new A.l1(v.gKj(),i)],x)
if(!new B.ao(h,g,B.a_(h).i("ao<1>")).gR(0).n())x.push(new A.k4(v.gWY(),i,i))
for(h=C.b.gR(h),g=new B.io(h,g);g.n();){w=h.gI().a
x.push(new A.k4(B.bsQ(v,w),B.bsS(v,w),i))}return new A.oJ(x,i)}}
A.oJ.prototype={
F(d){return B.ew(new A.aRv(this))}}
A.l1.prototype={
F(d){var x=null,w=y.H.a(B.K(d).c.h(0,B.am(y.x))).d.h(0,500)
w.toString
return new B.aJ(D.Vn,B.R(this.c,x,x,x,x,B.ag(w,15,C.z,1.4,x),x,x,x),x)}}
A.k4.prototype={
F(d){var x,w,v,u,t=null,s=this.c
if(s.length===0)return C.ih
x=y.H.a(B.K(d).c.h(0,B.am(y.x)))
x.toString
w=B.a([],y.R)
v=this.d
if(v!=null){u=x.b.h(0,950)
u.toString
w.push(B.db(t,t,t,t,t,t,t,t,t,B.ag(u,13,C.j,1.4,t).ab8(C.cp),v+": "))}w.push(B.db(t,t,t,t,t,t,t,t,t,t,s))
s=B.db(w,t,t,t,t,t,t,t,t,t,t)
x=x.b.h(0,700)
x.toString
return new B.aJ(C.vM,B.NH(s,t,t,B.ag(x,13,C.j,1.4,t),t),t)}}
A.nj.prototype={
F(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=y.H.a(B.K(d).c.h(0,B.am(y.x)))
m.toString
x=new A.b2P(m)
w=y.S
v=B.t(w,y.bA)
u=this.e
w=B.eT(u==null?C.hE:u,0,w)
u=J.b2(w.a)
w=w.b
t=new B.ea(u,w)
while(t.n()){s=t.c
s=s>=0?new B.h(w+s,u.gI()):B.a1(B.bR())
v.m(0,s.a,new B.mq(s.b))}w=B.a([],y.aY)
u=this.c
if(u!=null){t=m.d.h(0,500)
t.toString
w.push(x.$2(u,B.ag(t,13,C.j,1.4,n)))}for(u=B.eT(this.d,0,y.bF),t=J.b2(u.a),u=u.b,s=new B.ea(t,u),r=m.b,m=m.a;s.n();){q=s.c
q=q>=0?new B.h(u+q,t.gI()):B.a1(B.bR())
p=r.h(0,700)
p.toString
p=B.c4().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(p,C.S,13,C.j,$.ah?1.5499999999999998:1.4,n)
o=(q.a&1)===0?m.h(0,200).bf(0.45):n
w.push(x.$3(q.b,p,o))}return B.bf1(n,w,v,C.O2)}}
A.a9N.prototype={
F(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=y.p,j=B.a([],k)
for(x=this.c,w=B.a_(x),v=w.c,w=w.i("fa<1>"),u=y.x,t=y.H,s=0;s<x.length;s+=3){r=B.a([],k)
for(q=new B.fa(x,s,l,w),q.oz(x,s,l,v),q=q.ig(0,3),p=q.$ti,q=new B.bC(q,q.gC(0),p.i("bC<ay.E>")),p=p.i("ay.E");q.n();){o=q.d
if(o==null)o=p.a(o)
n=o.a
m=o.b
o=t.a(B.K(d).c.h(0,B.am(u))).d.h(0,500)
o.toString
r.push(new B.d8(1,C.aJ,new B.aJ(C.lj,B.aA(B.a([B.R(n,l,l,l,l,B.c4().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(o,C.S,13,C.j,$.ah?1.5499999999999998:1.4,l),C.b9,l,l),C.bX,new B.p7(1,new B.kr(C.ky,C.N,new B.aT(320,320,m,l),l),l)],k),C.o,C.eO,C.i,0),l),l))}j.push(new B.d8(1,C.aJ,B.b5(r,C.o,C.f,C.i,0),l))}return B.aA(j,C.o,C.f,C.i,0)}}
A.a0e.prototype={
F(d){var x,w,v=this,u=null,t=y.H.a(B.K(d).c.h(0,B.am(y.x)))
t.toString
if(B.K(d).ax.a===C.af)return B.bP(u,v.c,C.q,u,u,B.la(t),u,u,u,v.d,u,u,u)
x=t.d.h(0,500)
x.toString
w=t.c.h(0,500)
w.toString
t=t.a.h(0,100).bf(0.7)
return B.fg(new B.aJ(v.d,v.c,u),u,u,new A.abW(x,w,t,u),C.Q)}}
A.abW.prototype={
b5(d,e){var x,w,v,u,t=this,s=0+e.a,r=0+e.b,q=new B.w(0,0,s,r),p=t.d
if(p!=null){$.a0()
x=B.aK()
x.r=p.gt()
d.eT(q,x)}$.a0()
w=B.aK()
w.b=C.b7
w.c=1.8
p=t.b
w.r=p.gt()
v=B.aK()
v.b=C.b7
v.c=0.7
v.r=p.gt()
d.eT(q.dz(-0.9),w)
d.eT(q.dz(-4.5),v)
p=q.dz(-6.5)
x=B.aK()
x.b=C.b7
x.c=0.5
x.r=t.c.bf(0.7).gt()
d.eT(p,x)
for(s=[new B.i(0,0).a_(0,D.k9K),new B.i(s,0).a_(0,D.k9A),new B.i(0,r).a_(0,D.k9p),new B.i(s,r).a_(0,D.k9E)],u=0;u<4;++u)t.aGE(d,s[u])},
aGE(d,e){var x,w,v,u,t,s,r
$.a0()
x=B.aK()
x.r=this.b.gt()
for(w=d.a,v=e.a,u=e.b,t=0;t<4;++t){J.aR(w.save())
w.translate(v,u)
w.rotate((t*3.141592653589793/2+0.7853981633974483)*180/3.141592653589793,0,0)
s=B.oj(D.k9g,7,3.6)
r=x.cT()
w.drawOval(B.d1(s),r)
r.delete()
w.restore()}$.a0()
w=B.aK()
v=this.d
w.r=(v==null?C.du:v).gt()
d.jh(e,2.6,w)
w=B.aK()
w.r=this.c.gt()
d.jh(e,1.6,w)},
ez(d){return!d.b.j(0,this.b)||!d.c.j(0,this.c)||!J.f(d.d,this.d)}}
A.a2M.prototype={
T(d){return 4278190080},
k(d){return B.C(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.a3(e)!==B.C(this))return!1
return e instanceof A.a2M},
gv(d){return this.T(0)}}
A.a2T.prototype={
M(){return"PdfPageMode."+this.b}}
A.aBh.prototype={
as5(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bwM()
r.e!==$&&B.aH()
p=r.e=new A.a2V(p,new A.aBj(r),!1,i)
x=B.a([],y.f)
w=y.N
v=y.K
u=A.xe(B.an(["/Type",D.kb4],w,v),v)
t=r.b++
s=y.s
u=new A.a2S(x,r,t,0,u,p,B.a([],s),q,q,0)
t=r.c
t.D(0,u)
v=A.xe(B.an(["/Type",D.kb9],w,v),v)
x=r.b++
p=new A.a2L(u,f,r,x,0,v,p,B.a([],s),q,q,0)
t.D(0,p)
r.d!==$&&B.aH()
r.d=p},
gaQ_(){var x,w,v,u=this.as
if(u==null){x=$.bhz()
u=new B.ct(new B.ac(Date.now(),0,!1).xR())
w=J.nW(32,y.S)
for(v=0;v<32;++v)w[v]=x.xm(256)
u=this.as=new Uint8Array(B.cI(C.uL.f1(u.a_(u,w)).a))}return u},
QX(d,e){return this.aLY(d,!1)},
aLY(d,e){var x=0,w=B.A(y.o),v=this,u,t,s,r,q,p,o,n,m
var $async$QX=B.B(function(f,g){if(f===1)return B.x(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.Lj(null,y.K)
n=B.aM(y.a)
m=B.a([],y.s)
for(u=v.c.gR(0),t=new B.io(u,new A.aBi()),s=o.a;t.n();){r=u.gI()
r.rq()
if(r instanceof A.a2R)s.m(0,"/Info",new A.eK(r.a,r.b))
n.D(0,r)}q=new A.tL(v.gaQ_(),D.kbh,!1)
s.m(0,"/ID",A.a2K(B.a([q,q],y.e),y.aI))
u=v.d
u===$&&B.b()
new A.a2Z(o,n,p,m,null,null,0).mg(u,d)
return B.y(null,w)}})
return B.z($async$QX,w)},
Ln(d){return this.alR(!1)},
alR(d){var x=0,w=B.A(y.D),v,u=this
var $async$Ln=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:v=A.bbd(new A.aBk(u,!1),y.D)
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$Ln,w)}}
A.kM.prototype={
ia(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.dA(B.bf(f,32,!1,y.S))
f+=2}e.dA(new B.ct("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.en(1)
s=e.a
r=e.b++
s.$flags&2&&B.G(s)
s[r]=10
if(!(t instanceof A.cC)&&!(t instanceof A.kM)){s=B.bf(f,32,!1,v)
e.en(f)
C.v.pZ(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.ec||t instanceof A.tL||t instanceof A.kM||t instanceof A.cC)
else s=!1
if(s){e.en(1)
s=e.a
r=e.b++
s.$flags&2&&B.G(s)
s[r]=32}}t.ia(d,e,f)}if(w)e.kD(10)}if(f!=null)e.dA(B.bf(f-2,32,!1,y.S))
e.dA(new B.ct("]"))},
ajg(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.awf(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.u)(u),++v)x.m(0,u[v],!0)
C.b.W(u)
C.b.N(u,new B.b9(x,B.m(x).i("b9<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.kM)return this.a===e.a
return!1},
gv(d){return B.fY(this.a)}}
A.Vm.prototype={
f1(d){var x,w,v,u,t,s=d.length,r=C.d.b1(s+3,4),q=new Uint8Array(r*5+2)
for(x=0,w=0;w<s;){q[x]=0
v=x+1
q[v]=0
q[x+2]=0
q[x+3]=0
q[x+4]=0
r=s-w
switch(r){case 3:u=(d[w]<<24|d[w+1]<<16|d[w+2]<<8|0)>>>0
break
case 2:u=(d[w]<<24|d[w+1]<<16|0)>>>0
break
case 1:u=(d[w]<<24|0)>>>0
break
default:u=(d[w]<<24|d[w+1]<<16|d[w+2]<<8|d[w+3]|0)>>>0}if(u===0&&r>=4){q[x]=122
w+=4
x=v
continue}for(t=4;t>=0;--t){q[x+t]=33+C.d.q(u,85)
u=u/85|0}if(r<4){x+=r+1
break}w+=4
x+=5}v=x+1
q[x]=126
q[v]=62
return C.v.dM(q,0,v+1)}}
A.c7.prototype={
k(d){var x=null,w=new A.CF(new Uint8Array(65536))
this.ia(new A.ex(0,0,this,D.kbg,B.a([],y.s),x,x,0,y.a),w,x)
return B.qC(C.v.dM(w.a,0,w.b),0,x)}}
A.xd.prototype={
ia(d,e,f){e.dA(new B.ct("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.xd)return!0
return!1},
gv(d){return 218159}}
A.a2N.prototype={}
A.cC.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
ia(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.dA(B.bf(f,32,!1,y.S))
e.dA(D.aRR)
w.b=0
w.c=1
if(x){e.kD(10)
w.a=f+2
x=this.a
w.b=new B.b9(x,B.m(x).i("b9<1>")).ku(0,0,new A.aBf())}this.a.aT(0,new A.aBg(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.dA(B.bf(f,32,!1,y.S))}e.dA(D.aS7)},
al(d){return this.a.al(d)},
bU(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dZ(x,x.r,x.e),v=this.a;w.n();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.kM&&s instanceof A.kM){C.b.N(s.a,t.a)
s.ajg()}else if(t instanceof A.cC&&s instanceof A.cC)s.bU(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cC)return this.a===e.a
return!1},
gv(d){return B.fY(this.a)}}
A.Lk.prototype={
ia(d,e,f){var x,w,v=this,u="/Filter",t=A.Lj(v.a,y.K),s=t.a
if(s.al(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.cI(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,D.kb2)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.Vm().f1(x)
s.m(0,u,D.kb1)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.fX(x.length))
t.ia(d,e,f)
if(f!=null)e.kD(10)
e.dA(new B.ct("stream\n"))
e.dA(x)
e.dA(new B.ct("\nendstream"))}}
A.eK.prototype={
ia(d,e,f){e.dA(new B.ct(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.eK)return this.a===e.a&&this.b===e.b
return!1},
gv(d){return C.d.gv(this.a)+C.d.gv(this.b)}}
A.ec.prototype={
ia(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.dA(new B.ct(s))
return}u=B.a([],y.t)
for(s=new B.ct(s),r=y.V,s=new B.bC(s,s.gC(0),r.i("bC<bI.E>")),r=r.i("bI.E");s.n();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
C.b.N(u,new B.ct(C.e.fe(C.d.ly(v,16),2,"0")))}else u.push(v)}e.dA(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.ec)return this.a===e.a
return!1},
gv(d){return C.e.gv(this.a)}}
A.fX.prototype={
ia(d,e,f){A.bmy(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.fX)return this.a===e.a
return!1},
gv(d){return C.c.gv(this.a)}}
A.jQ.prototype={
ia(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.en(1)
v=e.a
u=e.b++
v.$flags&2&&B.G(v)
v[u]=32}A.bmy(e,x[w])}},
mg(d,e){return this.ia(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.jQ)return this.a===e.a
return!1},
gv(d){return B.fY(this.a)}}
A.a2Y.prototype={
M(){return"PdfVersion."+this.b}}
A.a2V.prototype={}
A.ex.prototype={
aVz(d){var x=d.b
d.dA(new B.ct(""+this.a+" "+this.b+" obj\n"))
this.D5(d)
d.dA(new B.ct("endobj\n"))
return x},
D5(d){this.c.ia(this,d,null)
d.kD(10)}}
A.adV.prototype={}
A.CF.prototype={
en(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
C.v.pZ(w,0,v)
this.a=w},
kD(d){var x,w
this.en(1)
x=this.a
w=this.b++
x.$flags&2&&B.G(x)
x[w]=d},
dA(d){var x=this,w=J.bh(d)
x.en(w.gC(d))
C.v.pZ(x.a,x.b,d)
x.b=x.b+w.gC(d)},
aWe(d){var x,w,v,u,t,s=this
if(d.length===0)s.kD(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.ct("% "+u+"\n")
s.en(t.gC(0))
C.v.pZ(s.a,s.b,t)
s.b=s.b+t.gC(0)}}}}
A.a2W.prototype={
M(){return"PdfStringFormat."+this.b}}
A.tL.prototype={
aH0(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.en(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.en(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=110
break
case 13:d.en(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.en(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=114
break
case 9:d.en(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.en(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=116
break
case 8:d.en(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.en(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=98
break
case 12:d.en(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.en(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=102
break
case 40:d.en(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.en(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=40
break
case 41:d.en(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.en(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=41
break
case 92:d.en(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.en(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=92
break
default:d.en(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=v}}},
a5j(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.kD(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.en(1)
t=d.a
s=d.b++
t.$flags&2&&B.G(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.en(1)
t=d.a
s=d.b++
t.$flags&2&&B.G(t)
t[s]=u}d.kD(62)
break
case 1:d.kD(40)
this.aH0(d,e)
d.kD(41)
break}},
ia(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a5j(e,x.a)
x.a5j(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.tL)return this.a===e.a
return!1},
gv(d){return B.fY(this.a)}}
A.Li.prototype={
M(){return"PdfCrossRefEntryType."+this.b}}
A.ly.prototype={
auQ(d,e,f){var x,w,v={}
v.a=e
x=new A.aBq(v,d)
w=f[0]
x.$2(w,this.e===D.n7?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.ly)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gv(d){return this.c}}
A.a2Z.prototype={
a9b(d,e,f){var x,w,v,u,t,s
d.dA(new B.ct(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.u)(f),++w){v=f[w]
u=C.e.fe(C.d.k(v.c),10,"0")
t=C.e.fe(C.d.k(v.b),5,"0")
s=v.e===D.n7?" n ":" f "
s=new B.ct(u+" "+t+s)
d.en(s.gC(0))
C.v.pZ(d.a,d.b,s)
d.b=d.b+s.gC(0)
d.en(1)
s=d.a
t=d.b++
s.$flags&2&&B.G(s)
s[t]=10}},
ia(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.dA(new B.ct("%PDF-"+B.n(x)+"\n"))
e.dA(D.chU)
e.aWe("https://github.com/DavBfr/dart_pdf")
w=B.a([],y.d)
for(v=n.b,v=B.ch(v,v.r,B.m(v).c),u=v.$ti.c;v.n();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.ct(""+r+" "+q+" obj\n")
e.en(p.gC(0))
C.v.pZ(e.a,e.b,p)
e.b=e.b+p.gC(0)
t.D5(e)
t=new B.ct("endobj\n")
e.en(t.gC(0))
C.v.pZ(e.a,e.b,t)
e.b=e.b+t.gC(0)
w.push(new A.ly(s,D.n7,r,q))}n.a.a.m(0,"/Root",new A.eK(d.a,d.b))
switch(m){case 0:o=n.aFB(d,e,w)
break
case 1:o=n.aFA(d,e,w)
break
default:o=null}e.dA(new B.ct("startxref\n"+B.n(o)+"\n%%EOF\n"))},
mg(d,e){return this.ia(d,e,null)},
aFB(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
C.b.e8(f,new A.aBp())
x=Math.max(o.c,C.b.gab(f).a+1)
w=B.a([],y.d)
w.push(D.kbj)
v=e.b
e.dA(new B.ct("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.u)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a9b(e,t,w)
C.b.W(w)
t=p}w.push(q)}o.a9b(e,t,w)
e.dA(new B.ct("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.fX(x))
u.ia(d,e,null)
e.kD(10)
return v},
aFA(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
C.b.e8(f,new A.aBn())
x=Math.max(this.c,C.b.gab(f).a+1)
w=x+1
f.push(new A.ly(i,D.n7,x,0))
v=this.a.a
v.m(0,"/Type",D.kb7)
v.m(0,"/Size",new A.fX(w))
u=y.t
t=B.a([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.u)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.ber(t))
n=B.a([1,Math.max(1,C.d.b1(C.d.gaN1(i)+7,8)),1],u)
v.m(0,"/W",A.ber(n))
m=C.b.h3(n,new A.aBo())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.u)(f),++p)k=f[p].auQ(l,k,n)
j=e.b
new A.ex(x,0,A.bmv(!0,J.dr(C.b6.gaH(l)),!1,!1,v),d.d,B.a([],y.s),null,null,0,y.cK).aVz(e)
return j}}
A.adX.prototype={}
A.a2O.prototype={
rq(){var x,w,v
this.DZ()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aYP())}}
A.a2X.prototype={
M(){return"PdfTextRenderingMode."+this.b}}
A.Ff.prototype={}
A.a2P.prototype={
aNC(){this.e.dA(new B.ct("W n "))},
aie(){var x=this.c
if(!x.gX(0)){this.e.dA(new B.ct("Q "))
this.b=x.jR(0)}},
Yl(){var x,w
this.e.dA(new B.ct("q "))
x=this.b
x===$&&B.b()
w=new B.bN(new Float64Array(16))
w.ce(x.a)
this.c.i_(new A.Ff(w))},
aQ3(d,e,f,g,h){var x=this.d,w=x.acW$,v="/I"+d.a
if(!w.al(v))w.m(0,v,d)
w=this.e
w.dA(new B.ct("q "))
switch(d.y2.a){case 0:new A.jQ(B.a([g,0,0,h,e,f],y.n)).mg(x,w)
break
case 1:new A.jQ(B.a([-g,0,0,h,g+e,f],y.n)).mg(x,w)
break
case 2:new A.jQ(B.a([-g,0,0,-h,g+e,h+f],y.n)).mg(x,w)
break
case 3:new A.jQ(B.a([g,0,0,-h,e,h+f],y.n)).mg(x,w)
break
case 4:new A.jQ(B.a([0,-h,-g,0,g+e,h+f],y.n)).mg(x,w)
break
case 5:new A.jQ(B.a([0,-h,g,0,e,h+f],y.n)).mg(x,w)
break
case 6:new A.jQ(B.a([0,h,g,0,e,f],y.n)).mg(x,w)
break
case 7:new A.jQ(B.a([0,h,-g,0,g+e,f],y.n)).mg(x,w)
break}w.dA(new B.ct(" cm "+v+" Do Q "))
x.Th$=!0},
aQ4(d,e,f,g){var x=this.e
new A.jQ(B.a([d,e,f,g],y.d7)).mg(this.d,x)
x.dA(new B.ct(" re "))}}
A.a2L.prototype={
rq(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.DZ()
x=i.c.a
x.m(0,"/Version",new A.ec("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.eK(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.eK(w.a,w.b))
x.m(0,"/PageMode",new A.ec(D.jND[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.b()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.u)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].ga9y().gaYe()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.Lj(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.cu
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.fX((C.c.T((u==null?D.kbd:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a2K(null,y.K)
x.m(0,"/Fields",u)}y.bJ.a(u)
s=y.K
q=A.Lj(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.u)(v),++t){m=v[t]
m.ga9y()
l=m.ga9y()
k=B.an([l.gIl().gJk(),l.gIl().aWu()],o,s)
n.N(0,k)
j=m.aWu()
if(!C.b.p(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.xe(B.an(["/Font",q],o,w),w))}}}
A.aBl.prototype={}
A.a2Q.prototype={
M(){return"PdfImageOrientation."+this.b}}
A.Ll.prototype={
gdi(){return this.y2.a>=4?this.y1:this.x1},
gbl(){return this.y2.a<4?this.y1:this.x1},
D5(d){this.aor(d)
return}}
A.a2R.prototype={}
A.fA.prototype={
rq(){},
k(d){return B.C(this).k(0)+" "+this.c.k(0)}}
A.CE.prototype={
D5(d){var x=this,w=x.cx
w=A.bmv(!0,C.v.dM(w.a,0,w.b),!0,x.cy,x.c.a)
w.ia(x,d,null)
d.kD(10)}}
A.a2U.prototype={
M(){return"PdfPageRotation."+this.b}}
A.Lm.prototype={
rq(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.aqe()
x=q.x.d
x===$&&B.b()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.eK(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.ber(B.a([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.u)(x),++t){s=x[t]
if(!u.h(0,s).d.Th$)s.y=!1}v=B.a_(x).i("ao<1>")
x=B.S(new B.ao(x,new A.aBm(),v),v.i("o.E"))
r=A.bmu(x)
if(w.al(p)){x=w.h(0,p)
x.toString
if(x instanceof A.kM)C.b.uk(r.a,0,new B.d4(x.a,y.ci))
else if(x instanceof A.eK)C.b.i8(r.a,0,x)}r.ajg()
x=r.a
v=x.length
if(v===1)w.m(0,p,C.b.gZ(x))
else if(v!==0)w.m(0,p,r)}}
A.R6.prototype={
rq(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.DZ()
x=y.K
w=A.Lj(p,x)
if(q.Th$)w.a.m(0,"/ProcSet",A.a2K(D.hLB,y.bm))
v=q.aQF$
if(v.a!==0)w.a.m(0,"/Font",A.aBd(v))
v=q.aQG$
if(v.a!==0)w.a.m(0,"/Shading",A.aBd(v))
v=q.aQH$
if(v.a!==0)w.a.m(0,"/Pattern",A.aBd(v))
v=q.acW$
if(v.a!==0)w.a.m(0,"/XObject",A.aBd(v))
v=q.x
if(v.y!=null&&!q.c.a.al("/Group")){q.c.a.m(0,"/Group",A.xe(B.an(["/Type",D.kb6,"/S",D.kbc,"/CS",D.IV,"/I",new A.xd(!1),"/K",new A.xd(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.a([],y.O)
x=A.Lj(p,x)
t=v.b++
s=v.e
s===$&&B.b()
s=new A.a2O(u,v,t,0,x,s,B.a([],y.s),p,p,0)
v.c.D(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.eK(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.al(o)){r=x.h(0,o)
if(r instanceof A.cC){r.bU(w)
return}}x.m(0,o,w)}}}
A.a2S.prototype={
rq(){var x,w
this.DZ()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.bmu(x))
w.m(0,"/Count",new A.fX(x.length))}}
A.CG.prototype={
as6(d,e,f){this.c.a.m(0,"/Subtype",new A.ec(e))}}
A.Ln.prototype={
k(d){var x=this
return B.C(x).k(0)+" "+B.n(x.a)+"x"+B.n(x.b)+" margins:"+B.n(x.e)+", "+B.n(x.c)+", "+B.n(x.f)+", "+B.n(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.Ln))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gv(d){return C.e.gv(this.k(0))}}
A.hh.prototype={
k(d){return"PdfPoint("+B.n(this.a)+", "+B.n(this.b)+")"}}
A.bet.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.Lo.prototype={
k(d){var x=this
return"PdfRect("+B.n(x.a)+", "+B.n(x.b)+", "+B.n(x.c)+", "+B.n(x.d)+")"},
aB(d,e){var x=this
return new A.Lo(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.VQ.prototype={
M(){return"BoxFit."+this.b}}
A.apc.prototype={
lE(){var x=0,w=B.A(y.D),v,u=this
var $async$lE=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:x=3
return B.v(u.FL(!1),$async$lE)
case 3:x=4
return B.v(u.a.Ln(!1),$async$lE)
case 4:v=e
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$lE,w)},
FL(d){return this.aGU(!1)},
aGU(a7){var x=0,w=B.A(y.o),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$FL=B.B(function(a8,a9){if(a8===1)return B.x(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.w,p=y.B,o=y.bv,n=y.ai,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.al($.as,m)
j.a=8
j.c=null
x=7
return B.v(j,$async$FL)
case 7:j=k.c
i=A.bCB(j.x,!1,null)
h=i.cx
g=new A.a2P(new B.wO(B.bf(B.blC(null),null,!1,o),n),j,h)
g.b=new A.Ff(B.eb())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.ct("0 Tr ")
h.en(j.gC(0))
C.v.pZ(h.a,h.b,j)
h.b=h.b+j.gC(0)
j=k.a
f=j.gafp()
h=j.gJi()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.VP(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.VP(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.bnY(null,D.Ra,D.kkt,null,D.kkq,1,null,new A.we(D.Ov),new A.we(D.Ow),D.h_B,new A.we(D.Ox),new A.we(D.Ou),12,D.Wk,D.Wm,1,!1,0,0,D.kbi,1).aPa(null,null,null,null,null,null)
a2=a1.w
a1.ab9(5)
a1.ab9(5)
a1.p8(a2*2)
a1.p8(a2*1.5)
a1.p8(a2*1.4)
a1.p8(a2*1.3)
a1.p8(a2*1.2)
a1.p8(a2*1.1)
h=a2*0.8
a1.aOX(h,D.hn)
a1.p8(h)
a3=new A.a62()
e.toString
h=B.fj(null,null,null,q,p)
d=B.a([a3],s)
a4=new A.AG(e,g,h,r,new A.aWa()).aSF(d)
a5=k.b.$1(a4)
a6=k.aTu(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.Ln(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gJi()}k.b5(a5,a4)
case 5:u.length===t||(0,B.u)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.y(null,w)}})
return B.z($async$FL,w)}}
A.hN.prototype={
M(){return"Type1Fonts."+this.b}}
A.we.prototype={
k(d){var x=D.k6r.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.VP.prototype={
k(d){return"BoxConstraint <0, "+B.n(this.b)+"> <0, "+B.n(this.d)+">"}}
A.apB.prototype={
ger(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+C.c.ao(u,1)+")"
return"EdgeInsets("+C.c.ao(u,1)+", "+C.c.ao(v.b,1)+", "+C.c.ao(x,1)+", "+C.c.ao(v.d,1)+")"}}
A.Il.prototype={
a_(d,e){var x=this
return new A.Il(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.alh.prototype={}
A.alg.prototype={
k(d){return A.bxn(0,0)}}
A.Zu.prototype={}
A.Je.prototype={
JL(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.apN(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.b()
u=new B.bN(new Float64Array(16))
u.ce(v.a)
v=x.a
t=x.b
s=new B.cm(new Float64Array(3))
s.eP(v,t,0)
r=u.kF(s)
s=t+x.d
q=new B.cm(new Float64Array(3))
q.eP(v,s,0)
p=u.kF(q)
x=v+x.c
v=new B.cm(new Float64Array(3))
v.eP(x,t,0)
o=u.kF(v)
v=new B.cm(new Float64Array(3))
v.eP(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.kF(v).a
q=y.n
n=B.a([s[0],x[0],t[0],v[0]],q)
m=B.a([s[1],x[1],t[1],v[1]],q)
C.b.h3(n,D.uo)
C.b.h3(m,D.uo)
C.b.h3(n,C.fZ)
C.b.h3(m,C.fZ)
q=a2.b
x=q.e
v=a3.d
B.w5(v)
l=x.a.get(v)
if(l==null){l=B.t(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,C.i6)
if(x==null){x=q.aNd(a3,null,null)
l.m(0,C.i6,x)}v=a2.a
t=v.c
s=v.d
q=x.gdi()
k=x.gbl()
j=A.brk(a2.c,new A.hh(q/1,k/1),new A.hh(t,s))
i=j.a
h=i.a
i=i.b
g=j.b
f=g.a
e=(t-f)/2
t=g.b
d=(s-t)/2
s=v.a+(e+0*e)
v=v.b+(d+0*d)
e=(q-h)/2
d=(k-i)/2
a0=f/h
a1=t/i
w.Yl()
w.aQ4(s,v,f,t)
w.aNC()
w.aQ3(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gdi()*a0,x.gbl()*a1)
w.aie()}}
A.auK.prototype={
gdi(){return this.d.a>=4?this.c:this.b},
gbl(){return this.d.a<4?this.c:this.b}}
A.auJ.prototype={
aNd(d,e,f){if(f==null||f>=this.f.gdi())return A.bmx(d.d,this.f)
return A.bmx(d.d,A.brx(this.f,null,null,D.dA,!1,null,f))}}
A.aDp.prototype={}
A.CA.prototype={
M(){return"PageOrientation."+this.b}}
A.a2x.prototype={
gpB(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gVQ(){var x=this.a.gafp()
return x},
aTu(d,e,f){var x,w,v,u,t,s,r=this,q=r.gVQ()
q.toString
x=f.b
w=x<1/0?x:A.bjj(d.b.gdi(),0,x)
x=f.d
v=x<1/0?x:A.bjj(d.b.gbl(),0,x)
x=d.b
x=A.brk(d.c,new A.hh(x.gdi(),x.gbl()),new A.hh(w,v)).b
u=x.a
x=x.b
d.a=new A.Lo(0,0,u,x)
t=r.gpB().a===1/0?u+q.a+q.c:r.gpB().a
s=r.gpB().b===1/0?x+q.b+q.d:r.gpB().b
d.a=new A.Lo(q.a,s-x-q.b,u,x)
return new A.hh(t,s)},
b5(d,e){var x,w,v,u,t=this,s=t.gVQ()
s.toString
t.gpB()
s.ger()
t.gpB()
if(t.a.gJi()){s=t.gVQ()
s.toString
x=e.b
x.Yl()
w=B.eb()
w.xM(-1.5707963267948966)
v=s.b
w.em(-t.gpB().b-s.a+v,-t.gpB().b+t.gpB().a+v-s.c,0,1)
u=w.a
s=x.e
new A.jQ(B.a([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).mg(x.d,s)
s.dA(new B.ct(" cm "))
s=x.b
s===$&&B.b()
s.a.eV(w)
d.JL(e)
x.aie()}else d.JL(e)}}
A.aAZ.prototype={
gJi(){var x,w=this.b
if(w===D.kaL){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===D.kaM){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
gafp(){var x=this.c
if(this.gJi())return new A.Il(x.d,x.a,x.b,x.c)
else return x}}
A.IQ.prototype={
M(){return"FontWeight."+this.b}}
A.IP.prototype={
M(){return"FontStyle."+this.b}}
A.a5O.prototype={
M(){return"TextDecorationStyle."+this.b}}
A.a5N.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a5N))return!1
return this.a===e.a},
gv(d){return C.d.gv(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.a([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+C.b.b_(x,", ")+"])"}}
A.aKy.prototype={
Hw(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gIl(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.bnY(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aPa(d,e,f,g,h,i){var x=null
return this.Hw(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
ab9(d){var x=null
return this.Hw(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
p8(d){var x=null
return this.Hw(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aOX(d,e){var x=null
return this.Hw(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gIl(){var x,w=this
if(w.x!==D.hn)if(w.y!==D.hm){x=w.c
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.e
if(x==null)x=w.c
if(x==null)x=w.d
return x==null?w.f:x}else if(w.y!==D.hm){x=w.d
if(x==null)x=w.c
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.f
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.c:x}},
k(d){var x=this
return"TextStyle(color:"+x.b.k(0)+" font:"+B.n(x.gIl())+" size:"+B.n(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.n(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.n(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a62.prototype={}
A.aWa.prototype={}
A.AG.prototype={
aSF(d){var x,w,v,u=this,t=B.fj(null,null,null,y.w,y.B)
t.N(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.u)(d),++w){v=d[w]
t.m(0,B.C(v),v)}x=u.e
return new A.AG(u.a,u.b,t,u.d,x)}}
A.BJ.prototype={}
A.a6D.prototype={
JL(d){}}
var z=a.updateTypes(["r(iB)","~(d,pF)","r(fA<c7>)","j(ly,ly)","D<j>(D<j>{level:j?,windowBits:j})","~(j,BB)","iB(iB,iB)","Je(AG)","j(p)","eZ(eZ,ex<c7>)","eK(ex<c7>)","fX(aW)","bU<d,eK>(d,ex<c7>)"])
A.auz.prototype={
$2(d,e){var x=A.bl_(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.auA.prototype={
$2(d,e){var x=e.dq()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.auB.prototype={
$2(d,e){var x=A.bl_(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.bbc.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.L1(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.KU(d)/t:s,n=o-v.e
p=p?u.KP(d)/t:s
x=p-v.f
u=q>=4?u.v1(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:220}
A.auV.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:943}
A.auU.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:944}
A.ba7.prototype={
$1(d){return A.brt(d,this.a.a)},
$S:z+0}
A.bax.prototype={
$1(d){var x=this.a
return d.gdi()!==x.gdi()||d.gbl()!==x.gbl()},
$S:z+0}
A.baO.prototype={
$2(d,e){return e.gdi()*e.gbl()>d.gdi()*d.gbl()?e:d},
$S:z+6}
A.bc0.prototype={
$1(d){return d.gBC()},
$S:z+0}
A.aWo.prototype={
$0(){return this.a.y=!0},
$S:0}
A.aWp.prototype={
$0(){return this.a.y=!1},
$S:0}
A.aWq.prototype={
$0(){return B.IY(this.b,"/chart/"+this.a.a.d)},
$S:0}
A.aWr.prototype={
$0(){var x=this.a
return x.y?null:x.w5(this.b)},
$S:0}
A.aWs.prototype={
$2(d,e){var x,w,v=e.b,u=v==null
if(u&&e.c==null)v=C.iL
else{x=this.a
w=x.ghu()
if(u)v=B.t(y.N,y.cf)
v=x.aFG(A.bNe(this.b,w,this.c,v))}return v},
$S:945}
A.bbb.prototype={
$1(d){return new A.Je(this.a,D.Qe)},
$S:z+7}
A.baM.prototype={
$2(d,e){return B.N3(B.bBK(new B.qI(B.bj0(C.b2),new B.dT(new A.baN(d,e),null),null)),D.kjw)},
$S:946}
A.baN.prototype={
$1(d){var x=null,w=B.K(d).ax,v=w.p2
w=v==null?w.k2:v
return B.ep(!1,C.W,!0,x,B.i7(new B.aJ(C.ld,new A.VL(this.a,this.b,x),x),!0,x),C.q,w,0,x,x,x,x,x,C.bs)},
$S:947}
A.baL.prototype={
$1(d){var x,w,v,u=B.a([],y.p)
for(x=J.b2(d),w=this.a;x.n();){v=x.gI()
u.push(w.$2(v.a,v.b))}return u},
$S:948}
A.aQ0.prototype={
$1(d){var x=d.ev().D(0,B.rm(this.a.c)),w=$.ah
return B.dN(x,w,!1,w)},
$S:110}
A.amw.prototype={
$0(){var x=null
return B.bp(B.bP(x,x,C.q,this.a,x,x,x,0.8,x,x,x,x,x),1,x)},
$S:247}
A.amv.prototype={
$2(d,e){return B.o3(this.a.d,B.aZ(d,null,y.bN).w.AJ(new B.P(e.b,e.d)))},
$S:237}
A.ams.prototype={
$1(d){var x=""+d
return this.a?B.aU(x):x},
$S:246}
A.amt.prototype={
$1(d){return C.b.kt(this.a.b,new A.amu(d)).b},
$S:949}
A.amu.prototype={
$1(d){return d.a===this.a},
$S:46}
A.amq.prototype={
$1(d){var x=null,w=this.a.bf(0.3),v=this.b.b.h(0,600)
v.toString
return B.bP(x,B.b5(B.a([B.bp(B.R(d.a,x,x,x,x,B.ag(v,13,C.j,1.4,x),x,x,x),4,x),B.bp(B.R(d.b,x,x,x,x,B.ag(this.c,15,C.z,1.4,x),x,x,x),5,x)],y.p),C.F,C.f,C.i,0),C.q,x,x,new B.c8(x,x,new B.cA(C.l,C.l,new B.aX(w,0.8,C.y,-1),C.l),x,x,x,C.a5),x,x,x,C.dY,x,x,x)},
$S:950}
A.amr.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e.b>=560,j=C.d.e1(4),i=y.p
if(k){x=B.a([],i)
for(w=m.b,v=B.a_(w).c,u=B.eN(w,0,B.is(j,"count",y.S),v),t=u.$ti,u=new B.bC(u,u.gC(0),t.i("bC<ay.E>")),s=m.c,t=t.i("ay.E");u.n();){r=u.d
x.push(s.$1(r==null?t.a(r):r))}x=B.bp(B.aA(x,C.o,C.f,C.i,0),1,l)
u=B.a([],i)
for(w=B.eN(w,j,l,v),v=w.$ti,w=new B.bC(w,w.gC(0),v.i("bC<ay.E>")),v=v.i("ay.E");w.n();){r=w.d
u.push(s.$1(r==null?v.a(r):r))}q=B.b5(B.a([x,C.t2,B.bp(B.aA(u,C.o,C.f,C.i,0),1,l)],i),C.F,C.f,C.i,0)}else{x=B.a([],i)
for(w=m.b,v=m.c,p=0;p<8;++p)x.push(v.$1(w[p]))
q=B.aA(x,C.o,C.f,C.i,0)}x=k?360:300
w=k?360:300
v=m.e
u=m.f.b
v=m.d.ex($.akV(),y.q)===C.eu?new B.DA(v,u,!1,l):new B.Cp(v,u,!1,l)
u=m.r
t=B.R("\u0965 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0965",l,l,l,l,B.cE(17,1.35,u),C.b9,l,l)
s=m.w
o=B.R(s.gH5(),l,l,l,l,B.cE(21,1.3,u),C.b9,l,l)
n=m.a.e.b
s=n.length===0?s.grD():n
return B.lJ(new B.cB(new B.a5(0,1/0,e.d,1/0),B.aA(B.a([B.aA(B.a([t,C.ao,o,B.R(s,l,l,l,l,B.cE(30,1.25,m.x),C.b9,l,l)],i),C.o,C.f,C.i,0),new B.aJ(D.Vm,B.cc(new B.cB(new B.a5(0,x,0,w),v,l),l,l),l),B.aA(B.a([B.bP(l,l,C.q,u,l,l,l,1.2,l,l,l,l,l),q,C.a9,B.R("\u0965 \u0936\u0941\u092d\u092e\u094d \u0965",l,l,l,l,B.ag(u,15,C.z,1.4,l),C.b9,l,l)],i),C.an,C.f,C.i,0)],i),C.an,C.eP,C.i,0),l),l,l,C.a4)},
$S:258}
A.avT.prototype={
$1(d){var x=this.a
return B.fz(d.ev().D(0,B.rm(x.a)),null,x.x)},
$S:110}
A.aw_.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=this.a,e=f.a,d=B.Or(f.gbB(),e.d),a0=B.eN(d,0,B.is(9,"count",y.S),B.a_(d).c).eN(0)
d=B.a([],y.I)
for(x=B.a_(a0),w=x.c,x=x.i("fa<1>"),v=y.p,u=f.c,t=0;t<9;t+=3){s=u.gabC()
r=B.a([],v)
for(q=new B.fa(a0,t,g,x),q.oz(a0,t,g,w),q=q.ig(0,3),p=q.$ti,q=new B.bC(q,q.gC(0),p.i("bC<ay.E>")),p=p.i("ay.E");q.n();){o=q.d
if(o==null)o=p.a(o)
n=f.gn6().cO(o.a)
m=f.a4U(o.b,o.c)
l=f.gjw()
k=B.nf(l,e,!1).aax(o,!0)
j=f.x
k=j?k.b:k.a
k=B.a([new A.l1(n+" \xb7 "+m,g),new A.k4(k,g,g)],v)
for(o=B.nf(l,e,!1).aay(o,!0),n=o.length,i=0;i<o.length;o.length===n||(0,B.u)(o),++i){h=o[i]
m=h.b
m=j?m.b:m.a
l=h.a
k.push(new A.k4(m,j?l.b:l.a,g))}C.b.N(r,k)}d.push(new B.h(s,new A.oJ(r,g)))}d.push(new B.h(u.gakv()+" \xb7 "+u.gKj(),f.aM0()))
return d},
$S:202}
A.avM.prototype={
$1(d){var x=this.a.c
return d?x.gSW():x.gSV()},
$S:39}
A.avV.prototype={
$3(d,e,f){var x,w,v,u=this.a,t=u.gn6(),s=e.b,r=t.dR(0,s),q=u.a1K(e.c)
s=C.T.h(0,C.b.b9(C.u,s))
s.toString
s=t.cO(s)
x=e.d
w=t.hP(x)
u=u.x
v=""+e.e
if(u)v=B.aU(v)
x=t.cO(C.c4[C.d.q(C.b.b9(C.cU,x),9)])
t=""+f
u=u?B.aU(t):t
return B.a([d,r,q,s,w+" "+v,x,u],y.s)},
$S:952}
A.avU.prototype={
$1(d){return this.a.gI3().a[2].p(0,d)&&d!==C.aY&&d!==C.bw},
$S:8}
A.avO.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this.a,o=new A.avP(p),n=B.t(y.Q,y.bp)
for(x=0;x<9;++x){w=C.ah[x]
n.m(0,w,p.gbB().az(w).b)}v=new A.avQ(p,n)
u=p.gbB().a.a
t=p.c
s=p.x
p=B.a([new B.h(t.gafC(),o.$2(v.$1(C.x),n)),new B.h(t.gZx(),o.$2(v.$1(C.M),n)),new B.h(t.gW2()+" \xb7 "+B.dN(new B.ac(Date.now(),0,!1),s,!1,s),o.$2(C.c.af(C.c.q(u,360)/30),p.gI3().a[3]))],y.I)
for(x=0;x<15;++x){r=C.qq[x]
q=s?B.aU(r):r
p.push(new B.h(q+" \xb7 "+B.bgx(t,r),o.$3(B.AY(r,u),n,new A.avN(r))))}return p},
$S:202}
A.avP.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q=B.a([],y.c)
for(x=e.gfZ(),x=x.gR(x),w=f==null,v=this.a,u=v.gaJn();x.n();){t=x.gI()
s=t.a
t=t.b
r=w?u:f
q.push(new B.dp(s,t,C.c.q(r.$1(t.a)-d,12)+1))}return v.b===C.eu?new B.DA(d,q,!0,null):new B.Cp(d,q,!0,null)},
$2(d,e){return this.$3(d,e,null)},
$S:953}
A.avQ.prototype={
$1(d){return C.c.af(C.c.q(this.b.h(0,d).a,360)/30)},
$S:222}
A.avN.prototype={
$1(d){return B.AY(this.a,d)},
$S:172}
A.avW.prototype={
$2(d,e){var x,w,v,u=B.a([d],y.s)
for(x=this.a.x,w=1;w<=12;++w){v=e.h(0,w)
v.toString
v=""+v
u.push(x?B.aU(v):v)}v=""+new B.b8(e,B.m(e).i("b8<2>")).ku(0,0,new A.avX())
u.push(x?B.aU(v):v)
return u},
$S:954}
A.avX.prototype={
$2(d,e){return d+e},
$S:56}
A.avY.prototype={
$1(d){var x=C.c.ao(d/60,2)
return this.a.x?B.aU(x):x},
$S:183}
A.avS.prototype={
$2(d,e){var x=B.oE(e),w=this.a,v=w.gn6()
return B.a([d,v.dR(0,x.b)+" "+w.a1K(x.c),v.cO(C.c4[C.d.q(C.b.b9(C.cU,x.d),9)]),v.cO(B.avK(e)),v.cO(B.be_(e))],y.s)},
$S:955}
A.avR.prototype={
$1(d){var x=this.a.c
return B.a([d,x.gUo(),x.gJ_(),x.gJ0(),x.gJ1()],y.s)},
$S:956}
A.avZ.prototype={
$1(d){return d.b},
$S:89}
A.aRv.prototype={
$2(d,e){return B.arC(C.f0,new B.aT(e.b,null,B.aA(this.a.c,C.an,C.f,C.i,0),null),C.dQ)},
$S:957}
A.b2P.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=B.a([],y.p)
for(x=B.eT(d,0,y.N),w=J.b2(x.a),x=x.b,v=new B.ea(w,x),u=e.b,t=this.a,s=t.d,r=J.rp(u),t=t.b;v.n();){q=v.c
q=q>=0?new B.h(x+q,w.gI()):B.a1(B.bR())
p=q.a===0&&!r.j(u,s.h(0,500))?e.dw(t.h(0,950)):e
n.push(new B.aJ(D.VU,B.R(q.b,o,o,o,o,p,o,o,o),o))}return new B.fE(new B.c8(f,o,o,o,o,o,C.a5),n)},
$2(d,e){return this.$3(d,e,null)},
$S:958}
A.aBj.prototype={
$2(d,e){return d},
$S:z+9}
A.aBi.prototype={
$1(d){return d.y},
$S:z+2}
A.aBk.prototype={
$0(){var x=0,w=B.A(y.D),v,u=this,t
var $async$$0=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:t=new A.CF(new Uint8Array(65536))
x=3
return B.v(u.a.QX(t,u.b),$async$$0)
case 3:v=C.v.dM(t.a,0,t.b)
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$$0,w)},
$S:959}
A.aBc.prototype={
$1(d){return new A.eK(d.a,d.b)},
$S:z+10}
A.aBb.prototype={
$1(d){return new A.fX(d)},
$S:z+11}
A.aBe.prototype={
$2(d,e){return new B.bU(d,new A.eK(e.a,e.b),y.Z)},
$S:z+12}
A.aBf.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:960}
A.aBg.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.dA(B.bf(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.dA(new B.ct(d))
if(v.a!=null)if(e instanceof A.cC||e instanceof A.kM)u.kD(10)
else u.dA(B.bf(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.fX))if(!(e instanceof A.xd))x=e instanceof A.eK
if(x)u.kD(32)}e.ia(w.d,u,v.a)
if(v.a!=null)u.kD(10)},
$S(){return B.m(this.b).i("~(d,cC.T)")}}
A.aBq.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=C.d.DL(e,(d-u-1)*8)
v&2&&B.G(x,9)
x.setUint8(t,s&255);++w.a}},
$S:961}
A.aBp.prototype={
$2(d,e){return C.d.bV(d.a,e.a)},
$S:z+3}
A.aBn.prototype={
$2(d,e){return C.d.bV(d.a,e.a)},
$S:z+3}
A.aBo.prototype={
$2(d,e){return d+e},
$S:56}
A.aBm.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.fA.prototype
x.DZ=x.rq
x=A.CE.prototype
x.aor=x.D5
x=A.R6.prototype
x.aqe=x.rq
x=A.a6D.prototype
x.apN=x.JL})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_1u
x(A.a8A.prototype,"gaQd",0,1,null,["$3$level$windowBits","$1"],["acH","pe"],4,0,0)
w(A.a_U.prototype,"gaJn","aJo",8)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.E,[A.aMh,A.aoK,A.lY,A.aTt,A.b2c,A.a8A,A.av4,A.aAo,A.ei,A.wz,A.Zn,A.pF,A.BB,A.aVT,A.alj,A.a_A,A.a_U,A.a2M,A.aBh,A.c7,A.a2N,A.a2V,A.adV,A.CF,A.Ff,A.a2P,A.aBl,A.Ln,A.hh,A.bet,A.Lo,A.apc,A.we,A.VP,A.apB,A.alh,A.Zu,A.a6D,A.auK,A.a2x,A.aAZ,A.a5N,A.aKy,A.BJ,A.aWa,A.AG])
u(A.b5a,A.aMh)
v(B.EJ,[A.yP,A.H9,A.mm,A.i2,A.Bj,A.pG,A.ZG,A.BQ,A.Zw,A.a2T,A.a2Y,A.a2W,A.Li,A.a2X,A.a2Q,A.a2U,A.VQ,A.hN,A.CA,A.IQ,A.IP,A.a5O])
u(A.av3,A.av4)
u(A.aAn,A.aAo)
v(B.o,[A.An,A.Ao,A.Ap,A.Aq,A.Ar,A.As,A.Au,A.Av,A.Aw,A.Ax,A.Ay,A.vK,A.iB,A.i8,A.xf,A.xg,A.xh,A.xi,A.xj,A.xk,A.xl,A.xm,A.xn,A.xo,A.xp,A.xq,A.f7])
v(A.vK,[A.anR,A.Wt])
u(A.Ix,A.wz)
v(B.rH,[A.auz,A.auA,A.auB,A.baO,A.aWs,A.baM,A.amv,A.amr,A.avW,A.avX,A.avS,A.aRv,A.aBj,A.aBe,A.aBf,A.aBg,A.aBq,A.aBp,A.aBn,A.aBo])
v(B.kk,[A.bbc,A.auV,A.auU,A.ba7,A.bax,A.bc0,A.bbb,A.baN,A.baL,A.aQ0,A.ams,A.amt,A.amu,A.amq,A.avT,A.avM,A.avV,A.avU,A.avP,A.avQ,A.avN,A.avY,A.avR,A.avZ,A.b2P,A.aBi,A.aBc,A.aBb,A.aBm])
v(A.i8,[A.Ji,A.Jj,A.Jk,A.Jl,A.Jm,A.Jn,A.BD,A.BE,A.BF,A.Jo,A.BG,A.pH])
u(A.tK,B.AF)
u(A.adW,B.vQ)
v(B.rG,[A.aWo,A.aWp,A.aWq,A.aWr,A.amw,A.aw_,A.avO,A.aBk])
v(B.aa,[A.aaD,A.VL,A.oJ,A.l1,A.k4,A.nj,A.a9N,A.a0e])
u(A.VK,B.i_)
u(A.abW,B.AL)
v(A.c7,[A.kM,A.xd,A.cC,A.eK,A.ec,A.fX,A.jQ,A.tL,A.adX])
u(A.Vm,B.cv)
u(A.Lk,A.cC)
u(A.ex,A.adV)
u(A.ly,A.eK)
u(A.a2Z,A.adX)
u(A.fA,A.ex)
v(A.fA,[A.a2O,A.a2L,A.CE,A.a2R,A.R6,A.a2S])
u(A.CG,A.CE)
u(A.Ll,A.CG)
u(A.Lm,A.R6)
u(A.Il,A.apB)
u(A.alg,A.alh)
u(A.Je,A.a6D)
u(A.auJ,A.auK)
u(A.aDp,A.auJ)
u(A.a62,A.BJ)
x(A.adV,A.a2N)
x(A.adX,A.a2N)
w(A.R6,A.aBl)})()
B.FR(b.typeUniverse,JSON.parse('{"yP":{"Q":[]},"H9":{"Q":[]},"mm":{"Q":[]},"An":{"cd":[],"o":["aW"],"o.E":"aW"},"Ao":{"cd":[],"o":["aW"],"o.E":"aW"},"Ap":{"cd":[],"o":["aW"],"o.E":"aW"},"Aq":{"cd":[],"o":["aW"],"o.E":"aW"},"Ar":{"cd":[],"o":["aW"],"o.E":"aW"},"As":{"cd":[],"o":["aW"],"o.E":"aW"},"Au":{"cd":[],"o":["aW"],"o.E":"aW"},"Av":{"cd":[],"o":["aW"],"o.E":"aW"},"Aw":{"cd":[],"o":["aW"],"o.E":"aW"},"Ax":{"cd":[],"o":["aW"],"o.E":"aW"},"Ay":{"cd":[],"o":["aW"],"o.E":"aW"},"vK":{"cd":[],"o":["aW"],"o.E":"aW"},"anR":{"cd":[],"o":["aW"],"o.E":"aW"},"Wt":{"cd":[],"o":["aW"],"o.E":"aW"},"i2":{"Q":[]},"Bj":{"Q":[]},"pG":{"Q":[]},"iB":{"o":["ca"],"o.E":"ca"},"ZG":{"Q":[]},"i8":{"o":["ca"]},"Ji":{"i8":[],"o":["ca"],"o.E":"ca"},"Jj":{"i8":[],"o":["ca"],"o.E":"ca"},"Jk":{"i8":[],"o":["ca"],"o.E":"ca"},"Jl":{"i8":[],"o":["ca"],"o.E":"ca"},"Jm":{"i8":[],"o":["ca"],"o.E":"ca"},"Jn":{"i8":[],"o":["ca"],"o.E":"ca"},"BD":{"i8":[],"o":["ca"],"o.E":"ca"},"BE":{"i8":[],"o":["ca"],"o.E":"ca"},"BF":{"i8":[],"o":["ca"],"o.E":"ca"},"Jo":{"i8":[],"o":["ca"],"o.E":"ca"},"BG":{"i8":[],"o":["ca"],"o.E":"ca"},"pH":{"i8":[],"o":["ca"],"o.E":"ca"},"BQ":{"Q":[]},"xf":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xg":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xh":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xi":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xj":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xk":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xl":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xm":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xn":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xo":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xp":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"xq":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"f7":{"ca":[],"cd":[],"o":["aW"],"o.E":"aW"},"Zw":{"Q":[]},"a_A":{"bQ":[]},"tK":{"V":[],"c":[]},"adW":{"a2":["tK"]},"aaD":{"aa":[],"c":[]},"VL":{"aa":[],"c":[]},"VK":{"i_":[],"V":[],"c":[]},"oJ":{"aa":[],"c":[]},"l1":{"aa":[],"c":[]},"k4":{"aa":[],"c":[]},"nj":{"aa":[],"c":[]},"a9N":{"aa":[],"c":[]},"a0e":{"aa":[],"c":[]},"abW":{"ap":[]},"a2T":{"Q":[]},"kM":{"c7":[]},"Vm":{"cv":["eZ","eZ"],"cv.S":"eZ","cv.T":"eZ"},"xd":{"c7":[]},"cC":{"c7":[],"cC.T":"1"},"Lk":{"cC":["c7"],"c7":[],"cC.T":"c7"},"eK":{"c7":[]},"ec":{"c7":[]},"fX":{"c7":[]},"jQ":{"c7":[]},"a2Y":{"Q":[]},"tL":{"c7":[]},"a2W":{"Q":[]},"ly":{"eK":[],"c7":[]},"Li":{"Q":[]},"a2Z":{"c7":[]},"a2O":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"a2X":{"Q":[]},"a2L":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"Ll":{"CG":[],"fA":["cC<c7>"],"ex":["cC<c7>"]},"a2Q":{"Q":[]},"a2R":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"fA":{"ex":["1"]},"CE":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"Lm":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"a2U":{"Q":[]},"a2S":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"CG":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"VQ":{"Q":[]},"hN":{"Q":[]},"CA":{"Q":[]},"IQ":{"Q":[]},"IP":{"Q":[]},"a5O":{"Q":[]},"a62":{"BJ":[]},"ca":{"cd":[],"o":["aW"]},"bCv":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"bCx":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"bCD":{"fA":["cC<c7>"],"ex":["cC<c7>"]},"bCF":{"fA":["cC<c7>"],"ex":["cC<c7>"]}}'))
var y=(function rtii(){var x=B.ab
return{x:x("hT"),J:x("iu"),F:x("dH<ci?>"),q:x("f1"),V:x("ct"),G:x("cd"),U:x("bq<i2,j>"),Q:x("a9"),P:x("pF"),r:x("BB"),u:x("i8"),W:x("pH"),B:x("BJ"),X:x("q<ac>"),_:x("q<fQ<a2<V>>>"),c:x("q<dp>"),g:x("q<iB>"),T:x("q<BJ>"),R:x("q<fx>"),E:x("q<D<d>>"),m:x("q<a2x>"),k:x("q<bCv>"),O:x("q<bRp>"),Y:x("q<fA<c7>>"),f:x("q<Lm>"),e:x("q<tL>"),d:x("q<ly>"),C:x("q<ca>"),h:x("q<+(d,d)>"),I:x("q<+(d,c)>"),a7:x("q<qn>"),s:x("q<d>"),aY:x("q<fE>"),p:x("q<c>"),n:x("q<p>"),t:x("q<j>"),d7:x("q<aW>"),cl:x("bw<a2<V>>"),ai:x("wO<Ff>"),bF:x("D<d>"),L:x("D<j>"),Z:x("bU<d,eK>"),cg:x("b4<d,@>"),cF:x("dg<a9,d>"),A:x("X<ac,d>"),bN:x("ie"),as:x("bl"),ab:x("kL"),bJ:x("kM<c7>"),K:x("c7"),cu:x("cC<c7>"),v:x("bCx"),bS:x("a2P"),az:x("Ll"),z:x("eK"),bm:x("ec"),ac:x("fX"),a:x("ex<c7>"),cK:x("ex<Lk>"),M:x("fA<c7>"),cC:x("bCD"),b0:x("bCF"),aI:x("tL"),bG:x("CG"),bq:x("+(j?,j?)"),cU:x("qn"),N:x("d"),bA:x("yh"),w:x("iL"),D:x("eZ"),j:x("ao<a9>"),ci:x("d4<eK>"),l:x("c"),bp:x("iq"),d4:x("al<~>"),cB:x("FB"),y:x("r"),i:x("p"),cf:x("@"),S:x("j"),H:x("hT?"),b:x("fX?"),bv:x("Ff?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.Qe=new A.VQ(0,"fill")
D.un=new A.H9(0,"littleEndian")
D.ow=new A.H9(1,"bigEndian")
D.uo=new B.j1(B.bsh(),B.ab("j1<p>"))
D.kuu=new A.alg()
D.Ra=new A.a2M()
D.Rv=new A.a8A()
D.oC=new A.mm(0,"rgba")
D.uN=new A.mm(1,"bgra")
D.uO=new A.mm(2,"abgr")
D.uP=new A.mm(3,"argb")
D.oD=new A.mm(4,"rgb")
D.uQ=new A.mm(5,"bgr")
D.uR=new A.mm(6,"grayAlpha")
D.uS=new A.mm(7,"red")
D.Vg=new A.Il(0,0,0,0)
D.Vm=new B.ak(0,16,0,16)
D.Vn=new B.ak(0,16,0,4)
D.Vw=new B.ak(12,8,12,0)
D.Vx=new B.ak(14,14,14,10)
D.VD=new B.ak(16,16,16,96)
D.VU=new B.ak(4,3,4,3)
D.IX=new A.hh(0,0)
D.Wb=new A.Zu(D.IX,D.IX)
D.Wi=new A.Zw(2,"both")
D.Wk=new A.IP(0,"normal")
D.hm=new A.IP(1,"italic")
D.Wm=new A.IQ(0,"normal")
D.hn=new A.IQ(1,"bold")
D.fh=new A.Bj(0,"uint")
D.lx=new A.Bj(1,"int")
D.ly=new A.Bj(2,"float")
D.ho=new A.i2(0,"uint1")
D.hp=new A.i2(1,"uint2")
D.hq=new A.i2(10,"float32")
D.hr=new A.i2(11,"float64")
D.hs=new A.i2(2,"uint4")
D.cq=new A.i2(3,"uint8")
D.j9=new A.i2(4,"uint16")
D.ja=new A.i2(5,"uint32")
D.jb=new A.i2(6,"int8")
D.jc=new A.i2(7,"int16")
D.jd=new A.i2(8,"int32")
D.ht=new A.i2(9,"float16")
D.lA=new A.ZG(2,"sequence")
D.WA=new B.bA(57857,"MaterialIcons",null,!1)
D.Xm=new B.el(D.WA,null,null,null,null)
D.D=new A.pG(0,"none")
D.b4=new A.pG(2,"ascii")
D.aE=new A.pG(3,"short")
D.cr=new A.pG(4,"long")
D.di=new A.pG(5,"rational")
D.lG=new A.pG(7,"undefined")
D.dA=new A.BQ(0,"nearest")
D.Y1=new A.BQ(1,"linear")
D.Y2=new A.BQ(3,"average")
D.acm=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.agv=x([252,243,207,63],y.t)
D.akX=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.amp=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.au0=x([3,5],y.t)
D.aRR=x([60,60],y.t)
D.aS7=x([62,62],y.t)
D.aSg=x([63,207,243,252],y.t)
D.xL=x([3,5,3,3,3],y.t)
D.bjB=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.bGg=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.bUB=x([5,2,2,2,2,2,2,2,2,2,2,2,2,3],y.t)
D.chU=x([37,194,165,194,177,195,171,10],y.t)
D.cqu=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.cBw=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.cXP=x([4,4,3,4,6,4,2],y.t)
D.d2H=x([254,253,251,247,239,223,191,127],y.t)
D.d5q=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.d6w=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.dHi=x([4,3,3,3,3,3,3],y.t)
D.h_B=x([],B.ab("q<we>"))
D.kba=new A.ec("/PDF")
D.kbb=new A.ec("/Text")
D.kb3=new A.ec("/ImageB")
D.kb8=new A.ec("/ImageC")
D.hLB=x([D.kba,D.kbb,D.kb3,D.kb8],B.ab("q<ec>"))
D.dF=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.i1P=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.jND=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
D.k9_={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
D.HZ=new B.aj(D.k9_,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.ab("aj<d,j>"))
D.kpj=new A.hN(0,"courier")
D.kpk=new A.hN(1,"courierBold")
D.kpp=new A.hN(2,"courierBoldOblique")
D.kpq=new A.hN(3,"courierOblique")
D.Ou=new A.hN(4,"helvetica")
D.Ov=new A.hN(5,"helveticaBold")
D.Ow=new A.hN(6,"helveticaBoldOblique")
D.Ox=new A.hN(7,"helveticaOblique")
D.kpr=new A.hN(8,"times")
D.kps=new A.hN(9,"timesBold")
D.kpl=new A.hN(10,"timesBoldItalic")
D.kpm=new A.hN(11,"timesItalic")
D.kpn=new A.hN(12,"symbol")
D.kpo=new A.hN(13,"zapfDingbats")
D.k6r=new B.bq([D.kpj,"Courier",D.kpk,"Courier-Bold",D.kpp,"Courier-BoldOblique",D.kpq,"Courier-Oblique",D.Ou,"Helvetica",D.Ov,"Helvetica-Bold",D.Ow,"Helvetica-BoldOblique",D.Ox,"Helvetica-Oblique",D.kpr,"Times-Roman",D.kps,"Times-Bold",D.kpl,"Times-BoldItalic",D.kpm,"Times-Italic",D.kpn,"Symbol",D.kpo,"ZapfDingbats"],B.ab("bq<hN,d>"))
D.Iq=new B.bq([D.ho,1,D.hp,3,D.hs,15,D.cq,255,D.j9,65535,D.ja,4294967295,D.jb,127,D.jc,32767,D.jd,2147483647,D.ht,1,D.hq,1,D.hr,1],y.U)
D.k8q=new B.bq([D.ho,1,D.hp,1,D.hs,1,D.cq,1,D.j9,2,D.ja,4,D.jb,1,D.jc,2,D.jd,4,D.ht,2,D.hq,4,D.hr,8],y.U)
D.k9g=new B.i(0,-4)
D.k9p=new B.i(4.5,-4.5)
D.k9A=new B.i(-4.5,4.5)
D.k9E=new B.i(-4.5,-4.5)
D.k9K=new B.i(4.5,4.5)
D.kaK=new A.CA(0,"natural")
D.kaL=new A.CA(1,"landscape")
D.kaM=new A.CA(2,"portrait")
D.n7=new A.Li(1,"inUse")
D.IU=new A.a2Q(0,"topLeft")
D.IV=new A.ec("/DeviceRGB")
D.kb0=new A.ec("/Page")
D.kb1=new A.ec("/ASCII85Decode")
D.kb2=new A.ec("/FlateDecode")
D.kb4=new A.ec("/Pages")
D.kb5=new A.ec("/DeviceGray")
D.kb6=new A.ec("/Group")
D.kb7=new A.ec("/XRef")
D.kb9=new A.ec("/Catalog")
D.kbc=new A.ec("/Transparency")
D.kbd=new A.fX(0)
D.IW=new A.fX(8)
D.kbe=new A.Ln(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.kbf=new A.a2T(0,"none")
D.kuP=new A.a2U(0,"none")
D.IY=new A.a2Y(1,"pdf_1_5")
D.kbg=new A.a2V(null,null,!1,D.IY)
D.kbh=new A.a2W(0,"binary")
D.kbi=new A.a2X(0,"fill")
D.kb_=new A.Li(0,"free")
D.kbj=new A.ly(0,D.kb_,0,65535)
D.Nm=new B.cW([D.ht,D.hq,D.hr],B.ab("cW<i2>"))
D.kjw=new B.P(640,905)
D.kkq=new A.a5O(0,"solid")
D.kkt=new A.a5N(0)
D.nU=new A.yP(0,"none")
D.kt0=new A.yP(1,"partial")
D.kt1=new A.yP(2,"full")
D.kd=new A.yP(3,"finish")
D.kur=new A.b5a(null)})();(function staticFields(){$.nD=B.ce()
$.br9=null
$.hc=null
$.bkx=B.ce()
$.bes=B.t(y.i,y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bSP","bhM",()=>B.KH(D.acm))
x($,"bSO","bcc",()=>B.KH(D.cBw))
x($,"bSN","bv3",()=>B.KH(D.amp))
x($,"bSM","bhL",()=>B.KH(D.i1P))
x($,"bSJ","bhK",()=>B.KH(D.bGg))
x($,"bSQ","bhN",()=>B.KH(D.cqu))
x($,"bSL","bv2",()=>B.a2d(D.akX))
x($,"bSK","bv1",()=>B.a2d(D.bjB))
x($,"bT2","bce",()=>B.a2d(D.d5q))
x($,"bT0","bhP",()=>B.a2d(D.d6w))
x($,"bT1","bva",()=>A.bfI($.bce(),$.bhM(),257,286,15))
x($,"bT_","bv9",()=>A.bfI($.bhP(),$.bcc(),0,30,15))
x($,"bSZ","bv8",()=>A.bfI(null,$.bv3(),0,19,7))
x($,"bVP","bim",()=>{var v=null,u="ISOSpeed"
return B.an([11,A.ad("ProcessingSoftware",D.b4,v),254,A.ad("SubfileType",D.cr,1),255,A.ad("OldSubfileType",D.cr,1),256,A.ad("ImageWidth",D.cr,1),257,A.ad("ImageLength",D.cr,1),258,A.ad("BitsPerSample",D.aE,1),259,A.ad("Compression",D.aE,1),262,A.ad("PhotometricInterpretation",D.aE,1),263,A.ad("Thresholding",D.aE,1),264,A.ad("CellWidth",D.aE,1),265,A.ad("CellLength",D.aE,1),266,A.ad("FillOrder",D.aE,1),269,A.ad("DocumentName",D.b4,v),270,A.ad("ImageDescription",D.b4,v),271,A.ad("Make",D.b4,v),272,A.ad("Model",D.b4,v),273,A.ad("StripOffsets",D.cr,v),274,A.ad("Orientation",D.aE,1),277,A.ad("SamplesPerPixel",D.aE,1),278,A.ad("RowsPerStrip",D.cr,1),279,A.ad("StripByteCounts",D.cr,1),280,A.ad("MinSampleValue",D.aE,1),281,A.ad("MaxSampleValue",D.aE,1),282,A.ad("XResolution",D.di,1),283,A.ad("YResolution",D.di,1),284,A.ad("PlanarConfiguration",D.aE,1),285,A.ad("PageName",D.b4,v),286,A.ad("XPosition",D.di,1),287,A.ad("YPosition",D.di,1),290,A.ad("GrayResponseUnit",D.aE,1),291,A.ad("GrayResponseCurve",D.D,v),292,A.ad("T4Options",D.D,v),293,A.ad("T6Options",D.D,v),296,A.ad("ResolutionUnit",D.aE,1),297,A.ad("PageNumber",D.aE,2),300,A.ad("ColorResponseUnit",D.D,v),301,A.ad("TransferFunction",D.aE,768),305,A.ad("Software",D.b4,v),306,A.ad("DateTime",D.b4,v),315,A.ad("Artist",D.b4,v),316,A.ad("HostComputer",D.b4,v),317,A.ad("Predictor",D.aE,1),318,A.ad("WhitePoint",D.di,2),319,A.ad("PrimaryChromaticities",D.di,6),320,A.ad("ColorMap",D.aE,v),321,A.ad("HalftoneHints",D.aE,2),322,A.ad("TileWidth",D.cr,1),323,A.ad("TileLength",D.cr,1),324,A.ad("TileOffsets",D.cr,v),325,A.ad("TileByteCounts",D.cr,v),326,A.ad("BadFaxLines",D.D,v),327,A.ad("CleanFaxData",D.D,v),328,A.ad("ConsecutiveBadFaxLines",D.D,v),332,A.ad("InkSet",D.D,v),333,A.ad("InkNames",D.D,v),334,A.ad("NumberofInks",D.D,v),336,A.ad("DotRange",D.D,v),337,A.ad("TargetPrinter",D.b4,v),338,A.ad("ExtraSamples",D.aE,v),339,A.ad("SampleFormat",D.aE,1),340,A.ad("SMinSampleValue",D.D,v),341,A.ad("SMaxSampleValue",D.D,v),342,A.ad("TransferRange",D.D,v),343,A.ad("ClipPath",D.D,v),512,A.ad("JPEGProc",D.D,v),513,A.ad("JPEGInterchangeFormat",D.D,v),514,A.ad("JPEGInterchangeFormatLength",D.D,v),529,A.ad("YCbCrCoefficients",D.di,3),530,A.ad("YCbCrSubSampling",D.aE,1),531,A.ad("YCbCrPositioning",D.aE,1),532,A.ad("ReferenceBlackWhite",D.di,6),700,A.ad("ApplicationNotes",D.aE,1),18246,A.ad("Rating",D.aE,1),33421,A.ad("CFARepeatPatternDim",D.D,v),33422,A.ad("CFAPattern",D.D,v),33423,A.ad("BatteryLevel",D.D,v),33432,A.ad("Copyright",D.b4,v),33434,A.ad("ExposureTime",D.di,1),33437,A.ad("FNumber",D.di,v),33723,A.ad("IPTC-NAA",D.cr,1),34665,A.ad("ExifOffset",D.D,v),34675,A.ad("InterColorProfile",D.D,v),34850,A.ad("ExposureProgram",D.aE,1),34852,A.ad("SpectralSensitivity",D.b4,v),34853,A.ad("GPSOffset",D.D,v),34855,A.ad(u,D.cr,1),34856,A.ad("OECF",D.D,v),34864,A.ad("SensitivityType",D.aE,1),34866,A.ad("RecommendedExposureIndex",D.cr,1),34867,A.ad(u,D.cr,1),36864,A.ad("ExifVersion",D.lG,v),36867,A.ad("DateTimeOriginal",D.b4,v),36868,A.ad("DateTimeDigitized",D.b4,v),36880,A.ad("OffsetTime",D.b4,v),36881,A.ad("OffsetTimeOriginal",D.b4,v),36882,A.ad("OffsetTimeDigitized",D.b4,v),37121,A.ad("ComponentsConfiguration",D.lG,v),37122,A.ad("CompressedBitsPerPixel",D.D,v),37377,A.ad("ShutterSpeedValue",D.D,v),37378,A.ad("ApertureValue",D.D,v),37379,A.ad("BrightnessValue",D.D,v),37380,A.ad("ExposureBiasValue",D.D,v),37381,A.ad("MaxApertureValue",D.D,v),37382,A.ad("SubjectDistance",D.D,v),37383,A.ad("MeteringMode",D.D,v),37384,A.ad("LightSource",D.D,v),37385,A.ad("Flash",D.D,v),37386,A.ad("FocalLength",D.D,v),37396,A.ad("SubjectArea",D.D,v),37500,A.ad("MakerNote",D.lG,v),37510,A.ad("UserComment",D.lG,v),37520,A.ad("SubSecTime",D.D,v),37521,A.ad("SubSecTimeOriginal",D.D,v),37522,A.ad("SubSecTimeDigitized",D.D,v),40091,A.ad("XPTitle",D.D,v),40092,A.ad("XPComment",D.D,v),40093,A.ad("XPAuthor",D.D,v),40094,A.ad("XPKeywords",D.D,v),40095,A.ad("XPSubject",D.D,v),40960,A.ad("FlashPixVersion",D.D,v),40961,A.ad("ColorSpace",D.aE,1),40962,A.ad("ExifImageWidth",D.aE,1),40963,A.ad("ExifImageLength",D.aE,1),40964,A.ad("RelatedSoundFile",D.D,v),40965,A.ad("InteroperabilityOffset",D.D,v),41483,A.ad("FlashEnergy",D.D,v),41484,A.ad("SpatialFrequencyResponse",D.D,v),41486,A.ad("FocalPlaneXResolution",D.D,v),41487,A.ad("FocalPlaneYResolution",D.D,v),41488,A.ad("FocalPlaneResolutionUnit",D.D,v),41492,A.ad("SubjectLocation",D.D,v),41493,A.ad("ExposureIndex",D.D,v),41495,A.ad("SensingMethod",D.D,v),41728,A.ad("FileSource",D.D,v),41729,A.ad("SceneType",D.D,v),41730,A.ad("CVAPattern",D.D,v),41985,A.ad("CustomRendered",D.D,v),41986,A.ad("ExposureMode",D.D,v),41987,A.ad("WhiteBalance",D.D,v),41988,A.ad("DigitalZoomRatio",D.D,v),41989,A.ad("FocalLengthIn35mmFilm",D.D,v),41990,A.ad("SceneCaptureType",D.D,v),41991,A.ad("GainControl",D.D,v),41992,A.ad("Contrast",D.D,v),41993,A.ad("Saturation",D.D,v),41994,A.ad("Sharpness",D.D,v),41995,A.ad("DeviceSettingDescription",D.D,v),41996,A.ad("SubjectDistanceRange",D.D,v),42016,A.ad("ImageUniqueID",D.D,v),42032,A.ad("CameraOwnerName",D.b4,v),42033,A.ad("BodySerialNumber",D.b4,v),42034,A.ad("LensSpecification",D.D,v),42035,A.ad("LensMake",D.b4,v),42036,A.ad("LensModel",D.b4,v),42037,A.ad("LensSerialNumber",D.b4,v),42240,A.ad("Gamma",D.di,1),50341,A.ad("PrintIM",D.D,v),59932,A.ad("Padding",D.D,v),59933,A.ad("OffsetSchema",D.D,v),65e3,A.ad("OwnerName",D.b4,v),65001,A.ad("SerialNumber",D.b4,v)],y.S,B.ab("Zn"))})
x($,"bTm","bhS",()=>B.azK(1))
x($,"bTn","bvq",()=>A.bFz(C.fB.gaH($.bhS())))
x($,"bRq","bhy",()=>B.bf(4096,null,!1,B.ab("d?")))
w($,"bVL","bwM",()=>D.Rv.gaQd())})()};
(a=>{a["S4VEwWwyAL/pbsyYNZkk1tBnDPU="]=a.current})($__dart_deferred_initializers__);