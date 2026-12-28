((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={aMI:function aMI(){},b5r:function b5r(d){this.a=d},
byT(d,e,f,g,h,i){var x=A.bfx(),w=A.bfx(),v=A.bfx(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aoZ(d,h,x,w,v,u,t,s)
x.aCq(g,e,f,i)
x.avv(D.ka)
return x},
bjW(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
bfx(){return new A.aTS()},
bGk(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bGl(r,s)
v&2&&B.G(d)
d[t]=r}},
bGl(d,e){var x,w=0
do{x=A.k8(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.k8(w,1)},
bp0(d){return d<256?$.bhK()[d]:$.bhK()[256+A.k8(d,7)]},
bfL(d,e,f,g,h){return new A.b2D(d,e,f,g,h)},
k8(d,e){if(d>=0)return C.d.DK(d,e)
else return C.d.DK(d,e)+C.d.l6(2,(~e>>>0)+65536&65535)},
yV:function yV(d,e){this.a=d
this.b=e},
aoZ:function aoZ(d,e,f,g,h,i,j,k){var _=this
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
_.a8=_.a6=_.Y=_.V=_.A=_.bh=_.bq=_.y2=_.y1=_.xr=$},
lV:function lV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aTS:function aTS(){this.c=this.b=this.a=$},
b2D:function b2D(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8R:function a8R(){},
Hm:function Hm(d,e){this.a=d
this.b=e},
bdY(d,e,f,g){var x,w,v,u,t=new A.avs(e)
if(g==null)g=0
B.ee(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.cK(d))
u=J.hP(C.w.gaJ(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
avs:function avs(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
avt:function avt(){},
bCj(d,e){var x=e==null?32768:e
return new A.aAN(new Uint8Array(x),d)},
aAN:function aAN(d,e){this.b=0
this.c=d
this.a=e},
aAO:function aAO(){},
ej:function ej(d){this.a=-1
this.b=d},
mj:function mj(d,e){this.a=d
this.b=e},
Au:function Au(d){this.a=d},
by9(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.Av(x)},
Av:function Av(d){this.a=d},
Aw:function Aw(d){this.a=d},
Ax:function Ax(d){this.a=d},
Ay:function Ay(d){this.a=d},
Az:function Az(d){this.a=d},
AB:function AB(d,e){this.a=d
this.b=e},
AC:function AC(d){this.a=d},
AD:function AD(d,e){this.a=d
this.b=e},
AE:function AE(d){this.a=d},
AF:function AF(d,e){this.a=d
this.b=e},
vP:function vP(d){this.a=d},
ao5:function ao5(d){this.a=d},
WL:function WL(d){this.a=d},
Gi(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=D.IC.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+C.d.bT(B.bG(d),1)
case 7:return d*10922+C.d.bT(B.bG(d),1)
case 8:return d*715827882+C.d.bT(B.bG(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bT(B.bG(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+C.d.bT(B.bG(d),1)
case 7:return d*2184+C.d.bT(B.bG(d),1)
case 8:return d*143165576+C.d.bT(B.bG(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bT(B.bG(d),6)
case 2:return C.d.bT(B.bG(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return C.d.bT(B.bG(d),1)
case 7:return d*128+C.d.bT(B.bG(d),1)
case 8:return d*8421504+C.d.bT(B.bG(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bT(B.bG(d),14)
case 2:return C.d.bT(B.bG(d),12)
case 3:return C.d.bT(B.bG(d),8)
case 4:return d
case 5:return d*65537
case 6:return C.d.bT(B.bG(d),9)
case 7:return C.d.bT(B.bG(d),1)
case 8:return d*32768+C.d.bT(B.bG(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bT(B.bG(d),30)
case 2:return C.d.bT(B.bG(d),28)
case 3:return C.d.bT(B.bG(d),24)
case 4:return C.d.bT(B.bG(d),16)
case 5:return d
case 6:return C.d.bT(B.bG(d),25)
case 7:return C.d.bT(B.bG(d),17)
case 8:return C.d.bT(B.bG(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bT(B.bG(d),5)
case 2:return d<=0?0:C.d.bT(B.bG(d),3)
case 3:return d<=0?0:d*2+C.d.bT(B.bG(d),6)
case 4:return d<=0?0:d*516+C.d.bT(B.bG(d),5)
case 5:return d<=0?0:d*33818640+C.d.bT(B.bG(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+C.d.bT(B.bG(d),6)
case 8:return d<0?d*16777216:d*16909320+C.d.bT(B.bG(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bT(B.bG(d),13)
case 2:return d<=0?0:C.d.bT(B.bG(d),11)
case 3:return d<=0?0:C.d.bT(B.bG(d),7)
case 4:return d<=0?0:d*2+C.d.bT(B.bG(d),14)
case 5:return d<=0?0:d*131076+C.d.bT(B.bG(d),13)
case 6:return C.d.bT(B.bG(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+C.d.bT(B.bG(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bT(B.bG(d),29)
case 2:return d<=0?0:C.d.bT(B.bG(d),27)
case 3:return d<=0?0:C.d.bT(B.bG(d),23)
case 4:return d<=0?0:C.d.bT(B.bG(d),15)
case 5:return d<=0?0:d*2+C.d.bT(B.bG(d),30)
case 6:return C.d.bT(B.bG(d),24)
case 7:return C.d.bT(B.bG(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return C.c.T(C.c.a2(d,0,1)*3)
case 2:return C.c.T(C.c.a2(d,0,1)*15)
case 3:return C.c.T(C.c.a2(d,0,1)*255)
case 4:return C.c.T(C.c.a2(d,0,1)*65535)
case 5:return C.c.T(C.c.a2(d,0,1)*4294967295)
case 6:return C.c.T(d<0?C.c.a2(d,-1,1)*128:C.c.a2(d,-1,1)*127)
case 7:return C.c.T(d<0?C.c.a2(d,-1,1)*32768:C.c.a2(d,-1,1)*32767)
case 8:return C.c.T(d<0?C.c.a2(d,-1,1)*2147483648:C.c.a2(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
i2:function i2(d,e){this.a=d
this.b=e},
Bq:function Bq(d,e){this.a=d
this.b=e},
ZD(d){var x,w=new A.IN(B.r(y.N,y.P))
w.arU(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.cK(x))
return w},
IN:function IN(d){this.b=null
this.a=d},
ac(d,e,f){return new A.ZE(d,e)},
ZE:function ZE(d,e){this.a=d
this.b=e},
wG:function wG(d){this.a=d},
auX:function auX(d){this.a=d},
bkX(d){var x=new A.pF(B.r(y.S,y.r),new A.wG(B.r(y.N,y.P)))
x.aO8(d)
return x},
pF:function pF(d,e){this.a=d
this.b=e},
auY:function auY(d){this.a=d},
auZ:function auZ(d){this.a=d},
pG:function pG(d,e){this.a=d
this.b=e},
BI:function BI(){},
US(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gd7()
if(k==null||k===d)return e.gca()
x=C.c.T(e.gca())
w=k.gdi()
v=k.L3(x)/w
u=k.b
t=u>=3
s=t?k.KV(x)/w:v
r=t?k.KQ(x)/w:v
q=u>=4?k.v4(x)/w:1
p=new A.bbo(d,d.gdi(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.f(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
bbo:function bbo(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bdR(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.iz(null,null,null,d,k,h,g,0)
x.gdT().push(x)
x.a47(n,i,e,f,j,l,m,D.cs,!1)
return x},
a_M(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.ZD(w)
w=new A.iz(x,x,w,x,d.r,d.w,d.y,d.z)
w.arX(d,e,f,g)
return w},
mt(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.m4(f)
x=d.e
x=x==null?w:A.ZD(x)
v=new A.iz(v,w,x,w,d.r,d.w,d.y,d.z)
v.arV(d,e,f)
return v},
bdT(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&C.d.l6(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
bl0(d,e,f){var x,w=d.kf(0,0)
for(x=e.a,x=x.gR(x);x.n();){A.brt(w,f,null,null,x.gI())
w.n()}},
bAY(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gd7()
if(!(f instanceof A.pH)||!(e instanceof A.pH)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.bdR(g,g,D.cs,0,D.lw,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.W
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.G(t)
t[s]=s}r=e.c
q=A.bdR(g,g,D.cs,0,D.lw,1,g,0,r,g,x,!1)
A.bl0(w,q,a2)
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
ZX:function ZX(d,e){this.a=d
this.b=e},
iz:function iz(d,e,f,g,h,i,j,k){var _=this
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
avi:function avi(d,e){this.a=d
this.b=e},
avh:function avh(){},
i6:function i6(){},
Jy:function Jy(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jz:function Jz(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
JA:function JA(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
JB:function JB(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
JC:function JC(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
JD:function JD(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
BL:function BL(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
BM:function BM(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
BN:function BN(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
JE:function JE(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
BO:function BO(d,e,f,g,h,i){var _=this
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
BX:function BX(d,e){this.a=d
this.b=e},
bmy(d){return new A.xl(-1,0,-d.c,d)},
xl:function xl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmz(d){return new A.xm(-1,0,-d.c,d)},
xm:function xm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmA(d){return new A.xn(-1,0,-d.c,d)},
xn:function xn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmB(d){return new A.xo(-1,0,-d.c,d)},
xo:function xo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmC(d){return new A.xp(-1,0,-d.c,d)},
xp:function xp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmD(d){return new A.xq(-1,0,-d.c,d)},
xq:function xq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aCd(d){return new A.xr(-1,0,0,-1,0,d)},
xr:function xr(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bmE(d){return new A.xs(-1,0,-d.c,d)},
xs:function xs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aCe(d){return new A.xt(-1,0,0,-2,0,d)},
xt:function xt(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bmF(d){return new A.xu(-1,0,-d.c,d)},
xu:function xu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aCf(d){return new A.xv(-1,0,0,-(d.c<<2>>>0),d)},
xv:function xv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bmG(d){return new A.xw(-1,0,-d.c,d)},
xw:function xw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f9:function f9(){},
brq(d,e){var x
if(e===D.dG)x=A.oY(d)>0
else x=d.gcE()===D.cs&&!d.gBC()
return x},
bgT(d,e){return e>=5&&e<=8?d.gbl():d.gdj()},
bgS(d,e){return e>=5&&e<=8?d.gdj():d.gbl()},
bNW(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.brq(d,f))return!1
x=d.y_()
w=A.oY(d)
v=new A.aWk(x,w,A.bgT(d,o),A.bgS(d,o))
v.ase(d,o)
u=e.y_()
t=e.a.giZ()
if(f===D.dG){if(A.oY(e)!==w)return!1
A.bKi(v,u,t,g,h,i,j,m,n)
return!0}if(e.gcE()!==D.cs||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.bKg(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.bKd(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.bKf(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
bKi(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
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
bKg(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=C.c.T(w)
h[x]=w-v
u=d.f
u===$&&B.b()
j[x]=v*u
i[x]=C.d.a2(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=C.c.T(r)
p=C.d.a2(q+1,0,k)
o=d.e
o===$&&B.b()
n=d.r
n===$&&B.b()
A.bJF(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
bJF(d,e,f,g,h,i,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=g.$flags|0,w=(i&1)===0,v=0;v<a0;++v){u=a1[v]
t=e+u
s=a2[v]
r=e+s
q=f+u
p=f+s
o=a3[v]
if(w){A.bLp(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=C.c.T(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.G(g)
g[h]=u}}},
b5I(d,e,f,g,h,i){return C.c.T(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bLp(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bHJ(d,e,f,g,h,i,j,k,l,m)
return}x=A.b5I(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.G(k)
k[l]=x
if(m===4){k[l+1]=A.b5I(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.b5I(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bHJ(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.b5I(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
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
bKd(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=C.c.T(x*b1)
v=x+1
u=C.c.T(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}if((a1&1)===0){A.bKe(a4,a5,a6,a7,a8,a9,b0,b2,a2,a3)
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
A.bKI(r,g+h*f+w*e,i,e,a1,t)}d=k*i
for(j=0;j<a1;++j,l=a0){a0=l+1
i=C.d.dP(t[j],d)
s&2&&B.G(a5)
a5[l]=i}}}},
bKe(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0.a,d=a0.f
d===$&&B.b()
x=a0.b
w=a0.r
w===$&&B.b()
v=x===4
u=new A.aly()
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
u.ane(e,j+l+i*d,d,w,h,m,x)
f=n+1
if(u.w){j=u.e
i=u.d
j=C.d.dP(j,i)
t&2&&B.G(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dP(u.f,i)
f=n+1
a1[n]=C.d.dP(u.r,i)
n=f}else n=f}else{j=C.d.dP(u.a,g)
t&2&&B.G(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dP(u.b,g)
f=n+1
a1[n]=C.d.dP(u.c,g)
n=f}else n=f}f=n+1
j=C.d.dP(u.d,g)
t&2&&B.G(a1)
a1[n]=j}}},
bKI(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&B.G(i)
i[v]=u+t}},
bKf(c7,c8,c9,d0,d1,d2,d3,d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=c7.b,c2=c7.a,c3=d2*4,c4=new Int32Array(c3),c5=new Uint8Array(c3),c6=new Float64Array(d2)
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
if(!a9){b1=A.bIk(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=C.d.l6(1,b0)
a6=A.brD(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&C.d.l6(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:C.c.T(b7)
c3&2&&B.G(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.Ga(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.Ga(f,m[0],m[1],m[2],m[3])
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
bIk(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.G(i)
i[w]=v}return A.Ga(h,A.Ga(g,i[0],i[1],i[2],i[3]),A.Ga(g,i[4],i[5],i[6],i[7]),A.Ga(g,i[8],i[9],i[10],i[11]),A.Ga(g,i[12],i[13],i[14],i[15]))},
Ga(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aWk:function aWk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
aly:function aly(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bHF(d){var x=d.gnN().h(0,"ifd0").giU()
if(x==null)x=1
return new B.h(A.bgT(d,x),A.bgS(d,x))},
bKh(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.bNd(a4),a1=A.bHF(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=C.c.aD(b1*(a3/a2))}if(b1==null||b1<=0)b1=C.c.aD(a6*(a2/a3))
for(a0=a4.gdT(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.u)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.IN(B.r(w,v)):o).a
if(!o.an(d))o.m(0,d,new A.pF(B.r(u,t),new A.wG(B.r(w,v))))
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
f=A.bru((g===$?p.x=B.a([],s):g).length>1?A.mt(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.oX(f)
if(o)r=f}r.toString
return r},
bru(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.k(A.bkY("Invalid size"))
if(A.bML(f9))return A.bKh(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gBC())f8.a=D.dG
w=1
if(f9.gnN().h(0,f7).a.an(274)&&f9.gnN().h(0,f7).giU()!==1){v=f9.gnN().h(0,f7).giU()
v.toString
if(v>=2&&v<=8&&C.b.eD(f9.gdT(),new A.bak(f8)))w=v
else f9=A.brl(f9)}u=A.bgT(f9,w)
t=A.bgS(f9,w)
if(g1==null||g1<=0){g5.toString
g1=C.c.aD(g5*(t/u))}if(x||g5<=0)g5=C.c.aD(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.mt(f9,!1,!1):A.brl(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=C.d.dP(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=C.d.dP(p*t,g1)
o=f9.gdT().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.a([],v):k)[l]
i=A.a_M(j,g1,!0,g5)
h=m==null
if(!h)m.oX(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.bNW(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===D.YX){d=j.f0(0,0)
a0=j.go5()===2||j.go5()===4
for(p=0;p<g1;p=a2){a1=C.c.T(p*f)
a2=p+1
a3=C.c.T(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=C.c.T(r*e)
a5=r+1
a6=C.c.T(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cO(b9,a7,d)
c0=d.gae()
c1=d.gaw()
c2=d.gau()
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
if(h!=null)h.io(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.io(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===D.dG){h=j.a
if((h==null?f6:h.gd7())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:C.c.T(g.kf(h,c4).gca())
if(h==null)h=0
g=i.a
if(g!=null)g.kQ(r,p,h)}}else{d=j.f0(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cO(h,a7,d)
h=d.gae()
g=d.gaw()
c5=d.gau()
c6=d.gaC()
c7=i.a
if(c7!=null)c7.io(r,p,h,g,c5,c6)}}}}else if(h===D.YW){c8=j.f0(0,0)
c9=j.f0(0,0)
d0=j.f0(0,0)
d1=j.f0(0,0)
h=j.a
g=h==null
c5=g?f6:h.a
d2=(c5==null?0:c5)-1
h=g?f6:h.b
d3=(h==null?0:h)-1
for(p=0;p<g1;++p){d4=p*f
d5=C.c.T(d4)
d6=d4-d5
d7=C.d.a2(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=C.c.T(d8)
e0=d8-d9
e1=C.d.a2(d9+1,0,d2)
h=j.a
if(h!=null)h.cO(d9,d5,c8)
h=j.a
if(h!=null)h.cO(d9,d7,c9)
h=j.a
if(h!=null)h.cO(e1,d5,d0)
h=j.a
if(h!=null)h.cO(e1,d7,d1)
e2=c8.gaC()
e3=d0.gaC()
e4=c9.gaC()
e5=d1.gaC()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.UL(c8.gae(),d0.gae(),c9.gae(),d1.gae(),e2,e3,e4,e5,e0,d6,e6)
g=A.UL(c8.gaw(),d0.gaw(),c9.gaw(),d1.gaw(),e2,e3,e4,e5,e0,d6,e6)
c5=A.UL(c8.gau(),d0.gau(),c9.gau(),d1.gau(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.io(r,p,h,g,c5,e6)
continue}h=c8.gae()
g=d0.gae()
c5=c9.gae()
c6=d1.gae()
c7=c8.gaw()
e7=d0.gaw()
e8=c9.gaw()
e9=d1.gaw()
f0=c8.gau()
f1=d0.gau()
f2=c9.gau()
f3=d1.gau()
f4=i.a
if(f4!=null)f4.io(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.yu(r,p,j.Xs(r*e,f5,f8.a))}}if(w!==1)m.gnN().h(0,f7).siU(f6)
m.toString
return m},
bak:function bak(d){this.a=d},
bMg(d,e){switch(e.a){case 0:A.baD(d)
break
case 1:A.brM(d)
break
case 2:A.bMj(d)
break}return d},
brM(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdT().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=C.d.b3(q,2)
if(!s){o=J.dv(t.gaJ(t))
if(o==null){t=u.a
t=t==null?d:t.gaJ(t)
if(t==null)t=C.w.gaJ(new Uint8Array(0))
o=J.dv(t)}n=u.a.giZ()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
C.w.df(m,0,n,o,j)
C.w.df(o,j,j+n,o,i)
C.w.fI(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gd7())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cO(h,k,d)
if(g==null)g=new A.f9()
t=u.a
f=t==null?d:t.cO(h,l,d)
if(f==null)f=new A.f9()
e=g.gca()
g.sca(f.gca())
f.sca(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cO(h,k,d)
if(g==null)g=new A.f9()
t=u.a
f=t==null?d:t.cO(h,l,d)
if(f==null)f=new A.f9()
e=g.gae()
g.sae(f.gae())
f.sae(e)
e=g.gaw()
g.saw(f.gaw())
f.saw(e)
e=g.gau()
g.sau(f.gau())
f.sau(e)
e=g.gaC()
g.saC(f.gaC())
f.saC(e)}}return a1},
baD(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdT().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=C.d.b3(r,2)
o=A.oY(u)
if(o>0){t=u.a
n=t==null?e:J.dv(t.gaJ(t))
if(n==null){t=u.a
t=t==null?e:t.gaJ(t)
if(t==null)t=C.w.gaJ(new Uint8Array(0))
n=J.dv(t)}m=u.a.giZ()
for(l=0;l<q;++l)A.bsx(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gd7())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cO(i,l,e)
if(h==null)h=new A.f9()
t=u.a
g=t==null?e:t.cO(j,l,e)
if(g==null)g=new A.f9()
f=h.gca()
h.sca(g.gca())
g.sca(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cO(i,l,e)
if(h==null)h=new A.f9()
t=u.a
g=t==null?e:t.cO(j,l,e)
if(g==null)g=new A.f9()
f=h.gae()
h.sae(g.gae())
g.sae(f)
f=h.gaw()
h.saw(g.gaw())
g.saw(f)
f=h.gau()
h.sau(g.gau())
g.sau(f)
f=h.gaC()
h.saC(g.gaC())
g.saC(f)}}return a0},
bMj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdT().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.oY(u)
if(p>0){t=u.a
t=t==null?f:J.dv(t.gaJ(t))
if(t==null){t=u.a
t=t==null?f:t.gaJ(t)
if(t==null)t=C.w.gaJ(new Uint8Array(0))
t=J.dv(t)}A.bsx(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gd7())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b3(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cO(j,m,f)
if(i==null)i=new A.f9()
t=u.a
h=t==null?f:t.cO(k,o,f)
if(h==null)h=new A.f9()
g=i.gca()
i.sca(h.gca())
h.sca(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b3(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cO(j,m,f)
if(i==null)i=new A.f9()
t=u.a
h=t==null?f:t.cO(k,o,f)
if(h==null)h=new A.f9()
g=i.gae()
i.sae(h.gae())
h.sae(g)
g=i.gaw()
i.saw(h.gaw())
h.saw(g)
g=i.gau()
i.sau(h.gau())
h.sau(g)
g=i.gaC()
i.saC(h.gaC())
h.saC(g)}}}return d},
ZM:function ZM(d,e){this.a=d
this.b=e},
bML(d){return C.b.cW(d.gdT(),new A.baK(d))},
bNd(d){return C.b.fF(d.gdT(),new A.bb0())},
baK:function baK(d){this.a=d},
bb0:function bb0(){},
bOR(d){var x,w,v,u,t,s,r
for(x=d.gdT(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gd7())!=null?t.aO6(!0,t.go5()):A.mt(t,!0,!1)
s=v==null
if(!s)v.oX(r)
if(s)v=r}v.toString
return v},
bOS(d){return C.b.cW(d.gdT(),new A.bc8())?A.bOR(d):d},
bc8:function bc8(){},
bkY(d){return new A.a_Q(d)},
a_Q:function a_Q(d){this.a=d},
bCF(d){return new A.tL(d,null)},
akL(d){var x=0,w=B.C(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$akL=B.D(function(e,f){if(e===1)return B.z(f,w)
for(;;)switch(x){case 0:j=B.a([],y.m)
i=A.bCx(!0,null,D.kcj,!1,!1,D.Jg)
u=d.length,t=y.ab,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a2(B.aM("RenderBox was not laid out: "+B.x(r).k(0)+"#"+B.bK(r)))
x=6
return B.v(q.CU(new B.w(0,0,0+p.a,0+p.b),3),$async$akL)
case 6:o=f
x=7
return B.v(o.oj(C.qb),$async$akL)
case 7:n=f
n.toString
p=J.dv(C.b8.gaJ(n))
q=o.c
m=o.d
l=new A.iz(null,null,null,null,0,D.lw,0,0)
l.arW(null,C.w.gaJ(p),p.byteOffset,null,D.cs,0,0,D.lw,m,null,0,4,null,null,D.cs,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.aBo(D.kci,D.kbO,D.W9,null,!1,null)
p=new A.a2M(k,new A.bbn(new A.aDP(l,null,m,q,D.Jc,new B.Bj(p))))
q=k.a
p.c=A.bCD(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.u)(d),++s
x=3
break
case 5:v=new A.apu(i,j).lJ()
x=1
break
case 1:return B.A(v,w)}})
return B.B($async$akL,w)},
bNb(d,e,f,g){var x,w,v=null,u=e.ey($.al8(),y.q),t=new A.baZ(),s=new A.a0a(d,u,f,g,$.ak),r=new A.baY(t),q=y.p,p=B.a([t.$2(v,new A.W2(d,v))],q)
C.b.N(p,r.$1(s.gaMZ()))
p.push(t.$2(f.gW4(),B.aB(B.a([B.bn(B.ce(new B.L1(d,u,!0,v),v,v),1,v),C.af,new B.LN(d,v)],q),C.o,C.h,C.j,0)))
C.b.N(p,r.$1(s.gaNq()))
p.push(t.$2(f.gW5(),new B.Lw(d,!0,v)))
x=s.Q
if(x===$){w=B.a([new B.h(f.gW6(),s.aJR()),new B.h(f.gW3(),s.aCX())],y.I)
s.Q!==$&&B.a4()
s.Q=w
x=w}C.b.N(p,r.$1(x))
p.push(t.$2(f.gajv(),new A.aaS(d,v)))
C.b.N(p,r.$1(s.gaPr()))
return p},
tL:function tL(d,e){this.d=d
this.a=e},
ae8:function ae8(d,e){var _=this
_.w=d
_.x=e
_.y=!1
_.d=$
_.c=_.a=null},
aWQ:function aWQ(d){this.a=d},
aWR:function aWR(d){this.a=d},
aWS:function aWS(d,e){this.a=d
this.b=e},
aWT:function aWT(d,e){this.a=d
this.b=e},
aWU:function aWU(d,e,f){this.a=d
this.b=e
this.c=f},
bbn:function bbn(d){this.a=d},
baZ:function baZ(){},
bb_:function bb_(d,e){this.a=d
this.b=e},
baY:function baY(d){this.a=d},
aaS:function aaS(d,e){this.c=d
this.a=e},
aQl:function aQl(d){this.a=d},
W3:function W3(d,e,f){this.c=d
this.d=e
this.a=f},
amL:function amL(d){this.a=d},
amK:function amK(d){this.a=d},
W2:function W2(d,e){this.e=d
this.a=e},
amH:function amH(d){this.a=d},
amI:function amI(d){this.a=d},
amJ:function amJ(d){this.a=d},
amF:function amF(d,e,f){this.a=d
this.b=e
this.c=f},
amG:function amG(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a0a:function a0a(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.w=_.r=_.f=_.e=$
_.x=h
_.at=_.as=_.Q=_.z=_.y=$},
awh:function awh(d){this.a=d},
awo:function awo(d){this.a=d},
awa:function awa(d){this.a=d},
awj:function awj(d){this.a=d},
awi:function awi(d){this.a=d},
awc:function awc(d){this.a=d},
awd:function awd(d){this.a=d},
awe:function awe(d,e){this.a=d
this.b=e},
awb:function awb(d){this.a=d},
awk:function awk(d){this.a=d},
awl:function awl(){},
awm:function awm(d){this.a=d},
awg:function awg(d){this.a=d},
awf:function awf(d){this.a=d},
awn:function awn(){},
oL:function oL(d,e){this.c=d
this.a=e},
aRT:function aRT(d){this.a=d},
l_:function l_(d,e){this.c=d
this.a=e},
k3:function k3(d,e,f){this.c=d
this.d=e
this.a=f},
nf:function nf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b3g:function b3g(d){this.a=d},
aa1:function aa1(d,e){this.c=d
this.a=e},
a0t:function a0t(d,e,f){this.c=d
this.d=e
this.a=f},
ac8:function ac8(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a30:function a30(){},
bCx(d,e,f,g,h,i){var x=new A.aBH(B.aN(y.M),B.aN(y.v))
x.as3(!0,e,f,!1,!1,i)
return x},
a37:function a37(d,e){this.a=d
this.b=e},
aBH:function aBH(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
aBJ:function aBJ(d){this.a=d},
aBI:function aBI(){},
aBK:function aBK(d,e){this.a=d
this.b=e},
a2Z(d,e){var x=B.a([],e.i("q<0>"))
if(d!=null)C.b.N(x,d)
return new A.kL(x,e.i("kL<0>"))},
bmr(d){var x=B.Z(d).i("Y<1,eN>")
x=B.S(new B.Y(d,new A.aBC(),x),x.i("az.E"))
return A.a2Z(x,y.z)},
bev(d){var x=B.Z(d).i("Y<1,fZ>")
x=B.S(new B.Y(d,new A.aBB(),x),x.i("az.E"))
return A.a2Z(x,y.ac)},
kL:function kL(d,e){this.a=d
this.$ti=e},
aBC:function aBC(){},
aBB:function aBB(){},
VF:function VF(){},
c7:function c7(){},
xj:function xj(d){this.a=d},
a31:function a31(){},
LC(d,e){var x=B.r(y.N,e)
if(d!=null)x.N(0,d)
return new A.cD(x,e.i("cD<0>"))},
xk(d,e){return new A.cD(d,e.i("cD<0>"))},
aBD(d){var x=y.z
return A.xk(d.uA(0,new A.aBE(),y.N,x),x)},
cD:function cD(d,e){this.a=d
this.$ti=e},
aBE:function aBE(){},
aBF:function aBF(){},
aBG:function aBG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bms(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.r(y.N,y.K):h
return new A.LD(x,g,f,d,w)},
LD:function LD(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
eN:function eN(d,e){this.a=d
this.b=e},
ed:function ed(d){this.a=d},
bCB(d){var x,w,v=C.c.ap(d,5)
if(C.e.p(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=C.e.ak(v,0,(w==="."?x-1:x)+1)}return v},
bmv(d,e){var x,w,v,u
if(B.jj(e)){if(e>=0){$.bhy()
x=e<4096}else x=!1
if(x){x=$.bhy()
w=x[e]
if(w==null){w=C.d.k(e)
x[e]=w
x=w}else x=w
d.dA(new B.cx(x))}else d.dA(new B.cx(C.d.k(e)))
return}if(e===0){d.dA(new B.cx(C.c.gmZ(e)?"-0":"0"))
return}v=$.bew.h(0,e)
if(v!=null){d.dA(new B.cx(v))
return}u=A.bCB(e)
if($.bew.a<65536)$.bew.m(0,e,u)
d.dA(new B.cx(u))},
fZ:function fZ(d){this.a=d},
jN:function jN(d){this.a=d},
a3c:function a3c(d,e){this.a=d
this.b=e},
a39:function a39(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eB:function eB(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r3$=h
_.r4$=i
_.r5$=j
_.r6$=k
_.$ti=l},
ae7:function ae7(){},
CM:function CM(d){this.a=d
this.b=0},
a3a:function a3a(d,e){this.a=d
this.b=e},
tM:function tM(d,e,f){this.a=d
this.b=e
this.c=f},
LB:function LB(d,e){this.a=d
this.b=e},
lv:function lv(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
aBQ:function aBQ(d,e){this.a=d
this.b=e},
a3d:function a3d(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.r3$=g
_.r4$=h
_.r5$=i
_.r6$=j},
aBP:function aBP(){},
aBN:function aBN(){},
aBO:function aBO(){},
ae9:function ae9(){},
a32:function a32(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.r3$=j
_.r4$=k
_.r5$=l
_.r6$=m},
a3b:function a3b(d,e){this.a=d
this.b=e},
Fr:function Fr(d){this.a=d},
a33:function a33(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a3_:function a3_(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.r3$=k
_.r4$=l
_.r5$=m
_.r6$=n},
aBL:function aBL(){},
bCz(d,e,f,g,h,i){var x,w,v,u,t=A.bmt(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",D.Je)
s.m(0,"/Name",new A.ed("/I"+t.a))
s.m(0,"/ColorSpace",D.Jd)
s.m(0,"/SMask",new A.eN(A.bCA(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.dA(w)
return t},
bmu(d,e){var x=e.ab3(D.cs,!0,4).y_(),w=e.gdj()
return A.bCz(d,!0,e.gbl(),x,D.Jc,w)},
bCA(d,e,f,g,h){var x,w,v,u=A.bmt(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",D.Je)
t.m(0,"/Name",new A.ed("/I"+u.a))
t.m(0,"/ColorSpace",D.kc9)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.dA(w)
return u},
bmt(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.r(y.N,v)
u.m(0,"/Type",new A.ed("/XObject"))
v=A.xk(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.LE(e,f,g,new A.CM(w),!0,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.D(0,x)
x.as4(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.fZ(e))
v.m(0,"/Height",new A.fZ(f))
return x},
a34:function a34(d,e){this.a=d
this.b=e},
LE:function LE(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.r3$=n
_.r4$=o
_.r5$=p
_.r6$=q},
a35:function a35(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.r3$=i
_.r4$=j
_.r5$=k
_.r6$=l},
fE:function fE(){},
bCC(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.r(y.N,v)
if(f!=null)u.m(0,"/Type",new A.ed(f))
v=A.xk(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.CL(new A.CM(w),e,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.D(0,x)
return x},
CL:function CL(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.r3$=k
_.r4$=l
_.r5$=m
_.r6$=n},
bCD(d,e,f){var x,w,v=B.a([],y.Y),u=B.a([],y.k),t=y.N,s=y.K
s=A.xk(B.an(["/Type",D.kc4],t,s),s)
x=d.b++
w=d.e
w===$&&B.b()
w=new A.LF(f,v,u,B.r(y.M,y.bS),!1,!1,B.r(t,y.v),B.r(t,y.b0),B.r(t,y.cC),B.r(t,y.bG),!1,d,x,0,s,w,B.a([],y.s),null,null,0)
d.c.D(0,w)
v=d.d
v===$&&B.b()
v.cx.cx.push(w)
return w},
a38:function a38(d,e){this.a=d
this.b=e},
LF:function LF(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aYD$=h
_.aYE$=i
_.aQG$=j
_.aQH$=k
_.aQI$=l
_.acT$=m
_.To$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.r3$=t
_.r4$=u
_.r5$=v
_.r6$=w},
aBM:function aBM(){},
Rt:function Rt(){},
a36:function a36(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.r3$=j
_.r4$=k
_.r5$=l
_.r6$=m},
CN:function CN(){},
LG:function LG(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hj:function hj(d,e){this.a=d
this.b=e},
bex:function bex(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
LH:function LH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
W8:function W8(d,e){this.a=d
this.b=e},
apu:function apu(d,e){this.a=d
this.c=e
this.d=!1},
hM:function hM(d,e){this.a=d
this.b=e},
wk:function wk(d){this.a=d},
bjk(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
bxk(d,e){var x,w,v=d===-1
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
return"Alignment("+C.d.ap(d,1)+", "+C.d.ap(e,1)+")"},
brh(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return D.X4
switch(d.a){case 0:x=f
w=e
break
case 1:v=f.a
u=f.b
t=e.a
x=v/u>t/r?new A.hj(t*u/r,u):new A.hj(v,r*v/t)
w=e
break
case 2:v=f.a
u=f.b
t=e.a
w=v/u>t/r?new A.hj(t,t*u/v):new A.hj(r*v/u,r)
x=f
break
case 3:r=e.a
v=f.a
u=r*f.b/v
w=new A.hj(r,u)
x=new A.hj(v,u*v/r)
break
case 4:v=f.b
u=r*f.a/v
w=new A.hj(u,r)
x=new A.hj(u*v/r,v)
break
case 5:w=new A.hj(Math.min(e.a,f.a),Math.min(r,f.b))
x=w
break
case 6:s=e.a/r
v=f.b
x=r>v?new A.hj(v*s,v):e
r=f.a
if(x.a>r)x=new A.hj(r,r/s)
w=e
break
default:w=null
x=null}return new A.ZK(w,x)},
W7:function W7(d,e){this.b=d
this.d=e},
apV:function apV(){},
IA:function IA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
alw:function alw(){},
alv:function alv(){},
ZK:function ZK(d,e){this.a=d
this.b=e},
Jv:function Jv(d,e){this.b=d
this.c=e
this.a=null},
av7:function av7(){},
av6:function av6(){},
aDP:function aDP(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
CH:function CH(d,e){this.a=d
this.b=e},
a2M:function a2M(d,e){this.a=d
this.b=e
this.c=null},
aBo:function aBo(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
bnZ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==D.hp&&r!==D.hq?j:t
else x=o
if(k==null)w=q!==D.hp&&r===D.hq?j:t
else w=k
if(n==null)v=q===D.hp&&r!==D.hq?j:t
else v=n
if(l==null)u=q===D.hp&&r===D.hq?j:t
else u=l
return new A.aL_(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
J5:function J5(d,e){this.a=d
this.b=e},
J4:function J4(d,e){this.a=d
this.b=e},
a64:function a64(d,e){this.a=d
this.b=e},
a63:function a63(d){this.a=d},
aL_:function aL_(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
a6j:function a6j(){},
aWC:function aWC(){},
AN:function AN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
BR:function BR(){},
a6U:function a6U(){},
bFz(d){return J.biI(d,0,null)},
bMC(d){var x=A.bMB(d.ahz(d.gC(0)).y_(),1)
return x},
bMB(d,e){var x=A.bHx(d,e)
return x},
bHx(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
bME(d,e){var x,w,v=d.length
if(v>=32)return A.bIh(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.dL[(e^d[x])&255]^e>>>8
x=w+1
e=D.dL[(e^d[w])&255]^e>>>8
w=x+1
e=D.dL[(e^d[x])&255]^e>>>8
x=w+1
e=D.dL[(e^d[w])&255]^e>>>8
w=x+1
e=D.dL[(e^d[x])&255]^e>>>8
x=w+1
e=D.dL[(e^d[w])&255]^e>>>8
w=x+1
e=D.dL[(e^d[x])&255]^e>>>8
x=w+1
e=D.dL[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.dL[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
bHQ(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bIh(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.br6
if(j==null)j=$.br6=A.bHQ(D.dL)
x=d.length
w=J.zP(C.w.gaJ(d),d.byteOffset,x)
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
oY(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.gm1()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.giZ()===d.gdj()*v?v:0},
bOt(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.G(d)
d[v]=s
d[t]=u}},
bsx(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.bOt(d,w,x,g)},
brl(d){var x,w="ifd0"
if(!d.gnN().h(0,w).a.an(274)||d.gnN().h(0,w).giU()===1)return A.mt(d,!1,!1)
switch(d.gnN().h(0,w).giU()){case 2:x=A.baD(A.mt(d,!1,!1))
break
case 3:x=A.bMg(A.mt(d,!1,!1),D.Xb)
break
case 4:x=A.brM(A.mt(d,!1,!1))
break
case 5:x=A.baD(A.bal(d,90,D.dG))
break
case 6:x=A.bal(d,90,D.dG)
break
case 7:x=A.baD(A.bal(d,-90,D.dG))
break
case 8:x=A.bal(d,-90,D.dG)
break
default:x=A.mt(d,!1,!1)
break}x.e=A.ZD(d.gnN())
x.gnN().h(0,w).siU(null)
return x},
bal(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.d.q(a7,360)
a6=a6.gBC()?a6:A.bOS(a6)
if(a6.gBC())a8=D.dG
if(C.d.q(a5,90)===0)switch(C.d.b3(a5,90)){case 1:return A.bKl(a6)
case 2:return A.bKj(a6)
case 3:return A.bKk(a6)
default:return A.mt(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gdj()
t=a6.gdj()
s=a6.gbl()
r=a6.gbl()
q=0.5*a6.gdj()
p=0.5*a6.gbl()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdT().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.a([],u):j)[k]
t=C.c.T(s)
h=A.a_M(i,C.c.T(r),!0,t)
t=l==null
if(!t)l.oX(h)
if(t)l=h
for(t=h.a,t=t.gR(t);t.n();){g=t.gI()
f=g.gkd()
e=g.glF()
d=f-o
a0=e-n
a1=q+d*w+a0*v
a2=p-d*v+a0*w
d=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?null:a0.a
if(a1<(a4==null?0:a4)){d=a3?null:a0.b
d=a2<(d==null?0:d)}}if(d)h.yu(f,e,i.Xs(a1,a2,a8))}}l.toString
return l},
bKl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdT(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.a_M(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oX(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.oY(t)
if(n>0&&A.oY(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.dv(s.gaJ(s))
if(l==null){s=t.a
s=s==null?g:s.gaJ(s)
if(s==null)s=C.w.gaJ(new Uint8Array(0))
l=J.dv(s)}s=p.a
k=s==null?g:J.dv(s.gaJ(s))
if(k==null){s=p.a
s=s==null?g:s.gaJ(s)
if(s==null)s=C.w.gaJ(new Uint8Array(0))
k=J.dv(s)}j=0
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
A.bfY(l,(o*q+j)*n,m,k,j*i*n,s,n);++j}continue}j=0
for(;;){s=p.a
s=s==null?g:s.b
if(!(j<(s==null?0:s)))break
h=0
for(;;){s=p.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.cO(j,o-h,g)
p.yu(h,j,s==null?new A.f9():s);++h}++j}}v.toString
return v},
bKj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdT(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.mt(t,!0,!0)
s=v==null
if(!s)v.oX(n)
if(s)v=n
m=A.oY(t)
if(m>0&&A.oY(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.dv(s.gaJ(s))
if(s==null){s=t.a
s=s==null?h:s.gaJ(s)
if(s==null)s=C.w.gaJ(new Uint8Array(0))
s=J.dv(s)}r=n.a
r=r==null?h:J.dv(r.gaJ(r))
if(r==null){r=n.a
r=r==null?h:r.gaJ(r)
if(r==null)r=C.w.gaJ(new Uint8Array(0))
r=J.dv(r)}A.bfY(s,(k-1)*m,-m,r,0,k,m)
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
r=r==null?h:r.cO(p-i,s,h)
n.yu(i,j,r==null?new A.f9():r);++i}++j}}v.toString
return v},
bKk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdT(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.a_M(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oX(o)
if(s)v=o
n=A.oY(t)
s=!1
if(n>0)if(A.oY(o)===n){s=t.a
s=s==null?h:s.a
if(s==null)s=0
r=d.a
r=r==null?h:r.a
s=s===(r==null?0:r)}if(s){s=t.a
r=s==null
q=r?h:s.a
m=(q==null?0:q)*n
l=r?h:J.dv(s.gaJ(s))
if(l==null){s=t.a
s=s==null?h:s.gaJ(s)
if(s==null)s=C.w.gaJ(new Uint8Array(0))
l=J.dv(s)}s=o.a
k=s==null?h:J.dv(s.gaJ(s))
if(k==null){s=o.a
s=s==null?h:s.gaJ(s)
if(s==null)s=C.w.gaJ(new Uint8Array(0))
k=J.dv(s)}j=0
for(;;){s=o.a
r=s==null
q=r?h:s.b
if(!(j<(q==null?0:q)))break
q=r?h:s.a
if(q==null)q=0
s=r?h:s.a
if(s==null)s=0
A.bfY(l,(p-j)*n,m,k,j*q*n,s,n);++j}continue}j=0
for(;;){s=o.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=p-j
i=0
for(;;){r=o.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.cO(s,i,h)
o.yu(i,j,r==null?new A.f9():r);++i}++j}}v.toString
return v},
bfY(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.G(g)
g[h]=t}},
UL(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
brD(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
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
bgl(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
nh(d,e,f){var x,w,v,u,t,s=e.gC(e),r=e.gcE(),q=d.gd7(),p=q==null?null:q.gcE()
if(p==null)p=d.gcE()
x=d.gC(d)
if(s===1){w=d.gC(d)>2?d.gfd():d.h(0,0)
e.m(0,0,A.Gi(!D.ND.p(0,p)?C.c.ag(w):w,p,r))}else if(s===2){w=x>2?d.gfd():d.h(0,0)
e.m(0,0,A.Gi(!D.ND.p(0,p)?C.c.ag(w):w,p,r))
e.m(0,1,A.Gi(x===2?d.h(0,1):d.gaC(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.Gi(d.h(0,v),p,r))
else if(x===2){u=A.Gi(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.Gi(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.Gi(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
brt(d,e,f,g,h){var x,w,v=d.gd7(),u=v==null?null:v.gcE()
if(u==null)u=d.gcE()
v=h==null
x=v?null:h.gcE()
f=x==null?f:x
if(f==null)f=d.gcE()
x=v?null:h.gC(h)
g=x==null?g:x
if(g==null)g=d.gC(d)
if(e==null)e=0
if(f===u&&g===d.gC(d)){if(v)return d.ds()
h.da(d)
return h}switch(f.a){case 3:if(v)w=new A.vP(new Uint8Array(g))
else w=h
return A.nh(d,w,e)
case 0:return A.nh(d,v?new A.AB(g,0):h,e)
case 1:return A.nh(d,v?new A.AD(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.AF(g,new Uint8Array(v))}else w=h
return A.nh(d,w,e)
case 4:if(v)w=new A.AC(new Uint16Array(g))
else w=h
return A.nh(d,w,e)
case 5:if(v)w=new A.AE(new Uint32Array(g))
else w=h
return A.nh(d,w,e)
case 6:if(v)w=new A.Az(new Int8Array(g))
else w=h
return A.nh(d,w,e)
case 7:if(v)w=new A.Ax(new Int16Array(g))
else w=h
return A.nh(d,w,e)
case 8:if(v)w=new A.Ay(new Int32Array(g))
else w=h
return A.nh(d,w,e)
case 9:if(v)w=new A.Au(new Uint16Array(g))
else w=h
return A.nh(d,w,e)
case 10:if(v)w=new A.Av(new Float32Array(g))
else w=h
return A.nh(d,w,e)
case 11:if(v)w=new A.Aw(new Float64Array(g))
else w=h
return A.nh(d,w,e)}},
fh(d){return d.gC(d)<3?d.gae():0.299*d.gae()+0.587*d.gaw()+0.114*d.gau()},
hz(d){var x,w,v,u=$.bhS()
u.$flags&2&&B.G(u)
u[0]=d
x=$.bvn()[0]
if(d===0)return x>>>16
if($.hc==null)A.iw()
w=$.bkw.bG()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bAa(x)},
bAa(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|C.d.DK(t+(C.d.j7(1,x-1)-1)+(C.d.oQ(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
iw(){var x,w,v,u,t=$.hc
if(t!=null)return t
x=new Uint32Array(65536)
$.hc=J.biF(C.hX.gaJ(x),0,null)
t=new Uint16Array(512)
$.bkw.b=t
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
bbp(d,e){return A.bNz(d,e,e)},
bNz(d,e,f){var x=0,w=B.C(f),v,u
var $async$bbp=B.D(function(g,h){if(g===1)return B.z(h,w)
for(;;)switch(x){case 0:u=B.dR(null,y.as)
x=3
return B.v(u,$async$bbp)
case 3:v=d.$0()
x=1
break
case 1:return B.A(v,w)}})
return B.B($async$bbp,w)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[5],A)
D=c[11]
A.aMI.prototype={}
A.b5r.prototype={
aQf(d,e,f,g,h){var x=e.a
e.a=D.ow
try{this.aM_(d,e,f,h)}finally{e.a=x}},
aM_(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.fz(w)
v=w*256
for(u=0;t=(u|0)>>>0,C.d.q(v+t,31)!==0;)++u
e.fz(t)
s=d.c
r=A.bMC(d)
d.c=s
t=d.gC(0)
A.byT(d,this.a,t,6,e,g)
e.aY_(r)}}
A.yV.prototype={
L(){return"_DeflateFlushMode."+this.b}}
A.aoZ.prototype={
aCq(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.k(B.c0("Invalid Deflate parameters",null))
w=r.axB(d)
if(w==null)return!1
$.nC.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&C.d.l6(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&C.d.l6(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=C.d.l6(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.d.l6(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.bq=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.bv7()
x=r.R8
x.a=r.p2
x.c=$.bv6()
x=r.RG
x.a=r.p3
x.c=$.bv5()
r.a8=r.a6=0
r.Y=8
r.a4b()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
avv(d){var x,w,v,u,t=this,s=t.x
s===$&&B.b()
if(s!==0)t.NP()
s=t.a
x=s.c
s=s.d
s===$&&B.b()
w=!0
if(x>=s){s=t.k2
s===$&&B.b()
if(s===0)s=d!==D.nU&&t.c!==666
else s=w}else s=w
if(s){switch($.nC.bG().e){case 0:v=t.avy(d)
break
case 1:v=t.avw(d)
break
case 2:v=t.avx(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===D.ku3){t.hp(2,3)
s=$.bcn()
t.wd(256,s)
t.aa9()
x=t.Y
x===$&&B.b()
w=t.a8
w===$&&B.b()
if(1+x+10-w<9){t.hp(2,3)
t.wd(256,s)
t.aa9()}t.Y=7}else{t.a81(0,0,!1)
if(d===D.ku4){s=t.cy
s===$&&B.b()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.b()
x.$flags&2&&B.G(x)
x[u]=0}}}t.NP()}}if(d!==D.ka)return 0
return 1},
a4b(){var x=this,w=x.p1
w===$&&B.b()
C.de.ug(w,0,572,0)
w=x.p2
w===$&&B.b()
C.de.ug(w,0,60,0)
w=x.p3
w===$&&B.b()
C.de.ug(w,0,38,0)
w=x.p1
w.$flags&2&&B.G(w)
w[512]=1
x.y2=x.V=x.bh=x.A=0},
Pq(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.b()
if(!(t<=x))break
if(t<x&&A.bjW(d,v[t+1],v[t],r))++t
if(A.bjW(d,u,v[t],r))break
x=v[t]
s&2&&B.G(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.G(v)
v[e]=u},
a6o(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
atj(){var x,w,v=this,u=v.p1
u===$&&B.b()
x=v.p4.b
x===$&&B.b()
v.a6o(u,x)
x=v.p2
x===$&&B.b()
u=v.R8.b
u===$&&B.b()
v.a6o(x,u)
v.RG.MA(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.b()
if(u[$.bhL()[w]*2+1]!==0)break}u=v.bh
u===$&&B.b()
v.bh=u+(3*(w+1)+5+5+4)
return w},
aIK(d,e,f){var x,w,v,u=this
u.hp(d-257,5)
x=e-1
u.hp(x,5)
u.hp(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.b()
u.hp(v[$.bhL()[w]*2+1],3)}v=u.p1
v===$&&B.b()
u.a6U(v,d-1)
v=u.p2
v===$&&B.b()
u.a6U(v,x)},
a6U(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.hp(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.b()
p=m*2
n.hp(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.b()
n.hp(q[32]&65535,q[33]&65535)
n.hp(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.b()
n.hp(q[34]&65535,q[35]&65535)
n.hp(t-3,3)}else{q===$&&B.b()
n.hp(q[36]&65535,q[37]&65535)
n.hp(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aH_(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.b()
w=v.x
w===$&&B.b()
C.w.df(x,w,w+f,d,e)
v.x=v.x+f},
lT(d){var x,w=this.f
w===$&&B.b()
x=this.x
x===$&&B.b()
this.x=x+1
w.$flags&2&&B.G(w)
w[x]=d},
wd(d,e){var x=d*2
this.hp(e[x]&65535,e[x+1]&65535)},
hp(d,e){var x,w=this,v=w.a8
v===$&&B.b()
x=w.a6
if(v>16-e){x===$&&B.b()
v=w.a6=(x|C.d.j7(d,v)&65535)>>>0
w.lT(v)
w.lT(A.k8(v,8))
w.a6=A.k8(d,16-w.a8)
w.a8=w.a8+(e-16)}else{x===$&&B.b()
w.a6=(x|C.d.j7(d,v)&65535)>>>0
w.a8=v+e}},
Ac(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.b()
x=s.bq
x===$&&B.b()
w=s.y2
w===$&&B.b()
v=A.k8(d,8)
r.$flags&2&&B.G(r)
r[x+w*2]=v
v=s.f
w=s.bq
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
x=A.bp0(d-1)*2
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
u+=w[t*2]*(5+$.bcl()[t])}u=A.k8(u,3)
w=s.V
w===$&&B.b()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.b()
return r===x-1},
a1l(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.b()
if(q!==0){x=0
do{q=r.f
q===$&&B.b()
w=r.bq
w===$&&B.b()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.b()
u=q[w+x]&255;++x
if(v===0)r.wd(u,d)
else{t=$.bhN()[u]
r.wd(t+256+1,d)
s=$.bhM()[t]
if(s!==0)r.hp(u-$.bv_()[t],s);--v
t=A.bp0(v)
r.wd(t,e)
s=$.bcl()[t]
if(s!==0)r.hp(v-$.buZ()[t],s)}}while(x<r.y2)}r.wd(256,d)
r.Y=d[513]},
ami(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.b()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.b()
u+=x[w*2];++w}while(w<256){x===$&&B.b()
v+=x[w*2];++w}this.y=v>A.k8(u,2)?0:1},
aa9(){var x=this,w=x.a8
w===$&&B.b()
if(w===16){w=x.a6
w===$&&B.b()
x.lT(w)
x.lT(A.k8(w,8))
x.a8=x.a6=0}else if(w>=8){w=x.a6
w===$&&B.b()
x.lT(w)
x.a6=A.k8(x.a6,8)
x.a8=x.a8-8}},
a0p(){var x=this,w=x.a8
w===$&&B.b()
if(w>8){w=x.a6
w===$&&B.b()
x.lT(w)
x.lT(A.k8(w,8))}else if(w>0){w=x.a6
w===$&&B.b()
x.lT(w)}x.a8=x.a6=0},
qf(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.b()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.b()
r=w-r
w=s.k4
w===$&&B.b()
if(w>0){if(s.y===2)s.ami()
s.p4.MA(s)
s.R8.MA(s)
v=s.atj()
w=s.bh
w===$&&B.b()
u=A.k8(w+3+7,3)
w=s.A
w===$&&B.b()
t=A.k8(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a81(x,r,d)
else if(t===u){s.hp(2+(d?1:0),3)
s.a1l($.bcn(),$.bhP())}else{s.hp(4+(d?1:0),3)
r=s.p4.b
r===$&&B.b()
x=s.R8.b
x===$&&B.b()
s.aIK(r+1,x+1,v+1)
x=s.p1
x===$&&B.b()
r=s.p2
r===$&&B.b()
s.a1l(x,r)}s.a4b()
if(d)s.a0p()
s.fr=s.id
s.NP()},
avy(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.b()
x=r-5
x=65535>x?x:65535
for(r=d===D.nU;;){w=s.k2
w===$&&B.b()
if(w<=1){s.NG()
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
if(w-v>=t-262)s.qf(!1)}r=d===D.ka
s.qf(r)
return r?3:1},
a81(d,e,f){var x,w=this
w.hp(f?1:0,3)
w.a0p()
w.Y=8
w.lT(e)
w.lT(A.k8(e,8))
x=(~e>>>0)+65536&65535
w.lT(x)
w.lT(A.k8(x,8))
x=w.ax
x===$&&B.b()
w.aH_(x,d,e)},
NG(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
C.w.df(w,0,x,w,x)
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
o=C.d.j7(p,o)
v=w[v+1]
w=n.dx
w===$&&B.b()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
avw(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.nU,w=$.nC.a,v=0;;){u=m.k2
u===$&&B.b()
if(u<262){m.NG()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.b()
t=m.dy
t===$&&B.b()
t=C.d.j7(u,t)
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
if(u!==2)m.fx=m.a4H(v)}u=m.fx
u===$&&B.b()
t=m.id
if(u>=3){t===$&&B.b()
o=m.Ac(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.nC.b
if(s===$.nC)B.a2(B.wQ(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.b()
r=m.dy
r===$&&B.b()
r=C.d.j7(s,r)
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
r=C.d.j7(s,r)
u=t[u+1]
t=m.dx
t===$&&B.b()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.b()
t===$&&B.b()
o=m.Ac(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.qf(!1)}x=d===D.ka
m.qf(x)
return x?3:1},
avx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.nU,w=$.nC.a,v=0;;){u=l.k2
u===$&&B.b()
if(u<262){l.NG()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.b()
t=l.dy
t===$&&B.b()
t=C.d.j7(u,t)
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
if(v!==0){s=$.nC.b
if(s===$.nC)B.a2(B.wQ(w))
if(u<s.b){u=l.id
u===$&&B.b()
t=l.Q
t===$&&B.b()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.b()
if(u!==2){u=l.a4H(v)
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
n=l.Ac(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.b()
r=l.dy
r===$&&B.b()
r=C.d.j7(s,r)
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
if(l.Ac(0,u[t-1]&255))l.qf(!1)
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
l.Ac(0,x[w-1]&255)
l.go=0}x=d===D.ka
l.qf(x)
return x?3:1},
a4H(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.nC.bG().d,g=i.id
g===$&&B.b()
x=i.k3
x===$&&B.b()
w=i.Q
w===$&&B.b()
w-=262
v=g>w?g-w:0
u=$.nC.bG().c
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
if(i.k3>=$.nC.bG().a)h=h>>>2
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
v=r.a.ahz(f)
u=v.gC(0)
if(u===0)return 0
t=v.y_()
s=t.length
if(u>s)u=s
C.w.fI(d,e,e+u,t)
r.e+=u
r.d=A.bME(t,r.d)
return u},
NP(){var x,w=this,v=w.x
v===$&&B.b()
x=w.f
x===$&&B.b()
w.b.aXZ(x,v)
x=w.w
x===$&&B.b()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
axB(d){switch(d){case 0:return new A.lV(0,0,0,0,0)
case 1:return new A.lV(4,4,8,4,1)
case 2:return new A.lV(4,5,16,8,1)
case 3:return new A.lV(4,6,32,32,1)
case 4:return new A.lV(4,4,16,16,2)
case 5:return new A.lV(8,16,32,32,2)
case 6:return new A.lV(8,16,128,128,2)
case 7:return new A.lV(8,32,128,256,2)
case 8:return new A.lV(32,128,258,1024,2)
case 9:return new A.lV(32,258,258,4096,2)}return null}}
A.lV.prototype={}
A.aTS.prototype={
axq(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.bh
o===$&&B.b()
a0.bh=o+h*(r+i)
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
if(o!==r){k=a0.bh
k===$&&B.b()
a0.bh=k+(r-o)*d[s]
d[p]=r}--l}}},
MA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.bh
l===$&&B.b()
d.bh=l-1
if(o){l=d.A
l===$&&B.b()
d.A=l-w[n+1]}}h.b=p
for(q=C.d.b3(n,2);q>=1;--q)d.Pq(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.G(u)
u[1]=o
d.Pq(g,1)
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
d.Pq(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.axq(d)
A.bGk(g,p,d.rx)}}
A.b2D.prototype={}
A.a8R.prototype={
acF(d,e,f){var x=d.length,w=A.bCj(D.ow,x<32768?x+64:null)
D.kvs.aQf(A.bdY(d,D.uy,null,null),w,e,!1,f)
return J.hP(C.w.gaJ(w.c),w.c.byteOffset,w.b)},
pe(d){return this.acF(d,null,15)}}
A.Hm.prototype={
L(){return"ByteOrder."+this.b}}
A.avs.prototype={
gC(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
anc(d,e){var x=this.b
if(x==null)return A.bdY(B.a([],y.t),D.uy,null,null)
return A.bdY(x,this.a,d,e)},
y_(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gC(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.k(B.di(v,0,w,"position",null))
return J.hP(C.w.gaJ(s),t.b.byteOffset+t.c,x)}}
A.avt.prototype={
ahz(d){var x=this,w=x.anc(d,x.c)
x.c=x.c+w.gC(0)
return w}}
A.aAN.prototype={
fz(d){var x,w,v=this
if(v.b===v.c.length)v.awL()
x=v.c
w=v.b++
x.$flags&2&&B.G(x)
x[w]=d},
aXZ(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.a2k(w-u)
C.w.fI(v,x,w,d)
t.b+=e},
a2k(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.w.fI(x,0,this.b,w)
this.c=x},
awL(){return this.a2k(null)},
gC(d){return this.b}}
A.aAO.prototype={
aY_(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===D.ow){x.fz(v)
x.fz(u)
x.fz(t)
x.fz(w)}else{x.fz(w)
x.fz(t)
x.fz(u)
x.fz(v)}}}
A.ej.prototype={
n(){var x=this.b
return++this.a<x.gC(x)},
gI(){return this.b.h(0,this.a)}}
A.mj.prototype={
L(){return"ChannelOrder."+this.b}}
A.Au.prototype={
ds(){return new A.Au(new Uint16Array(B.cK(this.a)))},
gcE(){return D.hw},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.hc
w=(x!=null?x:A.iw())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hz(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){return this.gae()},
gae(){var x,w=this.a
if(!C.de.gX(w)){w=w[0]
x=$.hc
w=(x!=null?x:A.iw())[w]}else w=0
return w},
gaw(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.hc
x=(w!=null?w:A.iw())[x]}else if(w>1){x=x[1]
w=$.hc
x=(w!=null?w:A.iw())[x]}else x=0
return x},
gau(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.hc
x=(w!=null?w:A.iw())[x]}else if(w>2){x=x[2]
w=$.hc
x=(w!=null?w:A.iw())[x]}else x=0
return x},
gaC(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.hc
x=(w!=null?w:A.iw())[x]}else if(w>3){x=x[3]
w=$.hc
x=(w!=null?w:A.iw())[x]}else x=0
return x},
gfd(){return this.a.length===2?this.gae():A.fh(this)},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.Av.prototype={
ds(){return new A.Av(new Float32Array(B.cK(this.a)))},
gcE(){return D.ht},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.G(x)
x[e]=f}},
gca(){var x=this.a
return!C.fE.gX(x)?x[0]:0},
gae(){var x=this.a
return!C.fE.gX(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.fE.gX(x)?x[0]:0
else x=A.fh(this)
return x},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.Aw.prototype={
ds(){return new A.Aw(new Float64Array(B.cK(this.a)))},
gcE(){return D.hu},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.G(x)
x[e]=f}},
gca(){var x=this.a
return!C.hW.gX(x)?x[0]:0},
gae(){var x=this.a
return!C.hW.gX(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.hW.gX(x)?x[0]:0
else x=A.fh(this)
return x},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.Ax.prototype={
ds(){return new A.Ax(new Int16Array(B.cK(this.a)))},
gcE(){return D.ja},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.mS.gX(x)?x[0]:0},
gae(){var x=this.a
return!C.mS.gX(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.mS.gX(x)?x[0]:0
else x=A.fh(this)
return x},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.Ay.prototype={
ds(){return new A.Ay(new Int32Array(B.cK(this.a)))},
gcE(){return D.jb},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.ch.gX(x)?x[0]:0},
gae(){var x=this.a
return!C.ch.gX(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.ch.gX(x)?x[0]:0
else x=A.fh(this)
return x},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.Az.prototype={
ds(){return new A.Az(new Int8Array(B.cK(this.a)))},
gcE(){return D.j9},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.mT.gX(x)?x[0]:0},
gae(){var x=this.a
return!C.mT.gX(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.mT.gX(x)?x[0]:0
else x=A.fh(this)
return x},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.AB.prototype={
ds(){var x=this.b
x===$&&B.b()
return new A.AB(this.a,x)},
gcE(){return D.hr},
gd7(){return null},
t6(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oQ(x,7-d)&1}else x=0
return x},
vA(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.b()
this.b=e!==0?(x|C.d.j7(1,d))>>>0:(x&~(C.d.j7(1,d)&255))>>>0},
h(d,e){return this.t6(e)},
m(d,e,f){return this.vA(e,f)},
gca(){return this.t6(0)},
gae(){return this.t6(0)},
gaw(){return this.t6(this.a===2?0:1)},
gau(){return this.t6(this.a===2?0:2)},
gaC(){return this.t6(this.a===2?1:3)},
gfd(){return this.a===2?this.t6(0):A.fh(this)},
yv(d,e,f,g){var x,w=this
w.vA(0,d)
x=w.a
if(x===2)w.vA(1,g)
else if(x>2){w.vA(1,e)
w.vA(2,f)
w.vA(3,g)}},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
gC(d){return this.a}}
A.AC.prototype={
ds(){return new A.AC(new Uint16Array(B.cK(this.a)))},
gcE(){return D.j7},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.de.gX(x)?x[0]:0},
gae(){var x=this.a
return!C.de.gX(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.de.gX(x)?x[0]:0
else x=A.fh(this)
return x},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.AD.prototype={
ds(){var x=this.b
x===$&&B.b()
return new A.AD(this.a,x)},
gcE(){return D.hs},
gd7(){return null},
t7(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oQ(x,6-(d<<1>>>0))&3}else x=0
return x},
vB(d,e){var x,w,v
if(d>=this.a)return
x=D.aTc[d]
w=C.c.T(e)
v=this.b
v===$&&B.b()
this.b=(v&x|C.d.j7(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.t7(e)},
m(d,e,f){return this.vB(e,f)},
gca(){return this.t7(0)},
gae(){return this.t7(0)},
gaw(){return this.t7(this.a===2?0:1)},
gau(){return this.t7(this.a===2?0:2)},
gaC(){return this.t7(this.a===2?1:3)},
gfd(){return this.a===2?this.t7(0):A.fh(this)},
yv(d,e,f,g){var x,w=this
w.vB(0,d)
x=w.a
if(x===2)w.vB(1,g)
else if(x>2){w.vB(1,e)
w.vB(2,f)
w.vB(3,g)}},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
gC(d){return this.a}}
A.AE.prototype={
ds(){return new A.AE(new Uint32Array(B.cK(this.a)))},
gcE(){return D.j8},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.hX.gX(x)?x[0]:0},
gae(){var x=this.a
return!C.hX.gX(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.hX.gX(x)?x[0]:0
else x=A.fh(this)
return x},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.AF.prototype={
ds(){return new A.AF(this.a,new Uint8Array(B.cK(this.b)))},
gcE(){return D.hv},
gd7(){return null},
t8(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?C.d.oQ(x[0],4-(d<<2>>>0))&15:C.d.oQ(x[1],4-((d&1)<<2))&15}return x},
vC(d,e){var x,w,v,u
if(d>=this.a)return
x=C.d.a2(C.c.T(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.G(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.G(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.t8(e)},
m(d,e,f){return this.vC(e,f)},
gca(){return this.t8(0)},
gae(){return this.t8(0)},
gaw(){return this.t8(this.a===2?0:1)},
gau(){return this.t8(this.a===2?0:2)},
gaC(){return this.t8(this.a===2?1:3)},
gfd(){return this.a===2?this.t8(0):A.fh(this)},
yv(d,e,f,g){var x,w=this
w.vC(0,d)
x=w.a
if(x===2)w.vC(1,g)
else if(x>2){w.vC(1,e)
w.vC(2,f)
w.vC(3,g)}},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
gC(d){return this.a}}
A.vP.prototype={
arL(d,e,f,g){var x=this.a
x.$flags&2&&B.G(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
ds(){return new A.vP(new Uint8Array(B.cK(this.a)))},
gcE(){return D.cs},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.w.gX(x)?x[0]:0},
gae(){var x=this.a
return!C.w.gX(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaC(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:255
return x},
gfd(){var x=this.a
if(x.length===2)x=!C.w.gX(x)?x[0]:0
else x=A.fh(this)
return x},
gR(d){return new A.ej(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.ao5.prototype={}
A.WL.prototype={}
A.i2.prototype={
L(){return"Format."+this.b}}
A.Bq.prototype={
L(){return"FormatType."+this.b}}
A.IN.prototype={
Dk(d){var x=$.bin()
if(!x.an(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.e0(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.n();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.e0(q,q.r,q.e);q.n();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Dk(o)+"\n"):r+("\t"+j.Dk(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.e0(q,q.r,q.e);o.n();){m=o.d
r+=m+"\n"
if(!q.an(m))q.m(0,m,new A.pF(B.r(v,u),new A.wG(B.r(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.e0(m,m.r,m.e);m.n();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Dk(k)+"\n"):r+("\t"+j.Dk(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.ZE.prototype={}
A.wG.prototype={
arU(d){d.a.aQ(0,new A.auX(this))},
an(d){return this.a.an(d)},
h(d,e){var x=this.a
if(!x.an(e))x.m(0,e,new A.pF(B.r(y.S,y.r),new A.wG(B.r(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.pF.prototype={
aO8(d){d.a.aQ(0,new A.auY(this))
d.b.a.aQ(0,new A.auZ(this))},
an(d){return this.a.an(d)},
h(d,e){if(typeof e=="string")e=D.Ia.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=D.Ia.h(0,e)
if(!B.jj(e))return
if(f instanceof A.BI)this.a.m(0,e,f)
else{x=$.bin().h(0,e)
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
giU(){var x=this.a.h(0,274)
return x==null?null:x.T(0)},
siU(d){this.a.H(0,274)}}
A.pG.prototype={
L(){return"IfdValueType."+this.b}}
A.BI.prototype={}
A.ZX.prototype={
L(){return"FrameType."+this.b}}
A.iz.prototype={
gdT(){var x=this.x
return x===$?this.x=B.a([],y.g):x},
arX(d,e,f,g){var x,w,v,u=this,t=d.gcE(),s=d.go5(),r=d.a
u.a1A(g,e,t,s,r==null?null:r.gd7())
t=d.b
if(t!=null)u.b=B.Kf(t,y.N,y.u)
t=d.d
if(t!=null){s=y.N
u.d=B.Kf(t,s,s)}u.gdT().push(u)
if(!f){x=d.gdT().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.oX(A.a_M((v===$?d.x=B.a([],t):v)[w],e,!1,g))}}},
arV(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.Kf(s,y.N,y.u)
s=d.d
if(s!=null){x=y.N
t.d=B.Kf(s,x,x)}t.gdT().push(t)
if(!e&&d.gdT().length>1){w=d.gdT().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.oX(A.mt((u===$?d.x=B.a([],s):u)[v],!1,!1))}}},
arW(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdT().push(j)
if(a5>4)throw B.k(A.bkY("An Image can only have 1-4 channels."))
if(a5===3)a6=D.oD
else if(a5===4)a6=D.oC
else{x=a5===1?D.v2:D.v1
a6=x}if(a5===1)a6=D.v2
else if(a5===2)a6=D.v1
else if(a5===3){if(a6!==D.oD&&a6!==D.v0)a6=D.oD}else if(a5===4)if(a6!==D.uY&&a6!==D.oC&&a6!==D.uZ&&a6!==D.v_)a6=D.oC
j.a47(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.dv(x.gaJ(x))
v=J.hP(e,f,null)
if(h===D.hr)a9=C.c.e2(b1*a5/8)
else if(h===D.hs){x=C.c.e2(b1*a5/4)
a9=x}else{x=b1*a5
if(h===D.hv)x=C.c.e2(x/2)
else{u=D.k9w.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.giZ()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)C.w.fI(w,r,r+s,B.Eg(v,q,q+s))
if(a5===3&&a6===D.v0)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gae()
o.sae(o.gau())
o.sau(n)}else{x=a5===4
if(x&&a6===D.uZ)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gae()
m=o.gaw()
l=o.gau()
o.sae(o.gaC())
o.saw(l)
o.sau(m)
o.saC(n)}else if(x&&a6===D.v_)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gae()
m=o.gaw()
l=o.gau()
o.sae(o.gaC())
o.saw(n)
o.sau(m)
o.saC(l)}else if(x&&a6===D.uY)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gae()
m=o.gaw()
l=o.gau()
k=o.gaC()
o.sae(l)
o.saw(m)
o.sau(n)
o.saC(k)}}},
oX(d){var x=this
d.z=x.gdT().length
if(x.gdT().length===0||C.b.gab(x.gdT())!==d)x.gdT().push(d)
return d},
a47(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.k(B.c0("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.ZD(f)
this.a1A(d,e,g,i,j)},
a1A(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=C.c.e2(d*g/8)
w=new A.BL($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.e2(d/8)
w=new A.BL($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=C.c.e2(d*(g<<1>>>0)/8)
w=new A.BN($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.e2(d/4)
w=new A.BN($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?C.c.e2(d*1.5):C.c.e2(d/2)
w=new A.BO($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.e2(d/2)
w=new A.BO($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.pH(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.pH(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.BM(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.BM(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=new A.JE(new Uint32Array(d*e*g),d,e,g)
break
case 6:v.a=new A.JD(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.JB(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.JC(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=new A.Jy(new Uint16Array(d*e*g),d,e,g)
break
case 10:v.a=new A.Jz(new Float32Array(d*e*g),d,e,g)
break
case 11:v.a=new A.JA(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gdj()+", "+x.gbl()+", "+x.gcE().b+", "+x.go5()+")"},
gdj(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbl(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gcE(){var x=this.a
x=x==null?null:x.gcE()
return x==null?D.cs:x},
gjU(){var x=this.a
x=x==null?null:x.gjU()
return x==null?D.fj:x},
gnN(){var x=this.e
return x==null?this.e=new A.IN(B.r(y.N,y.P)):x},
gR(d){var x=this.a
return x.gR(x)},
y_(){var x=this.a
x=x==null?null:J.dv(x.gaJ(x))
if(x==null){x=this.a
x=x==null?null:x.gaJ(x)
if(x==null)x=C.w.gaJ(new Uint8Array(0))
x=J.dv(x)}return x},
go5(){var x=this.a
x=x==null?null:x.gd7()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gBC(){var x=this.a
return(x==null?null:x.gd7())!=null},
hE(d,e,f,g){var x=this.a
x=x==null?null:x.hE(d,e,f,g)
if(x==null)x=new A.vP(new Uint8Array(0))
return x},
cO(d,e,f){var x=this.a
x=x==null?null:x.cO(d,e,f)
return x==null?new A.f9():x},
kf(d,e){return this.cO(d,e,null)},
f0(d,e){if(d<0||d>=this.gdj()||e<0||e>=this.gbl())return new A.f9()
return this.cO(d,e,null)},
Xs(d,e,f){switch(f.a){case 0:return this.f0(C.c.T(d),C.c.T(e))
case 1:case 3:return this.alr(d,e)
case 2:return this.alq(d,e)}},
alr(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=C.c.T(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=C.c.T(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.avi(v,u)
t=e.f0(a0,x)
s=w>=e.gbl()?t:e.f0(a0,w)
r=a1>=e.gdj()?t:e.f0(a1,x)
q=a1>=e.gdj()||w>=e.gbl()?t:e.f0(a1,w)
p=t.gaC()
o=r.gaC()
n=s.gaC()
m=q.gaC()
l=d.$4(p,o,n,m)
if(e.go5()===2||e.go5()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gaC()
o=r.gaC()
n=s.gaC()
m=q.gaC()
d=t.gae()
j=r.gae()
i=s.gae()
h=q.gae()
g=A.UL(d,j,i,h,p,o,n,m,v,u,l)
d=t.gaw()
j=r.gaw()
i=s.gaw()
h=q.gaw()
f=A.UL(d,j,i,h,p,o,n,m,v,u,l)
d=t.gau()
j=r.gau()
i=s.gau()
h=q.gau()
return e.hE(g,f,A.UL(d,j,i,h,p,o,n,m,v,u,l),l)}return e.hE(d.$4(t.gae(),r.gae(),s.gae(),q.gae()),d.$4(t.gaw(),r.gaw(),s.gaw(),q.gaw()),d.$4(t.gau(),r.gau(),s.gau(),q.gau()),l)},
alq(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=C.c.T(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=C.c.T(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.avh()
r=e8.f0(f0,x)
q=r.gaC()
p=f1<0
o=!p
n=!o||w<0?r:e8.f0(f1,w)
m=w<0
l=m?r:e8.f0(f0,w)
k=m||f2>=e8.gdj()?r:e8.f0(f2,w)
j=f3>=e8.gdj()||m?r:e8.f0(f3,w)
i=n.gaC()
h=l.gaC()
g=k.gaC()
f=j.gaC()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.f0(f1,x)
a1=f2>=e8.gdj()?r:e8.f0(f2,x)
a2=f3>=e8.gdj()?r:e8.f0(f3,x)
a3=a0.gaC()
a4=a1.gaC()
a5=a2.gaC()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gbl()?r:e8.f0(f1,v)
a9=v>=e8.gbl()?r:e8.f0(f0,v)
b0=f2>=e8.gdj()||v>=e8.gbl()?r:e8.f0(f2,v)
b1=f3>=e8.gdj()||v>=e8.gbl()?r:e8.f0(f3,v)
b2=a8.gaC()
b3=a9.gaC()
b4=b0.gaC()
b5=b1.gaC()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gbl()?r:e8.f0(f1,u)
b9=u>=e8.gbl()?r:e8.f0(f0,u)
c0=f2>=e8.gdj()||u>=e8.gbl()?r:e8.f0(f2,u)
c1=f3>=e8.gdj()||u>=e8.gbl()?r:e8.f0(f3,u)
c2=b8.gaC()
c3=b9.gaC()
c4=c0.gaC()
c5=c1.gaC()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjU()!==D.lu
p=e8.a
d0=p==null?null:p.gdi()
if(d0==null)d0=0
d1=e8.gjU()===D.lt?-d0-1:0
if(e8.go5()===2||e8.go5()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aLS(B.a([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
d3=e9.$5(t,n.gae(),l.gae(),k.gae(),j.gae())
d4=e9.$5(t,n.gaw(),l.gaw(),k.gaw(),j.gaw())
d5=e9.$5(t,n.gau(),l.gau(),k.gau(),j.gau())
d6=e9.$5(t,a0.gae(),r.gae(),a1.gae(),a2.gae())
d7=e9.$5(t,a0.gaw(),r.gaw(),a1.gaw(),a2.gaw())
d8=e9.$5(t,a0.gau(),r.gau(),a1.gau(),a2.gau())
d9=e9.$5(t,a8.gae(),a9.gae(),b0.gae(),b1.gae())
e0=e9.$5(t,a8.gaw(),a9.gaw(),b0.gaw(),b1.gaw())
e1=e9.$5(t,a8.gau(),a9.gau(),b0.gau(),b1.gau())
e2=e9.$5(t,b8.gae(),b9.gae(),c0.gae(),c1.gae())
e3=e9.$5(t,b8.gaw(),b9.gaw(),c0.gaw(),c1.gaw())
e4=e9.$5(t,b8.gau(),b9.gau(),c0.gau(),c1.gau())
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
return e8.hE(e9,p,o,m)}return e8.hE(e5,e6,e7,c8)},
aLS(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gaC()
p[w]=v
if(v!==0)x=(x|C.d.l6(1,w))>>>0}u=A.brD(p,e,f)
for(w=0;w<16;++w){t=d[w].gae()
o[w]=t}s=A.bdT(A.bgl(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gaw()
o[w]=t}r=A.bdT(A.bgl(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gau()
o[w]=t}q=A.bdT(A.bgl(o,p,u,g),o,x)
if(!h)return this.hE(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.hE(s,r,q,t)},
yu(d,e,f){var x=this.a,w=x==null?null:x.gd7()
if(w!=null){x=this.a
if(x!=null)x.kQ(d,e,A.US(w,f))
return}x=this.a
if(x!=null)x.io(d,e,f.gae(),f.gaw(),f.gau(),f.gaC())},
ab3(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gcE()
x=D.IC.h(0,a3)
w=!1
if(a3===a1.gcE())if(a5===a1.go5()){v=a1.a
w=(v==null?a2:v.gd7())==null}if(w){u=A.mt(a1,!1,!1)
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
p=p==null?a2:A.ZD(p)
u=A.bdR(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.Kf(q,v,v):a2
q=u.a
n=q==null?a2:q.gd7()
q=u.a
q=q==null?a2:q.gd7()
m=q==null?a2:q.gcE()
if(m==null)m=a3
if(n!=null){l=B.r(s,s)
q=r.a
k=q==null?a2:q.cO(0,0,a2)
if(k==null)k=new A.f9()
for(q=u.a,q=q.gR(q),p=n.b>3,j=0;q.n();){i=q.gI()
h=C.c.ag(k.gly()*255)
g=C.c.ag(k.gkM()*255)
f=C.c.ag(k.glc()*255)
e=p?C.c.ag(k.gl7()*255):0
d=(C.d.a2(h,0,255)|C.d.a2(g,0,255)<<8|C.d.a2(f,0,255)<<16|C.d.a2(e,0,255)<<24)>>>0
if(l.an(d)){o=l.h(0,d)
o.toString
i.sca(o)}else{l.m(0,d,j)
i.sca(j)
a0=A.brt(k,x,m,a5,a2)
if(p)n.aY8(j,a0.gae(),a0.gaw(),a0.gau(),a0.gaC())
else n.aY7(j,a0.gae(),a0.gaw(),a0.gau());++j}k.n()}}else if(!A.bAY(r,u,x))A.bl0(r,u,x)
t=u
break}t.toString
return t},
aO6(d,e){return this.ab3(null,d,e)}}
A.i6.prototype={
gd7(){return null}}
A.Jy.prototype={
m4(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.cK(w))
return new A.Jy(w,x.a,x.b,x.c)},
gcE(){return D.hw},
gjU(){return D.lu},
gaJ(d){return C.de.gaJ(this.d)},
gm1(){return 16},
giZ(){return this.a*this.c*2},
gR(d){return A.bmy(this)},
gC(d){return this.d.byteLength},
gdi(){return 1},
hE(d,e,f,g){var x=new Uint16Array(4),w=new A.Au(x)
x[0]=A.hz(d)
x[1]=A.hz(e)
x[2]=A.hz(f)
x[3]=A.hz(g)
x=w
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xl)||f.d!==this)f=A.bmy(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x=this.c,w=this.d,v=A.hz(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
io(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hz(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=A.hz(i)
else if(x>2){v[w+1]=A.hz(g)
v[w+2]=A.hz(h)
if(x>3)v[w+3]=A.hz(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.Jz.prototype={
m4(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.cK(w))
return new A.Jz(w,x.a,x.b,x.c)},
gcE(){return D.ht},
gjU(){return D.lu},
gaJ(d){return C.fE.gaJ(this.d)},
gm1(){return 32},
gR(d){return A.bmz(this)},
gC(d){return this.d.byteLength},
gdi(){return 1},
giZ(){return this.a*this.c*4},
hE(d,e,f,g){var x=A.by9(d,e,f,g)
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xm)||f.d!==this)f=A.bmz(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=f},
io(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.G(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.JA.prototype={
m4(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.cK(w))
return new A.JA(w,x.a,x.b,x.c)},
gcE(){return D.hu},
gjU(){return D.lu},
gaJ(d){return C.hW.gaJ(this.d)},
gC(d){return this.d.byteLength},
gm1(){return 64},
gR(d){return A.bmA(this)},
gdi(){return 1},
giZ(){return this.a*this.c*8},
hE(d,e,f,g){var x=new Float64Array(4),w=new A.Aw(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xn)||f.d!==this)f=A.bmA(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=f},
io(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.G(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.JB.prototype={
m4(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.cK(w))
return new A.JB(w,x.a,x.b,x.c)},
gcE(){return D.ja},
gjU(){return D.lt},
gaJ(d){return C.mS.gaJ(this.d)},
gR(d){return A.bmB(this)},
gC(d){return this.d.byteLength},
gdi(){return 32767},
gm1(){return 16},
giZ(){return this.a*this.c*2},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int16Array(4),s=new A.Ax(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xo)||f.d!==this)f=A.bmB(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
io(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.JC.prototype={
m4(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.cK(w))
return new A.JC(w,x.a,x.b,x.c)},
gcE(){return D.jb},
gjU(){return D.lt},
gaJ(d){return C.ch.gaJ(this.d)},
gm1(){return 32},
giZ(){return this.a*this.c*4},
gR(d){return A.bmC(this)},
gC(d){return this.d.byteLength},
gdi(){return 2147483647},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int32Array(4),s=new A.Ay(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xp)||f.d!==this)f=A.bmC(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
io(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.JD.prototype={
m4(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.cK(w))
return new A.JD(w,x.a,x.b,x.c)},
gcE(){return D.j9},
gjU(){return D.lt},
gaJ(d){return C.mT.gaJ(this.d)},
giZ(){return this.a*this.c},
gR(d){return A.bmD(this)},
gC(d){return this.d.byteLength},
gdi(){return 127},
gm1(){return 8},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int8Array(4),s=new A.Az(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xq)||f.d!==this)f=A.bmD(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*(this.a*x)+d*x]=v},
io(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.BL.prototype={
aYc(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aF()
this.d=x},
m4(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cK(v))}x=w.f
x=x==null?null:x.ds()
return new A.BL(v,w.e,x,w.a,w.b,w.c)},
gcE(){return D.hr},
gjU(){return D.fj},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdi(){var x=this.f
x=x==null?null:x.gdi()
return x==null?1:x},
gaJ(d){var x=this.d
x===$&&B.b()
return C.w.gaJ(x)},
gm1(){return 1},
gR(d){return A.aCd(this)},
hE(d,e,f,g){var x=new A.AB(4,0)
x.yv(C.c.T(d),C.c.T(e),C.c.T(f),C.c.T(g))
return x},
cO(d,e,f){if(f==null||!(f instanceof A.xr)||f.f!==this)f=A.aCd(this)
f.my(d,e)
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aCd(w):x).my(d,e)
w.r.iu(0,f)},
io(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aCd(v):x).my(d,e)
x=v.r
w=x.f.c
if(w>0){x.iu(0,f)
if(w===2)x.iu(1,i)
else if(w>2){x.iu(1,g)
x.iu(2,h)
if(w>3)x.iu(3,i)}}},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
giZ(){return this.e},
gd7(){return this.f}}
A.BM.prototype={
m4(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.cK(v))
x=w.e
x=x==null?null:x.ds()
return new A.BM(v,x,w.a,w.b,w.c)},
gcE(){return D.j7},
gjU(){return D.fj},
gaJ(d){return C.de.gaJ(this.d)},
gm1(){return 16},
gdi(){var x=this.e
x=x==null?null:x.gdi()
return x==null?65535:x},
giZ(){return this.a*this.c*2},
gR(d){return A.bmE(this)},
gC(d){return this.d.byteLength},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Uint16Array(4),s=new A.AC(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xs)||f.d!==this)f=A.bmE(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
io(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gd7(){return this.e}}
A.BN.prototype={
aYd(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aF()
this.d=x},
m4(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cK(v))}x=w.f
x=x==null?null:x.ds()
return new A.BN(v,w.e,x,w.a,w.b,w.c)},
gcE(){return D.hs},
gjU(){return D.fj},
gm1(){return 2},
gaJ(d){var x=this.d
x===$&&B.b()
return C.w.gaJ(x)},
gR(d){return A.aCe(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdi(){var x=this.f
x=x==null?null:x.gdi()
return x==null?3:x},
hE(d,e,f,g){var x=new A.AD(4,0)
x.yv(C.c.T(d),C.c.T(e),C.c.T(f),C.c.T(g))
return x},
cO(d,e,f){if(f==null||!(f instanceof A.xt)||f.f!==this)f=A.aCe(this)
f.my(d,e)
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aCe(w):x).my(d,e)
w.r.iv(0,f)},
io(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aCe(v):x).my(d,e)
x=v.r
w=x.f.c
if(w>0){x.iv(0,f)
if(w===2)x.iv(1,i)
else if(w>2){x.iv(1,g)
x.iv(2,h)
if(w>3)x.iv(3,i)}}},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
giZ(){return this.e},
gd7(){return this.f}}
A.JE.prototype={
m4(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.cK(w))
return new A.JE(w,x.a,x.b,x.c)},
gcE(){return D.j8},
gjU(){return D.fj},
gaJ(d){return C.hX.gaJ(this.d)},
giZ(){return this.a*this.c*4},
gm1(){return 32},
gdi(){return 4294967295},
gR(d){return A.bmF(this)},
gC(d){return this.d.byteLength},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Uint32Array(4),s=new A.AE(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xu)||f.d!==this)f=A.bmF(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
io(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.BO.prototype={
aYe(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aF()
this.d=x},
m4(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cK(v))}x=w.f
x=x==null?null:x.ds()
return new A.BO(v,w.e,x,w.a,w.b,w.c)},
gcE(){return D.hv},
gjU(){return D.fj},
gaJ(d){var x=this.d
x===$&&B.b()
return C.w.gaJ(x)},
gR(d){return A.aCf(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdi(){var x=this.f
x=x==null?null:x.gdi()
return x==null?15:x},
gm1(){return 4},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new A.AF(4,new Uint8Array(2))
t.yv(x,w,v,u)
x=t
return x},
cO(d,e,f){if(f==null||!(f instanceof A.xv)||f.e!==this)f=A.aCf(this)
f.my(d,e)
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aCf(w):x).my(d,e)
w.r.iy(0,f)},
io(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aCf(v):x).my(d,e)
x=v.r
w=x.e.c
if(w>0){x.iy(0,f)
if(w===2)x.iy(1,i)
else if(w>2){x.iy(1,g)
x.iy(2,h)
if(w>3)x.iy(3,i)}}},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
giZ(){return this.e},
gd7(){return this.f}}
A.pH.prototype={
m4(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.cK(v))
x=w.e
x=x==null?null:x.ds()
return new A.pH(v,x,w.a,w.b,w.c)},
gcE(){return D.cs},
gjU(){return D.fj},
gaJ(d){return C.w.gaJ(this.d)},
giZ(){return this.a*this.c},
gm1(){return 8},
gR(d){return A.bmG(this)},
gC(d){return this.d.byteLength},
gdi(){var x=this.e
x=x==null?null:x.gdi()
return x==null?255:x},
hE(d,e,f,g){var x=C.c.T(C.c.a2(d,0,255)),w=C.c.T(C.c.a2(e,0,255)),v=C.c.T(C.c.a2(f,0,255)),u=C.c.T(C.c.a2(g,0,255)),t=new A.WL(new Uint8Array(4))
t.arL(x,w,v,u)
x=t
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xw)||f.d!==this)f=A.bmG(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cO(d,e,null)},
kQ(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*(this.a*x)+d*x]=v},
io(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gd7(){return this.e}}
A.BX.prototype={
L(){return"Interpolation."+this.b}}
A.xl.prototype={
ds(){var x=this
return new A.xl(x.a,x.b,x.c,x.d)},
gcE(){return D.hw},
gC(d){return this.d.c},
gd7(){return null},
gkd(){return this.a},
glF(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.hc
w=(x!=null?x:A.iw())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hz(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gae()},
sca(d){this.sae(d)},
gae(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.hc
w=(x!=null?x:A.iw())[w]}else w=0
return w},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hz(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.hc
x=(w!=null?w:A.iw())[x]}else if(w>1){x=x.d[this.c+1]
w=$.hc
x=(w!=null?w:A.iw())[x]}else x=0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hz(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=A.hz(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.hc
x=(w!=null?w:A.iw())[x]}else if(w>2){x=x.d[this.c+2]
w=$.hc
x=(w!=null?w:A.iw())[x]}else x=0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hz(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=A.hz(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.hc
x=(w!=null?w:A.iw())[x]}else if(w>3){x=x.d[this.c+3]
w=$.hc
x=(w!=null?w:A.iw())[x]}else x=1
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hz(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.hz(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
gly(){return this.gae()/1},
gkM(){return this.gaw()/1},
glc(){return this.gau()/1},
gl7(){return this.gaC()/1},
gfd(){return this.d.c===2?this.gae():A.fh(this)},
da(d){var x=this
if(x.d.c>0){x.sae(d.gae())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())}},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xl){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xm.prototype={
ds(){var x=this
return new A.xm(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcE(){return D.ht},
gkd(){return this.a},
glF(){return this.b},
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
gca(){return this.gae()},
sca(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.G(w)
w[x]=d}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+1]=d}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x=this.d,w=x.c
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
gly(){return this.gae()/1},
gkM(){return this.gaw()/1},
glc(){return this.gau()/1},
gl7(){return this.gaC()/1},
gfd(){return this.d.c===2?this.gae():A.fh(this)},
da(d){var x=this
x.sae(d.gae())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xm){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xn.prototype={
ds(){var x=this
return new A.xn(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcE(){return D.hu},
gkd(){return this.a},
glF(){return this.b},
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
gca(){return this.gae()},
sca(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.G(w)
w[x]=d}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+1]=d}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x=this.d,w=x.c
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
gly(){return this.gae()/1},
gkM(){return this.gaw()/1},
glc(){return this.gau()/1},
gl7(){return this.gaC()/1},
gfd(){return this.d.c===2?this.gae():A.fh(this)},
da(d){var x=this
x.sae(d.gae())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xn){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xo.prototype={
ds(){var x=this
return new A.xo(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcE(){return D.ja},
gkd(){return this.a},
glF(){return this.b},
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
gca(){return this.gae()},
sca(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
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
gly(){return this.gae()/32767},
gkM(){return this.gaw()/32767},
glc(){return this.gau()/32767},
gl7(){return this.gaC()/32767},
gfd(){return this.d.c===2?this.gae():A.fh(this)},
da(d){var x=this
x.sae(d.gae())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xo){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xp.prototype={
ds(){var x=this
return new A.xp(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcE(){return D.jb},
gkd(){return this.a},
glF(){return this.b},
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
gca(){return this.gae()},
sca(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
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
gly(){return this.gae()/2147483647},
gkM(){return this.gaw()/2147483647},
glc(){return this.gau()/2147483647},
gl7(){return this.gaC()/2147483647},
gfd(){return this.d.c===2?this.gae():A.fh(this)},
da(d){var x=this
x.sae(d.gae())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xp){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xq.prototype={
ds(){var x=this
return new A.xq(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcE(){return D.j9},
gkd(){return this.a},
glF(){return this.b},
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
gca(){return this.gae()},
sca(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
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
gly(){return this.gae()/127},
gkM(){return this.gaw()/127},
glc(){return this.gau()/127},
gl7(){return this.gaC()/127},
gfd(){return this.d.c===2?this.gae():A.fh(this)},
da(d){var x=this
x.sae(d.gae())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xq){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xr.prototype={
ds(){var x=this
return new A.xr(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.f.f},
gcE(){return D.hr},
gkd(){return this.a},
glF(){return this.b},
my(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+C.d.bT(x,3)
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
w.c=w.e+C.d.bT(v,3)}v=w.c
u=u.d
u===$&&B.b()
return v<u.byteLength},
FG(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
if(w>=x.length)return 0
return C.d.oQ(x[w],v)&1},
kr(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FG(d):0
else x=w.D8(this.FG(0),d)
return x},
iu(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a2(C.c.T(e),0,1)
s=D.d3H[w]
v=C.d.j7(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kr(e)},
m(d,e,f){return this.iu(e,f)},
gca(){return this.FG(0)},
sca(d){this.iu(0,d)},
gae(){return this.kr(0)},
sae(d){this.iu(0,d)},
gaw(){return this.f.c===2?this.kr(0):this.kr(1)},
saw(d){this.iu(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.kr(0):this.kr(2)},
sau(d){this.iu(this.f.c===2?0:2,d)},
gaC(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.v4(x.FG(0))
else{v=w.c
if(v===2)w=x.kr(1)
else w=v<4?w.gdi():x.kr(3)}return w},
saC(d){this.iu(this.f.c===2?1:3,d)},
gly(){return this.kr(0)/this.f.gdi()},
gkM(){return this.gaw()/this.f.gdi()},
glc(){return this.gau()/this.f.gdi()},
gl7(){return this.gaC()/this.f.gdi()},
gfd(){return this.f.c===2?this.kr(0):A.fh(this)},
da(d){var x=this,w=x.f,v=w.f
if(v!=null)x.iu(0,A.US(v,d))
else{x.iu(0,d.gae())
v=d.gaw()
w=w.c===2
x.iu(w?0:1,v)
v=d.gau()
x.iu(w?0:2,v)
v=d.gaC()
x.iu(w?1:3,v)}},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xr){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.kr(0)!==x.h(e,0))return!1
if(v>1){if(u.kr(1)!==x.h(e,1))return!1
if(v>2){if(u.kr(2)!==x.h(e,2))return!1
if(v>3)if(u.kr(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xs.prototype={
ds(){var x=this
return new A.xs(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.d.e},
gcE(){return D.j7},
gkd(){return this.a},
glF(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
ez(d){var x=this.d,w=x.e
if(w!=null)x=w.D8(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.ez(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){this.sae(d)},
gae(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.L3(x.d[this.c])
return x},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.KV(w.d[x.c])
return w},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.KQ(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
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
else w=v>3?w.d[x.c+3]:w.gdi()}else w=v.v4(w.d[x.c])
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
gly(){return this.gae()/this.d.gdi()},
gkM(){return this.gaw()/this.d.gdi()},
glc(){return this.gau()/this.d.gdi()},
gl7(){return this.gaC()/this.d.gdi()},
gfd(){return this.d.c===2?this.gae():A.fh(this)},
da(d){var x=this,w=x.d.e
if(w!=null)x.sae(A.US(w,d))
else{x.sae(d.gae())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())}},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xs){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.ez(0)!==x.h(e,0))return!1
if(v>1){if(u.ez(1)!==x.h(e,1))return!1
if(v>2){if(u.ez(2)!==x.h(e,2))return!1
if(v>3)if(u.ez(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xt.prototype={
ds(){var x=this
return new A.xt(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.f.f},
gcE(){return D.hs},
gaab(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gkd(){return this.a},
glF(){return this.b},
my(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.gaab()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+C.d.bT(v,3)
u.d=v&7},
gI(){return this},
n(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gaab()
x.d=w&7
x.c=x.e+C.d.bT(w,3)}w=x.c
v=v.d
v===$&&B.b()
return w<v.length},
FH(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
return C.d.oQ(x[w],v)&3},
ks(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FH(d):0
else x=w.D8(this.FH(0),d)
return x},
iv(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a2(C.c.T(e),0,3)
s=D.ahq[C.d.bT(w,1)]
v=C.d.j7(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ks(e)},
m(d,e,f){return this.iv(e,f)},
gca(){return this.FH(0)},
sca(d){this.iv(0,d)},
gae(){return this.ks(0)},
sae(d){this.iv(0,d)},
gaw(){return this.f.c===2?this.ks(0):this.ks(1)},
saw(d){this.iv(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.ks(0):this.ks(2)},
sau(d){this.iv(this.f.c===2?0:2,d)},
gaC(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.v4(x.FH(0))
else{v=w.c
if(v===2)w=x.ks(1)
else w=v<4?w.gdi():x.ks(3)}return w},
saC(d){this.iv(this.f.c===2?1:3,d)},
gly(){return this.ks(0)/this.f.gdi()},
gkM(){return this.gaw()/this.f.gdi()},
glc(){return this.gau()/this.f.gdi()},
gl7(){return this.gaC()/this.f.gdi()},
gfd(){return this.f.c===2?this.ks(0):A.fh(this)},
da(d){var x=this,w=x.f,v=w.f
if(v!=null)x.iv(0,A.US(v,d))
else{x.iv(0,d.gae())
v=d.gaw()
w=w.c===2
x.iv(w?0:1,v)
v=d.gau()
x.iv(w?0:2,v)
v=d.gaC()
x.iv(w?1:3,v)}},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xt){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.ks(0)!==x.h(e,0))return!1
if(v>1){if(u.ks(1)!==x.h(e,1))return!1
if(v>2){if(u.ks(2)!==x.h(e,2))return!1
if(v>3)if(u.ks(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xu.prototype={
ds(){var x=this
return new A.xu(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcE(){return D.j8},
gkd(){return this.a},
glF(){return this.b},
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
gca(){return this.gae()},
sca(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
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
gly(){return this.gae()/4294967295},
gkM(){return this.gaw()/4294967295},
glc(){return this.gau()/4294967295},
gl7(){return this.gaC()/4294967295},
gfd(){return this.d.c===2?this.gae():A.fh(this)},
da(d){var x=this
x.sae(d.gae())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xu){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xv.prototype={
ds(){var x=this
return new A.xv(x.a,x.b,x.c,x.d,x.e)},
gC(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.e.f},
gcE(){return D.hv},
gkd(){return this.a},
glF(){return this.b},
my(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.e
w=x.c*4
v=x.e
if(w===4)x=e*v+C.d.bT(d,1)
else if(w===8)x=e*v+d
else{x=e*v
x=w===16?x+(d<<1>>>0):x+C.d.bT(d*w,3)}u.c=x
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
return C.d.oQ(x[w],v)&15},
kp(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.FI(d):0
else x=w.D8(this.FI(0),d)
return x},
iy(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a2(C.c.T(e),0,15)
s=w===4?15:240
v=C.d.j7(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kp(e)},
m(d,e,f){return this.iy(e,f)},
gca(){return this.FI(0)},
sca(d){this.iy(0,d)},
gae(){return this.kp(0)},
sae(d){this.iy(0,d)},
gaw(){return this.e.c===2?this.kp(0):this.kp(1)},
saw(d){this.iy(this.e.c===2?0:1,d)},
gau(){return this.e.c===2?this.kp(0):this.kp(2)},
sau(d){this.iy(this.e.c===2?0:2,d)},
gaC(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.v4(x.FI(0))
else{v=w.c
if(v===2)w=x.kp(1)
else w=v<4?w.gdi():x.kp(3)}return w},
saC(d){this.iy(this.e.c===2?1:3,d)},
gly(){return this.kp(0)/this.e.gdi()},
gkM(){return this.gaw()/this.e.gdi()},
glc(){return this.gau()/this.e.gdi()},
gl7(){return this.gaC()/this.e.gdi()},
gfd(){return this.e.c===2?this.kp(0):A.fh(this)},
da(d){var x=this,w=x.e,v=w.f
if(v!=null)x.iy(0,A.US(v,d))
else{x.iy(0,d.gae())
v=d.gaw()
w=w.c===2
x.iy(w?0:1,v)
v=d.gau()
x.iy(w?0:2,v)
v=d.gaC()
x.iy(w?1:3,v)}},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xv){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){v=u.e.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.kp(0)!==x.h(e,0))return!1
if(v>1){if(u.kp(1)!==x.h(e,1))return!1
if(v>2){if(u.kp(2)!==x.h(e,2))return!1
if(v>3)if(u.kp(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xw.prototype={
ds(){var x=this
return new A.xw(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.d.e},
gcE(){return D.cs},
gkd(){return this.a},
glF(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
ez(d){var x=this.d,w=x.e
if(w!=null)x=w.D8(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.ez(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(C.c.a2(f,0,255))
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){var x=this.d.d,w=this.c,v=C.c.T(C.c.a2(d,0,255))
x.$flags&2&&B.G(x)
x[w]=v},
gae(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.L3(x.d[this.c])
return x},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(C.c.a2(d,0,255))
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.KV(w.d[x.c])
return w},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.a2(d,0,255))
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(C.c.a2(d,0,255))
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.KQ(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.a2(d,0,255))
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(C.c.a2(d,0,255))
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaC(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.v4(w.d[x.c])
return w},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.a2(d,0,255))
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(C.c.a2(d,0,255))
w.$flags&2&&B.G(w)
w[v+3]=x}},
gly(){return this.gae()/this.d.gdi()},
gkM(){return this.gaw()/this.d.gdi()},
glc(){return this.gau()/this.d.gdi()},
gl7(){return this.gaC()/this.d.gdi()},
gfd(){return this.d.c===2?this.gae():A.fh(this)},
da(d){var x=this,w=x.d.e
if(w!=null)x.sca(A.US(w,d))
else{x.sae(d.gae())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())}},
gR(d){return new A.ej(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xw){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.ez(0)!==x.h(e,0))return!1
if(v>1){if(u.ez(1)!==x.h(e,1))return!1
if(v>2){if(u.ez(2)!==x.h(e,2))return!1
if(v>3)if(u.ez(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.f9.prototype={
ds(){return new A.f9()},
gkd(){return 0},
glF(){return 0},
gC(d){return 0},
gcE(){return D.cs},
gd7(){return null},
h(d,e){return 0},
m(d,e,f){},
gca(){return 0},
sca(d){},
gae(){return 0},
sae(d){},
gaw(){return 0},
saw(d){},
gau(){return 0},
sau(d){},
gaC(){return 0},
saC(d){},
gly(){return 0},
gkM(){return 0},
glc(){return 0},
gl7(){return 0},
gfd(){return 0},
da(d){},
gI(){return this},
n(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.f9},
gv(d){return 0},
gR(d){return new A.ej(this)},
$icc:1,
$ica:1}
A.aWk.prototype={
ase(d,e){var x=this,w=d.a.giZ(),v=x.b,u=(d.gdj()-1)*v,t=(d.gbl()-1)*w,s=x.e
switch(e){case 2:s!==$&&B.aF()
x.e=u
x.f!==$&&B.aF()
x.f=-v
x.r!==$&&B.aF()
x.r=w
break
case 3:s!==$&&B.aF()
x.e=t+u
x.f!==$&&B.aF()
x.f=-v
x.r!==$&&B.aF()
x.r=-w
break
case 4:s!==$&&B.aF()
x.e=t
x.f!==$&&B.aF()
x.f=v
x.r!==$&&B.aF()
x.r=-w
break
case 5:s!==$&&B.aF()
x.e=0
x.f!==$&&B.aF()
x.f=w
x.r!==$&&B.aF()
x.r=v
break
case 6:s!==$&&B.aF()
x.e=t
x.f!==$&&B.aF()
x.f=-w
x.r!==$&&B.aF()
x.r=v
break
case 7:s!==$&&B.aF()
x.e=t+u
x.f!==$&&B.aF()
x.f=-w
x.r!==$&&B.aF()
x.r=-v
break
case 8:s!==$&&B.aF()
x.e=u
x.f!==$&&B.aF()
x.f=w
x.r!==$&&B.aF()
x.r=-v
break
default:s!==$&&B.aF()
x.e=0
x.f!==$&&B.aF()
x.f=v
x.r!==$&&B.aF()
x.r=w
break}}}
A.aly.prototype={
ane(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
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
A.ZM.prototype={
L(){return"FlipDirection."+this.b}}
A.a_Q.prototype={
k(d){return"ImageException: "+this.a},
$ibR:1}
A.tL.prototype={
a3(){return new A.ae8(B.a([],y._),B.akI())}}
A.ae8.prototype={
w9(d){return this.aI3(d)},
aI3(a0){var x=0,w=B.C(y.o),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$w9=B.D(function(a1,a2){if(a1===1){u.push(a2)
x=v}for(;;)switch(x){case 0:e=s.c
e.toString
e=B.b3(e,C.L,y.J)
e.toString
r=e
q=s.c.aM(y.cB).f
s.U(new A.aWQ(s))
x=2
return B.v(B.wt(C.cc,y.o),$async$w9)
case 2:v=4
p=B.a([],y.a7)
for(e=s.w,j=e.length,i=y.cU,h=0;h<e.length;e.length===j||(0,B.u)(e),++h){o=e[h]
g=$.a6.ai$.x.h(0,o).gad()
g.toString
J.dk(p,i.a(g))}x=7
return B.v(A.akL(p),$async$w9)
case 7:n=a2
p=B.b5('[\\\\/:*?"<>|]',!0,!1,!1)
m=C.e.fw(B.dK(a0.b,p," "))
p=J.cB(m)===0?"kundali":B.n(m)+" - kundali"
x=8
return B.v($.bt5().ve(null,n,C.Rk,null,p+".pdf",null,C.RR,"application/pdf",null,C.Sj,C.Sk),$async$w9)
case 8:l=a2
if(l!=null)q.LL(B.aJm(null,null,null,null,null,C.J,null,B.R(r.gagY(),null,null,null,null,null,null,null,null),null,C.pg,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
d=u.pop()
k=B.ae(d)
B.bst().$1("PDF: "+B.n(k))
q.LL(B.aJm(null,null,null,null,null,C.J,null,B.R(r.gagX(),null,null,null,null,null,null,null,null),null,C.pg,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.U(new A.aWR(s))
x=t.pop()
break
case 6:return B.A(null,w)
case 1:return B.z(u.at(-1),w)}})
return B.B($async$w9,w)},
F(d){var x,w,v,u,t,s=this,r=null,q=B.b3(d,C.L,y.J)
q.toString
x=s.ghy().ey($.ala().$1(s.a.d),y.F)
w=B.jr(x)
v=B.rs(r,B.vw(r,new A.aWS(s,d)),B.R(q.gH7(),r,r,r,r,r,r,r,r),r)
u=w==null
if(u)t=r
else{t=s.y?B.Nn(new B.pe(2,r,r,B.J(d).ax.c,r,r,r,r),20):D.Yh
t=B.arS(t,B.R(q.gHW(),r,r,r,r,r,r,r,r),new A.aWT(s,w))}if(u){if(x.gjx())q=C.iN
else q=B.R(x.gkx()!=null?q.gHz():q.gAC(),r,r,r,r,r,r,r,r)
q=B.ce(q,r,r)}else q=B.asO(new A.aWU(s,w,q),s.x,y.cg)
return B.mX(v,r,q,t,C.uT,r)},
aFH(d){var x,w,v,u,t,s,r=null
for(x=this.w,w=y.cl;x.length<d.length;)x.push(new B.bD(r,w))
w=B.a([],y.p)
for(v=B.f7(d,0,y.l),u=J.b0(v.a),v=v.b,t=new B.en(u,v);t.n();){s=t.c
s=s>=0?new B.h(v+s,u.gI()):B.a2(B.bS())
w.push(new B.aL(C.vV,new B.kq(C.kw,C.P,new B.fG(s.b,x[s.a]),r),r))}return B.mZ(B.ce(new B.cG(new B.a5(0,640,0,1/0),B.aB(w,C.o,C.h,C.j,0),r),r,r),r,D.Ww,C.a6)}}
A.aaS.prototype={
F(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.H.a(B.J(a1).c.h(0,B.am(y.x)))
a0.toString
x=B.b3(a1,C.L,y.J)
x.toString
w=new B.cW(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aQl(this)
s=this.c
s=B.OK(s.z,s.d)
r=B.eP(s,0,B.iq(9,"count",y.S),B.Z(s).c).eM(0)
x=x.gabB()
s=v.h(0,600)
s.toString
q=y.p
s=B.a([B.R(x,d,d,d,d,B.ai(s,13,C.i,1.4,d),d,d,d),C.an],q)
for(p=0;p<r.length;p=o){x=B.a([],q)
for(o=p+3,n=p;n<o;++n){m=B.a([],q)
if(n>p)m.push(C.fO)
if(n>=r.length)l=C.k0
else{l=w.cQ(r[n].a)
l=B.a([B.R(l,d,d,d,d,B.c8().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,C.U,15,C.A,$.ak?1.5499999999999998:1.4,d),d,d,d),B.bN(d,d,C.q,a0,d,d,d,1.2,d,d,d,d,d),C.bZ],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.u)(k),++i){h=k[i]
g=w.cQ(h.a)
g=B.R(g,d,d,d,d,B.c8().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,C.U,13,C.i,$.ak?1.5499999999999998:1.4,d),d,d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.b6(B.a([g,B.R(f,d,d,d,d,B.c8().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.U,13,C.i,$.ak?1.5499999999999998:1.4,d),d,d,d)],q),C.o,C.ee,C.j,0))}l=B.aB(l,C.au,C.h,C.j,0)}m.push(new B.dg(1,C.aS,l,d))
C.b.N(x,m)}s.push(new B.dg(1,C.aS,B.b6(x,C.G,C.h,C.j,0),d))}return B.aB(s,C.o,C.h,C.j,0)}}
A.W3.prototype={
F(d){var x,w,v,u,t,s=null,r=y.H.a(B.J(d).c.h(0,B.am(y.x))),q=r.c.h(0,500)
q.toString
q=new A.amL(q)
x=y.p
w=B.a([],x)
v=this.c
if(v!=null){u=q.$0()
t=r.d.h(0,500)
t.toString
C.b.N(w,B.a([B.b6(B.a([u,new B.aL(C.lc,B.R(v,s,s,s,s,B.cL(17,1.35,t),s,s,s),s),q.$0()],x),C.o,C.h,C.j,0),C.an],x))}w.push(B.bn(B.eo(new A.amK(this)),1,s))
return new B.aL(D.Wp,new A.a0t(B.aB(w,C.au,C.h,C.j,0),D.Wq,s),s)}}
A.W2.prototype={
m3(a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=y.H.a(B.J(a8).c.h(0,B.am(y.x)))
a7.toString
x=B.b3(a8,C.L,y.J)
x.toString
w=new B.cW(x)
v=$.ak
u=a7.d.h(0,500)
u.toString
t=a7.b.h(0,950)
t.toString
s=this.e
r=s.z
q=s.c
p=new A.amI(r)
o=p.$1(C.y)
n=B.CJ(o.a,p.$1(C.N).a)
p=r.a.b
m=C.b.be(C.v,p)
l=v?x.gtR()+" (\u0935\u093f.\u0938\u0902.)":x.gtR()+" (BS)"
k=B.dZ(q,!0,!1,v)
j=v?x.gtR()+" (\u0908.\u0938\u0902.)":x.gtR()+" (AD)"
i=B.dZ(q,!1,!1,v)
h=x.gKk()
g=B.j2(q,v)
f=x.gxE()
s=B.va(s.e,s.f,s.r,v)
e=x.gH3()
p=w.dS(0,p)
d=x.gC7()
a0=w.dS(0,o.b)
a1=x.gkI()
a2=w.hS(o.d)
a3=x.guF()
a4=B.n(new A.amH(v).$1(o.e))
a5=x.gCT()
a6=n.a==="Shukla"?x.gpC():x.gpB()
return B.eo(new A.amG(this,B.a([new B.h(l,k),new B.h(j,i),new B.h(h,g),new B.h(f,s),new B.h(e,p),new B.h(d,a0),new B.h(a1,a2+" \xb7 "+a3+" "+a4),new B.h(a5,a6+" "+w.rt(n.c))],y.h),new A.amF(u,a7,t),a9,m,r,u,x,t))}}
A.a0a.prototype={
gn6(){var x=this.e
return x===$?this.e=new B.cW(this.c):x},
gbB(){var x=this.f
return x===$?this.f=this.a.z:x},
gjD(){var x,w=this,v=w.r
if(v===$){x=B.bdL(w.gbB(),w.a.d,new B.ah(Date.now(),0,!1).ew())
w.r!==$&&B.a4()
w.r=x
v=x}return v},
gI3(){var x,w,v,u,t,s=this,r=s.w
if(r===$){x=B.nc(s.gjD(),s.a,!1)
w=x.gVW()
v=x.gSy()
u=x.gol()
t=x.gaa8()
s.w!==$&&B.a4()
r=s.w=new B.aft([t,v,w,u])}return r},
OJ(d){var x=this.d.h(0,d)
if(x==null)x=null
else x=J.d_(x,this.x?1:0)
B.cN(x)
return x==null?"":x},
aJm(d){return C.c.ag(C.c.q(d,360)/30)},
a1L(d){var x=C.c.ag(d*60),w=""+C.d.b3(x,60)+"\xb0"+C.e.hw(C.d.k(C.d.q(x,60)),2,"0")+"'"
return this.x?B.aZ(w):w},
a4V(d,e){return new B.Y(B.a([d,e],y.X),new A.awh(this),y.A).b4(0," \u2013 ")},
gaMZ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.y
if(h===$){x=j.c
w=x.gRH()
v=j.at9()
u=x.gAq()
t=j.aGJ()
x=x.gahc()
s=y.p
r=B.a([],s)
for(q=j.x,p=j.a,o=0;o<9;++o){n=C.aj[o]
m=j.gn6().cQ(n)
l=B.nc(j.gjD(),p,!1).aVX(n)
l=q?l.b:l.a
C.b.N(r,B.a([new A.l_(m,i),new A.k3(l,i,i)],s))}k=B.a([new B.h(w,v),new B.h(u,t),new B.h(x,new A.oL(r,i))],y.I)
j.y!==$&&B.a4()
j.y=k
h=k}return h},
gaNq(){var x,w,v,u,t,s=this,r=s.z
if(r===$){x=B.a([],y.I)
for(w=s.gayn(),v=J.da(w),w=[v.ih(w,9),v.jE(w,9)],v=s.c,u=0;u<2;++u){t=w[u]
x.push(new B.h(v.gT0(),new A.aa1(t.eM(0),null)))}s.z!==$&&B.a4()
s.z=x
r=x}return r},
gaPr(){var x,w=this,v=w.as
if(v===$){x=new A.awo(w).$0()
w.as!==$&&B.a4()
w.as=x
v=x}return v},
at9(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gbB(),g=h.aA(C.y).b,f=g.d,e=C.b.be(C.cU,f),d=g.b,a0=C.b.be(C.v,d),a1=j.a,a2=B.rh(a1).a,a3=Math.abs(C.d.b3(a2,6e7)),a4=B.brG(j.gjD(),a1),a5=new A.awa(j),a6=y.E,a7=B.a([],a6),a8=j.c,a9=a8.gxE(),b0=j.x,b1=B.va(a1.e,a1.f,a1.r,b0),b2=a8.gUC(),b3=C.c.ap(a1.w,4)
if(b0)b3=B.aZ(b3)
x=a8.gUL()
w=C.c.ap(a1.x,4)
if(b0)w=B.aZ(w)
v=a8.gaiu()
a2=a2<0?"-":"+"
a2="UTC"+a2+C.d.b3(a3,60)+":"+C.e.hw(C.d.k(C.d.q(a3,60)),2,"0")
if(b0)a2=B.aZ(a2)
u=a8.goY()
t=j.gn6()
h=t.dS(0,h.a.b)
s=a8.guP()
r=t.dS(0,d)
q=a8.grU()
d=C.V.h(0,C.b.be(C.v,d))
d.toString
d=t.cQ(d)
p=a8.gkI()
o=t.hS(f)
n=a8.guF()
m=g.e
l=""+m
b0=b0?B.aZ(l):l
a1=[new B.h(a9,b1),new B.h(b2,b3),new B.h(x,w),new B.h(v,a2),new B.h(u,h),new B.h(s,r),new B.h(q,d),new B.h(p,o+" \xb7 "+n+" "+b0),new B.h(a8.gLR(),t.cQ(C.c6[C.d.q(C.b.be(C.cU,f),9)])),new B.h(a8.gAn(),C.mn[e][m-1]),new B.h(a8.gD7(),t.X3(C.qF[e])),new B.h(a8.gJi(),t.afI(C.qx[e])),new B.h(a8.gKN(),t.aku(C.qL[e])),new B.h(a8.gUt(),t.ajl(C.qr[a0])),new B.h(a8.gWE(),t.KH(a1.gv3()))]
t=y.s
k=0
for(;k<15;++k){h=a1[k]
a7.push(B.a([h.a,h.b],t))}h=a4.a
return new A.oL(B.a([new A.nf(i,a7,i,i),new A.l_(a8.gT1(),i),new A.nf(i,B.a([B.a([a8.gJ9(),a5.$1(h[1])],t),B.a([a8.gJa(),a5.$1(h[2])],t),B.a([a8.gut(),a5.$1(h[0])],t),B.a([a8.gDo(),a5.$1(h[4])],t)],a6),i,i),new A.k3(j.OJ(h[3]),i,i)],y.p),i)},
aGJ(){var x,w,v,u=this,t=null,s=new A.awj(u),r=u.gbB(),q=r.a,p=q.b,o=C.b.be(C.v,p),n=C.c.ag(C.c.q(r.aA(C.y).b.a,360)/30),m=u.c,l=B.a([m.gAG(),m.gHo(),m.gS6(),m.grU(),m.gkI(),m.gLR(),m.gx9()],y.s)
q=B.a([s.$3(m.goY(),q,1)],y.E)
for(x=0;x<9;++x){w=C.aj[x]
q.push(s.$3(u.gn6().cQ(w),r.aA(w).b,r.aA(w).c))}r=u.gn6()
v=y.p
q=B.a([new A.nf(l,q,D.cYP,t),new A.k3(new B.dh(new B.al(C.aj,new A.awi(u),y.j),r.gXN(),y.cF).b4(0,", "),m.gaid(),t)],v)
l=u.d
if(l.gcJ(l))C.b.N(q,B.a([new A.l_(m.goY()+": "+r.dS(0,p),t),new A.k3(u.OJ("t_lagna"+o),t,t),new A.l_(m.guP()+": "+r.dS(0,C.v[n]),t),new A.k3(u.OJ("t_moon"+n),t,t)],v))
return new A.oL(q,t)},
gayn(){var x,w=this,v=w.at
if(v===$){x=new A.awc(w).$0()
w.at!==$&&B.a4()
w.at=x
v=x}return v},
aJR(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.gbB(),m=B.VI(n),l=new A.awk(p),k=new A.awm(p),j=p.c,i=j.gLH(),h=y.s,g=B.a([j.gAG(),j.gRB(),j.gRx(),j.gRz(),j.gRA(),j.gRy(),j.gKr()],h),f=y.E,e=B.a([],f)
for(x=p.gI3().a[0].gfY(),x=x.gR(x);x.n();){w=x.gI()
v=w.a
u=w.b
w=B.a([p.gn6().cQ(v)],h)
for(t=u.a,t=[t[4],t[0],t[2],t[3],t[1],t[5]],s=0;s<6;++s)w.push(k.$1(t[s]))
e.push(w)}x=j.gLI()
w=j.gRq()
h=B.a([j.gx9()],h)
for(t=p.x,r=1;r<=12;++r){q=""+r
h.push(t?B.aZ(q):q)}h.push(j.gKr())
f=B.a([],f)
for(s=0;s<7;++s){v=C.cw[s]
f.push(l.$2(p.gn6().cQ(v),B.alP(v,n)))}f.push(l.$2(j.gKr(),m))
return new A.oL(B.a([new A.l_(i,o),new A.nf(g,e,D.dIi,o),new A.k3(x,o,o),new A.l_(w,o),new A.nf(h,f,D.bVy,o)],y.p),o)},
aCX(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new A.awg(k),h=new A.awf(k),g=k.gbB(),f=B.aw7(g,k.a.gv3()),e=k.gn6()
f=new B.Y(f,e.gXN(),B.Z(f).i("Y<1,d>")).b4(0,", ")
x=k.c
w=x.gUx()
v=x.gUy()
u=h.$1(x.gAG())
t=y.E
s=B.a([],t)
for(r=0;r<9;++r){q=C.aj[r]
s.push(i.$2(e.cQ(q),g.aA(q).b.a))}g=x.gUw()
x=h.$1(x.gx9())
t=B.a([],t)
for(e=B.f7(k.gI3().a[1],0,y.i),p=J.b0(e.a),e=e.b,o=new B.en(p,e),n=k.x;o.n();){m=o.c
m=m>=0?new B.h(e+m,p.gI()):B.a2(B.bS())
l=""+(m.a+1)
if(n)l=B.aZ(l)
t.push(i.$2(l,m.b))}return new A.oL(B.a([new A.k3(f,w,j),new A.l_(v,j),new A.nf(u,s,D.xY,j),new A.l_(g,j),new A.nf(x,t,D.xY,j)],y.p),j)},
aLZ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gbB(),g=B.bfo(h,j.a.d,3,1),f=B.eP(g,0,B.iq(24,"count",y.S),B.Z(g).c).eM(0)
h=B.bfn(h)
g=new A.awn()
x=y.p
w=B.a([],x)
for(v=B.Z(f),u=v.c,v=v.i("fc<1>"),t=y.s,s=y.E,r=0;r<f.length;r+=8){q=B.a([],x)
if(r>0)q.push(C.fO)
p=B.a([],s)
for(o=new B.fc(f,r,i,v),o.oE(f,r,i,u),o=o.ih(0,8),n=o.$ti,o=new B.bE(o,o.gC(0),n.i("bE<az.E>")),n=n.i("az.E");o.n();){m=o.d
if(m==null)m=n.a(m)
l=j.gn6()
k=m.d
k.toString
p.push(B.a([l.KM(k),j.a4V(m.b,m.c)],t))}q.push(new B.dg(1,C.aS,new A.nf(i,p,D.auW,i),i))
C.b.N(w,q)}v=j.c
x=B.a([B.b6(w,C.G,C.h,C.j,0),new A.l_(v.gKj(),i)],x)
if(!new B.al(h,g,B.Z(h).i("al<1>")).gR(0).n())x.push(new A.k3(v.gX2(),i,i))
for(h=C.b.gR(h),g=new B.il(h,g);g.n();){w=h.gI().a
x.push(new A.k3(B.bsN(v,w),B.bsP(v,w),i))}return new A.oL(x,i)}}
A.oL.prototype={
F(d){return B.eo(new A.aRT(this))}}
A.l_.prototype={
F(d){var x=null,w=y.H.a(B.J(d).c.h(0,B.am(y.x))).d.h(0,500)
w.toString
return new B.aL(D.Wg,B.R(this.c,x,x,x,x,B.ai(w,15,C.A,1.4,x),x,x,x),x)}}
A.k3.prototype={
F(d){var x,w,v,u,t=null,s=this.c
if(s.length===0)return C.k0
x=y.H.a(B.J(d).c.h(0,B.am(y.x)))
x.toString
w=B.a([],y.R)
v=this.d
if(v!=null){u=x.b.h(0,950)
u.toString
w.push(B.dd(t,t,t,t,t,t,t,t,t,B.ai(u,13,C.i,1.4,t).ab7(C.cr),v+": "))}w.push(B.dd(t,t,t,t,t,t,t,t,t,t,s))
s=B.dd(w,t,t,t,t,t,t,t,t,t,t)
x=x.b.h(0,700)
x.toString
return new B.aL(C.vY,B.NZ(s,t,t,B.ai(x,13,C.i,1.4,t),t),t)}}
A.nf.prototype={
F(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=y.H.a(B.J(d).c.h(0,B.am(y.x)))
m.toString
x=new A.b3g(m)
w=y.S
v=B.r(w,y.bA)
u=this.e
w=B.f7(u==null?C.hH:u,0,w)
u=J.b0(w.a)
w=w.b
t=new B.en(u,w)
while(t.n()){s=t.c
s=s>=0?new B.h(w+s,u.gI()):B.a2(B.bS())
v.m(0,s.a,new B.mo(s.b))}w=B.a([],y.aY)
u=this.c
if(u!=null){t=m.d.h(0,500)
t.toString
w.push(x.$2(u,B.ai(t,13,C.i,1.4,n)))}for(u=B.f7(this.d,0,y.bF),t=J.b0(u.a),u=u.b,s=new B.en(t,u),r=m.b,m=m.a;s.n();){q=s.c
q=q>=0?new B.h(u+q,t.gI()):B.a2(B.bS())
p=r.h(0,700)
p.toString
p=B.c8().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(p,C.U,13,C.i,$.ak?1.5499999999999998:1.4,n)
o=(q.a&1)===0?m.h(0,200).bg(0.45):n
w.push(x.$3(q.b,p,o))}return B.bf1(n,w,v,C.Oj)}}
A.aa1.prototype={
F(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=y.p,j=B.a([],k)
for(x=this.c,w=B.Z(x),v=w.c,w=w.i("fc<1>"),u=y.x,t=y.H,s=0;s<x.length;s+=3){r=B.a([],k)
for(q=new B.fc(x,s,l,w),q.oE(x,s,l,v),q=q.ih(0,3),p=q.$ti,q=new B.bE(q,q.gC(0),p.i("bE<az.E>")),p=p.i("az.E");q.n();){o=q.d
if(o==null)o=p.a(o)
n=o.a
m=o.b
o=t.a(B.J(d).c.h(0,B.am(u))).d.h(0,500)
o.toString
r.push(new B.dg(1,C.aS,new B.aL(C.lf,B.aB(B.a([B.R(n,l,l,l,l,B.c8().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(o,C.U,13,C.i,$.ak?1.5499999999999998:1.4,l),C.bf,l,l),C.bZ,new B.p7(1,new B.kq(C.kw,C.P,new B.aW(320,320,m,l),l),l)],k),C.o,C.eQ,C.j,0),l),l))}j.push(new B.dg(1,C.aS,B.b6(r,C.o,C.h,C.j,0),l))}return B.aB(j,C.o,C.h,C.j,0)}}
A.a0t.prototype={
F(d){var x,w,v=this,u=null,t=y.H.a(B.J(d).c.h(0,B.am(y.x)))
t.toString
if(B.J(d).ax.a===C.ah)return B.bN(u,v.c,C.q,u,u,B.l8(t),u,u,u,v.d,u,u,u)
x=t.d.h(0,500)
x.toString
w=t.c.h(0,500)
w.toString
t=t.a.h(0,100).bg(0.7)
return B.f6(new B.aL(v.d,v.c,u),u,u,new A.ac8(x,w,t,u),C.R)}}
A.ac8.prototype={
b5(d,e){var x,w,v,u,t=this,s=0+e.a,r=0+e.b,q=new B.w(0,0,s,r),p=t.d
if(p!=null){$.a0()
x=B.aK()
x.r=p.gt()
d.eT(q,x)}$.a0()
w=B.aK()
w.b=C.b9
w.c=1.8
p=t.b
w.r=p.gt()
v=B.aK()
v.b=C.b9
v.c=0.7
v.r=p.gt()
d.eT(q.dz(-0.9),w)
d.eT(q.dz(-4.5),v)
p=q.dz(-6.5)
x=B.aK()
x.b=C.b9
x.c=0.5
x.r=t.c.bg(0.7).gt()
d.eT(p,x)
for(s=[new B.i(0,0).a0(0,D.kaR),new B.i(s,0).a0(0,D.kaH),new B.i(0,r).a0(0,D.kaw),new B.i(s,r).a0(0,D.kaL)],u=0;u<4;++u)t.aGF(d,s[u])},
aGF(d,e){var x,w,v,u,t,s,r
$.a0()
x=B.aK()
x.r=this.b.gt()
for(w=d.a,v=e.a,u=e.b,t=0;t<4;++t){J.aR(w.save())
w.translate(v,u)
w.rotate((t*3.141592653589793/2+0.7853981633974483)*180/3.141592653589793,0,0)
s=B.ok(D.kan,7,3.6)
r=x.cU()
w.drawOval(B.d4(s),r)
r.delete()
w.restore()}$.a0()
w=B.aK()
v=this.d
w.r=(v==null?C.e1:v).gt()
d.jn(e,2.6,w)
w=B.aK()
w.r=this.c.gt()
d.jn(e,1.6,w)},
eo(d){return!d.b.j(0,this.b)||!d.c.j(0,this.c)||!J.f(d.d,this.d)}}
A.a30.prototype={
T(d){return 4278190080},
k(d){return B.x(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.a3(e)!==B.x(this))return!1
return e instanceof A.a30},
gv(d){return this.T(0)}}
A.a37.prototype={
L(){return"PdfPageMode."+this.b}}
A.aBH.prototype={
as3(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bwJ()
r.e!==$&&B.aF()
p=r.e=new A.a39(p,new A.aBJ(r),!1,i)
x=B.a([],y.f)
w=y.N
v=y.K
u=A.xk(B.an(["/Type",D.kc8],w,v),v)
t=r.b++
s=y.s
u=new A.a36(x,r,t,0,u,p,B.a([],s),q,q,0)
t=r.c
t.D(0,u)
v=A.xk(B.an(["/Type",D.kcd],w,v),v)
x=r.b++
p=new A.a3_(u,f,r,x,0,v,p,B.a([],s),q,q,0)
t.D(0,p)
r.d!==$&&B.aF()
r.d=p},
gaQ0(){var x,w,v,u=this.as
if(u==null){x=$.bhz()
u=new B.cx(new B.ah(Date.now(),0,!1).xW())
w=J.nW(32,y.S)
for(v=0;v<32;++v)w[v]=x.xt(256)
u=this.as=new Uint8Array(B.cK(C.uW.f3(u.a0(u,w)).a))}return u},
R_(d,e){return this.aLW(d,!1)},
aLW(d,e){var x=0,w=B.C(y.o),v=this,u,t,s,r,q,p,o,n,m
var $async$R_=B.D(function(f,g){if(f===1)return B.z(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.LC(null,y.K)
n=B.aN(y.a)
m=B.a([],y.s)
for(u=v.c.gR(0),t=new B.il(u,new A.aBI()),s=o.a;t.n();){r=u.gI()
r.rn()
if(r instanceof A.a35)s.m(0,"/Info",new A.eN(r.a,r.b))
n.D(0,r)}q=new A.tM(v.gaQ0(),D.kcl,!1)
s.m(0,"/ID",A.a2Z(B.a([q,q],y.e),y.aI))
u=v.d
u===$&&B.b()
new A.a3d(o,n,p,m,null,null,0).mn(u,d)
return B.A(null,w)}})
return B.B($async$R_,w)},
Lp(d){return this.alJ(!1)},
alJ(d){var x=0,w=B.C(y.D),v,u=this
var $async$Lp=B.D(function(e,f){if(e===1)return B.z(f,w)
for(;;)switch(x){case 0:v=A.bbp(new A.aBK(u,!1),y.D)
x=1
break
case 1:return B.A(v,w)}})
return B.B($async$Lp,w)}}
A.kL.prototype={
ia(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.dA(B.be(f,32,!1,y.S))
f+=2}e.dA(new B.cx("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.ep(1)
s=e.a
r=e.b++
s.$flags&2&&B.G(s)
s[r]=10
if(!(t instanceof A.cD)&&!(t instanceof A.kL)){s=B.be(f,32,!1,v)
e.ep(f)
C.w.q_(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.ed||t instanceof A.tM||t instanceof A.kL||t instanceof A.cD)
else s=!1
if(s){e.ep(1)
s=e.a
r=e.b++
s.$flags&2&&B.G(s)
s[r]=32}}t.ia(d,e,f)}if(w)e.kJ(10)}if(f!=null)e.dA(B.be(f-2,32,!1,y.S))
e.dA(new B.cx("]"))},
aj9(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.awE(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.u)(u),++v)x.m(0,u[v],!0)
C.b.W(u)
C.b.N(u,new B.b9(x,B.l(x).i("b9<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.kL)return this.a===e.a
return!1},
gv(d){return B.h_(this.a)}}
A.VF.prototype={
f3(d){var x,w,v,u,t,s=d.length,r=C.d.b3(s+3,4),q=new Uint8Array(r*5+2)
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
return C.w.dI(q,0,v+1)}}
A.c7.prototype={
k(d){var x=null,w=new A.CM(new Uint8Array(65536))
this.ia(new A.eB(0,0,this,D.kck,B.a([],y.s),x,x,0,y.a),w,x)
return B.ot(C.w.dI(w.a,0,w.b),0,x)}}
A.xj.prototype={
ia(d,e,f){e.dA(new B.cx("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.xj)return!0
return!1},
gv(d){return 218159}}
A.a31.prototype={}
A.cD.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
ia(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.dA(B.be(f,32,!1,y.S))
e.dA(D.aSN)
w.b=0
w.c=1
if(x){e.kJ(10)
w.a=f+2
x=this.a
w.b=new B.b9(x,B.l(x).i("b9<1>")).kB(0,0,new A.aBF())}this.a.aQ(0,new A.aBG(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.dA(B.be(f,32,!1,y.S))}e.dA(D.aT3)},
an(d){return this.a.an(d)},
bV(d){var x,w,v,u,t,s
for(x=d.a,w=new B.e0(x,x.r,x.e),v=this.a;w.n();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.kL&&s instanceof A.kL){C.b.N(s.a,t.a)
s.aj9()}else if(t instanceof A.cD&&s instanceof A.cD)s.bV(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cD)return this.a===e.a
return!1},
gv(d){return B.h_(this.a)}}
A.LD.prototype={
ia(d,e,f){var x,w,v=this,u="/Filter",t=A.LC(v.a,y.K),s=t.a
if(s.an(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.cK(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,D.kc6)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.VF().f3(x)
s.m(0,u,D.kc5)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.fZ(x.length))
t.ia(d,e,f)
if(f!=null)e.kJ(10)
e.dA(new B.cx("stream\n"))
e.dA(x)
e.dA(new B.cx("\nendstream"))}}
A.eN.prototype={
ia(d,e,f){e.dA(new B.cx(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.eN)return this.a===e.a&&this.b===e.b
return!1},
gv(d){return C.d.gv(this.a)+C.d.gv(this.b)}}
A.ed.prototype={
ia(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.dA(new B.cx(s))
return}u=B.a([],y.t)
for(s=new B.cx(s),r=y.V,s=new B.bE(s,s.gC(0),r.i("bE<bI.E>")),r=r.i("bI.E");s.n();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
C.b.N(u,new B.cx(C.e.hw(C.d.lC(v,16),2,"0")))}else u.push(v)}e.dA(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.ed)return this.a===e.a
return!1},
gv(d){return C.e.gv(this.a)}}
A.fZ.prototype={
ia(d,e,f){A.bmv(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.fZ)return this.a===e.a
return!1},
gv(d){return C.c.gv(this.a)}}
A.jN.prototype={
ia(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.ep(1)
v=e.a
u=e.b++
v.$flags&2&&B.G(v)
v[u]=32}A.bmv(e,x[w])}},
mn(d,e){return this.ia(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.jN)return this.a===e.a
return!1},
gv(d){return B.h_(this.a)}}
A.a3c.prototype={
L(){return"PdfVersion."+this.b}}
A.a39.prototype={}
A.eB.prototype={
aVz(d){var x=d.b
d.dA(new B.cx(""+this.a+" "+this.b+" obj\n"))
this.D5(d)
d.dA(new B.cx("endobj\n"))
return x},
D5(d){this.c.ia(this,d,null)
d.kJ(10)}}
A.ae7.prototype={}
A.CM.prototype={
ep(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
C.w.q_(w,0,v)
this.a=w},
kJ(d){var x,w
this.ep(1)
x=this.a
w=this.b++
x.$flags&2&&B.G(x)
x[w]=d},
dA(d){var x=this,w=J.bg(d)
x.ep(w.gC(d))
C.w.q_(x.a,x.b,d)
x.b=x.b+w.gC(d)},
aWa(d){var x,w,v,u,t,s=this
if(d.length===0)s.kJ(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.cx("% "+u+"\n")
s.ep(t.gC(0))
C.w.q_(s.a,s.b,t)
s.b=s.b+t.gC(0)}}}}
A.a3a.prototype={
L(){return"PdfStringFormat."+this.b}}
A.tM.prototype={
aH1(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.ep(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.ep(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=110
break
case 13:d.ep(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.ep(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=114
break
case 9:d.ep(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.ep(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=116
break
case 8:d.ep(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.ep(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=98
break
case 12:d.ep(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.ep(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=102
break
case 40:d.ep(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.ep(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=40
break
case 41:d.ep(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.ep(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=41
break
case 92:d.ep(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.ep(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=92
break
default:d.ep(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=v}}},
a5k(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.kJ(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.ep(1)
t=d.a
s=d.b++
t.$flags&2&&B.G(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.ep(1)
t=d.a
s=d.b++
t.$flags&2&&B.G(t)
t[s]=u}d.kJ(62)
break
case 1:d.kJ(40)
this.aH1(d,e)
d.kJ(41)
break}},
ia(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a5k(e,x.a)
x.a5k(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.tM)return this.a===e.a
return!1},
gv(d){return B.h_(this.a)}}
A.LB.prototype={
L(){return"PdfCrossRefEntryType."+this.b}}
A.lv.prototype={
auH(d,e,f){var x,w,v={}
v.a=e
x=new A.aBQ(v,d)
w=f[0]
x.$2(w,this.e===D.n4?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.lv)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gv(d){return this.c}}
A.a3d.prototype={
a9d(d,e,f){var x,w,v,u,t,s
d.dA(new B.cx(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.u)(f),++w){v=f[w]
u=C.e.hw(C.d.k(v.c),10,"0")
t=C.e.hw(C.d.k(v.b),5,"0")
s=v.e===D.n4?" n ":" f "
s=new B.cx(u+" "+t+s)
d.ep(s.gC(0))
C.w.q_(d.a,d.b,s)
d.b=d.b+s.gC(0)
d.ep(1)
s=d.a
t=d.b++
s.$flags&2&&B.G(s)
s[t]=10}},
ia(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.dA(new B.cx("%PDF-"+B.n(x)+"\n"))
e.dA(D.ciS)
e.aWa("https://github.com/DavBfr/dart_pdf")
w=B.a([],y.d)
for(v=n.b,v=B.cj(v,v.r,B.l(v).c),u=v.$ti.c;v.n();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.cx(""+r+" "+q+" obj\n")
e.ep(p.gC(0))
C.w.q_(e.a,e.b,p)
e.b=e.b+p.gC(0)
t.D5(e)
t=new B.cx("endobj\n")
e.ep(t.gC(0))
C.w.q_(e.a,e.b,t)
e.b=e.b+t.gC(0)
w.push(new A.lv(s,D.n4,r,q))}n.a.a.m(0,"/Root",new A.eN(d.a,d.b))
switch(m){case 0:o=n.aFC(d,e,w)
break
case 1:o=n.aFB(d,e,w)
break
default:o=null}e.dA(new B.cx("startxref\n"+B.n(o)+"\n%%EOF\n"))},
mn(d,e){return this.ia(d,e,null)},
aFC(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
C.b.e9(f,new A.aBP())
x=Math.max(o.c,C.b.gab(f).a+1)
w=B.a([],y.d)
w.push(D.kcn)
v=e.b
e.dA(new B.cx("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.u)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a9d(e,t,w)
C.b.W(w)
t=p}w.push(q)}o.a9d(e,t,w)
e.dA(new B.cx("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.fZ(x))
u.ia(d,e,null)
e.kJ(10)
return v},
aFB(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
C.b.e9(f,new A.aBN())
x=Math.max(this.c,C.b.gab(f).a+1)
w=x+1
f.push(new A.lv(i,D.n4,x,0))
v=this.a.a
v.m(0,"/Type",D.kcb)
v.m(0,"/Size",new A.fZ(w))
u=y.t
t=B.a([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.u)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.bev(t))
n=B.a([1,Math.max(1,C.d.b3(C.d.gaN_(i)+7,8)),1],u)
v.m(0,"/W",A.bev(n))
m=C.b.fF(n,new A.aBO())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.u)(f),++p)k=f[p].auH(l,k,n)
j=e.b
new A.eB(x,0,A.bms(!0,J.dv(C.b8.gaJ(l)),!1,!1,v),d.d,B.a([],y.s),null,null,0,y.cK).aVz(e)
return j}}
A.ae9.prototype={}
A.a32.prototype={
rn(){var x,w,v
this.DY()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aYL())}}
A.a3b.prototype={
L(){return"PdfTextRenderingMode."+this.b}}
A.Fr.prototype={}
A.a33.prototype={
aNB(){this.e.dA(new B.cx("W n "))},
ai9(){var x=this.c
if(!x.gX(0)){this.e.dA(new B.cx("Q "))
this.b=x.k6(0)}},
Yr(){var x,w
this.e.dA(new B.cx("q "))
x=this.b
x===$&&B.b()
w=new B.bL(new Float64Array(16))
w.ce(x.a)
this.c.i0(new A.Fr(w))},
aQ4(d,e,f,g,h){var x=this.d,w=x.acT$,v="/I"+d.a
if(!w.an(v))w.m(0,v,d)
w=this.e
w.dA(new B.cx("q "))
switch(d.y2.a){case 0:new A.jN(B.a([g,0,0,h,e,f],y.n)).mn(x,w)
break
case 1:new A.jN(B.a([-g,0,0,h,g+e,f],y.n)).mn(x,w)
break
case 2:new A.jN(B.a([-g,0,0,-h,g+e,h+f],y.n)).mn(x,w)
break
case 3:new A.jN(B.a([g,0,0,-h,e,h+f],y.n)).mn(x,w)
break
case 4:new A.jN(B.a([0,-h,-g,0,g+e,h+f],y.n)).mn(x,w)
break
case 5:new A.jN(B.a([0,-h,g,0,e,h+f],y.n)).mn(x,w)
break
case 6:new A.jN(B.a([0,h,g,0,e,f],y.n)).mn(x,w)
break
case 7:new A.jN(B.a([0,h,-g,0,g+e,f],y.n)).mn(x,w)
break}w.dA(new B.cx(" cm "+v+" Do Q "))
x.To$=!0},
aQ5(d,e,f,g){var x=this.e
new A.jN(B.a([d,e,f,g],y.d7)).mn(this.d,x)
x.dA(new B.cx(" re "))}}
A.a3_.prototype={
rn(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.DY()
x=i.c.a
x.m(0,"/Version",new A.ed("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.eN(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.eN(w.a,w.b))
x.m(0,"/PageMode",new A.ed(D.jOH[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.b()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.u)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].ga9A().gaY9()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.LC(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.cu
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.fZ((C.c.T((u==null?D.kch:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a2Z(null,y.K)
x.m(0,"/Fields",u)}y.bJ.a(u)
s=y.K
q=A.LC(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.u)(v),++t){m=v[t]
m.ga9A()
l=m.ga9A()
k=B.an([l.gIm().gJj(),l.gIm().aWq()],o,s)
n.N(0,k)
j=m.aWq()
if(!C.b.p(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.xk(B.an(["/Font",q],o,w),w))}}}
A.aBL.prototype={}
A.a34.prototype={
L(){return"PdfImageOrientation."+this.b}}
A.LE.prototype={
gdj(){return this.y2.a>=4?this.y1:this.x1},
gbl(){return this.y2.a<4?this.y1:this.x1},
D5(d){this.aol(d)
return}}
A.a35.prototype={}
A.fE.prototype={
rn(){},
k(d){return B.x(this).k(0)+" "+this.c.k(0)}}
A.CL.prototype={
D5(d){var x=this,w=x.cx
w=A.bms(!0,C.w.dI(w.a,0,w.b),!0,x.cy,x.c.a)
w.ia(x,d,null)
d.kJ(10)}}
A.a38.prototype={
L(){return"PdfPageRotation."+this.b}}
A.LF.prototype={
rn(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.aqc()
x=q.x.d
x===$&&B.b()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.eN(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.bev(B.a([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.u)(x),++t){s=x[t]
if(!u.h(0,s).d.To$)s.y=!1}v=B.Z(x).i("al<1>")
x=B.S(new B.al(x,new A.aBM(),v),v.i("o.E"))
r=A.bmr(x)
if(w.an(p)){x=w.h(0,p)
x.toString
if(x instanceof A.kL)C.b.un(r.a,0,new B.d8(x.a,y.ci))
else if(x instanceof A.eN)C.b.i9(r.a,0,x)}r.aj9()
x=r.a
v=x.length
if(v===1)w.m(0,p,C.b.ga_(x))
else if(v!==0)w.m(0,p,r)}}
A.Rt.prototype={
rn(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.DY()
x=y.K
w=A.LC(p,x)
if(q.To$)w.a.m(0,"/ProcSet",A.a2Z(D.hMD,y.bm))
v=q.aQG$
if(v.a!==0)w.a.m(0,"/Font",A.aBD(v))
v=q.aQH$
if(v.a!==0)w.a.m(0,"/Shading",A.aBD(v))
v=q.aQI$
if(v.a!==0)w.a.m(0,"/Pattern",A.aBD(v))
v=q.acT$
if(v.a!==0)w.a.m(0,"/XObject",A.aBD(v))
v=q.x
if(v.y!=null&&!q.c.a.an("/Group")){q.c.a.m(0,"/Group",A.xk(B.an(["/Type",D.kca,"/S",D.kcg,"/CS",D.Jd,"/I",new A.xj(!1),"/K",new A.xj(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.a([],y.O)
x=A.LC(p,x)
t=v.b++
s=v.e
s===$&&B.b()
s=new A.a32(u,v,t,0,x,s,B.a([],y.s),p,p,0)
v.c.D(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.eN(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.an(o)){r=x.h(0,o)
if(r instanceof A.cD){r.bV(w)
return}}x.m(0,o,w)}}}
A.a36.prototype={
rn(){var x,w
this.DY()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.bmr(x))
w.m(0,"/Count",new A.fZ(x.length))}}
A.CN.prototype={
as4(d,e,f){this.c.a.m(0,"/Subtype",new A.ed(e))}}
A.LG.prototype={
k(d){var x=this
return B.x(x).k(0)+" "+B.n(x.a)+"x"+B.n(x.b)+" margins:"+B.n(x.e)+", "+B.n(x.c)+", "+B.n(x.f)+", "+B.n(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.LG))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gv(d){return C.e.gv(this.k(0))}}
A.hj.prototype={
k(d){return"PdfPoint("+B.n(this.a)+", "+B.n(this.b)+")"}}
A.bex.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.LH.prototype={
k(d){var x=this
return"PdfRect("+B.n(x.a)+", "+B.n(x.b)+", "+B.n(x.c)+", "+B.n(x.d)+")"},
aB(d,e){var x=this
return new A.LH(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.W8.prototype={
L(){return"BoxFit."+this.b}}
A.apu.prototype={
lJ(){var x=0,w=B.C(y.D),v,u=this
var $async$lJ=B.D(function(d,e){if(d===1)return B.z(e,w)
for(;;)switch(x){case 0:x=3
return B.v(u.FL(!1),$async$lJ)
case 3:x=4
return B.v(u.a.Lp(!1),$async$lJ)
case 4:v=e
x=1
break
case 1:return B.A(v,w)}})
return B.B($async$lJ,w)},
FL(d){return this.aGV(!1)},
aGV(a7){var x=0,w=B.C(y.o),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$FL=B.D(function(a8,a9){if(a8===1)return B.z(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.w,p=y.B,o=y.bv,n=y.ai,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.ao($.ax,m)
j.a=8
j.c=null
x=7
return B.v(j,$async$FL)
case 7:j=k.c
i=A.bCC(j.x,!1,null)
h=i.cx
g=new A.a33(new B.wV(B.be(B.blz(null),null,!1,o),n),j,h)
g.b=new A.Fr(B.ec())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.cx("0 Tr ")
h.ep(j.gC(0))
C.w.q_(h.a,h.b,j)
h.b=h.b+j.gC(0)
j=k.a
f=j.gafo()
h=j.gJh()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.W7(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.W7(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.bnZ(null,D.S0,D.klw,null,D.klt,1,null,new A.wk(D.OM),new A.wk(D.ON),D.h0C,new A.wk(D.OO),new A.wk(D.OL),12,D.Xd,D.Xf,1,!1,0,0,D.kcm,1).aPb(null,null,null,null,null,null)
a2=a1.w
a1.ab8(5)
a1.ab8(5)
a1.tM(a2*2)
a1.tM(a2*1.5)
a1.tM(a2*1.4)
a1.tM(a2*1.3)
a1.tM(a2*1.2)
a1.tM(a2*1.1)
h=a2*0.8
a1.aOV(h,D.hq)
a1.tM(h)
a3=new A.a6j()
e.toString
h=B.fl(null,null,null,q,p)
d=B.a([a3],s)
a4=new A.AN(e,g,h,r,new A.aWC()).aSF(d)
a5=k.b.$1(a4)
a6=k.aTu(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.LG(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gJh()}k.b5(a5,a4)
case 5:u.length===t||(0,B.u)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.A(null,w)}})
return B.B($async$FL,w)}}
A.hM.prototype={
L(){return"Type1Fonts."+this.b}}
A.wk.prototype={
k(d){var x=D.k7w.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.W7.prototype={
k(d){return"BoxConstraint <0, "+B.n(this.b)+"> <0, "+B.n(this.d)+">"}}
A.apV.prototype={
ges(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+C.c.ap(u,1)+")"
return"EdgeInsets("+C.c.ap(u,1)+", "+C.c.ap(v.b,1)+", "+C.c.ap(x,1)+", "+C.c.ap(v.d,1)+")"}}
A.IA.prototype={
a0(d,e){var x=this
return new A.IA(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.alw.prototype={}
A.alv.prototype={
k(d){return A.bxk(0,0)}}
A.ZK.prototype={}
A.Jv.prototype={
JK(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.apI(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.b()
u=new B.bL(new Float64Array(16))
u.ce(v.a)
v=x.a
t=x.b
s=new B.cn(new Float64Array(3))
s.eP(v,t,0)
r=u.kL(s)
s=t+x.d
q=new B.cn(new Float64Array(3))
q.eP(v,s,0)
p=u.kL(q)
x=v+x.c
v=new B.cn(new Float64Array(3))
v.eP(x,t,0)
o=u.kL(v)
v=new B.cn(new Float64Array(3))
v.eP(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.kL(v).a
q=y.n
n=B.a([s[0],x[0],t[0],v[0]],q)
m=B.a([s[1],x[1],t[1],v[1]],q)
C.b.fF(n,D.uz)
C.b.fF(m,D.uz)
C.b.fF(n,C.h_)
C.b.fF(m,C.h_)
q=a2.b
x=q.e
v=a3.d
B.wb(v)
l=x.a.get(v)
if(l==null){l=B.r(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,C.ru)
if(x==null){x=q.aNb(a3,null,null)
l.m(0,C.ru,x)}v=a2.a
t=v.c
s=v.d
q=x.gdj()
k=x.gbl()
j=A.brh(a2.c,new A.hj(q/1,k/1),new A.hj(t,s))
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
w.Yr()
w.aQ5(s,v,f,t)
w.aNB()
w.aQ4(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gdj()*a0,x.gbl()*a1)
w.ai9()}}
A.av7.prototype={
gdj(){return this.d.a>=4?this.c:this.b},
gbl(){return this.d.a<4?this.c:this.b}}
A.av6.prototype={
aNb(d,e,f){if(f==null||f>=this.f.gdj())return A.bmu(d.d,this.f)
return A.bmu(d.d,A.bru(this.f,null,null,D.dG,!1,null,f))}}
A.aDP.prototype={}
A.CH.prototype={
L(){return"PageOrientation."+this.b}}
A.a2M.prototype={
gpz(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gVV(){var x=this.a.gafo()
return x},
aTu(d,e,f){var x,w,v,u,t,s,r=this,q=r.gVV()
q.toString
x=f.b
w=x<1/0?x:A.bjk(d.b.gdj(),0,x)
x=f.d
v=x<1/0?x:A.bjk(d.b.gbl(),0,x)
x=d.b
x=A.brh(d.c,new A.hj(x.gdj(),x.gbl()),new A.hj(w,v)).b
u=x.a
x=x.b
d.a=new A.LH(0,0,u,x)
t=r.gpz().a===1/0?u+q.a+q.c:r.gpz().a
s=r.gpz().b===1/0?x+q.b+q.d:r.gpz().b
d.a=new A.LH(q.a,s-x-q.b,u,x)
return new A.hj(t,s)},
b5(d,e){var x,w,v,u,t=this,s=t.gVV()
s.toString
t.gpz()
s.ges()
t.gpz()
if(t.a.gJh()){s=t.gVV()
s.toString
x=e.b
x.Yr()
w=B.ec()
w.xS(-1.5707963267948966)
v=s.b
w.en(-t.gpz().b-s.a+v,-t.gpz().b+t.gpz().a+v-s.c,0,1)
u=w.a
s=x.e
new A.jN(B.a([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).mn(x.d,s)
s.dA(new B.cx(" cm "))
s=x.b
s===$&&B.b()
s.a.eW(w)
d.JK(e)
x.ai9()}else d.JK(e)}}
A.aBo.prototype={
gJh(){var x,w=this.b
if(w===D.kbP){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===D.kbQ){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
gafo(){var x=this.c
if(this.gJh())return new A.IA(x.d,x.a,x.b,x.c)
else return x}}
A.J5.prototype={
L(){return"FontWeight."+this.b}}
A.J4.prototype={
L(){return"FontStyle."+this.b}}
A.a64.prototype={
L(){return"TextDecorationStyle."+this.b}}
A.a63.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a63))return!1
return this.a===e.a},
gv(d){return C.d.gv(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.a([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+C.b.b4(x,", ")+"])"}}
A.aL_.prototype={
Hx(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gIm(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.bnZ(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aPb(d,e,f,g,h,i){var x=null
return this.Hx(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
ab8(d){var x=null
return this.Hx(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
tM(d){var x=null
return this.Hx(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aOV(d,e){var x=null
return this.Hx(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gIm(){var x,w=this
if(w.x!==D.hq)if(w.y!==D.hp){x=w.c
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.e
if(x==null)x=w.c
if(x==null)x=w.d
return x==null?w.f:x}else if(w.y!==D.hp){x=w.d
if(x==null)x=w.c
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.f
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.c:x}},
k(d){var x=this
return"TextStyle(color:"+x.b.k(0)+" font:"+B.n(x.gIm())+" size:"+B.n(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.n(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.n(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a6j.prototype={}
A.aWC.prototype={}
A.AN.prototype={
aSF(d){var x,w,v,u=this,t=B.fl(null,null,null,y.w,y.B)
t.N(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.u)(d),++w){v=d[w]
t.m(0,B.x(v),v)}x=u.e
return new A.AN(u.a,u.b,t,u.d,x)}}
A.BR.prototype={}
A.a6U.prototype={
JK(d){}}
var z=a.updateTypes(["t(iz)","~(d,pF)","t(fE<c7>)","j(lv,lv)","y<j>(y<j>{level:j?,windowBits:j})","~(j,BI)","iz(iz,iz)","Jv(AN)","j(p)","eZ(eZ,eB<c7>)","eN(eB<c7>)","fZ(aU)","bU<d,eN>(d,eB<c7>)"])
A.auX.prototype={
$2(d,e){var x=A.bkX(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.auY.prototype={
$2(d,e){var x=e.ds()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.auZ.prototype={
$2(d,e){var x=A.bkX(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.bbo.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.L3(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.KV(d)/t:s,n=o-v.e
p=p?u.KQ(d)/t:s
x=p-v.f
u=q>=4?u.v4(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:241}
A.avi.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:941}
A.avh.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:942}
A.bak.prototype={
$1(d){return A.brq(d,this.a.a)},
$S:z+0}
A.baK.prototype={
$1(d){var x=this.a
return d.gdj()!==x.gdj()||d.gbl()!==x.gbl()},
$S:z+0}
A.bb0.prototype={
$2(d,e){return e.gdj()*e.gbl()>d.gdj()*d.gbl()?e:d},
$S:z+6}
A.bc8.prototype={
$1(d){return d.gBC()},
$S:z+0}
A.aWQ.prototype={
$0(){return this.a.y=!0},
$S:0}
A.aWR.prototype={
$0(){return this.a.y=!1},
$S:0}
A.aWS.prototype={
$0(){return B.Jd(this.b,"/chart/"+this.a.a.d)},
$S:0}
A.aWT.prototype={
$0(){var x=this.a
return x.y?null:x.w9(this.b)},
$S:0}
A.aWU.prototype={
$2(d,e){var x,w,v=e.b,u=v==null
if(u&&e.c==null)v=C.iL
else{x=this.a
w=x.ghy()
if(u)v=B.r(y.N,y.cf)
v=x.aFH(A.bNb(this.b,w,this.c,v))}return v},
$S:943}
A.bbn.prototype={
$1(d){return new A.Jv(this.a,D.Qz)},
$S:z+7}
A.baZ.prototype={
$2(d,e){return B.Nm(B.bBL(new B.ut(B.bj1(C.b3),new B.e_(new A.bb_(d,e),null),null)),D.kkz)},
$S:944}
A.bb_.prototype={
$1(d){var x=null,w=B.J(d).ax,v=w.p2
w=v==null?w.k2:v
return B.eq(!1,C.Y,!0,x,B.hA(new B.aL(C.la,new A.W3(this.a,this.b,x),x),!0,x),C.q,w,0,x,x,x,x,x,C.bA)},
$S:945}
A.baY.prototype={
$1(d){var x,w,v,u=B.a([],y.p)
for(x=J.b0(d),w=this.a;x.n();){v=x.gI()
u.push(w.$2(v.a,v.b))}return u},
$S:946}
A.aQl.prototype={
$1(d){var x=d.ew().D(0,B.rh(this.a.c)),w=$.ak
return B.dZ(x,w,!1,w)},
$S:109}
A.amL.prototype={
$0(){var x=null
return B.bn(B.bN(x,x,C.q,this.a,x,x,x,0.8,x,x,x,x,x),1,x)},
$S:309}
A.amK.prototype={
$2(d,e){return B.pY(this.a.d,B.b_(d,null,y.bN).w.AN(new B.P(e.b,e.d)))},
$S:284}
A.amH.prototype={
$1(d){var x=""+d
return this.a?B.aZ(x):x},
$S:310}
A.amI.prototype={
$1(d){return C.b.ju(this.a.b,new A.amJ(d)).b},
$S:947}
A.amJ.prototype={
$1(d){return d.a===this.a},
$S:48}
A.amF.prototype={
$1(d){var x=null,w=this.a.bg(0.3),v=this.b.b.h(0,600)
v.toString
return B.bN(x,B.b6(B.a([B.bn(B.R(d.a,x,x,x,x,B.ai(v,13,C.i,1.4,x),x,x,x),4,x),B.bn(B.R(d.b,x,x,x,x,B.ai(this.c,15,C.A,1.4,x),x,x,x),5,x)],y.p),C.G,C.h,C.j,0),C.q,x,x,new B.c1(x,x,new B.cw(C.l,C.l,new B.aV(w,0.8,C.z,-1),C.l),x,x,x,C.a2),x,x,x,C.d6,x,x,x)},
$S:948}
A.amG.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e.b>=560,j=C.d.e2(4),i=y.p
if(k){x=B.a([],i)
for(w=m.b,v=B.Z(w).c,u=B.eP(w,0,B.iq(j,"count",y.S),v),t=u.$ti,u=new B.bE(u,u.gC(0),t.i("bE<az.E>")),s=m.c,t=t.i("az.E");u.n();){r=u.d
x.push(s.$1(r==null?t.a(r):r))}x=B.bn(B.aB(x,C.o,C.h,C.j,0),1,l)
u=B.a([],i)
for(w=B.eP(w,j,l,v),v=w.$ti,w=new B.bE(w,w.gC(0),v.i("bE<az.E>")),v=v.i("az.E");w.n();){r=w.d
u.push(s.$1(r==null?v.a(r):r))}q=B.b6(B.a([x,C.t7,B.bn(B.aB(u,C.o,C.h,C.j,0),1,l)],i),C.G,C.h,C.j,0)}else{x=B.a([],i)
for(w=m.b,v=m.c,p=0;p<8;++p)x.push(v.$1(w[p]))
q=B.aB(x,C.o,C.h,C.j,0)}x=k?360:300
w=k?360:300
v=m.e
u=m.f.b
v=m.d.ey($.al8(),y.q)===C.ex?new B.DH(v,u,!1,l):new B.Cw(v,u,!1,l)
u=m.r
t=B.R("\u0965 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0965",l,l,l,l,B.cL(17,1.35,u),C.bf,l,l)
s=m.w
o=B.R(s.gH7(),l,l,l,l,B.cL(21,1.3,u),C.bf,l,l)
n=m.a.e.b
s=n.length===0?s.grz():n
return B.mZ(new B.cG(new B.a5(0,1/0,e.d,1/0),B.aB(B.a([B.aB(B.a([t,C.an,o,B.R(s,l,l,l,l,B.cL(30,1.25,m.x),C.bf,l,l)],i),C.o,C.h,C.j,0),new B.aL(D.Wf,B.ce(new B.cG(new B.a5(0,x,0,w),v,l),l,l),l),B.aB(B.a([B.bN(l,l,C.q,u,l,l,l,1.2,l,l,l,l,l),q,C.af,B.R("\u0965 \u0936\u0941\u092d\u092e\u094d \u0965",l,l,l,l,B.ai(u,15,C.A,1.4,l),C.bf,l,l)],i),C.au,C.h,C.j,0)],i),C.au,C.ee,C.j,0),l),l,l,C.a6)},
$S:281}
A.awh.prototype={
$1(d){var x=this.a
return B.fD(d.ew().D(0,B.rh(x.a)),null,x.x)},
$S:109}
A.awo.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=this.a,e=f.a,d=B.OK(f.gbB(),e.d),a0=B.eP(d,0,B.iq(9,"count",y.S),B.Z(d).c).eM(0)
d=B.a([],y.I)
for(x=B.Z(a0),w=x.c,x=x.i("fc<1>"),v=y.p,u=f.c,t=0;t<9;t+=3){s=u.gabC()
r=B.a([],v)
for(q=new B.fc(a0,t,g,x),q.oE(a0,t,g,w),q=q.ih(0,3),p=q.$ti,q=new B.bE(q,q.gC(0),p.i("bE<az.E>")),p=p.i("az.E");q.n();){o=q.d
if(o==null)o=p.a(o)
n=f.gn6().cQ(o.a)
m=f.a4V(o.b,o.c)
l=f.gjD()
k=B.nc(l,e,!1).aax(o,!0)
j=f.x
k=j?k.b:k.a
k=B.a([new A.l_(n+" \xb7 "+m,g),new A.k3(k,g,g)],v)
for(o=B.nc(l,e,!1).aay(o,!0),n=o.length,i=0;i<o.length;o.length===n||(0,B.u)(o),++i){h=o[i]
m=h.b
m=j?m.b:m.a
l=h.a
k.push(new A.k3(m,j?l.b:l.a,g))}C.b.N(r,k)}d.push(new B.h(s,new A.oL(r,g)))}d.push(new B.h(u.gakn()+" \xb7 "+u.gKj(),f.aLZ()))
return d},
$S:313}
A.awa.prototype={
$1(d){var x=this.a.c
return d?x.gT3():x.gT2()},
$S:43}
A.awj.prototype={
$3(d,e,f){var x,w,v,u=this.a,t=u.gn6(),s=e.b,r=t.dS(0,s),q=u.a1L(e.c)
s=C.V.h(0,C.b.be(C.v,s))
s.toString
s=t.cQ(s)
x=e.d
w=t.hS(x)
u=u.x
v=""+e.e
if(u)v=B.aZ(v)
x=t.cQ(C.c6[C.d.q(C.b.be(C.cU,x),9)])
t=""+f
u=u?B.aZ(t):t
return B.a([d,r,q,s,w+" "+v,x,u],y.s)},
$S:950}
A.awi.prototype={
$1(d){return this.a.gI3().a[2].p(0,d)&&d!==C.b0&&d!==C.bx},
$S:8}
A.awc.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this.a,o=new A.awd(p),n=B.r(y.Q,y.bp)
for(x=0;x<9;++x){w=C.aj[x]
n.m(0,w,p.gbB().aA(w).b)}v=new A.awe(p,n)
u=p.gbB().a.a
t=p.c
s=p.x
p=B.a([new B.h(t.gafy(),o.$2(v.$1(C.y),n)),new B.h(t.gZC(),o.$2(v.$1(C.N),n)),new B.h(t.gW7()+" \xb7 "+B.dZ(new B.ah(Date.now(),0,!1),s,!1,s),o.$2(C.c.ag(C.c.q(u,360)/30),p.gI3().a[3]))],y.I)
for(x=0;x<15;++x){r=C.qq[x]
q=s?B.aZ(r):r
p.push(new B.h(q+" \xb7 "+B.bgz(t,r),o.$3(B.B3(r,u),n,new A.awb(r))))}return p},
$S:313}
A.awd.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q=B.a([],y.c)
for(x=e.gfY(),x=x.gR(x),w=f==null,v=this.a,u=v.gaJl();x.n();){t=x.gI()
s=t.a
t=t.b
r=w?u:f
q.push(new B.dq(s,t,C.c.q(r.$1(t.a)-d,12)+1))}return v.b===C.ex?new B.DH(d,q,!0,null):new B.Cw(d,q,!0,null)},
$2(d,e){return this.$3(d,e,null)},
$S:951}
A.awe.prototype={
$1(d){return C.c.ag(C.c.q(this.b.h(0,d).a,360)/30)},
$S:238}
A.awb.prototype={
$1(d){return B.B3(this.a,d)},
$S:161}
A.awk.prototype={
$2(d,e){var x,w,v,u=B.a([d],y.s)
for(x=this.a.x,w=1;w<=12;++w){v=e.h(0,w)
v.toString
v=""+v
u.push(x?B.aZ(v):v)}v=""+new B.b7(e,B.l(e).i("b7<2>")).kB(0,0,new A.awl())
u.push(x?B.aZ(v):v)
return u},
$S:952}
A.awl.prototype={
$2(d,e){return d+e},
$S:54}
A.awm.prototype={
$1(d){var x=C.c.ap(d/60,2)
return this.a.x?B.aZ(x):x},
$S:264}
A.awg.prototype={
$2(d,e){var x=B.oG(e),w=this.a,v=w.gn6()
return B.a([d,v.dS(0,x.b)+" "+w.a1L(x.c),v.cQ(C.c6[C.d.q(C.b.be(C.cU,x.d),9)]),v.cQ(B.aw8(e)),v.cQ(B.be5(e))],y.s)},
$S:953}
A.awf.prototype={
$1(d){var x=this.a.c
return B.a([d,x.gUu(),x.gIZ(),x.gJ_(),x.gJ0()],y.s)},
$S:954}
A.awn.prototype={
$1(d){return d.b},
$S:83}
A.aRT.prototype={
$2(d,e){return B.bdA(C.f2,new B.aW(e.b,null,B.aB(this.a.c,C.au,C.h,C.j,0),null),C.ev)},
$S:955}
A.b3g.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=B.a([],y.p)
for(x=B.f7(d,0,y.N),w=J.b0(x.a),x=x.b,v=new B.en(w,x),u=e.b,t=this.a,s=t.d,r=J.rk(u),t=t.b;v.n();){q=v.c
q=q>=0?new B.h(x+q,w.gI()):B.a2(B.bS())
p=q.a===0&&!r.j(u,s.h(0,500))?e.dm(t.h(0,950)):e
n.push(new B.aL(D.WN,B.R(q.b,o,o,o,o,p,o,o,o),o))}return new B.fJ(new B.c1(f,o,o,o,o,o,C.a2),n)},
$2(d,e){return this.$3(d,e,null)},
$S:956}
A.aBJ.prototype={
$2(d,e){return d},
$S:z+9}
A.aBI.prototype={
$1(d){return d.y},
$S:z+2}
A.aBK.prototype={
$0(){var x=0,w=B.C(y.D),v,u=this,t
var $async$$0=B.D(function(d,e){if(d===1)return B.z(e,w)
for(;;)switch(x){case 0:t=new A.CM(new Uint8Array(65536))
x=3
return B.v(u.a.R_(t,u.b),$async$$0)
case 3:v=C.w.dI(t.a,0,t.b)
x=1
break
case 1:return B.A(v,w)}})
return B.B($async$$0,w)},
$S:957}
A.aBC.prototype={
$1(d){return new A.eN(d.a,d.b)},
$S:z+10}
A.aBB.prototype={
$1(d){return new A.fZ(d)},
$S:z+11}
A.aBE.prototype={
$2(d,e){return new B.bU(d,new A.eN(e.a,e.b),y.Z)},
$S:z+12}
A.aBF.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:958}
A.aBG.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.dA(B.be(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.dA(new B.cx(d))
if(v.a!=null)if(e instanceof A.cD||e instanceof A.kL)u.kJ(10)
else u.dA(B.be(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.fZ))if(!(e instanceof A.xj))x=e instanceof A.eN
if(x)u.kJ(32)}e.ia(w.d,u,v.a)
if(v.a!=null)u.kJ(10)},
$S(){return B.l(this.b).i("~(d,cD.T)")}}
A.aBQ.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=C.d.DK(e,(d-u-1)*8)
v&2&&B.G(x,9)
x.setUint8(t,s&255);++w.a}},
$S:959}
A.aBP.prototype={
$2(d,e){return C.d.bW(d.a,e.a)},
$S:z+3}
A.aBN.prototype={
$2(d,e){return C.d.bW(d.a,e.a)},
$S:z+3}
A.aBO.prototype={
$2(d,e){return d+e},
$S:54}
A.aBM.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.fE.prototype
x.DY=x.rn
x=A.CL.prototype
x.aol=x.D5
x=A.Rt.prototype
x.aqc=x.rn
x=A.a6U.prototype
x.apI=x.JK})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_1u
x(A.a8R.prototype,"gaQe",0,1,null,["$3$level$windowBits","$1"],["acF","pe"],4,0,0)
w(A.a0a.prototype,"gaJl","aJm",8)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.F,[A.aMI,A.aoZ,A.lV,A.aTS,A.b2D,A.a8R,A.avt,A.aAO,A.ej,A.wG,A.ZE,A.pF,A.BI,A.aWk,A.aly,A.a_Q,A.a0a,A.a30,A.aBH,A.c7,A.a31,A.a39,A.ae7,A.CM,A.Fr,A.a33,A.aBL,A.LG,A.hj,A.bex,A.LH,A.apu,A.wk,A.W7,A.apV,A.alw,A.ZK,A.a6U,A.av7,A.a2M,A.aBo,A.a63,A.aL_,A.BR,A.aWC,A.AN])
u(A.b5r,A.aMI)
v(B.EV,[A.yV,A.Hm,A.mj,A.i2,A.Bq,A.pG,A.ZX,A.BX,A.ZM,A.a37,A.a3c,A.a3a,A.LB,A.a3b,A.a34,A.a38,A.W8,A.hM,A.CH,A.J5,A.J4,A.a64])
u(A.avs,A.avt)
u(A.aAN,A.aAO)
v(B.o,[A.Au,A.Av,A.Aw,A.Ax,A.Ay,A.Az,A.AB,A.AC,A.AD,A.AE,A.AF,A.vP,A.iz,A.i6,A.xl,A.xm,A.xn,A.xo,A.xp,A.xq,A.xr,A.xs,A.xt,A.xu,A.xv,A.xw,A.f9])
v(A.vP,[A.ao5,A.WL])
u(A.IN,A.wG)
v(B.rE,[A.auX,A.auY,A.auZ,A.bb0,A.aWU,A.baZ,A.amK,A.amG,A.awk,A.awl,A.awg,A.aRT,A.aBJ,A.aBE,A.aBF,A.aBG,A.aBQ,A.aBP,A.aBN,A.aBO])
v(B.kj,[A.bbo,A.avi,A.avh,A.bak,A.baK,A.bc8,A.bbn,A.bb_,A.baY,A.aQl,A.amH,A.amI,A.amJ,A.amF,A.awh,A.awa,A.awj,A.awi,A.awd,A.awe,A.awb,A.awm,A.awf,A.awn,A.b3g,A.aBI,A.aBC,A.aBB,A.aBM])
v(A.i6,[A.Jy,A.Jz,A.JA,A.JB,A.JC,A.JD,A.BL,A.BM,A.BN,A.JE,A.BO,A.pH])
u(A.tL,B.AM)
u(A.ae8,B.vV)
v(B.rD,[A.aWQ,A.aWR,A.aWS,A.aWT,A.amL,A.awo,A.awc,A.aBK])
v(B.ab,[A.aaS,A.W3,A.oL,A.l_,A.k3,A.nf,A.aa1,A.a0t])
u(A.W2,B.hZ)
u(A.ac8,B.AS)
v(A.c7,[A.kL,A.xj,A.cD,A.eN,A.ed,A.fZ,A.jN,A.tM,A.ae9])
u(A.VF,B.cz)
u(A.LD,A.cD)
u(A.eB,A.ae7)
u(A.lv,A.eN)
u(A.a3d,A.ae9)
u(A.fE,A.eB)
v(A.fE,[A.a32,A.a3_,A.CL,A.a35,A.Rt,A.a36])
u(A.CN,A.CL)
u(A.LE,A.CN)
u(A.LF,A.Rt)
u(A.IA,A.apV)
u(A.alv,A.alw)
u(A.Jv,A.a6U)
u(A.av6,A.av7)
u(A.aDP,A.av6)
u(A.a6j,A.BR)
x(A.ae7,A.a31)
x(A.ae9,A.a31)
w(A.Rt,A.aBL)})()
B.G2(b.typeUniverse,JSON.parse('{"yV":{"Q":[]},"Hm":{"Q":[]},"mj":{"Q":[]},"Au":{"cc":[],"o":["aU"],"o.E":"aU"},"Av":{"cc":[],"o":["aU"],"o.E":"aU"},"Aw":{"cc":[],"o":["aU"],"o.E":"aU"},"Ax":{"cc":[],"o":["aU"],"o.E":"aU"},"Ay":{"cc":[],"o":["aU"],"o.E":"aU"},"Az":{"cc":[],"o":["aU"],"o.E":"aU"},"AB":{"cc":[],"o":["aU"],"o.E":"aU"},"AC":{"cc":[],"o":["aU"],"o.E":"aU"},"AD":{"cc":[],"o":["aU"],"o.E":"aU"},"AE":{"cc":[],"o":["aU"],"o.E":"aU"},"AF":{"cc":[],"o":["aU"],"o.E":"aU"},"vP":{"cc":[],"o":["aU"],"o.E":"aU"},"ao5":{"cc":[],"o":["aU"],"o.E":"aU"},"WL":{"cc":[],"o":["aU"],"o.E":"aU"},"i2":{"Q":[]},"Bq":{"Q":[]},"pG":{"Q":[]},"iz":{"o":["ca"],"o.E":"ca"},"ZX":{"Q":[]},"i6":{"o":["ca"]},"Jy":{"i6":[],"o":["ca"],"o.E":"ca"},"Jz":{"i6":[],"o":["ca"],"o.E":"ca"},"JA":{"i6":[],"o":["ca"],"o.E":"ca"},"JB":{"i6":[],"o":["ca"],"o.E":"ca"},"JC":{"i6":[],"o":["ca"],"o.E":"ca"},"JD":{"i6":[],"o":["ca"],"o.E":"ca"},"BL":{"i6":[],"o":["ca"],"o.E":"ca"},"BM":{"i6":[],"o":["ca"],"o.E":"ca"},"BN":{"i6":[],"o":["ca"],"o.E":"ca"},"JE":{"i6":[],"o":["ca"],"o.E":"ca"},"BO":{"i6":[],"o":["ca"],"o.E":"ca"},"pH":{"i6":[],"o":["ca"],"o.E":"ca"},"BX":{"Q":[]},"xl":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xm":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xn":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xo":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xp":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xq":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xr":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xs":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xt":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xu":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xv":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"xw":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"f9":{"ca":[],"cc":[],"o":["aU"],"o.E":"aU"},"ZM":{"Q":[]},"a_Q":{"bR":[]},"tL":{"U":[],"c":[]},"ae8":{"a1":["tL"]},"aaS":{"ab":[],"c":[]},"W3":{"ab":[],"c":[]},"W2":{"hZ":[],"U":[],"c":[]},"oL":{"ab":[],"c":[]},"l_":{"ab":[],"c":[]},"k3":{"ab":[],"c":[]},"nf":{"ab":[],"c":[]},"aa1":{"ab":[],"c":[]},"a0t":{"ab":[],"c":[]},"ac8":{"ap":[]},"a37":{"Q":[]},"kL":{"c7":[]},"VF":{"cz":["eZ","eZ"],"cz.S":"eZ","cz.T":"eZ"},"xj":{"c7":[]},"cD":{"c7":[],"cD.T":"1"},"LD":{"cD":["c7"],"c7":[],"cD.T":"c7"},"eN":{"c7":[]},"ed":{"c7":[]},"fZ":{"c7":[]},"jN":{"c7":[]},"a3c":{"Q":[]},"tM":{"c7":[]},"a3a":{"Q":[]},"lv":{"eN":[],"c7":[]},"LB":{"Q":[]},"a3d":{"c7":[]},"a32":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"a3b":{"Q":[]},"a3_":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"LE":{"CN":[],"fE":["cD<c7>"],"eB":["cD<c7>"]},"a34":{"Q":[]},"a35":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"fE":{"eB":["1"]},"CL":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"LF":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"a38":{"Q":[]},"a36":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"CN":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"W8":{"Q":[]},"hM":{"Q":[]},"CH":{"Q":[]},"J5":{"Q":[]},"J4":{"Q":[]},"a64":{"Q":[]},"a6j":{"BR":[]},"ca":{"cc":[],"o":["aU"]},"bCw":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"bCy":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"bCE":{"fE":["cD<c7>"],"eB":["cD<c7>"]},"bCG":{"fE":["cD<c7>"],"eB":["cD<c7>"]}}'))
var y=(function rtii(){var x=B.aa
return{x:x("hS"),J:x("is"),F:x("dL<ck?>"),q:x("f1"),V:x("cx"),G:x("cc"),U:x("bo<i2,j>"),Q:x("a9"),P:x("pF"),r:x("BI"),u:x("i6"),W:x("pH"),B:x("BR"),X:x("q<ah>"),_:x("q<fT<a1<U>>>"),c:x("q<dq>"),g:x("q<iz>"),T:x("q<BR>"),R:x("q<fB>"),E:x("q<y<d>>"),m:x("q<a2M>"),k:x("q<bCw>"),O:x("q<bRk>"),Y:x("q<fE<c7>>"),f:x("q<LF>"),e:x("q<tM>"),d:x("q<lv>"),C:x("q<ca>"),h:x("q<+(d,d)>"),I:x("q<+(d,c)>"),a7:x("q<ql>"),s:x("q<d>"),aY:x("q<fJ>"),p:x("q<c>"),n:x("q<p>"),t:x("q<j>"),d7:x("q<aU>"),cl:x("bD<a1<U>>"),ai:x("wV<Fr>"),bF:x("y<d>"),L:x("y<j>"),Z:x("bU<d,eN>"),cg:x("b2<d,@>"),cF:x("dh<a9,d>"),A:x("Y<ah,d>"),bN:x("iB"),as:x("bl"),ab:x("kJ"),bJ:x("kL<c7>"),K:x("c7"),cu:x("cD<c7>"),v:x("bCy"),bS:x("a33"),az:x("LE"),z:x("eN"),bm:x("ed"),ac:x("fZ"),a:x("eB<c7>"),cK:x("eB<LD>"),M:x("fE<c7>"),cC:x("bCE"),b0:x("bCG"),aI:x("tM"),bG:x("CN"),bq:x("+(j?,j?)"),cU:x("ql"),N:x("d"),bA:x("yp"),w:x("iI"),D:x("eZ"),j:x("al<a9>"),ci:x("d8<eN>"),l:x("c"),bp:x("io"),d4:x("ao<~>"),cB:x("FN"),y:x("t"),i:x("p"),cf:x("@"),S:x("j"),H:x("hS?"),b:x("fZ?"),bv:x("Fr?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.Qz=new A.W8(0,"fill")
D.uy=new A.Hm(0,"littleEndian")
D.ow=new A.Hm(1,"bigEndian")
D.uz=new B.j1(B.bsc(),B.aa("j1<p>"))
D.kvv=new A.alv()
D.S0=new A.a30()
D.Sl=new A.a8R()
D.oC=new A.mj(0,"rgba")
D.uY=new A.mj(1,"bgra")
D.uZ=new A.mj(2,"abgr")
D.v_=new A.mj(3,"argb")
D.oD=new A.mj(4,"rgb")
D.v0=new A.mj(5,"bgr")
D.v1=new A.mj(6,"grayAlpha")
D.v2=new A.mj(7,"red")
D.W9=new A.IA(0,0,0,0)
D.Wf=new B.aj(0,16,0,16)
D.Wg=new B.aj(0,16,0,4)
D.Wp=new B.aj(12,8,12,0)
D.Wq=new B.aj(14,14,14,10)
D.Ww=new B.aj(16,16,16,96)
D.WN=new B.aj(4,3,4,3)
D.Jf=new A.hj(0,0)
D.X4=new A.ZK(D.Jf,D.Jf)
D.Xb=new A.ZM(2,"both")
D.Xd=new A.J4(0,"normal")
D.hp=new A.J4(1,"italic")
D.Xf=new A.J5(0,"normal")
D.hq=new A.J5(1,"bold")
D.fj=new A.Bq(0,"uint")
D.lt=new A.Bq(1,"int")
D.lu=new A.Bq(2,"float")
D.hr=new A.i2(0,"uint1")
D.hs=new A.i2(1,"uint2")
D.ht=new A.i2(10,"float32")
D.hu=new A.i2(11,"float64")
D.hv=new A.i2(2,"uint4")
D.cs=new A.i2(3,"uint8")
D.j7=new A.i2(4,"uint16")
D.j8=new A.i2(5,"uint32")
D.j9=new A.i2(6,"int8")
D.ja=new A.i2(7,"int16")
D.jb=new A.i2(8,"int32")
D.hw=new A.i2(9,"float16")
D.lw=new A.ZX(2,"sequence")
D.Xu=new B.bA(57857,"MaterialIcons",null,!1)
D.Yh=new B.eA(D.Xu,null,null,null,null)
D.E=new A.pG(0,"none")
D.b5=new A.pG(2,"ascii")
D.aG=new A.pG(3,"short")
D.ct=new A.pG(4,"long")
D.dm=new A.pG(5,"rational")
D.lC=new A.pG(7,"undefined")
D.dG=new A.BX(0,"nearest")
D.YW=new A.BX(1,"linear")
D.YX=new A.BX(3,"average")
D.adh=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.ahq=x([252,243,207,63],y.t)
D.alS=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.anj=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.auW=x([3,5],y.t)
D.aSN=x([60,60],y.t)
D.aT3=x([62,62],y.t)
D.aTc=x([63,207,243,252],y.t)
D.xY=x([3,5,3,3,3],y.t)
D.bkx=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.bHd=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.bVy=x([5,2,2,2,2,2,2,2,2,2,2,2,2,3],y.t)
D.ciS=x([37,194,165,194,177,195,171,10],y.t)
D.crs=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.cCu=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.cYP=x([4,4,3,4,6,4,2],y.t)
D.d3H=x([254,253,251,247,239,223,191,127],y.t)
D.d6q=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.d7w=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.dIi=x([4,3,3,3,3,3,3],y.t)
D.h0C=x([],B.aa("q<wk>"))
D.kce=new A.ed("/PDF")
D.kcf=new A.ed("/Text")
D.kc7=new A.ed("/ImageB")
D.kcc=new A.ed("/ImageC")
D.hMD=x([D.kce,D.kcf,D.kc7,D.kcc],B.aa("q<ed>"))
D.dL=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.i2S=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.jOH=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
D.ka4={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
D.Ia=new B.ag(D.ka4,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.aa("ag<d,j>"))
D.kqn=new A.hM(0,"courier")
D.kqo=new A.hM(1,"courierBold")
D.kqt=new A.hM(2,"courierBoldOblique")
D.kqu=new A.hM(3,"courierOblique")
D.OL=new A.hM(4,"helvetica")
D.OM=new A.hM(5,"helveticaBold")
D.ON=new A.hM(6,"helveticaBoldOblique")
D.OO=new A.hM(7,"helveticaOblique")
D.kqv=new A.hM(8,"times")
D.kqw=new A.hM(9,"timesBold")
D.kqp=new A.hM(10,"timesBoldItalic")
D.kqq=new A.hM(11,"timesItalic")
D.kqr=new A.hM(12,"symbol")
D.kqs=new A.hM(13,"zapfDingbats")
D.k7w=new B.bo([D.kqn,"Courier",D.kqo,"Courier-Bold",D.kqt,"Courier-BoldOblique",D.kqu,"Courier-Oblique",D.OL,"Helvetica",D.OM,"Helvetica-Bold",D.ON,"Helvetica-BoldOblique",D.OO,"Helvetica-Oblique",D.kqv,"Times-Roman",D.kqw,"Times-Bold",D.kqp,"Times-BoldItalic",D.kqq,"Times-Italic",D.kqr,"Symbol",D.kqs,"ZapfDingbats"],B.aa("bo<hM,d>"))
D.IC=new B.bo([D.hr,1,D.hs,3,D.hv,15,D.cs,255,D.j7,65535,D.j8,4294967295,D.j9,127,D.ja,32767,D.jb,2147483647,D.hw,1,D.ht,1,D.hu,1],y.U)
D.k9w=new B.bo([D.hr,1,D.hs,1,D.hv,1,D.cs,1,D.j7,2,D.j8,4,D.j9,1,D.ja,2,D.jb,4,D.hw,2,D.ht,4,D.hu,8],y.U)
D.kan=new B.i(0,-4)
D.kaw=new B.i(4.5,-4.5)
D.kaH=new B.i(-4.5,4.5)
D.kaL=new B.i(-4.5,-4.5)
D.kaR=new B.i(4.5,4.5)
D.kbO=new A.CH(0,"natural")
D.kbP=new A.CH(1,"landscape")
D.kbQ=new A.CH(2,"portrait")
D.n4=new A.LB(1,"inUse")
D.Jc=new A.a34(0,"topLeft")
D.Jd=new A.ed("/DeviceRGB")
D.kc4=new A.ed("/Page")
D.kc5=new A.ed("/ASCII85Decode")
D.kc6=new A.ed("/FlateDecode")
D.kc8=new A.ed("/Pages")
D.kc9=new A.ed("/DeviceGray")
D.kca=new A.ed("/Group")
D.kcb=new A.ed("/XRef")
D.kcd=new A.ed("/Catalog")
D.kcg=new A.ed("/Transparency")
D.kch=new A.fZ(0)
D.Je=new A.fZ(8)
D.kci=new A.LG(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.kcj=new A.a37(0,"none")
D.kvQ=new A.a38(0,"none")
D.Jg=new A.a3c(1,"pdf_1_5")
D.kck=new A.a39(null,null,!1,D.Jg)
D.kcl=new A.a3a(0,"binary")
D.kcm=new A.a3b(0,"fill")
D.kc3=new A.LB(0,"free")
D.kcn=new A.lv(0,D.kc3,0,65535)
D.ND=new B.cZ([D.hw,D.ht,D.hu],B.aa("cZ<i2>"))
D.kkz=new B.P(640,905)
D.klt=new A.a64(0,"solid")
D.klw=new A.a63(0)
D.nU=new A.yV(0,"none")
D.ku3=new A.yV(1,"partial")
D.ku4=new A.yV(2,"full")
D.ka=new A.yV(3,"finish")
D.kvs=new A.b5r(null)})();(function staticFields(){$.nC=B.cd()
$.br6=null
$.hc=null
$.bkw=B.cd()
$.bew=B.r(y.i,y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bSK","bhM",()=>B.L0(D.adh))
x($,"bSJ","bcl",()=>B.L0(D.cCu))
x($,"bSI","bv0",()=>B.L0(D.anj))
x($,"bSH","bhL",()=>B.L0(D.i2S))
x($,"bSE","bhK",()=>B.L0(D.bHd))
x($,"bSL","bhN",()=>B.L0(D.crs))
x($,"bSG","bv_",()=>B.a2s(D.alS))
x($,"bSF","buZ",()=>B.a2s(D.bkx))
x($,"bSY","bcn",()=>B.a2s(D.d6q))
x($,"bSW","bhP",()=>B.a2s(D.d7w))
x($,"bSX","bv7",()=>A.bfL($.bcn(),$.bhM(),257,286,15))
x($,"bSV","bv6",()=>A.bfL($.bhP(),$.bcl(),0,30,15))
x($,"bSU","bv5",()=>A.bfL(null,$.bv0(),0,19,7))
x($,"bVK","bin",()=>{var v=null,u="ISOSpeed"
return B.an([11,A.ac("ProcessingSoftware",D.b5,v),254,A.ac("SubfileType",D.ct,1),255,A.ac("OldSubfileType",D.ct,1),256,A.ac("ImageWidth",D.ct,1),257,A.ac("ImageLength",D.ct,1),258,A.ac("BitsPerSample",D.aG,1),259,A.ac("Compression",D.aG,1),262,A.ac("PhotometricInterpretation",D.aG,1),263,A.ac("Thresholding",D.aG,1),264,A.ac("CellWidth",D.aG,1),265,A.ac("CellLength",D.aG,1),266,A.ac("FillOrder",D.aG,1),269,A.ac("DocumentName",D.b5,v),270,A.ac("ImageDescription",D.b5,v),271,A.ac("Make",D.b5,v),272,A.ac("Model",D.b5,v),273,A.ac("StripOffsets",D.ct,v),274,A.ac("Orientation",D.aG,1),277,A.ac("SamplesPerPixel",D.aG,1),278,A.ac("RowsPerStrip",D.ct,1),279,A.ac("StripByteCounts",D.ct,1),280,A.ac("MinSampleValue",D.aG,1),281,A.ac("MaxSampleValue",D.aG,1),282,A.ac("XResolution",D.dm,1),283,A.ac("YResolution",D.dm,1),284,A.ac("PlanarConfiguration",D.aG,1),285,A.ac("PageName",D.b5,v),286,A.ac("XPosition",D.dm,1),287,A.ac("YPosition",D.dm,1),290,A.ac("GrayResponseUnit",D.aG,1),291,A.ac("GrayResponseCurve",D.E,v),292,A.ac("T4Options",D.E,v),293,A.ac("T6Options",D.E,v),296,A.ac("ResolutionUnit",D.aG,1),297,A.ac("PageNumber",D.aG,2),300,A.ac("ColorResponseUnit",D.E,v),301,A.ac("TransferFunction",D.aG,768),305,A.ac("Software",D.b5,v),306,A.ac("DateTime",D.b5,v),315,A.ac("Artist",D.b5,v),316,A.ac("HostComputer",D.b5,v),317,A.ac("Predictor",D.aG,1),318,A.ac("WhitePoint",D.dm,2),319,A.ac("PrimaryChromaticities",D.dm,6),320,A.ac("ColorMap",D.aG,v),321,A.ac("HalftoneHints",D.aG,2),322,A.ac("TileWidth",D.ct,1),323,A.ac("TileLength",D.ct,1),324,A.ac("TileOffsets",D.ct,v),325,A.ac("TileByteCounts",D.ct,v),326,A.ac("BadFaxLines",D.E,v),327,A.ac("CleanFaxData",D.E,v),328,A.ac("ConsecutiveBadFaxLines",D.E,v),332,A.ac("InkSet",D.E,v),333,A.ac("InkNames",D.E,v),334,A.ac("NumberofInks",D.E,v),336,A.ac("DotRange",D.E,v),337,A.ac("TargetPrinter",D.b5,v),338,A.ac("ExtraSamples",D.aG,v),339,A.ac("SampleFormat",D.aG,1),340,A.ac("SMinSampleValue",D.E,v),341,A.ac("SMaxSampleValue",D.E,v),342,A.ac("TransferRange",D.E,v),343,A.ac("ClipPath",D.E,v),512,A.ac("JPEGProc",D.E,v),513,A.ac("JPEGInterchangeFormat",D.E,v),514,A.ac("JPEGInterchangeFormatLength",D.E,v),529,A.ac("YCbCrCoefficients",D.dm,3),530,A.ac("YCbCrSubSampling",D.aG,1),531,A.ac("YCbCrPositioning",D.aG,1),532,A.ac("ReferenceBlackWhite",D.dm,6),700,A.ac("ApplicationNotes",D.aG,1),18246,A.ac("Rating",D.aG,1),33421,A.ac("CFARepeatPatternDim",D.E,v),33422,A.ac("CFAPattern",D.E,v),33423,A.ac("BatteryLevel",D.E,v),33432,A.ac("Copyright",D.b5,v),33434,A.ac("ExposureTime",D.dm,1),33437,A.ac("FNumber",D.dm,v),33723,A.ac("IPTC-NAA",D.ct,1),34665,A.ac("ExifOffset",D.E,v),34675,A.ac("InterColorProfile",D.E,v),34850,A.ac("ExposureProgram",D.aG,1),34852,A.ac("SpectralSensitivity",D.b5,v),34853,A.ac("GPSOffset",D.E,v),34855,A.ac(u,D.ct,1),34856,A.ac("OECF",D.E,v),34864,A.ac("SensitivityType",D.aG,1),34866,A.ac("RecommendedExposureIndex",D.ct,1),34867,A.ac(u,D.ct,1),36864,A.ac("ExifVersion",D.lC,v),36867,A.ac("DateTimeOriginal",D.b5,v),36868,A.ac("DateTimeDigitized",D.b5,v),36880,A.ac("OffsetTime",D.b5,v),36881,A.ac("OffsetTimeOriginal",D.b5,v),36882,A.ac("OffsetTimeDigitized",D.b5,v),37121,A.ac("ComponentsConfiguration",D.lC,v),37122,A.ac("CompressedBitsPerPixel",D.E,v),37377,A.ac("ShutterSpeedValue",D.E,v),37378,A.ac("ApertureValue",D.E,v),37379,A.ac("BrightnessValue",D.E,v),37380,A.ac("ExposureBiasValue",D.E,v),37381,A.ac("MaxApertureValue",D.E,v),37382,A.ac("SubjectDistance",D.E,v),37383,A.ac("MeteringMode",D.E,v),37384,A.ac("LightSource",D.E,v),37385,A.ac("Flash",D.E,v),37386,A.ac("FocalLength",D.E,v),37396,A.ac("SubjectArea",D.E,v),37500,A.ac("MakerNote",D.lC,v),37510,A.ac("UserComment",D.lC,v),37520,A.ac("SubSecTime",D.E,v),37521,A.ac("SubSecTimeOriginal",D.E,v),37522,A.ac("SubSecTimeDigitized",D.E,v),40091,A.ac("XPTitle",D.E,v),40092,A.ac("XPComment",D.E,v),40093,A.ac("XPAuthor",D.E,v),40094,A.ac("XPKeywords",D.E,v),40095,A.ac("XPSubject",D.E,v),40960,A.ac("FlashPixVersion",D.E,v),40961,A.ac("ColorSpace",D.aG,1),40962,A.ac("ExifImageWidth",D.aG,1),40963,A.ac("ExifImageLength",D.aG,1),40964,A.ac("RelatedSoundFile",D.E,v),40965,A.ac("InteroperabilityOffset",D.E,v),41483,A.ac("FlashEnergy",D.E,v),41484,A.ac("SpatialFrequencyResponse",D.E,v),41486,A.ac("FocalPlaneXResolution",D.E,v),41487,A.ac("FocalPlaneYResolution",D.E,v),41488,A.ac("FocalPlaneResolutionUnit",D.E,v),41492,A.ac("SubjectLocation",D.E,v),41493,A.ac("ExposureIndex",D.E,v),41495,A.ac("SensingMethod",D.E,v),41728,A.ac("FileSource",D.E,v),41729,A.ac("SceneType",D.E,v),41730,A.ac("CVAPattern",D.E,v),41985,A.ac("CustomRendered",D.E,v),41986,A.ac("ExposureMode",D.E,v),41987,A.ac("WhiteBalance",D.E,v),41988,A.ac("DigitalZoomRatio",D.E,v),41989,A.ac("FocalLengthIn35mmFilm",D.E,v),41990,A.ac("SceneCaptureType",D.E,v),41991,A.ac("GainControl",D.E,v),41992,A.ac("Contrast",D.E,v),41993,A.ac("Saturation",D.E,v),41994,A.ac("Sharpness",D.E,v),41995,A.ac("DeviceSettingDescription",D.E,v),41996,A.ac("SubjectDistanceRange",D.E,v),42016,A.ac("ImageUniqueID",D.E,v),42032,A.ac("CameraOwnerName",D.b5,v),42033,A.ac("BodySerialNumber",D.b5,v),42034,A.ac("LensSpecification",D.E,v),42035,A.ac("LensMake",D.b5,v),42036,A.ac("LensModel",D.b5,v),42037,A.ac("LensSerialNumber",D.b5,v),42240,A.ac("Gamma",D.dm,1),50341,A.ac("PrintIM",D.E,v),59932,A.ac("Padding",D.E,v),59933,A.ac("OffsetSchema",D.E,v),65e3,A.ac("OwnerName",D.b5,v),65001,A.ac("SerialNumber",D.b5,v)],y.S,B.aa("ZE"))})
x($,"bTh","bhS",()=>B.aA9(1))
x($,"bTi","bvn",()=>A.bFz(C.fE.gaJ($.bhS())))
x($,"bRl","bhy",()=>B.be(4096,null,!1,B.aa("d?")))
w($,"bVG","bwJ",()=>D.Sl.gaQe())})()};
(a=>{a["cNK2UVQO8EDksrEdT/ylHXEauCQ="]=a.current})($__dart_deferred_initializers__);