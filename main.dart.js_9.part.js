((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={aMd:function aMd(){},b4U:function b4U(d){this.a=d},
byg(d,e,f,g,h,i){var x=A.bf1(),w=A.bf1(),v=A.bf1(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aot(d,h,x,w,v,u,t,s)
x.aCt(g,e,f,i)
x.avu(D.ka)
return x},
bjq(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
bf1(){return new A.aTm()},
bFF(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bFG(r,s)
v&2&&B.G(d)
d[t]=r}},
bFG(d,e){var x,w=0
do{x=A.k6(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.k6(w,1)},
bor(d){return d<256?$.bhd()[d]:$.bhd()[256+A.k6(d,7)]},
bfe(d,e,f,g,h){return new A.b23(d,e,f,g,h)},
k6(d,e){if(d>=0)return C.d.DP(d,e)
else return C.d.DP(d,e)+C.d.lc(2,(~e>>>0)+65536&65535)},
yL:function yL(d,e){this.a=d
this.b=e},
aot:function aot(d,e,f,g,h,i,j,k){var _=this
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
_.a3=_.a5=_.X=_.U=_.A=_.bi=_.br=_.y2=_.y1=_.xr=$},
lR:function lR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aTm:function aTm(){this.c=this.b=this.a=$},
b23:function b23(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8p:function a8p(){},
Ha:function Ha(d,e){this.a=d
this.b=e},
bdr(d,e,f,g){var x,w,v,u,t=new A.auK(e)
if(g==null)g=0
B.e9(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.cH(d))
u=J.hR(C.v.gaH(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
auK:function auK(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
auL:function auL(){},
bBE(d,e){var x=e==null?32768:e
return new A.aAa(new Uint8Array(x),d)},
aAa:function aAa(d,e){this.b=0
this.c=d
this.a=e},
aAb:function aAb(){},
eg:function eg(d){this.a=-1
this.b=d},
mf:function mf(d,e){this.a=d
this.b=e},
Ak:function Ak(d){this.a=d},
bxx(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.Al(x)},
Al:function Al(d){this.a=d},
Am:function Am(d){this.a=d},
An:function An(d){this.a=d},
Ao:function Ao(d){this.a=d},
Ap:function Ap(d){this.a=d},
Ar:function Ar(d,e){this.a=d
this.b=e},
As:function As(d){this.a=d},
At:function At(d,e){this.a=d
this.b=e},
Au:function Au(d){this.a=d},
Av:function Av(d,e){this.a=d
this.b=e},
vH:function vH(d){this.a=d},
anA:function anA(d){this.a=d},
Wd:function Wd(d){this.a=d},
G7(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=D.Io.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+C.d.bU(B.bD(d),1)
case 7:return d*10922+C.d.bU(B.bD(d),1)
case 8:return d*715827882+C.d.bU(B.bD(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bU(B.bD(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+C.d.bU(B.bD(d),1)
case 7:return d*2184+C.d.bU(B.bD(d),1)
case 8:return d*143165576+C.d.bU(B.bD(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bU(B.bD(d),6)
case 2:return C.d.bU(B.bD(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return C.d.bU(B.bD(d),1)
case 7:return d*128+C.d.bU(B.bD(d),1)
case 8:return d*8421504+C.d.bU(B.bD(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bU(B.bD(d),14)
case 2:return C.d.bU(B.bD(d),12)
case 3:return C.d.bU(B.bD(d),8)
case 4:return d
case 5:return d*65537
case 6:return C.d.bU(B.bD(d),9)
case 7:return C.d.bU(B.bD(d),1)
case 8:return d*32768+C.d.bU(B.bD(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bU(B.bD(d),30)
case 2:return C.d.bU(B.bD(d),28)
case 3:return C.d.bU(B.bD(d),24)
case 4:return C.d.bU(B.bD(d),16)
case 5:return d
case 6:return C.d.bU(B.bD(d),25)
case 7:return C.d.bU(B.bD(d),17)
case 8:return C.d.bU(B.bD(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bU(B.bD(d),5)
case 2:return d<=0?0:C.d.bU(B.bD(d),3)
case 3:return d<=0?0:d*2+C.d.bU(B.bD(d),6)
case 4:return d<=0?0:d*516+C.d.bU(B.bD(d),5)
case 5:return d<=0?0:d*33818640+C.d.bU(B.bD(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+C.d.bU(B.bD(d),6)
case 8:return d<0?d*16777216:d*16909320+C.d.bU(B.bD(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bU(B.bD(d),13)
case 2:return d<=0?0:C.d.bU(B.bD(d),11)
case 3:return d<=0?0:C.d.bU(B.bD(d),7)
case 4:return d<=0?0:d*2+C.d.bU(B.bD(d),14)
case 5:return d<=0?0:d*131076+C.d.bU(B.bD(d),13)
case 6:return C.d.bU(B.bD(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+C.d.bU(B.bD(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bU(B.bD(d),29)
case 2:return d<=0?0:C.d.bU(B.bD(d),27)
case 3:return d<=0?0:C.d.bU(B.bD(d),23)
case 4:return d<=0?0:C.d.bU(B.bD(d),15)
case 5:return d<=0?0:d*2+C.d.bU(B.bD(d),30)
case 6:return C.d.bU(B.bD(d),24)
case 7:return C.d.bU(B.bD(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return C.b.T(C.b.a1(d,0,1)*3)
case 2:return C.b.T(C.b.a1(d,0,1)*15)
case 3:return C.b.T(C.b.a1(d,0,1)*255)
case 4:return C.b.T(C.b.a1(d,0,1)*65535)
case 5:return C.b.T(C.b.a1(d,0,1)*4294967295)
case 6:return C.b.T(d<0?C.b.a1(d,-1,1)*128:C.b.a1(d,-1,1)*127)
case 7:return C.b.T(d<0?C.b.a1(d,-1,1)*32768:C.b.a1(d,-1,1)*32767)
case 8:return C.b.T(d<0?C.b.a1(d,-1,1)*2147483648:C.b.a1(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
i4:function i4(d,e){this.a=d
this.b=e},
Bh:function Bh(d,e){this.a=d
this.b=e},
Z7(d){var x,w=new A.Ix(B.r(y.N,y.P))
w.arR(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.cH(x))
return w},
Ix:function Ix(d){this.b=null
this.a=d},
ac(d,e,f){return new A.Z8(d,e)},
Z8:function Z8(d,e){this.a=d
this.b=e},
ww:function ww(d){this.a=d},
auf:function auf(d){this.a=d},
bks(d){var x=new A.pz(B.r(y.S,y.r),new A.ww(B.r(y.N,y.P)))
x.aOm(d)
return x},
pz:function pz(d,e){this.a=d
this.b=e},
aug:function aug(d){this.a=d},
auh:function auh(d){this.a=d},
pA:function pA(d,e){this.a=d
this.b=e},
By:function By(){},
Ul(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gd5()
if(k==null||k===d)return e.gca()
x=C.b.T(e.gca())
w=k.gdj()
v=k.Le(x)/w
u=k.b
t=u>=3
s=t?k.L7(x)/w:v
r=t?k.L2(x)/w:v
q=u>=4?k.v1(x)/w:1
p=new A.baL(d,d.gdj(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.f(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
baL:function baL(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bdk(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.iz(null,null,null,d,k,h,g,0)
x.gdU().push(x)
x.a4s(n,i,e,f,j,l,m,D.cs,!1)
return x},
a_j(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.Z7(w)
w=new A.iz(x,x,w,x,d.r,d.w,d.y,d.z)
w.arU(d,e,f,g)
return w},
mn(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.m6(f)
x=d.e
x=x==null?w:A.Z7(x)
v=new A.iz(v,w,x,w,d.r,d.w,d.y,d.z)
v.arS(d,e,f)
return v},
bdm(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&C.d.lc(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
bkw(d,e,f){var x,w=d.kd(0,0)
for(x=e.a,x=x.gR(x);x.n();){A.bqT(w,f,null,null,x.gI())
w.n()}},
bAh(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gd5()
if(!(f instanceof A.pB)||!(e instanceof A.pB)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.bdk(g,g,D.cs,0,D.lw,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.W
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.G(t)
t[s]=s}r=e.c
q=A.bdk(g,g,D.cs,0,D.lw,1,g,0,r,g,x,!1)
A.bkw(w,q,a2)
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
Zt:function Zt(d,e){this.a=d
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
auB:function auB(d,e){this.a=d
this.b=e},
auA:function auA(){},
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
BA:function BA(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
BB:function BB(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
BC:function BC(d,e,f,g,h,i){var _=this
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
BD:function BD(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
pB:function pB(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
BN:function BN(d,e){this.a=d
this.b=e},
bm3(d){return new A.xc(-1,0,-d.c,d)},
xc:function xc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bm4(d){return new A.xd(-1,0,-d.c,d)},
xd:function xd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bm5(d){return new A.xe(-1,0,-d.c,d)},
xe:function xe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bm6(d){return new A.xf(-1,0,-d.c,d)},
xf:function xf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bm7(d){return new A.xg(-1,0,-d.c,d)},
xg:function xg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bm8(d){return new A.xh(-1,0,-d.c,d)},
xh:function xh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBB(d){return new A.xi(-1,0,0,-1,0,d)},
xi:function xi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bm9(d){return new A.xj(-1,0,-d.c,d)},
xj:function xj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBC(d){return new A.xk(-1,0,0,-2,0,d)},
xk:function xk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bma(d){return new A.xl(-1,0,-d.c,d)},
xl:function xl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBD(d){return new A.xm(-1,0,0,-(d.c<<2>>>0),d)},
xm:function xm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bmb(d){return new A.xn(-1,0,-d.c,d)},
xn:function xn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f7:function f7(){},
bqQ(d,e){var x
if(e===D.dB)x=A.oR(d)>0
else x=d.gcB()===D.cs&&!d.gBF()
return x},
bgm(d,e){return e>=5&&e<=8?d.gbm():d.gdl()},
bgl(d,e){return e>=5&&e<=8?d.gdl():d.gbm()},
bNl(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.bqQ(d,f))return!1
x=d.xX()
w=A.oR(d)
v=new A.aVM(x,w,A.bgm(d,o),A.bgl(d,o))
v.asb(d,o)
u=e.xX()
t=e.a.giY()
if(f===D.dB){if(A.oR(e)!==w)return!1
A.bJH(v,u,t,g,h,i,j,m,n)
return!0}if(e.gcB()!==D.cs||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.bJF(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.bJC(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.bJE(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
bJH(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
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
bJF(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=C.b.T(w)
h[x]=w-v
u=d.f
u===$&&B.b()
j[x]=v*u
i[x]=C.d.a1(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=C.b.T(r)
p=C.d.a1(q+1,0,k)
o=d.e
o===$&&B.b()
n=d.r
n===$&&B.b()
A.bJ3(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
bJ3(d,e,f,g,h,i,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=g.$flags|0,w=(i&1)===0,v=0;v<a0;++v){u=a1[v]
t=e+u
s=a2[v]
r=e+s
q=f+u
p=f+s
o=a3[v]
if(w){A.bKP(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=C.b.T(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.G(g)
g[h]=u}}},
b5a(d,e,f,g,h,i){return C.b.T(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bKP(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bH6(d,e,f,g,h,i,j,k,l,m)
return}x=A.b5a(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.G(k)
k[l]=x
if(m===4){k[l+1]=A.b5a(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.b5a(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bH6(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.b5a(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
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
v=C.b.T(n+(t*(d[e+w]-n)+s*(d[f+w]-n)+r*(d[g+w]-n)+q*(d[a0+w]-n))/h)
x&2&&B.G(a3)
a3[a4+w]=v}}x=C.b.T(h)
a3.$flags&2&&B.G(a3)
a3[a4+m]=x},
bJC(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=C.b.T(x*b1)
v=x+1
u=C.b.T(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}if((a1&1)===0){A.bJD(a4,a5,a6,a7,a8,a9,b0,b2,a2,a3)
return}t=new Int32Array(a1)
for(s=a5.$flags|0,r=a4.a,q=a7*a1,p=0;p<b0;p=n){o=C.b.T(p*b2)
n=p+1
m=C.b.T(n*b2)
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
A.bK7(r,g+h*f+w*e,i,e,a1,t)}d=k*i
for(j=0;j<a1;++j,l=a0){a0=l+1
i=C.d.dY(t[j],d)
s&2&&B.G(a5)
a5[l]=i}}}},
bJD(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0.a,d=a0.f
d===$&&B.b()
x=a0.b
w=a0.r
w===$&&B.b()
v=x===4
u=new A.al2()
for(t=a1.$flags|0,s=a3*x,r=0;r<a6;r=p){q=C.b.T(r*a7)
p=r+1
o=C.b.T(p*a7)
if(o===q)++o
n=(a4+r)*a2+s
for(m=o-q,l=q*w,k=0;k<a5;++k,n=f){j=a9[k]
i=a8[k]
h=j-i
j=a0.e
j===$&&B.b()
g=m*h
u.ani(e,j+l+i*d,d,w,h,m,x)
f=n+1
if(u.w){j=u.e
i=u.d
j=C.d.dY(j,i)
t&2&&B.G(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dY(u.f,i)
f=n+1
a1[n]=C.d.dY(u.r,i)
n=f}else n=f}else{j=C.d.dY(u.a,g)
t&2&&B.G(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dY(u.b,g)
f=n+1
a1[n]=C.d.dY(u.c,g)
n=f}else n=f}f=n+1
j=C.d.dY(u.d,g)
t&2&&B.G(a1)
a1[n]=j}}},
bK7(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&B.G(i)
i[v]=u+t}},
bJE(c7,c8,c9,d0,d1,d2,d3,d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=c7.b,c2=c7.a,c3=d2*4,c4=new Int32Array(c3),c5=new Uint8Array(c3),c6=new Float64Array(d2)
for(c3=c7.f,x=c7.c,w=0;w<d2;++w){v=w*d4
u=C.b.T(v)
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
g=C.b.T(h)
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
if(!a9){b1=A.bHI(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=C.d.lc(1,b0)
a6=A.br2(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&C.d.lc(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:C.b.T(b7)
c3&2&&B.G(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.G0(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.G0(f,m[0],m[1],m[2],m[3])
b9=a0+1
if(b7<0)q=0
else q=b7>255?255:C.b.T(b7)
c3&2&&B.G(c8)
c8[a0]=q}if(k){b9=a0+1
if(b1<0)q=0
else q=b1>255?255:C.b.T(b1)
c3&2&&B.G(c8)
c8[a0]=q
a0=b9}}}},
bHI(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.G(i)
i[w]=v}return A.G0(h,A.G0(g,i[0],i[1],i[2],i[3]),A.G0(g,i[4],i[5],i[6],i[7]),A.G0(g,i[8],i[9],i[10],i[11]),A.G0(g,i[12],i[13],i[14],i[15]))},
G0(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aVM:function aVM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
al2:function al2(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bH2(d){var x=d.gnS().h(0,"ifd0").gjw()
if(x==null)x=1
return new B.h(A.bgm(d,x),A.bgl(d,x))},
bJG(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.bMD(a4),a1=A.bH2(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=C.b.aE(b1*(a3/a2))}if(b1==null||b1<=0)b1=C.b.aE(a6*(a2/a3))
for(a0=a4.gdU(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.u)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.Ix(B.r(w,v)):o).a
if(!o.an(d))o.m(0,d,new A.pz(B.r(u,t),new A.ww(B.r(w,v))))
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
j=o==null?0:o}i=Math.max(1,C.b.aE(b1*k/a2))
h=Math.max(1,C.b.aE(a6*j/a3))
g=p.x
f=A.bqU((g===$?p.x=B.a([],s):g).length>1?A.mn(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.oV(f)
if(o)r=f}r.toString
return r},
bqU(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.k(A.bkt("Invalid size"))
if(A.bM9(f9))return A.bJG(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gBF())f8.a=D.dB
w=1
if(f9.gnS().h(0,f7).a.an(274)&&f9.gnS().h(0,f7).gjw()!==1){v=f9.gnS().h(0,f7).gjw()
v.toString
if(v>=2&&v<=8&&C.c.eE(f9.gdU(),new A.b9J(f8)))w=v
else f9=A.bqL(f9)}u=A.bgm(f9,w)
t=A.bgl(f9,w)
if(g1==null||g1<=0){g5.toString
g1=C.b.aE(g5*(t/u))}if(x||g5<=0)g5=C.b.aE(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.mn(f9,!1,!1):A.bqL(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=C.d.dY(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=C.d.dY(p*t,g1)
o=f9.gdU().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.a([],v):k)[l]
i=A.a_j(j,g1,!0,g5)
h=m==null
if(!h)m.oV(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.bNl(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===D.XU){d=j.f3(0,0)
a0=j.go7()===2||j.go7()===4
for(p=0;p<g1;p=a2){a1=C.b.T(p*f)
a2=p+1
a3=C.b.T(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=C.b.T(r*e)
a5=r+1
a6=C.b.T(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cO(b9,a7,d)
c0=d.gah()
c1=d.gaw()
c2=d.gau()
c3=d.gaD()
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
if(h!=null)h.ik(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.ik(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===D.dB){h=j.a
if((h==null?f6:h.gd5())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:C.b.T(g.kd(h,c4).gca())
if(h==null)h=0
g=i.a
if(g!=null)g.kU(r,p,h)}}else{d=j.f3(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cO(h,a7,d)
h=d.gah()
g=d.gaw()
c5=d.gau()
c6=d.gaD()
c7=i.a
if(c7!=null)c7.ik(r,p,h,g,c5,c6)}}}}else if(h===D.XT){c8=j.f3(0,0)
c9=j.f3(0,0)
d0=j.f3(0,0)
d1=j.f3(0,0)
h=j.a
g=h==null
c5=g?f6:h.a
d2=(c5==null?0:c5)-1
h=g?f6:h.b
d3=(h==null?0:h)-1
for(p=0;p<g1;++p){d4=p*f
d5=C.b.T(d4)
d6=d4-d5
d7=C.d.a1(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=C.b.T(d8)
e0=d8-d9
e1=C.d.a1(d9+1,0,d2)
h=j.a
if(h!=null)h.cO(d9,d5,c8)
h=j.a
if(h!=null)h.cO(d9,d7,c9)
h=j.a
if(h!=null)h.cO(e1,d5,d0)
h=j.a
if(h!=null)h.cO(e1,d7,d1)
e2=c8.gaD()
e3=d0.gaD()
e4=c9.gaD()
e5=d1.gaD()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.Ue(c8.gah(),d0.gah(),c9.gah(),d1.gah(),e2,e3,e4,e5,e0,d6,e6)
g=A.Ue(c8.gaw(),d0.gaw(),c9.gaw(),d1.gaw(),e2,e3,e4,e5,e0,d6,e6)
c5=A.Ue(c8.gau(),d0.gau(),c9.gau(),d1.gau(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.ik(r,p,h,g,c5,e6)
continue}h=c8.gah()
g=d0.gah()
c5=c9.gah()
c6=d1.gah()
c7=c8.gaw()
e7=d0.gaw()
e8=c9.gaw()
e9=d1.gaw()
f0=c8.gau()
f1=d0.gau()
f2=c9.gau()
f3=d1.gau()
f4=i.a
if(f4!=null)f4.ik(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.yt(r,p,j.XM(r*e,f5,f8.a))}}if(w!==1)m.gnS().h(0,f7).sjw(f6)
m.toString
return m},
b9J:function b9J(d){this.a=d},
bLF(d,e){switch(e.a){case 0:A.ba0(d)
break
case 1:A.brc(d)
break
case 2:A.bLI(d)
break}return d},
brc(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdU().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=C.d.b5(q,2)
if(!s){o=J.dq(t.gaH(t))
if(o==null){t=u.a
t=t==null?d:t.gaH(t)
if(t==null)t=C.v.gaH(new Uint8Array(0))
o=J.dq(t)}n=u.a.giY()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
C.v.dd(m,0,n,o,j)
C.v.dd(o,j,j+n,o,i)
C.v.fM(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gd5())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cO(h,k,d)
if(g==null)g=new A.f7()
t=u.a
f=t==null?d:t.cO(h,l,d)
if(f==null)f=new A.f7()
e=g.gca()
g.sca(f.gca())
f.sca(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cO(h,k,d)
if(g==null)g=new A.f7()
t=u.a
f=t==null?d:t.cO(h,l,d)
if(f==null)f=new A.f7()
e=g.gah()
g.sah(f.gah())
f.sah(e)
e=g.gaw()
g.saw(f.gaw())
f.saw(e)
e=g.gau()
g.sau(f.gau())
f.sau(e)
e=g.gaD()
g.saD(f.gaD())
f.saD(e)}}return a1},
ba0(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdU().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=C.d.b5(r,2)
o=A.oR(u)
if(o>0){t=u.a
n=t==null?e:J.dq(t.gaH(t))
if(n==null){t=u.a
t=t==null?e:t.gaH(t)
if(t==null)t=C.v.gaH(new Uint8Array(0))
n=J.dq(t)}m=u.a.giY()
for(l=0;l<q;++l)A.brZ(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gd5())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cO(i,l,e)
if(h==null)h=new A.f7()
t=u.a
g=t==null?e:t.cO(j,l,e)
if(g==null)g=new A.f7()
f=h.gca()
h.sca(g.gca())
g.sca(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cO(i,l,e)
if(h==null)h=new A.f7()
t=u.a
g=t==null?e:t.cO(j,l,e)
if(g==null)g=new A.f7()
f=h.gah()
h.sah(g.gah())
g.sah(f)
f=h.gaw()
h.saw(g.gaw())
g.saw(f)
f=h.gau()
h.sau(g.gau())
g.sau(f)
f=h.gaD()
h.saD(g.gaD())
g.saD(f)}}return a0},
bLI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdU().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.oR(u)
if(p>0){t=u.a
t=t==null?f:J.dq(t.gaH(t))
if(t==null){t=u.a
t=t==null?f:t.gaH(t)
if(t==null)t=C.v.gaH(new Uint8Array(0))
t=J.dq(t)}A.brZ(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gd5())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b5(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cO(j,m,f)
if(i==null)i=new A.f7()
t=u.a
h=t==null?f:t.cO(k,o,f)
if(h==null)h=new A.f7()
g=i.gca()
i.sca(h.gca())
h.sca(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b5(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cO(j,m,f)
if(i==null)i=new A.f7()
t=u.a
h=t==null?f:t.cO(k,o,f)
if(h==null)h=new A.f7()
g=i.gah()
i.sah(h.gah())
h.sah(g)
g=i.gaw()
i.saw(h.gaw())
h.saw(g)
g=i.gau()
i.sau(h.gau())
h.sau(g)
g=i.gaD()
i.saD(h.gaD())
h.saD(g)}}}return d},
Zj:function Zj(d,e){this.a=d
this.b=e},
bM9(d){return C.c.d4(d.gdU(),new A.ba6(d))},
bMD(d){return C.c.h4(d.gdU(),new A.ban())},
ba6:function ba6(d){this.a=d},
ban:function ban(){},
bOi(d){var x,w,v,u,t,s,r
for(x=d.gdU(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gd5())!=null?t.aOk(!0,t.go7()):A.mn(t,!0,!1)
s=v==null
if(!s)v.oV(r)
if(s)v=r}v.toString
return v},
bOj(d){return C.c.d4(d.gdU(),new A.bbx())?A.bOi(d):d},
bbx:function bbx(){},
bkt(d){return new A.a_n(d)},
a_n:function a_n(d){this.a=d},
bC_(d){return new A.tJ(d,null)},
akg(d){var x=0,w=B.B(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$akg=B.C(function(e,f){if(e===1)return B.y(f,w)
for(;;)switch(x){case 0:j=B.a([],y.m)
i=A.bBS(!0,null,D.kb4,!1,!1,D.IW)
u=d.length,t=y.ab,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a2(B.aL("RenderBox was not laid out: "+B.x(r).k(0)+"#"+B.bL(r)))
x=6
return B.v(q.CZ(new B.w(0,0,0+p.a,0+p.b),3),$async$akg)
case 6:o=f
x=7
return B.v(o.oj(C.q8),$async$akg)
case 7:n=f
n.toString
p=J.dq(C.b8.gaH(n))
q=o.c
m=o.d
l=new A.iz(null,null,null,null,0,D.lw,0,0)
l.arT(null,C.v.gaH(p),p.byteOffset,null,D.cs,0,0,D.lw,m,null,0,4,null,null,D.cs,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.aAM(D.kb3,D.kaz,D.V6,null,!1,null)
p=new A.a2l(k,new A.baK(new A.aDc(l,null,m,q,D.IS,new B.B8(p))))
q=k.a
p.c=A.bBY(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.u)(d),++s
x=3
break
case 5:v=new A.aoU(i,j).lM()
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$akg,w)},
bMB(d,e,f,g){var x,w,v=null,u=e.eK($.akD(),y.q),t=new A.bal(),s=new A.a_I(d,u,f,g,$.ao),r=new A.bak(t),q=y.p,p=B.a([t.$2(v,new A.Vt(d,v))],q)
C.c.N(p,r.$1(s.gaNc()))
p.push(t.$2(f.gWo(),B.aD(B.a([B.bj(B.cd(new B.KI(d,u,!0,v),v,v),1,v),C.a8,new B.Lu(d,v)],q),C.o,C.h,C.j)))
C.c.N(p,r.$1(s.gaNE()))
p.push(t.$2(f.gWp(),new B.Lc(d,!0,v)))
x=s.Q
if(x===$){w=B.a([new B.h(f.gWq(),s.aK3()),new B.h(f.gWn(),s.aD_())],y.I)
s.Q!==$&&B.a4()
s.Q=w
x=w}C.c.N(p,r.$1(x))
p.push(t.$2(f.gajA(),new A.aar(d,v)))
C.c.N(p,r.$1(s.gaPE()))
return p},
tJ:function tJ(d,e){this.d=d
this.a=e},
adG:function adG(d,e){var _=this
_.w=d
_.x=e
_.y=!1
_.d=$
_.c=_.a=null},
aWg:function aWg(d){this.a=d},
aWh:function aWh(d){this.a=d},
aWi:function aWi(d,e){this.a=d
this.b=e},
aWj:function aWj(d,e){this.a=d
this.b=e},
aWk:function aWk(d,e,f){this.a=d
this.b=e
this.c=f},
baK:function baK(d){this.a=d},
bal:function bal(){},
bam:function bam(d,e){this.a=d
this.b=e},
bak:function bak(d){this.a=d},
aar:function aar(d,e){this.c=d
this.a=e},
aPP:function aPP(d){this.a=d},
Vu:function Vu(d,e,f){this.c=d
this.d=e
this.a=f},
amf:function amf(d){this.a=d},
ame:function ame(d){this.a=d},
Vt:function Vt(d,e){this.e=d
this.a=e},
amb:function amb(d){this.a=d},
amc:function amc(d){this.a=d},
amd:function amd(d){this.a=d},
am9:function am9(d,e,f){this.a=d
this.b=e
this.c=f},
ama:function ama(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a_I:function a_I(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.w=_.r=_.f=_.e=$
_.x=h
_.at=_.as=_.Q=_.z=_.y=$},
avA:function avA(d){this.a=d},
avH:function avH(d){this.a=d},
avt:function avt(d){this.a=d},
avC:function avC(d){this.a=d},
avB:function avB(d){this.a=d},
avv:function avv(d){this.a=d},
avw:function avw(d){this.a=d},
avx:function avx(d,e){this.a=d
this.b=e},
avu:function avu(d){this.a=d},
avD:function avD(d){this.a=d},
avE:function avE(){},
avF:function avF(d){this.a=d},
avz:function avz(d){this.a=d},
avy:function avy(d){this.a=d},
avG:function avG(){},
oD:function oD(d,e){this.c=d
this.a=e},
aRp:function aRp(d){this.a=d},
kV:function kV(d,e){this.c=d
this.a=e},
k1:function k1(d,e,f){this.c=d
this.d=e
this.a=f},
nb:function nb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b2G:function b2G(d){this.a=d},
a9A:function a9A(d,e){this.c=d
this.a=e},
a02:function a02(d,e,f){this.c=d
this.d=e
this.a=f},
abH:function abH(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a2z:function a2z(){},
bBS(d,e,f,g,h,i){var x=new A.aB4(B.aR(y.M),B.aR(y.v))
x.as0(!0,e,f,!1,!1,i)
return x},
a2G:function a2G(d,e){this.a=d
this.b=e},
aB4:function aB4(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
aB6:function aB6(d){this.a=d},
aB5:function aB5(){},
aB7:function aB7(d,e){this.a=d
this.b=e},
a2x(d,e){var x=B.a([],e.i("q<0>"))
if(d!=null)C.c.N(x,d)
return new A.kH(x,e.i("kH<0>"))},
blX(d){var x=B.Z(d).i("Y<1,eK>")
x=B.R(new B.Y(d,new A.aB_(),x),x.i("az.E"))
return A.a2x(x,y.z)},
bdZ(d){var x=B.Z(d).i("Y<1,fU>")
x=B.R(new B.Y(d,new A.aAZ(),x),x.i("az.E"))
return A.a2x(x,y.ac)},
kH:function kH(d,e){this.a=d
this.$ti=e},
aB_:function aB_(){},
aAZ:function aAZ(){},
V5:function V5(){},
c6:function c6(){},
xa:function xa(d){this.a=d},
a2A:function a2A(){},
Lj(d,e){var x=B.r(y.N,e)
if(d!=null)x.N(0,d)
return new A.cB(x,e.i("cB<0>"))},
xb(d,e){return new A.cB(d,e.i("cB<0>"))},
aB0(d){var x=y.z
return A.xb(d.uy(0,new A.aB1(),y.N,x),x)},
cB:function cB(d,e){this.a=d
this.$ti=e},
aB1:function aB1(){},
aB2:function aB2(){},
aB3:function aB3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
blY(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.r(y.N,y.K):h
return new A.Lk(x,g,f,d,w)},
Lk:function Lk(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
eK:function eK(d,e){this.a=d
this.b=e},
e8:function e8(d){this.a=d},
bBW(d){var x,w,v=C.b.ar(d,5)
if(C.e.p(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=C.e.al(v,0,(w==="."?x-1:x)+1)}return v},
bm0(d,e){var x,w,v,u
if(B.jj(e)){if(e>=0){$.bh1()
x=e<4096}else x=!1
if(x){x=$.bh1()
w=x[e]
if(w==null){w=C.d.k(e)
x[e]=w
x=w}else x=w
d.dD(new B.ct(x))}else d.dD(new B.ct(C.d.k(e)))
return}if(e===0){d.dD(new B.ct(C.b.gmZ(e)?"-0":"0"))
return}v=$.be_.h(0,e)
if(v!=null){d.dD(new B.ct(v))
return}u=A.bBW(e)
if($.be_.a<65536)$.be_.m(0,e,u)
d.dD(new B.ct(u))},
fU:function fU(d){this.a=d},
jO:function jO(d){this.a=d},
a2L:function a2L(d,e){this.a=d
this.b=e},
a2I:function a2I(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ew:function ew(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r1$=h
_.r2$=i
_.r3$=j
_.r4$=k
_.$ti=l},
adF:function adF(){},
CC:function CC(d){this.a=d
this.b=0},
a2J:function a2J(d,e){this.a=d
this.b=e},
tK:function tK(d,e,f){this.a=d
this.b=e
this.c=f},
Li:function Li(d,e){this.a=d
this.b=e},
lq:function lq(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
aBd:function aBd(d,e){this.a=d
this.b=e},
a2M:function a2M(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.r1$=g
_.r2$=h
_.r3$=i
_.r4$=j},
aBc:function aBc(){},
aBa:function aBa(){},
aBb:function aBb(){},
adH:function adH(){},
a2B:function a2B(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.r1$=j
_.r2$=k
_.r3$=l
_.r4$=m},
a2K:function a2K(d,e){this.a=d
this.b=e},
Fh:function Fh(d){this.a=d},
a2C:function a2C(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a2y:function a2y(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.r1$=k
_.r2$=l
_.r3$=m
_.r4$=n},
aB8:function aB8(){},
bBU(d,e,f,g,h,i){var x,w,v,u,t=A.blZ(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",D.IU)
s.m(0,"/Name",new A.e8("/I"+t.a))
s.m(0,"/ColorSpace",D.IT)
s.m(0,"/SMask",new A.eK(A.bBV(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.dD(w)
return t},
bm_(d,e){var x=e.abq(D.cs,!0,4).xX(),w=e.gdl()
return A.bBU(d,!0,e.gbm(),x,D.IS,w)},
bBV(d,e,f,g,h){var x,w,v,u=A.blZ(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",D.IU)
t.m(0,"/Name",new A.e8("/I"+u.a))
t.m(0,"/ColorSpace",D.kaV)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.dD(w)
return u},
blZ(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.r(y.N,v)
u.m(0,"/Type",new A.e8("/XObject"))
v=A.xb(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.Ll(e,f,g,new A.CC(w),!0,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.E(0,x)
x.as1(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.fU(e))
v.m(0,"/Height",new A.fU(f))
return x},
a2D:function a2D(d,e){this.a=d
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
_.r1$=n
_.r2$=o
_.r3$=p
_.r4$=q},
a2E:function a2E(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.r1$=i
_.r2$=j
_.r3$=k
_.r4$=l},
fz:function fz(){},
bBX(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.r(y.N,v)
if(f!=null)u.m(0,"/Type",new A.e8(f))
v=A.xb(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.CB(new A.CC(w),e,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.E(0,x)
return x},
CB:function CB(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.r1$=k
_.r2$=l
_.r3$=m
_.r4$=n},
bBY(d,e,f){var x,w,v=B.a([],y.Y),u=B.a([],y.k),t=y.N,s=y.K
s=A.xb(B.am(["/Type",D.kaQ],t,s),s)
x=d.b++
w=d.e
w===$&&B.b()
w=new A.Lm(f,v,u,B.r(y.M,y.bS),!1,!1,B.r(t,y.v),B.r(t,y.b0),B.r(t,y.cC),B.r(t,y.bG),!1,d,x,0,s,w,B.a([],y.s),null,null,0)
d.c.E(0,w)
v=d.d
v===$&&B.b()
v.cx.cx.push(w)
return w},
a2H:function a2H(d,e){this.a=d
this.b=e},
Lm:function Lm(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aYZ$=h
_.aZ_$=i
_.aQT$=j
_.aQU$=k
_.aQV$=l
_.ad3$=m
_.Tv$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.r1$=t
_.r2$=u
_.r3$=v
_.r4$=w},
aB9:function aB9(){},
QX:function QX(){},
a2F:function a2F(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.r1$=j
_.r2$=k
_.r3$=l
_.r4$=m},
CD:function CD(){},
Ln:function Ln(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hh:function hh(d,e){this.a=d
this.b=e},
be0:function be0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Lo:function Lo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Vz:function Vz(d,e){this.a=d
this.b=e},
aoU:function aoU(d,e){this.a=d
this.c=e
this.d=!1},
hN:function hN(d,e){this.a=d
this.b=e},
wc:function wc(d){this.a=d},
biP(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
bwJ(d,e){var x,w,v=d===-1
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
return"Alignment("+C.d.ar(d,1)+", "+C.d.ar(e,1)+")"},
bqH(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return D.W0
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
x=null}return new A.Zf(w,x)},
Vy:function Vy(d,e){this.b=d
this.d=e},
api:function api(){},
Il:function Il(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
al0:function al0(){},
al_:function al_(){},
Zf:function Zf(d,e){this.a=d
this.b=e},
Je:function Je(d,e){this.b=d
this.c=e
this.a=null},
auq:function auq(){},
aup:function aup(){},
aDc:function aDc(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Cw:function Cw(d,e){this.a=d
this.b=e},
a2l:function a2l(d,e){this.a=d
this.b=e
this.c=null},
aAM:function aAM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
bnq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==D.hp&&r!==D.hq?j:t
else x=o
if(k==null)w=q!==D.hp&&r===D.hq?j:t
else w=k
if(n==null)v=q===D.hp&&r!==D.hq?j:t
else v=n
if(l==null)u=q===D.hp&&r===D.hq?j:t
else u=l
return new A.aKw(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
IP:function IP(d,e){this.a=d
this.b=e},
IO:function IO(d,e){this.a=d
this.b=e},
a5E:function a5E(d,e){this.a=d
this.b=e},
a5D:function a5D(d){this.a=d},
aKw:function aKw(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
a5U:function a5U(){},
aW3:function aW3(){},
AD:function AD(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
BH:function BH(){},
a6s:function a6s(){},
bEV(d){return J.bib(d,0,null)},
bM0(d){var x=A.bM_(d.ahG(d.gC(0)).xX(),1)
return x},
bM_(d,e){var x=A.bGT(d,e)
return x},
bGT(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
bM2(d,e){var x,w,v=d.length
if(v>=32)return A.bHF(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.dH[(e^d[x])&255]^e>>>8
x=w+1
e=D.dH[(e^d[w])&255]^e>>>8
w=x+1
e=D.dH[(e^d[x])&255]^e>>>8
x=w+1
e=D.dH[(e^d[w])&255]^e>>>8
w=x+1
e=D.dH[(e^d[x])&255]^e>>>8
x=w+1
e=D.dH[(e^d[w])&255]^e>>>8
w=x+1
e=D.dH[(e^d[x])&255]^e>>>8
x=w+1
e=D.dH[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.dH[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
bHc(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bHF(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.bqx
if(j==null)j=$.bqx=A.bHc(D.dH)
x=d.length
w=J.zC(C.v.gaH(d),d.byteOffset,x)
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
oR(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.gm2()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.giY()===d.gdl()*v?v:0},
bNV(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.G(d)
d[v]=s
d[t]=u}},
brZ(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.bNV(d,w,x,g)},
bqL(d){var x,w="ifd0"
if(!d.gnS().h(0,w).a.an(274)||d.gnS().h(0,w).gjw()===1)return A.mn(d,!1,!1)
switch(d.gnS().h(0,w).gjw()){case 2:x=A.ba0(A.mn(d,!1,!1))
break
case 3:x=A.bLF(A.mn(d,!1,!1),D.W8)
break
case 4:x=A.brc(A.mn(d,!1,!1))
break
case 5:x=A.ba0(A.b9K(d,90,D.dB))
break
case 6:x=A.b9K(d,90,D.dB)
break
case 7:x=A.ba0(A.b9K(d,-90,D.dB))
break
case 8:x=A.b9K(d,-90,D.dB)
break
default:x=A.mn(d,!1,!1)
break}x.e=A.Z7(d.gnS())
x.gnS().h(0,w).sjw(null)
return x},
b9K(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.d.q(a7,360)
a6=a6.gBF()?a6:A.bOj(a6)
if(a6.gBF())a8=D.dB
if(C.d.q(a5,90)===0)switch(C.d.b5(a5,90)){case 1:return A.bJK(a6)
case 2:return A.bJI(a6)
case 3:return A.bJJ(a6)
default:return A.mn(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gdl()
t=a6.gdl()
s=a6.gbm()
r=a6.gbm()
q=0.5*a6.gdl()
p=0.5*a6.gbm()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdU().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.a([],u):j)[k]
t=C.b.T(s)
h=A.a_j(i,C.b.T(r),!0,t)
t=l==null
if(!t)l.oV(h)
if(t)l=h
for(t=h.a,t=t.gR(t);t.n();){g=t.gI()
f=g.gkb()
e=g.glI()
d=f-o
a0=e-n
a1=q+d*w+a0*v
a2=p-d*v+a0*w
d=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?null:a0.a
if(a1<(a4==null?0:a4)){d=a3?null:a0.b
d=a2<(d==null?0:d)}}if(d)h.yt(f,e,i.XM(a1,a2,a8))}}l.toString
return l},
bJK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdU(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.a_j(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oV(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.oR(t)
if(n>0&&A.oR(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.dq(s.gaH(s))
if(l==null){s=t.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
l=J.dq(s)}s=p.a
k=s==null?g:J.dq(s.gaH(s))
if(k==null){s=p.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
k=J.dq(s)}j=0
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
A.bfr(l,(o*q+j)*n,m,k,j*i*n,s,n);++j}continue}j=0
for(;;){s=p.a
s=s==null?g:s.b
if(!(j<(s==null?0:s)))break
h=0
for(;;){s=p.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.cO(j,o-h,g)
p.yt(h,j,s==null?new A.f7():s);++h}++j}}v.toString
return v},
bJI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdU(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.mn(t,!0,!0)
s=v==null
if(!s)v.oV(n)
if(s)v=n
m=A.oR(t)
if(m>0&&A.oR(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.dq(s.gaH(s))
if(s==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
s=J.dq(s)}r=n.a
r=r==null?h:J.dq(r.gaH(r))
if(r==null){r=n.a
r=r==null?h:r.gaH(r)
if(r==null)r=C.v.gaH(new Uint8Array(0))
r=J.dq(r)}A.bfr(s,(k-1)*m,-m,r,0,k,m)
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
n.yt(i,j,r==null?new A.f7():r);++i}++j}}v.toString
return v},
bJJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdU(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.a_j(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oV(o)
if(s)v=o
n=A.oR(t)
s=!1
if(n>0)if(A.oR(o)===n){s=t.a
s=s==null?h:s.a
if(s==null)s=0
r=d.a
r=r==null?h:r.a
s=s===(r==null?0:r)}if(s){s=t.a
r=s==null
q=r?h:s.a
m=(q==null?0:q)*n
l=r?h:J.dq(s.gaH(s))
if(l==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
l=J.dq(s)}s=o.a
k=s==null?h:J.dq(s.gaH(s))
if(k==null){s=o.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
k=J.dq(s)}j=0
for(;;){s=o.a
r=s==null
q=r?h:s.b
if(!(j<(q==null?0:q)))break
q=r?h:s.a
if(q==null)q=0
s=r?h:s.a
if(s==null)s=0
A.bfr(l,(p-j)*n,m,k,j*q*n,s,n);++j}continue}j=0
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
o.yt(i,j,r==null?new A.f7():r);++i}++j}}v.toString
return v},
bfr(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.G(g)
g[h]=t}},
Ue(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
br2(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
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
bfP(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
nd(d,e,f){var x,w,v,u,t,s=e.gC(e),r=e.gcB(),q=d.gd5(),p=q==null?null:q.gcB()
if(p==null)p=d.gcB()
x=d.gC(d)
if(s===1){w=d.gC(d)>2?d.gfh():d.h(0,0)
e.m(0,0,A.G7(!D.Nl.p(0,p)?C.b.af(w):w,p,r))}else if(s===2){w=x>2?d.gfh():d.h(0,0)
e.m(0,0,A.G7(!D.Nl.p(0,p)?C.b.af(w):w,p,r))
e.m(0,1,A.G7(x===2?d.h(0,1):d.gaD(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.G7(d.h(0,v),p,r))
else if(x===2){u=A.G7(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.G7(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.G7(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
bqT(d,e,f,g,h){var x,w,v=d.gd5(),u=v==null?null:v.gcB()
if(u==null)u=d.gcB()
v=h==null
x=v?null:h.gcB()
f=x==null?f:x
if(f==null)f=d.gcB()
x=v?null:h.gC(h)
g=x==null?g:x
if(g==null)g=d.gC(d)
if(e==null)e=0
if(f===u&&g===d.gC(d)){if(v)return d.du()
h.d9(d)
return h}switch(f.a){case 3:if(v)w=new A.vH(new Uint8Array(g))
else w=h
return A.nd(d,w,e)
case 0:return A.nd(d,v?new A.Ar(g,0):h,e)
case 1:return A.nd(d,v?new A.At(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Av(g,new Uint8Array(v))}else w=h
return A.nd(d,w,e)
case 4:if(v)w=new A.As(new Uint16Array(g))
else w=h
return A.nd(d,w,e)
case 5:if(v)w=new A.Au(new Uint32Array(g))
else w=h
return A.nd(d,w,e)
case 6:if(v)w=new A.Ap(new Int8Array(g))
else w=h
return A.nd(d,w,e)
case 7:if(v)w=new A.An(new Int16Array(g))
else w=h
return A.nd(d,w,e)
case 8:if(v)w=new A.Ao(new Int32Array(g))
else w=h
return A.nd(d,w,e)
case 9:if(v)w=new A.Ak(new Uint16Array(g))
else w=h
return A.nd(d,w,e)
case 10:if(v)w=new A.Al(new Float32Array(g))
else w=h
return A.nd(d,w,e)
case 11:if(v)w=new A.Am(new Float64Array(g))
else w=h
return A.nd(d,w,e)}},
fe(d){return d.gC(d)<3?d.gah():0.299*d.gah()+0.587*d.gaw()+0.114*d.gau()},
hB(d){var x,w,v,u=$.bhl()
u.$flags&2&&B.G(u)
u[0]=d
x=$.buO()[0]
if(d===0)return x>>>16
if($.hb==null)A.iw()
w=$.bk2.bI()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bzv(x)},
bzv(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|C.d.DP(t+(C.d.j7(1,x-1)-1)+(C.d.oO(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
iw(){var x,w,v,u,t=$.hb
if(t!=null)return t
x=new Uint32Array(65536)
$.hb=J.bi8(C.hY.gaH(x),0,null)
t=new Uint16Array(512)
$.bk2.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.bzw(w)
t=$.hb
t.toString
return t},
bzw(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
baM(d,e){return A.bMZ(d,e,e)},
bMZ(d,e,f){var x=0,w=B.B(f),v,u
var $async$baM=B.C(function(g,h){if(g===1)return B.y(h,w)
for(;;)switch(x){case 0:u=B.dM(null,y.as)
x=3
return B.v(u,$async$baM)
case 3:v=d.$0()
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$baM,w)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[5],A)
D=c[11]
A.aMd.prototype={}
A.b4U.prototype={
aQs(d,e,f,g,h){var x=e.a
e.a=D.ox
try{this.aMd(d,e,f,h)}finally{e.a=x}},
aMd(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.fB(w)
v=w*256
for(u=0;t=(u|0)>>>0,C.d.q(v+t,31)!==0;)++u
e.fB(t)
s=d.c
r=A.bM0(d)
d.c=s
t=d.gC(0)
A.byg(d,this.a,t,6,e,g)
e.aYl(r)}}
A.yL.prototype={
L(){return"_DeflateFlushMode."+this.b}}
A.aot.prototype={
aCt(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.k(B.c1("Invalid Deflate parameters",null))
w=r.axy(d)
if(w==null)return!1
$.nx.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&C.d.lc(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&C.d.lc(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=C.d.lc(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.d.lc(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.br=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.buy()
x=r.R8
x.a=r.p2
x.c=$.bux()
x=r.RG
x.a=r.p3
x.c=$.buw()
r.a3=r.a5=0
r.X=8
r.a4w()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
avu(d){var x,w,v,u,t=this,s=t.x
s===$&&B.b()
if(s!==0)t.NX()
s=t.a
x=s.c
s=s.d
s===$&&B.b()
w=!0
if(x>=s){s=t.k2
s===$&&B.b()
if(s===0)s=d!==D.nU&&t.c!==666
else s=w}else s=w
if(s){switch($.nx.bI().e){case 0:v=t.avx(d)
break
case 1:v=t.avv(d)
break
case 2:v=t.avw(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===D.ksS){t.hr(2,3)
s=$.bbM()
t.w6(256,s)
t.aax()
x=t.X
x===$&&B.b()
w=t.a3
w===$&&B.b()
if(1+x+10-w<9){t.hr(2,3)
t.w6(256,s)
t.aax()}t.X=7}else{t.a8u(0,0,!1)
if(d===D.ksT){s=t.cy
s===$&&B.b()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.b()
x.$flags&2&&B.G(x)
x[u]=0}}}t.NX()}}if(d!==D.ka)return 0
return 1},
a4w(){var x=this,w=x.p1
w===$&&B.b()
C.de.ue(w,0,572,0)
w=x.p2
w===$&&B.b()
C.de.ue(w,0,60,0)
w=x.p3
w===$&&B.b()
C.de.ue(w,0,38,0)
w=x.p1
w.$flags&2&&B.G(w)
w[512]=1
x.y2=x.U=x.bi=x.A=0},
PA(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.b()
if(!(t<=x))break
if(t<x&&A.bjq(d,v[t+1],v[t],r))++t
if(A.bjq(d,u,v[t],r))break
x=v[t]
s&2&&B.G(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.G(v)
v[e]=u},
a6Q(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
ath(){var x,w,v=this,u=v.p1
u===$&&B.b()
x=v.p4.b
x===$&&B.b()
v.a6Q(u,x)
x=v.p2
x===$&&B.b()
u=v.R8.b
u===$&&B.b()
v.a6Q(x,u)
v.RG.MK(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.b()
if(u[$.bhe()[w]*2+1]!==0)break}u=v.bi
u===$&&B.b()
v.bi=u+(3*(w+1)+5+5+4)
return w},
aIX(d,e,f){var x,w,v,u=this
u.hr(d-257,5)
x=e-1
u.hr(x,5)
u.hr(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.b()
u.hr(v[$.bhe()[w]*2+1],3)}v=u.p1
v===$&&B.b()
u.a7l(v,d-1)
v=u.p2
v===$&&B.b()
u.a7l(v,x)},
a7l(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.hr(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.b()
p=m*2
n.hr(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.b()
n.hr(q[32]&65535,q[33]&65535)
n.hr(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.b()
n.hr(q[34]&65535,q[35]&65535)
n.hr(t-3,3)}else{q===$&&B.b()
n.hr(q[36]&65535,q[37]&65535)
n.hr(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aHb(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.b()
w=v.x
w===$&&B.b()
C.v.dd(x,w,w+f,d,e)
v.x=v.x+f},
lT(d){var x,w=this.f
w===$&&B.b()
x=this.x
x===$&&B.b()
this.x=x+1
w.$flags&2&&B.G(w)
w[x]=d},
w6(d,e){var x=d*2
this.hr(e[x]&65535,e[x+1]&65535)},
hr(d,e){var x,w=this,v=w.a3
v===$&&B.b()
x=w.a5
if(v>16-e){x===$&&B.b()
v=w.a5=(x|C.d.j7(d,v)&65535)>>>0
w.lT(v)
w.lT(A.k6(v,8))
w.a5=A.k6(d,16-w.a3)
w.a3=w.a3+(e-16)}else{x===$&&B.b()
w.a5=(x|C.d.j7(d,v)&65535)>>>0
w.a3=v+e}},
Aa(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.b()
x=s.br
x===$&&B.b()
w=s.y2
w===$&&B.b()
v=A.k6(d,8)
r.$flags&2&&B.G(r)
r[x+w*2]=v
v=s.f
w=s.br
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
r[x]=w+1}else{r=s.U
r===$&&B.b()
s.U=r+1
r=s.p1
r===$&&B.b()
x=($.bhg()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.G(r)
r[x]=w+1
w=s.p2
w===$&&B.b()
x=A.bor(d-1)*2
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
u+=w[t*2]*(5+$.bbK()[t])}u=A.k6(u,3)
w=s.U
w===$&&B.b()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.b()
return r===x-1},
a1E(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.b()
if(q!==0){x=0
do{q=r.f
q===$&&B.b()
w=r.br
w===$&&B.b()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.b()
u=q[w+x]&255;++x
if(v===0)r.w6(u,d)
else{t=$.bhg()[u]
r.w6(t+256+1,d)
s=$.bhf()[t]
if(s!==0)r.hr(u-$.buq()[t],s);--v
t=A.bor(v)
r.w6(t,e)
s=$.bbK()[t]
if(s!==0)r.hr(v-$.bup()[t],s)}}while(x<r.y2)}r.w6(256,d)
r.X=d[513]},
amm(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.b()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.b()
u+=x[w*2];++w}while(w<256){x===$&&B.b()
v+=x[w*2];++w}this.y=v>A.k6(u,2)?0:1},
aax(){var x=this,w=x.a3
w===$&&B.b()
if(w===16){w=x.a5
w===$&&B.b()
x.lT(w)
x.lT(A.k6(w,8))
x.a3=x.a5=0}else if(w>=8){w=x.a5
w===$&&B.b()
x.lT(w)
x.a5=A.k6(x.a5,8)
x.a3=x.a3-8}},
a0G(){var x=this,w=x.a3
w===$&&B.b()
if(w>8){w=x.a5
w===$&&B.b()
x.lT(w)
x.lT(A.k6(w,8))}else if(w>0){w=x.a5
w===$&&B.b()
x.lT(w)}x.a3=x.a5=0},
qe(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.b()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.b()
r=w-r
w=s.k4
w===$&&B.b()
if(w>0){if(s.y===2)s.amm()
s.p4.MK(s)
s.R8.MK(s)
v=s.ath()
w=s.bi
w===$&&B.b()
u=A.k6(w+3+7,3)
w=s.A
w===$&&B.b()
t=A.k6(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a8u(x,r,d)
else if(t===u){s.hr(2+(d?1:0),3)
s.a1E($.bbM(),$.bhi())}else{s.hr(4+(d?1:0),3)
r=s.p4.b
r===$&&B.b()
x=s.R8.b
x===$&&B.b()
s.aIX(r+1,x+1,v+1)
x=s.p1
x===$&&B.b()
r=s.p2
r===$&&B.b()
s.a1E(x,r)}s.a4w()
if(d)s.a0G()
s.fr=s.id
s.NX()},
avx(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.b()
x=r-5
x=65535>x?x:65535
for(r=d===D.nU;;){w=s.k2
w===$&&B.b()
if(w<=1){s.NN()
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
s.qe(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.b()
if(w-v>=t-262)s.qe(!1)}r=d===D.ka
s.qe(r)
return r?3:1},
a8u(d,e,f){var x,w=this
w.hr(f?1:0,3)
w.a0G()
w.X=8
w.lT(e)
w.lT(A.k6(e,8))
x=(~e>>>0)+65536&65535
w.lT(x)
w.lT(A.k6(x,8))
x=w.ax
x===$&&B.b()
w.aHb(x,d,e)},
NN(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
r=n.aHj(x,n.id+n.k2,u)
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
avv(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.nU,w=$.nx.a,v=0;;){u=m.k2
u===$&&B.b()
if(u<262){m.NN()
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
if(u!==2)m.fx=m.a54(v)}u=m.fx
u===$&&B.b()
t=m.id
if(u>=3){t===$&&B.b()
o=m.Aa(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.nx.b
if(s===$.nx)B.a2(B.wF(w))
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
o=m.Aa(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.qe(!1)}x=d===D.ka
m.qe(x)
return x?3:1},
avw(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.nU,w=$.nx.a,v=0;;){u=l.k2
u===$&&B.b()
if(u<262){l.NN()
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
if(v!==0){s=$.nx.b
if(s===$.nx)B.a2(B.wF(w))
if(u<s.b){u=l.id
u===$&&B.b()
t=l.Q
t===$&&B.b()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.b()
if(u!==2){u=l.a54(v)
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
n=l.Aa(u-1-l.fy,t-3)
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
if(n)l.qe(!1)}else{u=l.go
u===$&&B.b()
if(u!==0){u=l.ax
u===$&&B.b()
t=l.id
t===$&&B.b()
if(l.Aa(0,u[t-1]&255))l.qe(!1)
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
l.Aa(0,x[w-1]&255)
l.go=0}x=d===D.ka
l.qe(x)
return x?3:1},
a54(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.nx.bI().d,g=i.id
g===$&&B.b()
x=i.k3
x===$&&B.b()
w=i.Q
w===$&&B.b()
w-=262
v=g>w?g-w:0
u=$.nx.bI().c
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
if(i.k3>=$.nx.bI().a)h=h>>>2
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
aHj(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.b()
x=w>=x}else x=!0
if(x)return 0
v=r.a.ahG(f)
u=v.gC(0)
if(u===0)return 0
t=v.xX()
s=t.length
if(u>s)u=s
C.v.fM(d,e,e+u,t)
r.e+=u
r.d=A.bM2(t,r.d)
return u},
NX(){var x,w=this,v=w.x
v===$&&B.b()
x=w.f
x===$&&B.b()
w.b.aYk(x,v)
x=w.w
x===$&&B.b()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
axy(d){switch(d){case 0:return new A.lR(0,0,0,0,0)
case 1:return new A.lR(4,4,8,4,1)
case 2:return new A.lR(4,5,16,8,1)
case 3:return new A.lR(4,6,32,32,1)
case 4:return new A.lR(4,4,16,16,2)
case 5:return new A.lR(8,16,32,32,2)
case 6:return new A.lR(8,16,128,128,2)
case 7:return new A.lR(8,32,128,256,2)
case 8:return new A.lR(32,128,258,1024,2)
case 9:return new A.lR(32,258,258,4096,2)}return null}}
A.lR.prototype={}
A.aTm.prototype={
axn(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.bi
o===$&&B.b()
a0.bi=o+h*(r+i)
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
if(o!==r){k=a0.bi
k===$&&B.b()
a0.bi=k+(r-o)*d[s]
d[p]=r}--l}}},
MK(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.bi
l===$&&B.b()
d.bi=l-1
if(o){l=d.A
l===$&&B.b()
d.A=l-w[n+1]}}h.b=p
for(q=C.d.b5(n,2);q>=1;--q)d.PA(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.G(u)
u[1]=o
d.PA(g,1)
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
d.PA(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.axn(d)
A.bFF(g,p,d.rx)}}
A.b23.prototype={}
A.a8p.prototype={
acS(d,e,f){var x=d.length,w=A.bBE(D.ox,x<32768?x+64:null)
D.kuj.aQs(A.bdr(d,D.ui,null,null),w,e,!1,f)
return J.hR(C.v.gaH(w.c),w.c.byteOffset,w.b)},
pd(d){return this.acS(d,null,15)}}
A.Ha.prototype={
L(){return"ByteOrder."+this.b}}
A.auK.prototype={
gC(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
ang(d,e){var x=this.b
if(x==null)return A.bdr(B.a([],y.t),D.ui,null,null)
return A.bdr(x,this.a,d,e)},
xX(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gC(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.k(B.de(v,0,w,"position",null))
return J.hR(C.v.gaH(s),t.b.byteOffset+t.c,x)}}
A.auL.prototype={
ahG(d){var x=this,w=x.ang(d,x.c)
x.c=x.c+w.gC(0)
return w}}
A.aAa.prototype={
fB(d){var x,w,v=this
if(v.b===v.c.length)v.awI()
x=v.c
w=v.b++
x.$flags&2&&B.G(x)
x[w]=d},
aYk(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.a2D(w-u)
C.v.fM(v,x,w,d)
t.b+=e},
a2D(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.v.fM(x,0,this.b,w)
this.c=x},
awI(){return this.a2D(null)},
gC(d){return this.b}}
A.aAb.prototype={
aYl(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===D.ox){x.fB(v)
x.fB(u)
x.fB(t)
x.fB(w)}else{x.fB(w)
x.fB(t)
x.fB(u)
x.fB(v)}}}
A.eg.prototype={
n(){var x=this.b
return++this.a<x.gC(x)},
gI(){return this.b.h(0,this.a)}}
A.mf.prototype={
L(){return"ChannelOrder."+this.b}}
A.Ak.prototype={
du(){return new A.Ak(new Uint16Array(B.cH(this.a)))},
gcB(){return D.hw},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.hb
w=(x!=null?x:A.iw())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hB(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){return this.gah()},
gah(){var x,w=this.a
if(!C.de.gY(w)){w=w[0]
x=$.hb
w=(x!=null?x:A.iw())[w]}else w=0
return w},
gaw(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.hb
x=(w!=null?w:A.iw())[x]}else if(w>1){x=x[1]
w=$.hb
x=(w!=null?w:A.iw())[x]}else x=0
return x},
gau(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.hb
x=(w!=null?w:A.iw())[x]}else if(w>2){x=x[2]
w=$.hb
x=(w!=null?w:A.iw())[x]}else x=0
return x},
gaD(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.hb
x=(w!=null?w:A.iw())[x]}else if(w>3){x=x[3]
w=$.hb
x=(w!=null?w:A.iw())[x]}else x=0
return x},
gfh(){return this.a.length===2?this.gah():A.fe(this)},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1}
A.Al.prototype={
du(){return new A.Al(new Float32Array(B.cH(this.a)))},
gcB(){return D.ht},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.G(x)
x[e]=f}},
gca(){var x=this.a
return!C.fA.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.fA.gY(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaD(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gfh(){var x=this.a
if(x.length===2)x=!C.fA.gY(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1}
A.Am.prototype={
du(){return new A.Am(new Float64Array(B.cH(this.a)))},
gcB(){return D.hu},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.G(x)
x[e]=f}},
gca(){var x=this.a
return!C.hX.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.hX.gY(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaD(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gfh(){var x=this.a
if(x.length===2)x=!C.hX.gY(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1}
A.An.prototype={
du(){return new A.An(new Int16Array(B.cH(this.a)))},
gcB(){return D.jc},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.mT.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.mT.gY(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaD(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfh(){var x=this.a
if(x.length===2)x=!C.mT.gY(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1}
A.Ao.prototype={
du(){return new A.Ao(new Int32Array(B.cH(this.a)))},
gcB(){return D.jd},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.cf.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.cf.gY(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaD(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfh(){var x=this.a
if(x.length===2)x=!C.cf.gY(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1}
A.Ap.prototype={
du(){return new A.Ap(new Int8Array(B.cH(this.a)))},
gcB(){return D.jb},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.mU.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.mU.gY(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaD(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfh(){var x=this.a
if(x.length===2)x=!C.mU.gY(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1}
A.Ar.prototype={
du(){var x=this.b
x===$&&B.b()
return new A.Ar(this.a,x)},
gcB(){return D.hr},
gd5(){return null},
t6(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oO(x,7-d)&1}else x=0
return x},
vu(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.b()
this.b=e!==0?(x|C.d.j7(1,d))>>>0:(x&~(C.d.j7(1,d)&255))>>>0},
h(d,e){return this.t6(e)},
m(d,e,f){return this.vu(e,f)},
gca(){return this.t6(0)},
gah(){return this.t6(0)},
gaw(){return this.t6(this.a===2?0:1)},
gau(){return this.t6(this.a===2?0:2)},
gaD(){return this.t6(this.a===2?1:3)},
gfh(){return this.a===2?this.t6(0):A.fe(this)},
yu(d,e,f,g){var x,w=this
w.vu(0,d)
x=w.a
if(x===2)w.vu(1,g)
else if(x>2){w.vu(1,e)
w.vu(2,f)
w.vu(3,g)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
gC(d){return this.a}}
A.As.prototype={
du(){return new A.As(new Uint16Array(B.cH(this.a)))},
gcB(){return D.j9},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.de.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.de.gY(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaD(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfh(){var x=this.a
if(x.length===2)x=!C.de.gY(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1}
A.At.prototype={
du(){var x=this.b
x===$&&B.b()
return new A.At(this.a,x)},
gcB(){return D.hs},
gd5(){return null},
t7(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oO(x,6-(d<<1>>>0))&3}else x=0
return x},
vv(d,e){var x,w,v
if(d>=this.a)return
x=D.aS5[d]
w=C.b.T(e)
v=this.b
v===$&&B.b()
this.b=(v&x|C.d.j7(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.t7(e)},
m(d,e,f){return this.vv(e,f)},
gca(){return this.t7(0)},
gah(){return this.t7(0)},
gaw(){return this.t7(this.a===2?0:1)},
gau(){return this.t7(this.a===2?0:2)},
gaD(){return this.t7(this.a===2?1:3)},
gfh(){return this.a===2?this.t7(0):A.fe(this)},
yu(d,e,f,g){var x,w=this
w.vv(0,d)
x=w.a
if(x===2)w.vv(1,g)
else if(x>2){w.vv(1,e)
w.vv(2,f)
w.vv(3,g)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
gC(d){return this.a}}
A.Au.prototype={
du(){return new A.Au(new Uint32Array(B.cH(this.a)))},
gcB(){return D.ja},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.hY.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.hY.gY(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaD(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gfh(){var x=this.a
if(x.length===2)x=!C.hY.gY(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1}
A.Av.prototype={
du(){return new A.Av(this.a,new Uint8Array(B.cH(this.b)))},
gcB(){return D.hv},
gd5(){return null},
t8(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?C.d.oO(x[0],4-(d<<2>>>0))&15:C.d.oO(x[1],4-((d&1)<<2))&15}return x},
vw(d,e){var x,w,v,u
if(d>=this.a)return
x=C.d.a1(C.b.T(e),0,15)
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
m(d,e,f){return this.vw(e,f)},
gca(){return this.t8(0)},
gah(){return this.t8(0)},
gaw(){return this.t8(this.a===2?0:1)},
gau(){return this.t8(this.a===2?0:2)},
gaD(){return this.t8(this.a===2?1:3)},
gfh(){return this.a===2?this.t8(0):A.fe(this)},
yu(d,e,f,g){var x,w=this
w.vw(0,d)
x=w.a
if(x===2)w.vw(1,g)
else if(x>2){w.vw(1,e)
w.vw(2,f)
w.vw(3,g)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
gC(d){return this.a}}
A.vH.prototype={
arI(d,e,f,g){var x=this.a
x.$flags&2&&B.G(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
du(){return new A.vH(new Uint8Array(B.cH(this.a)))},
gcB(){return D.cs},
gC(d){return this.a.length},
gd5(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.v.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.v.gY(x)?x[0]:0},
gaw(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaD(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:255
return x},
gfh(){var x=this.a
if(x.length===2)x=!C.v.gY(x)?x[0]:0
else x=A.fe(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.l(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1}
A.anA.prototype={}
A.Wd.prototype={}
A.i4.prototype={
L(){return"Format."+this.b}}
A.Bh.prototype={
L(){return"FormatType."+this.b}}
A.Ix.prototype={
Do(d){var x=$.bhR()
if(!x.an(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dY(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.n();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dY(q,q.r,q.e);q.n();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Do(o)+"\n"):r+("\t"+j.Do(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dY(q,q.r,q.e);o.n();){m=o.d
r+=m+"\n"
if(!q.an(m))q.m(0,m,new A.pz(B.r(v,u),new A.ww(B.r(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dY(m,m.r,m.e);m.n();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Do(k)+"\n"):r+("\t"+j.Do(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.Z8.prototype={}
A.ww.prototype={
arR(d){d.a.aR(0,new A.auf(this))},
an(d){return this.a.an(d)},
h(d,e){var x=this.a
if(!x.an(e))x.m(0,e,new A.pz(B.r(y.S,y.r),new A.ww(B.r(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.pz.prototype={
aOm(d){d.a.aR(0,new A.aug(this))
d.b.a.aR(0,new A.auh(this))},
an(d){return this.a.an(d)},
h(d,e){if(typeof e=="string")e=D.HY.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=D.HY.h(0,e)
if(!B.jj(e))return
if(f instanceof A.By)this.a.m(0,e,f)
else{x=$.bhR().h(0,e)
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
gjw(){var x=this.a.h(0,274)
return x==null?null:x.T(0)},
sjw(d){this.a.H(0,274)}}
A.pA.prototype={
L(){return"IfdValueType."+this.b}}
A.By.prototype={}
A.Zt.prototype={
L(){return"FrameType."+this.b}}
A.iz.prototype={
gdU(){var x=this.x
return x===$?this.x=B.a([],y.g):x},
arU(d,e,f,g){var x,w,v,u=this,t=d.gcB(),s=d.go7(),r=d.a
u.a1V(g,e,t,s,r==null?null:r.gd5())
t=d.b
if(t!=null)u.b=B.JW(t,y.N,y.u)
t=d.d
if(t!=null){s=y.N
u.d=B.JW(t,s,s)}u.gdU().push(u)
if(!f){x=d.gdU().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.oV(A.a_j((v===$?d.x=B.a([],t):v)[w],e,!1,g))}}},
arS(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.JW(s,y.N,y.u)
s=d.d
if(s!=null){x=y.N
t.d=B.JW(s,x,x)}t.gdU().push(t)
if(!e&&d.gdU().length>1){w=d.gdU().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.oV(A.mn((u===$?d.x=B.a([],s):u)[v],!1,!1))}}},
arT(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdU().push(j)
if(a5>4)throw B.k(A.bkt("An Image can only have 1-4 channels."))
if(a5===3)a6=D.oE
else if(a5===4)a6=D.oD
else{x=a5===1?D.uN:D.uM
a6=x}if(a5===1)a6=D.uN
else if(a5===2)a6=D.uM
else if(a5===3){if(a6!==D.oE&&a6!==D.uL)a6=D.oE}else if(a5===4)if(a6!==D.uI&&a6!==D.oD&&a6!==D.uJ&&a6!==D.uK)a6=D.oD
j.a4s(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.dq(x.gaH(x))
v=J.hR(e,f,null)
if(h===D.hr)a9=C.b.e3(b1*a5/8)
else if(h===D.hs){x=C.b.e3(b1*a5/4)
a9=x}else{x=b1*a5
if(h===D.hv)x=C.b.e3(x/2)
else{u=D.k8g.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.giY()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)C.v.fM(w,r,r+s,B.Ec(v,q,q+s))
if(a5===3&&a6===D.uL)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gah()
o.sah(o.gau())
o.sau(n)}else{x=a5===4
if(x&&a6===D.uJ)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gah()
m=o.gaw()
l=o.gau()
o.sah(o.gaD())
o.saw(l)
o.sau(m)
o.saD(n)}else if(x&&a6===D.uK)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gah()
m=o.gaw()
l=o.gau()
o.sah(o.gaD())
o.saw(n)
o.sau(m)
o.saD(l)}else if(x&&a6===D.uI)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gah()
m=o.gaw()
l=o.gau()
k=o.gaD()
o.sah(l)
o.saw(m)
o.sau(n)
o.saD(k)}}},
oV(d){var x=this
d.z=x.gdU().length
if(x.gdU().length===0||C.c.gag(x.gdU())!==d)x.gdU().push(d)
return d},
a4s(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.k(B.c1("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.Z7(f)
this.a1V(d,e,g,i,j)},
a1V(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=C.b.e3(d*g/8)
w=new A.BA($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.e3(d/8)
w=new A.BA($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=C.b.e3(d*(g<<1>>>0)/8)
w=new A.BC($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.e3(d/4)
w=new A.BC($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?C.b.e3(d*1.5):C.b.e3(d/2)
w=new A.BD($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.e3(d/2)
w=new A.BD($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.pB(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.pB(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.BB(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.BB(new Uint16Array(x),h,d,e,1)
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
return"Image("+x.gdl()+", "+x.gbm()+", "+x.gcB().b+", "+x.go7()+")"},
gdl(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbm(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gcB(){var x=this.a
x=x==null?null:x.gcB()
return x==null?D.cs:x},
gjO(){var x=this.a
x=x==null?null:x.gjO()
return x==null?D.fh:x},
gnS(){var x=this.e
return x==null?this.e=new A.Ix(B.r(y.N,y.P)):x},
gR(d){var x=this.a
return x.gR(x)},
xX(){var x=this.a
x=x==null?null:J.dq(x.gaH(x))
if(x==null){x=this.a
x=x==null?null:x.gaH(x)
if(x==null)x=C.v.gaH(new Uint8Array(0))
x=J.dq(x)}return x},
go7(){var x=this.a
x=x==null?null:x.gd5()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gBF(){var x=this.a
return(x==null?null:x.gd5())!=null},
hC(d,e,f,g){var x=this.a
x=x==null?null:x.hC(d,e,f,g)
if(x==null)x=new A.vH(new Uint8Array(0))
return x},
cO(d,e,f){var x=this.a
x=x==null?null:x.cO(d,e,f)
return x==null?new A.f7():x},
kd(d,e){return this.cO(d,e,null)},
f3(d,e){if(d<0||d>=this.gdl()||e<0||e>=this.gbm())return new A.f7()
return this.cO(d,e,null)},
XM(d,e,f){switch(f.a){case 0:return this.f3(C.b.T(d),C.b.T(e))
case 1:case 3:return this.alw(d,e)
case 2:return this.alv(d,e)}},
alw(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=C.b.T(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=C.b.T(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.auB(v,u)
t=e.f3(a0,x)
s=w>=e.gbm()?t:e.f3(a0,w)
r=a1>=e.gdl()?t:e.f3(a1,x)
q=a1>=e.gdl()||w>=e.gbm()?t:e.f3(a1,w)
p=t.gaD()
o=r.gaD()
n=s.gaD()
m=q.gaD()
l=d.$4(p,o,n,m)
if(e.go7()===2||e.go7()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gaD()
o=r.gaD()
n=s.gaD()
m=q.gaD()
d=t.gah()
j=r.gah()
i=s.gah()
h=q.gah()
g=A.Ue(d,j,i,h,p,o,n,m,v,u,l)
d=t.gaw()
j=r.gaw()
i=s.gaw()
h=q.gaw()
f=A.Ue(d,j,i,h,p,o,n,m,v,u,l)
d=t.gau()
j=r.gau()
i=s.gau()
h=q.gau()
return e.hC(g,f,A.Ue(d,j,i,h,p,o,n,m,v,u,l),l)}return e.hC(d.$4(t.gah(),r.gah(),s.gah(),q.gah()),d.$4(t.gaw(),r.gaw(),s.gaw(),q.gaw()),d.$4(t.gau(),r.gau(),s.gau(),q.gau()),l)},
alv(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=C.b.T(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=C.b.T(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.auA()
r=e8.f3(f0,x)
q=r.gaD()
p=f1<0
o=!p
n=!o||w<0?r:e8.f3(f1,w)
m=w<0
l=m?r:e8.f3(f0,w)
k=m||f2>=e8.gdl()?r:e8.f3(f2,w)
j=f3>=e8.gdl()||m?r:e8.f3(f3,w)
i=n.gaD()
h=l.gaD()
g=k.gaD()
f=j.gaD()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.f3(f1,x)
a1=f2>=e8.gdl()?r:e8.f3(f2,x)
a2=f3>=e8.gdl()?r:e8.f3(f3,x)
a3=a0.gaD()
a4=a1.gaD()
a5=a2.gaD()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gbm()?r:e8.f3(f1,v)
a9=v>=e8.gbm()?r:e8.f3(f0,v)
b0=f2>=e8.gdl()||v>=e8.gbm()?r:e8.f3(f2,v)
b1=f3>=e8.gdl()||v>=e8.gbm()?r:e8.f3(f3,v)
b2=a8.gaD()
b3=a9.gaD()
b4=b0.gaD()
b5=b1.gaD()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gbm()?r:e8.f3(f1,u)
b9=u>=e8.gbm()?r:e8.f3(f0,u)
c0=f2>=e8.gdl()||u>=e8.gbm()?r:e8.f3(f2,u)
c1=f3>=e8.gdl()||u>=e8.gbm()?r:e8.f3(f3,u)
c2=b8.gaD()
c3=b9.gaD()
c4=c0.gaD()
c5=c1.gaD()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjO()!==D.lu
p=e8.a
d0=p==null?null:p.gdj()
if(d0==null)d0=0
d1=e8.gjO()===D.lt?-d0-1:0
if(e8.go7()===2||e8.go7()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aM5(B.a([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
d3=e9.$5(t,n.gah(),l.gah(),k.gah(),j.gah())
d4=e9.$5(t,n.gaw(),l.gaw(),k.gaw(),j.gaw())
d5=e9.$5(t,n.gau(),l.gau(),k.gau(),j.gau())
d6=e9.$5(t,a0.gah(),r.gah(),a1.gah(),a2.gah())
d7=e9.$5(t,a0.gaw(),r.gaw(),a1.gaw(),a2.gaw())
d8=e9.$5(t,a0.gau(),r.gau(),a1.gau(),a2.gau())
d9=e9.$5(t,a8.gah(),a9.gah(),b0.gah(),b1.gah())
e0=e9.$5(t,a8.gaw(),a9.gaw(),b0.gaw(),b1.gaw())
e1=e9.$5(t,a8.gau(),a9.gau(),b0.gau(),b1.gau())
e2=e9.$5(t,b8.gah(),b9.gah(),c0.gah(),c1.gah())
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
return e8.hC(e9,p,o,m)}return e8.hC(e5,e6,e7,c8)},
aM5(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gaD()
p[w]=v
if(v!==0)x=(x|C.d.lc(1,w))>>>0}u=A.br2(p,e,f)
for(w=0;w<16;++w){t=d[w].gah()
o[w]=t}s=A.bdm(A.bfP(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gaw()
o[w]=t}r=A.bdm(A.bfP(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gau()
o[w]=t}q=A.bdm(A.bfP(o,p,u,g),o,x)
if(!h)return this.hC(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.hC(s,r,q,t)},
yt(d,e,f){var x=this.a,w=x==null?null:x.gd5()
if(w!=null){x=this.a
if(x!=null)x.kU(d,e,A.Ul(w,f))
return}x=this.a
if(x!=null)x.ik(d,e,f.gah(),f.gaw(),f.gau(),f.gaD())},
abq(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gcB()
x=D.Io.h(0,a3)
w=!1
if(a3===a1.gcB())if(a5===a1.go7()){v=a1.a
w=(v==null?a2:v.gd5())==null}if(w){u=A.mn(a1,!1,!1)
return u}w=a1.gdU()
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
p=p==null?a2:A.Z7(p)
u=A.bdk(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.JW(q,v,v):a2
q=u.a
n=q==null?a2:q.gd5()
q=u.a
q=q==null?a2:q.gd5()
m=q==null?a2:q.gcB()
if(m==null)m=a3
if(n!=null){l=B.r(s,s)
q=r.a
k=q==null?a2:q.cO(0,0,a2)
if(k==null)k=new A.f7()
for(q=u.a,q=q.gR(q),p=n.b>3,j=0;q.n();){i=q.gI()
h=C.b.af(k.glC()*255)
g=C.b.af(k.gkR()*255)
f=C.b.af(k.gli()*255)
e=p?C.b.af(k.glf()*255):0
d=(C.d.a1(h,0,255)|C.d.a1(g,0,255)<<8|C.d.a1(f,0,255)<<16|C.d.a1(e,0,255)<<24)>>>0
if(l.an(d)){o=l.h(0,d)
o.toString
i.sca(o)}else{l.m(0,d,j)
i.sca(j)
a0=A.bqT(k,x,m,a5,a2)
if(p)n.aYu(j,a0.gah(),a0.gaw(),a0.gau(),a0.gaD())
else n.aYt(j,a0.gah(),a0.gaw(),a0.gau());++j}k.n()}}else if(!A.bAh(r,u,x))A.bkw(r,u,x)
t=u
break}t.toString
return t},
aOk(d,e){return this.abq(null,d,e)}}
A.i8.prototype={
gd5(){return null}}
A.Ji.prototype={
m6(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.cH(w))
return new A.Ji(w,x.a,x.b,x.c)},
gcB(){return D.hw},
gjO(){return D.lu},
gaH(d){return C.de.gaH(this.d)},
gm2(){return 16},
giY(){return this.a*this.c*2},
gR(d){return A.bm3(this)},
gC(d){return this.d.byteLength},
gdj(){return 1},
hC(d,e,f,g){var x=new Uint16Array(4),w=new A.Ak(x)
x[0]=A.hB(d)
x[1]=A.hB(e)
x[2]=A.hB(f)
x[3]=A.hB(g)
x=w
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xc)||f.d!==this)f=A.bm3(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x=this.c,w=this.d,v=A.hB(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ik(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hB(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=A.hB(i)
else if(x>2){v[w+1]=A.hB(g)
v[w+2]=A.hB(h)
if(x>3)v[w+3]=A.hB(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.Jj.prototype={
m6(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.cH(w))
return new A.Jj(w,x.a,x.b,x.c)},
gcB(){return D.ht},
gjO(){return D.lu},
gaH(d){return C.fA.gaH(this.d)},
gm2(){return 32},
gR(d){return A.bm4(this)},
gC(d){return this.d.byteLength},
gdj(){return 1},
giY(){return this.a*this.c*4},
hC(d,e,f,g){var x=A.bxx(d,e,f,g)
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xd)||f.d!==this)f=A.bm4(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=f},
ik(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.G(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.Jk.prototype={
m6(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.cH(w))
return new A.Jk(w,x.a,x.b,x.c)},
gcB(){return D.hu},
gjO(){return D.lu},
gaH(d){return C.hX.gaH(this.d)},
gC(d){return this.d.byteLength},
gm2(){return 64},
gR(d){return A.bm5(this)},
gdj(){return 1},
giY(){return this.a*this.c*8},
hC(d,e,f,g){var x=new Float64Array(4),w=new A.Am(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xe)||f.d!==this)f=A.bm5(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=f},
ik(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.G(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.Jl.prototype={
m6(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.cH(w))
return new A.Jl(w,x.a,x.b,x.c)},
gcB(){return D.jc},
gjO(){return D.lt},
gaH(d){return C.mT.gaH(this.d)},
gR(d){return A.bm6(this)},
gC(d){return this.d.byteLength},
gdj(){return 32767},
gm2(){return 16},
giY(){return this.a*this.c*2},
hC(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Int16Array(4),s=new A.An(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xf)||f.d!==this)f=A.bm6(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ik(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.Jm.prototype={
m6(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.cH(w))
return new A.Jm(w,x.a,x.b,x.c)},
gcB(){return D.jd},
gjO(){return D.lt},
gaH(d){return C.cf.gaH(this.d)},
gm2(){return 32},
giY(){return this.a*this.c*4},
gR(d){return A.bm7(this)},
gC(d){return this.d.byteLength},
gdj(){return 2147483647},
hC(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Int32Array(4),s=new A.Ao(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xg)||f.d!==this)f=A.bm7(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ik(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.Jn.prototype={
m6(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.cH(w))
return new A.Jn(w,x.a,x.b,x.c)},
gcB(){return D.jb},
gjO(){return D.lt},
gaH(d){return C.mU.gaH(this.d)},
giY(){return this.a*this.c},
gR(d){return A.bm8(this)},
gC(d){return this.d.byteLength},
gdj(){return 127},
gm2(){return 8},
hC(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Int8Array(4),s=new A.Ap(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xh)||f.d!==this)f=A.bm8(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.G(w)
w[e*(this.a*x)+d*x]=v},
ik(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.BA.prototype={
aYy(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aJ()
this.d=x},
m6(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cH(v))}x=w.f
x=x==null?null:x.du()
return new A.BA(v,w.e,x,w.a,w.b,w.c)},
gcB(){return D.hr},
gjO(){return D.fh},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdj(){var x=this.f
x=x==null?null:x.gdj()
return x==null?1:x},
gaH(d){var x=this.d
x===$&&B.b()
return C.v.gaH(x)},
gm2(){return 1},
gR(d){return A.aBB(this)},
hC(d,e,f,g){var x=new A.Ar(4,0)
x.yu(C.b.T(d),C.b.T(e),C.b.T(f),C.b.T(g))
return x},
cO(d,e,f){if(f==null||!(f instanceof A.xi)||f.f!==this)f=A.aBB(this)
f.mD(d,e)
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aBB(w):x).mD(d,e)
w.r.it(0,f)},
ik(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aBB(v):x).mD(d,e)
x=v.r
w=x.f.c
if(w>0){x.it(0,f)
if(w===2)x.it(1,i)
else if(w>2){x.it(1,g)
x.it(2,h)
if(w>3)x.it(3,i)}}},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
giY(){return this.e},
gd5(){return this.f}}
A.BB.prototype={
m6(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.cH(v))
x=w.e
x=x==null?null:x.du()
return new A.BB(v,x,w.a,w.b,w.c)},
gcB(){return D.j9},
gjO(){return D.fh},
gaH(d){return C.de.gaH(this.d)},
gm2(){return 16},
gdj(){var x=this.e
x=x==null?null:x.gdj()
return x==null?65535:x},
giY(){return this.a*this.c*2},
gR(d){return A.bm9(this)},
gC(d){return this.d.byteLength},
hC(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Uint16Array(4),s=new A.As(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xj)||f.d!==this)f=A.bm9(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ik(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gd5(){return this.e}}
A.BC.prototype={
aYz(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aJ()
this.d=x},
m6(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cH(v))}x=w.f
x=x==null?null:x.du()
return new A.BC(v,w.e,x,w.a,w.b,w.c)},
gcB(){return D.hs},
gjO(){return D.fh},
gm2(){return 2},
gaH(d){var x=this.d
x===$&&B.b()
return C.v.gaH(x)},
gR(d){return A.aBC(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdj(){var x=this.f
x=x==null?null:x.gdj()
return x==null?3:x},
hC(d,e,f,g){var x=new A.At(4,0)
x.yu(C.b.T(d),C.b.T(e),C.b.T(f),C.b.T(g))
return x},
cO(d,e,f){if(f==null||!(f instanceof A.xk)||f.f!==this)f=A.aBC(this)
f.mD(d,e)
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aBC(w):x).mD(d,e)
w.r.iu(0,f)},
ik(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aBC(v):x).mD(d,e)
x=v.r
w=x.f.c
if(w>0){x.iu(0,f)
if(w===2)x.iu(1,i)
else if(w>2){x.iu(1,g)
x.iu(2,h)
if(w>3)x.iu(3,i)}}},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
giY(){return this.e},
gd5(){return this.f}}
A.Jo.prototype={
m6(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.cH(w))
return new A.Jo(w,x.a,x.b,x.c)},
gcB(){return D.ja},
gjO(){return D.fh},
gaH(d){return C.hY.gaH(this.d)},
giY(){return this.a*this.c*4},
gm2(){return 32},
gdj(){return 4294967295},
gR(d){return A.bma(this)},
gC(d){return this.d.byteLength},
hC(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Uint32Array(4),s=new A.Au(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xl)||f.d!==this)f=A.bma(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
ik(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.BD.prototype={
aYA(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aJ()
this.d=x},
m6(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cH(v))}x=w.f
x=x==null?null:x.du()
return new A.BD(v,w.e,x,w.a,w.b,w.c)},
gcB(){return D.hv},
gjO(){return D.fh},
gaH(d){var x=this.d
x===$&&B.b()
return C.v.gaH(x)},
gR(d){return A.aBD(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdj(){var x=this.f
x=x==null?null:x.gdj()
return x==null?15:x},
gm2(){return 4},
hC(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new A.Av(4,new Uint8Array(2))
t.yu(x,w,v,u)
x=t
return x},
cO(d,e,f){if(f==null||!(f instanceof A.xm)||f.e!==this)f=A.aBD(this)
f.mD(d,e)
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aBD(w):x).mD(d,e)
w.r.ix(0,f)},
ik(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aBD(v):x).mD(d,e)
x=v.r
w=x.e.c
if(w>0){x.ix(0,f)
if(w===2)x.ix(1,i)
else if(w>2){x.ix(1,g)
x.ix(2,h)
if(w>3)x.ix(3,i)}}},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
giY(){return this.e},
gd5(){return this.f}}
A.pB.prototype={
m6(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.cH(v))
x=w.e
x=x==null?null:x.du()
return new A.pB(v,x,w.a,w.b,w.c)},
gcB(){return D.cs},
gjO(){return D.fh},
gaH(d){return C.v.gaH(this.d)},
giY(){return this.a*this.c},
gm2(){return 8},
gR(d){return A.bmb(this)},
gC(d){return this.d.byteLength},
gdj(){var x=this.e
x=x==null?null:x.gdj()
return x==null?255:x},
hC(d,e,f,g){var x=C.b.T(C.b.a1(d,0,255)),w=C.b.T(C.b.a1(e,0,255)),v=C.b.T(C.b.a1(f,0,255)),u=C.b.T(C.b.a1(g,0,255)),t=new A.Wd(new Uint8Array(4))
t.arI(x,w,v,u)
x=t
return x},
cO(d,e,f){var x,w
if(f==null||!(f instanceof A.xn)||f.d!==this)f=A.bmb(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kd(d,e){return this.cO(d,e,null)},
kU(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.G(w)
w[e*(this.a*x)+d*x]=v},
ik(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gd5(){return this.e}}
A.BN.prototype={
L(){return"Interpolation."+this.b}}
A.xc.prototype={
du(){var x=this
return new A.xc(x.a,x.b,x.c,x.d)},
gcB(){return D.hw},
gC(d){return this.d.c},
gd5(){return null},
gkb(){return this.a},
glI(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.hb
w=(x!=null?x:A.iw())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hB(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.hb
w=(x!=null?x:A.iw())[w]}else w=0
return w},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hB(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.hb
x=(w!=null?w:A.iw())[x]}else if(w>1){x=x.d[this.c+1]
w=$.hb
x=(w!=null?w:A.iw())[x]}else x=0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hB(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=A.hB(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.hb
x=(w!=null?w:A.iw())[x]}else if(w>2){x=x.d[this.c+2]
w=$.hb
x=(w!=null?w:A.iw())[x]}else x=0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hB(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=A.hB(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaD(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.hb
x=(w!=null?w:A.iw())[x]}else if(w>3){x=x.d[this.c+3]
w=$.hb
x=(w!=null?w:A.iw())[x]}else x=1
return x},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hB(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.hB(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glC(){return this.gah()/1},
gkR(){return this.gaw()/1},
gli(){return this.gau()/1},
glf(){return this.gaD()/1},
gfh(){return this.d.c===2?this.gah():A.fe(this)},
d9(d){var x=this
if(x.d.c>0){x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xc){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xd.prototype={
du(){var x=this
return new A.xd(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcB(){return D.ht},
gkb(){return this.a},
glI(){return this.b},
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
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w=this.d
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
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saD(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+3]=d}},
glC(){return this.gah()/1},
gkR(){return this.gaw()/1},
gli(){return this.gau()/1},
glf(){return this.gaD()/1},
gfh(){return this.d.c===2?this.gah():A.fe(this)},
d9(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xd){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xe.prototype={
du(){var x=this
return new A.xe(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcB(){return D.hu},
gkb(){return this.a},
glI(){return this.b},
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
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w=this.d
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
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saD(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.G(x)
x[w+3]=d}},
glC(){return this.gah()/1},
gkR(){return this.gaw()/1},
gli(){return this.gau()/1},
glf(){return this.gaD()/1},
gfh(){return this.d.c===2?this.gah():A.fe(this)},
d9(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xe){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xf.prototype={
du(){var x=this
return new A.xf(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcB(){return D.jc},
gkb(){return this.a},
glI(){return this.b},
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
w=C.b.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:32767
return x},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glC(){return this.gah()/32767},
gkR(){return this.gaw()/32767},
gli(){return this.gau()/32767},
glf(){return this.gaD()/32767},
gfh(){return this.d.c===2?this.gah():A.fe(this)},
d9(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xf){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xg.prototype={
du(){var x=this
return new A.xg(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcB(){return D.jd},
gkb(){return this.a},
glI(){return this.b},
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
w=C.b.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:2147483647
return x},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glC(){return this.gah()/2147483647},
gkR(){return this.gaw()/2147483647},
gli(){return this.gau()/2147483647},
glf(){return this.gaD()/2147483647},
gfh(){return this.d.c===2?this.gah():A.fe(this)},
d9(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xg){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xh.prototype={
du(){var x=this
return new A.xh(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcB(){return D.jb},
gkb(){return this.a},
glI(){return this.b},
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
w=C.b.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:127
return x},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glC(){return this.gah()/127},
gkR(){return this.gaw()/127},
gli(){return this.gau()/127},
glf(){return this.gaD()/127},
gfh(){return this.d.c===2?this.gah():A.fe(this)},
d9(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xh){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xi.prototype={
du(){var x=this
return new A.xi(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.f.f},
gcB(){return D.hr},
gkb(){return this.a},
glI(){return this.b},
mD(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+C.d.bU(x,3)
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
w.c=w.e+C.d.bU(v,3)}v=w.c
u=u.d
u===$&&B.b()
return v<u.byteLength},
FW(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
if(w>=x.length)return 0
return C.d.oO(x[w],v)&1},
kp(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FW(d):0
else x=w.Dc(this.FW(0),d)
return x},
it(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a1(C.b.T(e),0,1)
s=D.d2x[w]
v=C.d.j7(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kp(e)},
m(d,e,f){return this.it(e,f)},
gca(){return this.FW(0)},
sca(d){this.it(0,d)},
gah(){return this.kp(0)},
sah(d){this.it(0,d)},
gaw(){return this.f.c===2?this.kp(0):this.kp(1)},
saw(d){this.it(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.kp(0):this.kp(2)},
sau(d){this.it(this.f.c===2?0:2,d)},
gaD(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.v1(x.FW(0))
else{v=w.c
if(v===2)w=x.kp(1)
else w=v<4?w.gdj():x.kp(3)}return w},
saD(d){this.it(this.f.c===2?1:3,d)},
glC(){return this.kp(0)/this.f.gdj()},
gkR(){return this.gaw()/this.f.gdj()},
gli(){return this.gau()/this.f.gdj()},
glf(){return this.gaD()/this.f.gdj()},
gfh(){return this.f.c===2?this.kp(0):A.fe(this)},
d9(d){var x=this,w=x.f,v=w.f
if(v!=null)x.it(0,A.Ul(v,d))
else{x.it(0,d.gah())
v=d.gaw()
w=w.c===2
x.it(w?0:1,v)
v=d.gau()
x.it(w?0:2,v)
v=d.gaD()
x.it(w?1:3,v)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xi){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.kp(0)!==x.h(e,0))return!1
if(v>1){if(u.kp(1)!==x.h(e,1))return!1
if(v>2){if(u.kp(2)!==x.h(e,2))return!1
if(v>3)if(u.kp(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xj.prototype={
du(){var x=this
return new A.xj(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.d.e},
gcB(){return D.j9},
gkb(){return this.a},
glI(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eL(d){var x=this.d,w=x.e
if(w!=null)x=w.Dc(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eL(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){this.sah(d)},
gah(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.Le(x.d[this.c])
return x},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.L7(w.d[x.c])
return w},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.L2(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaD(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:w.gdj()}else w=v.v1(w.d[x.c])
return w},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glC(){return this.gah()/this.d.gdj()},
gkR(){return this.gaw()/this.d.gdj()},
gli(){return this.gau()/this.d.gdj()},
glf(){return this.gaD()/this.d.gdj()},
gfh(){return this.d.c===2?this.gah():A.fe(this)},
d9(d){var x=this,w=x.d.e
if(w!=null)x.sah(A.Ul(w,d))
else{x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xj){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.eL(0)!==x.h(e,0))return!1
if(v>1){if(u.eL(1)!==x.h(e,1))return!1
if(v>2){if(u.eL(2)!==x.h(e,2))return!1
if(v>3)if(u.eL(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xk.prototype={
du(){var x=this
return new A.xk(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.f.f},
gcB(){return D.hs},
gaaz(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gkb(){return this.a},
glI(){return this.b},
mD(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.gaaz()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+C.d.bU(v,3)
u.d=v&7},
gI(){return this},
n(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gaaz()
x.d=w&7
x.c=x.e+C.d.bU(w,3)}w=x.c
v=v.d
v===$&&B.b()
return w<v.length},
FX(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
return C.d.oO(x[w],v)&3},
kq(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FX(d):0
else x=w.Dc(this.FX(0),d)
return x},
iu(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a1(C.b.T(e),0,3)
s=D.agm[C.d.bU(w,1)]
v=C.d.j7(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kq(e)},
m(d,e,f){return this.iu(e,f)},
gca(){return this.FX(0)},
sca(d){this.iu(0,d)},
gah(){return this.kq(0)},
sah(d){this.iu(0,d)},
gaw(){return this.f.c===2?this.kq(0):this.kq(1)},
saw(d){this.iu(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.kq(0):this.kq(2)},
sau(d){this.iu(this.f.c===2?0:2,d)},
gaD(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.v1(x.FX(0))
else{v=w.c
if(v===2)w=x.kq(1)
else w=v<4?w.gdj():x.kq(3)}return w},
saD(d){this.iu(this.f.c===2?1:3,d)},
glC(){return this.kq(0)/this.f.gdj()},
gkR(){return this.gaw()/this.f.gdj()},
gli(){return this.gau()/this.f.gdj()},
glf(){return this.gaD()/this.f.gdj()},
gfh(){return this.f.c===2?this.kq(0):A.fe(this)},
d9(d){var x=this,w=x.f,v=w.f
if(v!=null)x.iu(0,A.Ul(v,d))
else{x.iu(0,d.gah())
v=d.gaw()
w=w.c===2
x.iu(w?0:1,v)
v=d.gau()
x.iu(w?0:2,v)
v=d.gaD()
x.iu(w?1:3,v)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xk){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.kq(0)!==x.h(e,0))return!1
if(v>1){if(u.kq(1)!==x.h(e,1))return!1
if(v>2){if(u.kq(2)!==x.h(e,2))return!1
if(v>3)if(u.kq(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xl.prototype={
du(){var x=this
return new A.xl(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd5(){return null},
gcB(){return D.ja},
gkb(){return this.a},
glI(){return this.b},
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
w=C.b.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:4294967295
return x},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glC(){return this.gah()/4294967295},
gkR(){return this.gaw()/4294967295},
gli(){return this.gau()/4294967295},
glf(){return this.gaD()/4294967295},
gfh(){return this.d.c===2?this.gah():A.fe(this)},
d9(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xl){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xm.prototype={
du(){var x=this
return new A.xm(x.a,x.b,x.c,x.d,x.e)},
gC(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.e.f},
gcB(){return D.hv},
gkb(){return this.a},
glI(){return this.b},
mD(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.e
w=x.c*4
v=x.e
if(w===4)x=e*v+C.d.bU(d,1)
else if(w===8)x=e*v+d
else{x=e*v
x=w===16?x+(d<<1>>>0):x+C.d.bU(d*w,3)}u.c=x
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
FY(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.b()
return C.d.oO(x[w],v)&15},
kn(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.FY(d):0
else x=w.Dc(this.FY(0),d)
return x},
ix(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a1(C.b.T(e),0,15)
s=w===4?15:240
v=C.d.j7(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kn(e)},
m(d,e,f){return this.ix(e,f)},
gca(){return this.FY(0)},
sca(d){this.ix(0,d)},
gah(){return this.kn(0)},
sah(d){this.ix(0,d)},
gaw(){return this.e.c===2?this.kn(0):this.kn(1)},
saw(d){this.ix(this.e.c===2?0:1,d)},
gau(){return this.e.c===2?this.kn(0):this.kn(2)},
sau(d){this.ix(this.e.c===2?0:2,d)},
gaD(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.v1(x.FY(0))
else{v=w.c
if(v===2)w=x.kn(1)
else w=v<4?w.gdj():x.kn(3)}return w},
saD(d){this.ix(this.e.c===2?1:3,d)},
glC(){return this.kn(0)/this.e.gdj()},
gkR(){return this.gaw()/this.e.gdj()},
gli(){return this.gau()/this.e.gdj()},
glf(){return this.gaD()/this.e.gdj()},
gfh(){return this.e.c===2?this.kn(0):A.fe(this)},
d9(d){var x=this,w=x.e,v=w.f
if(v!=null)x.ix(0,A.Ul(v,d))
else{x.ix(0,d.gah())
v=d.gaw()
w=w.c===2
x.ix(w?0:1,v)
v=d.gau()
x.ix(w?0:2,v)
v=d.gaD()
x.ix(w?1:3,v)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xm){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){v=u.e.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.kn(0)!==x.h(e,0))return!1
if(v>1){if(u.kn(1)!==x.h(e,1))return!1
if(v>2){if(u.kn(2)!==x.h(e,2))return!1
if(v>3)if(u.kn(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.xn.prototype={
du(){var x=this
return new A.xn(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd5(){return this.d.e},
gcB(){return D.cs},
gkb(){return this.a},
glI(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eL(d){var x=this.d,w=x.e
if(w!=null)x=w.Dc(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eL(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.T(C.b.a1(f,0,255))
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){var x=this.d.d,w=this.c,v=C.b.T(C.b.a1(d,0,255))
x.$flags&2&&B.G(x)
x[w]=v},
gah(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.Le(x.d[this.c])
return x},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(C.b.a1(d,0,255))
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.L7(w.d[x.c])
return w},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(C.b.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(C.b.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.L2(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(C.b.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(C.b.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaD(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.v1(w.d[x.c])
return w},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(C.b.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(C.b.a1(d,0,255))
w.$flags&2&&B.G(w)
w[v+3]=x}},
glC(){return this.gah()/this.d.gdj()},
gkR(){return this.gaw()/this.d.gdj()},
gli(){return this.gau()/this.d.gdj()},
glf(){return this.gaD()/this.d.gdj()},
gfh(){return this.d.c===2?this.gah():A.fe(this)},
d9(d){var x=this,w=x.d.e
if(w!=null)x.sca(A.Ul(w,d))
else{x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xn){x=B.R(u,B.l(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.l(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.eL(0)!==x.h(e,0))return!1
if(v>1){if(u.eL(1)!==x.h(e,1))return!1
if(v>2){if(u.eL(2)!==x.h(e,2))return!1
if(v>3)if(u.eL(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.l(this).i("o.E"))
return B.aB(x)},
$icb:1,
$ic8:1}
A.f7.prototype={
du(){return new A.f7()},
gkb(){return 0},
glI(){return 0},
gC(d){return 0},
gcB(){return D.cs},
gd5(){return null},
h(d,e){return 0},
m(d,e,f){},
gca(){return 0},
sca(d){},
gah(){return 0},
sah(d){},
gaw(){return 0},
saw(d){},
gau(){return 0},
sau(d){},
gaD(){return 0},
saD(d){},
glC(){return 0},
gkR(){return 0},
gli(){return 0},
glf(){return 0},
gfh(){return 0},
d9(d){},
gI(){return this},
n(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.f7},
gv(d){return 0},
gR(d){return new A.eg(this)},
$icb:1,
$ic8:1}
A.aVM.prototype={
asb(d,e){var x=this,w=d.a.giY(),v=x.b,u=(d.gdl()-1)*v,t=(d.gbm()-1)*w,s=x.e
switch(e){case 2:s!==$&&B.aJ()
x.e=u
x.f!==$&&B.aJ()
x.f=-v
x.r!==$&&B.aJ()
x.r=w
break
case 3:s!==$&&B.aJ()
x.e=t+u
x.f!==$&&B.aJ()
x.f=-v
x.r!==$&&B.aJ()
x.r=-w
break
case 4:s!==$&&B.aJ()
x.e=t
x.f!==$&&B.aJ()
x.f=v
x.r!==$&&B.aJ()
x.r=-w
break
case 5:s!==$&&B.aJ()
x.e=0
x.f!==$&&B.aJ()
x.f=w
x.r!==$&&B.aJ()
x.r=v
break
case 6:s!==$&&B.aJ()
x.e=t
x.f!==$&&B.aJ()
x.f=-w
x.r!==$&&B.aJ()
x.r=v
break
case 7:s!==$&&B.aJ()
x.e=t+u
x.f!==$&&B.aJ()
x.f=-w
x.r!==$&&B.aJ()
x.r=-v
break
case 8:s!==$&&B.aJ()
x.e=u
x.f!==$&&B.aJ()
x.f=w
x.r!==$&&B.aJ()
x.r=-v
break
default:s!==$&&B.aJ()
x.e=0
x.f!==$&&B.aJ()
x.f=v
x.r!==$&&B.aJ()
x.r=w
break}}}
A.al2.prototype={
ani(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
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
A.Zj.prototype={
L(){return"FlipDirection."+this.b}}
A.a_n.prototype={
k(d){return"ImageException: "+this.a},
$ibO:1}
A.tJ.prototype={
ab(){return new A.adG(B.a([],y._),B.akd())}}
A.adG.prototype={
w2(d){return this.aIf(d)},
aIf(a0){var x=0,w=B.B(y.o),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$w2=B.C(function(a1,a2){if(a1===1){u.push(a2)
x=v}for(;;)switch(x){case 0:e=s.c
e.toString
e=B.b7(e,C.O,y.J)
e.toString
r=e
q=s.c.aO(y.cB).f
s.V(new A.aWg(s))
x=2
return B.v(B.wj(C.cF,y.o),$async$w2)
case 2:v=4
p=B.a([],y.a7)
for(e=s.w,j=e.length,i=y.cU,h=0;h<e.length;e.length===j||(0,B.u)(e),++h){o=e[h]
g=$.a6.ai$.x.h(0,o).ga6()
g.toString
J.dg(p,i.a(g))}x=7
return B.v(A.akg(p),$async$w2)
case 7:n=a2
p=B.b4('[\\\\/:*?"<>|]',!0,!1,!1)
m=C.e.fA(B.dF(a0.b,p," "))
p=J.cz(m)===0?"kundali":B.n(m)+" - kundali"
x=8
return B.v($.bsw().va(null,n,C.Qo,null,p+".pdf",null,C.QV,"application/pdf",null,C.Rn,C.Ro),$async$w2)
case 8:l=a2
if(l!=null)q.LW(B.aIS(null,null,null,null,null,C.F,null,B.S(r.gah4(),null,null,null,null,null,null,null,null),null,C.pf,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
d=u.pop()
k=B.ae(d)
B.brV().$1("PDF: "+B.n(k))
q.LW(B.aIS(null,null,null,null,null,C.F,null,B.S(r.gah3(),null,null,null,null,null,null,null,null),null,C.pf,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.V(new A.aWh(s))
x=t.pop()
break
case 6:return B.z(null,w)
case 1:return B.y(u.at(-1),w)}})
return B.A($async$w2,w)},
G(d){var x,w,v,u,t,s=this,r=null,q=B.b7(d,C.O,y.J)
q.toString
x=s.ghS().eK($.akG().$1(s.a.d),y.F)
w=B.kd(x)
v=B.vl(r,B.zU(r,new A.aWi(s,d)),B.S(q.gHm(),r,r,r,r,r,r,r,r),r)
u=w==null
if(u)t=r
else{t=s.y?B.N0(new B.p9(2,r,r,B.N(d).ax.c,r,r,r,r),20):D.Xf
t=B.arf(t,B.S(q.gIc(),r,r,r,r,r,r,r,r),new A.aWj(s,w))}if(u){if(x.gjR())q=C.kG
else q=B.S(x.gkw()!=null?q.gHQ():q.gAD(),r,r,r,r,r,r,r,r)
q=B.cd(q,r,r)}else q=B.bd7(new A.aWk(s,w,q),s.x,y.cg)
return B.oi(v,r,q,t,C.uD,r)},
aFN(d){var x,w,v,u,t,s,r=null
for(x=this.w,w=y.cl;x.length<d.length;)x.push(new B.bJ(r,w))
w=B.a([],y.p)
for(v=B.fj(d,0,y.l),u=J.b_(v.a),v=v.b,t=new B.eu(u,v);t.n();){s=t.c
s=s>=0?new B.h(v+s,u.gI()):B.a2(B.bU())
w.push(new B.aP(C.vF,new B.kn(C.kw,C.K,new B.fB(s.b,x[s.a]),r),r))}return B.lC(B.cd(new B.cK(new B.a5(0,640,0,1/0),B.aD(w,C.o,C.h,C.j),r),r,r),r,D.Vv,C.a4)}}
A.aar.prototype={
G(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.H.a(B.N(a1).c.h(0,B.aj(y.x)))
a0.toString
x=B.b7(a1,C.O,y.J)
x.toString
w=new B.cZ(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aPP(this)
s=this.c
s=B.Og(s.y,s.d)
r=B.eN(s,0,B.ir(9,"count",y.S),B.Z(s).c).eT(0)
x=x.gabU()
s=v.h(0,600)
s.toString
q=y.p
s=B.a([B.S(x,d,d,d,d,B.ah(s,13,C.i,1.4,d),d,d,d),C.ap],q)
for(p=0;p<r.length;p=o){x=B.a([],q)
for(o=p+3,n=p;n<o;++n){m=B.a([],q)
if(n>p)m.push(C.ih)
if(n>=r.length)l=C.k1
else{l=w.cR(r[n].a)
l=B.a([B.S(l,d,d,d,d,B.ca().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,C.T,15,C.A,$.ao?1.5499999999999998:1.4,d),d,d,d),B.bH(d,d,C.q,a0,d,d,d,1.2,d,d,d,d,d),C.cz],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.u)(k),++i){h=k[i]
g=w.cR(h.a)
g=B.S(g,d,d,d,d,B.ca().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,C.T,13,C.i,$.ao?1.5499999999999998:1.4,d),d,d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.b3(B.a([g,B.S(f,d,d,d,d,B.ca().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.T,13,C.i,$.ao?1.5499999999999998:1.4,d),d,d,d)],q),C.o,C.e8,C.j,0))}l=B.aD(l,C.ar,C.h,C.j)}m.push(new B.di(1,C.aT,l,d))
C.c.N(x,m)}s.push(new B.di(1,C.aT,B.b3(x,C.H,C.h,C.j,0),d))}return B.aD(s,C.o,C.h,C.j)}}
A.Vu.prototype={
G(d){var x,w,v,u,t,s=null,r=y.H.a(B.N(d).c.h(0,B.aj(y.x))),q=r.c.h(0,500)
q.toString
q=new A.amf(q)
x=y.p
w=B.a([],x)
v=this.c
if(v!=null){u=q.$0()
t=r.d.h(0,500)
t.toString
C.c.N(w,B.a([B.b3(B.a([u,new B.aP(C.ld,B.S(v,s,s,s,s,B.cs(17,1.35,t),s,s,s),s),q.$0()],x),C.o,C.h,C.j,0),C.ap],x))}w.push(B.bj(B.ev(new A.ame(this)),1,s))
return new B.aP(D.Vn,new A.a02(B.aD(w,C.ar,C.h,C.j),D.Vo,s),s)}}
A.Vt.prototype={
je(a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=y.H.a(B.N(a8).c.h(0,B.aj(y.x)))
a7.toString
x=B.b7(a8,C.O,y.J)
x.toString
w=new B.cZ(x)
v=$.ao
u=a7.d.h(0,500)
u.toString
t=a7.b.h(0,950)
t.toString
s=this.e
r=s.y
q=s.c
p=new A.amc(r)
o=p.$1(C.x)
n=B.Cz(o.a,p.$1(C.M).a)
p=r.a.b
m=C.c.bd(C.u,p)
l=v?x.gqN()+" (\u0935\u093f.\u0938\u0902.)":x.gqN()+" (BS)"
k=B.em(q,!0)
j=v?x.gqN()+" (\u0908.\u0938\u0902.)":x.gqN()+" (AD)"
i=B.em(q,!1)
h=x.gCX()
g=B.j_(q,v)
f=x.gCu()
s=s.gCt()
e=x.gHi()
p=w.dR(0,p)
d=x.gC9()
a0=w.dR(0,o.b)
a1=x.gkM()
a2=w.hR(o.d)
a3=x.guD()
a4=B.n(new A.amb(v).$1(o.e))
a5=x.gCY()
a6=n.a==="Shukla"?x.gpA():x.gpz()
return B.ev(new A.ama(this,B.a([new B.h(l,k),new B.h(j,i),new B.h(h,g),new B.h(f,s),new B.h(e,p),new B.h(d,a0),new B.h(a1,a2+" \xb7 "+a3+" "+a4),new B.h(a5,a6+" "+w.rt(n.c))],y.h),new A.am9(u,a7,t),a9,m,r,u,x,t))}}
A.a_I.prototype={
gn8(){var x=this.e
return x===$?this.e=new B.cZ(this.c):x},
gbD(){var x=this.f
return x===$?this.f=this.a.y:x},
gjz(){var x,w=this,v=w.r
if(v===$){x=B.bde(w.gbD(),w.a.d,new B.an(Date.now(),0,!1).eI())
w.r!==$&&B.a4()
w.r=x
v=x}return v},
gIk(){var x,w,v,u,t,s=this,r=s.w
if(r===$){x=B.n7(s.gjz(),s.a,!1)
w=x.gWg()
v=x.gSF()
u=x.gol()
t=x.gaaw()
s.w!==$&&B.a4()
r=s.w=new B.af0([t,v,w,u])}return r},
OR(d){var x=this.d.h(0,d)
if(x==null)x=null
else x=J.cU(x,this.x?1:0)
B.cN(x)
return x==null?"":x},
aJz(d){return C.b.af(C.b.q(d,360)/30)},
a26(d){var x=C.b.af(d*60),w=""+C.d.b5(x,60)+"\xb0"+C.e.hw(C.d.k(C.d.q(x,60)),2,"0")+"'"
return this.x?B.b5(w):w},
a5j(d,e){return new B.Y(B.a([d,e],y.X),new A.avA(this),y.A).b6(0," \u2013 ")},
gaNc(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.y
if(h===$){x=j.c
w=x.gRM()
v=j.at6()
u=x.gAp()
t=j.aGV()
x=x.gahi()
s=y.p
r=B.a([],s)
for(q=j.x,p=j.a,o=0;o<9;++o){n=C.ai[o]
m=j.gn8().cR(n)
l=B.n7(j.gjz(),p,!1).aWe(n)
l=q?l.b:l.a
C.c.N(r,B.a([new A.kV(m,i),new A.k1(l,i,i)],s))}k=B.a([new B.h(w,v),new B.h(u,t),new B.h(x,new A.oD(r,i))],y.I)
j.y!==$&&B.a4()
j.y=k
h=k}return h},
gaNE(){var x,w,v,u,t,s=this,r=s.z
if(r===$){x=B.a([],y.I)
for(w=s.gayk(),v=J.d2(w),w=[v.ig(w,9),v.jA(w,9)],v=s.c,u=0;u<2;++u){t=w[u]
x.push(new B.h(v.gT6(),new A.a9A(t.eT(0),null)))}s.z!==$&&B.a4()
s.z=x
r=x}return r},
gaPE(){var x,w=this,v=w.as
if(v===$){x=new A.avH(w).$0()
w.as!==$&&B.a4()
w.as=x
v=x}return v},
at6(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gbD(),g=h.aA(C.x).b,f=g.d,e=C.c.bd(C.cY,f),d=g.b,a0=C.c.bd(C.u,d),a1=j.a,a2=B.rm(a1).a,a3=Math.abs(C.d.b5(a2,6e7)),a4=B.br5(j.gjz(),a1),a5=new A.avt(j),a6=y.E,a7=B.a([],a6),a8=j.c,a9=a8.gCu(),b0=a8.gUK(),b1=C.b.ar(a1.r,4),b2=j.x
if(b2)b1=B.b5(b1)
x=a8.gUT()
w=C.b.ar(a1.w,4)
if(b2)w=B.b5(w)
v=a8.gaiz()
a2=a2<0?"-":"+"
a2="UTC"+a2+C.d.b5(a3,60)+":"+C.e.hw(C.d.k(C.d.q(a3,60)),2,"0")
if(b2)a2=B.b5(a2)
u=a8.goX()
t=j.gn8()
h=t.dR(0,h.a.b)
s=a8.guM()
r=t.dR(0,d)
q=a8.grV()
d=C.U.h(0,C.c.bd(C.u,d))
d.toString
d=t.cR(d)
p=a8.gkM()
o=t.hR(f)
n=a8.guD()
m=g.e
l=""+m
b2=b2?B.b5(l):l
a1=[new B.h(a9,a1.e),new B.h(b0,b1),new B.h(x,w),new B.h(v,a2),new B.h(u,h),new B.h(s,r),new B.h(q,d),new B.h(p,o+" \xb7 "+n+" "+b2),new B.h(a8.gM0(),t.cR(C.c4[C.d.q(C.c.bd(C.cY,f),9)])),new B.h(a8.gAm(),C.mn[e][m-1]),new B.h(a8.gDb(),t.Xo(C.qC[e])),new B.h(a8.gJB(),t.afS(C.qu[e])),new B.h(a8.gL0(),t.aky(C.qI[e])),new B.h(a8.gUz(),t.ajq(C.qo[a0])),new B.h(a8.gWY(),t.WX(C.d.q(B.LF(a1.c),7)))]
t=y.s
k=0
for(;k<15;++k){h=a1[k]
a7.push(B.a([h.a,h.b],t))}h=a4.a
return new A.oD(B.a([new A.nb(i,a7,i,i),new A.kV(a8.gT8(),i),new A.nb(i,B.a([B.a([a8.gJs(),a5.$1(h[1])],t),B.a([a8.gJt(),a5.$1(h[2])],t),B.a([a8.gur(),a5.$1(h[0])],t),B.a([a8.gDs(),a5.$1(h[4])],t)],a6),i,i),new A.k1(j.OR(h[3]),i,i)],y.p),i)},
aGV(){var x,w,v,u=this,t=null,s=new A.avC(u),r=u.gbD(),q=r.a,p=q.b,o=C.c.bd(C.u,p),n=C.b.af(C.b.q(r.aA(C.x).b.a,360)/30),m=u.c,l=B.a([m.gAH(),m.gHE(),m.gSb(),m.grV(),m.gkM(),m.gM0(),m.gr9()],y.s)
q=B.a([s.$3(m.goX(),q,1)],y.E)
for(x=0;x<9;++x){w=C.ai[x]
q.push(s.$3(u.gn8().cR(w),r.aA(w).b,r.aA(w).c))}r=u.gn8()
v=y.p
q=B.a([new A.nb(l,q,D.cXF,t),new A.k1(new B.dc(new B.al(C.ai,new A.avB(u),y.j),r.gY4(),y.cF).b6(0,", "),m.gaii(),t)],v)
l=u.d
if(l.gcI(l))C.c.N(q,B.a([new A.kV(m.goX()+": "+r.dR(0,p),t),new A.k1(u.OR("t_lagna"+o),t,t),new A.kV(m.guM()+": "+r.dR(0,C.u[n]),t),new A.k1(u.OR("t_moon"+n),t,t)],v))
return new A.oD(q,t)},
gayk(){var x,w=this,v=w.at
if(v===$){x=new A.avv(w).$0()
w.at!==$&&B.a4()
w.at=x
v=x}return v},
aK3(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.gbD(),m=B.V8(n),l=new A.avD(p),k=new A.avF(p),j=p.c,i=j.gLS(),h=y.s,g=B.a([j.gAH(),j.gRH(),j.gRC(),j.gRE(),j.gRF(),j.gRD(),j.gKG()],h),f=y.E,e=B.a([],f)
for(x=p.gIk().a[0].gh_(),x=x.gR(x);x.n();){w=x.gI()
v=w.a
u=w.b
w=B.a([p.gn8().cR(v)],h)
for(t=u.a,t=[t[4],t[0],t[2],t[3],t[1],t[5]],s=0;s<6;++s)w.push(k.$1(t[s]))
e.push(w)}x=j.gLT()
w=j.gRw()
h=B.a([j.gr9()],h)
for(t=p.x,r=1;r<=12;++r){q=""+r
h.push(t?B.b5(q):q)}h.push(j.gKG())
f=B.a([],f)
for(s=0;s<7;++s){v=C.cw[s]
f.push(l.$2(p.gn8().cR(v),B.alj(v,n)))}f.push(l.$2(j.gKG(),m))
return new A.oD(B.a([new A.kV(i,o),new A.nb(g,e,D.dH8,o),new A.k1(x,o,o),new A.kV(w,o),new A.nb(h,f,D.bUr,o)],y.p),o)},
aD_(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new A.avz(k),h=new A.avy(k),g=k.gbD(),f=B.avq(g,k.a.c),e=k.gn8()
f=new B.Y(f,e.gY4(),B.Z(f).i("Y<1,d>")).b6(0,", ")
x=k.c
w=x.gUE()
v=x.gUF()
u=h.$1(x.gAH())
t=y.E
s=B.a([],t)
for(r=0;r<9;++r){q=C.ai[r]
s.push(i.$2(e.cR(q),g.aA(q).b.a))}g=x.gUD()
x=h.$1(x.gr9())
t=B.a([],t)
for(e=B.fj(k.gIk().a[1],0,y.i),p=J.b_(e.a),e=e.b,o=new B.eu(p,e),n=k.x;o.n();){m=o.c
m=m>=0?new B.h(e+m,p.gI()):B.a2(B.bU())
l=""+(m.a+1)
if(n)l=B.b5(l)
t.push(i.$2(l,m.b))}return new A.oD(B.a([new A.k1(f,w,j),new A.kV(v,j),new A.nb(u,s,D.xJ,j),new A.kV(g,j),new A.nb(x,t,D.xJ,j)],y.p),j)},
aMc(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gbD(),g=B.beT(h,j.a.d,3,1),f=B.eN(g,0,B.ir(24,"count",y.S),B.Z(g).c).eT(0)
h=B.beS(h)
g=new A.avG()
x=y.p
w=B.a([],x)
for(v=B.Z(f),u=v.c,v=v.i("fa<1>"),t=y.s,s=y.E,r=0;r<f.length;r+=8){q=B.a([],x)
if(r>0)q.push(C.ih)
p=B.a([],s)
for(o=new B.fa(f,r,i,v),o.oD(f,r,i,u),o=o.ig(0,8),n=o.$ti,o=new B.bv(o,o.gC(0),n.i("bv<az.E>")),n=n.i("az.E");o.n();){m=o.d
if(m==null)m=n.a(m)
l=j.gn8()
k=m.d
k.toString
p.push(B.a([l.L_(k),j.a5j(m.b,m.c)],t))}q.push(new B.di(1,C.aT,new A.nb(i,p,D.atR,i),i))
C.c.N(w,q)}v=j.c
x=B.a([B.b3(w,C.H,C.h,C.j,0),new A.kV(v.gKA(),i)],x)
if(!new B.al(h,g,B.Z(h).i("al<1>")).gR(0).n())x.push(new A.k1(v.gXm(),i,i))
for(h=C.c.gR(h),g=new B.io(h,g);g.n();){w=h.gI().a
x.push(new A.k1(B.bsd(v,w),B.bsf(v,w),i))}return new A.oD(x,i)}}
A.oD.prototype={
G(d){return B.ev(new A.aRp(this))}}
A.kV.prototype={
G(d){var x=null,w=y.H.a(B.N(d).c.h(0,B.aj(y.x))).d.h(0,500)
w.toString
return new B.aP(D.Ve,B.S(this.c,x,x,x,x,B.ah(w,15,C.A,1.4,x),x,x,x),x)}}
A.k1.prototype={
G(d){var x,w,v,u,t=null,s=this.c
if(s.length===0)return C.k1
x=y.H.a(B.N(d).c.h(0,B.aj(y.x)))
x.toString
w=B.a([],y.R)
v=this.d
if(v!=null){u=x.b.h(0,950)
u.toString
w.push(B.dy(t,t,t,t,t,t,t,t,t,B.ah(u,13,C.i,1.4,t).abu(C.cb),v+": "))}w.push(B.dy(t,t,t,t,t,t,t,t,t,t,s))
s=B.dy(w,t,t,t,t,t,t,t,t,t,t)
x=x.b.h(0,700)
x.toString
return new B.aP(C.vI,B.a5A(s,t,t,B.ah(x,13,C.i,1.4,t),t),t)}}
A.nb.prototype={
G(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=y.H.a(B.N(d).c.h(0,B.aj(y.x)))
m.toString
x=new A.b2G(m)
w=y.S
v=B.r(w,y.bA)
u=this.e
w=B.fj(u==null?C.hH:u,0,w)
u=J.b_(w.a)
w=w.b
t=new B.eu(u,w)
while(t.n()){s=t.c
s=s>=0?new B.h(w+s,u.gI()):B.a2(B.bU())
v.m(0,s.a,new B.mj(s.b))}w=B.a([],y.aY)
u=this.c
if(u!=null){t=m.d.h(0,500)
t.toString
w.push(x.$2(u,B.ah(t,13,C.i,1.4,n)))}for(u=B.fj(this.d,0,y.bF),t=J.b_(u.a),u=u.b,s=new B.eu(t,u),r=m.b,m=m.a;s.n();){q=s.c
q=q>=0?new B.h(u+q,t.gI()):B.a2(B.bU())
p=r.h(0,700)
p.toString
p=B.ca().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(p,C.T,13,C.i,$.ao?1.5499999999999998:1.4,n)
o=(q.a&1)===0?m.h(0,200).be(0.45):n
w.push(x.$3(q.b,p,o))}return B.bew(n,w,v,C.O1)}}
A.a9A.prototype={
G(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=y.p,j=B.a([],k)
for(x=this.c,w=B.Z(x),v=w.c,w=w.i("fa<1>"),u=y.x,t=y.H,s=0;s<x.length;s+=3){r=B.a([],k)
for(q=new B.fa(x,s,l,w),q.oD(x,s,l,v),q=q.ig(0,3),p=q.$ti,q=new B.bv(q,q.gC(0),p.i("bv<az.E>")),p=p.i("az.E");q.n();){o=q.d
if(o==null)o=p.a(o)
n=o.a
m=o.b
o=t.a(B.N(d).c.h(0,B.aj(u))).d.h(0,500)
o.toString
r.push(new B.di(1,C.aT,new B.aP(C.lf,B.aD(B.a([B.S(n,l,l,l,l,B.ca().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(o,C.T,13,C.i,$.ao?1.5499999999999998:1.4,l),C.bf,l,l),C.cz,new B.p1(1,new B.kn(C.kw,C.K,new B.aU(320,320,m,l),l),l)],k),C.o,C.eQ,C.j),l),l))}j.push(new B.di(1,C.aT,B.b3(r,C.o,C.h,C.j,0),l))}return B.aD(j,C.o,C.h,C.j)}}
A.a02.prototype={
G(d){var x,w,v=this,u=null,t=y.H.a(B.N(d).c.h(0,B.aj(y.x)))
t.toString
if(B.N(d).ax.a===C.al)return B.bH(u,v.c,C.q,u,u,B.m7(t),u,u,u,v.d,u,u,u)
x=t.d.h(0,500)
x.toString
w=t.c.h(0,500)
w.toString
t=t.a.h(0,100).be(0.7)
return B.f4(new B.aP(v.d,v.c,u),u,u,new A.abH(x,w,t,u),C.Q)}}
A.abH.prototype={
b4(d,e){var x,w,v,u,t=this,s=0+e.a,r=0+e.b,q=new B.w(0,0,s,r),p=t.d
if(p!=null){$.a0()
x=B.aI()
x.r=p.gu()
d.eZ(q,x)}$.a0()
w=B.aI()
w.b=C.b9
w.c=1.8
p=t.b
w.r=p.gu()
v=B.aI()
v.b=C.b9
v.c=0.7
v.r=p.gu()
d.eZ(q.dC(-0.9),w)
d.eZ(q.dC(-4.5),v)
p=q.dC(-6.5)
x=B.aI()
x.b=C.b9
x.c=0.5
x.r=t.c.be(0.7).gu()
d.eZ(p,x)
for(s=[new B.i(0,0).Z(0,D.k9A),new B.i(s,0).Z(0,D.k9q),new B.i(0,r).Z(0,D.k9f),new B.i(s,r).Z(0,D.k9u)],u=0;u<4;++u)t.aGP(d,s[u])},
aGP(d,e){var x,w,v,u,t,s,r
$.a0()
x=B.aI()
x.r=this.b.gu()
for(w=d.a,v=e.a,u=e.b,t=0;t<4;++t){J.aQ(w.save())
w.translate(v,u)
w.rotate((t*3.141592653589793/2+0.7853981633974483)*180/3.141592653589793,0,0)
s=B.oe(D.k96,7,3.6)
r=x.cQ()
w.drawOval(B.cY(s),r)
r.delete()
w.restore()}$.a0()
w=B.aI()
v=this.d
w.r=(v==null?C.dW:v).gu()
d.jk(e,2.6,w)
w=B.aI()
w.r=this.c.gu()
d.jk(e,1.6,w)},
er(d){return!d.b.j(0,this.b)||!d.c.j(0,this.c)||!J.f(d.d,this.d)}}
A.a2z.prototype={
T(d){return 4278190080},
k(d){return B.x(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.a3(e)!==B.x(this))return!1
return e instanceof A.a2z},
gv(d){return this.T(0)}}
A.a2G.prototype={
L(){return"PdfPageMode."+this.b}}
A.aB4.prototype={
as0(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bw8()
r.e!==$&&B.aJ()
p=r.e=new A.a2I(p,new A.aB6(r),!1,i)
x=B.a([],y.f)
w=y.N
v=y.K
u=A.xb(B.am(["/Type",D.kaU],w,v),v)
t=r.b++
s=y.s
u=new A.a2F(x,r,t,0,u,p,B.a([],s),q,q,0)
t=r.c
t.E(0,u)
v=A.xb(B.am(["/Type",D.kaZ],w,v),v)
x=r.b++
p=new A.a2y(u,f,r,x,0,v,p,B.a([],s),q,q,0)
t.E(0,p)
r.d!==$&&B.aJ()
r.d=p},
gaQd(){var x,w,v,u=this.as
if(u==null){x=$.bh2()
u=new B.ct(new B.an(Date.now(),0,!1).xT())
w=J.jE(32,y.S)
for(v=0;v<32;++v)w[v]=x.xn(256)
u=this.as=new Uint8Array(B.cH(C.uG.f6(u.Z(u,w)).a))}return u},
R6(d,e){return this.aM9(d,!1)},
aM9(d,e){var x=0,w=B.B(y.o),v=this,u,t,s,r,q,p,o,n,m
var $async$R6=B.C(function(f,g){if(f===1)return B.y(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.Lj(null,y.K)
n=B.aR(y.a)
m=B.a([],y.s)
for(u=v.c.gR(0),t=new B.io(u,new A.aB5()),s=o.a;t.n();){r=u.gI()
r.rm()
if(r instanceof A.a2E)s.m(0,"/Info",new A.eK(r.a,r.b))
n.E(0,r)}q=new A.tK(v.gaQd(),D.kb6,!1)
s.m(0,"/ID",A.a2x(B.a([q,q],y.e),y.aI))
u=v.d
u===$&&B.b()
new A.a2M(o,n,p,m,null,null,0).mr(u,d)
return B.z(null,w)}})
return B.A($async$R6,w)},
Lz(d){return this.alN(!1)},
alN(d){var x=0,w=B.B(y.D),v,u=this
var $async$Lz=B.C(function(e,f){if(e===1)return B.y(f,w)
for(;;)switch(x){case 0:v=A.baM(new A.aB7(u,!1),y.D)
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$Lz,w)}}
A.kH.prototype={
ia(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.dD(B.bd(f,32,!1,y.S))
f+=2}e.dD(new B.ct("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.es(1)
s=e.a
r=e.b++
s.$flags&2&&B.G(s)
s[r]=10
if(!(t instanceof A.cB)&&!(t instanceof A.kH)){s=B.bd(f,32,!1,v)
e.es(f)
C.v.pV(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.e8||t instanceof A.tK||t instanceof A.kH||t instanceof A.cB)
else s=!1
if(s){e.es(1)
s=e.a
r=e.b++
s.$flags&2&&B.G(s)
s[r]=32}}t.ia(d,e,f)}if(w)e.kO(10)}if(f!=null)e.dD(B.bd(f-2,32,!1,y.S))
e.dD(new B.ct("]"))},
aje(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.avX(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.u)(u),++v)x.m(0,u[v],!0)
C.c.W(u)
C.c.N(u,new B.b9(x,B.l(x).i("b9<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.kH)return this.a===e.a
return!1},
gv(d){return B.fV(this.a)}}
A.V5.prototype={
f6(d){var x,w,v,u,t,s=d.length,r=C.d.b5(s+3,4),q=new Uint8Array(r*5+2)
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
A.c6.prototype={
k(d){var x=null,w=new A.CC(new Uint8Array(65536))
this.ia(new A.ew(0,0,this,D.kb5,B.a([],y.s),x,x,0,y.a),w,x)
return B.qA(C.v.dM(w.a,0,w.b),0,x)}}
A.xa.prototype={
ia(d,e,f){e.dD(new B.ct("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.xa)return!0
return!1},
gv(d){return 218159}}
A.a2A.prototype={}
A.cB.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
ia(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.dD(B.bd(f,32,!1,y.S))
e.dD(D.aRG)
w.b=0
w.c=1
if(x){e.kO(10)
w.a=f+2
x=this.a
w.b=new B.b9(x,B.l(x).i("b9<1>")).kB(0,0,new A.aB2())}this.a.aR(0,new A.aB3(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.dD(B.bd(f,32,!1,y.S))}e.dD(D.aRX)},
an(d){return this.a.an(d)},
bX(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dY(x,x.r,x.e),v=this.a;w.n();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.kH&&s instanceof A.kH){C.c.N(s.a,t.a)
s.aje()}else if(t instanceof A.cB&&s instanceof A.cB)s.bX(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cB)return this.a===e.a
return!1},
gv(d){return B.fV(this.a)}}
A.Lk.prototype={
ia(d,e,f){var x,w,v=this,u="/Filter",t=A.Lj(v.a,y.K),s=t.a
if(s.an(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.cH(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,D.kaS)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.V5().f6(x)
s.m(0,u,D.kaR)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.fU(x.length))
t.ia(d,e,f)
if(f!=null)e.kO(10)
e.dD(new B.ct("stream\n"))
e.dD(x)
e.dD(new B.ct("\nendstream"))}}
A.eK.prototype={
ia(d,e,f){e.dD(new B.ct(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.eK)return this.a===e.a&&this.b===e.b
return!1},
gv(d){return C.d.gv(this.a)+C.d.gv(this.b)}}
A.e8.prototype={
ia(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.dD(new B.ct(s))
return}u=B.a([],y.t)
for(s=new B.ct(s),r=y.V,s=new B.bv(s,s.gC(0),r.i("bv<by.E>")),r=r.i("by.E");s.n();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
C.c.N(u,new B.ct(C.e.hw(C.d.lG(v,16),2,"0")))}else u.push(v)}e.dD(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.e8)return this.a===e.a
return!1},
gv(d){return C.e.gv(this.a)}}
A.fU.prototype={
ia(d,e,f){A.bm0(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.fU)return this.a===e.a
return!1},
gv(d){return C.b.gv(this.a)}}
A.jO.prototype={
ia(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.es(1)
v=e.a
u=e.b++
v.$flags&2&&B.G(v)
v[u]=32}A.bm0(e,x[w])}},
mr(d,e){return this.ia(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.jO)return this.a===e.a
return!1},
gv(d){return B.fV(this.a)}}
A.a2L.prototype={
L(){return"PdfVersion."+this.b}}
A.a2I.prototype={}
A.ew.prototype={
aVN(d){var x=d.b
d.dD(new B.ct(""+this.a+" "+this.b+" obj\n"))
this.D9(d)
d.dD(new B.ct("endobj\n"))
return x},
D9(d){this.c.ia(this,d,null)
d.kO(10)}}
A.adF.prototype={}
A.CC.prototype={
es(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
C.v.pV(w,0,v)
this.a=w},
kO(d){var x,w
this.es(1)
x=this.a
w=this.b++
x.$flags&2&&B.G(x)
x[w]=d},
dD(d){var x=this,w=J.bg(d)
x.es(w.gC(d))
C.v.pV(x.a,x.b,d)
x.b=x.b+w.gC(d)},
aWt(d){var x,w,v,u,t,s=this
if(d.length===0)s.kO(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.ct("% "+u+"\n")
s.es(t.gC(0))
C.v.pV(s.a,s.b,t)
s.b=s.b+t.gC(0)}}}}
A.a2J.prototype={
L(){return"PdfStringFormat."+this.b}}
A.tK.prototype={
aHd(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.es(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.es(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=110
break
case 13:d.es(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.es(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=114
break
case 9:d.es(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.es(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=116
break
case 8:d.es(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.es(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=98
break
case 12:d.es(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.es(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=102
break
case 40:d.es(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.es(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=40
break
case 41:d.es(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.es(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=41
break
case 92:d.es(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.es(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=92
break
default:d.es(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=v}}},
a5J(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.kO(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.es(1)
t=d.a
s=d.b++
t.$flags&2&&B.G(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.es(1)
t=d.a
s=d.b++
t.$flags&2&&B.G(t)
t[s]=u}d.kO(62)
break
case 1:d.kO(40)
this.aHd(d,e)
d.kO(41)
break}},
ia(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a5J(e,x.a)
x.a5J(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.tK)return this.a===e.a
return!1},
gv(d){return B.fV(this.a)}}
A.Li.prototype={
L(){return"PdfCrossRefEntryType."+this.b}}
A.lq.prototype={
auG(d,e,f){var x,w,v={}
v.a=e
x=new A.aBd(v,d)
w=f[0]
x.$2(w,this.e===D.n4?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.lq)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gv(d){return this.c}}
A.a2M.prototype={
a9F(d,e,f){var x,w,v,u,t,s
d.dD(new B.ct(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.u)(f),++w){v=f[w]
u=C.e.hw(C.d.k(v.c),10,"0")
t=C.e.hw(C.d.k(v.b),5,"0")
s=v.e===D.n4?" n ":" f "
s=new B.ct(u+" "+t+s)
d.es(s.gC(0))
C.v.pV(d.a,d.b,s)
d.b=d.b+s.gC(0)
d.es(1)
s=d.a
t=d.b++
s.$flags&2&&B.G(s)
s[t]=10}},
ia(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.dD(new B.ct("%PDF-"+B.n(x)+"\n"))
e.dD(D.chK)
e.aWt("https://github.com/DavBfr/dart_pdf")
w=B.a([],y.d)
for(v=n.b,v=B.cj(v,v.r,B.l(v).c),u=v.$ti.c;v.n();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.ct(""+r+" "+q+" obj\n")
e.es(p.gC(0))
C.v.pV(e.a,e.b,p)
e.b=e.b+p.gC(0)
t.D9(e)
t=new B.ct("endobj\n")
e.es(t.gC(0))
C.v.pV(e.a,e.b,t)
e.b=e.b+t.gC(0)
w.push(new A.lq(s,D.n4,r,q))}n.a.a.m(0,"/Root",new A.eK(d.a,d.b))
switch(m){case 0:o=n.aFI(d,e,w)
break
case 1:o=n.aFH(d,e,w)
break
default:o=null}e.dD(new B.ct("startxref\n"+B.n(o)+"\n%%EOF\n"))},
mr(d,e){return this.ia(d,e,null)},
aFI(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
C.c.ec(f,new A.aBc())
x=Math.max(o.c,C.c.gag(f).a+1)
w=B.a([],y.d)
w.push(D.kb8)
v=e.b
e.dD(new B.ct("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.u)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a9F(e,t,w)
C.c.W(w)
t=p}w.push(q)}o.a9F(e,t,w)
e.dD(new B.ct("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.fU(x))
u.ia(d,e,null)
e.kO(10)
return v},
aFH(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
C.c.ec(f,new A.aBa())
x=Math.max(this.c,C.c.gag(f).a+1)
w=x+1
f.push(new A.lq(i,D.n4,x,0))
v=this.a.a
v.m(0,"/Type",D.kaX)
v.m(0,"/Size",new A.fU(w))
u=y.t
t=B.a([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.u)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.bdZ(t))
n=B.a([1,Math.max(1,C.d.b5(C.d.gaNd(i)+7,8)),1],u)
v.m(0,"/W",A.bdZ(n))
m=C.c.h4(n,new A.aBb())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.u)(f),++p)k=f[p].auG(l,k,n)
j=e.b
new A.ew(x,0,A.blY(!0,J.dq(C.b8.gaH(l)),!1,!1,v),d.d,B.a([],y.s),null,null,0,y.cK).aVN(e)
return j}}
A.adH.prototype={}
A.a2B.prototype={
rm(){var x,w,v
this.E5()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aZ6())}}
A.a2K.prototype={
L(){return"PdfTextRenderingMode."+this.b}}
A.Fh.prototype={}
A.a2C.prototype={
aNP(){this.e.dD(new B.ct("W n "))},
aie(){var x=this.c
if(!x.gY(0)){this.e.dD(new B.ct("Q "))
this.b=x.jY(0)}},
YJ(){var x,w
this.e.dD(new B.ct("q "))
x=this.b
x===$&&B.b()
w=new B.bM(new Float64Array(16))
w.cc(x.a)
this.c.i1(new A.Fh(w))},
aQh(d,e,f,g,h){var x=this.d,w=x.ad3$,v="/I"+d.a
if(!w.an(v))w.m(0,v,d)
w=this.e
w.dD(new B.ct("q "))
switch(d.y2.a){case 0:new A.jO(B.a([g,0,0,h,e,f],y.n)).mr(x,w)
break
case 1:new A.jO(B.a([-g,0,0,h,g+e,f],y.n)).mr(x,w)
break
case 2:new A.jO(B.a([-g,0,0,-h,g+e,h+f],y.n)).mr(x,w)
break
case 3:new A.jO(B.a([g,0,0,-h,e,h+f],y.n)).mr(x,w)
break
case 4:new A.jO(B.a([0,-h,-g,0,g+e,h+f],y.n)).mr(x,w)
break
case 5:new A.jO(B.a([0,-h,g,0,e,h+f],y.n)).mr(x,w)
break
case 6:new A.jO(B.a([0,h,g,0,e,f],y.n)).mr(x,w)
break
case 7:new A.jO(B.a([0,h,-g,0,g+e,f],y.n)).mr(x,w)
break}w.dD(new B.ct(" cm "+v+" Do Q "))
x.Tv$=!0},
aQi(d,e,f,g){var x=this.e
new A.jO(B.a([d,e,f,g],y.d7)).mr(this.d,x)
x.dD(new B.ct(" re "))}}
A.a2y.prototype={
rm(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.E5()
x=i.c.a
x.m(0,"/Version",new A.e8("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.eK(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.eK(w.a,w.b))
x.m(0,"/PageMode",new A.e8(D.jNt[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.b()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.u)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].gaa0().gaYv()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.Lj(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.cu
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.fU((C.b.T((u==null?D.kb2:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a2x(null,y.K)
x.m(0,"/Fields",u)}y.bJ.a(u)
s=y.K
q=A.Lj(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.u)(v),++t){m=v[t]
m.gaa0()
l=m.gaa0()
k=B.am([l.gIE().gJC(),l.gIE().aWJ()],o,s)
n.N(0,k)
j=m.aWJ()
if(!C.c.p(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.xb(B.am(["/Font",q],o,w),w))}}}
A.aB8.prototype={}
A.a2D.prototype={
L(){return"PdfImageOrientation."+this.b}}
A.Ll.prototype={
gdl(){return this.y2.a>=4?this.y1:this.x1},
gbm(){return this.y2.a<4?this.y1:this.x1},
D9(d){this.aok(d)
return}}
A.a2E.prototype={}
A.fz.prototype={
rm(){},
k(d){return B.x(this).k(0)+" "+this.c.k(0)}}
A.CB.prototype={
D9(d){var x=this,w=x.cx
w=A.blY(!0,C.v.dM(w.a,0,w.b),!0,x.cy,x.c.a)
w.ia(x,d,null)
d.kO(10)}}
A.a2H.prototype={
L(){return"PdfPageRotation."+this.b}}
A.Lm.prototype={
rm(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.aq7()
x=q.x.d
x===$&&B.b()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.eK(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.bdZ(B.a([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.u)(x),++t){s=x[t]
if(!u.h(0,s).d.Tv$)s.y=!1}v=B.Z(x).i("al<1>")
x=B.R(new B.al(x,new A.aB9(),v),v.i("o.E"))
r=A.blX(x)
if(w.an(p)){x=w.h(0,p)
x.toString
if(x instanceof A.kH)C.c.ul(r.a,0,new B.d1(x.a,y.ci))
else if(x instanceof A.eK)C.c.i9(r.a,0,x)}r.aje()
x=r.a
v=x.length
if(v===1)w.m(0,p,C.c.ga_(x))
else if(v!==0)w.m(0,p,r)}}
A.QX.prototype={
rm(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.E5()
x=y.K
w=A.Lj(p,x)
if(q.Tv$)w.a.m(0,"/ProcSet",A.a2x(D.hLr,y.bm))
v=q.aQT$
if(v.a!==0)w.a.m(0,"/Font",A.aB0(v))
v=q.aQU$
if(v.a!==0)w.a.m(0,"/Shading",A.aB0(v))
v=q.aQV$
if(v.a!==0)w.a.m(0,"/Pattern",A.aB0(v))
v=q.ad3$
if(v.a!==0)w.a.m(0,"/XObject",A.aB0(v))
v=q.x
if(v.y!=null&&!q.c.a.an("/Group")){q.c.a.m(0,"/Group",A.xb(B.am(["/Type",D.kaW,"/S",D.kb1,"/CS",D.IT,"/I",new A.xa(!1),"/K",new A.xa(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.a([],y.O)
x=A.Lj(p,x)
t=v.b++
s=v.e
s===$&&B.b()
s=new A.a2B(u,v,t,0,x,s,B.a([],y.s),p,p,0)
v.c.E(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.eK(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.an(o)){r=x.h(0,o)
if(r instanceof A.cB){r.bX(w)
return}}x.m(0,o,w)}}}
A.a2F.prototype={
rm(){var x,w
this.E5()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.blX(x))
w.m(0,"/Count",new A.fU(x.length))}}
A.CD.prototype={
as1(d,e,f){this.c.a.m(0,"/Subtype",new A.e8(e))}}
A.Ln.prototype={
k(d){var x=this
return B.x(x).k(0)+" "+B.n(x.a)+"x"+B.n(x.b)+" margins:"+B.n(x.e)+", "+B.n(x.c)+", "+B.n(x.f)+", "+B.n(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.Ln))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gv(d){return C.e.gv(this.k(0))}}
A.hh.prototype={
k(d){return"PdfPoint("+B.n(this.a)+", "+B.n(this.b)+")"}}
A.be0.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.Lo.prototype={
k(d){var x=this
return"PdfRect("+B.n(x.a)+", "+B.n(x.b)+", "+B.n(x.c)+", "+B.n(x.d)+")"},
av(d,e){var x=this
return new A.Lo(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.Vz.prototype={
L(){return"BoxFit."+this.b}}
A.aoU.prototype={
lM(){var x=0,w=B.B(y.D),v,u=this
var $async$lM=B.C(function(d,e){if(d===1)return B.y(e,w)
for(;;)switch(x){case 0:x=3
return B.v(u.G0(!1),$async$lM)
case 3:x=4
return B.v(u.a.Lz(!1),$async$lM)
case 4:v=e
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$lM,w)},
G0(d){return this.aH6(!1)},
aH6(a7){var x=0,w=B.B(y.o),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$G0=B.C(function(a8,a9){if(a8===1)return B.y(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.w,p=y.B,o=y.bv,n=y.ai,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.ar($.aA,m)
j.a=8
j.c=null
x=7
return B.v(j,$async$G0)
case 7:j=k.c
i=A.bBX(j.x,!1,null)
h=i.cx
g=new A.a2C(new B.wK(B.bd(B.bl4(null),null,!1,o),n),j,h)
g.b=new A.Fh(B.dJ())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.ct("0 Tr ")
h.es(j.gC(0))
C.v.pV(h.a,h.b,j)
h.b=h.b+j.gC(0)
j=k.a
f=j.gafA()
h=j.gJA()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.Vy(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.Vy(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.bnq(null,D.R4,D.kki,null,D.kkf,1,null,new A.wc(D.Ov),new A.wc(D.Ow),D.h_r,new A.wc(D.Ox),new A.wc(D.Ou),12,D.Wa,D.Wc,1,!1,0,0,D.kb7,1).aPp(null,null,null,null,null,null)
a2=a1.w
a1.abv(5)
a1.abv(5)
a1.tK(a2*2)
a1.tK(a2*1.5)
a1.tK(a2*1.4)
a1.tK(a2*1.3)
a1.tK(a2*1.2)
a1.tK(a2*1.1)
h=a2*0.8
a1.aP9(h,D.hq)
a1.tK(h)
a3=new A.a5U()
e.toString
h=B.f5(null,null,null,q,p)
d=B.a([a3],s)
a4=new A.AD(e,g,h,r,new A.aW3()).aSQ(d)
a5=k.b.$1(a4)
a6=k.aTF(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.Ln(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gJA()}k.b4(a5,a4)
case 5:u.length===t||(0,B.u)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.z(null,w)}})
return B.A($async$G0,w)}}
A.hN.prototype={
L(){return"Type1Fonts."+this.b}}
A.wc.prototype={
k(d){var x=D.k6h.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.Vy.prototype={
k(d){return"BoxConstraint <0, "+B.n(this.b)+"> <0, "+B.n(this.d)+">"}}
A.api.prototype={
gex(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+C.b.ar(u,1)+")"
return"EdgeInsets("+C.b.ar(u,1)+", "+C.b.ar(v.b,1)+", "+C.b.ar(x,1)+", "+C.b.ar(v.d,1)+")"}}
A.Il.prototype={
Z(d,e){var x=this
return new A.Il(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.al0.prototype={}
A.al_.prototype={
k(d){return A.bwJ(0,0)}}
A.Zf.prototype={}
A.Je.prototype={
K0(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.apG(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.b()
u=new B.bM(new Float64Array(16))
u.cc(v.a)
v=x.a
t=x.b
s=new B.cf(new Float64Array(3))
s.eV(v,t,0)
r=u.k7(s)
s=t+x.d
q=new B.cf(new Float64Array(3))
q.eV(v,s,0)
p=u.k7(q)
x=v+x.c
v=new B.cf(new Float64Array(3))
v.eV(x,t,0)
o=u.k7(v)
v=new B.cf(new Float64Array(3))
v.eV(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.k7(v).a
q=y.n
n=B.a([s[0],x[0],t[0],v[0]],q)
m=B.a([s[1],x[1],t[1],v[1]],q)
C.c.h4(n,D.uj)
C.c.h4(m,D.uj)
C.c.h4(n,C.fZ)
C.c.h4(m,C.fZ)
q=a2.b
x=q.e
v=a3.d
B.w3(v)
l=x.a.get(v)
if(l==null){l=B.r(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,C.rq)
if(x==null){x=q.aNp(a3,null,null)
l.m(0,C.rq,x)}v=a2.a
t=v.c
s=v.d
q=x.gdl()
k=x.gbm()
j=A.bqH(a2.c,new A.hh(q/1,k/1),new A.hh(t,s))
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
w.YJ()
w.aQi(s,v,f,t)
w.aNP()
w.aQh(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gdl()*a0,x.gbm()*a1)
w.aie()}}
A.auq.prototype={
gdl(){return this.d.a>=4?this.c:this.b},
gbm(){return this.d.a<4?this.c:this.b}}
A.aup.prototype={
aNp(d,e,f){if(f==null||f>=this.f.gdl())return A.bm_(d.d,this.f)
return A.bm_(d.d,A.bqU(this.f,null,null,D.dB,!1,null,f))}}
A.aDc.prototype={}
A.Cw.prototype={
L(){return"PageOrientation."+this.b}}
A.a2l.prototype={
gpx(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gWf(){var x=this.a.gafA()
return x},
aTF(d,e,f){var x,w,v,u,t,s,r=this,q=r.gWf()
q.toString
x=f.b
w=x<1/0?x:A.biP(d.b.gdl(),0,x)
x=f.d
v=x<1/0?x:A.biP(d.b.gbm(),0,x)
x=d.b
x=A.bqH(d.c,new A.hh(x.gdl(),x.gbm()),new A.hh(w,v)).b
u=x.a
x=x.b
d.a=new A.Lo(0,0,u,x)
t=r.gpx().a===1/0?u+q.a+q.c:r.gpx().a
s=r.gpx().b===1/0?x+q.b+q.d:r.gpx().b
d.a=new A.Lo(q.a,s-x-q.b,u,x)
return new A.hh(t,s)},
b4(d,e){var x,w,v,u,t=this,s=t.gWf()
s.toString
t.gpx()
s.gex()
t.gpx()
if(t.a.gJA()){s=t.gWf()
s.toString
x=e.b
x.YJ()
w=B.dJ()
w.xP(-1.5707963267948966)
v=s.b
w.dP(-t.gpx().b-s.a+v,-t.gpx().b+t.gpx().a+v-s.c,0,1)
u=w.a
s=x.e
new A.jO(B.a([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).mr(x.d,s)
s.dD(new B.ct(" cm "))
s=x.b
s===$&&B.b()
s.a.eG(w)
d.K0(e)
x.aie()}else d.K0(e)}}
A.aAM.prototype={
gJA(){var x,w=this.b
if(w===D.kaA){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===D.kaB){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
gafA(){var x=this.c
if(this.gJA())return new A.Il(x.d,x.a,x.b,x.c)
else return x}}
A.IP.prototype={
L(){return"FontWeight."+this.b}}
A.IO.prototype={
L(){return"FontStyle."+this.b}}
A.a5E.prototype={
L(){return"TextDecorationStyle."+this.b}}
A.a5D.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a5D))return!1
return this.a===e.a},
gv(d){return C.d.gv(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.a([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+C.c.b6(x,", ")+"])"}}
A.aKw.prototype={
HN(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gIE(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.bnq(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aPp(d,e,f,g,h,i){var x=null
return this.HN(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
abv(d){var x=null
return this.HN(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
tK(d){var x=null
return this.HN(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aP9(d,e){var x=null
return this.HN(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gIE(){var x,w=this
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
return"TextStyle(color:"+x.b.k(0)+" font:"+B.n(x.gIE())+" size:"+B.n(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.n(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.n(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a5U.prototype={}
A.aW3.prototype={}
A.AD.prototype={
aSQ(d){var x,w,v,u=this,t=B.f5(null,null,null,y.w,y.B)
t.N(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.u)(d),++w){v=d[w]
t.m(0,B.x(v),v)}x=u.e
return new A.AD(u.a,u.b,t,u.d,x)}}
A.BH.prototype={}
A.a6s.prototype={
K0(d){}}
var z=a.updateTypes(["t(iz)","~(d,pz)","t(fz<c6>)","j(lq,lq)","D<j>(D<j>{level:j?,windowBits:j})","~(j,By)","iz(iz,iz)","Je(AD)","j(p)","eY(eY,ew<c6>)","eK(ew<c6>)","fU(aV)","bR<d,eK>(d,ew<c6>)"])
A.auf.prototype={
$2(d,e){var x=A.bks(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.aug.prototype={
$2(d,e){var x=e.du()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.auh.prototype={
$2(d,e){var x=A.bks(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.baL.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.Le(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.L7(d)/t:s,n=o-v.e
p=p?u.L2(d)/t:s
x=p-v.f
u=q>=4?u.v1(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:241}
A.auB.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:928}
A.auA.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:929}
A.b9J.prototype={
$1(d){return A.bqQ(d,this.a.a)},
$S:z+0}
A.ba6.prototype={
$1(d){var x=this.a
return d.gdl()!==x.gdl()||d.gbm()!==x.gbm()},
$S:z+0}
A.ban.prototype={
$2(d,e){return e.gdl()*e.gbm()>d.gdl()*d.gbm()?e:d},
$S:z+6}
A.bbx.prototype={
$1(d){return d.gBF()},
$S:z+0}
A.aWg.prototype={
$0(){return this.a.y=!0},
$S:0}
A.aWh.prototype={
$0(){return this.a.y=!1},
$S:0}
A.aWi.prototype={
$0(){var x=this.b,w=this.a.a.d,v=B.fi(x).c
v===$&&B.b()
if(v.m5()){x=B.fi(x).c
x===$&&B.b()
x.kN(null)
x=null}else x=B.fi(x).oq("/chart/"+w,null)
return x},
$S:0}
A.aWj.prototype={
$0(){var x=this.a
return x.y?null:x.w2(this.b)},
$S:0}
A.aWk.prototype={
$2(d,e){var x,w,v=e.b,u=v==null
if(u&&e.c==null)v=C.iK
else{x=this.a
w=x.ghS()
if(u)v=B.r(y.N,y.cf)
v=x.aFN(A.bMB(this.b,w,this.c,v))}return v},
$S:930}
A.baK.prototype={
$1(d){return new A.Je(this.a,D.Q8)},
$S:z+7}
A.bal.prototype={
$2(d,e){return B.N_(B.bB5(new B.uq(B.biw(C.b3),new B.ee(new A.bam(d,e),null),null)),D.kjk)},
$S:931}
A.bam.prototype={
$1(d){var x=null,w=B.N(d).ax,v=w.p2
w=v==null?w.k2:v
return B.eH(!1,C.Y,!0,x,B.hC(new B.aP(C.j3,new A.Vu(this.a,this.b,x),x),!0,x),C.q,w,0,x,x,x,x,x,C.bB)},
$S:932}
A.bak.prototype={
$1(d){var x,w,v,u=B.a([],y.p)
for(x=J.b_(d),w=this.a;x.n();){v=x.gI()
u.push(w.$2(v.a,v.b))}return u},
$S:933}
A.aPP.prototype={
$1(d){return B.em(d.eI().E(0,B.rm(this.a.c)),$.ao)},
$S:106}
A.amf.prototype={
$0(){var x=null
return B.bj(B.bH(x,x,C.q,this.a,x,x,x,0.8,x,x,x,x,x),1,x)},
$S:310}
A.ame.prototype={
$2(d,e){return B.pU(this.a.d,B.b2(d,null,y.bN).w.AP(new B.P(e.b,e.d)))},
$S:284}
A.amb.prototype={
$1(d){var x=""+d
return this.a?B.b5(x):x},
$S:311}
A.amc.prototype={
$1(d){return C.c.kA(this.a.b,new A.amd(d)).b},
$S:934}
A.amd.prototype={
$1(d){return d.a===this.a},
$S:48}
A.am9.prototype={
$1(d){var x=null,w=this.a.be(0.3),v=this.b.b.h(0,600)
v.toString
return B.bH(x,B.b3(B.a([B.bj(B.S(d.a,x,x,x,x,B.ah(v,13,C.i,1.4,x),x,x,x),4,x),B.bj(B.S(d.b,x,x,x,x,B.ah(this.c,15,C.A,1.4,x),x,x,x),5,x)],y.p),C.H,C.h,C.j,0),C.q,x,x,new B.bY(x,x,new B.cD(C.l,C.l,new B.aX(w,0.8,C.y,-1),C.l),x,x,x,C.a0),x,x,x,C.dA,x,x,x)},
$S:935}
A.ama.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e.b>=560,j=C.d.e3(4),i=y.p
if(k){x=B.a([],i)
for(w=m.b,v=B.Z(w).c,u=B.eN(w,0,B.ir(j,"count",y.S),v),t=u.$ti,u=new B.bv(u,u.gC(0),t.i("bv<az.E>")),s=m.c,t=t.i("az.E");u.n();){r=u.d
x.push(s.$1(r==null?t.a(r):r))}x=B.bj(B.aD(x,C.o,C.h,C.j),1,l)
u=B.a([],i)
for(w=B.eN(w,j,l,v),v=w.$ti,w=new B.bv(w,w.gC(0),v.i("bv<az.E>")),v=v.i("az.E");w.n();){r=w.d
u.push(s.$1(r==null?v.a(r):r))}q=B.b3(B.a([x,C.t_,B.bj(B.aD(u,C.o,C.h,C.j),1,l)],i),C.H,C.h,C.j,0)}else{x=B.a([],i)
for(w=m.b,v=m.c,p=0;p<8;++p)x.push(v.$1(w[p]))
q=B.aD(x,C.o,C.h,C.j)}x=k?360:300
w=k?360:300
v=m.e
u=m.f.b
v=m.d.eK($.akD(),y.q)===C.ex?new B.Dz(v,u,!1,l):new B.Cl(v,u,!1,l)
u=m.r
t=B.S("\u0965 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0965",l,l,l,l,B.cs(17,1.35,u),C.bf,l,l)
s=m.w
o=B.S(s.gHm(),l,l,l,l,B.cs(21,1.3,u),C.bf,l,l)
n=m.a.e.b
s=n.length===0?s.grz():n
return B.lC(new B.cK(new B.a5(0,1/0,e.d,1/0),B.aD(B.a([B.aD(B.a([t,C.ap,o,B.S(s,l,l,l,l,B.cs(30,1.25,m.x),C.bf,l,l)],i),C.o,C.h,C.j),new B.aP(D.Vd,B.cd(new B.cK(new B.a5(0,x,0,w),v,l),l,l),l),B.aD(B.a([B.bH(l,l,C.q,u,l,l,l,1.2,l,l,l,l,l),q,C.a8,B.S("\u0965 \u0936\u0941\u092d\u092e\u094d \u0965",l,l,l,l,B.ah(u,15,C.A,1.4,l),C.bf,l,l)],i),C.ar,C.h,C.j)],i),C.ar,C.e8,C.j),l),l,l,C.a4)},
$S:281}
A.avA.prototype={
$1(d){var x=this.a
return B.fy(d.eI().E(0,B.rm(x.a)),x.x)},
$S:106}
A.avH.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=this.a,e=f.a,d=B.Og(f.gbD(),e.d),a0=B.eN(d,0,B.ir(9,"count",y.S),B.Z(d).c).eT(0)
d=B.a([],y.I)
for(x=B.Z(a0),w=x.c,x=x.i("fa<1>"),v=y.p,u=f.c,t=0;t<9;t+=3){s=u.gabV()
r=B.a([],v)
for(q=new B.fa(a0,t,g,x),q.oD(a0,t,g,w),q=q.ig(0,3),p=q.$ti,q=new B.bv(q,q.gC(0),p.i("bv<az.E>")),p=p.i("az.E");q.n();){o=q.d
if(o==null)o=p.a(o)
n=f.gn8().cR(o.a)
m=f.a5j(o.b,o.c)
l=f.gjz()
k=B.n7(l,e,!1).aaT(o,!0)
j=f.x
k=j?k.b:k.a
k=B.a([new A.kV(n+" \xb7 "+m,g),new A.k1(k,g,g)],v)
for(o=B.n7(l,e,!1).aaU(o,!0),n=o.length,i=0;i<o.length;o.length===n||(0,B.u)(o),++i){h=o[i]
m=h.b
m=j?m.b:m.a
l=h.a
k.push(new A.k1(m,j?l.b:l.a,g))}C.c.N(r,k)}d.push(new B.h(s,new A.oD(r,g)))}d.push(new B.h(u.gakr()+" \xb7 "+u.gKA(),f.aMc()))
return d},
$S:314}
A.avt.prototype={
$1(d){var x=this.a.c
return d?x.gTa():x.gT9()},
$S:44}
A.avC.prototype={
$3(d,e,f){var x,w,v,u=this.a,t=u.gn8(),s=e.b,r=t.dR(0,s),q=u.a26(e.c)
s=C.U.h(0,C.c.bd(C.u,s))
s.toString
s=t.cR(s)
x=e.d
w=t.hR(x)
u=u.x
v=""+e.e
if(u)v=B.b5(v)
x=t.cR(C.c4[C.d.q(C.c.bd(C.cY,x),9)])
t=""+f
u=u?B.b5(t):t
return B.a([d,r,q,s,w+" "+v,x,u],y.s)},
$S:937}
A.avB.prototype={
$1(d){return this.a.gIk().a[2].p(0,d)&&d!==C.b_&&d!==C.bz},
$S:9}
A.avv.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this.a,o=new A.avw(p),n=B.r(y.Q,y.bp)
for(x=0;x<9;++x){w=C.ai[x]
n.m(0,w,p.gbD().aA(w).b)}v=new A.avx(p,n)
u=p.gbD().a.a
t=p.c
s=p.x
p=B.a([new B.h(t.gafI(),o.$2(v.$1(C.x),n)),new B.h(t.gZT(),o.$2(v.$1(C.M),n)),new B.h(t.gWr()+" \xb7 "+B.em(new B.an(Date.now(),0,!1),s),o.$2(C.b.af(C.b.q(u,360)/30),p.gIk().a[3]))],y.I)
for(x=0;x<15;++x){r=C.qn[x]
q=s?B.b5(r):r
p.push(new B.h(q+" \xb7 "+B.bg3(t,r),o.$3(B.AV(r,u),n,new A.avu(r))))}return p},
$S:314}
A.avw.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q=B.a([],y.c)
for(x=e.gh_(),x=x.gR(x),w=f==null,v=this.a,u=v.gaJy();x.n();){t=x.gI()
s=t.a
t=t.b
r=w?u:f
q.push(new B.dm(s,t,C.b.q(r.$1(t.a)-d,12)+1))}return v.b===C.ex?new B.Dz(d,q,!0,null):new B.Cl(d,q,!0,null)},
$2(d,e){return this.$3(d,e,null)},
$S:938}
A.avx.prototype={
$1(d){return C.b.af(C.b.q(this.b.h(0,d).a,360)/30)},
$S:238}
A.avu.prototype={
$1(d){return B.AV(this.a,d)},
$S:135}
A.avD.prototype={
$2(d,e){var x,w,v,u=B.a([d],y.s)
for(x=this.a.x,w=1;w<=12;++w){v=e.h(0,w)
v.toString
v=""+v
u.push(x?B.b5(v):v)}v=""+new B.b6(e,B.l(e).i("b6<2>")).kB(0,0,new A.avE())
u.push(x?B.b5(v):v)
return u},
$S:939}
A.avE.prototype={
$2(d,e){return d+e},
$S:57}
A.avF.prototype={
$1(d){var x=C.b.ar(d/60,2)
return this.a.x?B.b5(x):x},
$S:246}
A.avz.prototype={
$2(d,e){var x=B.oz(e),w=this.a,v=w.gn8()
return B.a([d,v.dR(0,x.b)+" "+w.a26(x.c),v.cR(C.c4[C.d.q(C.c.bd(C.cY,x.d),9)]),v.cR(B.avr(e)),v.cR(B.bdz(e))],y.s)},
$S:940}
A.avy.prototype={
$1(d){var x=this.a.c
return B.a([d,x.gUB(),x.gJh(),x.gJi(),x.gJj()],y.s)},
$S:941}
A.avG.prototype={
$1(d){return d.b},
$S:79}
A.aRp.prototype={
$2(d,e){return B.bd1(C.f2,new B.aU(e.b,null,B.aD(this.a.c,C.ar,C.h,C.j),null),C.ev)},
$S:942}
A.b2G.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=B.a([],y.p)
for(x=B.fj(d,0,y.N),w=J.b_(x.a),x=x.b,v=new B.eu(w,x),u=e.b,t=this.a,s=t.d,r=J.rp(u),t=t.b;v.n();){q=v.c
q=q>=0?new B.h(x+q,w.gI()):B.a2(B.bU())
p=q.a===0&&!r.j(u,s.h(0,500))?e.dg(t.h(0,950)):e
n.push(new B.aP(D.VJ,B.S(q.b,o,o,o,o,p,o,o,o),o))}return new B.fD(new B.bY(f,o,o,o,o,o,C.a0),n)},
$2(d,e){return this.$3(d,e,null)},
$S:943}
A.aB6.prototype={
$2(d,e){return d},
$S:z+9}
A.aB5.prototype={
$1(d){return d.y},
$S:z+2}
A.aB7.prototype={
$0(){var x=0,w=B.B(y.D),v,u=this,t
var $async$$0=B.C(function(d,e){if(d===1)return B.y(e,w)
for(;;)switch(x){case 0:t=new A.CC(new Uint8Array(65536))
x=3
return B.v(u.a.R6(t,u.b),$async$$0)
case 3:v=C.v.dM(t.a,0,t.b)
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$$0,w)},
$S:944}
A.aB_.prototype={
$1(d){return new A.eK(d.a,d.b)},
$S:z+10}
A.aAZ.prototype={
$1(d){return new A.fU(d)},
$S:z+11}
A.aB1.prototype={
$2(d,e){return new B.bR(d,new A.eK(e.a,e.b),y.Z)},
$S:z+12}
A.aB2.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:945}
A.aB3.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.dD(B.bd(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.dD(new B.ct(d))
if(v.a!=null)if(e instanceof A.cB||e instanceof A.kH)u.kO(10)
else u.dD(B.bd(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.fU))if(!(e instanceof A.xa))x=e instanceof A.eK
if(x)u.kO(32)}e.ia(w.d,u,v.a)
if(v.a!=null)u.kO(10)},
$S(){return B.l(this.b).i("~(d,cB.T)")}}
A.aBd.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=C.d.DP(e,(d-u-1)*8)
v&2&&B.G(x,9)
x.setUint8(t,s&255);++w.a}},
$S:946}
A.aBc.prototype={
$2(d,e){return C.d.bY(d.a,e.a)},
$S:z+3}
A.aBa.prototype={
$2(d,e){return C.d.bY(d.a,e.a)},
$S:z+3}
A.aBb.prototype={
$2(d,e){return d+e},
$S:57}
A.aB9.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.fz.prototype
x.E5=x.rm
x=A.CB.prototype
x.aok=x.D9
x=A.QX.prototype
x.aq7=x.rm
x=A.a6s.prototype
x.apG=x.K0})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_1u
x(A.a8p.prototype,"gaQr",0,1,null,["$3$level$windowBits","$1"],["acS","pd"],4,0,0)
w(A.a_I.prototype,"gaJy","aJz",8)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.E,[A.aMd,A.aot,A.lR,A.aTm,A.b23,A.a8p,A.auL,A.aAb,A.eg,A.ww,A.Z8,A.pz,A.By,A.aVM,A.al2,A.a_n,A.a_I,A.a2z,A.aB4,A.c6,A.a2A,A.a2I,A.adF,A.CC,A.Fh,A.a2C,A.aB8,A.Ln,A.hh,A.be0,A.Lo,A.aoU,A.wc,A.Vy,A.api,A.al0,A.Zf,A.a6s,A.auq,A.a2l,A.aAM,A.a5D,A.aKw,A.BH,A.aW3,A.AD])
u(A.b4U,A.aMd)
v(B.EN,[A.yL,A.Ha,A.mf,A.i4,A.Bh,A.pA,A.Zt,A.BN,A.Zj,A.a2G,A.a2L,A.a2J,A.Li,A.a2K,A.a2D,A.a2H,A.Vz,A.hN,A.Cw,A.IP,A.IO,A.a5E])
u(A.auK,A.auL)
u(A.aAa,A.aAb)
v(B.o,[A.Ak,A.Al,A.Am,A.An,A.Ao,A.Ap,A.Ar,A.As,A.At,A.Au,A.Av,A.vH,A.iz,A.i8,A.xc,A.xd,A.xe,A.xf,A.xg,A.xh,A.xi,A.xj,A.xk,A.xl,A.xm,A.xn,A.f7])
v(A.vH,[A.anA,A.Wd])
u(A.Ix,A.ww)
v(B.rH,[A.auf,A.aug,A.auh,A.ban,A.aWk,A.bal,A.ame,A.ama,A.avD,A.avE,A.avz,A.aRp,A.aB6,A.aB1,A.aB2,A.aB3,A.aBd,A.aBc,A.aBa,A.aBb])
v(B.kh,[A.baL,A.auB,A.auA,A.b9J,A.ba6,A.bbx,A.baK,A.bam,A.bak,A.aPP,A.amb,A.amc,A.amd,A.am9,A.avA,A.avt,A.avC,A.avB,A.avw,A.avx,A.avu,A.avF,A.avy,A.avG,A.b2G,A.aB5,A.aB_,A.aAZ,A.aB9])
v(A.i8,[A.Ji,A.Jj,A.Jk,A.Jl,A.Jm,A.Jn,A.BA,A.BB,A.BC,A.Jo,A.BD,A.pB])
u(A.tJ,B.AC)
u(A.adG,B.vN)
v(B.rG,[A.aWg,A.aWh,A.aWi,A.aWj,A.amf,A.avH,A.avv,A.aB7])
v(B.ab,[A.aar,A.Vu,A.oD,A.kV,A.k1,A.nb,A.a9A,A.a02])
u(A.Vt,B.i_)
u(A.abH,B.AJ)
v(A.c6,[A.kH,A.xa,A.cB,A.eK,A.e8,A.fU,A.jO,A.tK,A.adH])
u(A.V5,B.cv)
u(A.Lk,A.cB)
u(A.ew,A.adF)
u(A.lq,A.eK)
u(A.a2M,A.adH)
u(A.fz,A.ew)
v(A.fz,[A.a2B,A.a2y,A.CB,A.a2E,A.QX,A.a2F])
u(A.CD,A.CB)
u(A.Ll,A.CD)
u(A.Lm,A.QX)
u(A.Il,A.api)
u(A.al_,A.al0)
u(A.Je,A.a6s)
u(A.aup,A.auq)
u(A.aDc,A.aup)
u(A.a5U,A.BH)
x(A.adF,A.a2A)
x(A.adH,A.a2A)
w(A.QX,A.aB8)})()
B.FS(b.typeUniverse,JSON.parse('{"yL":{"Q":[]},"Ha":{"Q":[]},"mf":{"Q":[]},"Ak":{"cb":[],"o":["aV"],"o.E":"aV"},"Al":{"cb":[],"o":["aV"],"o.E":"aV"},"Am":{"cb":[],"o":["aV"],"o.E":"aV"},"An":{"cb":[],"o":["aV"],"o.E":"aV"},"Ao":{"cb":[],"o":["aV"],"o.E":"aV"},"Ap":{"cb":[],"o":["aV"],"o.E":"aV"},"Ar":{"cb":[],"o":["aV"],"o.E":"aV"},"As":{"cb":[],"o":["aV"],"o.E":"aV"},"At":{"cb":[],"o":["aV"],"o.E":"aV"},"Au":{"cb":[],"o":["aV"],"o.E":"aV"},"Av":{"cb":[],"o":["aV"],"o.E":"aV"},"vH":{"cb":[],"o":["aV"],"o.E":"aV"},"anA":{"cb":[],"o":["aV"],"o.E":"aV"},"Wd":{"cb":[],"o":["aV"],"o.E":"aV"},"i4":{"Q":[]},"Bh":{"Q":[]},"pA":{"Q":[]},"iz":{"o":["c8"],"o.E":"c8"},"Zt":{"Q":[]},"i8":{"o":["c8"]},"Ji":{"i8":[],"o":["c8"],"o.E":"c8"},"Jj":{"i8":[],"o":["c8"],"o.E":"c8"},"Jk":{"i8":[],"o":["c8"],"o.E":"c8"},"Jl":{"i8":[],"o":["c8"],"o.E":"c8"},"Jm":{"i8":[],"o":["c8"],"o.E":"c8"},"Jn":{"i8":[],"o":["c8"],"o.E":"c8"},"BA":{"i8":[],"o":["c8"],"o.E":"c8"},"BB":{"i8":[],"o":["c8"],"o.E":"c8"},"BC":{"i8":[],"o":["c8"],"o.E":"c8"},"Jo":{"i8":[],"o":["c8"],"o.E":"c8"},"BD":{"i8":[],"o":["c8"],"o.E":"c8"},"pB":{"i8":[],"o":["c8"],"o.E":"c8"},"BN":{"Q":[]},"xc":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xd":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xe":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xf":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xg":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xh":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xi":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xj":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xk":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xl":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xm":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"xn":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"f7":{"c8":[],"cb":[],"o":["aV"],"o.E":"aV"},"Zj":{"Q":[]},"a_n":{"bO":[]},"tJ":{"V":[],"c":[]},"adG":{"a1":["tJ"]},"aar":{"ab":[],"c":[]},"Vu":{"ab":[],"c":[]},"Vt":{"i_":[],"V":[],"c":[]},"oD":{"ab":[],"c":[]},"kV":{"ab":[],"c":[]},"k1":{"ab":[],"c":[]},"nb":{"ab":[],"c":[]},"a9A":{"ab":[],"c":[]},"a02":{"ab":[],"c":[]},"abH":{"ak":[]},"a2G":{"Q":[]},"kH":{"c6":[]},"V5":{"cv":["eY","eY"],"cv.S":"eY","cv.T":"eY"},"xa":{"c6":[]},"cB":{"c6":[],"cB.T":"1"},"Lk":{"cB":["c6"],"c6":[],"cB.T":"c6"},"eK":{"c6":[]},"e8":{"c6":[]},"fU":{"c6":[]},"jO":{"c6":[]},"a2L":{"Q":[]},"tK":{"c6":[]},"a2J":{"Q":[]},"lq":{"eK":[],"c6":[]},"Li":{"Q":[]},"a2M":{"c6":[]},"a2B":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"a2K":{"Q":[]},"a2y":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"Ll":{"CD":[],"fz":["cB<c6>"],"ew":["cB<c6>"]},"a2D":{"Q":[]},"a2E":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"fz":{"ew":["1"]},"CB":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"Lm":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"a2H":{"Q":[]},"a2F":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"CD":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"Vz":{"Q":[]},"hN":{"Q":[]},"Cw":{"Q":[]},"IP":{"Q":[]},"IO":{"Q":[]},"a5E":{"Q":[]},"a5U":{"BH":[]},"c8":{"cb":[],"o":["aV"]},"bBR":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"bBT":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"bBZ":{"fz":["cB<c6>"],"ew":["cB<c6>"]},"bC0":{"fz":["cB<c6>"],"ew":["cB<c6>"]}}'))
var y=(function rtii(){var x=B.aa
return{x:x("hU"),J:x("it"),F:x("dO<ck?>"),q:x("f0"),V:x("ct"),G:x("cb"),U:x("bp<i4,j>"),Q:x("a9"),P:x("pz"),r:x("By"),u:x("i8"),W:x("pB"),B:x("BH"),X:x("q<an>"),_:x("q<fO<a1<V>>>"),c:x("q<dm>"),g:x("q<iz>"),T:x("q<BH>"),R:x("q<fw>"),E:x("q<D<d>>"),m:x("q<a2l>"),k:x("q<bBR>"),O:x("q<bQL>"),Y:x("q<fz<c6>>"),f:x("q<Lm>"),e:x("q<tK>"),d:x("q<lq>"),C:x("q<c8>"),h:x("q<+(d,d)>"),I:x("q<+(d,c)>"),a7:x("q<qj>"),s:x("q<d>"),aY:x("q<fD>"),p:x("q<c>"),n:x("q<p>"),t:x("q<j>"),d7:x("q<aV>"),cl:x("bJ<a1<V>>"),ai:x("wK<Fh>"),bF:x("D<d>"),L:x("D<j>"),Z:x("bR<d,eK>"),cg:x("b0<d,@>"),cF:x("dc<a9,d>"),A:x("Y<an,d>"),bN:x("j0"),as:x("bk"),ab:x("kF"),bJ:x("kH<c6>"),K:x("c6"),cu:x("cB<c6>"),v:x("bBT"),bS:x("a2C"),az:x("Ll"),z:x("eK"),bm:x("e8"),ac:x("fU"),a:x("ew<c6>"),cK:x("ew<Lk>"),M:x("fz<c6>"),cC:x("bBZ"),b0:x("bC0"),aI:x("tK"),bG:x("CD"),bq:x("+(j?,j?)"),cU:x("qj"),N:x("d"),bA:x("ye"),w:x("iH"),D:x("eY"),j:x("al<a9>"),ci:x("d1<eK>"),l:x("c"),bp:x("iq"),d4:x("ar<~>"),cB:x("FD"),y:x("t"),i:x("p"),cf:x("@"),S:x("j"),H:x("hU?"),b:x("fU?"),bv:x("Fh?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.Q8=new A.Vz(0,"fill")
D.ui=new A.Ha(0,"littleEndian")
D.ox=new A.Ha(1,"bigEndian")
D.uj=new B.iZ(B.brD(),B.aa("iZ<p>"))
D.kum=new A.al_()
D.R4=new A.a2z()
D.Rp=new A.a8p()
D.oD=new A.mf(0,"rgba")
D.uI=new A.mf(1,"bgra")
D.uJ=new A.mf(2,"abgr")
D.uK=new A.mf(3,"argb")
D.oE=new A.mf(4,"rgb")
D.uL=new A.mf(5,"bgr")
D.uM=new A.mf(6,"grayAlpha")
D.uN=new A.mf(7,"red")
D.V6=new A.Il(0,0,0,0)
D.Vd=new B.ai(0,16,0,16)
D.Ve=new B.ai(0,16,0,4)
D.Vn=new B.ai(12,8,12,0)
D.Vo=new B.ai(14,14,14,10)
D.Vv=new B.ai(16,16,16,96)
D.VJ=new B.ai(4,3,4,3)
D.IV=new A.hh(0,0)
D.W0=new A.Zf(D.IV,D.IV)
D.W8=new A.Zj(2,"both")
D.Wa=new A.IO(0,"normal")
D.hp=new A.IO(1,"italic")
D.Wc=new A.IP(0,"normal")
D.hq=new A.IP(1,"bold")
D.fh=new A.Bh(0,"uint")
D.lt=new A.Bh(1,"int")
D.lu=new A.Bh(2,"float")
D.hr=new A.i4(0,"uint1")
D.hs=new A.i4(1,"uint2")
D.ht=new A.i4(10,"float32")
D.hu=new A.i4(11,"float64")
D.hv=new A.i4(2,"uint4")
D.cs=new A.i4(3,"uint8")
D.j9=new A.i4(4,"uint16")
D.ja=new A.i4(5,"uint32")
D.jb=new A.i4(6,"int8")
D.jc=new A.i4(7,"int16")
D.jd=new A.i4(8,"int32")
D.hw=new A.i4(9,"float16")
D.lw=new A.Zt(2,"sequence")
D.Wt=new B.bG(57857,"MaterialIcons",null,!1)
D.Xf=new B.eG(D.Wt,null,null,null,null)
D.D=new A.pA(0,"none")
D.b5=new A.pA(2,"ascii")
D.aF=new A.pA(3,"short")
D.ct=new A.pA(4,"long")
D.dl=new A.pA(5,"rational")
D.lC=new A.pA(7,"undefined")
D.dB=new A.BN(0,"nearest")
D.XT=new A.BN(1,"linear")
D.XU=new A.BN(3,"average")
D.acd=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.agm=x([252,243,207,63],y.t)
D.akO=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.amf=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.atR=x([3,5],y.t)
D.aRG=x([60,60],y.t)
D.aRX=x([62,62],y.t)
D.aS5=x([63,207,243,252],y.t)
D.xJ=x([3,5,3,3,3],y.t)
D.bjr=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.bG6=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.bUr=x([5,2,2,2,2,2,2,2,2,2,2,2,2,3],y.t)
D.chK=x([37,194,165,194,177,195,171,10],y.t)
D.cqk=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.cBm=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.cXF=x([4,4,3,4,6,4,2],y.t)
D.d2x=x([254,253,251,247,239,223,191,127],y.t)
D.d5g=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.d6m=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.dH8=x([4,3,3,3,3,3,3],y.t)
D.h_r=x([],B.aa("q<wc>"))
D.kb_=new A.e8("/PDF")
D.kb0=new A.e8("/Text")
D.kaT=new A.e8("/ImageB")
D.kaY=new A.e8("/ImageC")
D.hLr=x([D.kb_,D.kb0,D.kaT,D.kaY],B.aa("q<e8>"))
D.dH=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.i1F=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.jNt=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
D.k8Q={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
D.HY=new B.ag(D.k8Q,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.aa("ag<d,j>"))
D.kp9=new A.hN(0,"courier")
D.kpa=new A.hN(1,"courierBold")
D.kpf=new A.hN(2,"courierBoldOblique")
D.kpg=new A.hN(3,"courierOblique")
D.Ou=new A.hN(4,"helvetica")
D.Ov=new A.hN(5,"helveticaBold")
D.Ow=new A.hN(6,"helveticaBoldOblique")
D.Ox=new A.hN(7,"helveticaOblique")
D.kph=new A.hN(8,"times")
D.kpi=new A.hN(9,"timesBold")
D.kpb=new A.hN(10,"timesBoldItalic")
D.kpc=new A.hN(11,"timesItalic")
D.kpd=new A.hN(12,"symbol")
D.kpe=new A.hN(13,"zapfDingbats")
D.k6h=new B.bp([D.kp9,"Courier",D.kpa,"Courier-Bold",D.kpf,"Courier-BoldOblique",D.kpg,"Courier-Oblique",D.Ou,"Helvetica",D.Ov,"Helvetica-Bold",D.Ow,"Helvetica-BoldOblique",D.Ox,"Helvetica-Oblique",D.kph,"Times-Roman",D.kpi,"Times-Bold",D.kpb,"Times-BoldItalic",D.kpc,"Times-Italic",D.kpd,"Symbol",D.kpe,"ZapfDingbats"],B.aa("bp<hN,d>"))
D.Io=new B.bp([D.hr,1,D.hs,3,D.hv,15,D.cs,255,D.j9,65535,D.ja,4294967295,D.jb,127,D.jc,32767,D.jd,2147483647,D.hw,1,D.ht,1,D.hu,1],y.U)
D.k8g=new B.bp([D.hr,1,D.hs,1,D.hv,1,D.cs,1,D.j9,2,D.ja,4,D.jb,1,D.jc,2,D.jd,4,D.hw,2,D.ht,4,D.hu,8],y.U)
D.k96=new B.i(0,-4)
D.k9f=new B.i(4.5,-4.5)
D.k9q=new B.i(-4.5,4.5)
D.k9u=new B.i(-4.5,-4.5)
D.k9A=new B.i(4.5,4.5)
D.kaz=new A.Cw(0,"natural")
D.kaA=new A.Cw(1,"landscape")
D.kaB=new A.Cw(2,"portrait")
D.n4=new A.Li(1,"inUse")
D.IS=new A.a2D(0,"topLeft")
D.IT=new A.e8("/DeviceRGB")
D.kaQ=new A.e8("/Page")
D.kaR=new A.e8("/ASCII85Decode")
D.kaS=new A.e8("/FlateDecode")
D.kaU=new A.e8("/Pages")
D.kaV=new A.e8("/DeviceGray")
D.kaW=new A.e8("/Group")
D.kaX=new A.e8("/XRef")
D.kaZ=new A.e8("/Catalog")
D.kb1=new A.e8("/Transparency")
D.kb2=new A.fU(0)
D.IU=new A.fU(8)
D.kb3=new A.Ln(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.kb4=new A.a2G(0,"none")
D.kuJ=new A.a2H(0,"none")
D.IW=new A.a2L(1,"pdf_1_5")
D.kb5=new A.a2I(null,null,!1,D.IW)
D.kb6=new A.a2J(0,"binary")
D.kb7=new A.a2K(0,"fill")
D.kaP=new A.Li(0,"free")
D.kb8=new A.lq(0,D.kaP,0,65535)
D.Nl=new B.cT([D.hw,D.ht,D.hu],B.aa("cT<i4>"))
D.kjk=new B.P(640,905)
D.kkf=new A.a5E(0,"solid")
D.kki=new A.a5D(0)
D.nU=new A.yL(0,"none")
D.ksS=new A.yL(1,"partial")
D.ksT=new A.yL(2,"full")
D.ka=new A.yL(3,"finish")
D.kuj=new A.b4U(null)})();(function staticFields(){$.nx=B.cc()
$.bqx=null
$.hb=null
$.bk2=B.cc()
$.be_=B.r(y.i,y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bSa","bhf",()=>B.KH(D.acd))
x($,"bS9","bbK",()=>B.KH(D.cBm))
x($,"bS8","bur",()=>B.KH(D.amf))
x($,"bS7","bhe",()=>B.KH(D.i1F))
x($,"bS4","bhd",()=>B.KH(D.bG6))
x($,"bSb","bhg",()=>B.KH(D.cqk))
x($,"bS6","buq",()=>B.a21(D.akO))
x($,"bS5","bup",()=>B.a21(D.bjr))
x($,"bSo","bbM",()=>B.a21(D.d5g))
x($,"bSm","bhi",()=>B.a21(D.d6m))
x($,"bSn","buy",()=>A.bfe($.bbM(),$.bhf(),257,286,15))
x($,"bSl","bux",()=>A.bfe($.bhi(),$.bbK(),0,30,15))
x($,"bSk","buw",()=>A.bfe(null,$.bur(),0,19,7))
x($,"bV9","bhR",()=>{var v=null,u="ISOSpeed"
return B.am([11,A.ac("ProcessingSoftware",D.b5,v),254,A.ac("SubfileType",D.ct,1),255,A.ac("OldSubfileType",D.ct,1),256,A.ac("ImageWidth",D.ct,1),257,A.ac("ImageLength",D.ct,1),258,A.ac("BitsPerSample",D.aF,1),259,A.ac("Compression",D.aF,1),262,A.ac("PhotometricInterpretation",D.aF,1),263,A.ac("Thresholding",D.aF,1),264,A.ac("CellWidth",D.aF,1),265,A.ac("CellLength",D.aF,1),266,A.ac("FillOrder",D.aF,1),269,A.ac("DocumentName",D.b5,v),270,A.ac("ImageDescription",D.b5,v),271,A.ac("Make",D.b5,v),272,A.ac("Model",D.b5,v),273,A.ac("StripOffsets",D.ct,v),274,A.ac("Orientation",D.aF,1),277,A.ac("SamplesPerPixel",D.aF,1),278,A.ac("RowsPerStrip",D.ct,1),279,A.ac("StripByteCounts",D.ct,1),280,A.ac("MinSampleValue",D.aF,1),281,A.ac("MaxSampleValue",D.aF,1),282,A.ac("XResolution",D.dl,1),283,A.ac("YResolution",D.dl,1),284,A.ac("PlanarConfiguration",D.aF,1),285,A.ac("PageName",D.b5,v),286,A.ac("XPosition",D.dl,1),287,A.ac("YPosition",D.dl,1),290,A.ac("GrayResponseUnit",D.aF,1),291,A.ac("GrayResponseCurve",D.D,v),292,A.ac("T4Options",D.D,v),293,A.ac("T6Options",D.D,v),296,A.ac("ResolutionUnit",D.aF,1),297,A.ac("PageNumber",D.aF,2),300,A.ac("ColorResponseUnit",D.D,v),301,A.ac("TransferFunction",D.aF,768),305,A.ac("Software",D.b5,v),306,A.ac("DateTime",D.b5,v),315,A.ac("Artist",D.b5,v),316,A.ac("HostComputer",D.b5,v),317,A.ac("Predictor",D.aF,1),318,A.ac("WhitePoint",D.dl,2),319,A.ac("PrimaryChromaticities",D.dl,6),320,A.ac("ColorMap",D.aF,v),321,A.ac("HalftoneHints",D.aF,2),322,A.ac("TileWidth",D.ct,1),323,A.ac("TileLength",D.ct,1),324,A.ac("TileOffsets",D.ct,v),325,A.ac("TileByteCounts",D.ct,v),326,A.ac("BadFaxLines",D.D,v),327,A.ac("CleanFaxData",D.D,v),328,A.ac("ConsecutiveBadFaxLines",D.D,v),332,A.ac("InkSet",D.D,v),333,A.ac("InkNames",D.D,v),334,A.ac("NumberofInks",D.D,v),336,A.ac("DotRange",D.D,v),337,A.ac("TargetPrinter",D.b5,v),338,A.ac("ExtraSamples",D.aF,v),339,A.ac("SampleFormat",D.aF,1),340,A.ac("SMinSampleValue",D.D,v),341,A.ac("SMaxSampleValue",D.D,v),342,A.ac("TransferRange",D.D,v),343,A.ac("ClipPath",D.D,v),512,A.ac("JPEGProc",D.D,v),513,A.ac("JPEGInterchangeFormat",D.D,v),514,A.ac("JPEGInterchangeFormatLength",D.D,v),529,A.ac("YCbCrCoefficients",D.dl,3),530,A.ac("YCbCrSubSampling",D.aF,1),531,A.ac("YCbCrPositioning",D.aF,1),532,A.ac("ReferenceBlackWhite",D.dl,6),700,A.ac("ApplicationNotes",D.aF,1),18246,A.ac("Rating",D.aF,1),33421,A.ac("CFARepeatPatternDim",D.D,v),33422,A.ac("CFAPattern",D.D,v),33423,A.ac("BatteryLevel",D.D,v),33432,A.ac("Copyright",D.b5,v),33434,A.ac("ExposureTime",D.dl,1),33437,A.ac("FNumber",D.dl,v),33723,A.ac("IPTC-NAA",D.ct,1),34665,A.ac("ExifOffset",D.D,v),34675,A.ac("InterColorProfile",D.D,v),34850,A.ac("ExposureProgram",D.aF,1),34852,A.ac("SpectralSensitivity",D.b5,v),34853,A.ac("GPSOffset",D.D,v),34855,A.ac(u,D.ct,1),34856,A.ac("OECF",D.D,v),34864,A.ac("SensitivityType",D.aF,1),34866,A.ac("RecommendedExposureIndex",D.ct,1),34867,A.ac(u,D.ct,1),36864,A.ac("ExifVersion",D.lC,v),36867,A.ac("DateTimeOriginal",D.b5,v),36868,A.ac("DateTimeDigitized",D.b5,v),36880,A.ac("OffsetTime",D.b5,v),36881,A.ac("OffsetTimeOriginal",D.b5,v),36882,A.ac("OffsetTimeDigitized",D.b5,v),37121,A.ac("ComponentsConfiguration",D.lC,v),37122,A.ac("CompressedBitsPerPixel",D.D,v),37377,A.ac("ShutterSpeedValue",D.D,v),37378,A.ac("ApertureValue",D.D,v),37379,A.ac("BrightnessValue",D.D,v),37380,A.ac("ExposureBiasValue",D.D,v),37381,A.ac("MaxApertureValue",D.D,v),37382,A.ac("SubjectDistance",D.D,v),37383,A.ac("MeteringMode",D.D,v),37384,A.ac("LightSource",D.D,v),37385,A.ac("Flash",D.D,v),37386,A.ac("FocalLength",D.D,v),37396,A.ac("SubjectArea",D.D,v),37500,A.ac("MakerNote",D.lC,v),37510,A.ac("UserComment",D.lC,v),37520,A.ac("SubSecTime",D.D,v),37521,A.ac("SubSecTimeOriginal",D.D,v),37522,A.ac("SubSecTimeDigitized",D.D,v),40091,A.ac("XPTitle",D.D,v),40092,A.ac("XPComment",D.D,v),40093,A.ac("XPAuthor",D.D,v),40094,A.ac("XPKeywords",D.D,v),40095,A.ac("XPSubject",D.D,v),40960,A.ac("FlashPixVersion",D.D,v),40961,A.ac("ColorSpace",D.aF,1),40962,A.ac("ExifImageWidth",D.aF,1),40963,A.ac("ExifImageLength",D.aF,1),40964,A.ac("RelatedSoundFile",D.D,v),40965,A.ac("InteroperabilityOffset",D.D,v),41483,A.ac("FlashEnergy",D.D,v),41484,A.ac("SpatialFrequencyResponse",D.D,v),41486,A.ac("FocalPlaneXResolution",D.D,v),41487,A.ac("FocalPlaneYResolution",D.D,v),41488,A.ac("FocalPlaneResolutionUnit",D.D,v),41492,A.ac("SubjectLocation",D.D,v),41493,A.ac("ExposureIndex",D.D,v),41495,A.ac("SensingMethod",D.D,v),41728,A.ac("FileSource",D.D,v),41729,A.ac("SceneType",D.D,v),41730,A.ac("CVAPattern",D.D,v),41985,A.ac("CustomRendered",D.D,v),41986,A.ac("ExposureMode",D.D,v),41987,A.ac("WhiteBalance",D.D,v),41988,A.ac("DigitalZoomRatio",D.D,v),41989,A.ac("FocalLengthIn35mmFilm",D.D,v),41990,A.ac("SceneCaptureType",D.D,v),41991,A.ac("GainControl",D.D,v),41992,A.ac("Contrast",D.D,v),41993,A.ac("Saturation",D.D,v),41994,A.ac("Sharpness",D.D,v),41995,A.ac("DeviceSettingDescription",D.D,v),41996,A.ac("SubjectDistanceRange",D.D,v),42016,A.ac("ImageUniqueID",D.D,v),42032,A.ac("CameraOwnerName",D.b5,v),42033,A.ac("BodySerialNumber",D.b5,v),42034,A.ac("LensSpecification",D.D,v),42035,A.ac("LensMake",D.b5,v),42036,A.ac("LensModel",D.b5,v),42037,A.ac("LensSerialNumber",D.b5,v),42240,A.ac("Gamma",D.dl,1),50341,A.ac("PrintIM",D.D,v),59932,A.ac("Padding",D.D,v),59933,A.ac("OffsetSchema",D.D,v),65e3,A.ac("OwnerName",D.b5,v),65001,A.ac("SerialNumber",D.b5,v)],y.S,B.aa("Z8"))})
x($,"bSI","bhl",()=>B.azx(1))
x($,"bSJ","buO",()=>A.bEV(C.fA.gaH($.bhl())))
x($,"bQM","bh1",()=>B.bd(4096,null,!1,B.aa("d?")))
w($,"bV5","bw8",()=>D.Rp.gaQr())})()};
(a=>{a["XiT+8XXw6FjQVCrx5SCpXEDZ7eY="]=a.current})($__dart_deferred_initializers__);