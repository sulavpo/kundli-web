((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={aNy:function aNy(d){this.a=d},aHp:function aHp(){},aWZ:function aWZ(d){this.a=d},
bk7(d,e,f,g,h,i){var x=A.b2K(),w=A.b2K(),v=A.b2K(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.akG(d,h,x,w,v,u,t,s)
x.aw8(g,e,f,i)
x.apo(D.jw)
return x},
b6J(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
b2K(){return new A.aMZ()},
brz(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.brA(r,s)
v&2&&B.w(d)
d[t]=r}},
brA(d,e){var x,w=0
do{x=A.jo(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.jo(w,1)},
bbu(d){return d<256?$.b4D()[d]:$.b4D()[256+A.jo(d,7)]},
b2W(d,e,f,g,h){return new A.aUa(d,e,f,g,h)},
jo(d,e){if(d>=0)return C.d.BO(d,e)
else return C.d.BO(d,e)+C.d.kC(2,(~e>>>0)+65536&65535)},
Cl:function Cl(d,e){this.a=d
this.b=e},
akG:function akG(d,e,f,g,h,i,j,k){var _=this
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
_.a6=_.a9=_.X=_.U=_.v=_.b9=_.bj=_.y2=_.y1=_.xr=$},
kU:function kU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aMZ:function aMZ(){this.c=this.b=this.a=$},
aUa:function aUa(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a5j:function a5j(){},
SQ:function SQ(d,e){this.a=d
this.b=e},
b1j(d,e,f,g){var x,w,v,u,t=new A.aqk(e)
if(g==null)g=0
B.dN(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.ct(d))
u=J.hf(C.t.gaF(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
aqk:function aqk(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
aql:function aql(){},
bns(d,e){var x=e==null?32768:e
return new A.avm(new Uint8Array(x),d)},
avm:function avm(d,e){this.b=0
this.c=d
this.a=e},
avn:function avn(){},
a8a:function a8a(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dQ:function dQ(d){this.a=-1
this.b=d},
mw:function mw(d,e){this.a=d
this.b=e},
yt:function yt(d){this.a=d},
bjo(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.yu(x)},
yu:function yu(d){this.a=d},
yv:function yv(d){this.a=d},
yw:function yw(d){this.a=d},
yx:function yx(d){this.a=d},
yy:function yy(d){this.a=d},
yA:function yA(d,e){this.a=d
this.b=e},
yB:function yB(d){this.a=d},
yC:function yC(d,e){this.a=d
this.b=e},
yD:function yD(d){this.a=d},
yE:function yE(d,e){this.a=d
this.b=e},
u6:function u6(d){this.a=d},
ajL:function ajL(d){this.a=d},
Ti:function Ti(d){this.a=d},
DD(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=D.GL.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+C.d.bH(B.bp(d),1)
case 7:return d*10922+C.d.bH(B.bp(d),1)
case 8:return d*715827882+C.d.bH(B.bp(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bH(B.bp(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+C.d.bH(B.bp(d),1)
case 7:return d*2184+C.d.bH(B.bp(d),1)
case 8:return d*143165576+C.d.bH(B.bp(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bH(B.bp(d),6)
case 2:return C.d.bH(B.bp(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return C.d.bH(B.bp(d),1)
case 7:return d*128+C.d.bH(B.bp(d),1)
case 8:return d*8421504+C.d.bH(B.bp(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bH(B.bp(d),14)
case 2:return C.d.bH(B.bp(d),12)
case 3:return C.d.bH(B.bp(d),8)
case 4:return d
case 5:return d*65537
case 6:return C.d.bH(B.bp(d),9)
case 7:return C.d.bH(B.bp(d),1)
case 8:return d*32768+C.d.bH(B.bp(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bH(B.bp(d),30)
case 2:return C.d.bH(B.bp(d),28)
case 3:return C.d.bH(B.bp(d),24)
case 4:return C.d.bH(B.bp(d),16)
case 5:return d
case 6:return C.d.bH(B.bp(d),25)
case 7:return C.d.bH(B.bp(d),17)
case 8:return C.d.bH(B.bp(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bH(B.bp(d),5)
case 2:return d<=0?0:C.d.bH(B.bp(d),3)
case 3:return d<=0?0:d*2+C.d.bH(B.bp(d),6)
case 4:return d<=0?0:d*516+C.d.bH(B.bp(d),5)
case 5:return d<=0?0:d*33818640+C.d.bH(B.bp(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+C.d.bH(B.bp(d),6)
case 8:return d<0?d*16777216:d*16909320+C.d.bH(B.bp(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bH(B.bp(d),13)
case 2:return d<=0?0:C.d.bH(B.bp(d),11)
case 3:return d<=0?0:C.d.bH(B.bp(d),7)
case 4:return d<=0?0:d*2+C.d.bH(B.bp(d),14)
case 5:return d<=0?0:d*131076+C.d.bH(B.bp(d),13)
case 6:return C.d.bH(B.bp(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+C.d.bH(B.bp(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bH(B.bp(d),29)
case 2:return d<=0?0:C.d.bH(B.bp(d),27)
case 3:return d<=0?0:C.d.bH(B.bp(d),23)
case 4:return d<=0?0:C.d.bH(B.bp(d),15)
case 5:return d<=0?0:d*2+C.d.bH(B.bp(d),30)
case 6:return C.d.bH(B.bp(d),24)
case 7:return C.d.bH(B.bp(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return C.b.S(C.b.a1(d,0,1)*3)
case 2:return C.b.S(C.b.a1(d,0,1)*15)
case 3:return C.b.S(C.b.a1(d,0,1)*255)
case 4:return C.b.S(C.b.a1(d,0,1)*65535)
case 5:return C.b.S(C.b.a1(d,0,1)*4294967295)
case 6:return C.b.S(d<0?C.b.a1(d,-1,1)*128:C.b.a1(d,-1,1)*127)
case 7:return C.b.S(d<0?C.b.a1(d,-1,1)*32768:C.b.a1(d,-1,1)*32767)
case 8:return C.b.S(d<0?C.b.a1(d,-1,1)*2147483648:C.b.a1(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
hM:function hM(d,e){this.a=d
this.b=e},
G9:function G9(d,e){this.a=d
this.b=e},
Wa(d){var x,w=new A.FT(B.q(y.N,y.P))
w.am1(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.ct(x))
return w},
FT:function FT(d){this.b=null
this.a=d},
a5(d,e,f){return new A.Wb(d,e)},
Wb:function Wb(d,e){this.a=d
this.b=e},
uR:function uR(d){this.a=d},
apQ:function apQ(d){this.a=d},
b7G(d){var x=new A.on(B.q(y.S,y.r),new A.uR(B.q(y.N,y.P)))
x.aH3(d)
return x},
on:function on(d,e){this.a=d
this.b=e},
apR:function apR(d){this.a=d},
apS:function apS(d){this.a=d},
qG:function qG(d,e){this.a=d
this.b=e},
zx:function zx(){},
Rv(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gcH()
if(k==null||k===d)return e.gbR()
x=C.b.S(e.gbR())
w=k.gcT()
v=k.IE(x)/w
u=k.b
t=u>=3
s=t?k.Ix(x)/w:v
r=t?k.Is(x)/w:v
q=u>=4?k.tL(x)/w:1
p=new A.aZZ(d,d.gcT(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.e(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
aZZ:function aZZ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b1c(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.hP(null,null,null,d,k,h,g,0)
x.gdu().push(x)
x.a_y(n,i,e,f,j,l,m,D.ce,!1)
return x},
Xi(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.Wa(w)
w=new A.hP(x,x,w,x,d.r,d.w,d.y,d.z)
w.am4(d,e,f,g)
return w},
ln(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.lm(f)
x=d.e
x=x==null?w:A.Wa(x)
v=new A.hP(v,w,x,w,d.r,d.w,d.y,d.z)
v.am2(d,e,f)
return v},
b1e(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&C.d.kC(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
b7K(d,e,f){var x,w=d.jB(0,0)
for(x=e.a,x=x.gT(x);x.q();){A.bdL(w,f,null,null,x.gN())
w.q()}},
bm6(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gcH()
if(!(f instanceof A.oo)||!(e instanceof A.oo)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.b1c(g,g,D.ce,0,D.kS,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.W
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.w(t)
t[s]=s}r=e.c
q=A.b1c(g,g,D.ce,0,D.kS,1,g,0,r,g,x,!1)
A.b7K(w,q,a2)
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
v&2&&B.w(n)
n[l]=u
n[l+1]=p[j+1]
n[l+2]=p[j+2]
n[l+3]=p[j+3]}return!0}for(v=n.$flags|0,s=0,l=0;s<m;++s){k=o[s]
if(k>=x)return!1
j=k*r
for(i=0;i<r;++i,l=h){h=l+1
u=p[j+i]
v&2&&B.w(n)
n[l]=u}}return!0},
ao5:function ao5(d,e){this.a=d
this.b=e},
hP:function hP(d,e,f,g,h,i,j,k){var _=this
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
aqb:function aqb(d,e){this.a=d
this.b=e},
aqa:function aqa(){},
hv:function hv(){},
Gx:function Gx(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Gy:function Gy(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Gz:function Gz(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
GA:function GA(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
GB:function GB(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
GC:function GC(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
zz:function zz(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
zA:function zA(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
zB:function zB(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
GD:function GD(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
zC:function zC(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
oo:function oo(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
GP:function GP(d,e){this.a=d
this.b=e},
b99(d){return new A.vy(-1,0,-d.c,d)},
vy:function vy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9a(d){return new A.vz(-1,0,-d.c,d)},
vz:function vz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9b(d){return new A.vA(-1,0,-d.c,d)},
vA:function vA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9c(d){return new A.vB(-1,0,-d.c,d)},
vB:function vB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9d(d){return new A.vC(-1,0,-d.c,d)},
vC:function vC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9e(d){return new A.vD(-1,0,-d.c,d)},
vD:function vD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
awY(d){return new A.vE(-1,0,0,-1,0,d)},
vE:function vE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b9f(d){return new A.vF(-1,0,-d.c,d)},
vF:function vF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
awZ(d){return new A.vG(-1,0,0,-2,0,d)},
vG:function vG(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b9g(d){return new A.vH(-1,0,-d.c,d)},
vH:function vH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ax_(d){return new A.vI(-1,0,0,-(d.c<<2>>>0),d)},
vI:function vI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b9h(d){return new A.vJ(-1,0,-d.c,d)},
vJ:function vJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eD:function eD(){},
bdI(d,e){var x
if(e===D.dl)x=A.nE(d)>0
else x=d.gci()===D.ce&&!d.gA1()
return x},
b41(d,e){return e>=5&&e<=8?d.gb7():d.gcV()},
b40(d,e){return e>=5&&e<=8?d.gcV():d.gb7()},
byd(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.bdI(d,f))return!1
x=d.wG()
w=A.nE(d)
v=new A.aPs(x,w,A.b41(d,o),A.b40(d,o))
v.amm(d,o)
u=e.wG()
t=e.a.giq()
if(f===D.dl){if(A.nE(e)!==w)return!1
A.bv5(v,u,t,g,h,i,j,m,n)
return!0}if(e.gci()!==D.ce||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.bv3(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.bv0(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.bv2(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
bv5(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
for(x=d.f,w=0;w<i;++w){v=a1[w]
x===$&&B.a()
j[w]=v*x}for(x=e.$flags|0,v=d.e,u=d.r,t=g*l,s=0;s<a0;++s){r=a2[s]
v===$&&B.a()
u===$&&B.a()
q=v+r*u
p=(h+s)*f+t
for(w=0;w<i;++w){o=q+j[w]
for(n=0;n<l;++n,p=m){m=p+1
r=k[o+n]
x&2&&B.w(e)
e[p]=r}}}},
bv3(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=C.b.S(w)
h[x]=w-v
u=d.f
u===$&&B.a()
j[x]=v*u
i[x]=C.d.a1(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=C.b.S(r)
p=C.d.a1(q+1,0,k)
o=d.e
o===$&&B.a()
n=d.r
n===$&&B.a()
A.buC(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
buC(d,e,f,g,h,i,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=g.$flags|0,w=(i&1)===0,v=0;v<a0;++v){u=a1[v]
t=e+u
s=a2[v]
r=e+s
q=f+u
p=f+s
o=a3[v]
if(w){A.bw0(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=C.b.S(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.w(g)
g[h]=u}}},
aX9(d,e,f,g,h,i){return C.b.S(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bw0(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bsW(d,e,f,g,h,i,j,k,l,m)
return}x=A.aX9(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.w(k)
k[l]=x
if(m===4){k[l+1]=A.aX9(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.aX9(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bsW(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.aX9(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
x&2&&B.w(a3)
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
v=C.b.S(n+(t*(d[e+w]-n)+s*(d[f+w]-n)+r*(d[g+w]-n)+q*(d[a0+w]-n))/h)
x&2&&B.w(a3)
a3[a4+w]=v}}x=C.b.S(h)
a3.$flags&2&&B.w(a3)
a3[a4+m]=x},
bv0(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=C.b.S(x*b1)
v=x+1
u=C.b.S(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}if((a1&1)===0){A.bv1(a4,a5,a6,a7,a8,a9,b0,b2,a2,a3)
return}t=new Int32Array(a1)
for(s=a5.$flags|0,r=a4.a,q=a7*a1,p=0;p<b0;p=n){o=C.b.S(p*b2)
n=p+1
m=C.b.S(n*b2)
if(m===o)++m
l=(a8+p)*a6+q
for(k=m-o,x=0;x<a9;++x){w=a2[x]
u=a3[x]
for(j=0;j<a1;++j)t[j]=0
for(i=u-w,h=o;h<m;++h){g=a4.e
g===$&&B.a()
f=a4.r
f===$&&B.a()
e=a4.f
e===$&&B.a()
A.bvs(r,g+h*f+w*e,i,e,a1,t)}d=k*i
for(j=0;j<a1;++j,l=a0){a0=l+1
i=C.d.dM(t[j],d)
s&2&&B.w(a5)
a5[l]=i}}}},
bv1(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0.a,d=a0.f
d===$&&B.a()
x=a0.b
w=a0.r
w===$&&B.a()
v=x===4
u=new A.ahp()
for(t=a1.$flags|0,s=a3*x,r=0;r<a6;r=p){q=C.b.S(r*a7)
p=r+1
o=C.b.S(p*a7)
if(o===q)++o
n=(a4+r)*a2+s
for(m=o-q,l=q*w,k=0;k<a5;++k,n=f){j=a9[k]
i=a8[k]
h=j-i
j=a0.e
j===$&&B.a()
g=m*h
u.ahA(e,j+l+i*d,d,w,h,m,x)
f=n+1
if(u.w){j=u.e
i=u.d
j=C.d.dM(j,i)
t&2&&B.w(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dM(u.f,i)
f=n+1
a1[n]=C.d.dM(u.r,i)
n=f}else n=f}else{j=C.d.dM(u.a,g)
t&2&&B.w(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dM(u.b,g)
f=n+1
a1[n]=C.d.dM(u.c,g)
n=f}else n=f}f=n+1
j=C.d.dM(u.d,g)
t&2&&B.w(a1)
a1[n]=j}}},
bvs(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&B.w(i)
i[v]=u+t}},
bv2(c7,c8,c9,d0,d1,d2,d3,d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=c7.b,c2=c7.a,c3=d2*4,c4=new Int32Array(c3),c5=new Uint8Array(c3),c6=new Float64Array(d2)
for(c3=c7.f,x=c7.c,w=0;w<d2;++w){v=w*d4
u=C.b.S(v)
c6[w]=v-u
for(t=w*4,s=0;s<4;++s){r=u+s-1
q=t+s
c3===$&&B.a()
c4[q]=r*c3
c5[q]=r<0||r>=x?0:1}}p=new Int32Array(4)
o=new Uint8Array(4)
n=new Int32Array(16)
m=new Float64Array(4)
l=new Float64Array(16)
k=(c1&1)===0
j=c1-1
for(c3=c8.$flags|0,x=d0*c1,t=c7.d,i=0;i<d3;++i){h=i*d5
g=C.b.S(h)
f=h-g
for(q=c7.e,e=c7.r,s=0;s<4;++s){d=g+s-1
q===$&&B.a()
e===$&&B.a()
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
if(!a9){b1=A.btq(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=C.d.kC(1,b0)
a6=A.bdV(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&C.d.kC(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:C.b.S(b7)
c3&2&&B.w(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.Dx(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.Dx(f,m[0],m[1],m[2],m[3])
b9=a0+1
if(b7<0)q=0
else q=b7>255?255:C.b.S(b7)
c3&2&&B.w(c8)
c8[a0]=q}if(k){b9=a0+1
if(b1<0)q=0
else q=b1>255?255:C.b.S(b1)
c3&2&&B.w(c8)
c8[a0]=q
a0=b9}}}},
btq(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.w(i)
i[w]=v}return A.Dx(h,A.Dx(g,i[0],i[1],i[2],i[3]),A.Dx(g,i[4],i[5],i[6],i[7]),A.Dx(g,i[8],i[9],i[10],i[11]),A.Dx(g,i[12],i[13],i[14],i[15]))},
Dx(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aPs:function aPs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
ahp:function ahp(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bsT(d){var x=d.gn3().h(0,"ifd0").gj0()
if(x==null)x=1
return new B.F(A.b41(d,x),A.b40(d,x))},
bv4(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.bxM(a4),a1=A.bsT(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=C.b.aE(b1*(a3/a2))}if(b1==null||b1<=0)b1=C.b.aE(a6*(a2/a3))
for(a0=a4.gdu(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.r)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.FT(B.q(w,v)):o).a
if(!o.al(d))o.m(0,d,new A.on(B.q(u,t),new A.uR(B.q(w,v))))
o=o.h(0,d).a.h(0,274)
n=o==null?e:o.S(0)
if(n==null)n=1
o=n>=5
m=o&&n<=8
l=p.a
if(m){m=l==null?e:l.b
k=m==null?0:m}else{m=l==null?e:l.a
k=m==null?0:m}if(o&&n<=8){o=l==null?e:l.a
j=o==null?0:o}else{o=l==null?e:l.b
j=o==null?0:o}i=Math.max(1,C.b.aE(b1*k/a2))
h=Math.max(1,C.b.aE(a6*j/a3))
g=p.x
f=A.bdM((g===$?p.x=B.b([],s):g).length>1?A.ln(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.nY(f)
if(o)r=f}r.toString
return r},
bdM(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.h(A.b7H("Invalid size"))
if(A.bxi(f9))return A.bv4(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gA1())f8.a=D.dl
w=1
if(f9.gn3().h(0,f7).a.al(274)&&f9.gn3().h(0,f7).gj0()!==1){v=f9.gn3().h(0,f7).gj0()
v.toString
if(v>=2&&v<=8&&C.c.f0(f9.gdu(),new A.aZ0(f8)))w=v
else f9=A.bdE(f9)}u=A.b41(f9,w)
t=A.b40(f9,w)
if(g1==null||g1<=0){g5.toString
g1=C.b.aE(g5*(t/u))}if(x||g5<=0)g5=C.b.aE(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.ln(f9,!1,!1):A.bdE(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=C.d.dM(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=C.d.dM(p*t,g1)
o=f9.gdu().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.b([],v):k)[l]
i=A.Xi(j,g1,!0,g5)
h=m==null
if(!h)m.nY(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.byd(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===D.Vw){d=j.eE(0,0)
a0=j.gni()===2||j.gni()===4
for(p=0;p<g1;p=a2){a1=C.b.S(p*f)
a2=p+1
a3=C.b.S(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=C.b.S(r*e)
a5=r+1
a6=C.b.S(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cs(b9,a7,d)
c0=d.gac()
c1=d.gar()
c2=d.gao()
c3=d.gaA()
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
if(h!=null)h.hJ(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.hJ(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===D.dl){h=j.a
if((h==null?f6:h.gcH())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:C.b.S(g.jB(h,c4).gbR())
if(h==null)h=0
g=i.a
if(g!=null)g.km(r,p,h)}}else{d=j.eE(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cs(h,a7,d)
h=d.gac()
g=d.gar()
c5=d.gao()
c6=d.gaA()
c7=i.a
if(c7!=null)c7.hJ(r,p,h,g,c5,c6)}}}}else if(h===D.Vv){c8=j.eE(0,0)
c9=j.eE(0,0)
d0=j.eE(0,0)
d1=j.eE(0,0)
h=j.a
g=h==null
c5=g?f6:h.a
d2=(c5==null?0:c5)-1
h=g?f6:h.b
d3=(h==null?0:h)-1
for(p=0;p<g1;++p){d4=p*f
d5=C.b.S(d4)
d6=d4-d5
d7=C.d.a1(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=C.b.S(d8)
e0=d8-d9
e1=C.d.a1(d9+1,0,d2)
h=j.a
if(h!=null)h.cs(d9,d5,c8)
h=j.a
if(h!=null)h.cs(d9,d7,c9)
h=j.a
if(h!=null)h.cs(e1,d5,d0)
h=j.a
if(h!=null)h.cs(e1,d7,d1)
e2=c8.gaA()
e3=d0.gaA()
e4=c9.gaA()
e5=d1.gaA()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.Ro(c8.gac(),d0.gac(),c9.gac(),d1.gac(),e2,e3,e4,e5,e0,d6,e6)
g=A.Ro(c8.gar(),d0.gar(),c9.gar(),d1.gar(),e2,e3,e4,e5,e0,d6,e6)
c5=A.Ro(c8.gao(),d0.gao(),c9.gao(),d1.gao(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.hJ(r,p,h,g,c5,e6)
continue}h=c8.gac()
g=d0.gac()
c5=c9.gac()
c6=d1.gac()
c7=c8.gar()
e7=d0.gar()
e8=c9.gar()
e9=d1.gar()
f0=c8.gao()
f1=d0.gao()
f2=c9.gao()
f3=d1.gao()
f4=i.a
if(f4!=null)f4.hJ(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.x9(r,p,j.TG(r*e,f5,f8.a))}}if(w!==1)m.gn3().h(0,f7).sj0(f6)
m.toString
return m},
aZ0:function aZ0(d){this.a=d},
bwP(d,e){switch(e.a){case 0:A.aZh(d)
break
case 1:A.be2(d)
break
case 2:A.bwS(d)
break}return d},
be2(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdu().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=C.d.b2(q,2)
if(!s){o=J.d4(t.gaF(t))
if(o==null){t=u.a
t=t==null?d:t.gaF(t)
if(t==null)t=C.t.gaF(new Uint8Array(0))
o=J.d4(t)}n=u.a.giq()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
C.t.cR(m,0,n,o,j)
C.t.cR(o,j,j+n,o,i)
C.t.fj(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gcH())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cs(h,k,d)
if(g==null)g=new A.eD()
t=u.a
f=t==null?d:t.cs(h,l,d)
if(f==null)f=new A.eD()
e=g.gbR()
g.sbR(f.gbR())
f.sbR(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cs(h,k,d)
if(g==null)g=new A.eD()
t=u.a
f=t==null?d:t.cs(h,l,d)
if(f==null)f=new A.eD()
e=g.gac()
g.sac(f.gac())
f.sac(e)
e=g.gar()
g.sar(f.gar())
f.sar(e)
e=g.gao()
g.sao(f.gao())
f.sao(e)
e=g.gaA()
g.saA(f.gaA())
f.saA(e)}}return a1},
aZh(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdu().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=C.d.b2(r,2)
o=A.nE(u)
if(o>0){t=u.a
n=t==null?e:J.d4(t.gaF(t))
if(n==null){t=u.a
t=t==null?e:t.gaF(t)
if(t==null)t=C.t.gaF(new Uint8Array(0))
n=J.d4(t)}m=u.a.giq()
for(l=0;l<q;++l)A.beH(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gcH())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cs(i,l,e)
if(h==null)h=new A.eD()
t=u.a
g=t==null?e:t.cs(j,l,e)
if(g==null)g=new A.eD()
f=h.gbR()
h.sbR(g.gbR())
g.sbR(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cs(i,l,e)
if(h==null)h=new A.eD()
t=u.a
g=t==null?e:t.cs(j,l,e)
if(g==null)g=new A.eD()
f=h.gac()
h.sac(g.gac())
g.sac(f)
f=h.gar()
h.sar(g.gar())
g.sar(f)
f=h.gao()
h.sao(g.gao())
g.sao(f)
f=h.gaA()
h.saA(g.gaA())
g.saA(f)}}return a0},
bwS(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdu().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.nE(u)
if(p>0){t=u.a
t=t==null?f:J.d4(t.gaF(t))
if(t==null){t=u.a
t=t==null?f:t.gaF(t)
if(t==null)t=C.t.gaF(new Uint8Array(0))
t=J.d4(t)}A.beH(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gcH())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b2(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cs(j,m,f)
if(i==null)i=new A.eD()
t=u.a
h=t==null?f:t.cs(k,o,f)
if(h==null)h=new A.eD()
g=i.gbR()
i.sbR(h.gbR())
h.sbR(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b2(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cs(j,m,f)
if(i==null)i=new A.eD()
t=u.a
h=t==null?f:t.cs(k,o,f)
if(h==null)h=new A.eD()
g=i.gac()
i.sac(h.gac())
h.sac(g)
g=i.gar()
i.sar(h.gar())
h.sar(g)
g=i.gao()
i.sao(h.gao())
h.sao(g)
g=i.gaA()
i.saA(h.gaA())
h.saA(g)}}}return d},
anq:function anq(d,e){this.a=d
this.b=e},
bxi(d){return C.c.el(d.gdu(),new A.aZm(d))},
bxM(d){return C.c.hD(d.gdu(),new A.aZC())},
aZm:function aZm(d){this.a=d},
aZC:function aZC(){},
bzc(d){var x,w,v,u,t,s,r
for(x=d.gdu(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.r)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gcH())!=null?t.aH1(!0,t.gni()):A.ln(t,!0,!1)
s=v==null
if(!s)v.nY(r)
if(s)v=r}v.toString
return v},
bzd(d){return C.c.el(d.gdu(),new A.b_B())?A.bzc(d):d},
b_B:function b_B(){},
b7H(d){return new A.Xm(d)},
Xm:function Xm(d){this.a=d},
bnQ(d){return new A.rd(d,null)},
brQ(){var x,w,v=J.kx(4,y.Q)
for(x=y.c,w=0;w<4;++w)v[w]=new B.bv(null,x)
return new A.aam(v)},
agH(d){var x=0,w=B.J(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$agH=B.K(function(e,f){if(e===1)return B.G(f,w)
for(;;)switch(x){case 0:j=B.b([],y.w)
i=A.bnI(!0,null,D.k7g,!1,!1,D.Hc)
u=d.length,t=y.j,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a2(B.ax("RenderBox was not laid out: "+B.v(r).k(0)+"#"+B.bx(r)))
x=6
return B.B(q.B6(new B.t(0,0,0+p.a,0+p.b),3),$async$agH)
case 6:o=f
x=7
return B.B(o.nu(C.pr),$async$agH)
case 7:n=f
n.toString
p=J.d4(C.aT.gaF(n))
q=o.c
m=o.d
l=new A.hP(null,null,null,null,0,D.kS,0,0)
l.am3(null,C.t.gaF(p),p.byteOffset,null,D.ce,0,0,D.kS,m,null,0,4,null,null,D.ce,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.aw0(D.k7f,D.k6L,D.Tc,null,!1,null)
p=new A.a_r(k,new A.aZY(new A.ayw(l,null,m,q,D.H8,new B.zd(p))))
q=k.a
p.c=A.bnO(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.r)(d),++s
x=3
break
case 5:v=new A.al7(i,j).l2()
x=1
break
case 1:return B.H(v,w)}})
return B.I($async$agH,w)},
bxK(d,e,f){var x=null,w=e.eh($.agY(),y.q),v=new A.aZA(),u=y.p
return B.b([v.$2(x,new A.SC(d,x)),v.$2(f.gSt(),B.aQ(B.b([B.bm(B.c5(new B.HV(d,w,!0,x),x,x),1),C.W,new B.vL(d,x)],u),C.p,C.j,C.k)),v.$2(f.gSu(),new B.Il(d,!0,x)),v.$2(f.gae8(),new A.a7e(d,x))],u)},
rd:function rd(d,e){this.d=d
this.a=e},
aam:function aam(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
aPY:function aPY(d){this.a=d},
aPZ:function aPZ(d){this.a=d},
aQ_:function aQ_(d,e){this.a=d
this.b=e},
aZY:function aZY(d){this.a=d},
aZA:function aZA(){},
aZB:function aZB(d,e){this.a=d
this.b=e},
a7e:function a7e(d,e){this.c=d
this.a=e},
aKD:function aKD(d){this.a=d},
SD:function SD(d,e,f){this.c=d
this.d=e
this.a=f},
ail:function ail(d){this.a=d},
aik:function aik(d){this.a=d},
SC:function SC(d,e){this.e=d
this.a=e},
aih:function aih(d){this.a=d},
aii:function aii(d){this.a=d},
aij:function aij(d){this.a=d},
aif:function aif(d,e,f){this.a=d
this.b=e
this.c=f},
aig:function aig(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
Y1:function Y1(d,e,f){this.c=d
this.d=e
this.a=f},
a8r:function a8r(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a_H:function a_H(){},
bnI(d,e,f,g,h,i){var x=new A.awm(B.aF(y.M),B.aF(y.u))
x.amb(!0,e,f,!1,!1,i)
return x},
aws:function aws(d,e){this.a=d
this.b=e},
awm:function awm(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
awo:function awo(d){this.a=d},
awn:function awn(){},
awp:function awp(d,e){this.a=d
this.b=e},
a_F(d,e){var x=B.b([],e.i("p<0>"))
if(d!=null)C.c.P(x,d)
return new A.jZ(x,e.i("jZ<0>"))},
b92(d){var x=B.a1(d).i("a0<1,ef>")
x=B.Q(new B.a0(d,new A.awh(),x),x.i("at.E"))
return A.a_F(x,y.z)},
b1K(d){var x=B.a1(d).i("a0<1,fg>")
x=B.Q(new B.a0(d,new A.awg(),x),x.i("at.E"))
return A.a_F(x,y.ac)},
jZ:function jZ(d,e){this.a=d
this.$ti=e},
awh:function awh(){},
awg:function awg(){},
Si:function Si(){},
bT:function bT(){},
vw:function vw(d){this.a=d},
a_J:function a_J(){},
Io(d,e){var x=B.q(y.N,e)
if(d!=null)x.P(0,d)
return new A.cp(x,e.i("cp<0>"))},
vx(d,e){return new A.cp(d,e.i("cp<0>"))},
awi(d){var x=y.z
return A.vx(d.tl(0,new A.awj(),y.N,x),x)},
cp:function cp(d,e){this.a=d
this.$ti=e},
awj:function awj(){},
awk:function awk(){},
awl:function awl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b93(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.q(y.N,y.K):h
return new A.Ip(x,g,f,d,w)},
Ip:function Ip(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
ef:function ef(d,e){this.a=d
this.b=e},
dM:function dM(d){this.a=d},
bnM(d){var x,w,v=C.b.av(d,5)
if(C.e.u(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=C.e.ak(v,0,(w==="."?x-1:x)+1)}return v},
b96(d,e){var x,w,v,u
if(B.iD(e)){if(e>=0){$.b4s()
x=e<4096}else x=!1
if(x){x=$.b4s()
w=x[e]
if(w==null){w=C.d.k(e)
x[e]=w
x=w}else x=w
d.d8(new B.cj(x))}else d.d8(new B.cj(C.d.k(e)))
return}if(e===0){d.d8(new B.cj(C.b.gmi(e)?"-0":"0"))
return}v=$.b1L.h(0,e)
if(v!=null){d.d8(new B.cj(v))
return}u=A.bnM(e)
if($.b1L.a<65536)$.b1L.m(0,e,u)
d.d8(new B.cj(u))},
fg:function fg(d){this.a=d},
j3:function j3(d){this.a=d},
awx:function awx(d,e){this.a=d
this.b=e},
a_O:function a_O(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e4:function e4(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.pP$=h
_.pQ$=i
_.pR$=j
_.pS$=k
_.$ti=l},
aal:function aal(){},
As:function As(d){this.a=d
this.b=0},
awv:function awv(d,e){this.a=d
this.b=e},
re:function re(d,e,f){this.a=d
this.b=e
this.c=f},
a_I:function a_I(d,e){this.a=d
this.b=e},
kF:function kF(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
awB:function awB(d,e){this.a=d
this.b=e},
a_P:function a_P(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.pP$=g
_.pQ$=h
_.pR$=i
_.pS$=j},
awA:function awA(){},
awy:function awy(){},
awz:function awz(){},
aan:function aan(){},
a_K:function a_K(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.pP$=j
_.pQ$=k
_.pR$=l
_.pS$=m},
aww:function aww(d,e){this.a=d
this.b=e},
CS:function CS(d){this.a=d},
a_L:function a_L(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a_G:function a_G(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.pP$=k
_.pQ$=l
_.pR$=m
_.pS$=n},
awq:function awq(){},
bnK(d,e,f,g,h,i){var x,w,v,u,t=A.b94(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",D.Ha)
s.m(0,"/Name",new A.dM("/I"+t.a))
s.m(0,"/ColorSpace",D.H9)
s.m(0,"/SMask",new A.ef(A.bnL(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.d8(w)
return t},
b95(d,e){var x=e.a6c(D.ce,!0,4).wG(),w=e.gcV()
return A.bnK(d,!0,e.gb7(),x,D.H8,w)},
bnL(d,e,f,g,h){var x,w,v,u=A.b94(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",D.Ha)
t.m(0,"/Name",new A.dM("/I"+u.a))
t.m(0,"/ColorSpace",D.k76)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.d8(w)
return u},
b94(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.q(y.N,v)
u.m(0,"/Type",new A.dM("/XObject"))
v=A.vx(u,v)
u=d.b++
x=d.e
x===$&&B.a()
x=new A.Iq(e,f,g,new A.As(w),!0,d,u,0,v,x,B.b([],y.s),null,null,0)
d.c.D(0,x)
x.amc(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.fg(e))
v.m(0,"/Height",new A.fg(f))
return x},
awr:function awr(d,e){this.a=d
this.b=e},
Iq:function Iq(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.pP$=n
_.pQ$=o
_.pR$=p
_.pS$=q},
a_M:function a_M(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.pP$=i
_.pQ$=j
_.pR$=k
_.pS$=l},
eW:function eW(){},
bnN(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.q(y.N,v)
if(f!=null)u.m(0,"/Type",new A.dM(f))
v=A.vx(u,v)
u=d.b++
x=d.e
x===$&&B.a()
x=new A.Ar(new A.As(w),e,d,u,0,v,x,B.b([],y.s),null,null,0)
d.c.D(0,x)
return x},
Ar:function Ar(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.pP$=k
_.pQ$=l
_.pR$=m
_.pS$=n},
bnO(d,e,f){var x,w,v=B.b([],y.Y),u=B.b([],y.R),t=y.N,s=y.K
s=A.vx(B.an(["/Type",D.k71],t,s),s)
x=d.b++
w=d.e
w===$&&B.a()
w=new A.Ir(f,v,u,B.q(y.M,y.bS),!1,!1,B.q(t,y.u),B.q(t,y.b0),B.q(t,y.cC),B.q(t,y.aY),!1,d,x,0,s,w,B.b([],y.s),null,null,0)
d.c.D(0,w)
v=d.d
v===$&&B.a()
v.cx.cx.push(w)
return w},
awt:function awt(d,e){this.a=d
this.b=e},
Ir:function Ir(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aR5$=h
_.aR6$=i
_.aJk$=j
_.aJl$=k
_.aJm$=l
_.a7Q$=m
_.Q1$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.pP$=t
_.pQ$=u
_.pR$=v
_.pS$=w},
awu:function awu(){},
O8:function O8(){},
a_N:function a_N(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.pP$=j
_.pQ$=k
_.pR$=l
_.pS$=m},
At:function At(){},
Is:function Is(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fF:function fF(d,e){this.a=d
this.b=e},
b1M:function b1M(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
It:function It(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aiq:function aiq(d,e){this.a=d
this.b=e},
al7:function al7(d,e){this.a=d
this.c=e
this.d=!1},
hH:function hH(d,e){this.a=d
this.b=e},
uC:function uC(d){this.a=d},
b68(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
biD(d,e){var x,w,v=d===-1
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
return"Alignment("+C.d.av(d,1)+", "+C.d.av(e,1)+")"},
bdz(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return D.U1
switch(d.a){case 0:x=f
w=e
break
case 1:v=f.a
u=f.b
t=e.a
x=v/u>t/r?new A.fF(t*u/r,u):new A.fF(v,r*v/t)
w=e
break
case 2:v=f.a
u=f.b
t=e.a
w=v/u>t/r?new A.fF(t,t*u/v):new A.fF(r*v/u,r)
x=f
break
case 3:r=e.a
v=f.a
u=r*f.b/v
w=new A.fF(r,u)
x=new A.fF(v,u*v/r)
break
case 4:v=f.b
u=r*f.a/v
w=new A.fF(u,r)
x=new A.fF(u*v/r,v)
break
case 5:w=new A.fF(Math.min(e.a,f.a),Math.min(r,f.b))
x=w
break
case 6:s=e.a/r
v=f.b
x=r>v?new A.fF(v*s,v):e
r=f.a
if(x.a>r)x=new A.fF(r,r/s)
w=e
break
default:w=null
x=null}return new A.Wi(w,x)},
SI:function SI(d,e){this.b=d
this.d=e},
alx:function alx(){},
FI:function FI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ahn:function ahn(){},
ahm:function ahm(){},
Wi:function Wi(d,e){this.a=d
this.b=e},
Gt:function Gt(d,e){this.b=d
this.c=e
this.a=null},
aq0:function aq0(){},
aq_:function aq_(){},
ayw:function ayw(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Ii:function Ii(d,e){this.a=d
this.b=e},
a_r:function a_r(d,e){this.a=d
this.b=e
this.c=null},
aw0:function aw0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
baw(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==D.fS&&r!==D.fT?j:t
else x=o
if(k==null)w=q!==D.fS&&r===D.fT?j:t
else w=k
if(n==null)v=q===D.fS&&r!==D.fT?j:t
else v=n
if(l==null)u=q===D.fS&&r===D.fT?j:t
else u=l
return new A.aFP(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
Wt:function Wt(d,e){this.a=d
this.b=e},
Ws:function Ws(d,e){this.a=d
this.b=e},
aFf:function aFf(d,e){this.a=d
this.b=e},
a2z:function a2z(d){this.a=d},
aFP:function aFP(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
a2O:function a2O(){},
aPK:function aPK(){},
yL:function yL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
zH:function zH(){},
a3k:function a3k(){},
bqJ(d){return J.b5y(d,0,null)},
bxa(d){var x=A.bx9(d.acl(d.gC(0)).wG(),1)
return x},
bx9(d,e){var x=A.bsO(d,e)
return x},
bsO(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
l+=m}m=C.d.J(m,65521)
l=C.d.J(l,65521)}return(l<<16|m)>>>0},
bxc(d,e){var x,w,v=d.length
if(v>=32)return A.bto(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.ds[(e^d[x])&255]^e>>>8
x=w+1
e=D.ds[(e^d[w])&255]^e>>>8
w=x+1
e=D.ds[(e^d[x])&255]^e>>>8
x=w+1
e=D.ds[(e^d[w])&255]^e>>>8
w=x+1
e=D.ds[(e^d[x])&255]^e>>>8
x=w+1
e=D.ds[(e^d[w])&255]^e>>>8
w=x+1
e=D.ds[(e^d[x])&255]^e>>>8
x=w+1
e=D.ds[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.ds[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
bt_(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bto(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.bdq
if(j==null)j=$.bdq=A.bt_(D.ds)
x=d.length
w=J.xJ(C.t.gaF(d),d.byteOffset,x)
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
nE(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.gli()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.giq()===d.gcV()*v?v:0},
byP(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.w(d)
d[v]=s
d[t]=u}},
beH(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.byP(d,w,x,g)},
bdE(d){var x,w="ifd0"
if(!d.gn3().h(0,w).a.al(274)||d.gn3().h(0,w).gj0()===1)return A.ln(d,!1,!1)
switch(d.gn3().h(0,w).gj0()){case 2:x=A.aZh(A.ln(d,!1,!1))
break
case 3:x=A.bwP(A.ln(d,!1,!1),D.U7)
break
case 4:x=A.be2(A.ln(d,!1,!1))
break
case 5:x=A.aZh(A.aZ1(d,90,D.dl))
break
case 6:x=A.aZ1(d,90,D.dl)
break
case 7:x=A.aZh(A.aZ1(d,-90,D.dl))
break
case 8:x=A.aZ1(d,-90,D.dl)
break
default:x=A.ln(d,!1,!1)
break}x.e=A.Wa(d.gn3())
x.gn3().h(0,w).sj0(null)
return x},
aZ1(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.d.J(a7,360)
a6=a6.gA1()?a6:A.bzd(a6)
if(a6.gA1())a8=D.dl
if(C.d.J(a5,90)===0)switch(C.d.b2(a5,90)){case 1:return A.bv8(a6)
case 2:return A.bv6(a6)
case 3:return A.bv7(a6)
default:return A.ln(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gcV()
t=a6.gcV()
s=a6.gb7()
r=a6.gb7()
q=0.5*a6.gcV()
p=0.5*a6.gb7()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdu().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.b([],u):j)[k]
t=C.b.S(s)
h=A.Xi(i,C.b.S(r),!0,t)
t=l==null
if(!t)l.nY(h)
if(t)l=h
for(t=h.a,t=t.gT(t);t.q();){g=t.gN()
f=g.gjz()
e=g.gkZ()
d=f-o
a0=e-n
a1=q+d*w+a0*v
a2=p-d*v+a0*w
d=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?null:a0.a
if(a1<(a4==null?0:a4)){d=a3?null:a0.b
d=a2<(d==null?0:d)}}if(d)h.x9(f,e,i.TG(a1,a2,a8))}}l.toString
return l},
bv8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdu(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.r)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.Xi(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.nY(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.nE(t)
if(n>0&&A.nE(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.d4(s.gaF(s))
if(l==null){s=t.a
s=s==null?g:s.gaF(s)
if(s==null)s=C.t.gaF(new Uint8Array(0))
l=J.d4(s)}s=p.a
k=s==null?g:J.d4(s.gaF(s))
if(k==null){s=p.a
s=s==null?g:s.gaF(s)
if(s==null)s=C.t.gaF(new Uint8Array(0))
k=J.d4(s)}j=0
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
A.b37(l,(o*q+j)*n,m,k,j*i*n,s,n);++j}continue}j=0
for(;;){s=p.a
s=s==null?g:s.b
if(!(j<(s==null?0:s)))break
h=0
for(;;){s=p.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.cs(j,o-h,g)
p.x9(h,j,s==null?new A.eD():s);++h}++j}}v.toString
return v},
bv6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdu(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.r)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.ln(t,!0,!0)
s=v==null
if(!s)v.nY(n)
if(s)v=n
m=A.nE(t)
if(m>0&&A.nE(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.d4(s.gaF(s))
if(s==null){s=t.a
s=s==null?h:s.gaF(s)
if(s==null)s=C.t.gaF(new Uint8Array(0))
s=J.d4(s)}r=n.a
r=r==null?h:J.d4(r.gaF(r))
if(r==null){r=n.a
r=r==null?h:r.gaF(r)
if(r==null)r=C.t.gaF(new Uint8Array(0))
r=J.d4(r)}A.b37(s,(k-1)*m,-m,r,0,k,m)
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
r=r==null?h:r.cs(p-i,s,h)
n.x9(i,j,r==null?new A.eD():r);++i}++j}}v.toString
return v},
bv7(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdu(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.r)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.Xi(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.nY(o)
if(s)v=o
n=A.nE(t)
s=!1
if(n>0)if(A.nE(o)===n){s=t.a
s=s==null?h:s.a
if(s==null)s=0
r=d.a
r=r==null?h:r.a
s=s===(r==null?0:r)}if(s){s=t.a
r=s==null
q=r?h:s.a
m=(q==null?0:q)*n
l=r?h:J.d4(s.gaF(s))
if(l==null){s=t.a
s=s==null?h:s.gaF(s)
if(s==null)s=C.t.gaF(new Uint8Array(0))
l=J.d4(s)}s=o.a
k=s==null?h:J.d4(s.gaF(s))
if(k==null){s=o.a
s=s==null?h:s.gaF(s)
if(s==null)s=C.t.gaF(new Uint8Array(0))
k=J.d4(s)}j=0
for(;;){s=o.a
r=s==null
q=r?h:s.b
if(!(j<(q==null?0:q)))break
q=r?h:s.a
if(q==null)q=0
s=r?h:s.a
if(s==null)s=0
A.b37(l,(p-j)*n,m,k,j*q*n,s,n);++j}continue}j=0
for(;;){s=o.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=p-j
i=0
for(;;){r=o.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.cs(s,i,h)
o.x9(i,j,r==null?new A.eD():r);++i}++j}}v.toString
return v},
b37(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.w(g)
g[h]=t}},
Ro(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
bdV(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
for(i=d.$flags|0,x=0.5*(-l+k),w=3*k,v=0.5*(a0+4*l-w),w=1+0.5*(-5*l+w),u=0.5*(-a0+2*l-k),t=0;t<4;++t){if(t===0)s=u
else if(t===1)s=w
else{r=t===2?v:x
s=r}q=t*4
r=d[q]
i&2&&B.w(d)
d[q]=r*(s*j)
r=q+1
d[r]=d[r]*(s*h)
r=q+2
d[r]=d[r]*(s*g)
r=q+3
d[r]=d[r]*(s*f)}for(p=0,o=1;o<16;++o)if(d[o]>d[p])p=o
return p},
b3w(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
me(d,e,f){var x,w,v,u,t,s=e.gC(e),r=e.gci(),q=d.gcH(),p=q==null?null:q.gci()
if(p==null)p=d.gci()
x=d.gC(d)
if(s===1){w=d.gC(d)>2?d.geS():d.h(0,0)
e.m(0,0,A.DD(!D.Lz.u(0,p)?C.b.bp(w):w,p,r))}else if(s===2){w=x>2?d.geS():d.h(0,0)
e.m(0,0,A.DD(!D.Lz.u(0,p)?C.b.bp(w):w,p,r))
e.m(0,1,A.DD(x===2?d.h(0,1):d.gaA(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.DD(d.h(0,v),p,r))
else if(x===2){u=A.DD(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.DD(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.DD(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
bdL(d,e,f,g,h){var x,w,v=d.gcH(),u=v==null?null:v.gci()
if(u==null)u=d.gci()
v=h==null
x=v?null:h.gci()
f=x==null?f:x
if(f==null)f=d.gci()
x=v?null:h.gC(h)
g=x==null?g:x
if(g==null)g=d.gC(d)
if(e==null)e=0
if(f===u&&g===d.gC(d)){if(v)return d.d1()
h.cM(d)
return h}switch(f.a){case 3:if(v)w=new A.u6(new Uint8Array(g))
else w=h
return A.me(d,w,e)
case 0:return A.me(d,v?new A.yA(g,0):h,e)
case 1:return A.me(d,v?new A.yC(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.yE(g,new Uint8Array(v))}else w=h
return A.me(d,w,e)
case 4:if(v)w=new A.yB(new Uint16Array(g))
else w=h
return A.me(d,w,e)
case 5:if(v)w=new A.yD(new Uint32Array(g))
else w=h
return A.me(d,w,e)
case 6:if(v)w=new A.yy(new Int8Array(g))
else w=h
return A.me(d,w,e)
case 7:if(v)w=new A.yw(new Int16Array(g))
else w=h
return A.me(d,w,e)
case 8:if(v)w=new A.yx(new Int32Array(g))
else w=h
return A.me(d,w,e)
case 9:if(v)w=new A.yt(new Uint16Array(g))
else w=h
return A.me(d,w,e)
case 10:if(v)w=new A.yu(new Float32Array(g))
else w=h
return A.me(d,w,e)
case 11:if(v)w=new A.yv(new Float64Array(g))
else w=h
return A.me(d,w,e)}},
eI(d){return d.gC(d)<3?d.gac():0.299*d.gac()+0.587*d.gar()+0.114*d.gao()},
fX(d){var x,w,v,u=$.b4L()
u.$flags&2&&B.w(u)
u[0]=d
x=$.bgW()[0]
if(d===0)return x>>>16
if($.fx==null)A.hL()
w=$.b7k.bq()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bll(x)},
bll(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|C.d.BO(t+(C.d.iB(1,x-1)-1)+(C.d.nR(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
hL(){var x,w,v,u,t=$.fx
if(t!=null)return t
x=new Uint32Array(65536)
$.fx=J.b5v(C.hp.gaF(x),0,null)
t=new Uint16Array(512)
$.b7k.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.blm(w)
t=$.fx
t.toString
return t},
blm(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
b__(d,e){return A.by6(d,e,e)},
by6(d,e,f){var x=0,w=B.J(f),v,u
var $async$b__=B.K(function(g,h){if(g===1)return B.G(h,w)
for(;;)switch(x){case 0:u=B.fm(null,y.i)
x=3
return B.B(u,$async$b__)
case 3:v=d.$0()
x=1
break
case 1:return B.H(v,w)}})
return B.I($async$b__,w)}},D
J=c[1]
B=c[0]
C=c[2]
E=c[8]
A=a.updateHolder(c[5],A)
D=c[12]
A.aNy.prototype={
amk(){var x=self.crypto
if(x!=null)if(x.getRandomValues!=null)return
throw B.h(B.bH("No source of cryptographically secure random numbers available."))},
Au(d){var x,w,v,u,t,s,r,q
if(d<=0||d>4294967296)throw B.h(B.b1W("max must be in range 0 < max \u2264 2^32, was "+d))
if(d>255)if(d>65535)x=d>16777215?4:3
else x=2
else x=1
w=this.a
w.$flags&2&&B.w(w,11)
w.setUint32(0,0,!1)
v=4-x
u=B.bp(Math.pow(256,x))
for(t=d-1,s=(d&t)===0;;){crypto.getRandomValues(J.hf(C.aT.gaF(w),v,x))
r=w.getUint32(0,!1)
if(s)return(r&t)>>>0
q=r%d
if(r-q+d<u)return q}}}
A.aHp.prototype={}
A.aWZ.prototype={
aIY(d,e,f,g,h){var x=e.a
e.a=D.nR
try{this.aF4(d,e,f,h)}finally{e.a=x}},
aF4(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.f8(w)
v=w*256
for(u=0;t=(u|0)>>>0,C.d.J(v+t,31)!==0;)++u
e.f8(t)
s=d.c
r=A.bxa(d)
d.c=s
t=d.gC(0)
A.bk7(d,this.a,t,6,e,g)
e.aQs(r)}}
A.Cl.prototype={
K(){return"_DeflateFlushMode."+this.b}}
A.akG.prototype={
aw8(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.h(B.bR("Invalid Deflate parameters",null))
w=r.arq(d)
if(w==null)return!1
$.mA.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&C.d.kC(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&C.d.kC(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=C.d.kC(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.d.kC(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.bj=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.bgG()
x=r.R8
x.a=r.p2
x.c=$.bgF()
x=r.RG
x.a=r.p3
x.c=$.bgE()
r.a6=r.a9=0
r.X=8
r.a_C()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
apo(d){var x,w,v,u,t=this,s=t.x
s===$&&B.a()
if(s!==0)t.KY()
s=t.a
x=s.c
s=s.d
s===$&&B.a()
w=!0
if(x>=s){s=t.k2
s===$&&B.a()
if(s===0)s=d!==D.nd&&t.c!==666
else s=w}else s=w
if(s){switch($.mA.bq().e){case 0:v=t.apr(d)
break
case 1:v=t.app(d)
break
case 2:v=t.apq(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===D.klC){t.fX(2,3)
s=$.b_O()
t.uK(256,s)
t.a5h()
x=t.X
x===$&&B.a()
w=t.a6
w===$&&B.a()
if(1+x+10-w<9){t.fX(2,3)
t.uK(256,s)
t.a5h()}t.X=7}else{t.a3d(0,0,!1)
if(d===D.klD){s=t.cy
s===$&&B.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.a()
x.$flags&2&&B.w(x)
x[u]=0}}}t.KY()}}if(d!==D.jw)return 0
return 1},
a_C(){var x=this,w=x.p1
w===$&&B.a()
C.cW.t6(w,0,572,0)
w=x.p2
w===$&&B.a()
C.cW.t6(w,0,60,0)
w=x.p3
w===$&&B.a()
C.cW.t6(w,0,38,0)
w=x.p1
w.$flags&2&&B.w(w)
w[512]=1
x.y2=x.U=x.b9=x.v=0},
Mv(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.a()
if(!(t<=x))break
if(t<x&&A.b6J(d,v[t+1],v[t],r))++t
if(A.b6J(d,u,v[t],r))break
x=v[t]
s&2&&B.w(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.w(v)
v[e]=u},
a1B(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&B.w(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&B.a()
p=n*2
o=v[p]
v.$flags&2&&B.w(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&B.a()
p=n*2
o=v[p]
v.$flags&2&&B.w(v)
v[p]=o+1}v===$&&B.a()
p=v[32]
v.$flags&2&&B.w(v)
v[32]=p+1}else if(s<=10){v===$&&B.a()
p=v[34]
v.$flags&2&&B.w(v)
v[34]=p+1}else{v===$&&B.a()
p=v[36]
v.$flags&2&&B.w(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
anp(){var x,w,v=this,u=v.p1
u===$&&B.a()
x=v.p4.b
x===$&&B.a()
v.a1B(u,x)
x=v.p2
x===$&&B.a()
u=v.R8.b
u===$&&B.a()
v.a1B(x,u)
v.RG.JS(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.a()
if(u[$.b4E()[w]*2+1]!==0)break}u=v.b9
u===$&&B.a()
v.b9=u+(3*(w+1)+5+5+4)
return w},
aCa(d,e,f){var x,w,v,u=this
u.fX(d-257,5)
x=e-1
u.fX(x,5)
u.fX(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.a()
u.fX(v[$.b4E()[w]*2+1],3)}v=u.p1
v===$&&B.a()
u.a26(v,d-1)
v=u.p2
v===$&&B.a()
u.a26(v,x)},
a26(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
if(m===0){x=138
w=3}else{x=7
w=4}for(v=0,u=-1,t=0;v<=e;m=s){++v
s=d[v*2+1];++t
if(t<x&&m===s)continue
else{r=3
if(t<w){q=m*2
p=q+1
do{o=n.p3
o===$&&B.a()
n.fX(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.a()
p=m*2
n.fX(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.a()
n.fX(q[32]&65535,q[33]&65535)
n.fX(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.a()
n.fX(q[34]&65535,q[35]&65535)
n.fX(t-3,3)}else{q===$&&B.a()
n.fX(q[36]&65535,q[37]&65535)
n.fX(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aAx(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.a()
w=v.x
w===$&&B.a()
C.t.cR(x,w,w+f,d,e)
v.x=v.x+f},
l8(d){var x,w=this.f
w===$&&B.a()
x=this.x
x===$&&B.a()
this.x=x+1
w.$flags&2&&B.w(w)
w[x]=d},
uK(d,e){var x=d*2
this.fX(e[x]&65535,e[x+1]&65535)},
fX(d,e){var x,w=this,v=w.a6
v===$&&B.a()
x=w.a9
if(v>16-e){x===$&&B.a()
v=w.a9=(x|C.d.iB(d,v)&65535)>>>0
w.l8(v)
w.l8(A.jo(v,8))
w.a9=A.jo(d,16-w.a6)
w.a6=w.a6+(e-16)}else{x===$&&B.a()
w.a9=(x|C.d.iB(d,v)&65535)>>>0
w.a6=v+e}},
yJ(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.a()
x=s.bj
x===$&&B.a()
w=s.y2
w===$&&B.a()
v=A.jo(d,8)
r.$flags&2&&B.w(r)
r[x+w*2]=v
v=s.f
w=s.bj
x=s.y2
v.$flags&2&&B.w(v)
v[w+x*2+1]=d
w=s.xr
w===$&&B.a()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&B.a()
x=e*2
w=r[x]
r.$flags&2&&B.w(r)
r[x]=w+1}else{r=s.U
r===$&&B.a()
s.U=r+1
r=s.p1
r===$&&B.a()
x=($.b4G()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.w(r)
r[x]=w+1
w=s.p2
w===$&&B.a()
x=A.bbu(d-1)*2
r=w[x]
w.$flags&2&&B.w(w)
w[x]=r+1}r=s.y2
if((r&8191)===0){x=s.k4
x===$&&B.a()
x=x>2}else x=!1
if(x){u=r*8
r=s.id
r===$&&B.a()
x=s.fr
x===$&&B.a()
for(t=0;t<30;++t){w=s.p2
w===$&&B.a()
u+=w[t*2]*(5+$.b_M()[t])}u=A.jo(u,3)
w=s.U
w===$&&B.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.a()
return r===x-1},
XU(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.a()
if(q!==0){x=0
do{q=r.f
q===$&&B.a()
w=r.bj
w===$&&B.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.a()
u=q[w+x]&255;++x
if(v===0)r.uK(u,d)
else{t=$.b4G()[u]
r.uK(t+256+1,d)
s=$.b4F()[t]
if(s!==0)r.fX(u-$.bgy()[t],s);--v
t=A.bbu(v)
r.uK(t,e)
s=$.b_M()[t]
if(s!==0)r.fX(v-$.bgx()[t],s)}}while(x<r.y2)}r.uK(256,d)
r.X=d[513]},
agL(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.a()
u+=x[w*2];++w}while(w<256){x===$&&B.a()
v+=x[w*2];++w}this.y=v>A.jo(u,2)?0:1},
a5h(){var x=this,w=x.a6
w===$&&B.a()
if(w===16){w=x.a9
w===$&&B.a()
x.l8(w)
x.l8(A.jo(w,8))
x.a6=x.a9=0}else if(w>=8){w=x.a9
w===$&&B.a()
x.l8(w)
x.a9=A.jo(x.a9,8)
x.a6=x.a6-8}},
WZ(){var x=this,w=x.a6
w===$&&B.a()
if(w>8){w=x.a9
w===$&&B.a()
x.l8(w)
x.l8(A.jo(w,8))}else if(w>0){w=x.a9
w===$&&B.a()
x.l8(w)}x.a6=x.a9=0},
p5(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.a()
r=w-r
w=s.k4
w===$&&B.a()
if(w>0){if(s.y===2)s.agL()
s.p4.JS(s)
s.R8.JS(s)
v=s.anp()
w=s.b9
w===$&&B.a()
u=A.jo(w+3+7,3)
w=s.v
w===$&&B.a()
t=A.jo(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a3d(x,r,d)
else if(t===u){s.fX(2+(d?1:0),3)
s.XU($.b_O(),$.b4I())}else{s.fX(4+(d?1:0),3)
r=s.p4.b
r===$&&B.a()
x=s.R8.b
x===$&&B.a()
s.aCa(r+1,x+1,v+1)
x=s.p1
x===$&&B.a()
r=s.p2
r===$&&B.a()
s.XU(x,r)}s.a_C()
if(d)s.WZ()
s.fr=s.id
s.KY()},
apr(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.a()
x=r-5
x=65535>x?x:65535
for(r=d===D.nd;;){w=s.k2
w===$&&B.a()
if(w<=1){s.KP()
w=s.k2
v=w===0
if(v&&r)return 0
if(v)break}v=s.id
v===$&&B.a()
w=s.id=v+w
s.k2=0
v=s.fr
v===$&&B.a()
u=v+x
if(w>=u){s.k2=w-u
s.id=u
s.p5(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.a()
if(w-v>=t-262)s.p5(!1)}r=d===D.jw
s.p5(r)
return r?3:1},
a3d(d,e,f){var x,w=this
w.fX(f?1:0,3)
w.WZ()
w.X=8
w.l8(e)
w.l8(A.jo(e,8))
x=(~e>>>0)+65536&65535
w.l8(x)
w.l8(A.jo(x,8))
x=w.ax
x===$&&B.a()
w.aAx(x,d,e)},
KP(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
do{x=n.ay
x===$&&B.a()
w=n.k2
w===$&&B.a()
v=n.id
v===$&&B.a()
u=x-w-v
if(u===0&&v===0&&w===0){x=n.Q
x===$&&B.a()
u=x}else{x=n.Q
x===$&&B.a()
if(v>=x+x-262){w=n.ax
w===$&&B.a()
C.t.cR(w,0,x,w,x)
x=n.k1
t=n.Q
n.k1=x-t
n.id=n.id-t
x=n.fr
x===$&&B.a()
n.fr=x-t
x=n.cy
x===$&&B.a()
w=n.CW
w===$&&B.a()
v=w.$flags|0
s=x
r=s
do{--s
q=w[s]&65535
x=q>=t?q-t:0
v&2&&B.w(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&B.a()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&B.w(x)
x[s]=v}while(--r,r!==0)
u+=t}}x=m.c
w=m.d
w===$&&B.a()
if(x>=w)return
x=n.ax
x===$&&B.a()
r=n.aAF(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.a()
o=C.d.iB(p,o)
v=w[v+1]
w=n.dx
w===$&&B.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
app(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.nd,w=$.mA.a,v=0;;){u=m.k2
u===$&&B.a()
if(u<262){m.KP()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.a()
t=m.dy
t===$&&B.a()
t=C.d.iB(u,t)
u=m.ax
u===$&&B.a()
s=m.id
s===$&&B.a()
u=u[s+2]
r=m.dx
r===$&&B.a()
r=m.cx=((t^u&255)&r)>>>0
u=m.CW
u===$&&B.a()
t=u[r]
v=t&65535
q=m.ch
q===$&&B.a()
p=m.at
p===$&&B.a()
q.$flags&2&&B.w(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.w(u)
u[r]=s}if(v!==0){u=m.id
u===$&&B.a()
t=m.Q
t===$&&B.a()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&B.a()
if(u!==2)m.fx=m.a05(v)}u=m.fx
u===$&&B.a()
t=m.id
if(u>=3){t===$&&B.a()
o=m.yJ(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.mA.b
if(s===$.mA)B.a2(B.uX(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.a()
r=m.dy
r===$&&B.a()
r=C.d.iB(s,r)
s=m.ax
s===$&&B.a()
s=s[t+2]
q=m.dx
q===$&&B.a()
q=m.cx=((r^s&255)&q)>>>0
s=m.CW
s===$&&B.a()
r=s[q]
v=r&65535
p=m.ch
p===$&&B.a()
n=m.at
n===$&&B.a()
p.$flags&2&&B.w(p)
p[(t&n)>>>0]=r
s.$flags&2&&B.w(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&B.a()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&B.a()
r=C.d.iB(s,r)
u=t[u+1]
t=m.dx
t===$&&B.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.a()
t===$&&B.a()
o=m.yJ(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.p5(!1)}x=d===D.jw
m.p5(x)
return x?3:1},
apq(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.nd,w=$.mA.a,v=0;;){u=l.k2
u===$&&B.a()
if(u<262){l.KP()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.a()
t=l.dy
t===$&&B.a()
t=C.d.iB(u,t)
u=l.ax
u===$&&B.a()
s=l.id
s===$&&B.a()
u=u[s+2]
r=l.dx
r===$&&B.a()
r=l.cx=((t^u&255)&r)>>>0
u=l.CW
u===$&&B.a()
t=u[r]
v=t&65535
q=l.ch
q===$&&B.a()
p=l.at
p===$&&B.a()
q.$flags&2&&B.w(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.w(u)
u[r]=s}u=l.fx
u===$&&B.a()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.mA.b
if(s===$.mA)B.a2(B.uX(w))
if(u<s.b){u=l.id
u===$&&B.a()
t=l.Q
t===$&&B.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.a()
if(u!==2){u=l.a05(v)
l.fx=u}else u=t
s=!1
if(u<=5)if(l.ok!==1){if(u===3){s=l.id
s===$&&B.a()
s=s-l.k1>4096}}else s=!0
if(s){l.fx=2
u=t}}else u=t
t=l.k3
if(t>=3&&u<=t){u=l.id
u===$&&B.a()
o=u+l.k2-3
n=l.yJ(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.a()
r=l.dy
r===$&&B.a()
r=C.d.iB(s,r)
s=l.ax
s===$&&B.a()
s=s[t+2]
q=l.dx
q===$&&B.a()
q=l.cx=((r^s&255)&q)>>>0
s=l.CW
s===$&&B.a()
r=s[q]
v=r&65535
p=l.ch
p===$&&B.a()
m=l.at
m===$&&B.a()
p.$flags&2&&B.w(p)
p[(t&m)>>>0]=r
s.$flags&2&&B.w(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.p5(!1)}else{u=l.go
u===$&&B.a()
if(u!==0){u=l.ax
u===$&&B.a()
t=l.id
t===$&&B.a()
if(l.yJ(0,u[t-1]&255))l.p5(!1)
l.id=l.id+1
l.k2=l.k2-1}else{l.go=1
u=l.id
u===$&&B.a()
l.id=u+1
l.k2=l.k2-1}}}x=l.go
x===$&&B.a()
if(x!==0){x=l.ax
x===$&&B.a()
w=l.id
w===$&&B.a()
l.yJ(0,x[w-1]&255)
l.go=0}x=d===D.jw
l.p5(x)
return x?3:1},
a05(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.mA.bq().d,g=i.id
g===$&&B.a()
x=i.k3
x===$&&B.a()
w=i.Q
w===$&&B.a()
w-=262
v=g>w?g-w:0
u=$.mA.bq().c
w=i.at
w===$&&B.a()
t=i.ax
t===$&&B.a()
s=i.ch
s===$&&B.a()
r=i.id+258
q=g+x
p=t[q-1]
o=t[q]
if(i.k3>=$.mA.bq().a)h=h>>>2
q=i.k2
q===$&&B.a()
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
aAF(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.acl(f)
u=v.gC(0)
if(u===0)return 0
t=v.wG()
s=t.length
if(u>s)u=s
C.t.fj(d,e,e+u,t)
r.e+=u
r.d=A.bxc(t,r.d)
return u},
KY(){var x,w=this,v=w.x
v===$&&B.a()
x=w.f
x===$&&B.a()
w.b.aQr(x,v)
x=w.w
x===$&&B.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
arq(d){switch(d){case 0:return new A.kU(0,0,0,0,0)
case 1:return new A.kU(4,4,8,4,1)
case 2:return new A.kU(4,5,16,8,1)
case 3:return new A.kU(4,6,32,32,1)
case 4:return new A.kU(4,4,16,16,2)
case 5:return new A.kU(8,16,32,32,2)
case 6:return new A.kU(8,16,128,128,2)
case 7:return new A.kU(8,32,128,256,2)
case 8:return new A.kU(32,128,258,1024,2)
case 9:return new A.kU(32,258,258,4096,2)}return null}}
A.kU.prototype={}
A.aMZ.prototype={
arg(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&B.a()
x=e.c
x===$&&B.a()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&B.w(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&B.a()
o=q[p]
d.$flags&2&&B.w(d)
d[o*2+1]=0
for(n=p+1,p=w!=null,m=0;n<573;++n){l=q[n]
o=l*2
k=o+1
r=d[d[k]*2+1]+1
if(r>t){++m
r=t}d[k]=r
j=e.b
j===$&&B.a()
if(l>j)continue
j=x[r]
s&2&&B.w(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.b9
o===$&&B.a()
a0.b9=o+h*(r+i)
if(p){o=a0.v
o===$&&B.a()
a0.v=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&B.w(x)
x[g]=p-1
p=g+1
x[p]=x[p]+2
x[t]=x[t]-1
m-=2}while(m>0)
for(r=t;r!==0;--r){l=x[r]
while(l!==0){--n
f=q[n]
s=e.b
s===$&&B.a()
if(f>s)continue
s=f*2
p=s+1
o=d[p]
if(o!==r){k=a0.b9
k===$&&B.a()
a0.b9=k+(r-o)*d[s]
d[p]=r}--l}}},
JS(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&B.a()
x=h.c
x===$&&B.a()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&B.w(u)
u[o]=q
r&2&&B.w(s)
s[q]=0
p=q}else{x&2&&B.w(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&B.w(u)
u[n]=m
n=m*2
x&2&&B.w(g)
g[n]=1
r&2&&B.w(s)
s[m]=0
l=d.b9
l===$&&B.a()
d.b9=l-1
if(o){l=d.v
l===$&&B.a()
d.v=l-w[n+1]}}h.b=p
for(q=C.d.b2(n,2);q>=1;--q)d.Mv(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.w(u)
u[1]=o
d.Mv(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&B.w(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&B.w(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.Mv(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.arg(d)
A.brz(g,p,d.rx)}}
A.aUa.prototype={}
A.a5j.prototype={
a7D(d,e,f){var x=d.length,w=A.bns(D.nR,x<32768?x+64:null)
D.kn0.aIY(A.b1j(d,D.t3,null,null),w,e,!1,f)
return J.hf(C.t.gaF(w.c),w.c.byteOffset,w.b)},
o9(d){return this.a7D(d,null,15)}}
A.SQ.prototype={
K(){return"ByteOrder."+this.b}}
A.aqk.prototype={
gC(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){var x=this.b
x.toString
return x[C.d.Z(this.c,e)]},
ahy(d,e){var x=this.b
if(x==null)return A.b1j(B.b([],y.t),D.t3,null,null)
return A.b1j(x,this.a,d,e)},
wG(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gC(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.h(B.cU(v,0,w,"position",null))
return J.hf(C.t.gaF(s),t.b.byteOffset+t.c,x)}}
A.aql.prototype={
acl(d){var x=this,w=x.ahy(d,x.c)
x.c=x.c+w.gC(0)
return w}}
A.avm.prototype={
f8(d){var x,w,v=this
if(v.b===v.c.length)v.aqC()
x=v.c
w=v.b++
x.$flags&2&&B.w(x)
x[w]=d},
aQr(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.YO(w-u)
C.t.fj(v,x,w,d)
t.b+=e},
YO(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.t.fj(x,0,this.b,w)
this.c=x},
aqC(){return this.YO(null)},
gC(d){return this.b}}
A.avn.prototype={
aQs(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===D.nR){x.f8(v)
x.f8(u)
x.f8(t)
x.f8(w)}else{x.f8(w)
x.f8(t)
x.f8(u)
x.f8(v)}}}
A.a8a.prototype={
G(d){var x,w=B.bD(d,C.bz)
w=w==null?null:w.gd9()
w=B.E((w==null?C.aF:w).be(14)/14,1,2)
B.b7f(d)
w=B.a9(8,4,w-1)
w.toString
x=B.b([this.d,new B.ib(1,C.d0,this.c,null)],y.p)
return B.b8(x,C.p,C.j,C.bv,w)}}
A.dQ.prototype={
q(){var x=this.b
return++this.a<x.gC(x)},
gN(){return this.b.h(0,this.a)}}
A.mw.prototype={
K(){return"ChannelOrder."+this.b}}
A.yt.prototype={
d1(){return new A.yt(new Uint16Array(B.ct(this.a)))},
gci(){return D.fZ},
gC(d){return this.a.length},
gcH(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.fx
w=(x!=null?x:A.hL())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.fX(f)
w.$flags&2&&B.w(w)
w[e]=x}},
gbR(){return this.gac()},
gac(){var x,w=this.a
if(!C.cW.ga_(w)){w=w[0]
x=$.fx
w=(x!=null?x:A.hL())[w]}else w=0
return w},
gar(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.fx
x=(w!=null?w:A.hL())[x]}else if(w>1){x=x[1]
w=$.fx
x=(w!=null?w:A.hL())[x]}else x=0
return x},
gao(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.fx
x=(w!=null?w:A.hL())[x]}else if(w>2){x=x[2]
w=$.fx
x=(w!=null?w:A.hL())[x]}else x=0
return x},
gaA(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.fx
x=(w!=null?w:A.hL())[x]}else if(w>3){x=x[3]
w=$.fx
x=(w!=null?w:A.hL())[x]}else x=0
return x},
geS(){return this.a.length===2?this.gac():A.eI(this)},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1}
A.yu.prototype={
d1(){return new A.yu(new Float32Array(B.ct(this.a)))},
gci(){return D.fW},
gC(d){return this.a.length},
gcH(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.w(x)
x[e]=f}},
gbR(){var x=this.a
return!C.fa.ga_(x)?x[0]:0},
gac(){var x=this.a
return!C.fa.ga_(x)?x[0]:0},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
geS(){var x=this.a
if(x.length===2)x=!C.fa.ga_(x)?x[0]:0
else x=A.eI(this)
return x},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1}
A.yv.prototype={
d1(){return new A.yv(new Float64Array(B.ct(this.a)))},
gci(){return D.fX},
gC(d){return this.a.length},
gcH(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.w(x)
x[e]=f}},
gbR(){var x=this.a
return!C.ho.ga_(x)?x[0]:0},
gac(){var x=this.a
return!C.ho.ga_(x)?x[0]:0},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
geS(){var x=this.a
if(x.length===2)x=!C.ho.ga_(x)?x[0]:0
else x=A.eI(this)
return x},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1}
A.yw.prototype={
d1(){return new A.yw(new Int16Array(B.ct(this.a)))},
gci(){return D.iC},
gC(d){return this.a.length},
gcH(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.S(f)
w.$flags&2&&B.w(w)
w[e]=x}},
gbR(){var x=this.a
return!C.mb.ga_(x)?x[0]:0},
gac(){var x=this.a
return!C.mb.ga_(x)?x[0]:0},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geS(){var x=this.a
if(x.length===2)x=!C.mb.ga_(x)?x[0]:0
else x=A.eI(this)
return x},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1}
A.yx.prototype={
d1(){return new A.yx(new Int32Array(B.ct(this.a)))},
gci(){return D.iD},
gC(d){return this.a.length},
gcH(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.S(f)
w.$flags&2&&B.w(w)
w[e]=x}},
gbR(){var x=this.a
return!C.c4.ga_(x)?x[0]:0},
gac(){var x=this.a
return!C.c4.ga_(x)?x[0]:0},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geS(){var x=this.a
if(x.length===2)x=!C.c4.ga_(x)?x[0]:0
else x=A.eI(this)
return x},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1}
A.yy.prototype={
d1(){return new A.yy(new Int8Array(B.ct(this.a)))},
gci(){return D.iB},
gC(d){return this.a.length},
gcH(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.S(f)
w.$flags&2&&B.w(w)
w[e]=x}},
gbR(){var x=this.a
return!C.mc.ga_(x)?x[0]:0},
gac(){var x=this.a
return!C.mc.ga_(x)?x[0]:0},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geS(){var x=this.a
if(x.length===2)x=!C.mc.ga_(x)?x[0]:0
else x=A.eI(this)
return x},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1}
A.yA.prototype={
d1(){var x=this.b
x===$&&B.a()
return new A.yA(this.a,x)},
gci(){return D.fU},
gcH(){return null},
qV(d){var x
if(d<this.a){x=this.b
x===$&&B.a()
x=C.d.nR(x,7-d)&1}else x=0
return x},
uc(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.a()
this.b=e!==0?(x|C.d.iB(1,d))>>>0:(x&~(C.d.iB(1,d)&255))>>>0},
h(d,e){return this.qV(e)},
m(d,e,f){return this.uc(e,f)},
gbR(){return this.qV(0)},
gac(){return this.qV(0)},
gar(){return this.qV(this.a===2?0:1)},
gao(){return this.qV(this.a===2?0:2)},
gaA(){return this.qV(this.a===2?1:3)},
geS(){return this.a===2?this.qV(0):A.eI(this)},
xa(d,e,f,g){var x,w=this
w.uc(0,d)
x=w.a
if(x===2)w.uc(1,g)
else if(x>2){w.uc(1,e)
w.uc(2,f)
w.uc(3,g)}},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
gC(d){return this.a}}
A.yB.prototype={
d1(){return new A.yB(new Uint16Array(B.ct(this.a)))},
gci(){return D.iz},
gC(d){return this.a.length},
gcH(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.S(f)
w.$flags&2&&B.w(w)
w[e]=x}},
gbR(){var x=this.a
return!C.cW.ga_(x)?x[0]:0},
gac(){var x=this.a
return!C.cW.ga_(x)?x[0]:0},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geS(){var x=this.a
if(x.length===2)x=!C.cW.ga_(x)?x[0]:0
else x=A.eI(this)
return x},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1}
A.yC.prototype={
d1(){var x=this.b
x===$&&B.a()
return new A.yC(this.a,x)},
gci(){return D.fV},
gcH(){return null},
qW(d){var x
if(d<this.a){x=this.b
x===$&&B.a()
x=C.d.nR(x,6-(d<<1>>>0))&3}else x=0
return x},
ud(d,e){var x,w,v
if(d>=this.a)return
x=D.aPo[d]
w=C.b.S(e)
v=this.b
v===$&&B.a()
this.b=(v&x|C.d.iB(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.qW(e)},
m(d,e,f){return this.ud(e,f)},
gbR(){return this.qW(0)},
gac(){return this.qW(0)},
gar(){return this.qW(this.a===2?0:1)},
gao(){return this.qW(this.a===2?0:2)},
gaA(){return this.qW(this.a===2?1:3)},
geS(){return this.a===2?this.qW(0):A.eI(this)},
xa(d,e,f,g){var x,w=this
w.ud(0,d)
x=w.a
if(x===2)w.ud(1,g)
else if(x>2){w.ud(1,e)
w.ud(2,f)
w.ud(3,g)}},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
gC(d){return this.a}}
A.yD.prototype={
d1(){return new A.yD(new Uint32Array(B.ct(this.a)))},
gci(){return D.iA},
gC(d){return this.a.length},
gcH(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.S(f)
w.$flags&2&&B.w(w)
w[e]=x}},
gbR(){var x=this.a
return!C.hp.ga_(x)?x[0]:0},
gac(){var x=this.a
return!C.hp.ga_(x)?x[0]:0},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geS(){var x=this.a
if(x.length===2)x=!C.hp.ga_(x)?x[0]:0
else x=A.eI(this)
return x},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1}
A.yE.prototype={
d1(){return new A.yE(this.a,new Uint8Array(B.ct(this.b)))},
gci(){return D.fY},
gcH(){return null},
qX(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?C.d.nR(x[0],4-(d<<2>>>0))&15:C.d.nR(x[1],4-((d&1)<<2))&15}return x},
ue(d,e){var x,w,v,u
if(d>=this.a)return
x=C.d.a1(C.b.S(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.w(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.w(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.qX(e)},
m(d,e,f){return this.ue(e,f)},
gbR(){return this.qX(0)},
gac(){return this.qX(0)},
gar(){return this.qX(this.a===2?0:1)},
gao(){return this.qX(this.a===2?0:2)},
gaA(){return this.qX(this.a===2?1:3)},
geS(){return this.a===2?this.qX(0):A.eI(this)},
xa(d,e,f,g){var x,w=this
w.ue(0,d)
x=w.a
if(x===2)w.ue(1,g)
else if(x>2){w.ue(1,e)
w.ue(2,f)
w.ue(3,g)}},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
gC(d){return this.a}}
A.u6.prototype={
alU(d,e,f,g){var x=this.a
x.$flags&2&&B.w(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
d1(){return new A.u6(new Uint8Array(B.ct(this.a)))},
gci(){return D.ce},
gC(d){return this.a.length},
gcH(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.S(f)
w.$flags&2&&B.w(w)
w[e]=x}},
gbR(){var x=this.a
return!C.t.ga_(x)?x[0]:0},
gac(){var x=this.a
return!C.t.ga_(x)?x[0]:0},
gar(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:255
return x},
geS(){var x=this.a
if(x.length===2)x=!C.t.ga_(x)?x[0]:0
else x=A.eI(this)
return x},
gT(d){return new A.dQ(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gt(e)
w=B.Q(this,B.l(this).i("m.E"))
x=x===B.ap(w)}return x},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1}
A.ajL.prototype={}
A.Ti.prototype={}
A.hM.prototype={
K(){return"Format."+this.b}}
A.G9.prototype={
K(){return"FormatType."+this.b}}
A.FT.prototype={
Bt(d){var x=$.b5e()
if(!x.al(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dC(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.q();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dC(q,q.r,q.e);q.q();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Bt(o)+"\n"):r+("\t"+j.Bt(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dC(q,q.r,q.e);o.q();){m=o.d
r+=m+"\n"
if(!q.al(m))q.m(0,m,new A.on(B.q(v,u),new A.uR(B.q(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dC(m,m.r,m.e);m.q();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Bt(k)+"\n"):r+("\t"+j.Bt(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.Wb.prototype={}
A.uR.prototype={
am1(d){d.a.aK(0,new A.apQ(this))},
al(d){return this.a.al(d)},
h(d,e){var x=this.a
if(!x.al(e))x.m(0,e,new A.on(B.q(y.S,y.r),new A.uR(B.q(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.on.prototype={
aH3(d){d.a.aK(0,new A.apR(this))
d.b.a.aK(0,new A.apS(this))},
al(d){return this.a.al(d)},
h(d,e){if(typeof e=="string")e=D.Gm.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=D.Gm.h(0,e)
if(!B.iD(e))return
if(f instanceof A.zx)this.a.m(0,e,f)
else{x=$.b5e().h(0,e)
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
gj0(){var x=this.a.h(0,274)
return x==null?null:x.S(0)},
sj0(d){this.a.F(0,274)}}
A.qG.prototype={
K(){return"IfdValueType."+this.b}}
A.zx.prototype={}
A.ao5.prototype={
K(){return"FrameType."+this.b}}
A.hP.prototype={
gdu(){var x=this.x
return x===$?this.x=B.b([],y.g):x},
am4(d,e,f,g){var x,w,v,u=this,t=d.gci(),s=d.gni(),r=d.a
u.Ya(g,e,t,s,r==null?null:r.gcH())
t=d.b
if(t!=null)u.b=B.He(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=B.He(t,s,s)}u.gdu().push(u)
if(!f){x=d.gdu().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.nY(A.Xi((v===$?d.x=B.b([],t):v)[w],e,!1,g))}}},
am2(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.He(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=B.He(s,x,x)}t.gdu().push(t)
if(!e&&d.gdu().length>1){w=d.gdu().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.nY(A.ln((u===$?d.x=B.b([],s):u)[v],!1,!1))}}},
am3(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdu().push(j)
if(a5>4)throw B.h(A.b7H("An Image can only have 1-4 channels."))
if(a5===3)a6=D.nX
else if(a5===4)a6=D.nW
else{x=a5===1?D.tx:D.tw
a6=x}if(a5===1)a6=D.tx
else if(a5===2)a6=D.tw
else if(a5===3){if(a6!==D.nX&&a6!==D.tv)a6=D.nX}else if(a5===4)if(a6!==D.ts&&a6!==D.nW&&a6!==D.tt&&a6!==D.tu)a6=D.nW
j.a_y(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.d4(x.gaF(x))
v=J.hf(e,f,null)
if(h===D.fU)a9=C.b.dD(b1*a5/8)
else if(h===D.fV){x=C.b.dD(b1*a5/4)
a9=x}else{x=b1*a5
if(h===D.fY)x=C.b.dD(x/2)
else{u=D.k4R.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.giq()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)C.t.fj(w,r,r+s,B.Lo(v,q,q+s))
if(a5===3&&a6===D.tv)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.gac()
o.sac(o.gao())
o.sao(n)}else{x=a5===4
if(x&&a6===D.tt)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.gac()
m=o.gar()
l=o.gao()
o.sac(o.gaA())
o.sar(l)
o.sao(m)
o.saA(n)}else if(x&&a6===D.tu)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.gac()
m=o.gar()
l=o.gao()
o.sac(o.gaA())
o.sar(n)
o.sao(m)
o.saA(l)}else if(x&&a6===D.ts)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.gac()
m=o.gar()
l=o.gao()
k=o.gaA()
o.sac(l)
o.sar(m)
o.sao(n)
o.saA(k)}}},
nY(d){var x=this
d.z=x.gdu().length
if(x.gdu().length===0||C.c.gan(x.gdu())!==d)x.gdu().push(d)
return d},
a_y(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.h(B.bR("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.Wa(f)
this.Ya(d,e,g,i,j)},
Ya(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=C.b.dD(d*g/8)
w=new A.zz($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.dD(d/8)
w=new A.zz($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=C.b.dD(d*(g<<1>>>0)/8)
w=new A.zB($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.dD(d/4)
w=new A.zB($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?C.b.dD(d*1.5):C.b.dD(d/2)
w=new A.zC($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.dD(d/2)
w=new A.zC($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.oo(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.oo(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.zA(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.zA(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=new A.GD(new Uint32Array(d*e*g),d,e,g)
break
case 6:v.a=new A.GC(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.GA(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.GB(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=new A.Gx(new Uint16Array(d*e*g),d,e,g)
break
case 10:v.a=new A.Gy(new Float32Array(d*e*g),d,e,g)
break
case 11:v.a=new A.Gz(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gcV()+", "+x.gb7()+", "+x.gci().b+", "+x.gni()+")"},
gcV(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gb7(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gci(){var x=this.a
x=x==null?null:x.gci()
return x==null?D.ce:x},
gjd(){var x=this.a
x=x==null?null:x.gjd()
return x==null?D.eV:x},
gn3(){var x=this.e
return x==null?this.e=new A.FT(B.q(y.N,y.P)):x},
gT(d){var x=this.a
return x.gT(x)},
wG(){var x=this.a
x=x==null?null:J.d4(x.gaF(x))
if(x==null){x=this.a
x=x==null?null:x.gaF(x)
if(x==null)x=C.t.gaF(new Uint8Array(0))
x=J.d4(x)}return x},
gni(){var x=this.a
x=x==null?null:x.gcH()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gA1(){var x=this.a
return(x==null?null:x.gcH())!=null},
h4(d,e,f,g){var x=this.a
x=x==null?null:x.h4(d,e,f,g)
if(x==null)x=new A.u6(new Uint8Array(0))
return x},
cs(d,e,f){var x=this.a
x=x==null?null:x.cs(d,e,f)
return x==null?new A.eD():x},
jB(d,e){return this.cs(d,e,null)},
eE(d,e){if(d<0||d>=this.gcV()||e<0||e>=this.gb7())return new A.eD()
return this.cs(d,e,null)},
TG(d,e,f){switch(f.a){case 0:return this.eE(C.b.S(d),C.b.S(e))
case 1:case 3:return this.afX(d,e)
case 2:return this.afW(d,e)}},
afX(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=C.b.S(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=C.b.S(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.aqb(v,u)
t=e.eE(a0,x)
s=w>=e.gb7()?t:e.eE(a0,w)
r=a1>=e.gcV()?t:e.eE(a1,x)
q=a1>=e.gcV()||w>=e.gb7()?t:e.eE(a1,w)
p=t.gaA()
o=r.gaA()
n=s.gaA()
m=q.gaA()
l=d.$4(p,o,n,m)
if(e.gni()===2||e.gni()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gaA()
o=r.gaA()
n=s.gaA()
m=q.gaA()
d=t.gac()
j=r.gac()
i=s.gac()
h=q.gac()
g=A.Ro(d,j,i,h,p,o,n,m,v,u,l)
d=t.gar()
j=r.gar()
i=s.gar()
h=q.gar()
f=A.Ro(d,j,i,h,p,o,n,m,v,u,l)
d=t.gao()
j=r.gao()
i=s.gao()
h=q.gao()
return e.h4(g,f,A.Ro(d,j,i,h,p,o,n,m,v,u,l),l)}return e.h4(d.$4(t.gac(),r.gac(),s.gac(),q.gac()),d.$4(t.gar(),r.gar(),s.gar(),q.gar()),d.$4(t.gao(),r.gao(),s.gao(),q.gao()),l)},
afW(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=C.b.S(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=C.b.S(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.aqa()
r=e8.eE(f0,x)
q=r.gaA()
p=f1<0
o=!p
n=!o||w<0?r:e8.eE(f1,w)
m=w<0
l=m?r:e8.eE(f0,w)
k=m||f2>=e8.gcV()?r:e8.eE(f2,w)
j=f3>=e8.gcV()||m?r:e8.eE(f3,w)
i=n.gaA()
h=l.gaA()
g=k.gaA()
f=j.gaA()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.eE(f1,x)
a1=f2>=e8.gcV()?r:e8.eE(f2,x)
a2=f3>=e8.gcV()?r:e8.eE(f3,x)
a3=a0.gaA()
a4=a1.gaA()
a5=a2.gaA()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gb7()?r:e8.eE(f1,v)
a9=v>=e8.gb7()?r:e8.eE(f0,v)
b0=f2>=e8.gcV()||v>=e8.gb7()?r:e8.eE(f2,v)
b1=f3>=e8.gcV()||v>=e8.gb7()?r:e8.eE(f3,v)
b2=a8.gaA()
b3=a9.gaA()
b4=b0.gaA()
b5=b1.gaA()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gb7()?r:e8.eE(f1,u)
b9=u>=e8.gb7()?r:e8.eE(f0,u)
c0=f2>=e8.gcV()||u>=e8.gb7()?r:e8.eE(f2,u)
c1=f3>=e8.gcV()||u>=e8.gb7()?r:e8.eE(f3,u)
c2=b8.gaA()
c3=b9.gaA()
c4=c0.gaA()
c5=c1.gaA()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjd()!==D.kQ
p=e8.a
d0=p==null?null:p.gcT()
if(d0==null)d0=0
d1=e8.gjd()===D.kP?-d0-1:0
if(e8.gni()===2||e8.gni()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aF_(B.b([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
d3=e9.$5(t,n.gac(),l.gac(),k.gac(),j.gac())
d4=e9.$5(t,n.gar(),l.gar(),k.gar(),j.gar())
d5=e9.$5(t,n.gao(),l.gao(),k.gao(),j.gao())
d6=e9.$5(t,a0.gac(),r.gac(),a1.gac(),a2.gac())
d7=e9.$5(t,a0.gar(),r.gar(),a1.gar(),a2.gar())
d8=e9.$5(t,a0.gao(),r.gao(),a1.gao(),a2.gao())
d9=e9.$5(t,a8.gac(),a9.gac(),b0.gac(),b1.gac())
e0=e9.$5(t,a8.gar(),a9.gar(),b0.gar(),b1.gar())
e1=e9.$5(t,a8.gao(),a9.gao(),b0.gao(),b1.gao())
e2=e9.$5(t,b8.gac(),b9.gac(),c0.gac(),c1.gac())
e3=e9.$5(t,b8.gar(),b9.gar(),c0.gar(),c1.gar())
e4=e9.$5(t,b8.gao(),b9.gao(),c0.gao(),c1.gao())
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
return e8.h4(e9,p,o,m)}return e8.h4(e5,e6,e7,c8)},
aF_(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gaA()
p[w]=v
if(v!==0)x=(x|C.d.kC(1,w))>>>0}u=A.bdV(p,e,f)
for(w=0;w<16;++w){t=d[w].gac()
o[w]=t}s=A.b1e(A.b3w(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gar()
o[w]=t}r=A.b1e(A.b3w(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gao()
o[w]=t}q=A.b1e(A.b3w(o,p,u,g),o,x)
if(!h)return this.h4(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.h4(s,r,q,t)},
x9(d,e,f){var x=this.a,w=x==null?null:x.gcH()
if(w!=null){x=this.a
if(x!=null)x.km(d,e,A.Rv(w,f))
return}x=this.a
if(x!=null)x.hJ(d,e,f.gac(),f.gar(),f.gao(),f.gaA())},
a6c(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gci()
x=D.GL.h(0,a3)
w=!1
if(a3===a1.gci())if(a5===a1.gni()){v=a1.a
w=(v==null?a2:v.gcH())==null}if(w){u=A.ln(a1,!1,!1)
return u}w=a1.gdu()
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
p=p==null?a2:A.Wa(p)
u=A.b1c(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.He(q,v,v):a2
q=u.a
n=q==null?a2:q.gcH()
q=u.a
q=q==null?a2:q.gcH()
m=q==null?a2:q.gci()
if(m==null)m=a3
if(n!=null){l=B.q(s,s)
q=r.a
k=q==null?a2:q.cs(0,0,a2)
if(k==null)k=new A.eD()
for(q=u.a,q=q.gT(q),p=n.b>3,j=0;q.q();){i=q.gN()
h=C.b.bp(k.gkU()*255)
g=C.b.bp(k.gkh()*255)
f=C.b.bp(k.gkI()*255)
e=p?C.b.bp(k.gkF()*255):0
d=(C.d.a1(h,0,255)|C.d.a1(g,0,255)<<8|C.d.a1(f,0,255)<<16|C.d.a1(e,0,255)<<24)>>>0
if(l.al(d)){o=l.h(0,d)
o.toString
i.sbR(o)}else{l.m(0,d,j)
i.sbR(j)
a0=A.bdL(k,x,m,a5,a2)
if(p)n.aQB(j,a0.gac(),a0.gar(),a0.gao(),a0.gaA())
else n.aQA(j,a0.gac(),a0.gar(),a0.gao());++j}k.q()}}else if(!A.bm6(r,u,x))A.b7K(r,u,x)
t=u
break}t.toString
return t},
aH1(d,e){return this.a6c(null,d,e)}}
A.hv.prototype={
gcH(){return null}}
A.Gx.prototype={
lm(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.ct(w))
return new A.Gx(w,x.a,x.b,x.c)},
gci(){return D.fZ},
gjd(){return D.kQ},
gaF(d){return C.cW.gaF(this.d)},
gli(){return 16},
giq(){return this.a*this.c*2},
gT(d){return A.b99(this)},
gC(d){return this.d.byteLength},
gcT(){return 1},
h4(d,e,f,g){var x=new Uint16Array(4),w=new A.yt(x)
x[0]=A.fX(d)
x[1]=A.fX(e)
x[2]=A.fX(f)
x[3]=A.fX(g)
x=w
return x},
cs(d,e,f){var x,w
if(f==null||!(f instanceof A.vy)||f.d!==this)f=A.b99(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x=this.c,w=this.d,v=A.fX(f)
w.$flags&2&&B.w(w)
w[e*this.a*x+d*x]=v},
hJ(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.fX(f)
v.$flags&2&&B.w(v)
v[w]=u
if(x===2)v[w+1]=A.fX(i)
else if(x>2){v[w+1]=A.fX(g)
v[w+2]=A.fX(h)
if(x>3)v[w+3]=A.fX(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.Gy.prototype={
lm(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.ct(w))
return new A.Gy(w,x.a,x.b,x.c)},
gci(){return D.fW},
gjd(){return D.kQ},
gaF(d){return C.fa.gaF(this.d)},
gli(){return 32},
gT(d){return A.b9a(this)},
gC(d){return this.d.byteLength},
gcT(){return 1},
giq(){return this.a*this.c*4},
h4(d,e,f,g){var x=A.bjo(d,e,f,g)
return x},
cs(d,e,f){var x,w
if(f==null||!(f instanceof A.vz)||f.d!==this)f=A.b9a(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.w(w)
w[e*this.a*x+d*x]=f},
hJ(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.w(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.Gz.prototype={
lm(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.ct(w))
return new A.Gz(w,x.a,x.b,x.c)},
gci(){return D.fX},
gjd(){return D.kQ},
gaF(d){return C.ho.gaF(this.d)},
gC(d){return this.d.byteLength},
gli(){return 64},
gT(d){return A.b9b(this)},
gcT(){return 1},
giq(){return this.a*this.c*8},
h4(d,e,f,g){var x=new Float64Array(4),w=new A.yv(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cs(d,e,f){var x,w
if(f==null||!(f instanceof A.vA)||f.d!==this)f=A.b9b(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.w(w)
w[e*this.a*x+d*x]=f},
hJ(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.w(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.GA.prototype={
lm(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.ct(w))
return new A.GA(w,x.a,x.b,x.c)},
gci(){return D.iC},
gjd(){return D.kP},
gaF(d){return C.mb.gaF(this.d)},
gT(d){return A.b9c(this)},
gC(d){return this.d.byteLength},
gcT(){return 32767},
gli(){return 16},
giq(){return this.a*this.c*2},
h4(d,e,f,g){var x=C.b.S(d),w=C.b.S(e),v=C.b.S(f),u=C.b.S(g),t=new Int16Array(4),s=new A.yw(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cs(d,e,f){var x,w
if(f==null||!(f instanceof A.vB)||f.d!==this)f=A.b9c(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x=this.c,w=this.d,v=C.b.S(f)
w.$flags&2&&B.w(w)
w[e*this.a*x+d*x]=v},
hJ(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.S(f)
v.$flags&2&&B.w(v)
v[w]=u
if(x===2)v[w+1]=C.b.S(i)
else if(x>2){v[w+1]=C.b.S(g)
v[w+2]=C.b.S(h)
if(x>3)v[w+3]=C.b.S(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.GB.prototype={
lm(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.ct(w))
return new A.GB(w,x.a,x.b,x.c)},
gci(){return D.iD},
gjd(){return D.kP},
gaF(d){return C.c4.gaF(this.d)},
gli(){return 32},
giq(){return this.a*this.c*4},
gT(d){return A.b9d(this)},
gC(d){return this.d.byteLength},
gcT(){return 2147483647},
h4(d,e,f,g){var x=C.b.S(d),w=C.b.S(e),v=C.b.S(f),u=C.b.S(g),t=new Int32Array(4),s=new A.yx(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cs(d,e,f){var x,w
if(f==null||!(f instanceof A.vC)||f.d!==this)f=A.b9d(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x=this.c,w=this.d,v=C.b.S(f)
w.$flags&2&&B.w(w)
w[e*this.a*x+d*x]=v},
hJ(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.S(f)
v.$flags&2&&B.w(v)
v[w]=u
if(x===2)v[w+1]=C.b.S(i)
else if(x>2){v[w+1]=C.b.S(g)
v[w+2]=C.b.S(h)
if(x>3)v[w+3]=C.b.S(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.GC.prototype={
lm(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.ct(w))
return new A.GC(w,x.a,x.b,x.c)},
gci(){return D.iB},
gjd(){return D.kP},
gaF(d){return C.mc.gaF(this.d)},
giq(){return this.a*this.c},
gT(d){return A.b9e(this)},
gC(d){return this.d.byteLength},
gcT(){return 127},
gli(){return 8},
h4(d,e,f,g){var x=C.b.S(d),w=C.b.S(e),v=C.b.S(f),u=C.b.S(g),t=new Int8Array(4),s=new A.yy(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cs(d,e,f){var x,w
if(f==null||!(f instanceof A.vD)||f.d!==this)f=A.b9e(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x=this.c,w=this.d,v=C.b.S(f)
w.$flags&2&&B.w(w)
w[e*(this.a*x)+d*x]=v},
hJ(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.b.S(f)
v.$flags&2&&B.w(v)
v[w]=u
if(x===2)v[w+1]=C.b.S(i)
else if(x>2){v[w+1]=C.b.S(g)
v[w+2]=C.b.S(h)
if(x>3)v[w+3]=C.b.S(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.zz.prototype={
aQG(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.az()
this.d=x},
lm(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.ct(v))}x=w.f
x=x==null?null:x.d1()
return new A.zz(v,w.e,x,w.a,w.b,w.c)},
gci(){return D.fU},
gjd(){return D.eV},
gC(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gcT(){var x=this.f
x=x==null?null:x.gcT()
return x==null?1:x},
gaF(d){var x=this.d
x===$&&B.a()
return C.t.gaF(x)},
gli(){return 1},
gT(d){return A.awY(this)},
h4(d,e,f,g){var x=new A.yA(4,0)
x.xa(C.b.S(d),C.b.S(e),C.b.S(f),C.b.S(g))
return x},
cs(d,e,f){if(f==null||!(f instanceof A.vE)||f.f!==this)f=A.awY(this)
f.lW(d,e)
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.awY(w):x).lW(d,e)
w.r.hQ(0,f)},
hJ(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.awY(v):x).lW(d,e)
x=v.r
w=x.f.c
if(w>0){x.hQ(0,f)
if(w===2)x.hQ(1,i)
else if(w>2){x.hQ(1,g)
x.hQ(2,h)
if(w>3)x.hQ(3,i)}}},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
giq(){return this.e},
gcH(){return this.f}}
A.zA.prototype={
lm(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.ct(v))
x=w.e
x=x==null?null:x.d1()
return new A.zA(v,x,w.a,w.b,w.c)},
gci(){return D.iz},
gjd(){return D.eV},
gaF(d){return C.cW.gaF(this.d)},
gli(){return 16},
gcT(){var x=this.e
x=x==null?null:x.gcT()
return x==null?65535:x},
giq(){return this.a*this.c*2},
gT(d){return A.b9f(this)},
gC(d){return this.d.byteLength},
h4(d,e,f,g){var x=C.b.S(d),w=C.b.S(e),v=C.b.S(f),u=C.b.S(g),t=new Uint16Array(4),s=new A.yB(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cs(d,e,f){var x,w
if(f==null||!(f instanceof A.vF)||f.d!==this)f=A.b9f(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x=this.c,w=this.d,v=C.b.S(f)
w.$flags&2&&B.w(w)
w[e*this.a*x+d*x]=v},
hJ(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.S(f)
v.$flags&2&&B.w(v)
v[w]=u
if(x===2)v[w+1]=C.b.S(i)
else if(x>2){v[w+1]=C.b.S(g)
v[w+2]=C.b.S(h)
if(x>3)v[w+3]=C.b.S(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gcH(){return this.e}}
A.zB.prototype={
aQH(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.az()
this.d=x},
lm(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.ct(v))}x=w.f
x=x==null?null:x.d1()
return new A.zB(v,w.e,x,w.a,w.b,w.c)},
gci(){return D.fV},
gjd(){return D.eV},
gli(){return 2},
gaF(d){var x=this.d
x===$&&B.a()
return C.t.gaF(x)},
gT(d){return A.awZ(this)},
gC(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gcT(){var x=this.f
x=x==null?null:x.gcT()
return x==null?3:x},
h4(d,e,f,g){var x=new A.yC(4,0)
x.xa(C.b.S(d),C.b.S(e),C.b.S(f),C.b.S(g))
return x},
cs(d,e,f){if(f==null||!(f instanceof A.vG)||f.f!==this)f=A.awZ(this)
f.lW(d,e)
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.awZ(w):x).lW(d,e)
w.r.hR(0,f)},
hJ(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.awZ(v):x).lW(d,e)
x=v.r
w=x.f.c
if(w>0){x.hR(0,f)
if(w===2)x.hR(1,i)
else if(w>2){x.hR(1,g)
x.hR(2,h)
if(w>3)x.hR(3,i)}}},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
giq(){return this.e},
gcH(){return this.f}}
A.GD.prototype={
lm(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.ct(w))
return new A.GD(w,x.a,x.b,x.c)},
gci(){return D.iA},
gjd(){return D.eV},
gaF(d){return C.hp.gaF(this.d)},
giq(){return this.a*this.c*4},
gli(){return 32},
gcT(){return 4294967295},
gT(d){return A.b9g(this)},
gC(d){return this.d.byteLength},
h4(d,e,f,g){var x=C.b.S(d),w=C.b.S(e),v=C.b.S(f),u=C.b.S(g),t=new Uint32Array(4),s=new A.yD(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cs(d,e,f){var x,w
if(f==null||!(f instanceof A.vH)||f.d!==this)f=A.b9g(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x=this.c,w=this.d,v=C.b.S(f)
w.$flags&2&&B.w(w)
w[e*this.a*x+d*x]=v},
hJ(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.S(f)
v.$flags&2&&B.w(v)
v[w]=u
if(x===2)v[w+1]=C.b.S(i)
else if(x>2){v[w+1]=C.b.S(g)
v[w+2]=C.b.S(h)
if(x>3)v[w+3]=C.b.S(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.zC.prototype={
aQI(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.az()
this.d=x},
lm(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.ct(v))}x=w.f
x=x==null?null:x.d1()
return new A.zC(v,w.e,x,w.a,w.b,w.c)},
gci(){return D.fY},
gjd(){return D.eV},
gaF(d){var x=this.d
x===$&&B.a()
return C.t.gaF(x)},
gT(d){return A.ax_(this)},
gC(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gcT(){var x=this.f
x=x==null?null:x.gcT()
return x==null?15:x},
gli(){return 4},
h4(d,e,f,g){var x=C.b.S(d),w=C.b.S(e),v=C.b.S(f),u=C.b.S(g),t=new A.yE(4,new Uint8Array(2))
t.xa(x,w,v,u)
x=t
return x},
cs(d,e,f){if(f==null||!(f instanceof A.vI)||f.e!==this)f=A.ax_(this)
f.lW(d,e)
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.ax_(w):x).lW(d,e)
w.r.hU(0,f)},
hJ(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.ax_(v):x).lW(d,e)
x=v.r
w=x.e.c
if(w>0){x.hU(0,f)
if(w===2)x.hU(1,i)
else if(w>2){x.hU(1,g)
x.hU(2,h)
if(w>3)x.hU(3,i)}}},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
giq(){return this.e},
gcH(){return this.f}}
A.oo.prototype={
lm(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.ct(v))
x=w.e
x=x==null?null:x.d1()
return new A.oo(v,x,w.a,w.b,w.c)},
gci(){return D.ce},
gjd(){return D.eV},
gaF(d){return C.t.gaF(this.d)},
giq(){return this.a*this.c},
gli(){return 8},
gT(d){return A.b9h(this)},
gC(d){return this.d.byteLength},
gcT(){var x=this.e
x=x==null?null:x.gcT()
return x==null?255:x},
h4(d,e,f,g){var x=C.b.S(C.b.a1(d,0,255)),w=C.b.S(C.b.a1(e,0,255)),v=C.b.S(C.b.a1(f,0,255)),u=C.b.S(C.b.a1(g,0,255)),t=new A.Ti(new Uint8Array(4))
t.alU(x,w,v,u)
x=t
return x},
cs(d,e,f){var x,w
if(f==null||!(f instanceof A.vJ)||f.d!==this)f=A.b9h(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jB(d,e){return this.cs(d,e,null)},
km(d,e,f){var x=this.c,w=this.d,v=C.b.S(f)
w.$flags&2&&B.w(w)
w[e*(this.a*x)+d*x]=v},
hJ(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.b.S(f)
v.$flags&2&&B.w(v)
v[w]=u
if(x===2)v[w+1]=C.b.S(i)
else if(x>2){v[w+1]=C.b.S(g)
v[w+2]=C.b.S(h)
if(x>3)v[w+3]=C.b.S(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gcH(){return this.e}}
A.GP.prototype={
K(){return"Interpolation."+this.b}}
A.vy.prototype={
d1(){var x=this
return new A.vy(x.a,x.b,x.c,x.d)},
gci(){return D.fZ},
gC(d){return this.d.c},
gcH(){return null},
gjz(){return this.a},
gkZ(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.fx
w=(x!=null?x:A.hL())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.fX(f)
v.$flags&2&&B.w(v)
v[x+e]=w}},
gbR(){return this.gac()},
sbR(d){this.sac(d)},
gac(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.fx
w=(x!=null?x:A.hL())[w]}else w=0
return w},
sac(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.fX(d)
v.$flags&2&&B.w(v)
v[x]=w}},
gar(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.fx
x=(w!=null?w:A.hL())[x]}else if(w>1){x=x.d[this.c+1]
w=$.fx
x=(w!=null?w:A.hL())[x]}else x=0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.fX(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=A.fX(d)
w.$flags&2&&B.w(w)
w[v+1]=x}},
gao(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.fx
x=(w!=null?w:A.hL())[x]}else if(w>2){x=x.d[this.c+2]
w=$.fx
x=(w!=null?w:A.hL())[x]}else x=0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.fX(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=A.fX(d)
w.$flags&2&&B.w(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.fx
x=(w!=null?w:A.hL())[x]}else if(w>3){x=x.d[this.c+3]
w=$.fx
x=(w!=null?w:A.hL())[x]}else x=1
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.fX(d)
w.$flags&2&&B.w(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.fX(d)
w.$flags&2&&B.w(w)
w[v+3]=x}},
gkU(){return this.gac()/1},
gkh(){return this.gar()/1},
gkI(){return this.gao()/1},
gkF(){return this.gaA()/1},
geS(){return this.d.c===2?this.gac():A.eI(this)},
cM(d){var x=this
if(x.d.c>0){x.sac(d.gac())
x.sar(d.gar())
x.sao(d.gao())
x.saA(d.gaA())}},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vy){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=J.bi(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vz.prototype={
d1(){var x=this
return new A.vz(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcH(){return null},
gci(){return D.fW},
gjz(){return this.a},
gkZ(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&B.w(w)
w[x+e]=f}},
gbR(){return this.gac()},
sbR(d){this.sac(d)},
gac(){var x=this.d
return x.c>0?x.d[this.c]:0},
sac(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.w(w)
w[x]=d}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sar(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w+1]=d}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sao(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w+2]=d}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saA(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w+3]=d}},
gkU(){return this.gac()/1},
gkh(){return this.gar()/1},
gkI(){return this.gao()/1},
gkF(){return this.gaA()/1},
geS(){return this.d.c===2?this.gac():A.eI(this)},
cM(d){var x=this
x.sac(d.gac())
x.sar(d.gar())
x.sao(d.gao())
x.saA(d.gaA())},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vz){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=J.bi(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vA.prototype={
d1(){var x=this
return new A.vA(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcH(){return null},
gci(){return D.fX},
gjz(){return this.a},
gkZ(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w=this.d
if(e<w.c){w=w.d
x=this.c
w.$flags&2&&B.w(w)
w[x+e]=f}},
gbR(){return this.gac()},
sbR(d){this.sac(d)},
gac(){var x=this.d
return x.c>0?x.d[this.c]:0},
sac(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.w(w)
w[x]=d}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sar(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w+1]=d}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sao(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w+2]=d}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saA(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.w(x)
x[w+3]=d}},
gkU(){return this.gac()/1},
gkh(){return this.gar()/1},
gkI(){return this.gao()/1},
gkF(){return this.gaA()/1},
geS(){return this.d.c===2?this.gac():A.eI(this)},
cM(d){var x=this
x.sac(d.gac())
x.sar(d.gar())
x.sao(d.gao())
x.saA(d.gaA())},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vA){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=J.bi(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vB.prototype={
d1(){var x=this
return new A.vB(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcH(){return null},
gci(){return D.iC},
gjz(){return this.a},
gkZ(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.S(f)
v.$flags&2&&B.w(v)
v[x+e]=w}},
gbR(){return this.gac()},
sbR(d){this.sac(d)},
gac(){var x=this.d
return x.c>0?x.d[this.c]:0},
sac(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.S(d)
v.$flags&2&&B.w(v)
v[x]=w}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:32767
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+3]=x}},
gkU(){return this.gac()/32767},
gkh(){return this.gar()/32767},
gkI(){return this.gao()/32767},
gkF(){return this.gaA()/32767},
geS(){return this.d.c===2?this.gac():A.eI(this)},
cM(d){var x=this
x.sac(d.gac())
x.sar(d.gar())
x.sao(d.gao())
x.saA(d.gaA())},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vB){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=J.bi(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vC.prototype={
d1(){var x=this
return new A.vC(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcH(){return null},
gci(){return D.iD},
gjz(){return this.a},
gkZ(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.S(f)
v.$flags&2&&B.w(v)
v[x+e]=w}},
gbR(){return this.gac()},
sbR(d){this.sac(d)},
gac(){var x=this.d
return x.c>0?x.d[this.c]:0},
sac(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.S(d)
v.$flags&2&&B.w(v)
v[x]=w}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:2147483647
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+3]=x}},
gkU(){return this.gac()/2147483647},
gkh(){return this.gar()/2147483647},
gkI(){return this.gao()/2147483647},
gkF(){return this.gaA()/2147483647},
geS(){return this.d.c===2?this.gac():A.eI(this)},
cM(d){var x=this
x.sac(d.gac())
x.sar(d.gar())
x.sao(d.gao())
x.saA(d.gaA())},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vC){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=J.bi(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vD.prototype={
d1(){var x=this
return new A.vD(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcH(){return null},
gci(){return D.iB},
gjz(){return this.a},
gkZ(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.S(f)
v.$flags&2&&B.w(v)
v[x+e]=w}},
gbR(){return this.gac()},
sbR(d){this.sac(d)},
gac(){var x=this.d
return x.c>0?x.d[this.c]:0},
sac(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.S(d)
v.$flags&2&&B.w(v)
v[x]=w}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:127
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+3]=x}},
gkU(){return this.gac()/127},
gkh(){return this.gar()/127},
gkI(){return this.gao()/127},
gkF(){return this.gaA()/127},
geS(){return this.d.c===2?this.gac():A.eI(this)},
cM(d){var x=this
x.sac(d.gac())
x.sar(d.gar())
x.sao(d.gao())
x.saA(d.gaA())},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vD){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=J.bi(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vE.prototype={
d1(){var x=this
return new A.vE(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcH(){return this.f.f},
gci(){return D.fU},
gjz(){return this.a},
gkZ(){return this.b},
lW(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+C.d.bH(x,3)
v.d=x&7},
gN(){return this},
q(){var x,w=this,v=++w.a,u=w.f
if(v===u.a){w.a=0
v=++w.b
w.d=0
w.c=w.e=w.e+u.e
return v<u.b}x=u.c
if(u.f!=null||x===1){if(++w.d>7){w.d=0;++w.c}}else{v*=x
w.d=v&7
w.c=w.e+C.d.bH(v,3)}v=w.c
u=u.d
u===$&&B.a()
return v<u.byteLength},
DL(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.a()
if(w>=x.length)return 0
return C.d.nR(x[w],v)&1},
jM(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.DL(d):0
else x=w.Bj(this.DL(0),d)
return x},
hQ(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.a()
u=v[x]
t=C.d.a1(C.b.S(e),0,1)
s=D.d_G[w]
v=C.d.iB(t,w)
r=r.d
r.$flags&2&&B.w(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.jM(e)},
m(d,e,f){return this.hQ(e,f)},
gbR(){return this.DL(0)},
sbR(d){this.hQ(0,d)},
gac(){return this.jM(0)},
sac(d){this.hQ(0,d)},
gar(){return this.f.c===2?this.jM(0):this.jM(1)},
sar(d){this.hQ(this.f.c===2?0:1,d)},
gao(){return this.f.c===2?this.jM(0):this.jM(2)},
sao(d){this.hQ(this.f.c===2?0:2,d)},
gaA(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.tL(x.DL(0))
else{v=w.c
if(v===2)w=x.jM(1)
else w=v<4?w.gcT():x.jM(3)}return w},
saA(d){this.hQ(this.f.c===2?1:3,d)},
gkU(){return this.jM(0)/this.f.gcT()},
gkh(){return this.gar()/this.f.gcT()},
gkI(){return this.gao()/this.f.gcT()},
gkF(){return this.gaA()/this.f.gcT()},
geS(){return this.f.c===2?this.jM(0):A.eI(this)},
cM(d){var x=this,w=x.f,v=w.f
if(v!=null)x.hQ(0,A.Rv(v,d))
else{x.hQ(0,d.gac())
v=d.gar()
w=w.c===2
x.hQ(w?0:1,v)
v=d.gao()
x.hQ(w?0:2,v)
v=d.gaA()
x.hQ(w?1:3,v)}},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vE){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bi(e)
if(x.gC(e)!==v)return!1
if(u.jM(0)!==x.h(e,0))return!1
if(v>1){if(u.jM(1)!==x.h(e,1))return!1
if(v>2){if(u.jM(2)!==x.h(e,2))return!1
if(v>3)if(u.jM(3)!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vF.prototype={
d1(){var x=this
return new A.vF(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcH(){return this.d.e},
gci(){return D.iz},
gjz(){return this.a},
gkZ(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
ei(d){var x=this.d,w=x.e
if(w!=null)x=w.Bj(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.ei(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.S(f)
v.$flags&2&&B.w(v)
v[x+e]=w}},
gbR(){return this.d.d[this.c]},
sbR(d){this.sac(d)},
gac(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.IE(x.d[this.c])
return x},
sac(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.S(d)
v.$flags&2&&B.w(v)
v[x]=w}},
gar(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.Ix(w.d[x.c])
return w},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}},
gao(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.Is(w.d[x.c])
return w},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+2]=x}},
gaA(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:w.gcT()}else w=v.tL(w.d[x.c])
return w},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+3]=x}},
gkU(){return this.gac()/this.d.gcT()},
gkh(){return this.gar()/this.d.gcT()},
gkI(){return this.gao()/this.d.gcT()},
gkF(){return this.gaA()/this.d.gcT()},
geS(){return this.d.c===2?this.gac():A.eI(this)},
cM(d){var x=this,w=x.d.e
if(w!=null)x.sac(A.Rv(w,d))
else{x.sac(d.gac())
x.sar(d.gar())
x.sao(d.gao())
x.saA(d.gaA())}},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vF){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bi(e)
if(x.gC(e)!==v)return!1
if(u.ei(0)!==x.h(e,0))return!1
if(v>1){if(u.ei(1)!==x.h(e,1))return!1
if(v>2){if(u.ei(2)!==x.h(e,2))return!1
if(v>3)if(u.ei(3)!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vG.prototype={
d1(){var x=this
return new A.vG(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcH(){return this.f.f},
gci(){return D.fV},
ga5k(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gjz(){return this.a},
gkZ(){return this.b},
lW(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.ga5k()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+C.d.bH(v,3)
u.d=v&7},
gN(){return this},
q(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.ga5k()
x.d=w&7
x.c=x.e+C.d.bH(w,3)}w=x.c
v=v.d
v===$&&B.a()
return w<v.length},
DM(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.a()
return C.d.nR(x[w],v)&3},
jN(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.DM(d):0
else x=w.Bj(this.DM(0),d)
return x},
hR(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.a()
u=v[x]
t=C.d.a1(C.b.S(e),0,3)
s=D.adP[C.d.bH(w,1)]
v=C.d.iB(t,w)
r=r.d
r.$flags&2&&B.w(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.jN(e)},
m(d,e,f){return this.hR(e,f)},
gbR(){return this.DM(0)},
sbR(d){this.hR(0,d)},
gac(){return this.jN(0)},
sac(d){this.hR(0,d)},
gar(){return this.f.c===2?this.jN(0):this.jN(1)},
sar(d){this.hR(this.f.c===2?0:1,d)},
gao(){return this.f.c===2?this.jN(0):this.jN(2)},
sao(d){this.hR(this.f.c===2?0:2,d)},
gaA(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.tL(x.DM(0))
else{v=w.c
if(v===2)w=x.jN(1)
else w=v<4?w.gcT():x.jN(3)}return w},
saA(d){this.hR(this.f.c===2?1:3,d)},
gkU(){return this.jN(0)/this.f.gcT()},
gkh(){return this.gar()/this.f.gcT()},
gkI(){return this.gao()/this.f.gcT()},
gkF(){return this.gaA()/this.f.gcT()},
geS(){return this.f.c===2?this.jN(0):A.eI(this)},
cM(d){var x=this,w=x.f,v=w.f
if(v!=null)x.hR(0,A.Rv(v,d))
else{x.hR(0,d.gac())
v=d.gar()
w=w.c===2
x.hR(w?0:1,v)
v=d.gao()
x.hR(w?0:2,v)
v=d.gaA()
x.hR(w?1:3,v)}},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vG){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bi(e)
if(x.gC(e)!==v)return!1
if(u.jN(0)!==x.h(e,0))return!1
if(v>1){if(u.jN(1)!==x.h(e,1))return!1
if(v>2){if(u.jN(2)!==x.h(e,2))return!1
if(v>3)if(u.jN(3)!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vH.prototype={
d1(){var x=this
return new A.vH(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcH(){return null},
gci(){return D.iA},
gjz(){return this.a},
gkZ(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x=this.d
return e<x.c?x.d[this.c+e]:0},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.S(f)
v.$flags&2&&B.w(v)
v[x+e]=w}},
gbR(){return this.gac()},
sbR(d){this.sac(d)},
gac(){var x=this.d
return x.c>0?x.d[this.c]:0},
sac(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.S(d)
v.$flags&2&&B.w(v)
v[x]=w}},
gar(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:4294967295
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.S(d)
w.$flags&2&&B.w(w)
w[v+3]=x}},
gkU(){return this.gac()/4294967295},
gkh(){return this.gar()/4294967295},
gkI(){return this.gao()/4294967295},
gkF(){return this.gaA()/4294967295},
geS(){return this.d.c===2?this.gac():A.eI(this)},
cM(d){var x=this
x.sac(d.gac())
x.sar(d.gar())
x.sao(d.gao())
x.saA(d.gaA())},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vH){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=J.bi(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vI.prototype={
d1(){var x=this
return new A.vI(x.a,x.b,x.c,x.d,x.e)},
gC(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcH(){return this.e.f},
gci(){return D.fY},
gjz(){return this.a},
gkZ(){return this.b},
lW(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.e
w=x.c*4
v=x.e
if(w===4)x=e*v+C.d.bH(d,1)
else if(w===8)x=e*v+d
else{x=e*v
x=w===16?x+(d<<1>>>0):x+C.d.bH(d*w,3)}u.c=x
x=d*w
u.d=w>7?x&4:x&7},
gN(){return this},
q(){var x,w,v,u=this,t=u.e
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
t===$&&B.a()
return x<t.length},
DN(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.a()
return C.d.nR(x[w],v)&15},
jK(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.DN(d):0
else x=w.Bj(this.DN(0),d)
return x},
hU(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.a()
u=v[x]
t=C.d.a1(C.b.S(e),0,15)
s=w===4?15:240
v=C.d.iB(t,w)
r=r.d
r.$flags&2&&B.w(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.jK(e)},
m(d,e,f){return this.hU(e,f)},
gbR(){return this.DN(0)},
sbR(d){this.hU(0,d)},
gac(){return this.jK(0)},
sac(d){this.hU(0,d)},
gar(){return this.e.c===2?this.jK(0):this.jK(1)},
sar(d){this.hU(this.e.c===2?0:1,d)},
gao(){return this.e.c===2?this.jK(0):this.jK(2)},
sao(d){this.hU(this.e.c===2?0:2,d)},
gaA(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.tL(x.DN(0))
else{v=w.c
if(v===2)w=x.jK(1)
else w=v<4?w.gcT():x.jK(3)}return w},
saA(d){this.hU(this.e.c===2?1:3,d)},
gkU(){return this.jK(0)/this.e.gcT()},
gkh(){return this.gar()/this.e.gcT()},
gkI(){return this.gao()/this.e.gcT()},
gkF(){return this.gaA()/this.e.gcT()},
geS(){return this.e.c===2?this.jK(0):A.eI(this)},
cM(d){var x=this,w=x.e,v=w.f
if(v!=null)x.hU(0,A.Rv(v,d))
else{x.hU(0,d.gac())
v=d.gar()
w=w.c===2
x.hU(w?0:1,v)
v=d.gao()
x.hU(w?0:2,v)
v=d.gaA()
x.hU(w?1:3,v)}},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vI){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){v=u.e.c
x=J.bi(e)
if(x.gC(e)!==v)return!1
if(u.jK(0)!==x.h(e,0))return!1
if(v>1){if(u.jK(1)!==x.h(e,1))return!1
if(v>2){if(u.jK(2)!==x.h(e,2))return!1
if(v>3)if(u.jK(3)!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.vJ.prototype={
d1(){var x=this
return new A.vJ(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcH(){return this.d.e},
gci(){return D.ce},
gjz(){return this.a},
gkZ(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
ei(d){var x=this.d,w=x.e
if(w!=null)x=w.Bj(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.ei(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.S(C.b.a1(f,0,255))
v.$flags&2&&B.w(v)
v[x+e]=w}},
gbR(){return this.d.d[this.c]},
sbR(d){var x=this.d.d,w=this.c,v=C.b.S(C.b.a1(d,0,255))
x.$flags&2&&B.w(x)
x[w]=v},
gac(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.IE(x.d[this.c])
return x},
sac(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.S(C.b.a1(d,0,255))
v.$flags&2&&B.w(v)
v[x]=w}},
gar(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.Ix(w.d[x.c])
return w},
sar(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(C.b.a1(d,0,255))
w.$flags&2&&B.w(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.S(C.b.a1(d,0,255))
w.$flags&2&&B.w(w)
w[v+1]=x}},
gao(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.Is(w.d[x.c])
return w},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(C.b.a1(d,0,255))
w.$flags&2&&B.w(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.S(C.b.a1(d,0,255))
w.$flags&2&&B.w(w)
w[v+2]=x}},
gaA(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.tL(w.d[x.c])
return w},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.S(C.b.a1(d,0,255))
w.$flags&2&&B.w(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.S(C.b.a1(d,0,255))
w.$flags&2&&B.w(w)
w[v+3]=x}},
gkU(){return this.gac()/this.d.gcT()},
gkh(){return this.gar()/this.d.gcT()},
gkI(){return this.gao()/this.d.gcT()},
gkF(){return this.gaA()/this.d.gcT()},
geS(){return this.d.c===2?this.gac():A.eI(this)},
cM(d){var x=this,w=x.d.e
if(w!=null)x.sbR(A.Rv(w,d))
else{x.sac(d.gac())
x.sar(d.gar())
x.sao(d.gao())
x.saA(d.gaA())}},
gT(d){return new A.dQ(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vJ){x=B.Q(u,B.l(u).i("m.E"))
x=B.ap(x)
w=B.Q(e,B.l(e).i("m.E"))
return x===B.ap(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bi(e)
if(x.gC(e)!==v)return!1
if(u.ei(0)!==x.h(e,0))return!1
if(v>1){if(u.ei(1)!==x.h(e,1))return!1
if(v>2){if(u.ei(2)!==x.h(e,2))return!1
if(v>3)if(u.ei(3)!==x.h(e,3))return!1}}return!0}return!1},
gt(d){var x=B.Q(this,B.l(this).i("m.E"))
return B.ap(x)},
$ibX:1,
$ibU:1}
A.eD.prototype={
d1(){return new A.eD()},
gjz(){return 0},
gkZ(){return 0},
gC(d){return 0},
gci(){return D.ce},
gcH(){return null},
h(d,e){return 0},
m(d,e,f){},
gbR(){return 0},
sbR(d){},
gac(){return 0},
sac(d){},
gar(){return 0},
sar(d){},
gao(){return 0},
sao(d){},
gaA(){return 0},
saA(d){},
gkU(){return 0},
gkh(){return 0},
gkI(){return 0},
gkF(){return 0},
geS(){return 0},
cM(d){},
gN(){return this},
q(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.eD},
gt(d){return 0},
gT(d){return new A.dQ(this)},
$ibX:1,
$ibU:1}
A.aPs.prototype={
amm(d,e){var x=this,w=d.a.giq(),v=x.b,u=(d.gcV()-1)*v,t=(d.gb7()-1)*w,s=x.e
switch(e){case 2:s!==$&&B.az()
x.e=u
x.f!==$&&B.az()
x.f=-v
x.r!==$&&B.az()
x.r=w
break
case 3:s!==$&&B.az()
x.e=t+u
x.f!==$&&B.az()
x.f=-v
x.r!==$&&B.az()
x.r=-w
break
case 4:s!==$&&B.az()
x.e=t
x.f!==$&&B.az()
x.f=v
x.r!==$&&B.az()
x.r=-w
break
case 5:s!==$&&B.az()
x.e=0
x.f!==$&&B.az()
x.f=w
x.r!==$&&B.az()
x.r=v
break
case 6:s!==$&&B.az()
x.e=t
x.f!==$&&B.az()
x.f=-w
x.r!==$&&B.az()
x.r=v
break
case 7:s!==$&&B.az()
x.e=t+u
x.f!==$&&B.az()
x.f=-w
x.r!==$&&B.az()
x.r=-v
break
case 8:s!==$&&B.az()
x.e=u
x.f!==$&&B.az()
x.f=w
x.r!==$&&B.az()
x.r=-v
break
default:s!==$&&B.az()
x.e=0
x.f!==$&&B.az()
x.f=v
x.r!==$&&B.az()
x.r=w
break}}}
A.ahp.prototype={
ahA(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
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
A.anq.prototype={
K(){return"FlipDirection."+this.b}}
A.Xm.prototype={
k(d){return"ImageException: "+this.a},
$ibI:1}
A.rd.prototype={
af(){return A.brQ()}}
A.aam.prototype={
uG(d){return this.aBv(d)},
aBv(d){var x=0,w=B.J(y.o),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$uG=B.K(function(a0,a1){if(a0===1){u.push(a1)
x=v}for(;;)switch(x){case 0:f=s.c
f.toString
f=B.bd(f,C.O,y.J)
f.toString
r=f
q=s.c.aJ(y.cB).f
s.V(new A.aPY(s))
x=2
return B.B(B.WB(C.co,y.o),$async$uG)
case 2:v=4
p=B.b([],y._)
for(f=s.w,j=y.A,i=0;i<4;++i){o=f[i]
h=$.a4.ah$.x.h(0,o).ga8()
h.toString
J.dj(p,j.a(h))}x=7
return B.B(A.agH(p),$async$uG)
case 7:n=a1
p=B.cb('[\\\\/:*?"<>|]',!0,!1,!1)
m=C.e.fR(B.i3(d.b,p," "))
p=J.cu(m)===0?"kundali":B.n(m)+" - kundali"
x=8
return B.B($.bfa().tU(null,n,C.OC,null,p+".pdf",null,C.P8,"application/pdf",null,C.PB,C.PC),$async$uG)
case 8:l=a1
if(l!=null)q.J6(B.aEh(null,null,null,null,null,C.G,null,B.X(r.gabM(),null,null,null,null,null,null,null,null),null,C.ui,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
e=u.pop()
k=B.ab(e)
E.bya().$1("PDF: "+B.n(k))
q.J6(B.aEh(null,null,null,null,null,C.G,null,B.X(r.gabL(),null,null,null,null,null,null,null,null),null,C.ui,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.V(new A.aPZ(s))
x=t.pop()
break
case 6:return B.H(null,w)
case 1:return B.G(u.at(-1),w)}})
return B.I($async$uG,w)},
G(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.bd(d,C.O,y.J)
m.toString
x=o.ghE()
w=x.eh($.ah0().$1(o.a.d),y.F)
v=B.jt(w)
u=B.tS(n,n,B.X(m.gF1(),n,n,n,n,n,n,n,n),n)
t=v==null
if(t)s=n
else{s=o.x?B.a1W(new B.qe(2,n,n,B.P(d).ax.c,n,n,n,n),20):D.UW
r=B.X(m.gPG(),n,n,n,n,n,n,n,n)
s=new B.FW(!0,new A.aQ_(o,v),n,n,n,n,C.r,n,!1,n,!0,n,new A.a8a(r,s,n,n,n),n)}if(t){if(w.gjg())m=C.k_
else m=B.X(w.gjU()!=null?m.gFq():m.gz9(),n,n,n,n,n,n,n,n)
m=B.c5(m,n,n)}else{t=B.b([],y.p)
for(m=B.or(A.bxK(v,x,m),0,y.l),x=J.bj(m.a),m=m.b,r=new B.iV(x,m),q=o.w;r.q();){p=r.c
p=p>=0?new B.F(m+p,x.gN()):B.a2(B.ca())
t.push(new B.aX(C.oB,new B.qu(C.nO,C.L,new B.fi(p.b,q[p.a]),n),n))}m=B.Bf(B.c5(new B.cT(new B.a7(0,640,0,1/0),B.aQ(t,C.p,C.j,C.k),n),n,n),D.TC)}return B.na(u,n,m,s,C.tn,n)}}
A.a7e.prototype={
G(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.H.a(B.P(a1).c.h(0,B.ao(y.x)))
a0.toString
x=B.bd(a1,C.O,y.J)
x.toString
w=new B.cS(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aKD(this)
s=this.c
s=B.aH2(s.y,s.d)
r=B.h9(s,0,B.mf(9,"count",y.S),B.a1(s).c).fp(0)
x=x.ga6G()
s=v.h(0,600)
s.toString
q=y.p
s=B.b([B.X(x,d,d,d,d,B.av(s,13,C.i,1.4,d),d,d,d),C.aE],q)
for(p=0;p<r.length;p=o){x=B.b([],q)
for(o=p+3,n=p;n<o;++n){m=B.b([],q)
if(n>p)m.push(C.jn)
if(n>=r.length)l=C.r_
else{l=w.dA(r[n].a)
l=B.b([B.X(l,d,d,d,d,B.cc().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,C.S,15,C.C,$.aD?1.5499999999999998:1.4,d),d,d,d),B.bJ(d,d,C.r,a0,d,d,d,1.2,d,d,d,d,d),C.e4],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.r)(k),++i){h=k[i]
g=w.dA(h.a)
g=B.X(g,d,d,d,d,B.cc().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,C.S,13,C.i,$.aD?1.5499999999999998:1.4,d),d,d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.b8(B.b([g,B.X(f,d,d,d,d,B.cc().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.S,13,C.i,$.aD?1.5499999999999998:1.4,d),d,d,d)],q),C.p,C.dv,C.k,0))}l=B.aQ(l,C.aL,C.j,C.k)}m.push(new B.dt(1,C.b5,l,d))
C.c.P(x,m)}s.push(new B.dt(1,C.b5,B.b8(x,C.K,C.j,C.k,0),d))}return B.aQ(s,C.p,C.j,C.k)}}
A.SD.prototype={
G(d){var x,w,v,u,t,s=null,r=y.H.a(B.P(d).c.h(0,B.ao(y.x))),q=r.c.h(0,500)
q.toString
q=new A.ail(q)
x=y.p
w=B.b([],x)
v=this.c
if(v!=null){u=q.$0()
t=r.d.h(0,500)
t.toString
C.c.P(w,B.b([B.b8(B.b([u,new B.aX(C.kA,B.X(v,s,s,s,s,B.cF(17,1.35,t),s,s,s),s),q.$0()],x),C.p,C.j,C.k,0),C.aE],x))}w.push(B.bm(B.hz(new A.aik(this)),1))
return new B.aX(D.Tt,new A.Y1(B.aQ(w,C.aL,C.j,C.k),D.Tu,s),s)}}
A.SC.prototype={
iK(a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=y.H.a(B.P(a8).c.h(0,B.ao(y.x)))
a7.toString
x=B.bd(a8,C.O,y.J)
x.toString
w=new B.cS(x)
v=$.aD
u=a7.d.h(0,500)
u.toString
t=a7.b.h(0,950)
t.toString
s=this.e
r=s.y
q=s.c
p=new A.aii(r)
o=p.$1(C.Q)
n=B.Ao(o.a,p.$1(C.a1).a)
p=r.a.b
m=C.c.bk(C.F,p)
l=v?x.gpB()+" (\u0935\u093f.\u0938\u0902.)":x.gpB()+" (BS)"
k=B.fD(q,!0)
j=v?x.gpB()+" (\u0908.\u0938\u0902.)":x.gpB()+" (AD)"
i=B.fD(q,!1)
h=x.gB5()
g=B.oB(q,v)
f=x.gHI()
s=s.gwi()
e=x.gz1()
p=w.dR(0,p)
d=x.gw3()
a0=w.dR(0,o.b)
a1=x.gml()
a2=w.ij(o.d)
a3=x.gwb()
a4=B.n(new A.aih(v).$1(o.e))
a5=x.gwB()
a6=n.a==="Shukla"?x.gnk():x.gnj()
return B.hz(new A.aig(this,B.b([new B.F(l,k),new B.F(j,i),new B.F(h,g),new B.F(f,s),new B.F(e,p),new B.F(d,a0),new B.F(a1,a2+" \xb7 "+a3+" "+a4),new B.F(a5,a6+" "+w.oz(n.c))],y.X),new A.aif(u,a7,t),a9,m,r,u,x,t))}}
A.Y1.prototype={
G(d){var x,w,v=this,u=null,t=y.H.a(B.P(d).c.h(0,B.ao(y.x)))
t.toString
if(B.P(d).ax.a===C.am)return B.bJ(u,v.c,C.r,u,u,B.nG(t),u,u,u,v.d,u,u,u)
x=t.d.h(0,500)
x.toString
w=t.c.h(0,500)
w.toString
t=t.a.h(0,100).bw(0.7)
return B.ez(new B.aX(v.d,v.c,u),u,u,new A.a8r(x,w,t,u),C.I)}}
A.a8r.prototype={
aY(d,e){var x,w,v,u,t=this,s=0+e.a,r=0+e.b,q=new B.t(0,0,s,r),p=t.d
if(p!=null){$.Y()
x=B.aI()
x.r=p.gp()
d.ew(q,x)}$.Y()
w=B.aI()
w.b=C.bj
w.c=1.8
p=t.b
w.r=p.gp()
v=B.aI()
v.b=C.bj
v.c=0.7
v.r=p.gp()
d.ew(q.dj(-0.9),w)
d.ew(q.dj(-4.5),v)
p=q.dj(-6.5)
x=B.aI()
x.b=C.bj
x.c=0.5
x.r=t.c.bw(0.7).gp()
d.ew(p,x)
for(s=[new B.f(0,0).Z(0,D.k5X),new B.f(s,0).Z(0,D.k5N),new B.f(0,r).Z(0,D.k5G),new B.f(s,r).Z(0,D.k5Q)],u=0;u<4;++u)t.aAd(d,s[u])},
aAd(d,e){var x,w,v,u,t,s,r
$.Y()
x=B.aI()
x.r=this.b.gp()
for(w=d.a,v=e.a,u=e.b,t=0;t<4;++t){J.aA(w.save())
w.translate(v,u)
w.rotate((t*3.141592653589793/2+0.7853981633974483)*180/3.141592653589793,0,0)
s=B.AN(D.k5z,7,3.6)
r=x.d_()
w.drawOval(B.cL(s),r)
r.delete()
w.restore()}$.Y()
w=B.aI()
v=this.d
w.r=(v==null?C.dG:v).gp()
d.jT(e,2.6,w)
w=B.aI()
w.r=this.c.gp()
d.jT(e,1.6,w)},
e0(d){return!d.b.j(0,this.b)||!d.c.j(0,this.c)||!J.e(d.d,this.d)}}
A.a_H.prototype={
S(d){return 4278190080},
k(d){return B.v(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.Z(e)!==B.v(this))return!1
return e instanceof A.a_H},
gt(d){return this.S(0)}}
A.aws.prototype={
K(){return"PdfPageMode."+this.b}}
A.awm.prototype={
amb(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bi4()
r.e!==$&&B.az()
p=r.e=new A.a_O(p,new A.awo(r),!1,i)
x=B.b([],y.f)
w=y.N
v=y.K
u=A.vx(B.an(["/Type",D.k75],w,v),v)
t=r.b++
s=y.s
u=new A.a_N(x,r,t,0,u,p,B.b([],s),q,q,0)
t=r.c
t.D(0,u)
v=A.vx(B.an(["/Type",D.k7a],w,v),v)
x=r.b++
p=new A.a_G(u,f,r,x,0,v,p,B.b([],s),q,q,0)
t.D(0,p)
r.d!==$&&B.az()
r.d=p},
gaIK(){var x,w,v,u=this.as
if(u==null){x=$.bfS()
u=new B.cj(new B.aM(Date.now(),0,!1).wC())
w=J.kx(32,y.S)
for(v=0;v<32;++v)w[v]=x.Au(256)
u=this.as=new Uint8Array(B.ct(C.tq.eG(u.Z(u,w)).a))}return u},
NZ(d,e){return this.aF2(d,!1)},
aF2(d,e){var x=0,w=B.J(y.o),v=this,u,t,s,r,q,p,o,n,m
var $async$NZ=B.K(function(f,g){if(f===1)return B.G(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.Io(null,y.K)
n=B.aF(y.a)
m=B.b([],y.s)
for(u=v.c.gT(0),t=new B.i_(u,new A.awn()),s=o.a;t.q();){r=u.gN()
r.qc()
if(r instanceof A.a_M)s.m(0,"/Info",new A.ef(r.a,r.b))
n.D(0,r)}q=new A.re(v.gaIK(),D.k7i,!1)
s.m(0,"/ID",A.a_F(B.b([q,q],y.E),y.aI))
u=v.d
u===$&&B.a()
new A.a_P(o,n,p,m,null,null,0).lK(u,d)
return B.H(null,w)}})
return B.I($async$NZ,w)},
IL(d){return this.agc(!1)},
agc(d){var x=0,w=B.J(y.D),v,u=this
var $async$IL=B.K(function(e,f){if(e===1)return B.G(f,w)
for(;;)switch(x){case 0:v=A.b__(new A.awp(u,!1),y.D)
x=1
break
case 1:return B.H(v,w)}})
return B.I($async$IL,w)}}
A.jZ.prototype={
hA(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.d8(B.b3(f,32,!1,y.S))
f+=2}e.d8(new B.cj("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.e1(1)
s=e.a
r=e.b++
s.$flags&2&&B.w(s)
s[r]=10
if(!(t instanceof A.cp)&&!(t instanceof A.jZ)){s=B.b3(f,32,!1,v)
e.e1(f)
C.t.oM(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.dM||t instanceof A.re||t instanceof A.jZ||t instanceof A.cp)
else s=!1
if(s){e.e1(1)
s=e.a
r=e.b++
s.$flags&2&&B.w(s)
s[r]=32}}t.hA(d,e,f)}if(w)e.kb(10)}if(f!=null)e.d8(B.b3(f-2,32,!1,y.S))
e.d8(new B.cj("]"))},
adP(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.arg(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.r)(u),++v)x.m(0,u[v],!0)
C.c.W(u)
C.c.P(u,new B.b7(x,B.l(x).i("b7<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.jZ)return this.a===e.a
return!1},
gt(d){return B.fh(this.a)}}
A.Si.prototype={
eG(d){var x,w,v,u,t,s=d.length,r=C.d.b2(s+3,4),q=new Uint8Array(r*5+2)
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
continue}for(t=4;t>=0;--t){q[x+t]=33+C.d.J(u,85)
u=u/85|0}if(r<4){x+=r+1
break}w+=4
x+=5}v=x+1
q[x]=126
q[v]=62
return C.t.dl(q,0,v+1)}}
A.bT.prototype={
k(d){var x=null,w=new A.As(new Uint8Array(65536))
this.hA(new A.e4(0,0,this,D.k7h,B.b([],y.s),x,x,0,y.a),w,x)
return B.pj(C.t.dl(w.a,0,w.b),0,x)}}
A.vw.prototype={
hA(d,e,f){e.d8(new B.cj("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.vw)return!0
return!1},
gt(d){return 218159}}
A.a_J.prototype={}
A.cp.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
hA(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.d8(B.b3(f,32,!1,y.S))
e.d8(D.aOZ)
w.b=0
w.c=1
if(x){e.kb(10)
w.a=f+2
x=this.a
w.b=new B.b7(x,B.l(x).i("b7<1>")).lA(0,0,new A.awk())}this.a.aK(0,new A.awl(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.d8(B.b3(f,32,!1,y.S))}e.d8(D.aPf)},
al(d){return this.a.al(d)},
bF(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dC(x,x.r,x.e),v=this.a;w.q();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.jZ&&s instanceof A.jZ){C.c.P(s.a,t.a)
s.adP()}else if(t instanceof A.cp&&s instanceof A.cp)s.bF(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cp)return this.a===e.a
return!1},
gt(d){return B.fh(this.a)}}
A.Ip.prototype={
hA(d,e,f){var x,w,v=this,u="/Filter",t=A.Io(v.a,y.K),s=t.a
if(s.al(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.ct(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,D.k73)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.Si().eG(x)
s.m(0,u,D.k72)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.fg(x.length))
t.hA(d,e,f)
if(f!=null)e.kb(10)
e.d8(new B.cj("stream\n"))
e.d8(x)
e.d8(new B.cj("\nendstream"))}}
A.ef.prototype={
hA(d,e,f){e.d8(new B.cj(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.ef)return this.a===e.a&&this.b===e.b
return!1},
gt(d){return C.d.gt(this.a)+C.d.gt(this.b)}}
A.dM.prototype={
hA(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.d8(new B.cj(s))
return}u=B.b([],y.t)
for(s=new B.cj(s),r=y.V,s=new B.bB(s,s.gC(0),r.i("bB<bk.E>")),r=r.i("bk.E");s.q();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
C.c.P(u,new B.cj(C.e.jl(C.d.lS(v,16),2,"0")))}else u.push(v)}e.d8(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.dM)return this.a===e.a
return!1},
gt(d){return C.e.gt(this.a)}}
A.fg.prototype={
hA(d,e,f){A.b96(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.fg)return this.a===e.a
return!1},
gt(d){return C.b.gt(this.a)}}
A.j3.prototype={
hA(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.e1(1)
v=e.a
u=e.b++
v.$flags&2&&B.w(v)
v[u]=32}A.b96(e,x[w])}},
lK(d,e){return this.hA(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.j3)return this.a===e.a
return!1},
gt(d){return B.fh(this.a)}}
A.awx.prototype={
K(){return"PdfVersion."+this.b}}
A.a_O.prototype={}
A.e4.prototype={
aO_(d){var x=d.b
d.d8(new B.cj(""+this.a+" "+this.b+" obj\n"))
this.Bh(d)
d.d8(new B.cj("endobj\n"))
return x},
Bh(d){this.c.hA(this,d,null)
d.kb(10)}}
A.aal.prototype={}
A.As.prototype={
e1(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
C.t.oM(w,0,v)
this.a=w},
kb(d){var x,w
this.e1(1)
x=this.a
w=this.b++
x.$flags&2&&B.w(x)
x[w]=d},
d8(d){var x=this,w=J.bi(d)
x.e1(w.gC(d))
C.t.oM(x.a,x.b,d)
x.b=x.b+w.gC(d)},
aOz(d){var x,w,v,u,t,s=this
if(d.length===0)s.kb(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.cj("% "+u+"\n")
s.e1(t.gC(0))
C.t.oM(s.a,s.b,t)
s.b=s.b+t.gC(0)}}}}
A.awv.prototype={
K(){return"PdfStringFormat."+this.b}}
A.re.prototype={
aAz(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.e1(1)
u=d.a
t=d.b++
u.$flags&2&&B.w(u)
u[t]=92
d.e1(1)
t=d.a
u=d.b++
t.$flags&2&&B.w(t)
t[u]=110
break
case 13:d.e1(1)
u=d.a
t=d.b++
u.$flags&2&&B.w(u)
u[t]=92
d.e1(1)
t=d.a
u=d.b++
t.$flags&2&&B.w(t)
t[u]=114
break
case 9:d.e1(1)
u=d.a
t=d.b++
u.$flags&2&&B.w(u)
u[t]=92
d.e1(1)
t=d.a
u=d.b++
t.$flags&2&&B.w(t)
t[u]=116
break
case 8:d.e1(1)
u=d.a
t=d.b++
u.$flags&2&&B.w(u)
u[t]=92
d.e1(1)
t=d.a
u=d.b++
t.$flags&2&&B.w(t)
t[u]=98
break
case 12:d.e1(1)
u=d.a
t=d.b++
u.$flags&2&&B.w(u)
u[t]=92
d.e1(1)
t=d.a
u=d.b++
t.$flags&2&&B.w(t)
t[u]=102
break
case 40:d.e1(1)
u=d.a
t=d.b++
u.$flags&2&&B.w(u)
u[t]=92
d.e1(1)
t=d.a
u=d.b++
t.$flags&2&&B.w(t)
t[u]=40
break
case 41:d.e1(1)
u=d.a
t=d.b++
u.$flags&2&&B.w(u)
u[t]=92
d.e1(1)
t=d.a
u=d.b++
t.$flags&2&&B.w(t)
t[u]=41
break
case 92:d.e1(1)
u=d.a
t=d.b++
u.$flags&2&&B.w(u)
u[t]=92
d.e1(1)
t=d.a
u=d.b++
t.$flags&2&&B.w(t)
t[u]=92
break
default:d.e1(1)
u=d.a
t=d.b++
u.$flags&2&&B.w(u)
u[t]=v}}},
a0B(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.kb(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.e1(1)
t=d.a
s=d.b++
t.$flags&2&&B.w(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.e1(1)
t=d.a
s=d.b++
t.$flags&2&&B.w(t)
t[s]=u}d.kb(62)
break
case 1:d.kb(40)
this.aAz(d,e)
d.kb(41)
break}},
hA(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a0B(e,x.a)
x.a0B(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.re)return this.a===e.a
return!1},
gt(d){return B.fh(this.a)}}
A.a_I.prototype={
K(){return"PdfCrossRefEntryType."+this.b}}
A.kF.prototype={
aoD(d,e,f){var x,w,v={}
v.a=e
x=new A.awB(v,d)
w=f[0]
x.$2(w,this.e===D.mn?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.kF)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gt(d){return this.c}}
A.a_P.prototype={
a4n(d,e,f){var x,w,v,u,t,s
d.d8(new B.cj(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.r)(f),++w){v=f[w]
u=C.e.jl(C.d.k(v.c),10,"0")
t=C.e.jl(C.d.k(v.b),5,"0")
s=v.e===D.mn?" n ":" f "
s=new B.cj(u+" "+t+s)
d.e1(s.gC(0))
C.t.oM(d.a,d.b,s)
d.b=d.b+s.gC(0)
d.e1(1)
s=d.a
t=d.b++
s.$flags&2&&B.w(s)
s[t]=10}},
hA(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.d8(new B.cj("%PDF-"+B.n(x)+"\n"))
e.d8(D.ceV)
e.aOz("https://github.com/DavBfr/dart_pdf")
w=B.b([],y.d)
for(v=n.b,v=B.c7(v,v.r,B.l(v).c),u=v.$ti.c;v.q();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.cj(""+r+" "+q+" obj\n")
e.e1(p.gC(0))
C.t.oM(e.a,e.b,p)
e.b=e.b+p.gC(0)
t.Bh(e)
t=new B.cj("endobj\n")
e.e1(t.gC(0))
C.t.oM(e.a,e.b,t)
e.b=e.b+t.gC(0)
w.push(new A.kF(s,D.mn,r,q))}n.a.a.m(0,"/Root",new A.ef(d.a,d.b))
switch(m){case 0:o=n.az9(d,e,w)
break
case 1:o=n.az8(d,e,w)
break
default:o=null}e.d8(new B.cj("startxref\n"+B.n(o)+"\n%%EOF\n"))},
lK(d,e){return this.hA(d,e,null)},
az9(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
C.c.er(f,new A.awA())
x=Math.max(o.c,C.c.gan(f).a+1)
w=B.b([],y.d)
w.push(D.k7k)
v=e.b
e.d8(new B.cj("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.r)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a4n(e,t,w)
C.c.W(w)
t=p}w.push(q)}o.a4n(e,t,w)
e.d8(new B.cj("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.fg(x))
u.hA(d,e,null)
e.kb(10)
return v},
az8(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
C.c.er(f,new A.awy())
x=Math.max(this.c,C.c.gan(f).a+1)
w=x+1
f.push(new A.kF(i,D.mn,x,0))
v=this.a.a
v.m(0,"/Type",D.k78)
v.m(0,"/Size",new A.fg(w))
u=y.t
t=B.b([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.r)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.b1K(t))
n=B.b([1,Math.max(1,C.d.b2(C.d.gaG_(i)+7,8)),1],u)
v.m(0,"/W",A.b1K(n))
m=C.c.hD(n,new A.awz())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.r)(f),++p)k=f[p].aoD(l,k,n)
j=e.b
new A.e4(x,0,A.b93(!0,J.d4(C.aT.gaF(l)),!1,!1,v),d.d,B.b([],y.s),null,null,0,y.cK).aO_(e)
return j}}
A.aan.prototype={}
A.a_K.prototype={
qc(){var x,w,v
this.BZ()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aRd())}}
A.aww.prototype={
K(){return"PdfTextRenderingMode."+this.b}}
A.CS.prototype={}
A.a_L.prototype={
aGA(){this.e.d8(new B.cj("W n "))},
acQ(){var x=this.c
if(!x.ga_(0)){this.e.d8(new B.cj("Q "))
this.b=x.kc(0)}},
U5(){var x,w
this.e.d8(new B.cj("q "))
x=this.b
x===$&&B.a()
w=new B.bu(new Float64Array(16))
w.bU(x.a)
this.c.hr(new A.CS(w))},
aIN(d,e,f,g,h){var x=this.d,w=x.a7Q$,v="/I"+d.a
if(!w.al(v))w.m(0,v,d)
w=this.e
w.d8(new B.cj("q "))
switch(d.y2.a){case 0:new A.j3(B.b([g,0,0,h,e,f],y.n)).lK(x,w)
break
case 1:new A.j3(B.b([-g,0,0,h,g+e,f],y.n)).lK(x,w)
break
case 2:new A.j3(B.b([-g,0,0,-h,g+e,h+f],y.n)).lK(x,w)
break
case 3:new A.j3(B.b([g,0,0,-h,e,h+f],y.n)).lK(x,w)
break
case 4:new A.j3(B.b([0,-h,-g,0,g+e,h+f],y.n)).lK(x,w)
break
case 5:new A.j3(B.b([0,-h,g,0,e,h+f],y.n)).lK(x,w)
break
case 6:new A.j3(B.b([0,h,g,0,e,f],y.n)).lK(x,w)
break
case 7:new A.j3(B.b([0,h,-g,0,g+e,f],y.n)).lK(x,w)
break}w.d8(new B.cj(" cm "+v+" Do Q "))
x.Q1$=!0},
aIO(d,e,f,g){var x=this.e
new A.j3(B.b([d,e,f,g],y.h)).lK(this.d,x)
x.d8(new B.cj(" re "))}}
A.a_G.prototype={
qc(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.BZ()
x=i.c.a
x.m(0,"/Version",new A.dM("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.ef(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.ef(w.a,w.b))
x.m(0,"/PageMode",new A.dM(D.jKf[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.a()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.r)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].ga4G().gaQD()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.Io(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.cu
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.fg((C.b.S((u==null?D.k7e:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a_F(null,y.K)
x.m(0,"/Fields",u)}y.k.a(u)
s=y.K
q=A.Io(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.r)(v),++t){m=v[t]
m.ga4G()
l=m.ga4G()
k=B.an([l.gGa().gHc(),l.gGa().aOO()],o,s)
n.P(0,k)
j=m.aOO()
if(!C.c.u(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.vx(B.an(["/Font",q],o,w),w))}}}
A.awq.prototype={}
A.awr.prototype={
K(){return"PdfImageOrientation."+this.b}}
A.Iq.prototype={
gcV(){return this.y2.a>=4?this.y1:this.x1},
gb7(){return this.y2.a<4?this.y1:this.x1},
Bh(d){this.aiA(d)
return}}
A.a_M.prototype={}
A.eW.prototype={
qc(){},
k(d){return B.v(this).k(0)+" "+this.c.k(0)}}
A.Ar.prototype={
Bh(d){var x=this,w=x.cx
w=A.b93(!0,C.t.dl(w.a,0,w.b),!0,x.cy,x.c.a)
w.hA(x,d,null)
d.kb(10)}}
A.awt.prototype={
K(){return"PdfPageRotation."+this.b}}
A.Ir.prototype={
qc(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.akl()
x=q.x.d
x===$&&B.a()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.ef(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.b1K(B.b([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.r)(x),++t){s=x[t]
if(!u.h(0,s).d.Q1$)s.y=!1}v=B.a1(x).i("aR<1>")
x=B.Q(new B.aR(x,new A.awu(),v),v.i("m.E"))
r=A.b92(x)
if(w.al(p)){x=w.h(0,p)
x.toString
if(x instanceof A.jZ)C.c.tb(r.a,0,new B.cK(x.a,y.ci))
else if(x instanceof A.ef)C.c.ib(r.a,0,x)}r.adP()
x=r.a
v=x.length
if(v===1)w.m(0,p,C.c.gaa(x))
else if(v!==0)w.m(0,p,r)}}
A.O8.prototype={
qc(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.BZ()
x=y.K
w=A.Io(p,x)
if(q.Q1$)w.a.m(0,"/ProcSet",A.a_F(D.hIj,y.bm))
v=q.aJk$
if(v.a!==0)w.a.m(0,"/Font",A.awi(v))
v=q.aJl$
if(v.a!==0)w.a.m(0,"/Shading",A.awi(v))
v=q.aJm$
if(v.a!==0)w.a.m(0,"/Pattern",A.awi(v))
v=q.a7Q$
if(v.a!==0)w.a.m(0,"/XObject",A.awi(v))
v=q.x
if(v.y!=null&&!q.c.a.al("/Group")){q.c.a.m(0,"/Group",A.vx(B.an(["/Type",D.k77,"/S",D.k7d,"/CS",D.H9,"/I",new A.vw(!1),"/K",new A.vw(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.b([],y.O)
x=A.Io(p,x)
t=v.b++
s=v.e
s===$&&B.a()
s=new A.a_K(u,v,t,0,x,s,B.b([],y.s),p,p,0)
v.c.D(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.ef(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.al(o)){r=x.h(0,o)
if(r instanceof A.cp){r.bF(w)
return}}x.m(0,o,w)}}}
A.a_N.prototype={
qc(){var x,w
this.BZ()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.b92(x))
w.m(0,"/Count",new A.fg(x.length))}}
A.At.prototype={
amc(d,e,f){this.c.a.m(0,"/Subtype",new A.dM(e))}}
A.Is.prototype={
k(d){var x=this
return B.v(x).k(0)+" "+B.n(x.a)+"x"+B.n(x.b)+" margins:"+B.n(x.e)+", "+B.n(x.c)+", "+B.n(x.f)+", "+B.n(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.Is))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gt(d){return C.e.gt(this.k(0))}}
A.fF.prototype={
k(d){return"PdfPoint("+B.n(this.a)+", "+B.n(this.b)+")"}}
A.b1M.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.It.prototype={
k(d){var x=this
return"PdfRect("+B.n(x.a)+", "+B.n(x.b)+", "+B.n(x.c)+", "+B.n(x.d)+")"},
aw(d,e){var x=this
return new A.It(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.aiq.prototype={
K(){return"BoxFit."+this.b}}
A.al7.prototype={
l2(){var x=0,w=B.J(y.D),v,u=this
var $async$l2=B.K(function(d,e){if(d===1)return B.G(e,w)
for(;;)switch(x){case 0:x=3
return B.B(u.DQ(!1),$async$l2)
case 3:x=4
return B.B(u.a.IL(!1),$async$l2)
case 4:v=e
x=1
break
case 1:return B.H(v,w)}})
return B.I($async$l2,w)},
DQ(d){return this.aAs(!1)},
aAs(a7){var x=0,w=B.J(y.o),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$DQ=B.K(function(a8,a9){if(a8===1)return B.G(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.v,p=y.B,o=y.bv,n=y.e,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.am($.ar,m)
j.a=8
j.c=null
x=7
return B.B(j,$async$DQ)
case 7:j=k.c
i=A.bnN(j.x,!1,null)
h=i.cx
g=new A.a_L(new B.v1(B.b3(B.b8e(null),null,!1,o),n),j,h)
g.b=new A.CS(B.dp())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.cj("0 Tr ")
h.e1(j.gC(0))
C.t.oM(h.a,h.b,j)
h.b=h.b+j.gC(0)
j=k.a
f=j.gaam()
h=j.gHb()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.SI(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.SI(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.baw(null,D.Pi,D.kd6,null,D.kd3,1,null,new A.uC(D.MM),new A.uC(D.MN),D.fXj,new A.uC(D.MO),new A.uC(D.ML),12,D.U9,D.Ub,1,!1,0,0,D.k7j,1).aI3(null,null,null,null,null,null)
a2=a1.w
a1.a6g(5)
a1.a6g(5)
a1.rw(a2*2)
a1.rw(a2*1.5)
a1.rw(a2*1.4)
a1.rw(a2*1.3)
a1.rw(a2*1.2)
a1.rw(a2*1.1)
h=a2*0.8
a1.aHQ(h,D.fT)
a1.rw(h)
a3=new A.a2O()
e.toString
h=B.eA(null,null,null,q,p)
d=B.b([a3],s)
a4=new A.yL(e,g,h,r,new A.aPK()).aLb(d)
a5=k.b.$1(a4)
a6=k.aM_(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.Is(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gHb()}k.aY(a5,a4)
case 5:u.length===t||(0,B.r)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.H(null,w)}})
return B.I($async$DQ,w)}}
A.hH.prototype={
K(){return"Type1Fonts."+this.b}}
A.uC.prototype={
k(d){var x=D.k31.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.SI.prototype={
k(d){return"BoxConstraint <0, "+B.n(this.b)+"> <0, "+B.n(this.d)+">"}}
A.alx.prototype={
ge3(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+C.b.av(u,1)+")"
return"EdgeInsets("+C.b.av(u,1)+", "+C.b.av(v.b,1)+", "+C.b.av(x,1)+", "+C.b.av(v.d,1)+")"}}
A.FI.prototype={
Z(d,e){var x=this
return new A.FI(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.ahn.prototype={}
A.ahm.prototype={
k(d){return A.biD(0,0)}}
A.Wi.prototype={}
A.Gt.prototype={
Hy(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.ajW(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.a()
u=new B.bu(new Float64Array(16))
u.bU(v.a)
v=x.a
t=x.b
s=new B.c1(new Float64Array(3))
s.eq(v,t,0)
r=u.jv(s)
s=t+x.d
q=new B.c1(new Float64Array(3))
q.eq(v,s,0)
p=u.jv(q)
x=v+x.c
v=new B.c1(new Float64Array(3))
v.eq(x,t,0)
o=u.jv(v)
v=new B.c1(new Float64Array(3))
v.eq(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.jv(v).a
q=y.n
n=B.b([s[0],x[0],t[0],v[0]],q)
m=B.b([s[1],x[1],t[1],v[1]],q)
C.c.hD(n,D.t4)
C.c.hD(m,D.t4)
C.c.hD(n,C.fs)
C.c.hD(m,C.fs)
q=a2.b
x=q.e
v=a3.d
B.ut(v)
l=x.a.get(v)
if(l==null){l=B.q(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,D.L3)
if(x==null){x=q.aGb(a3,null,null)
l.m(0,D.L3,x)}v=a2.a
t=v.c
s=v.d
q=x.gcV()
k=x.gb7()
j=A.bdz(a2.c,new A.fF(q/1,k/1),new A.fF(t,s))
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
w.U5()
w.aIO(s,v,f,t)
w.aGA()
w.aIN(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gcV()*a0,x.gb7()*a1)
w.acQ()}}
A.aq0.prototype={
gcV(){return this.d.a>=4?this.c:this.b},
gb7(){return this.d.a<4?this.c:this.b}}
A.aq_.prototype={
aGb(d,e,f){if(f==null||f>=this.f.gcV())return A.b95(d.d,this.f)
return A.b95(d.d,A.bdM(this.f,null,null,D.dl,!1,null,f))}}
A.ayw.prototype={}
A.Ii.prototype={
K(){return"PageOrientation."+this.b}}
A.a_r.prototype={
gos(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gSn(){var x=this.a.gaam()
return x},
aM_(d,e,f){var x,w,v,u,t,s,r=this,q=r.gSn()
q.toString
x=f.b
w=x<1/0?x:A.b68(d.b.gcV(),0,x)
x=f.d
v=x<1/0?x:A.b68(d.b.gb7(),0,x)
x=d.b
x=A.bdz(d.c,new A.fF(x.gcV(),x.gb7()),new A.fF(w,v)).b
u=x.a
x=x.b
d.a=new A.It(0,0,u,x)
t=r.gos().a===1/0?u+q.a+q.c:r.gos().a
s=r.gos().b===1/0?x+q.b+q.d:r.gos().b
d.a=new A.It(q.a,s-x-q.b,u,x)
return new A.fF(t,s)},
aY(d,e){var x,w,v,u,t=this,s=t.gSn()
s.toString
t.gos()
s.ge3()
t.gos()
if(t.a.gHb()){s=t.gSn()
s.toString
x=e.b
x.U5()
w=B.dp()
w.wx(-1.5707963267948966)
v=s.b
w.dt(-t.gos().b-s.a+v,-t.gos().b+t.gos().a+v-s.c,0,1)
u=w.a
s=x.e
new A.j3(B.b([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).lK(x.d,s)
s.d8(new B.cj(" cm "))
s=x.b
s===$&&B.a()
s.a.ed(w)
d.Hy(e)
x.acQ()}else d.Hy(e)}}
A.aw0.prototype={
gHb(){var x,w=this.b
if(w===D.k6M){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===D.k6N){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
gaam(){var x=this.c
if(this.gHb())return new A.FI(x.d,x.a,x.b,x.c)
else return x}}
A.Wt.prototype={
K(){return"FontWeight."+this.b}}
A.Ws.prototype={
K(){return"FontStyle."+this.b}}
A.aFf.prototype={
K(){return"TextDecorationStyle."+this.b}}
A.a2z.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a2z))return!1
return this.a===e.a},
gt(d){return C.d.gt(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.b([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+C.c.bW(x,", ")+"])"}}
A.aFP.prototype={
Fo(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gGa(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.baw(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aI3(d,e,f,g,h,i){var x=null
return this.Fo(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
a6g(d){var x=null
return this.Fo(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
rw(d){var x=null
return this.Fo(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aHQ(d,e){var x=null
return this.Fo(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gGa(){var x,w=this
if(w.x!==D.fT)if(w.y!==D.fS){x=w.c
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.e
if(x==null)x=w.c
if(x==null)x=w.d
return x==null?w.f:x}else if(w.y!==D.fS){x=w.d
if(x==null)x=w.c
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.f
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.c:x}},
k(d){var x=this
return"TextStyle(color:"+x.b.k(0)+" font:"+B.n(x.gGa())+" size:"+B.n(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.n(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.n(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a2O.prototype={}
A.aPK.prototype={}
A.yL.prototype={
aLb(d){var x,w,v,u=this,t=B.eA(null,null,null,y.v,y.B)
t.P(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.r)(d),++w){v=d[w]
t.m(0,B.v(v),v)}x=u.e
return new A.yL(u.a,u.b,t,u.d,x)}}
A.zH.prototype={}
A.a3k.prototype={
Hy(d){}}
var z=a.updateTypes(["u(hP)","~(i,on)","u(eW<bT>)","j(kF,kF)","M<j>(M<j>{level:j?,windowBits:j})","~(j,zx)","hP(hP,hP)","Gt(yL)","ev(ev,e4<bT>)","ef(e4<bT>)","fg(aG)","bF<i,ef>(i,e4<bT>)"])
A.apQ.prototype={
$2(d,e){var x=A.b7G(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.apR.prototype={
$2(d,e){var x=e.d1()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.apS.prototype={
$2(d,e){var x=A.b7G(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.aZZ.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.IE(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.Ix(d)/t:s,n=o-v.e
p=p?u.Is(d)/t:s
x=p-v.f
u=q>=4?u.tL(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:233}
A.aqb.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:798}
A.aqa.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:799}
A.aZ0.prototype={
$1(d){return A.bdI(d,this.a.a)},
$S:z+0}
A.aZm.prototype={
$1(d){var x=this.a
return d.gcV()!==x.gcV()||d.gb7()!==x.gb7()},
$S:z+0}
A.aZC.prototype={
$2(d,e){return e.gcV()*e.gb7()>d.gcV()*d.gb7()?e:d},
$S:z+6}
A.b_B.prototype={
$1(d){return d.gA1()},
$S:z+0}
A.aPY.prototype={
$0(){return this.a.x=!0},
$S:0}
A.aPZ.prototype={
$0(){return this.a.x=!1},
$S:0}
A.aQ_.prototype={
$0(){var x=this.a
return x.x?null:x.uG(this.b)},
$S:0}
A.aZY.prototype={
$1(d){return new A.Gt(this.a,D.On)},
$S:z+7}
A.aZA.prototype={
$2(d,e){return B.K8(B.bmW(new B.rW(B.b5R(C.aQ),new B.e0(new A.aZB(d,e),null),null)),D.kc8)},
$S:800}
A.aZB.prototype={
$1(d){var x=null,w=B.P(d).ax,v=w.p2
w=v==null?w.k2:v
return B.hR(!1,C.a9,!0,x,B.hu(new B.aX(C.kz,new A.SD(this.a,this.b,x),x),!0,x),C.r,w,0,x,x,x,x,x,C.c3)},
$S:801}
A.aKD.prototype={
$1(d){return B.fD(d.eT().D(0,B.xv(this.a.c)),$.aD)},
$S:248}
A.ail.prototype={
$0(){var x=null
return B.bm(B.bJ(x,x,C.r,this.a,x,x,x,0.8,x,x,x,x,x),1)},
$S:277}
A.aik.prototype={
$2(d,e){return B.oH(this.a.d,B.bc(d,null,y.m).w.vf(new B.L(e.b,e.d)))},
$S:251}
A.aih.prototype={
$1(d){var x=""+d
return this.a?B.cd(x):x},
$S:278}
A.aii.prototype={
$1(d){return C.c.n7(this.a.b,new A.aij(d)).b},
$S:802}
A.aij.prototype={
$1(d){return d.a===this.a},
$S:38}
A.aif.prototype={
$1(d){var x=null,w=this.a.bw(0.3),v=this.b.b.h(0,600)
v.toString
return B.bJ(x,B.b8(B.b([B.bm(B.X(d.a,x,x,x,x,B.av(v,13,C.i,1.4,x),x,x,x),4),B.bm(B.X(d.b,x,x,x,x,B.av(this.c,15,C.C,1.4,x),x,x,x),5)],y.p),C.K,C.j,C.k,0),C.r,x,x,new B.bW(x,x,new B.cG(C.o,C.o,new B.aS(w,0.8,C.x,-1),C.o),x,x,x,C.Y),x,x,x,C.dK,x,x,x)},
$S:803}
A.aig.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e.b>=560,j=C.d.dD(4),i=y.p
if(k){x=B.b([],i)
for(w=m.b,v=B.a1(w).c,u=B.h9(w,0,B.mf(j,"count",y.S),v),t=u.$ti,u=new B.bB(u,u.gC(0),t.i("bB<at.E>")),s=m.c,t=t.i("at.E");u.q();){r=u.d
x.push(s.$1(r==null?t.a(r):r))}x=B.bm(B.aQ(x,C.p,C.j,C.k),1)
u=B.b([],i)
for(w=B.h9(w,j,l,v),v=w.$ti,w=new B.bB(w,w.gC(0),v.i("bB<at.E>")),v=v.i("at.E");w.q();){r=w.d
u.push(s.$1(r==null?v.a(r):r))}q=B.b8(B.b([x,C.M3,B.bm(B.aQ(u,C.p,C.j,C.k),1)],i),C.K,C.j,C.k,0)}else{x=B.b([],i)
for(w=m.b,v=m.c,p=0;p<8;++p)x.push(v.$1(w[p]))
q=B.aQ(x,C.p,C.j,C.k)}x=k?360:300
w=k?360:300
v=m.e
u=m.f.b
v=m.d.eh($.agY(),y.q)===C.eM?new B.Kg(v,u,!1,l):new B.I1(v,u,!1,l)
u=m.r
t=B.X("\u0965 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0965",l,l,l,l,B.cF(17,1.35,u),C.ba,l,l)
s=m.w
o=B.X(s.gF1(),l,l,l,l,B.cF(21,1.3,u),C.ba,l,l)
n=m.a.e.b
s=n.length===0?s.gqn():n
return B.Bf(new B.cT(new B.a7(0,1/0,e.d,1/0),B.aQ(B.b([B.aQ(B.b([t,C.aE,o,B.X(s,l,l,l,l,B.cF(30,1.25,m.x),C.ba,l,l)],i),C.p,C.j,C.k),new B.aX(D.Tj,B.c5(new B.cT(new B.a7(0,x,0,w),v,l),l,l),l),B.aQ(B.b([B.bJ(l,l,C.r,u,l,l,l,1.2,l,l,l,l,l),q,C.W,B.X("\u0965 \u0936\u0941\u092d\u092e\u094d \u0965",l,l,l,l,B.av(u,15,C.C,1.4,l),C.ba,l,l)],i),C.aL,C.j,C.k)],i),C.aL,C.dv,C.k),l),l)},
$S:804}
A.awo.prototype={
$2(d,e){return d},
$S:z+8}
A.awn.prototype={
$1(d){return d.y},
$S:z+2}
A.awp.prototype={
$0(){var x=0,w=B.J(y.D),v,u=this,t
var $async$$0=B.K(function(d,e){if(d===1)return B.G(e,w)
for(;;)switch(x){case 0:t=new A.As(new Uint8Array(65536))
x=3
return B.B(u.a.NZ(t,u.b),$async$$0)
case 3:v=C.t.dl(t.a,0,t.b)
x=1
break
case 1:return B.H(v,w)}})
return B.I($async$$0,w)},
$S:805}
A.awh.prototype={
$1(d){return new A.ef(d.a,d.b)},
$S:z+9}
A.awg.prototype={
$1(d){return new A.fg(d)},
$S:z+10}
A.awj.prototype={
$2(d,e){return new B.bF(d,new A.ef(e.a,e.b),y.Z)},
$S:z+11}
A.awk.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:806}
A.awl.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.d8(B.b3(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.d8(new B.cj(d))
if(v.a!=null)if(e instanceof A.cp||e instanceof A.jZ)u.kb(10)
else u.d8(B.b3(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.fg))if(!(e instanceof A.vw))x=e instanceof A.ef
if(x)u.kb(32)}e.hA(w.d,u,v.a)
if(v.a!=null)u.kb(10)},
$S(){return B.l(this.b).i("~(i,cp.T)")}}
A.awB.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=C.d.BO(e,(d-u-1)*8)
v&2&&B.w(x,9)
x.setUint8(t,s&255);++w.a}},
$S:807}
A.awA.prototype={
$2(d,e){return C.d.bP(d.a,e.a)},
$S:z+3}
A.awy.prototype={
$2(d,e){return C.d.bP(d.a,e.a)},
$S:z+3}
A.awz.prototype={
$2(d,e){return d+e},
$S:808}
A.awu.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.eW.prototype
x.BZ=x.qc
x=A.Ar.prototype
x.aiA=x.Bh
x=A.O8.prototype
x.akl=x.qc
x=A.a3k.prototype
x.ajW=x.Hy})();(function installTearOffs(){var x=a.installInstanceTearOff
x(A.a5j.prototype,"gaIX",0,1,null,["$3$level$windowBits","$1"],["a7D","o9"],4,0,0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.x,[A.aNy,A.aHp,A.akG,A.kU,A.aMZ,A.aUa,A.a5j,A.aql,A.avn,A.dQ,A.uR,A.Wb,A.on,A.zx,A.aPs,A.ahp,A.Xm,A.a_H,A.awm,A.bT,A.a_J,A.a_O,A.aal,A.As,A.CS,A.a_L,A.awq,A.Is,A.fF,A.b1M,A.It,A.al7,A.uC,A.SI,A.alx,A.ahn,A.Wi,A.a3k,A.aq0,A.a_r,A.aw0,A.a2z,A.aFP,A.zH,A.aPK,A.yL])
u(A.aWZ,A.aHp)
v(B.Cp,[A.Cl,A.SQ,A.mw,A.hM,A.G9,A.qG,A.ao5,A.GP,A.anq,A.aws,A.awx,A.awv,A.a_I,A.aww,A.awr,A.awt,A.aiq,A.hH,A.Ii,A.Wt,A.Ws,A.aFf])
u(A.aqk,A.aql)
u(A.avm,A.avn)
v(B.aa,[A.a8a,A.a7e,A.SD,A.Y1])
v(B.m,[A.yt,A.yu,A.yv,A.yw,A.yx,A.yy,A.yA,A.yB,A.yC,A.yD,A.yE,A.u6,A.hP,A.hv,A.vy,A.vz,A.vA,A.vB,A.vC,A.vD,A.vE,A.vF,A.vG,A.vH,A.vI,A.vJ,A.eD])
v(A.u6,[A.ajL,A.Ti])
u(A.FT,A.uR)
v(B.qh,[A.apQ,A.apR,A.apS,A.aZC,A.aZA,A.aik,A.aig,A.awo,A.awj,A.awk,A.awl,A.awB,A.awA,A.awy,A.awz])
v(B.jw,[A.aZZ,A.aqb,A.aqa,A.aZ0,A.aZm,A.b_B,A.aZY,A.aZB,A.aKD,A.aih,A.aii,A.aij,A.aif,A.awn,A.awh,A.awg,A.awu])
v(A.hv,[A.Gx,A.Gy,A.Gz,A.GA,A.GB,A.GC,A.zz,A.zA,A.zB,A.GD,A.zC,A.oo])
u(A.rd,B.yK)
u(A.aam,B.ub)
v(B.qg,[A.aPY,A.aPZ,A.aQ_,A.ail,A.awp])
u(A.SC,B.hn)
u(A.a8r,B.yR)
v(A.bT,[A.jZ,A.vw,A.cp,A.ef,A.dM,A.fg,A.j3,A.re,A.aan])
u(A.Si,B.ck)
u(A.Ip,A.cp)
u(A.e4,A.aal)
u(A.kF,A.ef)
u(A.a_P,A.aan)
u(A.eW,A.e4)
v(A.eW,[A.a_K,A.a_G,A.Ar,A.a_M,A.O8,A.a_N])
u(A.At,A.Ar)
u(A.Iq,A.At)
u(A.Ir,A.O8)
u(A.FI,A.alx)
u(A.ahm,A.ahn)
u(A.Gt,A.a3k)
u(A.aq_,A.aq0)
u(A.ayw,A.aq_)
u(A.a2O,A.zH)
x(A.aal,A.a_J)
x(A.aan,A.a_J)
w(A.O8,A.awq)})()
B.Dp(b.typeUniverse,JSON.parse('{"a8a":{"aa":[],"c":[]},"yt":{"bX":[],"m":["aG"],"m.E":"aG"},"yu":{"bX":[],"m":["aG"],"m.E":"aG"},"yv":{"bX":[],"m":["aG"],"m.E":"aG"},"yw":{"bX":[],"m":["aG"],"m.E":"aG"},"yx":{"bX":[],"m":["aG"],"m.E":"aG"},"yy":{"bX":[],"m":["aG"],"m.E":"aG"},"yA":{"bX":[],"m":["aG"],"m.E":"aG"},"yB":{"bX":[],"m":["aG"],"m.E":"aG"},"yC":{"bX":[],"m":["aG"],"m.E":"aG"},"yD":{"bX":[],"m":["aG"],"m.E":"aG"},"yE":{"bX":[],"m":["aG"],"m.E":"aG"},"u6":{"bX":[],"m":["aG"],"m.E":"aG"},"ajL":{"bX":[],"m":["aG"],"m.E":"aG"},"Ti":{"bX":[],"m":["aG"],"m.E":"aG"},"hP":{"m":["bU"],"m.E":"bU"},"hv":{"m":["bU"]},"Gx":{"hv":[],"m":["bU"],"m.E":"bU"},"Gy":{"hv":[],"m":["bU"],"m.E":"bU"},"Gz":{"hv":[],"m":["bU"],"m.E":"bU"},"GA":{"hv":[],"m":["bU"],"m.E":"bU"},"GB":{"hv":[],"m":["bU"],"m.E":"bU"},"GC":{"hv":[],"m":["bU"],"m.E":"bU"},"zz":{"hv":[],"m":["bU"],"m.E":"bU"},"zA":{"hv":[],"m":["bU"],"m.E":"bU"},"zB":{"hv":[],"m":["bU"],"m.E":"bU"},"GD":{"hv":[],"m":["bU"],"m.E":"bU"},"zC":{"hv":[],"m":["bU"],"m.E":"bU"},"oo":{"hv":[],"m":["bU"],"m.E":"bU"},"vy":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vz":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vA":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vB":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vC":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vD":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vE":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vF":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vG":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vH":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vI":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"vJ":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"eD":{"bU":[],"bX":[],"m":["aG"],"m.E":"aG"},"Xm":{"bI":[]},"rd":{"U":[],"c":[]},"aam":{"a_":["rd"]},"a7e":{"aa":[],"c":[]},"SD":{"aa":[],"c":[]},"SC":{"hn":[],"U":[],"c":[]},"Y1":{"aa":[],"c":[]},"a8r":{"ad":[]},"jZ":{"bT":[]},"Si":{"ck":["ev","ev"],"ck.S":"ev","ck.T":"ev"},"vw":{"bT":[]},"cp":{"bT":[],"cp.T":"1"},"Ip":{"cp":["bT"],"bT":[],"cp.T":"bT"},"ef":{"bT":[]},"dM":{"bT":[]},"fg":{"bT":[]},"j3":{"bT":[]},"re":{"bT":[]},"kF":{"ef":[],"bT":[]},"a_P":{"bT":[]},"a_K":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"a_G":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"Iq":{"At":[],"eW":["cp<bT>"],"e4":["cp<bT>"]},"a_M":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"eW":{"e4":["1"]},"Ar":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"Ir":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"a_N":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"At":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"a2O":{"zH":[]},"bU":{"bX":[],"m":["aG"]},"bnH":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"bnJ":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"bnP":{"eW":["cp<bT>"],"e4":["cp<bT>"]},"bnR":{"eW":["cp<bT>"],"e4":["cp<bT>"]}}'))
var y=(function rtii(){var x=B.a6
return{x:x("hj"),J:x("hJ"),F:x("ds<c4?>"),q:x("eK"),V:x("cj"),G:x("bX"),U:x("bA<hM,j>"),Q:x("fa<a_<U>>"),P:x("on"),r:x("zx"),I:x("hv"),W:x("oo"),B:x("zH"),g:x("p<hP>"),T:x("p<zH>"),w:x("p<a_r>"),R:x("p<bnH>"),O:x("p<bAX>"),Y:x("p<eW<bT>>"),f:x("p<Ir>"),E:x("p<re>"),d:x("p<kF>"),C:x("p<bU>"),X:x("p<+(i,i)>"),_:x("p<p2>"),s:x("p<i>"),p:x("p<c>"),n:x("p<o>"),t:x("p<j>"),h:x("p<aG>"),c:x("bv<a_<U>>"),e:x("v1<CS>"),L:x("M<j>"),Z:x("bF<i,ef>"),m:x("ij"),i:x("bf"),j:x("jX"),k:x("jZ<bT>"),K:x("bT"),cu:x("cp<bT>"),u:x("bnJ"),bS:x("a_L"),az:x("Iq"),z:x("ef"),bm:x("dM"),ac:x("fg"),a:x("e4<bT>"),cK:x("e4<Ip>"),M:x("eW<bT>"),cC:x("bnP"),b0:x("bnR"),aI:x("re"),aY:x("At"),bq:x("+(j?,j?)"),A:x("p2"),N:x("i"),v:x("hY"),D:x("ev"),ci:x("cK<ef>"),l:x("c"),d4:x("am<~>"),cB:x("Da"),y:x("u"),S:x("j"),H:x("hj?"),b:x("fg?"),bv:x("CS?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.On=new A.aiq(0,"fill")
D.t3=new A.SQ(0,"littleEndian")
D.nR=new A.SQ(1,"bigEndian")
D.t4=new B.ih(B.beq(),B.a6("ih<o>"))
D.kn3=new A.ahm()
D.Pi=new A.a_H()
D.PD=new A.a5j()
D.nW=new A.mw(0,"rgba")
D.ts=new A.mw(1,"bgra")
D.tt=new A.mw(2,"abgr")
D.tu=new A.mw(3,"argb")
D.nX=new A.mw(4,"rgb")
D.tv=new A.mw(5,"bgr")
D.tw=new A.mw(6,"grayAlpha")
D.tx=new A.mw(7,"red")
D.Tc=new A.FI(0,0,0,0)
D.Tj=new B.ak(0,16,0,16)
D.Tt=new B.ak(12,8,12,0)
D.Tu=new B.ak(14,14,14,10)
D.TC=new B.ak(16,16,16,96)
D.Hb=new A.fF(0,0)
D.U1=new A.Wi(D.Hb,D.Hb)
D.U7=new A.anq(2,"both")
D.U9=new A.Ws(0,"normal")
D.fS=new A.Ws(1,"italic")
D.Ub=new A.Wt(0,"normal")
D.fT=new A.Wt(1,"bold")
D.eV=new A.G9(0,"uint")
D.kP=new A.G9(1,"int")
D.kQ=new A.G9(2,"float")
D.fU=new A.hM(0,"uint1")
D.fV=new A.hM(1,"uint2")
D.fW=new A.hM(10,"float32")
D.fX=new A.hM(11,"float64")
D.fY=new A.hM(2,"uint4")
D.ce=new A.hM(3,"uint8")
D.iz=new A.hM(4,"uint16")
D.iA=new A.hM(5,"uint32")
D.iB=new A.hM(6,"int8")
D.iC=new A.hM(7,"int16")
D.iD=new A.hM(8,"int32")
D.fZ=new A.hM(9,"float16")
D.kS=new A.ao5(2,"sequence")
D.Ut=new B.cf(57857,"MaterialIcons",null,!1)
D.UW=new B.hO(D.Ut,null,null,null,null)
D.z=new A.qG(0,"none")
D.aR=new A.qG(2,"ascii")
D.av=new A.qG(3,"short")
D.cf=new A.qG(4,"long")
D.d1=new A.qG(5,"rational")
D.kZ=new A.qG(7,"undefined")
D.dl=new A.GP(0,"nearest")
D.Vv=new A.GP(1,"linear")
D.Vw=new A.GP(3,"average")
D.a9H=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.adP=x([252,243,207,63],y.t)
D.aig=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.ajG=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.aOZ=x([60,60],y.t)
D.aPf=x([62,62],y.t)
D.aPo=x([63,207,243,252],y.t)
D.bgH=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.bDk=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.ceV=x([37,194,165,194,177,195,171,10],y.t)
D.cnv=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.cyv=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.d_G=x([254,253,251,247,239,223,191,127],y.t)
D.d2q=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.d3w=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.fXj=x([],B.a6("p<uC>"))
D.k7b=new A.dM("/PDF")
D.k7c=new A.dM("/Text")
D.k74=new A.dM("/ImageB")
D.k79=new A.dM("/ImageC")
D.hIj=x([D.k7b,D.k7c,D.k74,D.k79],B.a6("p<dM>"))
D.ds=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.hZz=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.jKf=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
D.k5k={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
D.Gm=new B.ac(D.k5k,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.a6("ac<i,j>"))
D.khY=new A.hH(0,"courier")
D.khZ=new A.hH(1,"courierBold")
D.ki3=new A.hH(2,"courierBoldOblique")
D.ki4=new A.hH(3,"courierOblique")
D.ML=new A.hH(4,"helvetica")
D.MM=new A.hH(5,"helveticaBold")
D.MN=new A.hH(6,"helveticaBoldOblique")
D.MO=new A.hH(7,"helveticaOblique")
D.ki5=new A.hH(8,"times")
D.ki6=new A.hH(9,"timesBold")
D.ki_=new A.hH(10,"timesBoldItalic")
D.ki0=new A.hH(11,"timesItalic")
D.ki1=new A.hH(12,"symbol")
D.ki2=new A.hH(13,"zapfDingbats")
D.k31=new B.bA([D.khY,"Courier",D.khZ,"Courier-Bold",D.ki3,"Courier-BoldOblique",D.ki4,"Courier-Oblique",D.ML,"Helvetica",D.MM,"Helvetica-Bold",D.MN,"Helvetica-BoldOblique",D.MO,"Helvetica-Oblique",D.ki5,"Times-Roman",D.ki6,"Times-Bold",D.ki_,"Times-BoldItalic",D.ki0,"Times-Italic",D.ki1,"Symbol",D.ki2,"ZapfDingbats"],B.a6("bA<hH,i>"))
D.GL=new B.bA([D.fU,1,D.fV,3,D.fY,15,D.ce,255,D.iz,65535,D.iA,4294967295,D.iB,127,D.iC,32767,D.iD,2147483647,D.fZ,1,D.fW,1,D.fX,1],y.U)
D.k4R=new B.bA([D.fU,1,D.fV,1,D.fY,1,D.ce,1,D.iz,2,D.iA,4,D.iB,1,D.iC,2,D.iD,4,D.fZ,2,D.fW,4,D.fX,8],y.U)
D.k5z=new B.f(0,-4)
D.k5G=new B.f(4.5,-4.5)
D.k5N=new B.f(-4.5,4.5)
D.k5Q=new B.f(-4.5,-4.5)
D.k5X=new B.f(4.5,4.5)
D.k6L=new A.Ii(0,"natural")
D.k6M=new A.Ii(1,"landscape")
D.k6N=new A.Ii(2,"portrait")
D.mn=new A.a_I(1,"inUse")
D.H8=new A.awr(0,"topLeft")
D.H9=new A.dM("/DeviceRGB")
D.k71=new A.dM("/Page")
D.k72=new A.dM("/ASCII85Decode")
D.k73=new A.dM("/FlateDecode")
D.k75=new A.dM("/Pages")
D.k76=new A.dM("/DeviceGray")
D.k77=new A.dM("/Group")
D.k78=new A.dM("/XRef")
D.k7a=new A.dM("/Catalog")
D.k7d=new A.dM("/Transparency")
D.k7e=new A.fg(0)
D.Ha=new A.fg(8)
D.k7f=new A.Is(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.k7g=new A.aws(0,"none")
D.knq=new A.awt(0,"none")
D.Hc=new A.awx(1,"pdf_1_5")
D.k7h=new A.a_O(null,null,!1,D.Hc)
D.k7i=new A.awv(0,"binary")
D.k7j=new A.aww(0,"fill")
D.k70=new A.a_I(0,"free")
D.k7k=new A.kF(0,D.k70,0,65535)
D.L3=new B.F(null,null)
D.Lz=new B.d_([D.fZ,D.fW,D.fX],B.a6("d_<hM>"))
D.kc8=new B.L(640,905)
D.kd3=new A.aFf(0,"solid")
D.kd6=new A.a2z(0)
D.nd=new A.Cl(0,"none")
D.klC=new A.Cl(1,"partial")
D.klD=new A.Cl(2,"full")
D.jw=new A.Cl(3,"finish")
D.kn0=new A.aWZ(null)})();(function staticFields(){$.mA=B.c2()
$.bdq=null
$.fx=null
$.b7k=B.c2()
$.b1L=B.q(B.a6("o"),y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bB7","bfS",()=>{var v=new A.aNy(B.bn6(8))
v.amk()
return v})
x($,"bCh","b4F",()=>B.HU(D.a9H))
x($,"bCg","b_M",()=>B.HU(D.cyv))
x($,"bCf","bgz",()=>B.HU(D.ajG))
x($,"bCe","b4E",()=>B.HU(D.hZz))
x($,"bCb","b4D",()=>B.HU(D.bDk))
x($,"bCi","b4G",()=>B.HU(D.cnv))
x($,"bCd","bgy",()=>B.a_2(D.aig))
x($,"bCc","bgx",()=>B.a_2(D.bgH))
x($,"bCv","b_O",()=>B.a_2(D.d2q))
x($,"bCt","b4I",()=>B.a_2(D.d3w))
x($,"bCu","bgG",()=>A.b2W($.b_O(),$.b4F(),257,286,15))
x($,"bCs","bgF",()=>A.b2W($.b4I(),$.b_M(),0,30,15))
x($,"bCr","bgE",()=>A.b2W(null,$.bgz(),0,19,7))
x($,"bEV","b5e",()=>{var v=null,u="ISOSpeed"
return B.an([11,A.a5("ProcessingSoftware",D.aR,v),254,A.a5("SubfileType",D.cf,1),255,A.a5("OldSubfileType",D.cf,1),256,A.a5("ImageWidth",D.cf,1),257,A.a5("ImageLength",D.cf,1),258,A.a5("BitsPerSample",D.av,1),259,A.a5("Compression",D.av,1),262,A.a5("PhotometricInterpretation",D.av,1),263,A.a5("Thresholding",D.av,1),264,A.a5("CellWidth",D.av,1),265,A.a5("CellLength",D.av,1),266,A.a5("FillOrder",D.av,1),269,A.a5("DocumentName",D.aR,v),270,A.a5("ImageDescription",D.aR,v),271,A.a5("Make",D.aR,v),272,A.a5("Model",D.aR,v),273,A.a5("StripOffsets",D.cf,v),274,A.a5("Orientation",D.av,1),277,A.a5("SamplesPerPixel",D.av,1),278,A.a5("RowsPerStrip",D.cf,1),279,A.a5("StripByteCounts",D.cf,1),280,A.a5("MinSampleValue",D.av,1),281,A.a5("MaxSampleValue",D.av,1),282,A.a5("XResolution",D.d1,1),283,A.a5("YResolution",D.d1,1),284,A.a5("PlanarConfiguration",D.av,1),285,A.a5("PageName",D.aR,v),286,A.a5("XPosition",D.d1,1),287,A.a5("YPosition",D.d1,1),290,A.a5("GrayResponseUnit",D.av,1),291,A.a5("GrayResponseCurve",D.z,v),292,A.a5("T4Options",D.z,v),293,A.a5("T6Options",D.z,v),296,A.a5("ResolutionUnit",D.av,1),297,A.a5("PageNumber",D.av,2),300,A.a5("ColorResponseUnit",D.z,v),301,A.a5("TransferFunction",D.av,768),305,A.a5("Software",D.aR,v),306,A.a5("DateTime",D.aR,v),315,A.a5("Artist",D.aR,v),316,A.a5("HostComputer",D.aR,v),317,A.a5("Predictor",D.av,1),318,A.a5("WhitePoint",D.d1,2),319,A.a5("PrimaryChromaticities",D.d1,6),320,A.a5("ColorMap",D.av,v),321,A.a5("HalftoneHints",D.av,2),322,A.a5("TileWidth",D.cf,1),323,A.a5("TileLength",D.cf,1),324,A.a5("TileOffsets",D.cf,v),325,A.a5("TileByteCounts",D.cf,v),326,A.a5("BadFaxLines",D.z,v),327,A.a5("CleanFaxData",D.z,v),328,A.a5("ConsecutiveBadFaxLines",D.z,v),332,A.a5("InkSet",D.z,v),333,A.a5("InkNames",D.z,v),334,A.a5("NumberofInks",D.z,v),336,A.a5("DotRange",D.z,v),337,A.a5("TargetPrinter",D.aR,v),338,A.a5("ExtraSamples",D.av,v),339,A.a5("SampleFormat",D.av,1),340,A.a5("SMinSampleValue",D.z,v),341,A.a5("SMaxSampleValue",D.z,v),342,A.a5("TransferRange",D.z,v),343,A.a5("ClipPath",D.z,v),512,A.a5("JPEGProc",D.z,v),513,A.a5("JPEGInterchangeFormat",D.z,v),514,A.a5("JPEGInterchangeFormatLength",D.z,v),529,A.a5("YCbCrCoefficients",D.d1,3),530,A.a5("YCbCrSubSampling",D.av,1),531,A.a5("YCbCrPositioning",D.av,1),532,A.a5("ReferenceBlackWhite",D.d1,6),700,A.a5("ApplicationNotes",D.av,1),18246,A.a5("Rating",D.av,1),33421,A.a5("CFARepeatPatternDim",D.z,v),33422,A.a5("CFAPattern",D.z,v),33423,A.a5("BatteryLevel",D.z,v),33432,A.a5("Copyright",D.aR,v),33434,A.a5("ExposureTime",D.d1,1),33437,A.a5("FNumber",D.d1,v),33723,A.a5("IPTC-NAA",D.cf,1),34665,A.a5("ExifOffset",D.z,v),34675,A.a5("InterColorProfile",D.z,v),34850,A.a5("ExposureProgram",D.av,1),34852,A.a5("SpectralSensitivity",D.aR,v),34853,A.a5("GPSOffset",D.z,v),34855,A.a5(u,D.cf,1),34856,A.a5("OECF",D.z,v),34864,A.a5("SensitivityType",D.av,1),34866,A.a5("RecommendedExposureIndex",D.cf,1),34867,A.a5(u,D.cf,1),36864,A.a5("ExifVersion",D.kZ,v),36867,A.a5("DateTimeOriginal",D.aR,v),36868,A.a5("DateTimeDigitized",D.aR,v),36880,A.a5("OffsetTime",D.aR,v),36881,A.a5("OffsetTimeOriginal",D.aR,v),36882,A.a5("OffsetTimeDigitized",D.aR,v),37121,A.a5("ComponentsConfiguration",D.kZ,v),37122,A.a5("CompressedBitsPerPixel",D.z,v),37377,A.a5("ShutterSpeedValue",D.z,v),37378,A.a5("ApertureValue",D.z,v),37379,A.a5("BrightnessValue",D.z,v),37380,A.a5("ExposureBiasValue",D.z,v),37381,A.a5("MaxApertureValue",D.z,v),37382,A.a5("SubjectDistance",D.z,v),37383,A.a5("MeteringMode",D.z,v),37384,A.a5("LightSource",D.z,v),37385,A.a5("Flash",D.z,v),37386,A.a5("FocalLength",D.z,v),37396,A.a5("SubjectArea",D.z,v),37500,A.a5("MakerNote",D.kZ,v),37510,A.a5("UserComment",D.kZ,v),37520,A.a5("SubSecTime",D.z,v),37521,A.a5("SubSecTimeOriginal",D.z,v),37522,A.a5("SubSecTimeDigitized",D.z,v),40091,A.a5("XPTitle",D.z,v),40092,A.a5("XPComment",D.z,v),40093,A.a5("XPAuthor",D.z,v),40094,A.a5("XPKeywords",D.z,v),40095,A.a5("XPSubject",D.z,v),40960,A.a5("FlashPixVersion",D.z,v),40961,A.a5("ColorSpace",D.av,1),40962,A.a5("ExifImageWidth",D.av,1),40963,A.a5("ExifImageLength",D.av,1),40964,A.a5("RelatedSoundFile",D.z,v),40965,A.a5("InteroperabilityOffset",D.z,v),41483,A.a5("FlashEnergy",D.z,v),41484,A.a5("SpatialFrequencyResponse",D.z,v),41486,A.a5("FocalPlaneXResolution",D.z,v),41487,A.a5("FocalPlaneYResolution",D.z,v),41488,A.a5("FocalPlaneResolutionUnit",D.z,v),41492,A.a5("SubjectLocation",D.z,v),41493,A.a5("ExposureIndex",D.z,v),41495,A.a5("SensingMethod",D.z,v),41728,A.a5("FileSource",D.z,v),41729,A.a5("SceneType",D.z,v),41730,A.a5("CVAPattern",D.z,v),41985,A.a5("CustomRendered",D.z,v),41986,A.a5("ExposureMode",D.z,v),41987,A.a5("WhiteBalance",D.z,v),41988,A.a5("DigitalZoomRatio",D.z,v),41989,A.a5("FocalLengthIn35mmFilm",D.z,v),41990,A.a5("SceneCaptureType",D.z,v),41991,A.a5("GainControl",D.z,v),41992,A.a5("Contrast",D.z,v),41993,A.a5("Saturation",D.z,v),41994,A.a5("Sharpness",D.z,v),41995,A.a5("DeviceSettingDescription",D.z,v),41996,A.a5("SubjectDistanceRange",D.z,v),42016,A.a5("ImageUniqueID",D.z,v),42032,A.a5("CameraOwnerName",D.aR,v),42033,A.a5("BodySerialNumber",D.aR,v),42034,A.a5("LensSpecification",D.z,v),42035,A.a5("LensMake",D.aR,v),42036,A.a5("LensModel",D.aR,v),42037,A.a5("LensSerialNumber",D.aR,v),42240,A.a5("Gamma",D.d1,1),50341,A.a5("PrintIM",D.z,v),59932,A.a5("Padding",D.z,v),59933,A.a5("OffsetSchema",D.z,v),65e3,A.a5("OwnerName",D.aR,v),65001,A.a5("SerialNumber",D.aR,v)],y.S,B.a6("Wb"))})
x($,"bCP","b4L",()=>B.auO(1))
x($,"bCQ","bgW",()=>A.bqJ(C.fa.gaF($.b4L())))
x($,"bAY","b4s",()=>B.b3(4096,null,!1,B.a6("i?")))
w($,"bER","bi4",()=>D.PD.gaIX())})()};
(a=>{a["EFv/DfFgbXw+nK3qWNxQZWc5nT0="]=a.current})($__dart_deferred_initializers__);