((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={aMw:function aMw(){},b5o:function b5o(d){this.a=d},
byO(d,e,f,g,h,i){var x=A.bfy(),w=A.bfy(),v=A.bfy(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aoJ(d,h,x,w,v,u,t,s)
x.aCO(g,e,f,i)
x.avP(D.kd)
return x},
bjX(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
bfy(){return new A.aTI()},
bGf(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bGg(r,s)
v&2&&B.G(d)
d[t]=r}},
bGg(d,e){var x,w=0
do{x=A.k9(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.k9(w,1)},
boX(d){return d<256?$.bhK()[d]:$.bhK()[256+A.k9(d,7)]},
bfL(d,e,f,g,h){return new A.b2r(d,e,f,g,h)},
k9(d,e){if(d>=0)return C.d.DU(d,e)
else return C.d.DU(d,e)+C.d.lf(2,(~e>>>0)+65536&65535)},
yR:function yR(d,e){this.a=d
this.b=e},
aoJ:function aoJ(d,e,f,g,h,i,j,k){var _=this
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
_.a3=_.a5=_.X=_.U=_.A=_.bh=_.br=_.y2=_.y1=_.xr=$},
lU:function lU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aTI:function aTI(){this.c=this.b=this.a=$},
b2r:function b2r(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8B:function a8B(){},
Hh:function Hh(d,e){this.a=d
this.b=e},
bdV(d,e,f,g){var x,w,v,u,t=new A.av2(e)
if(g==null)g=0
B.ed(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.cJ(d))
u=J.hU(C.v.gaH(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
av2:function av2(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
av3:function av3(){},
bCd(d,e){var x=e==null?32768:e
return new A.aAs(new Uint8Array(x),d)},
aAs:function aAs(d,e){this.b=0
this.c=d
this.a=e},
aAt:function aAt(){},
ei:function ei(d){this.a=-1
this.b=d},
mh:function mh(d,e){this.a=d
this.b=e},
Aq:function Aq(d){this.a=d},
by4(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.Ar(x)},
Ar:function Ar(d){this.a=d},
As:function As(d){this.a=d},
At:function At(d){this.a=d},
Au:function Au(d){this.a=d},
Av:function Av(d){this.a=d},
Ax:function Ax(d,e){this.a=d
this.b=e},
Ay:function Ay(d){this.a=d},
Az:function Az(d,e){this.a=d
this.b=e},
AA:function AA(d){this.a=d},
AB:function AB(d,e){this.a=d
this.b=e},
vI:function vI(d){this.a=d},
anQ:function anQ(d){this.a=d},
Wq:function Wq(d){this.a=d},
Gd(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=D.Ir.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+C.d.bU(B.bF(d),1)
case 7:return d*10922+C.d.bU(B.bF(d),1)
case 8:return d*715827882+C.d.bU(B.bF(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bU(B.bF(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+C.d.bU(B.bF(d),1)
case 7:return d*2184+C.d.bU(B.bF(d),1)
case 8:return d*143165576+C.d.bU(B.bF(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bU(B.bF(d),6)
case 2:return C.d.bU(B.bF(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return C.d.bU(B.bF(d),1)
case 7:return d*128+C.d.bU(B.bF(d),1)
case 8:return d*8421504+C.d.bU(B.bF(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bU(B.bF(d),14)
case 2:return C.d.bU(B.bF(d),12)
case 3:return C.d.bU(B.bF(d),8)
case 4:return d
case 5:return d*65537
case 6:return C.d.bU(B.bF(d),9)
case 7:return C.d.bU(B.bF(d),1)
case 8:return d*32768+C.d.bU(B.bF(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bU(B.bF(d),30)
case 2:return C.d.bU(B.bF(d),28)
case 3:return C.d.bU(B.bF(d),24)
case 4:return C.d.bU(B.bF(d),16)
case 5:return d
case 6:return C.d.bU(B.bF(d),25)
case 7:return C.d.bU(B.bF(d),17)
case 8:return C.d.bU(B.bF(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bU(B.bF(d),5)
case 2:return d<=0?0:C.d.bU(B.bF(d),3)
case 3:return d<=0?0:d*2+C.d.bU(B.bF(d),6)
case 4:return d<=0?0:d*516+C.d.bU(B.bF(d),5)
case 5:return d<=0?0:d*33818640+C.d.bU(B.bF(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+C.d.bU(B.bF(d),6)
case 8:return d<0?d*16777216:d*16909320+C.d.bU(B.bF(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bU(B.bF(d),13)
case 2:return d<=0?0:C.d.bU(B.bF(d),11)
case 3:return d<=0?0:C.d.bU(B.bF(d),7)
case 4:return d<=0?0:d*2+C.d.bU(B.bF(d),14)
case 5:return d<=0?0:d*131076+C.d.bU(B.bF(d),13)
case 6:return C.d.bU(B.bF(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+C.d.bU(B.bF(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bU(B.bF(d),29)
case 2:return d<=0?0:C.d.bU(B.bF(d),27)
case 3:return d<=0?0:C.d.bU(B.bF(d),23)
case 4:return d<=0?0:C.d.bU(B.bF(d),15)
case 5:return d<=0?0:d*2+C.d.bU(B.bF(d),30)
case 6:return C.d.bU(B.bF(d),24)
case 7:return C.d.bU(B.bF(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return C.c.T(C.c.a0(d,0,1)*3)
case 2:return C.c.T(C.c.a0(d,0,1)*15)
case 3:return C.c.T(C.c.a0(d,0,1)*255)
case 4:return C.c.T(C.c.a0(d,0,1)*65535)
case 5:return C.c.T(C.c.a0(d,0,1)*4294967295)
case 6:return C.c.T(d<0?C.c.a0(d,-1,1)*128:C.c.a0(d,-1,1)*127)
case 7:return C.c.T(d<0?C.c.a0(d,-1,1)*32768:C.c.a0(d,-1,1)*32767)
case 8:return C.c.T(d<0?C.c.a0(d,-1,1)*2147483648:C.c.a0(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
i6:function i6(d,e){this.a=d
this.b=e},
Bn:function Bn(d,e){this.a=d
this.b=e},
Zj(d){var x,w=new A.IG(B.q(y.N,y.P))
w.asa(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.cJ(x))
return w},
IG:function IG(d){this.b=null
this.a=d},
ac(d,e,f){return new A.Zk(d,e)},
Zk:function Zk(d,e){this.a=d
this.b=e},
wy:function wy(d){this.a=d},
auy:function auy(d){this.a=d},
bkZ(d){var x=new A.pA(B.q(y.S,y.r),new A.wy(B.q(y.N,y.P)))
x.aOH(d)
return x},
pA:function pA(d,e){this.a=d
this.b=e},
auz:function auz(d){this.a=d},
auA:function auA(d){this.a=d},
pB:function pB(d,e){this.a=d
this.b=e},
BE:function BE(){},
Ux(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gd7()
if(k==null||k===d)return e.gca()
x=C.c.T(e.gca())
w=k.gdm()
v=k.Li(x)/w
u=k.b
t=u>=3
s=t?k.Lb(x)/w:v
r=t?k.L6(x)/w:v
q=u>=4?k.v8(x)/w:1
p=new A.bbi(d,d.gdm(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.f(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
bbi:function bbi(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bdO(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.iA(null,null,null,d,k,h,g,0)
x.gdW().push(x)
x.a4B(n,i,e,f,j,l,m,D.cu,!1)
return x},
a_v(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.Zj(w)
w=new A.iA(x,x,w,x,d.r,d.w,d.y,d.z)
w.asd(d,e,f,g)
return w},
mq(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.m8(f)
x=d.e
x=x==null?w:A.Zj(x)
v=new A.iA(v,w,x,w,d.r,d.w,d.y,d.z)
v.asb(d,e,f)
return v},
bdQ(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&C.d.lf(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
bl2(d,e,f){var x,w=d.kf(0,0)
for(x=e.a,x=x.gR(x);x.n();){A.brq(w,f,null,null,x.gI())
w.n()}},
bAR(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gd7()
if(!(f instanceof A.pC)||!(e instanceof A.pC)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.bdO(g,g,D.cu,0,D.lA,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.W
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.G(t)
t[s]=s}r=e.c
q=A.bdO(g,g,D.cu,0,D.lA,1,g,0,r,g,x,!1)
A.bl2(w,q,a2)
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
ZF:function ZF(d,e){this.a=d
this.b=e},
iA:function iA(d,e,f,g,h,i,j,k){var _=this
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
auU:function auU(d,e){this.a=d
this.b=e},
auT:function auT(){},
ia:function ia(){},
Jr:function Jr(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Js:function Js(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jt:function Jt(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Ju:function Ju(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jv:function Jv(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jw:function Jw(d,e,f,g){var _=this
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
BH:function BH(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
BI:function BI(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Jx:function Jx(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
BJ:function BJ(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
pC:function pC(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
BT:function BT(d,e){this.a=d
this.b=e},
bmA(d){return new A.xh(-1,0,-d.c,d)},
xh:function xh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmB(d){return new A.xi(-1,0,-d.c,d)},
xi:function xi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmC(d){return new A.xj(-1,0,-d.c,d)},
xj:function xj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmD(d){return new A.xk(-1,0,-d.c,d)},
xk:function xk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmE(d){return new A.xl(-1,0,-d.c,d)},
xl:function xl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmF(d){return new A.xm(-1,0,-d.c,d)},
xm:function xm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBT(d){return new A.xn(-1,0,0,-1,0,d)},
xn:function xn(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bmG(d){return new A.xo(-1,0,-d.c,d)},
xo:function xo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBU(d){return new A.xp(-1,0,0,-2,0,d)},
xp:function xp(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bmH(d){return new A.xq(-1,0,-d.c,d)},
xq:function xq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBV(d){return new A.xr(-1,0,0,-(d.c<<2>>>0),d)},
xr:function xr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bmI(d){return new A.xs(-1,0,-d.c,d)},
xs:function xs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f8:function f8(){},
brn(d,e){var x
if(e===D.dC)x=A.oR(d)>0
else x=d.gcD()===D.cu&&!d.gBK()
return x},
bgT(d,e){return e>=5&&e<=8?d.gbm():d.gdq()},
bgS(d,e){return e>=5&&e<=8?d.gdq():d.gbm()},
bNY(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.brn(d,f))return!1
x=d.y4()
w=A.oR(d)
v=new A.aW7(x,w,A.bgT(d,o),A.bgS(d,o))
v.asv(d,o)
u=e.y4()
t=e.a.giZ()
if(f===D.dC){if(A.oR(e)!==w)return!1
A.bKi(v,u,t,g,h,i,j,m,n)
return!0}if(e.gcD()!==D.cu||e.a.c!==d.a.c)return!1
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
i[x]=C.d.a0(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=C.c.T(r)
p=C.d.a0(q+1,0,k)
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
if(w){A.bLq(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=C.c.T(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.G(g)
g[h]=u}}},
b5F(d,e,f,g,h,i){return C.c.T(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bLq(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bHH(d,e,f,g,h,i,j,k,l,m)
return}x=A.b5F(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.G(k)
k[l]=x
if(m===4){k[l+1]=A.b5F(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.b5F(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bHH(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.b5F(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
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
A.bKJ(r,g+h*f+w*e,i,e,a1,t)}d=k*i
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
u=new A.ali()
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
u.anB(e,j+l+i*d,d,w,h,m,x)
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
bKJ(d,e,f,g,h,i){var x,w,v,u,t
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
if(!a9){b1=A.bIj(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=C.d.lf(1,b0)
a6=A.brA(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&C.d.lf(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:C.c.T(b7)
c3&2&&B.G(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.G6(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.G6(f,m[0],m[1],m[2],m[3])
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
bIj(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.G(i)
i[w]=v}return A.G6(h,A.G6(g,i[0],i[1],i[2],i[3]),A.G6(g,i[4],i[5],i[6],i[7]),A.G6(g,i[8],i[9],i[10],i[11]),A.G6(g,i[12],i[13],i[14],i[15]))},
G6(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aW7:function aW7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
ali:function ali(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bHD(d){var x=d.gnV().h(0,"ifd0").gjz()
if(x==null)x=1
return new B.h(A.bgT(d,x),A.bgS(d,x))},
bKh(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.bNf(a4),a1=A.bHD(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=C.c.aE(b1*(a3/a2))}if(b1==null||b1<=0)b1=C.c.aE(a6*(a2/a3))
for(a0=a4.gdW(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.u)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.IG(B.q(w,v)):o).a
if(!o.an(d))o.m(0,d,new A.pA(B.q(u,t),new A.wy(B.q(w,v))))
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
j=o==null?0:o}i=Math.max(1,C.c.aE(b1*k/a2))
h=Math.max(1,C.c.aE(a6*j/a3))
g=p.x
f=A.brr((g===$?p.x=B.a([],s):g).length>1?A.mq(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.p5(f)
if(o)r=f}r.toString
return r},
brr(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.k(A.bl_("Invalid size"))
if(A.bMM(f9))return A.bKh(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gBK())f8.a=D.dC
w=1
if(f9.gnV().h(0,f7).a.an(274)&&f9.gnV().h(0,f7).gjz()!==1){v=f9.gnV().h(0,f7).gjz()
v.toString
if(v>=2&&v<=8&&C.b.eH(f9.gdW(),new A.bae(f8)))w=v
else f9=A.bri(f9)}u=A.bgT(f9,w)
t=A.bgS(f9,w)
if(g1==null||g1<=0){g5.toString
g1=C.c.aE(g5*(t/u))}if(x||g5<=0)g5=C.c.aE(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.mq(f9,!1,!1):A.bri(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=C.d.dP(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=C.d.dP(p*t,g1)
o=f9.gdW().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.a([],v):k)[l]
i=A.a_v(j,g1,!0,g5)
h=m==null
if(!h)m.p5(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.bNY(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===D.Yd){d=j.f3(0,0)
a0=j.god()===2||j.god()===4
for(p=0;p<g1;p=a2){a1=C.c.T(p*f)
a2=p+1
a3=C.c.T(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=C.c.T(r*e)
a5=r+1
a6=C.c.T(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cP(b9,a7,d)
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
if(h!=null)h.il(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.il(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===D.dC){h=j.a
if((h==null?f6:h.gd7())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:C.c.T(g.kf(h,c4).gca())
if(h==null)h=0
g=i.a
if(g!=null)g.kX(r,p,h)}}else{d=j.f3(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cP(h,a7,d)
h=d.gah()
g=d.gaw()
c5=d.gau()
c6=d.gaD()
c7=i.a
if(c7!=null)c7.il(r,p,h,g,c5,c6)}}}}else if(h===D.Yc){c8=j.f3(0,0)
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
d5=C.c.T(d4)
d6=d4-d5
d7=C.d.a0(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=C.c.T(d8)
e0=d8-d9
e1=C.d.a0(d9+1,0,d2)
h=j.a
if(h!=null)h.cP(d9,d5,c8)
h=j.a
if(h!=null)h.cP(d9,d7,c9)
h=j.a
if(h!=null)h.cP(e1,d5,d0)
h=j.a
if(h!=null)h.cP(e1,d7,d1)
e2=c8.gaD()
e3=d0.gaD()
e4=c9.gaD()
e5=d1.gaD()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.Uq(c8.gah(),d0.gah(),c9.gah(),d1.gah(),e2,e3,e4,e5,e0,d6,e6)
g=A.Uq(c8.gaw(),d0.gaw(),c9.gaw(),d1.gaw(),e2,e3,e4,e5,e0,d6,e6)
c5=A.Uq(c8.gau(),d0.gau(),c9.gau(),d1.gau(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.il(r,p,h,g,c5,e6)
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
if(f4!=null)f4.il(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.yz(r,p,j.XS(r*e,f5,f8.a))}}if(w!==1)m.gnV().h(0,f7).sjz(f6)
m.toString
return m},
bae:function bae(d){this.a=d},
bMh(d,e){switch(e.a){case 0:A.bax(d)
break
case 1:A.brJ(d)
break
case 2:A.bMk(d)
break}return d},
brJ(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdW().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=C.d.b5(q,2)
if(!s){o=J.ds(t.gaH(t))
if(o==null){t=u.a
t=t==null?d:t.gaH(t)
if(t==null)t=C.v.gaH(new Uint8Array(0))
o=J.ds(t)}n=u.a.giZ()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
C.v.dg(m,0,n,o,j)
C.v.dg(o,j,j+n,o,i)
C.v.fM(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gd7())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cP(h,k,d)
if(g==null)g=new A.f8()
t=u.a
f=t==null?d:t.cP(h,l,d)
if(f==null)f=new A.f8()
e=g.gca()
g.sca(f.gca())
f.sca(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cP(h,k,d)
if(g==null)g=new A.f8()
t=u.a
f=t==null?d:t.cP(h,l,d)
if(f==null)f=new A.f8()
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
bax(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdW().length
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
n=t==null?e:J.ds(t.gaH(t))
if(n==null){t=u.a
t=t==null?e:t.gaH(t)
if(t==null)t=C.v.gaH(new Uint8Array(0))
n=J.ds(t)}m=u.a.giZ()
for(l=0;l<q;++l)A.bsu(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gd7())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cP(i,l,e)
if(h==null)h=new A.f8()
t=u.a
g=t==null?e:t.cP(j,l,e)
if(g==null)g=new A.f8()
f=h.gca()
h.sca(g.gca())
g.sca(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cP(i,l,e)
if(h==null)h=new A.f8()
t=u.a
g=t==null?e:t.cP(j,l,e)
if(g==null)g=new A.f8()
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
bMk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdW().length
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
t=t==null?f:J.ds(t.gaH(t))
if(t==null){t=u.a
t=t==null?f:t.gaH(t)
if(t==null)t=C.v.gaH(new Uint8Array(0))
t=J.ds(t)}A.bsu(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gd7())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b5(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cP(j,m,f)
if(i==null)i=new A.f8()
t=u.a
h=t==null?f:t.cP(k,o,f)
if(h==null)h=new A.f8()
g=i.gca()
i.sca(h.gca())
h.sca(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b5(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cP(j,m,f)
if(i==null)i=new A.f8()
t=u.a
h=t==null?f:t.cP(k,o,f)
if(h==null)h=new A.f8()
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
Zv:function Zv(d,e){this.a=d
this.b=e},
bMM(d){return C.b.d5(d.gdW(),new A.baE(d))},
bNf(d){return C.b.h5(d.gdW(),new A.baV())},
baE:function baE(d){this.a=d},
baV:function baV(){},
bOV(d){var x,w,v,u,t,s,r
for(x=d.gdW(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gd7())!=null?t.aOF(!0,t.god()):A.mq(t,!0,!1)
s=v==null
if(!s)v.p5(r)
if(s)v=r}v.toString
return v},
bOW(d){return C.b.d5(d.gdW(),new A.bc4())?A.bOV(d):d},
bc4:function bc4(){},
bl_(d){return new A.a_z(d)},
a_z:function a_z(d){this.a=d},
bCz(d){return new A.tK(d,null)},
akv(d){var x=0,w=B.A(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$akv=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:j=B.a([],y.m)
i=A.bCr(!0,null,D.kbo,!1,!1,D.J_)
u=d.length,t=y.ab,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a2(B.aM("RenderBox was not laid out: "+B.C(r).k(0)+"#"+B.bL(r)))
x=6
return B.v(q.D3(new B.w(0,0,0+p.a,0+p.b),3),$async$akv)
case 6:o=f
x=7
return B.v(o.oq(C.qd),$async$akv)
case 7:n=f
n.toString
p=J.ds(C.ba.gaH(n))
q=o.c
m=o.d
l=new A.iA(null,null,null,null,0,D.lA,0,0)
l.asc(null,C.v.gaH(p),p.byteOffset,null,D.cu,0,0,D.lA,m,null,0,4,null,null,D.cu,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.aB3(D.kbn,D.kaT,D.Vl,null,!1,null)
p=new A.a2x(k,new A.bbh(new A.aDu(l,null,m,q,D.IW,new B.Be(p))))
q=k.a
p.c=A.bCx(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.u)(d),++s
x=3
break
case 5:v=new A.apa(i,j).lO()
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$akv,w)},
bNd(d,e,f,g){var x,w,v=null,u=e.eB($.akU(),y.q),t=new A.baT(),s=new A.a_U(d,u,f,g,$.ao),r=new A.baS(t),q=y.p,p=B.a([t.$2(v,new A.VG(d,v))],q)
C.b.N(p,r.$1(s.gaNx()))
p.push(t.$2(f.gWv(),B.aB(B.a([B.bg(B.ce(new B.KS(d,u,!0,v),v,v),1,v),C.a6,new B.LD(d,v)],q),C.o,C.h,C.i,0)))
C.b.N(p,r.$1(s.gaNZ()))
p.push(t.$2(f.gWw(),new B.Lm(d,!0,v)))
x=s.Q
if(x===$){w=B.a([new B.h(f.gWx(),s.aKo()),new B.h(f.gWu(),s.aDk())],y.I)
s.Q!==$&&B.a4()
s.Q=w
x=w}C.b.N(p,r.$1(x))
p.push(t.$2(f.gajT(),new A.aaE(d,v)))
C.b.N(p,r.$1(s.gaPZ()))
return p},
tK:function tK(d,e){this.d=d
this.a=e},
adU:function adU(d,e){var _=this
_.w=d
_.x=e
_.y=!1
_.d=$
_.c=_.a=null},
aWC:function aWC(d){this.a=d},
aWD:function aWD(d){this.a=d},
aWE:function aWE(d,e){this.a=d
this.b=e},
aWF:function aWF(d,e){this.a=d
this.b=e},
aWG:function aWG(d,e,f){this.a=d
this.b=e
this.c=f},
bbh:function bbh(d){this.a=d},
baT:function baT(){},
baU:function baU(d,e){this.a=d
this.b=e},
baS:function baS(d){this.a=d},
aaE:function aaE(d,e){this.c=d
this.a=e},
aQ8:function aQ8(d){this.a=d},
VH:function VH(d,e,f){this.c=d
this.d=e
this.a=f},
amv:function amv(d){this.a=d},
amu:function amu(d){this.a=d},
VG:function VG(d,e){this.e=d
this.a=e},
amr:function amr(d){this.a=d},
ams:function ams(d){this.a=d},
amt:function amt(d){this.a=d},
amp:function amp(d,e,f){this.a=d
this.b=e
this.c=f},
amq:function amq(d,e,f,g,h,i,j,k,l){var _=this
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
avS:function avS(d){this.a=d},
avZ:function avZ(d){this.a=d},
avL:function avL(d){this.a=d},
avU:function avU(d){this.a=d},
avT:function avT(d){this.a=d},
avN:function avN(d){this.a=d},
avO:function avO(d){this.a=d},
avP:function avP(d,e){this.a=d
this.b=e},
avM:function avM(d){this.a=d},
avV:function avV(d){this.a=d},
avW:function avW(){},
avX:function avX(d){this.a=d},
avR:function avR(d){this.a=d},
avQ:function avQ(d){this.a=d},
avY:function avY(){},
oE:function oE(d,e){this.c=d
this.a=e},
aRK:function aRK(d){this.a=d},
l0:function l0(d,e){this.c=d
this.a=e},
k4:function k4(d,e,f){this.c=d
this.d=e
this.a=f},
nf:function nf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b33:function b33(d){this.a=d},
a9N:function a9N(d,e){this.c=d
this.a=e},
a0e:function a0e(d,e,f){this.c=d
this.d=e
this.a=f},
abU:function abU(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a2M:function a2M(){},
bCr(d,e,f,g,h,i){var x=new A.aBm(B.aP(y.M),B.aP(y.v))
x.ask(!0,e,f,!1,!1,i)
return x},
a2T:function a2T(d,e){this.a=d
this.b=e},
aBm:function aBm(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
aBo:function aBo(d){this.a=d},
aBn:function aBn(){},
aBp:function aBp(d,e){this.a=d
this.b=e},
a2K(d,e){var x=B.a([],e.i("r<0>"))
if(d!=null)C.b.N(x,d)
return new A.kM(x,e.i("kM<0>"))},
bmt(d){var x=B.Z(d).i("Y<1,eK>")
x=B.S(new B.Y(d,new A.aBh(),x),x.i("az.E"))
return A.a2K(x,y.z)},
bet(d){var x=B.Z(d).i("Y<1,fW>")
x=B.S(new B.Y(d,new A.aBg(),x),x.i("az.E"))
return A.a2K(x,y.ac)},
kM:function kM(d,e){this.a=d
this.$ti=e},
aBh:function aBh(){},
aBg:function aBg(){},
Vi:function Vi(){},
c8:function c8(){},
xf:function xf(d){this.a=d},
a2N:function a2N(){},
Ls(d,e){var x=B.q(y.N,e)
if(d!=null)x.N(0,d)
return new A.cC(x,e.i("cC<0>"))},
xg(d,e){return new A.cC(d,e.i("cC<0>"))},
aBi(d){var x=y.z
return A.xg(d.uF(0,new A.aBj(),y.N,x),x)},
cC:function cC(d,e){this.a=d
this.$ti=e},
aBj:function aBj(){},
aBk:function aBk(){},
aBl:function aBl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmu(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.q(y.N,y.K):h
return new A.Lt(x,g,f,d,w)},
Lt:function Lt(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
eK:function eK(d,e){this.a=d
this.b=e},
ec:function ec(d){this.a=d},
bCv(d){var x,w,v=C.c.ar(d,5)
if(C.e.p(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=C.e.al(v,0,(w==="."?x-1:x)+1)}return v},
bmx(d,e){var x,w,v,u
if(B.jm(e)){if(e>=0){$.bhy()
x=e<4096}else x=!1
if(x){x=$.bhy()
w=x[e]
if(w==null){w=C.d.k(e)
x[e]=w
x=w}else x=w
d.dD(new B.cu(x))}else d.dD(new B.cu(C.d.k(e)))
return}if(e===0){d.dD(new B.cu(C.c.gn0(e)?"-0":"0"))
return}v=$.beu.h(0,e)
if(v!=null){d.dD(new B.cu(v))
return}u=A.bCv(e)
if($.beu.a<65536)$.beu.m(0,e,u)
d.dD(new B.cu(u))},
fW:function fW(d){this.a=d},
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
_.r9$=h
_.ra$=i
_.rb$=j
_.rd$=k
_.$ti=l},
adT:function adT(){},
CH:function CH(d){this.a=d
this.b=0},
a2W:function a2W(d,e){this.a=d
this.b=e},
tL:function tL(d,e,f){this.a=d
this.b=e
this.c=f},
Lr:function Lr(d,e){this.a=d
this.b=e},
lw:function lw(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
aBv:function aBv(d,e){this.a=d
this.b=e},
a2Z:function a2Z(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.r9$=g
_.ra$=h
_.rb$=i
_.rd$=j},
aBu:function aBu(){},
aBs:function aBs(){},
aBt:function aBt(){},
adV:function adV(){},
a2O:function a2O(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.r9$=j
_.ra$=k
_.rb$=l
_.rd$=m},
a2X:function a2X(d,e){this.a=d
this.b=e},
Fm:function Fm(d){this.a=d},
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
_.r9$=k
_.ra$=l
_.rb$=m
_.rd$=n},
aBq:function aBq(){},
bCt(d,e,f,g,h,i){var x,w,v,u,t=A.bmv(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",D.IY)
s.m(0,"/Name",new A.ec("/I"+t.a))
s.m(0,"/ColorSpace",D.IX)
s.m(0,"/SMask",new A.eK(A.bCu(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.dD(w)
return t},
bmw(d,e){var x=e.abE(D.cu,!0,4).y4(),w=e.gdq()
return A.bCt(d,!0,e.gbm(),x,D.IW,w)},
bCu(d,e,f,g,h){var x,w,v,u=A.bmv(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",D.IY)
t.m(0,"/Name",new A.ec("/I"+u.a))
t.m(0,"/ColorSpace",D.kbe)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.dD(w)
return u},
bmv(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.q(y.N,v)
u.m(0,"/Type",new A.ec("/XObject"))
v=A.xg(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.Lu(e,f,g,new A.CH(w),!0,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.D(0,x)
x.asl(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.fW(e))
v.m(0,"/Height",new A.fW(f))
return x},
a2Q:function a2Q(d,e){this.a=d
this.b=e},
Lu:function Lu(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.r9$=n
_.ra$=o
_.rb$=p
_.rd$=q},
a2R:function a2R(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.r9$=i
_.ra$=j
_.rb$=k
_.rd$=l},
fB:function fB(){},
bCw(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.q(y.N,v)
if(f!=null)u.m(0,"/Type",new A.ec(f))
v=A.xg(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.CG(new A.CH(w),e,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.D(0,x)
return x},
CG:function CG(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.r9$=k
_.ra$=l
_.rb$=m
_.rd$=n},
bCx(d,e,f){var x,w,v=B.a([],y.Y),u=B.a([],y.k),t=y.N,s=y.K
s=A.xg(B.al(["/Type",D.kb9],t,s),s)
x=d.b++
w=d.e
w===$&&B.b()
w=new A.Lv(f,v,u,B.q(y.M,y.bS),!1,!1,B.q(t,y.v),B.q(t,y.b0),B.q(t,y.cC),B.q(t,y.bG),!1,d,x,0,s,w,B.a([],y.s),null,null,0)
d.c.D(0,w)
v=d.d
v===$&&B.b()
v.cx.cx.push(w)
return w},
a2U:function a2U(d,e){this.a=d
this.b=e},
Lv:function Lv(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aZk$=h
_.aZl$=i
_.aRd$=j
_.aRe$=k
_.aRf$=l
_.adl$=m
_.TB$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.r9$=t
_.ra$=u
_.rb$=v
_.rd$=w},
aBr:function aBr(){},
R8:function R8(){},
a2S:function a2S(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.r9$=j
_.ra$=k
_.rb$=l
_.rd$=m},
CI:function CI(){},
Lw:function Lw(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hi:function hi(d,e){this.a=d
this.b=e},
bev:function bev(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Lx:function Lx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
VM:function VM(d,e){this.a=d
this.b=e},
apa:function apa(d,e){this.a=d
this.c=e
this.d=!1},
hQ:function hQ(d,e){this.a=d
this.b=e},
we:function we(d){this.a=d},
bjl(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
bxg(d,e){var x,w,v=d===-1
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
bre(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return D.Wi
switch(d.a){case 0:x=f
w=e
break
case 1:v=f.a
u=f.b
t=e.a
x=v/u>t/r?new A.hi(t*u/r,u):new A.hi(v,r*v/t)
w=e
break
case 2:v=f.a
u=f.b
t=e.a
w=v/u>t/r?new A.hi(t,t*u/v):new A.hi(r*v/u,r)
x=f
break
case 3:r=e.a
v=f.a
u=r*f.b/v
w=new A.hi(r,u)
x=new A.hi(v,u*v/r)
break
case 4:v=f.b
u=r*f.a/v
w=new A.hi(u,r)
x=new A.hi(u*v/r,v)
break
case 5:w=new A.hi(Math.min(e.a,f.a),Math.min(r,f.b))
x=w
break
case 6:s=e.a/r
v=f.b
x=r>v?new A.hi(v*s,v):e
r=f.a
if(x.a>r)x=new A.hi(r,r/s)
w=e
break
default:w=null
x=null}return new A.Zr(w,x)},
VL:function VL(d,e){this.b=d
this.d=e},
apz:function apz(){},
Iu:function Iu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
alg:function alg(){},
alf:function alf(){},
Zr:function Zr(d,e){this.a=d
this.b=e},
Jn:function Jn(d,e){this.b=d
this.c=e
this.a=null},
auJ:function auJ(){},
auI:function auI(){},
aDu:function aDu(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
CC:function CC(d,e){this.a=d
this.b=e},
a2x:function a2x(d,e){this.a=d
this.b=e
this.c=null},
aB3:function aB3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
bnX(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==D.hr&&r!==D.hs?j:t
else x=o
if(k==null)w=q!==D.hr&&r===D.hs?j:t
else w=k
if(n==null)v=q===D.hr&&r!==D.hs?j:t
else v=n
if(l==null)u=q===D.hr&&r===D.hs?j:t
else u=l
return new A.aKO(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
IY:function IY(d,e){this.a=d
this.b=e},
IX:function IX(d,e){this.a=d
this.b=e},
a5P:function a5P(d,e){this.a=d
this.b=e},
a5O:function a5O(d){this.a=d},
aKO:function aKO(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
a64:function a64(){},
aWp:function aWp(){},
AJ:function AJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
BN:function BN(){},
a6E:function a6E(){},
bFv(d){return J.biI(d,0,null)},
bMD(d){var x=A.bMC(d.ahY(d.gC(0)).y4(),1)
return x},
bMC(d,e){var x=A.bHt(d,e)
return x},
bHt(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
bMF(d,e){var x,w,v=d.length
if(v>=32)return A.bIg(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.dI[(e^d[x])&255]^e>>>8
x=w+1
e=D.dI[(e^d[w])&255]^e>>>8
w=x+1
e=D.dI[(e^d[x])&255]^e>>>8
x=w+1
e=D.dI[(e^d[w])&255]^e>>>8
w=x+1
e=D.dI[(e^d[x])&255]^e>>>8
x=w+1
e=D.dI[(e^d[w])&255]^e>>>8
w=x+1
e=D.dI[(e^d[x])&255]^e>>>8
x=w+1
e=D.dI[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.dI[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
bHO(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bIg(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.br3
if(j==null)j=$.br3=A.bHO(D.dI)
x=d.length
w=J.zI(C.v.gaH(d),d.byteOffset,x)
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
x=u.gm4()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.giZ()===d.gdq()*v?v:0},
bOx(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.G(d)
d[v]=s
d[t]=u}},
bsu(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.bOx(d,w,x,g)},
bri(d){var x,w="ifd0"
if(!d.gnV().h(0,w).a.an(274)||d.gnV().h(0,w).gjz()===1)return A.mq(d,!1,!1)
switch(d.gnV().h(0,w).gjz()){case 2:x=A.bax(A.mq(d,!1,!1))
break
case 3:x=A.bMh(A.mq(d,!1,!1),D.Wq)
break
case 4:x=A.brJ(A.mq(d,!1,!1))
break
case 5:x=A.bax(A.baf(d,90,D.dC))
break
case 6:x=A.baf(d,90,D.dC)
break
case 7:x=A.bax(A.baf(d,-90,D.dC))
break
case 8:x=A.baf(d,-90,D.dC)
break
default:x=A.mq(d,!1,!1)
break}x.e=A.Zj(d.gnV())
x.gnV().h(0,w).sjz(null)
return x},
baf(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.d.q(a7,360)
a6=a6.gBK()?a6:A.bOW(a6)
if(a6.gBK())a8=D.dC
if(C.d.q(a5,90)===0)switch(C.d.b5(a5,90)){case 1:return A.bKl(a6)
case 2:return A.bKj(a6)
case 3:return A.bKk(a6)
default:return A.mq(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gdq()
t=a6.gdq()
s=a6.gbm()
r=a6.gbm()
q=0.5*a6.gdq()
p=0.5*a6.gbm()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdW().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.a([],u):j)[k]
t=C.c.T(s)
h=A.a_v(i,C.c.T(r),!0,t)
t=l==null
if(!t)l.p5(h)
if(t)l=h
for(t=h.a,t=t.gR(t);t.n();){g=t.gI()
f=g.gkd()
e=g.glK()
d=f-o
a0=e-n
a1=q+d*w+a0*v
a2=p-d*v+a0*w
d=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?null:a0.a
if(a1<(a4==null?0:a4)){d=a3?null:a0.b
d=a2<(d==null?0:d)}}if(d)h.yz(f,e,i.XS(a1,a2,a8))}}l.toString
return l},
bKl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdW(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.a_v(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.p5(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.oR(t)
if(n>0&&A.oR(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.ds(s.gaH(s))
if(l==null){s=t.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
l=J.ds(s)}s=p.a
k=s==null?g:J.ds(s.gaH(s))
if(k==null){s=p.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
k=J.ds(s)}j=0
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
s=s==null?g:s.cP(j,o-h,g)
p.yz(h,j,s==null?new A.f8():s);++h}++j}}v.toString
return v},
bKj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdW(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.mq(t,!0,!0)
s=v==null
if(!s)v.p5(n)
if(s)v=n
m=A.oR(t)
if(m>0&&A.oR(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.ds(s.gaH(s))
if(s==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
s=J.ds(s)}r=n.a
r=r==null?h:J.ds(r.gaH(r))
if(r==null){r=n.a
r=r==null?h:r.gaH(r)
if(r==null)r=C.v.gaH(new Uint8Array(0))
r=J.ds(r)}A.bfY(s,(k-1)*m,-m,r,0,k,m)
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
r=r==null?h:r.cP(p-i,s,h)
n.yz(i,j,r==null?new A.f8():r);++i}++j}}v.toString
return v},
bKk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdW(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.a_v(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.p5(o)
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
l=r?h:J.ds(s.gaH(s))
if(l==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
l=J.ds(s)}s=o.a
k=s==null?h:J.ds(s.gaH(s))
if(k==null){s=o.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.v.gaH(new Uint8Array(0))
k=J.ds(s)}j=0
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
r=r==null?h:r.cP(s,i,h)
o.yz(i,j,r==null?new A.f8():r);++i}++j}}v.toString
return v},
bfY(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.G(g)
g[h]=t}},
Uq(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
brA(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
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
nh(d,e,f){var x,w,v,u,t,s=e.gC(e),r=e.gcD(),q=d.gd7(),p=q==null?null:q.gcD()
if(p==null)p=d.gcD()
x=d.gC(d)
if(s===1){w=d.gC(d)>2?d.gfi():d.h(0,0)
e.m(0,0,A.Gd(!D.Nq.p(0,p)?C.c.af(w):w,p,r))}else if(s===2){w=x>2?d.gfi():d.h(0,0)
e.m(0,0,A.Gd(!D.Nq.p(0,p)?C.c.af(w):w,p,r))
e.m(0,1,A.Gd(x===2?d.h(0,1):d.gaD(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.Gd(d.h(0,v),p,r))
else if(x===2){u=A.Gd(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.Gd(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.Gd(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
brq(d,e,f,g,h){var x,w,v=d.gd7(),u=v==null?null:v.gcD()
if(u==null)u=d.gcD()
v=h==null
x=v?null:h.gcD()
f=x==null?f:x
if(f==null)f=d.gcD()
x=v?null:h.gC(h)
g=x==null?g:x
if(g==null)g=d.gC(d)
if(e==null)e=0
if(f===u&&g===d.gC(d)){if(v)return d.dw()
h.dd(d)
return h}switch(f.a){case 3:if(v)w=new A.vI(new Uint8Array(g))
else w=h
return A.nh(d,w,e)
case 0:return A.nh(d,v?new A.Ax(g,0):h,e)
case 1:return A.nh(d,v?new A.Az(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.AB(g,new Uint8Array(v))}else w=h
return A.nh(d,w,e)
case 4:if(v)w=new A.Ay(new Uint16Array(g))
else w=h
return A.nh(d,w,e)
case 5:if(v)w=new A.AA(new Uint32Array(g))
else w=h
return A.nh(d,w,e)
case 6:if(v)w=new A.Av(new Int8Array(g))
else w=h
return A.nh(d,w,e)
case 7:if(v)w=new A.At(new Int16Array(g))
else w=h
return A.nh(d,w,e)
case 8:if(v)w=new A.Au(new Int32Array(g))
else w=h
return A.nh(d,w,e)
case 9:if(v)w=new A.Aq(new Uint16Array(g))
else w=h
return A.nh(d,w,e)
case 10:if(v)w=new A.Ar(new Float32Array(g))
else w=h
return A.nh(d,w,e)
case 11:if(v)w=new A.As(new Float64Array(g))
else w=h
return A.nh(d,w,e)}},
ff(d){return d.gC(d)<3?d.gah():0.299*d.gah()+0.587*d.gaw()+0.114*d.gau()},
hB(d){var x,w,v,u=$.bhS()
u.$flags&2&&B.G(u)
u[0]=d
x=$.bvj()[0]
if(d===0)return x>>>16
if($.hc==null)A.ix()
w=$.bkz.bI()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bA4(x)},
bA4(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|C.d.DU(t+(C.d.j8(1,x-1)-1)+(C.d.oV(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
ix(){var x,w,v,u,t=$.hc
if(t!=null)return t
x=new Uint32Array(65536)
$.hc=J.biF(C.hZ.gaH(x),0,null)
t=new Uint16Array(512)
$.bkz.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.bA5(w)
t=$.hc
t.toString
return t},
bA5(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
bbj(d,e){return A.bNB(d,e,e)},
bNB(d,e,f){var x=0,w=B.A(f),v,u
var $async$bbj=B.B(function(g,h){if(g===1)return B.x(h,w)
for(;;)switch(x){case 0:u=B.dO(null,y.as)
x=3
return B.v(u,$async$bbj)
case 3:v=d.$0()
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$bbj,w)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[5],A)
D=c[11]
A.aMw.prototype={}
A.b5o.prototype={
aQN(d,e,f,g,h){var x=e.a
e.a=D.oz
try{this.aMy(d,e,f,h)}finally{e.a=x}},
aMy(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.fB(w)
v=w*256
for(u=0;t=(u|0)>>>0,C.d.q(v+t,31)!==0;)++u
e.fB(t)
s=d.c
r=A.bMD(d)
d.c=s
t=d.gC(0)
A.byO(d,this.a,t,6,e,g)
e.aYH(r)}}
A.yR.prototype={
L(){return"_DeflateFlushMode."+this.b}}
A.aoJ.prototype={
aCO(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.k(B.c1("Invalid Deflate parameters",null))
w=r.axT(d)
if(w==null)return!1
$.nB.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&C.d.lf(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&C.d.lf(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=C.d.lf(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.d.lf(1,t)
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
x.c=$.bv3()
x=r.R8
x.a=r.p2
x.c=$.bv2()
x=r.RG
x.a=r.p3
x.c=$.bv1()
r.a3=r.a5=0
r.X=8
r.a4F()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
avP(d){var x,w,v,u,t=this,s=t.x
s===$&&B.b()
if(s!==0)t.O1()
s=t.a
x=s.c
s=s.d
s===$&&B.b()
w=!0
if(x>=s){s=t.k2
s===$&&B.b()
if(s===0)s=d!==D.nX&&t.c!==666
else s=w}else s=w
if(s){switch($.nB.bI().e){case 0:v=t.avS(d)
break
case 1:v=t.avQ(d)
break
case 2:v=t.avR(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===D.ktb){t.hs(2,3)
s=$.bci()
t.wd(256,s)
t.aaJ()
x=t.X
x===$&&B.b()
w=t.a3
w===$&&B.b()
if(1+x+10-w<9){t.hs(2,3)
t.wd(256,s)
t.aaJ()}t.X=7}else{t.a8F(0,0,!1)
if(d===D.ktc){s=t.cy
s===$&&B.b()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.b()
x.$flags&2&&B.G(x)
x[u]=0}}}t.O1()}}if(d!==D.kd)return 0
return 1},
a4F(){var x=this,w=x.p1
w===$&&B.b()
C.df.ul(w,0,572,0)
w=x.p2
w===$&&B.b()
C.df.ul(w,0,60,0)
w=x.p3
w===$&&B.b()
C.df.ul(w,0,38,0)
w=x.p1
w.$flags&2&&B.G(w)
w[512]=1
x.y2=x.U=x.bh=x.A=0},
PF(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.b()
if(!(t<=x))break
if(t<x&&A.bjX(d,v[t+1],v[t],r))++t
if(A.bjX(d,u,v[t],r))break
x=v[t]
s&2&&B.G(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.G(v)
v[e]=u},
a7_(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
atB(){var x,w,v=this,u=v.p1
u===$&&B.b()
x=v.p4.b
x===$&&B.b()
v.a7_(u,x)
x=v.p2
x===$&&B.b()
u=v.R8.b
u===$&&B.b()
v.a7_(x,u)
v.RG.MP(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.b()
if(u[$.bhL()[w]*2+1]!==0)break}u=v.bh
u===$&&B.b()
v.bh=u+(3*(w+1)+5+5+4)
return w},
aJh(d,e,f){var x,w,v,u=this
u.hs(d-257,5)
x=e-1
u.hs(x,5)
u.hs(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.b()
u.hs(v[$.bhL()[w]*2+1],3)}v=u.p1
v===$&&B.b()
u.a7v(v,d-1)
v=u.p2
v===$&&B.b()
u.a7v(v,x)},
a7v(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.hs(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.b()
p=m*2
n.hs(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.b()
n.hs(q[32]&65535,q[33]&65535)
n.hs(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.b()
n.hs(q[34]&65535,q[35]&65535)
n.hs(t-3,3)}else{q===$&&B.b()
n.hs(q[36]&65535,q[37]&65535)
n.hs(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aHw(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.b()
w=v.x
w===$&&B.b()
C.v.dg(x,w,w+f,d,e)
v.x=v.x+f},
lV(d){var x,w=this.f
w===$&&B.b()
x=this.x
x===$&&B.b()
this.x=x+1
w.$flags&2&&B.G(w)
w[x]=d},
wd(d,e){var x=d*2
this.hs(e[x]&65535,e[x+1]&65535)},
hs(d,e){var x,w=this,v=w.a3
v===$&&B.b()
x=w.a5
if(v>16-e){x===$&&B.b()
v=w.a5=(x|C.d.j8(d,v)&65535)>>>0
w.lV(v)
w.lV(A.k9(v,8))
w.a5=A.k9(d,16-w.a3)
w.a3=w.a3+(e-16)}else{x===$&&B.b()
w.a5=(x|C.d.j8(d,v)&65535)>>>0
w.a3=v+e}},
Ai(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.b()
x=s.br
x===$&&B.b()
w=s.y2
w===$&&B.b()
v=A.k9(d,8)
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
x=($.bhN()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.G(r)
r[x]=w+1
w=s.p2
w===$&&B.b()
x=A.boX(d-1)*2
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
u+=w[t*2]*(5+$.bcg()[t])}u=A.k9(u,3)
w=s.U
w===$&&B.b()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.b()
return r===x-1},
a1M(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.wd(u,d)
else{t=$.bhN()[u]
r.wd(t+256+1,d)
s=$.bhM()[t]
if(s!==0)r.hs(u-$.buW()[t],s);--v
t=A.boX(v)
r.wd(t,e)
s=$.bcg()[t]
if(s!==0)r.hs(v-$.buV()[t],s)}}while(x<r.y2)}r.wd(256,d)
r.X=d[513]},
amF(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.b()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.b()
u+=x[w*2];++w}while(w<256){x===$&&B.b()
v+=x[w*2];++w}this.y=v>A.k9(u,2)?0:1},
aaJ(){var x=this,w=x.a3
w===$&&B.b()
if(w===16){w=x.a5
w===$&&B.b()
x.lV(w)
x.lV(A.k9(w,8))
x.a3=x.a5=0}else if(w>=8){w=x.a5
w===$&&B.b()
x.lV(w)
x.a5=A.k9(x.a5,8)
x.a3=x.a3-8}},
a0O(){var x=this,w=x.a3
w===$&&B.b()
if(w>8){w=x.a5
w===$&&B.b()
x.lV(w)
x.lV(A.k9(w,8))}else if(w>0){w=x.a5
w===$&&B.b()
x.lV(w)}x.a3=x.a5=0},
ql(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.b()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.b()
r=w-r
w=s.k4
w===$&&B.b()
if(w>0){if(s.y===2)s.amF()
s.p4.MP(s)
s.R8.MP(s)
v=s.atB()
w=s.bh
w===$&&B.b()
u=A.k9(w+3+7,3)
w=s.A
w===$&&B.b()
t=A.k9(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a8F(x,r,d)
else if(t===u){s.hs(2+(d?1:0),3)
s.a1M($.bci(),$.bhP())}else{s.hs(4+(d?1:0),3)
r=s.p4.b
r===$&&B.b()
x=s.R8.b
x===$&&B.b()
s.aJh(r+1,x+1,v+1)
x=s.p1
x===$&&B.b()
r=s.p2
r===$&&B.b()
s.a1M(x,r)}s.a4F()
if(d)s.a0O()
s.fr=s.id
s.O1()},
avS(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.b()
x=r-5
x=65535>x?x:65535
for(r=d===D.nX;;){w=s.k2
w===$&&B.b()
if(w<=1){s.NS()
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
s.ql(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.b()
if(w-v>=t-262)s.ql(!1)}r=d===D.kd
s.ql(r)
return r?3:1},
a8F(d,e,f){var x,w=this
w.hs(f?1:0,3)
w.a0O()
w.X=8
w.lV(e)
w.lV(A.k9(e,8))
x=(~e>>>0)+65536&65535
w.lV(x)
w.lV(A.k9(x,8))
x=w.ax
x===$&&B.b()
w.aHw(x,d,e)},
NS(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
C.v.dg(w,0,x,w,x)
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
r=n.aHE(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.b()
o=C.d.j8(p,o)
v=w[v+1]
w=n.dx
w===$&&B.b()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
avQ(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.nX,w=$.nB.a,v=0;;){u=m.k2
u===$&&B.b()
if(u<262){m.NS()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.b()
t=m.dy
t===$&&B.b()
t=C.d.j8(u,t)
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
if(u!==2)m.fx=m.a5d(v)}u=m.fx
u===$&&B.b()
t=m.id
if(u>=3){t===$&&B.b()
o=m.Ai(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.nB.b
if(s===$.nB)B.a2(B.wI(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.b()
r=m.dy
r===$&&B.b()
r=C.d.j8(s,r)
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
r=C.d.j8(s,r)
u=t[u+1]
t=m.dx
t===$&&B.b()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.b()
t===$&&B.b()
o=m.Ai(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.ql(!1)}x=d===D.kd
m.ql(x)
return x?3:1},
avR(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.nX,w=$.nB.a,v=0;;){u=l.k2
u===$&&B.b()
if(u<262){l.NS()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.b()
t=l.dy
t===$&&B.b()
t=C.d.j8(u,t)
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
if(v!==0){s=$.nB.b
if(s===$.nB)B.a2(B.wI(w))
if(u<s.b){u=l.id
u===$&&B.b()
t=l.Q
t===$&&B.b()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.b()
if(u!==2){u=l.a5d(v)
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
n=l.Ai(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.b()
r=l.dy
r===$&&B.b()
r=C.d.j8(s,r)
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
if(n)l.ql(!1)}else{u=l.go
u===$&&B.b()
if(u!==0){u=l.ax
u===$&&B.b()
t=l.id
t===$&&B.b()
if(l.Ai(0,u[t-1]&255))l.ql(!1)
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
l.Ai(0,x[w-1]&255)
l.go=0}x=d===D.kd
l.ql(x)
return x?3:1},
a5d(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.nB.bI().d,g=i.id
g===$&&B.b()
x=i.k3
x===$&&B.b()
w=i.Q
w===$&&B.b()
w-=262
v=g>w?g-w:0
u=$.nB.bI().c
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
if(i.k3>=$.nB.bI().a)h=h>>>2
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
aHE(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.b()
x=w>=x}else x=!0
if(x)return 0
v=r.a.ahY(f)
u=v.gC(0)
if(u===0)return 0
t=v.y4()
s=t.length
if(u>s)u=s
C.v.fM(d,e,e+u,t)
r.e+=u
r.d=A.bMF(t,r.d)
return u},
O1(){var x,w=this,v=w.x
v===$&&B.b()
x=w.f
x===$&&B.b()
w.b.aYG(x,v)
x=w.w
x===$&&B.b()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
axT(d){switch(d){case 0:return new A.lU(0,0,0,0,0)
case 1:return new A.lU(4,4,8,4,1)
case 2:return new A.lU(4,5,16,8,1)
case 3:return new A.lU(4,6,32,32,1)
case 4:return new A.lU(4,4,16,16,2)
case 5:return new A.lU(8,16,32,32,2)
case 6:return new A.lU(8,16,128,128,2)
case 7:return new A.lU(8,32,128,256,2)
case 8:return new A.lU(32,128,258,1024,2)
case 9:return new A.lU(32,258,258,4096,2)}return null}}
A.lU.prototype={}
A.aTI.prototype={
axI(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
MP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
for(q=C.d.b5(n,2);q>=1;--q)d.PF(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.G(u)
u[1]=o
d.PF(g,1)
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
d.PF(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.axI(d)
A.bGf(g,p,d.rx)}}
A.b2r.prototype={}
A.a8B.prototype={
ad8(d,e,f){var x=d.length,w=A.bCd(D.oz,x<32768?x+64:null)
D.kuC.aQN(A.bdV(d,D.un,null,null),w,e,!1,f)
return J.hU(C.v.gaH(w.c),w.c.byteOffset,w.b)},
pk(d){return this.ad8(d,null,15)}}
A.Hh.prototype={
L(){return"ByteOrder."+this.b}}
A.av2.prototype={
gC(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
anz(d,e){var x=this.b
if(x==null)return A.bdV(B.a([],y.t),D.un,null,null)
return A.bdV(x,this.a,d,e)},
y4(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gC(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.k(B.dg(v,0,w,"position",null))
return J.hU(C.v.gaH(s),t.b.byteOffset+t.c,x)}}
A.av3.prototype={
ahY(d){var x=this,w=x.anz(d,x.c)
x.c=x.c+w.gC(0)
return w}}
A.aAs.prototype={
fB(d){var x,w,v=this
if(v.b===v.c.length)v.ax2()
x=v.c
w=v.b++
x.$flags&2&&B.G(x)
x[w]=d},
aYG(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.a2M(w-u)
C.v.fM(v,x,w,d)
t.b+=e},
a2M(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.v.fM(x,0,this.b,w)
this.c=x},
ax2(){return this.a2M(null)},
gC(d){return this.b}}
A.aAt.prototype={
aYH(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===D.oz){x.fB(v)
x.fB(u)
x.fB(t)
x.fB(w)}else{x.fB(w)
x.fB(t)
x.fB(u)
x.fB(v)}}}
A.ei.prototype={
n(){var x=this.b
return++this.a<x.gC(x)},
gI(){return this.b.h(0,this.a)}}
A.mh.prototype={
L(){return"ChannelOrder."+this.b}}
A.Aq.prototype={
dw(){return new A.Aq(new Uint16Array(B.cJ(this.a)))},
gcD(){return D.hy},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.hc
w=(x!=null?x:A.ix())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hB(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){return this.gah()},
gah(){var x,w=this.a
if(!C.df.gY(w)){w=w[0]
x=$.hc
w=(x!=null?x:A.ix())[w]}else w=0
return w},
gaw(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.hc
x=(w!=null?w:A.ix())[x]}else if(w>1){x=x[1]
w=$.hc
x=(w!=null?w:A.ix())[x]}else x=0
return x},
gau(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.hc
x=(w!=null?w:A.ix())[x]}else if(w>2){x=x[2]
w=$.hc
x=(w!=null?w:A.ix())[x]}else x=0
return x},
gaD(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.hc
x=(w!=null?w:A.ix())[x]}else if(w>3){x=x[3]
w=$.hc
x=(w!=null?w:A.ix())[x]}else x=0
return x},
gfi(){return this.a.length===2?this.gah():A.ff(this)},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.Ar.prototype={
dw(){return new A.Ar(new Float32Array(B.cJ(this.a)))},
gcD(){return D.hv},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.G(x)
x[e]=f}},
gca(){var x=this.a
return!C.fD.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.fD.gY(x)?x[0]:0},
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
gfi(){var x=this.a
if(x.length===2)x=!C.fD.gY(x)?x[0]:0
else x=A.ff(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.As.prototype={
dw(){return new A.As(new Float64Array(B.cJ(this.a)))},
gcD(){return D.hw},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.G(x)
x[e]=f}},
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
else x=w>3?x[3]:1
return x},
gfi(){var x=this.a
if(x.length===2)x=!C.hY.gY(x)?x[0]:0
else x=A.ff(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.At.prototype={
dw(){return new A.At(new Int16Array(B.cJ(this.a)))},
gcD(){return D.je},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.mX.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.mX.gY(x)?x[0]:0},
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
gfi(){var x=this.a
if(x.length===2)x=!C.mX.gY(x)?x[0]:0
else x=A.ff(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.Au.prototype={
dw(){return new A.Au(new Int32Array(B.cJ(this.a)))},
gcD(){return D.jf},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.ch.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.ch.gY(x)?x[0]:0},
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
gfi(){var x=this.a
if(x.length===2)x=!C.ch.gY(x)?x[0]:0
else x=A.ff(this)
return x},
gR(d){return new A.ei(this)},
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
dw(){return new A.Av(new Int8Array(B.cJ(this.a)))},
gcD(){return D.jd},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.mY.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.mY.gY(x)?x[0]:0},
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
gfi(){var x=this.a
if(x.length===2)x=!C.mY.gY(x)?x[0]:0
else x=A.ff(this)
return x},
gR(d){return new A.ei(this)},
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
dw(){var x=this.b
x===$&&B.b()
return new A.Ax(this.a,x)},
gcD(){return D.ht},
gd7(){return null},
te(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oV(x,7-d)&1}else x=0
return x},
vB(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.b()
this.b=e!==0?(x|C.d.j8(1,d))>>>0:(x&~(C.d.j8(1,d)&255))>>>0},
h(d,e){return this.te(e)},
m(d,e,f){return this.vB(e,f)},
gca(){return this.te(0)},
gah(){return this.te(0)},
gaw(){return this.te(this.a===2?0:1)},
gau(){return this.te(this.a===2?0:2)},
gaD(){return this.te(this.a===2?1:3)},
gfi(){return this.a===2?this.te(0):A.ff(this)},
yA(d,e,f,g){var x,w=this
w.vB(0,d)
x=w.a
if(x===2)w.vB(1,g)
else if(x>2){w.vB(1,e)
w.vB(2,f)
w.vB(3,g)}},
gR(d){return new A.ei(this)},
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
A.Ay.prototype={
dw(){return new A.Ay(new Uint16Array(B.cJ(this.a)))},
gcD(){return D.jb},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.df.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.df.gY(x)?x[0]:0},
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
gfi(){var x=this.a
if(x.length===2)x=!C.df.gY(x)?x[0]:0
else x=A.ff(this)
return x},
gR(d){return new A.ei(this)},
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
dw(){var x=this.b
x===$&&B.b()
return new A.Az(this.a,x)},
gcD(){return D.hu},
gd7(){return null},
tf(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oV(x,6-(d<<1>>>0))&3}else x=0
return x},
vC(d,e){var x,w,v
if(d>=this.a)return
x=D.aSp[d]
w=C.c.T(e)
v=this.b
v===$&&B.b()
this.b=(v&x|C.d.j8(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.tf(e)},
m(d,e,f){return this.vC(e,f)},
gca(){return this.tf(0)},
gah(){return this.tf(0)},
gaw(){return this.tf(this.a===2?0:1)},
gau(){return this.tf(this.a===2?0:2)},
gaD(){return this.tf(this.a===2?1:3)},
gfi(){return this.a===2?this.tf(0):A.ff(this)},
yA(d,e,f,g){var x,w=this
w.vC(0,d)
x=w.a
if(x===2)w.vC(1,g)
else if(x>2){w.vC(1,e)
w.vC(2,f)
w.vC(3,g)}},
gR(d){return new A.ei(this)},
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
A.AA.prototype={
dw(){return new A.AA(new Uint32Array(B.cJ(this.a)))},
gcD(){return D.jc},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.G(w)
w[e]=x}},
gca(){var x=this.a
return!C.hZ.gY(x)?x[0]:0},
gah(){var x=this.a
return!C.hZ.gY(x)?x[0]:0},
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
gfi(){var x=this.a
if(x.length===2)x=!C.hZ.gY(x)?x[0]:0
else x=A.ff(this)
return x},
gR(d){return new A.ei(this)},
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
dw(){return new A.AB(this.a,new Uint8Array(B.cJ(this.b)))},
gcD(){return D.hx},
gd7(){return null},
tg(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?C.d.oV(x[0],4-(d<<2>>>0))&15:C.d.oV(x[1],4-((d&1)<<2))&15}return x},
vD(d,e){var x,w,v,u
if(d>=this.a)return
x=C.d.a0(C.c.T(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.G(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.G(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.tg(e)},
m(d,e,f){return this.vD(e,f)},
gca(){return this.tg(0)},
gah(){return this.tg(0)},
gaw(){return this.tg(this.a===2?0:1)},
gau(){return this.tg(this.a===2?0:2)},
gaD(){return this.tg(this.a===2?1:3)},
gfi(){return this.a===2?this.tg(0):A.ff(this)},
yA(d,e,f,g){var x,w=this
w.vD(0,d)
x=w.a
if(x===2)w.vD(1,g)
else if(x>2){w.vD(1,e)
w.vD(2,f)
w.vD(3,g)}},
gR(d){return new A.ei(this)},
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
A.vI.prototype={
as1(d,e,f,g){var x=this.a
x.$flags&2&&B.G(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
dw(){return new A.vI(new Uint8Array(B.cJ(this.a)))},
gcD(){return D.cu},
gC(d){return this.a.length},
gd7(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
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
gfi(){var x=this.a
if(x.length===2)x=!C.v.gY(x)?x[0]:0
else x=A.ff(this)
return x},
gR(d){return new A.ei(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.S(this,B.l(this).i("o.E"))
x=x===B.aD(w)}return x},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1}
A.anQ.prototype={}
A.Wq.prototype={}
A.i6.prototype={
L(){return"Format."+this.b}}
A.Bn.prototype={
L(){return"FormatType."+this.b}}
A.IG.prototype={
Dt(d){var x=$.bin()
if(!x.an(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dZ(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.n();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dZ(q,q.r,q.e);q.n();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Dt(o)+"\n"):r+("\t"+j.Dt(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dZ(q,q.r,q.e);o.n();){m=o.d
r+=m+"\n"
if(!q.an(m))q.m(0,m,new A.pA(B.q(v,u),new A.wy(B.q(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dZ(m,m.r,m.e);m.n();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Dt(k)+"\n"):r+("\t"+j.Dt(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.Zk.prototype={}
A.wy.prototype={
asa(d){d.a.aR(0,new A.auy(this))},
an(d){return this.a.an(d)},
h(d,e){var x=this.a
if(!x.an(e))x.m(0,e,new A.pA(B.q(y.S,y.r),new A.wy(B.q(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.pA.prototype={
aOH(d){d.a.aR(0,new A.auz(this))
d.b.a.aR(0,new A.auA(this))},
an(d){return this.a.an(d)},
h(d,e){if(typeof e=="string")e=D.I0.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=D.I0.h(0,e)
if(!B.jm(e))return
if(f instanceof A.BE)this.a.m(0,e,f)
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
gjz(){var x=this.a.h(0,274)
return x==null?null:x.T(0)},
sjz(d){this.a.H(0,274)}}
A.pB.prototype={
L(){return"IfdValueType."+this.b}}
A.BE.prototype={}
A.ZF.prototype={
L(){return"FrameType."+this.b}}
A.iA.prototype={
gdW(){var x=this.x
return x===$?this.x=B.a([],y.g):x},
asd(d,e,f,g){var x,w,v,u=this,t=d.gcD(),s=d.god(),r=d.a
u.a22(g,e,t,s,r==null?null:r.gd7())
t=d.b
if(t!=null)u.b=B.K4(t,y.N,y.u)
t=d.d
if(t!=null){s=y.N
u.d=B.K4(t,s,s)}u.gdW().push(u)
if(!f){x=d.gdW().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.p5(A.a_v((v===$?d.x=B.a([],t):v)[w],e,!1,g))}}},
asb(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.K4(s,y.N,y.u)
s=d.d
if(s!=null){x=y.N
t.d=B.K4(s,x,x)}t.gdW().push(t)
if(!e&&d.gdW().length>1){w=d.gdW().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.p5(A.mq((u===$?d.x=B.a([],s):u)[v],!1,!1))}}},
asc(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdW().push(j)
if(a5>4)throw B.k(A.bl_("An Image can only have 1-4 channels."))
if(a5===3)a6=D.oG
else if(a5===4)a6=D.oF
else{x=a5===1?D.uS:D.uR
a6=x}if(a5===1)a6=D.uS
else if(a5===2)a6=D.uR
else if(a5===3){if(a6!==D.oG&&a6!==D.uQ)a6=D.oG}else if(a5===4)if(a6!==D.uN&&a6!==D.oF&&a6!==D.uO&&a6!==D.uP)a6=D.oF
j.a4B(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.ds(x.gaH(x))
v=J.hU(e,f,null)
if(h===D.ht)a9=C.c.e3(b1*a5/8)
else if(h===D.hu){x=C.c.e3(b1*a5/4)
a9=x}else{x=b1*a5
if(h===D.hx)x=C.c.e3(x/2)
else{u=D.k8A.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.giZ()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)C.v.fM(w,r,r+s,B.Eh(v,q,q+s))
if(a5===3&&a6===D.uQ)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gah()
o.sah(o.gau())
o.sau(n)}else{x=a5===4
if(x&&a6===D.uO)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gah()
m=o.gaw()
l=o.gau()
o.sah(o.gaD())
o.saw(l)
o.sau(m)
o.saD(n)}else if(x&&a6===D.uP)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gah()
m=o.gaw()
l=o.gau()
o.sah(o.gaD())
o.saw(n)
o.sau(m)
o.saD(l)}else if(x&&a6===D.uN)for(x=j.a,x=x.gR(x);x.n();){o=x.gI()
n=o.gah()
m=o.gaw()
l=o.gau()
k=o.gaD()
o.sah(l)
o.saw(m)
o.sau(n)
o.saD(k)}}},
p5(d){var x=this
d.z=x.gdW().length
if(x.gdW().length===0||C.b.gag(x.gdW())!==d)x.gdW().push(d)
return d},
a4B(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.k(B.c1("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.Zj(f)
this.a22(d,e,g,i,j)},
a22(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=C.c.e3(d*g/8)
w=new A.BG($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.e3(d/8)
w=new A.BG($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=C.c.e3(d*(g<<1>>>0)/8)
w=new A.BI($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.e3(d/4)
w=new A.BI($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?C.c.e3(d*1.5):C.c.e3(d/2)
w=new A.BJ($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.e3(d/2)
w=new A.BJ($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.pC(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.pC(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.BH(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.BH(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=new A.Jx(new Uint32Array(d*e*g),d,e,g)
break
case 6:v.a=new A.Jw(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.Ju(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.Jv(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=new A.Jr(new Uint16Array(d*e*g),d,e,g)
break
case 10:v.a=new A.Js(new Float32Array(d*e*g),d,e,g)
break
case 11:v.a=new A.Jt(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gdq()+", "+x.gbm()+", "+x.gcD().b+", "+x.god()+")"},
gdq(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbm(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gcD(){var x=this.a
x=x==null?null:x.gcD()
return x==null?D.cu:x},
gjS(){var x=this.a
x=x==null?null:x.gjS()
return x==null?D.fj:x},
gnV(){var x=this.e
return x==null?this.e=new A.IG(B.q(y.N,y.P)):x},
gR(d){var x=this.a
return x.gR(x)},
y4(){var x=this.a
x=x==null?null:J.ds(x.gaH(x))
if(x==null){x=this.a
x=x==null?null:x.gaH(x)
if(x==null)x=C.v.gaH(new Uint8Array(0))
x=J.ds(x)}return x},
god(){var x=this.a
x=x==null?null:x.gd7()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gBK(){var x=this.a
return(x==null?null:x.gd7())!=null},
hE(d,e,f,g){var x=this.a
x=x==null?null:x.hE(d,e,f,g)
if(x==null)x=new A.vI(new Uint8Array(0))
return x},
cP(d,e,f){var x=this.a
x=x==null?null:x.cP(d,e,f)
return x==null?new A.f8():x},
kf(d,e){return this.cP(d,e,null)},
f3(d,e){if(d<0||d>=this.gdq()||e<0||e>=this.gbm())return new A.f8()
return this.cP(d,e,null)},
XS(d,e,f){switch(f.a){case 0:return this.f3(C.c.T(d),C.c.T(e))
case 1:case 3:return this.alP(d,e)
case 2:return this.alO(d,e)}},
alP(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=C.c.T(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=C.c.T(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.auU(v,u)
t=e.f3(a0,x)
s=w>=e.gbm()?t:e.f3(a0,w)
r=a1>=e.gdq()?t:e.f3(a1,x)
q=a1>=e.gdq()||w>=e.gbm()?t:e.f3(a1,w)
p=t.gaD()
o=r.gaD()
n=s.gaD()
m=q.gaD()
l=d.$4(p,o,n,m)
if(e.god()===2||e.god()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gaD()
o=r.gaD()
n=s.gaD()
m=q.gaD()
d=t.gah()
j=r.gah()
i=s.gah()
h=q.gah()
g=A.Uq(d,j,i,h,p,o,n,m,v,u,l)
d=t.gaw()
j=r.gaw()
i=s.gaw()
h=q.gaw()
f=A.Uq(d,j,i,h,p,o,n,m,v,u,l)
d=t.gau()
j=r.gau()
i=s.gau()
h=q.gau()
return e.hE(g,f,A.Uq(d,j,i,h,p,o,n,m,v,u,l),l)}return e.hE(d.$4(t.gah(),r.gah(),s.gah(),q.gah()),d.$4(t.gaw(),r.gaw(),s.gaw(),q.gaw()),d.$4(t.gau(),r.gau(),s.gau(),q.gau()),l)},
alO(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=C.c.T(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=C.c.T(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.auT()
r=e8.f3(f0,x)
q=r.gaD()
p=f1<0
o=!p
n=!o||w<0?r:e8.f3(f1,w)
m=w<0
l=m?r:e8.f3(f0,w)
k=m||f2>=e8.gdq()?r:e8.f3(f2,w)
j=f3>=e8.gdq()||m?r:e8.f3(f3,w)
i=n.gaD()
h=l.gaD()
g=k.gaD()
f=j.gaD()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.f3(f1,x)
a1=f2>=e8.gdq()?r:e8.f3(f2,x)
a2=f3>=e8.gdq()?r:e8.f3(f3,x)
a3=a0.gaD()
a4=a1.gaD()
a5=a2.gaD()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gbm()?r:e8.f3(f1,v)
a9=v>=e8.gbm()?r:e8.f3(f0,v)
b0=f2>=e8.gdq()||v>=e8.gbm()?r:e8.f3(f2,v)
b1=f3>=e8.gdq()||v>=e8.gbm()?r:e8.f3(f3,v)
b2=a8.gaD()
b3=a9.gaD()
b4=b0.gaD()
b5=b1.gaD()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gbm()?r:e8.f3(f1,u)
b9=u>=e8.gbm()?r:e8.f3(f0,u)
c0=f2>=e8.gdq()||u>=e8.gbm()?r:e8.f3(f2,u)
c1=f3>=e8.gdq()||u>=e8.gbm()?r:e8.f3(f3,u)
c2=b8.gaD()
c3=b9.gaD()
c4=c0.gaD()
c5=c1.gaD()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjS()!==D.ly
p=e8.a
d0=p==null?null:p.gdm()
if(d0==null)d0=0
d1=e8.gjS()===D.lx?-d0-1:0
if(e8.god()===2||e8.god()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aMq(B.a([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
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
return e8.hE(e9,p,o,m)}return e8.hE(e5,e6,e7,c8)},
aMq(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gaD()
p[w]=v
if(v!==0)x=(x|C.d.lf(1,w))>>>0}u=A.brA(p,e,f)
for(w=0;w<16;++w){t=d[w].gah()
o[w]=t}s=A.bdQ(A.bgl(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gaw()
o[w]=t}r=A.bdQ(A.bgl(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gau()
o[w]=t}q=A.bdQ(A.bgl(o,p,u,g),o,x)
if(!h)return this.hE(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.hE(s,r,q,t)},
yz(d,e,f){var x=this.a,w=x==null?null:x.gd7()
if(w!=null){x=this.a
if(x!=null)x.kX(d,e,A.Ux(w,f))
return}x=this.a
if(x!=null)x.il(d,e,f.gah(),f.gaw(),f.gau(),f.gaD())},
abE(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gcD()
x=D.Ir.h(0,a3)
w=!1
if(a3===a1.gcD())if(a5===a1.god()){v=a1.a
w=(v==null?a2:v.gd7())==null}if(w){u=A.mq(a1,!1,!1)
return u}w=a1.gdW()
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
p=p==null?a2:A.Zj(p)
u=A.bdO(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.K4(q,v,v):a2
q=u.a
n=q==null?a2:q.gd7()
q=u.a
q=q==null?a2:q.gd7()
m=q==null?a2:q.gcD()
if(m==null)m=a3
if(n!=null){l=B.q(s,s)
q=r.a
k=q==null?a2:q.cP(0,0,a2)
if(k==null)k=new A.f8()
for(q=u.a,q=q.gR(q),p=n.b>3,j=0;q.n();){i=q.gI()
h=C.c.af(k.glE()*255)
g=C.c.af(k.gkU()*255)
f=C.c.af(k.glm()*255)
e=p?C.c.af(k.gli()*255):0
d=(C.d.a0(h,0,255)|C.d.a0(g,0,255)<<8|C.d.a0(f,0,255)<<16|C.d.a0(e,0,255)<<24)>>>0
if(l.an(d)){o=l.h(0,d)
o.toString
i.sca(o)}else{l.m(0,d,j)
i.sca(j)
a0=A.brq(k,x,m,a5,a2)
if(p)n.aYQ(j,a0.gah(),a0.gaw(),a0.gau(),a0.gaD())
else n.aYP(j,a0.gah(),a0.gaw(),a0.gau());++j}k.n()}}else if(!A.bAR(r,u,x))A.bl2(r,u,x)
t=u
break}t.toString
return t},
aOF(d,e){return this.abE(null,d,e)}}
A.ia.prototype={
gd7(){return null}}
A.Jr.prototype={
m8(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.cJ(w))
return new A.Jr(w,x.a,x.b,x.c)},
gcD(){return D.hy},
gjS(){return D.ly},
gaH(d){return C.df.gaH(this.d)},
gm4(){return 16},
giZ(){return this.a*this.c*2},
gR(d){return A.bmA(this)},
gC(d){return this.d.byteLength},
gdm(){return 1},
hE(d,e,f,g){var x=new Uint16Array(4),w=new A.Aq(x)
x[0]=A.hB(d)
x[1]=A.hB(e)
x[2]=A.hB(f)
x[3]=A.hB(g)
x=w
return x},
cP(d,e,f){var x,w
if(f==null||!(f instanceof A.xh)||f.d!==this)f=A.bmA(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x=this.c,w=this.d,v=A.hB(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
il(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hB(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=A.hB(i)
else if(x>2){v[w+1]=A.hB(g)
v[w+2]=A.hB(h)
if(x>3)v[w+3]=A.hB(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.Js.prototype={
m8(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.cJ(w))
return new A.Js(w,x.a,x.b,x.c)},
gcD(){return D.hv},
gjS(){return D.ly},
gaH(d){return C.fD.gaH(this.d)},
gm4(){return 32},
gR(d){return A.bmB(this)},
gC(d){return this.d.byteLength},
gdm(){return 1},
giZ(){return this.a*this.c*4},
hE(d,e,f,g){var x=A.by4(d,e,f,g)
return x},
cP(d,e,f){var x,w
if(f==null||!(f instanceof A.xi)||f.d!==this)f=A.bmB(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=f},
il(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.G(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.Jt.prototype={
m8(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.cJ(w))
return new A.Jt(w,x.a,x.b,x.c)},
gcD(){return D.hw},
gjS(){return D.ly},
gaH(d){return C.hY.gaH(this.d)},
gC(d){return this.d.byteLength},
gm4(){return 64},
gR(d){return A.bmC(this)},
gdm(){return 1},
giZ(){return this.a*this.c*8},
hE(d,e,f,g){var x=new Float64Array(4),w=new A.As(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cP(d,e,f){var x,w
if(f==null||!(f instanceof A.xj)||f.d!==this)f=A.bmC(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=f},
il(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.G(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.Ju.prototype={
m8(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.cJ(w))
return new A.Ju(w,x.a,x.b,x.c)},
gcD(){return D.je},
gjS(){return D.lx},
gaH(d){return C.mX.gaH(this.d)},
gR(d){return A.bmD(this)},
gC(d){return this.d.byteLength},
gdm(){return 32767},
gm4(){return 16},
giZ(){return this.a*this.c*2},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int16Array(4),s=new A.At(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cP(d,e,f){var x,w
if(f==null||!(f instanceof A.xk)||f.d!==this)f=A.bmD(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
il(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.Jv.prototype={
m8(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.cJ(w))
return new A.Jv(w,x.a,x.b,x.c)},
gcD(){return D.jf},
gjS(){return D.lx},
gaH(d){return C.ch.gaH(this.d)},
gm4(){return 32},
giZ(){return this.a*this.c*4},
gR(d){return A.bmE(this)},
gC(d){return this.d.byteLength},
gdm(){return 2147483647},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int32Array(4),s=new A.Au(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cP(d,e,f){var x,w
if(f==null||!(f instanceof A.xl)||f.d!==this)f=A.bmE(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
il(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.Jw.prototype={
m8(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.cJ(w))
return new A.Jw(w,x.a,x.b,x.c)},
gcD(){return D.jd},
gjS(){return D.lx},
gaH(d){return C.mY.gaH(this.d)},
giZ(){return this.a*this.c},
gR(d){return A.bmF(this)},
gC(d){return this.d.byteLength},
gdm(){return 127},
gm4(){return 8},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int8Array(4),s=new A.Av(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cP(d,e,f){var x,w
if(f==null||!(f instanceof A.xm)||f.d!==this)f=A.bmF(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*(this.a*x)+d*x]=v},
il(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.BG.prototype={
aYU(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aJ()
this.d=x},
m8(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cJ(v))}x=w.f
x=x==null?null:x.dw()
return new A.BG(v,w.e,x,w.a,w.b,w.c)},
gcD(){return D.ht},
gjS(){return D.fj},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdm(){var x=this.f
x=x==null?null:x.gdm()
return x==null?1:x},
gaH(d){var x=this.d
x===$&&B.b()
return C.v.gaH(x)},
gm4(){return 1},
gR(d){return A.aBT(this)},
hE(d,e,f,g){var x=new A.Ax(4,0)
x.yA(C.c.T(d),C.c.T(e),C.c.T(f),C.c.T(g))
return x},
cP(d,e,f){if(f==null||!(f instanceof A.xn)||f.f!==this)f=A.aBT(this)
f.mG(d,e)
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aBT(w):x).mG(d,e)
w.r.iu(0,f)},
il(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aBT(v):x).mG(d,e)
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
A.BH.prototype={
m8(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.cJ(v))
x=w.e
x=x==null?null:x.dw()
return new A.BH(v,x,w.a,w.b,w.c)},
gcD(){return D.jb},
gjS(){return D.fj},
gaH(d){return C.df.gaH(this.d)},
gm4(){return 16},
gdm(){var x=this.e
x=x==null?null:x.gdm()
return x==null?65535:x},
giZ(){return this.a*this.c*2},
gR(d){return A.bmG(this)},
gC(d){return this.d.byteLength},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Uint16Array(4),s=new A.Ay(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cP(d,e,f){var x,w
if(f==null||!(f instanceof A.xo)||f.d!==this)f=A.bmG(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
il(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gd7(){return this.e}}
A.BI.prototype={
aYV(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aJ()
this.d=x},
m8(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cJ(v))}x=w.f
x=x==null?null:x.dw()
return new A.BI(v,w.e,x,w.a,w.b,w.c)},
gcD(){return D.hu},
gjS(){return D.fj},
gm4(){return 2},
gaH(d){var x=this.d
x===$&&B.b()
return C.v.gaH(x)},
gR(d){return A.aBU(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdm(){var x=this.f
x=x==null?null:x.gdm()
return x==null?3:x},
hE(d,e,f,g){var x=new A.Az(4,0)
x.yA(C.c.T(d),C.c.T(e),C.c.T(f),C.c.T(g))
return x},
cP(d,e,f){if(f==null||!(f instanceof A.xp)||f.f!==this)f=A.aBU(this)
f.mG(d,e)
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aBU(w):x).mG(d,e)
w.r.iv(0,f)},
il(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aBU(v):x).mG(d,e)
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
A.Jx.prototype={
m8(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.cJ(w))
return new A.Jx(w,x.a,x.b,x.c)},
gcD(){return D.jc},
gjS(){return D.fj},
gaH(d){return C.hZ.gaH(this.d)},
giZ(){return this.a*this.c*4},
gm4(){return 32},
gdm(){return 4294967295},
gR(d){return A.bmH(this)},
gC(d){return this.d.byteLength},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Uint32Array(4),s=new A.AA(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cP(d,e,f){var x,w
if(f==null||!(f instanceof A.xq)||f.d!==this)f=A.bmH(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*this.a*x+d*x]=v},
il(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.BJ.prototype={
aYW(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aJ()
this.d=x},
m8(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cJ(v))}x=w.f
x=x==null?null:x.dw()
return new A.BJ(v,w.e,x,w.a,w.b,w.c)},
gcD(){return D.hx},
gjS(){return D.fj},
gaH(d){var x=this.d
x===$&&B.b()
return C.v.gaH(x)},
gR(d){return A.aBV(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdm(){var x=this.f
x=x==null?null:x.gdm()
return x==null?15:x},
gm4(){return 4},
hE(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new A.AB(4,new Uint8Array(2))
t.yA(x,w,v,u)
x=t
return x},
cP(d,e,f){if(f==null||!(f instanceof A.xr)||f.e!==this)f=A.aBV(this)
f.mG(d,e)
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aBV(w):x).mG(d,e)
w.r.iy(0,f)},
il(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aBV(v):x).mG(d,e)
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
A.pC.prototype={
m8(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.cJ(v))
x=w.e
x=x==null?null:x.dw()
return new A.pC(v,x,w.a,w.b,w.c)},
gcD(){return D.cu},
gjS(){return D.fj},
gaH(d){return C.v.gaH(this.d)},
giZ(){return this.a*this.c},
gm4(){return 8},
gR(d){return A.bmI(this)},
gC(d){return this.d.byteLength},
gdm(){var x=this.e
x=x==null?null:x.gdm()
return x==null?255:x},
hE(d,e,f,g){var x=C.c.T(C.c.a0(d,0,255)),w=C.c.T(C.c.a0(e,0,255)),v=C.c.T(C.c.a0(f,0,255)),u=C.c.T(C.c.a0(g,0,255)),t=new A.Wq(new Uint8Array(4))
t.as1(x,w,v,u)
x=t
return x},
cP(d,e,f){var x,w
if(f==null||!(f instanceof A.xs)||f.d!==this)f=A.bmI(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
kf(d,e){return this.cP(d,e,null)},
kX(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.G(w)
w[e*(this.a*x)+d*x]=v},
il(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.G(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gd7(){return this.e}}
A.BT.prototype={
L(){return"Interpolation."+this.b}}
A.xh.prototype={
dw(){var x=this
return new A.xh(x.a,x.b,x.c,x.d)},
gcD(){return D.hy},
gC(d){return this.d.c},
gd7(){return null},
gkd(){return this.a},
glK(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.hc
w=(x!=null?x:A.ix())[w]}else w=0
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
x=$.hc
w=(x!=null?x:A.ix())[w]}else w=0
return w},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hB(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.hc
x=(w!=null?w:A.ix())[x]}else if(w>1){x=x.d[this.c+1]
w=$.hc
x=(w!=null?w:A.ix())[x]}else x=0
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
w=$.hc
x=(w!=null?w:A.ix())[x]}else if(w>2){x=x.d[this.c+2]
w=$.hc
x=(w!=null?w:A.ix())[x]}else x=0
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
w=$.hc
x=(w!=null?w:A.ix())[x]}else if(w>3){x=x.d[this.c+3]
w=$.hc
x=(w!=null?w:A.ix())[x]}else x=1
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
glE(){return this.gah()/1},
gkU(){return this.gaw()/1},
glm(){return this.gau()/1},
gli(){return this.gaD()/1},
gfi(){return this.d.c===2?this.gah():A.ff(this)},
dd(d){var x=this
if(x.d.c>0){x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xh){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bh(e)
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
A.xi.prototype={
dw(){var x=this
return new A.xi(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcD(){return D.hv},
gkd(){return this.a},
glK(){return this.b},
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
glE(){return this.gah()/1},
gkU(){return this.gaw()/1},
glm(){return this.gau()/1},
gli(){return this.gaD()/1},
gfi(){return this.d.c===2?this.gah():A.ff(this)},
dd(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xi){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bh(e)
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
A.xj.prototype={
dw(){var x=this
return new A.xj(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcD(){return D.hw},
gkd(){return this.a},
glK(){return this.b},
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
glE(){return this.gah()/1},
gkU(){return this.gaw()/1},
glm(){return this.gau()/1},
gli(){return this.gaD()/1},
gfi(){return this.d.c===2?this.gah():A.ff(this)},
dd(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xj){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bh(e)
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
A.xk.prototype={
dw(){var x=this
return new A.xk(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcD(){return D.je},
gkd(){return this.a},
glK(){return this.b},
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
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w,v=this.d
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
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:32767
return x},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glE(){return this.gah()/32767},
gkU(){return this.gaw()/32767},
glm(){return this.gau()/32767},
gli(){return this.gaD()/32767},
gfi(){return this.d.c===2?this.gah():A.ff(this)},
dd(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xk){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bh(e)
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
A.xl.prototype={
dw(){var x=this
return new A.xl(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcD(){return D.jf},
gkd(){return this.a},
glK(){return this.b},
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
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w,v=this.d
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
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:2147483647
return x},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glE(){return this.gah()/2147483647},
gkU(){return this.gaw()/2147483647},
glm(){return this.gau()/2147483647},
gli(){return this.gaD()/2147483647},
gfi(){return this.d.c===2?this.gah():A.ff(this)},
dd(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xl){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bh(e)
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
dw(){var x=this
return new A.xm(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcD(){return D.jd},
gkd(){return this.a},
glK(){return this.b},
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
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w,v=this.d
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
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:127
return x},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glE(){return this.gah()/127},
gkU(){return this.gaw()/127},
glm(){return this.gau()/127},
gli(){return this.gaD()/127},
gfi(){return this.d.c===2?this.gah():A.ff(this)},
dd(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xm){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bh(e)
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
dw(){var x=this
return new A.xn(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.f.f},
gcD(){return D.ht},
gkd(){return this.a},
glK(){return this.b},
mG(d,e){var x,w,v=this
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
FY(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
if(w>=x.length)return 0
return C.d.oV(x[w],v)&1},
kr(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FY(d):0
else x=w.Dh(this.FY(0),d)
return x},
iu(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a0(C.c.T(e),0,1)
s=D.d2R[w]
v=C.d.j8(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kr(e)},
m(d,e,f){return this.iu(e,f)},
gca(){return this.FY(0)},
sca(d){this.iu(0,d)},
gah(){return this.kr(0)},
sah(d){this.iu(0,d)},
gaw(){return this.f.c===2?this.kr(0):this.kr(1)},
saw(d){this.iu(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.kr(0):this.kr(2)},
sau(d){this.iu(this.f.c===2?0:2,d)},
gaD(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.v8(x.FY(0))
else{v=w.c
if(v===2)w=x.kr(1)
else w=v<4?w.gdm():x.kr(3)}return w},
saD(d){this.iu(this.f.c===2?1:3,d)},
glE(){return this.kr(0)/this.f.gdm()},
gkU(){return this.gaw()/this.f.gdm()},
glm(){return this.gau()/this.f.gdm()},
gli(){return this.gaD()/this.f.gdm()},
gfi(){return this.f.c===2?this.kr(0):A.ff(this)},
dd(d){var x=this,w=x.f,v=w.f
if(v!=null)x.iu(0,A.Ux(v,d))
else{x.iu(0,d.gah())
v=d.gaw()
w=w.c===2
x.iu(w?0:1,v)
v=d.gau()
x.iu(w?0:2,v)
v=d.gaD()
x.iu(w?1:3,v)}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xn){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.kr(0)!==x.h(e,0))return!1
if(v>1){if(u.kr(1)!==x.h(e,1))return!1
if(v>2){if(u.kr(2)!==x.h(e,2))return!1
if(v>3)if(u.kr(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xo.prototype={
dw(){var x=this
return new A.xo(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.d.e},
gcD(){return D.jb},
gkd(){return this.a},
glK(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eC(d){var x=this.d,w=x.e
if(w!=null)x=w.Dh(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eC(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(f)
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){this.sah(d)},
gah(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.Li(x.d[this.c])
return x},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.Lb(w.d[x.c])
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
else w=v>2?w.d[x.c+2]:0}else w=v.L6(w.d[x.c])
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
gaD(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:w.gdm()}else w=v.v8(w.d[x.c])
return w},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glE(){return this.gah()/this.d.gdm()},
gkU(){return this.gaw()/this.d.gdm()},
glm(){return this.gau()/this.d.gdm()},
gli(){return this.gaD()/this.d.gdm()},
gfi(){return this.d.c===2?this.gah():A.ff(this)},
dd(d){var x=this,w=x.d.e
if(w!=null)x.sah(A.Ux(w,d))
else{x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xo){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.eC(0)!==x.h(e,0))return!1
if(v>1){if(u.eC(1)!==x.h(e,1))return!1
if(v>2){if(u.eC(2)!==x.h(e,2))return!1
if(v>3)if(u.eC(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xp.prototype={
dw(){var x=this
return new A.xp(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.f.f},
gcD(){return D.hu},
gaaL(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gkd(){return this.a},
glK(){return this.b},
mG(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.gaaL()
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
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.gaaL()
x.d=w&7
x.c=x.e+C.d.bU(w,3)}w=x.c
v=v.d
v===$&&B.b()
return w<v.length},
FZ(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
return C.d.oV(x[w],v)&3},
ks(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FZ(d):0
else x=w.Dh(this.FZ(0),d)
return x},
iv(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a0(C.c.T(e),0,3)
s=D.agG[C.d.bU(w,1)]
v=C.d.j8(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ks(e)},
m(d,e,f){return this.iv(e,f)},
gca(){return this.FZ(0)},
sca(d){this.iv(0,d)},
gah(){return this.ks(0)},
sah(d){this.iv(0,d)},
gaw(){return this.f.c===2?this.ks(0):this.ks(1)},
saw(d){this.iv(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.ks(0):this.ks(2)},
sau(d){this.iv(this.f.c===2?0:2,d)},
gaD(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.v8(x.FZ(0))
else{v=w.c
if(v===2)w=x.ks(1)
else w=v<4?w.gdm():x.ks(3)}return w},
saD(d){this.iv(this.f.c===2?1:3,d)},
glE(){return this.ks(0)/this.f.gdm()},
gkU(){return this.gaw()/this.f.gdm()},
glm(){return this.gau()/this.f.gdm()},
gli(){return this.gaD()/this.f.gdm()},
gfi(){return this.f.c===2?this.ks(0):A.ff(this)},
dd(d){var x=this,w=x.f,v=w.f
if(v!=null)x.iv(0,A.Ux(v,d))
else{x.iv(0,d.gah())
v=d.gaw()
w=w.c===2
x.iv(w?0:1,v)
v=d.gau()
x.iv(w?0:2,v)
v=d.gaD()
x.iv(w?1:3,v)}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xp){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.ks(0)!==x.h(e,0))return!1
if(v>1){if(u.ks(1)!==x.h(e,1))return!1
if(v>2){if(u.ks(2)!==x.h(e,2))return!1
if(v>3)if(u.ks(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xq.prototype={
dw(){var x=this
return new A.xq(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd7(){return null},
gcD(){return D.jc},
gkd(){return this.a},
glK(){return this.b},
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
gca(){return this.gah()},
sca(d){this.sah(d)},
gah(){var x=this.d
return x.c>0?x.d[this.c]:0},
sah(d){var x,w,v=this.d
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
gaD(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:4294967295
return x},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.G(w)
w[v+3]=x}},
glE(){return this.gah()/4294967295},
gkU(){return this.gaw()/4294967295},
glm(){return this.gau()/4294967295},
gli(){return this.gaD()/4294967295},
gfi(){return this.d.c===2?this.gah():A.ff(this)},
dd(d){var x=this
x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xq){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=J.bh(e)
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
dw(){var x=this
return new A.xr(x.a,x.b,x.c,x.d,x.e)},
gC(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.e.f},
gcD(){return D.hx},
gkd(){return this.a},
glK(){return this.b},
mG(d,e){var x,w,v,u=this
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
G_(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.b()
return C.d.oV(x[w],v)&15},
kp(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.G_(d):0
else x=w.Dh(this.G_(0),d)
return x},
iy(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a0(C.c.T(e),0,15)
s=w===4?15:240
v=C.d.j8(t,w)
r=r.d
r.$flags&2&&B.G(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kp(e)},
m(d,e,f){return this.iy(e,f)},
gca(){return this.G_(0)},
sca(d){this.iy(0,d)},
gah(){return this.kp(0)},
sah(d){this.iy(0,d)},
gaw(){return this.e.c===2?this.kp(0):this.kp(1)},
saw(d){this.iy(this.e.c===2?0:1,d)},
gau(){return this.e.c===2?this.kp(0):this.kp(2)},
sau(d){this.iy(this.e.c===2?0:2,d)},
gaD(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.v8(x.G_(0))
else{v=w.c
if(v===2)w=x.kp(1)
else w=v<4?w.gdm():x.kp(3)}return w},
saD(d){this.iy(this.e.c===2?1:3,d)},
glE(){return this.kp(0)/this.e.gdm()},
gkU(){return this.gaw()/this.e.gdm()},
glm(){return this.gau()/this.e.gdm()},
gli(){return this.gaD()/this.e.gdm()},
gfi(){return this.e.c===2?this.kp(0):A.ff(this)},
dd(d){var x=this,w=x.e,v=w.f
if(v!=null)x.iy(0,A.Ux(v,d))
else{x.iy(0,d.gah())
v=d.gaw()
w=w.c===2
x.iy(w?0:1,v)
v=d.gau()
x.iy(w?0:2,v)
v=d.gaD()
x.iy(w?1:3,v)}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xr){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){v=u.e.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.kp(0)!==x.h(e,0))return!1
if(v>1){if(u.kp(1)!==x.h(e,1))return!1
if(v>2){if(u.kp(2)!==x.h(e,2))return!1
if(v>3)if(u.kp(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.xs.prototype={
dw(){var x=this
return new A.xs(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd7(){return this.d.e},
gcD(){return D.cu},
gkd(){return this.a},
glK(){return this.b},
gI(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eC(d){var x=this.d,w=x.e
if(w!=null)x=w.Dh(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eC(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(C.c.a0(f,0,255))
v.$flags&2&&B.G(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){var x=this.d.d,w=this.c,v=C.c.T(C.c.a0(d,0,255))
x.$flags&2&&B.G(x)
x[w]=v},
gah(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.Li(x.d[this.c])
return x},
sah(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(C.c.a0(d,0,255))
v.$flags&2&&B.G(v)
v[x]=w}},
gaw(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.Lb(w.d[x.c])
return w},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.a0(d,0,255))
w.$flags&2&&B.G(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(C.c.a0(d,0,255))
w.$flags&2&&B.G(w)
w[v+1]=x}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.L6(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.a0(d,0,255))
w.$flags&2&&B.G(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(C.c.a0(d,0,255))
w.$flags&2&&B.G(w)
w[v+2]=x}},
gaD(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.v8(w.d[x.c])
return w},
saD(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.a0(d,0,255))
w.$flags&2&&B.G(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(C.c.a0(d,0,255))
w.$flags&2&&B.G(w)
w[v+3]=x}},
glE(){return this.gah()/this.d.gdm()},
gkU(){return this.gaw()/this.d.gdm()},
glm(){return this.gau()/this.d.gdm()},
gli(){return this.gaD()/this.d.gdm()},
gfi(){return this.d.c===2?this.gah():A.ff(this)},
dd(d){var x=this,w=x.d.e
if(w!=null)x.sca(A.Ux(w,d))
else{x.sah(d.gah())
x.saw(d.gaw())
x.sau(d.gau())
x.saD(d.gaD())}},
gR(d){return new A.ei(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xs){x=B.S(u,B.l(u).i("o.E"))
x=B.aD(x)
w=B.S(e,B.l(e).i("o.E"))
return x===B.aD(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bh(e)
if(x.gC(e)!==v)return!1
if(u.eC(0)!==x.h(e,0))return!1
if(v>1){if(u.eC(1)!==x.h(e,1))return!1
if(v>2){if(u.eC(2)!==x.h(e,2))return!1
if(v>3)if(u.eC(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.S(this,B.l(this).i("o.E"))
return B.aD(x)},
$icc:1,
$ica:1}
A.f8.prototype={
dw(){return new A.f8()},
gkd(){return 0},
glK(){return 0},
gC(d){return 0},
gcD(){return D.cu},
gd7(){return null},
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
glE(){return 0},
gkU(){return 0},
glm(){return 0},
gli(){return 0},
gfi(){return 0},
dd(d){},
gI(){return this},
n(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.f8},
gv(d){return 0},
gR(d){return new A.ei(this)},
$icc:1,
$ica:1}
A.aW7.prototype={
asv(d,e){var x=this,w=d.a.giZ(),v=x.b,u=(d.gdq()-1)*v,t=(d.gbm()-1)*w,s=x.e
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
A.ali.prototype={
anB(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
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
A.Zv.prototype={
L(){return"FlipDirection."+this.b}}
A.a_z.prototype={
k(d){return"ImageException: "+this.a},
$ibP:1}
A.tK.prototype={
a8(){return new A.adU(B.a([],y._),B.aks())}}
A.adU.prototype={
w9(d){return this.aIA(d)},
aIA(a0){var x=0,w=B.A(y.o),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$w9=B.B(function(a1,a2){if(a1===1){u.push(a2)
x=v}for(;;)switch(x){case 0:e=s.c
e.toString
e=B.b4(e,C.N,y.J)
e.toString
r=e
q=s.c.aN(y.cB).f
s.V(new A.aWC(s))
x=2
return B.v(B.wl(C.ct,y.o),$async$w9)
case 2:v=4
p=B.a([],y.a7)
for(e=s.w,j=e.length,i=y.cU,h=0;h<e.length;e.length===j||(0,B.u)(e),++h){o=e[h]
g=$.a6.ai$.x.h(0,o).ga6()
g.toString
J.dj(p,i.a(g))}x=7
return B.v(A.akv(p),$async$w9)
case 7:n=a2
p=B.b5('[\\\\/:*?"<>|]',!0,!1,!1)
m=C.e.fA(B.dF(a0.b,p," "))
p=J.cz(m)===0?"kundali":B.n(m)+" - kundali"
x=8
return B.v($.bt1().vh(null,n,C.Qx,null,p+".pdf",null,C.R3,"application/pdf",null,C.Rw,C.Rx),$async$w9)
case 8:l=a2
if(l!=null)q.LZ(B.aJ9(null,null,null,null,null,C.G,null,B.R(r.gahm(),null,null,null,null,null,null,null,null),null,C.pj,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
d=u.pop()
k=B.ae(d)
B.bsq().$1("PDF: "+B.n(k))
q.LZ(B.aJ9(null,null,null,null,null,C.G,null,B.R(r.gahl(),null,null,null,null,null,null,null,null),null,C.pj,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.V(new A.aWD(s))
x=t.pop()
break
case 6:return B.y(null,w)
case 1:return B.x(u.at(-1),w)}})
return B.z($async$w9,w)},
F(d){var x,w,v,u,t,s=this,r=null,q=B.b4(d,C.N,y.J)
q.toString
x=s.ghz().eB($.akW().$1(s.a.d),y.F)
w=B.ju(x)
v=B.vm(r,B.A_(r,new A.aWE(s,d)),B.R(q.gHo(),r,r,r,r,r,r,r,r),r)
u=w==null
if(u)t=r
else{t=s.y?B.N9(new B.p9(2,r,r,B.L(d).ax.c,r,r,r,r),20):D.Xy
t=B.arw(t,B.R(q.gId(),r,r,r,r,r,r,r,r),new A.aWF(s,w))}if(u){if(x.gjx())q=C.iN
else q=B.R(x.gky()!=null?q.gHR():q.gAJ(),r,r,r,r,r,r,r,r)
q=B.ce(q,r,r)}else q=B.aso(new A.aWG(s,w,q),s.x,y.cg)
return B.oj(v,r,q,t,C.uI,r)},
aG7(d){var x,w,v,u,t,s,r=null
for(x=this.w,w=y.cl;x.length<d.length;)x.push(new B.bD(r,w))
w=B.a([],y.p)
for(v=B.fk(d,0,y.l),u=J.b1(v.a),v=v.b,t=new B.eu(u,v);t.n();){s=t.c
s=s>=0?new B.h(v+s,u.gI()):B.a2(B.bV())
w.push(new B.aQ(C.vK,new B.kr(C.kA,C.K,new B.fD(s.b,x[s.a]),r),r))}return B.kT(B.ce(new B.cG(new B.a5(0,640,0,1/0),B.aB(w,C.o,C.h,C.i,0),r),r,r),r,D.VK,C.a3)}}
A.aaE.prototype={
F(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.H.a(B.L(a1).c.h(0,B.ak(y.x)))
a0.toString
x=B.b4(a1,C.N,y.J)
x.toString
w=new B.cV(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aQ8(this)
s=this.c
s=B.Os(s.y,s.d)
r=B.eN(s,0,B.ir(9,"count",y.S),B.Z(s).c).eU(0)
x=x.gac7()
s=v.h(0,600)
s.toString
q=y.p
s=B.a([B.R(x,d,d,d,d,B.ai(s,13,C.j,1.4,d),d,d,d),C.an],q)
for(p=0;p<r.length;p=o){x=B.a([],q)
for(o=p+3,n=p;n<o;++n){m=B.a([],q)
if(n>p)m.push(C.fO)
if(n>=r.length)l=C.k3
else{l=w.cS(r[n].a)
l=B.a([B.R(l,d,d,d,d,B.c5().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,C.R,15,C.A,$.ao?1.5499999999999998:1.4,d),d,d,d),B.bI(d,d,C.q,a0,d,d,d,1.2,d,d,d,d,d),C.c8],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.u)(k),++i){h=k[i]
g=w.cS(h.a)
g=B.R(g,d,d,d,d,B.c5().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,C.R,13,C.j,$.ao?1.5499999999999998:1.4,d),d,d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.b0(B.a([g,B.R(f,d,d,d,d,B.c5().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.R,13,C.j,$.ao?1.5499999999999998:1.4,d),d,d,d)],q),C.o,C.ea,C.i,0))}l=B.aB(l,C.aq,C.h,C.i,0)}m.push(new B.dd(1,C.aS,l,d))
C.b.N(x,m)}s.push(new B.dd(1,C.aS,B.b0(x,C.F,C.h,C.i,0),d))}return B.aB(s,C.o,C.h,C.i,0)}}
A.VH.prototype={
F(d){var x,w,v,u,t,s=null,r=y.H.a(B.L(d).c.h(0,B.ak(y.x))),q=r.c.h(0,500)
q.toString
q=new A.amv(q)
x=y.p
w=B.a([],x)
v=this.c
if(v!=null){u=q.$0()
t=r.d.h(0,500)
t.toString
C.b.N(w,B.a([B.b0(B.a([u,new B.aQ(C.lg,B.R(v,s,s,s,s,B.cn(17,1.35,t),s,s,s),s),q.$0()],x),C.o,C.h,C.i,0),C.an],x))}w.push(B.bg(B.ev(new A.amu(this)),1,s))
return new B.aQ(D.VC,new A.a0e(B.aB(w,C.aq,C.h,C.i,0),D.VD,s),s)}}
A.VG.prototype={
jf(a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=y.H.a(B.L(a8).c.h(0,B.ak(y.x)))
a7.toString
x=B.b4(a8,C.N,y.J)
x.toString
w=new B.cV(x)
v=$.ao
u=a7.d.h(0,500)
u.toString
t=a7.b.h(0,950)
t.toString
s=this.e
r=s.y
q=s.c
p=new A.ams(r)
o=p.$1(C.x)
n=B.CE(o.a,p.$1(C.M).a)
p=r.a.b
m=C.b.be(C.u,p)
l=v?x.gqV()+" (\u0935\u093f.\u0938\u0902.)":x.gqV()+" (BS)"
k=B.eb(q,!0)
j=v?x.gqV()+" (\u0908.\u0938\u0902.)":x.gqV()+" (AD)"
i=B.eb(q,!1)
h=x.gD1()
g=B.iC(q,v)
f=x.gCz()
s=s.gCy()
e=x.gHk()
p=w.dV(0,p)
d=x.gCe()
a0=w.dV(0,o.b)
a1=x.gkP()
a2=w.hT(o.d)
a3=x.guK()
a4=B.n(new A.amr(v).$1(o.e))
a5=x.gD2()
a6=n.a==="Shukla"?x.gpH():x.gpG()
return B.ev(new A.amq(this,B.a([new B.h(l,k),new B.h(j,i),new B.h(h,g),new B.h(f,s),new B.h(e,p),new B.h(d,a0),new B.h(a1,a2+" \xb7 "+a3+" "+a4),new B.h(a5,a6+" "+w.rD(n.c))],y.h),new A.amp(u,a7,t),a9,m,r,u,x,t))}}
A.a_U.prototype={
gna(){var x=this.e
return x===$?this.e=new B.cV(this.c):x},
gbD(){var x=this.f
return x===$?this.f=this.a.y:x},
gjC(){var x,w=this,v=w.r
if(v===$){x=B.bdI(w.gbD(),w.a.d,new B.ah(Date.now(),0,!1).ez())
w.r!==$&&B.a4()
w.r=x
v=x}return v},
gIl(){var x,w,v,u,t,s=this,r=s.w
if(r===$){x=B.nb(s.gjC(),s.a,!1)
w=x.gWm()
v=x.gSL()
u=x.gor()
t=x.gaaI()
s.w!==$&&B.a4()
r=s.w=new B.afe([t,v,w,u])}return r},
OW(d){var x=this.d.h(0,d)
if(x==null)x=null
else x=J.cU(x,this.x?1:0)
B.cN(x)
return x==null?"":x},
aJU(d){return C.c.af(C.c.q(d,360)/30)},
a2d(d){var x=C.c.af(d*60),w=""+C.d.b5(x,60)+"\xb0"+C.e.hx(C.d.k(C.d.q(x,60)),2,"0")+"'"
return this.x?B.b6(w):w},
a5s(d,e){return new B.Y(B.a([d,e],y.X),new A.avS(this),y.A).b6(0," \u2013 ")},
gaNx(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.y
if(h===$){x=j.c
w=x.gRS()
v=j.atq()
u=x.gAx()
t=j.aHf()
x=x.gahA()
s=y.p
r=B.a([],s)
for(q=j.x,p=j.a,o=0;o<9;++o){n=C.aj[o]
m=j.gna().cS(n)
l=B.nb(j.gjC(),p,!1).aWz(n)
l=q?l.b:l.a
C.b.N(r,B.a([new A.l0(m,i),new A.k4(l,i,i)],s))}k=B.a([new B.h(w,v),new B.h(u,t),new B.h(x,new A.oE(r,i))],y.I)
j.y!==$&&B.a4()
j.y=k
h=k}return h},
gaNZ(){var x,w,v,u,t,s=this,r=s.z
if(r===$){x=B.a([],y.I)
for(w=s.gayF(),v=J.d2(w),w=[v.ii(w,9),v.jD(w,9)],v=s.c,u=0;u<2;++u){t=w[u]
x.push(new B.h(v.gTc(),new A.a9N(t.eU(0),null)))}s.z!==$&&B.a4()
s.z=x
r=x}return r},
gaPZ(){var x,w=this,v=w.as
if(v===$){x=new A.avZ(w).$0()
w.as!==$&&B.a4()
w.as=x
v=x}return v},
atq(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gbD(),g=h.aA(C.x).b,f=g.d,e=C.b.be(C.cY,f),d=g.b,a0=C.b.be(C.u,d),a1=j.a,a2=B.ro(a1).a,a3=Math.abs(C.d.b5(a2,6e7)),a4=B.brD(j.gjC(),a1),a5=new A.avL(j),a6=y.E,a7=B.a([],a6),a8=j.c,a9=a8.gCz(),b0=a8.gUP(),b1=C.c.ar(a1.r,4),b2=j.x
if(b2)b1=B.b6(b1)
x=a8.gUY()
w=C.c.ar(a1.w,4)
if(b2)w=B.b6(w)
v=a8.gaiS()
a2=a2<0?"-":"+"
a2="UTC"+a2+C.d.b5(a3,60)+":"+C.e.hx(C.d.k(C.d.q(a3,60)),2,"0")
if(b2)a2=B.b6(a2)
u=a8.gp7()
t=j.gna()
h=t.dV(0,h.a.b)
s=a8.guT()
r=t.dV(0,d)
q=a8.gt2()
d=C.U.h(0,C.b.be(C.u,d))
d.toString
d=t.cS(d)
p=a8.gkP()
o=t.hT(f)
n=a8.guK()
m=g.e
l=""+m
b2=b2?B.b6(l):l
a1=[new B.h(a9,a1.e),new B.h(b0,b1),new B.h(x,w),new B.h(v,a2),new B.h(u,h),new B.h(s,r),new B.h(q,d),new B.h(p,o+" \xb7 "+n+" "+b2),new B.h(a8.gM3(),t.cS(C.c5[C.d.q(C.b.be(C.cY,f),9)])),new B.h(a8.gAu(),C.mr[e][m-1]),new B.h(a8.gDg(),t.Xu(C.qH[e])),new B.h(a8.gJC(),t.ag8(C.qz[e])),new B.h(a8.gL3(),t.akR(C.qN[e])),new B.h(a8.gUF(),t.ajJ(C.qt[a0])),new B.h(a8.gX4(),t.KY(C.d.q(a1.c.got(),7)))]
t=y.s
k=0
for(;k<15;++k){h=a1[k]
a7.push(B.a([h.a,h.b],t))}h=a4.a
return new A.oE(B.a([new A.nf(i,a7,i,i),new A.l0(a8.gTe(),i),new A.nf(i,B.a([B.a([a8.gJt(),a5.$1(h[1])],t),B.a([a8.gJu(),a5.$1(h[2])],t),B.a([a8.guy(),a5.$1(h[0])],t),B.a([a8.gDx(),a5.$1(h[4])],t)],a6),i,i),new A.k4(j.OW(h[3]),i,i)],y.p),i)},
aHf(){var x,w,v,u=this,t=null,s=new A.avU(u),r=u.gbD(),q=r.a,p=q.b,o=C.b.be(C.u,p),n=C.c.af(C.c.q(r.aA(C.x).b.a,360)/30),m=u.c,l=B.a([m.gAN(),m.gHF(),m.gSh(),m.gt2(),m.gkP(),m.gM3(),m.gri()],y.s)
q=B.a([s.$3(m.gp7(),q,1)],y.E)
for(x=0;x<9;++x){w=C.aj[x]
q.push(s.$3(u.gna().cS(w),r.aA(w).b,r.aA(w).c))}r=u.gna()
v=y.p
q=B.a([new A.nf(l,q,D.cXZ,t),new A.k4(new B.de(new B.an(C.aj,new A.avT(u),y.j),r.gYc(),y.cF).b6(0,", "),m.gaiC(),t)],v)
l=u.d
if(l.gcK(l))C.b.N(q,B.a([new A.l0(m.gp7()+": "+r.dV(0,p),t),new A.k4(u.OW("t_lagna"+o),t,t),new A.l0(m.guT()+": "+r.dV(0,C.u[n]),t),new A.k4(u.OW("t_moon"+n),t,t)],v))
return new A.oE(q,t)},
gayF(){var x,w=this,v=w.at
if(v===$){x=new A.avN(w).$0()
w.at!==$&&B.a4()
w.at=x
v=x}return v},
aKo(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.gbD(),m=B.Vl(n),l=new A.avV(p),k=new A.avX(p),j=p.c,i=j.gLV(),h=y.s,g=B.a([j.gAN(),j.gRN(),j.gRJ(),j.gRL(),j.gRM(),j.gRK(),j.gKI()],h),f=y.E,e=B.a([],f)
for(x=p.gIl().a[0].gh_(),x=x.gR(x);x.n();){w=x.gI()
v=w.a
u=w.b
w=B.a([p.gna().cS(v)],h)
for(t=u.a,t=[t[4],t[0],t[2],t[3],t[1],t[5]],s=0;s<6;++s)w.push(k.$1(t[s]))
e.push(w)}x=j.gLW()
w=j.gRC()
h=B.a([j.gri()],h)
for(t=p.x,r=1;r<=12;++r){q=""+r
h.push(t?B.b6(q):q)}h.push(j.gKI())
f=B.a([],f)
for(s=0;s<7;++s){v=C.cy[s]
f.push(l.$2(p.gna().cS(v),B.alz(v,n)))}f.push(l.$2(j.gKI(),m))
return new A.oE(B.a([new A.l0(i,o),new A.nf(g,e,D.dHs,o),new A.k4(x,o,o),new A.l0(w,o),new A.nf(h,f,D.bUL,o)],y.p),o)},
aDk(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new A.avR(k),h=new A.avQ(k),g=k.gbD(),f=B.avI(g,k.a.c),e=k.gna()
f=new B.Y(f,e.gYc(),B.Z(f).i("Y<1,d>")).b6(0,", ")
x=k.c
w=x.gUJ()
v=x.gUK()
u=h.$1(x.gAN())
t=y.E
s=B.a([],t)
for(r=0;r<9;++r){q=C.aj[r]
s.push(i.$2(e.cS(q),g.aA(q).b.a))}g=x.gUI()
x=h.$1(x.gri())
t=B.a([],t)
for(e=B.fk(k.gIl().a[1],0,y.i),p=J.b1(e.a),e=e.b,o=new B.eu(p,e),n=k.x;o.n();){m=o.c
m=m>=0?new B.h(e+m,p.gI()):B.a2(B.bV())
l=""+(m.a+1)
if(n)l=B.b6(l)
t.push(i.$2(l,m.b))}return new A.oE(B.a([new A.k4(f,w,j),new A.l0(v,j),new A.nf(u,s,D.xM,j),new A.l0(g,j),new A.nf(x,t,D.xM,j)],y.p),j)},
aMx(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gbD(),g=B.bfp(h,j.a.d,3,1),f=B.eN(g,0,B.ir(24,"count",y.S),B.Z(g).c).eU(0)
h=B.bfo(h)
g=new A.avY()
x=y.p
w=B.a([],x)
for(v=B.Z(f),u=v.c,v=v.i("fb<1>"),t=y.s,s=y.E,r=0;r<f.length;r+=8){q=B.a([],x)
if(r>0)q.push(C.fO)
p=B.a([],s)
for(o=new B.fb(f,r,i,v),o.oK(f,r,i,u),o=o.ii(0,8),n=o.$ti,o=new B.bx(o,o.gC(0),n.i("bx<az.E>")),n=n.i("az.E");o.n();){m=o.d
if(m==null)m=n.a(m)
l=j.gna()
k=m.d
k.toString
p.push(B.a([l.L2(k),j.a5s(m.b,m.c)],t))}q.push(new B.dd(1,C.aS,new A.nf(i,p,D.aua,i),i))
C.b.N(w,q)}v=j.c
x=B.a([B.b0(w,C.F,C.h,C.i,0),new A.l0(v.gKB(),i)],x)
if(!new B.an(h,g,B.Z(h).i("an<1>")).gR(0).n())x.push(new A.k4(v.gXt(),i,i))
for(h=C.b.gR(h),g=new B.io(h,g);g.n();){w=h.gI().a
x.push(new A.k4(B.bsJ(v,w),B.bsL(v,w),i))}return new A.oE(x,i)}}
A.oE.prototype={
F(d){return B.ev(new A.aRK(this))}}
A.l0.prototype={
F(d){var x=null,w=y.H.a(B.L(d).c.h(0,B.ak(y.x))).d.h(0,500)
w.toString
return new B.aQ(D.Vt,B.R(this.c,x,x,x,x,B.ai(w,15,C.A,1.4,x),x,x,x),x)}}
A.k4.prototype={
F(d){var x,w,v,u,t=null,s=this.c
if(s.length===0)return C.k3
x=y.H.a(B.L(d).c.h(0,B.ak(y.x)))
x.toString
w=B.a([],y.R)
v=this.d
if(v!=null){u=x.b.h(0,950)
u.toString
w.push(B.d9(t,t,t,t,t,t,t,t,t,B.ai(u,13,C.j,1.4,t).abI(C.cd),v+": "))}w.push(B.d9(t,t,t,t,t,t,t,t,t,t,s))
s=B.d9(w,t,t,t,t,t,t,t,t,t,t)
x=x.b.h(0,700)
x.toString
return new B.aQ(C.vN,B.NJ(s,t,t,B.ai(x,13,C.j,1.4,t),t),t)}}
A.nf.prototype={
F(d){var x,w,v,u,t,s,r,q,p,o,n=null,m=y.H.a(B.L(d).c.h(0,B.ak(y.x)))
m.toString
x=new A.b33(m)
w=y.S
v=B.q(w,y.bA)
u=this.e
w=B.fk(u==null?C.hJ:u,0,w)
u=J.b1(w.a)
w=w.b
t=new B.eu(u,w)
while(t.n()){s=t.c
s=s>=0?new B.h(w+s,u.gI()):B.a2(B.bV())
v.m(0,s.a,new B.ml(s.b))}w=B.a([],y.aY)
u=this.c
if(u!=null){t=m.d.h(0,500)
t.toString
w.push(x.$2(u,B.ai(t,13,C.j,1.4,n)))}for(u=B.fk(this.d,0,y.bF),t=J.b1(u.a),u=u.b,s=new B.eu(t,u),r=m.b,m=m.a;s.n();){q=s.c
q=q>=0?new B.h(u+q,t.gI()):B.a2(B.bV())
p=r.h(0,700)
p.toString
p=B.c5().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(p,C.R,13,C.j,$.ao?1.5499999999999998:1.4,n)
o=(q.a&1)===0?m.h(0,200).bf(0.45):n
w.push(x.$3(q.b,p,o))}return B.bf1(n,w,v,C.O6)}}
A.a9N.prototype={
F(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=y.p,j=B.a([],k)
for(x=this.c,w=B.Z(x),v=w.c,w=w.i("fb<1>"),u=y.x,t=y.H,s=0;s<x.length;s+=3){r=B.a([],k)
for(q=new B.fb(x,s,l,w),q.oK(x,s,l,v),q=q.ii(0,3),p=q.$ti,q=new B.bx(q,q.gC(0),p.i("bx<az.E>")),p=p.i("az.E");q.n();){o=q.d
if(o==null)o=p.a(o)
n=o.a
m=o.b
o=t.a(B.L(d).c.h(0,B.ak(u))).d.h(0,500)
o.toString
r.push(new B.dd(1,C.aS,new B.aQ(C.lj,B.aB(B.a([B.R(n,l,l,l,l,B.c5().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(o,C.R,13,C.j,$.ao?1.5499999999999998:1.4,l),C.bh,l,l),C.c8,new B.p1(1,new B.kr(C.kA,C.K,new B.aU(320,320,m,l),l),l)],k),C.o,C.eS,C.i,0),l),l))}j.push(new B.dd(1,C.aS,B.b0(r,C.o,C.h,C.i,0),l))}return B.aB(j,C.o,C.h,C.i,0)}}
A.a0e.prototype={
F(d){var x,w,v=this,u=null,t=y.H.a(B.L(d).c.h(0,B.ak(y.x)))
t.toString
if(B.L(d).ax.a===C.ah)return B.bI(u,v.c,C.q,u,u,B.l8(t),u,u,u,v.d,u,u,u)
x=t.d.h(0,500)
x.toString
w=t.c.h(0,500)
w.toString
t=t.a.h(0,100).bf(0.7)
return B.f5(new B.aQ(v.d,v.c,u),u,u,new A.abU(x,w,t,u),C.Q)}}
A.abU.prototype={
b4(d,e){var x,w,v,u,t=this,s=0+e.a,r=0+e.b,q=new B.w(0,0,s,r),p=t.d
if(p!=null){$.a0()
x=B.aI()
x.r=p.gt()
d.eZ(q,x)}$.a0()
w=B.aI()
w.b=C.bb
w.c=1.8
p=t.b
w.r=p.gt()
v=B.aI()
v.b=C.bb
v.c=0.7
v.r=p.gt()
d.eZ(q.dC(-0.9),w)
d.eZ(q.dC(-4.5),v)
p=q.dC(-6.5)
x=B.aI()
x.b=C.bb
x.c=0.5
x.r=t.c.bf(0.7).gt()
d.eZ(p,x)
for(s=[new B.i(0,0).Z(0,D.k9U),new B.i(s,0).Z(0,D.k9K),new B.i(0,r).Z(0,D.k9z),new B.i(s,r).Z(0,D.k9O)],u=0;u<4;++u)t.aH9(d,s[u])},
aH9(d,e){var x,w,v,u,t,s,r
$.a0()
x=B.aI()
x.r=this.b.gt()
for(w=d.a,v=e.a,u=e.b,t=0;t<4;++t){J.aR(w.save())
w.translate(v,u)
w.rotate((t*3.141592653589793/2+0.7853981633974483)*180/3.141592653589793,0,0)
s=B.of(D.k9q,7,3.6)
r=x.cR()
w.drawOval(B.d_(s),r)
r.delete()
w.restore()}$.a0()
w=B.aI()
v=this.d
w.r=(v==null?C.dY:v).gt()
d.jl(e,2.6,w)
w=B.aI()
w.r=this.c.gt()
d.jl(e,1.6,w)},
es(d){return!d.b.j(0,this.b)||!d.c.j(0,this.c)||!J.f(d.d,this.d)}}
A.a2M.prototype={
T(d){return 4278190080},
k(d){return B.C(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.a3(e)!==B.C(this))return!1
return e instanceof A.a2M},
gv(d){return this.T(0)}}
A.a2T.prototype={
L(){return"PdfPageMode."+this.b}}
A.aBm.prototype={
ask(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bwF()
r.e!==$&&B.aJ()
p=r.e=new A.a2V(p,new A.aBo(r),!1,i)
x=B.a([],y.f)
w=y.N
v=y.K
u=A.xg(B.al(["/Type",D.kbd],w,v),v)
t=r.b++
s=y.s
u=new A.a2S(x,r,t,0,u,p,B.a([],s),q,q,0)
t=r.c
t.D(0,u)
v=A.xg(B.al(["/Type",D.kbi],w,v),v)
x=r.b++
p=new A.a2L(u,f,r,x,0,v,p,B.a([],s),q,q,0)
t.D(0,p)
r.d!==$&&B.aJ()
r.d=p},
gaQy(){var x,w,v,u=this.as
if(u==null){x=$.bhz()
u=new B.cu(new B.ah(Date.now(),0,!1).xZ())
w=J.jG(32,y.S)
for(v=0;v<32;++v)w[v]=x.xu(256)
u=this.as=new Uint8Array(B.cJ(C.uL.f6(u.Z(u,w)).a))}return u},
Rd(d,e){return this.aMu(d,!1)},
aMu(d,e){var x=0,w=B.A(y.o),v=this,u,t,s,r,q,p,o,n,m
var $async$Rd=B.B(function(f,g){if(f===1)return B.x(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.Ls(null,y.K)
n=B.aP(y.a)
m=B.a([],y.s)
for(u=v.c.gR(0),t=new B.io(u,new A.aBn()),s=o.a;t.n();){r=u.gI()
r.ru()
if(r instanceof A.a2R)s.m(0,"/Info",new A.eK(r.a,r.b))
n.D(0,r)}q=new A.tL(v.gaQy(),D.kbq,!1)
s.m(0,"/ID",A.a2K(B.a([q,q],y.e),y.aI))
u=v.d
u===$&&B.b()
new A.a2Z(o,n,p,m,null,null,0).mt(u,d)
return B.y(null,w)}})
return B.z($async$Rd,w)},
LD(d){return this.am5(!1)},
am5(d){var x=0,w=B.A(y.D),v,u=this
var $async$LD=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:v=A.bbj(new A.aBp(u,!1),y.D)
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$LD,w)}}
A.kM.prototype={
ic(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.dD(B.bd(f,32,!1,y.S))
f+=2}e.dD(new B.cu("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.eu(1)
s=e.a
r=e.b++
s.$flags&2&&B.G(s)
s[r]=10
if(!(t instanceof A.cC)&&!(t instanceof A.kM)){s=B.bd(f,32,!1,v)
e.eu(f)
C.v.q1(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.ec||t instanceof A.tL||t instanceof A.kM||t instanceof A.cC)
else s=!1
if(s){e.eu(1)
s=e.a
r=e.b++
s.$flags&2&&B.G(s)
s[r]=32}}t.ic(d,e,f)}if(w)e.kR(10)}if(f!=null)e.dD(B.bd(f-2,32,!1,y.S))
e.dD(new B.cu("]"))},
ajx(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.awe(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.u)(u),++v)x.m(0,u[v],!0)
C.b.W(u)
C.b.N(u,new B.b9(x,B.l(x).i("b9<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.kM)return this.a===e.a
return!1},
gv(d){return B.fX(this.a)}}
A.Vi.prototype={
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
return C.v.dN(q,0,v+1)}}
A.c8.prototype={
k(d){var x=null,w=new A.CH(new Uint8Array(65536))
this.ic(new A.ex(0,0,this,D.kbp,B.a([],y.s),x,x,0,y.a),w,x)
return B.qC(C.v.dN(w.a,0,w.b),0,x)}}
A.xf.prototype={
ic(d,e,f){e.dD(new B.cu("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.xf)return!0
return!1},
gv(d){return 218159}}
A.a2N.prototype={}
A.cC.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
ic(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.dD(B.bd(f,32,!1,y.S))
e.dD(D.aS_)
w.b=0
w.c=1
if(x){e.kR(10)
w.a=f+2
x=this.a
w.b=new B.b9(x,B.l(x).i("b9<1>")).kD(0,0,new A.aBk())}this.a.aR(0,new A.aBl(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.dD(B.bd(f,32,!1,y.S))}e.dD(D.aSg)},
an(d){return this.a.an(d)},
bX(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dZ(x,x.r,x.e),v=this.a;w.n();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.kM&&s instanceof A.kM){C.b.N(s.a,t.a)
s.ajx()}else if(t instanceof A.cC&&s instanceof A.cC)s.bX(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cC)return this.a===e.a
return!1},
gv(d){return B.fX(this.a)}}
A.Lt.prototype={
ic(d,e,f){var x,w,v=this,u="/Filter",t=A.Ls(v.a,y.K),s=t.a
if(s.an(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.cJ(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,D.kbb)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.Vi().f6(x)
s.m(0,u,D.kba)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.fW(x.length))
t.ic(d,e,f)
if(f!=null)e.kR(10)
e.dD(new B.cu("stream\n"))
e.dD(x)
e.dD(new B.cu("\nendstream"))}}
A.eK.prototype={
ic(d,e,f){e.dD(new B.cu(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.eK)return this.a===e.a&&this.b===e.b
return!1},
gv(d){return C.d.gv(this.a)+C.d.gv(this.b)}}
A.ec.prototype={
ic(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.dD(new B.cu(s))
return}u=B.a([],y.t)
for(s=new B.cu(s),r=y.V,s=new B.bx(s,s.gC(0),r.i("bx<by.E>")),r=r.i("by.E");s.n();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
C.b.N(u,new B.cu(C.e.hx(C.d.lI(v,16),2,"0")))}else u.push(v)}e.dD(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.ec)return this.a===e.a
return!1},
gv(d){return C.e.gv(this.a)}}
A.fW.prototype={
ic(d,e,f){A.bmx(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.fW)return this.a===e.a
return!1},
gv(d){return C.c.gv(this.a)}}
A.jQ.prototype={
ic(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.eu(1)
v=e.a
u=e.b++
v.$flags&2&&B.G(v)
v[u]=32}A.bmx(e,x[w])}},
mt(d,e){return this.ic(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.jQ)return this.a===e.a
return!1},
gv(d){return B.fX(this.a)}}
A.a2Y.prototype={
L(){return"PdfVersion."+this.b}}
A.a2V.prototype={}
A.ex.prototype={
aW7(d){var x=d.b
d.dD(new B.cu(""+this.a+" "+this.b+" obj\n"))
this.De(d)
d.dD(new B.cu("endobj\n"))
return x},
De(d){this.c.ic(this,d,null)
d.kR(10)}}
A.adT.prototype={}
A.CH.prototype={
eu(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
C.v.q1(w,0,v)
this.a=w},
kR(d){var x,w
this.eu(1)
x=this.a
w=this.b++
x.$flags&2&&B.G(x)
x[w]=d},
dD(d){var x=this,w=J.bh(d)
x.eu(w.gC(d))
C.v.q1(x.a,x.b,d)
x.b=x.b+w.gC(d)},
aWO(d){var x,w,v,u,t,s=this
if(d.length===0)s.kR(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.cu("% "+u+"\n")
s.eu(t.gC(0))
C.v.q1(s.a,s.b,t)
s.b=s.b+t.gC(0)}}}}
A.a2W.prototype={
L(){return"PdfStringFormat."+this.b}}
A.tL.prototype={
aHy(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.eu(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.eu(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=110
break
case 13:d.eu(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.eu(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=114
break
case 9:d.eu(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.eu(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=116
break
case 8:d.eu(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.eu(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=98
break
case 12:d.eu(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.eu(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=102
break
case 40:d.eu(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.eu(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=40
break
case 41:d.eu(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.eu(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=41
break
case 92:d.eu(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=92
d.eu(1)
t=d.a
u=d.b++
t.$flags&2&&B.G(t)
t[u]=92
break
default:d.eu(1)
u=d.a
t=d.b++
u.$flags&2&&B.G(u)
u[t]=v}}},
a5S(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.kR(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.eu(1)
t=d.a
s=d.b++
t.$flags&2&&B.G(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.eu(1)
t=d.a
s=d.b++
t.$flags&2&&B.G(t)
t[s]=u}d.kR(62)
break
case 1:d.kR(40)
this.aHy(d,e)
d.kR(41)
break}},
ic(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a5S(e,x.a)
x.a5S(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.tL)return this.a===e.a
return!1},
gv(d){return B.fX(this.a)}}
A.Lr.prototype={
L(){return"PdfCrossRefEntryType."+this.b}}
A.lw.prototype={
av_(d,e,f){var x,w,v={}
v.a=e
x=new A.aBv(v,d)
w=f[0]
x.$2(w,this.e===D.n8?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.lw)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gv(d){return this.c}}
A.a2Z.prototype={
a9Q(d,e,f){var x,w,v,u,t,s
d.dD(new B.cu(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.u)(f),++w){v=f[w]
u=C.e.hx(C.d.k(v.c),10,"0")
t=C.e.hx(C.d.k(v.b),5,"0")
s=v.e===D.n8?" n ":" f "
s=new B.cu(u+" "+t+s)
d.eu(s.gC(0))
C.v.q1(d.a,d.b,s)
d.b=d.b+s.gC(0)
d.eu(1)
s=d.a
t=d.b++
s.$flags&2&&B.G(s)
s[t]=10}},
ic(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.dD(new B.cu("%PDF-"+B.n(x)+"\n"))
e.dD(D.ci3)
e.aWO("https://github.com/DavBfr/dart_pdf")
w=B.a([],y.d)
for(v=n.b,v=B.cj(v,v.r,B.l(v).c),u=v.$ti.c;v.n();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.cu(""+r+" "+q+" obj\n")
e.eu(p.gC(0))
C.v.q1(e.a,e.b,p)
e.b=e.b+p.gC(0)
t.De(e)
t=new B.cu("endobj\n")
e.eu(t.gC(0))
C.v.q1(e.a,e.b,t)
e.b=e.b+t.gC(0)
w.push(new A.lw(s,D.n8,r,q))}n.a.a.m(0,"/Root",new A.eK(d.a,d.b))
switch(m){case 0:o=n.aG2(d,e,w)
break
case 1:o=n.aG1(d,e,w)
break
default:o=null}e.dD(new B.cu("startxref\n"+B.n(o)+"\n%%EOF\n"))},
mt(d,e){return this.ic(d,e,null)},
aG2(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
C.b.eb(f,new A.aBu())
x=Math.max(o.c,C.b.gag(f).a+1)
w=B.a([],y.d)
w.push(D.kbs)
v=e.b
e.dD(new B.cu("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.u)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a9Q(e,t,w)
C.b.W(w)
t=p}w.push(q)}o.a9Q(e,t,w)
e.dD(new B.cu("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.fW(x))
u.ic(d,e,null)
e.kR(10)
return v},
aG1(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
C.b.eb(f,new A.aBs())
x=Math.max(this.c,C.b.gag(f).a+1)
w=x+1
f.push(new A.lw(i,D.n8,x,0))
v=this.a.a
v.m(0,"/Type",D.kbg)
v.m(0,"/Size",new A.fW(w))
u=y.t
t=B.a([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.u)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.bet(t))
n=B.a([1,Math.max(1,C.d.b5(C.d.gaNy(i)+7,8)),1],u)
v.m(0,"/W",A.bet(n))
m=C.b.h5(n,new A.aBt())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.u)(f),++p)k=f[p].av_(l,k,n)
j=e.b
new A.ex(x,0,A.bmu(!0,J.ds(C.ba.gaH(l)),!1,!1,v),d.d,B.a([],y.s),null,null,0,y.cK).aW7(e)
return j}}
A.adV.prototype={}
A.a2O.prototype={
ru(){var x,w,v
this.E7()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aZs())}}
A.a2X.prototype={
L(){return"PdfTextRenderingMode."+this.b}}
A.Fm.prototype={}
A.a2P.prototype={
aO9(){this.e.dD(new B.cu("W n "))},
aiy(){var x=this.c
if(!x.gY(0)){this.e.dD(new B.cu("Q "))
this.b=x.k0(0)}},
YR(){var x,w
this.e.dD(new B.cu("q "))
x=this.b
x===$&&B.b()
w=new B.bM(new Float64Array(16))
w.cd(x.a)
this.c.i3(new A.Fm(w))},
aQC(d,e,f,g,h){var x=this.d,w=x.adl$,v="/I"+d.a
if(!w.an(v))w.m(0,v,d)
w=this.e
w.dD(new B.cu("q "))
switch(d.y2.a){case 0:new A.jQ(B.a([g,0,0,h,e,f],y.n)).mt(x,w)
break
case 1:new A.jQ(B.a([-g,0,0,h,g+e,f],y.n)).mt(x,w)
break
case 2:new A.jQ(B.a([-g,0,0,-h,g+e,h+f],y.n)).mt(x,w)
break
case 3:new A.jQ(B.a([g,0,0,-h,e,h+f],y.n)).mt(x,w)
break
case 4:new A.jQ(B.a([0,-h,-g,0,g+e,h+f],y.n)).mt(x,w)
break
case 5:new A.jQ(B.a([0,-h,g,0,e,h+f],y.n)).mt(x,w)
break
case 6:new A.jQ(B.a([0,h,g,0,e,f],y.n)).mt(x,w)
break
case 7:new A.jQ(B.a([0,h,-g,0,g+e,f],y.n)).mt(x,w)
break}w.dD(new B.cu(" cm "+v+" Do Q "))
x.TB$=!0},
aQD(d,e,f,g){var x=this.e
new A.jQ(B.a([d,e,f,g],y.d7)).mt(this.d,x)
x.dD(new B.cu(" re "))}}
A.a2L.prototype={
ru(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.E7()
x=i.c.a
x.m(0,"/Version",new A.ec("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.eK(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.eK(w.a,w.b))
x.m(0,"/PageMode",new A.ec(D.jNN[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.b()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.u)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].gaac().gaYR()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.Ls(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.cu
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.fW((C.c.T((u==null?D.kbm:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a2K(null,y.K)
x.m(0,"/Fields",u)}y.bJ.a(u)
s=y.K
q=A.Ls(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.u)(v),++t){m=v[t]
m.gaac()
l=m.gaac()
k=B.al([l.gIE().gJD(),l.gIE().aX3()],o,s)
n.N(0,k)
j=m.aX3()
if(!C.b.p(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.xg(B.al(["/Font",q],o,w),w))}}}
A.aBq.prototype={}
A.a2Q.prototype={
L(){return"PdfImageOrientation."+this.b}}
A.Lu.prototype={
gdq(){return this.y2.a>=4?this.y1:this.x1},
gbm(){return this.y2.a<4?this.y1:this.x1},
De(d){this.aoD(d)
return}}
A.a2R.prototype={}
A.fB.prototype={
ru(){},
k(d){return B.C(this).k(0)+" "+this.c.k(0)}}
A.CG.prototype={
De(d){var x=this,w=x.cx
w=A.bmu(!0,C.v.dN(w.a,0,w.b),!0,x.cy,x.c.a)
w.ic(x,d,null)
d.kR(10)}}
A.a2U.prototype={
L(){return"PdfPageRotation."+this.b}}
A.Lv.prototype={
ru(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.aqr()
x=q.x.d
x===$&&B.b()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.eK(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.bet(B.a([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.u)(x),++t){s=x[t]
if(!u.h(0,s).d.TB$)s.y=!1}v=B.Z(x).i("an<1>")
x=B.S(new B.an(x,new A.aBr(),v),v.i("o.E"))
r=A.bmt(x)
if(w.an(p)){x=w.h(0,p)
x.toString
if(x instanceof A.kM)C.b.ut(r.a,0,new B.d1(x.a,y.ci))
else if(x instanceof A.eK)C.b.ib(r.a,0,x)}r.ajx()
x=r.a
v=x.length
if(v===1)w.m(0,p,C.b.ga_(x))
else if(v!==0)w.m(0,p,r)}}
A.R8.prototype={
ru(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.E7()
x=y.K
w=A.Ls(p,x)
if(q.TB$)w.a.m(0,"/ProcSet",A.a2K(D.hLL,y.bm))
v=q.aRd$
if(v.a!==0)w.a.m(0,"/Font",A.aBi(v))
v=q.aRe$
if(v.a!==0)w.a.m(0,"/Shading",A.aBi(v))
v=q.aRf$
if(v.a!==0)w.a.m(0,"/Pattern",A.aBi(v))
v=q.adl$
if(v.a!==0)w.a.m(0,"/XObject",A.aBi(v))
v=q.x
if(v.y!=null&&!q.c.a.an("/Group")){q.c.a.m(0,"/Group",A.xg(B.al(["/Type",D.kbf,"/S",D.kbl,"/CS",D.IX,"/I",new A.xf(!1),"/K",new A.xf(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.a([],y.O)
x=A.Ls(p,x)
t=v.b++
s=v.e
s===$&&B.b()
s=new A.a2O(u,v,t,0,x,s,B.a([],y.s),p,p,0)
v.c.D(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.eK(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.an(o)){r=x.h(0,o)
if(r instanceof A.cC){r.bX(w)
return}}x.m(0,o,w)}}}
A.a2S.prototype={
ru(){var x,w
this.E7()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.bmt(x))
w.m(0,"/Count",new A.fW(x.length))}}
A.CI.prototype={
asl(d,e,f){this.c.a.m(0,"/Subtype",new A.ec(e))}}
A.Lw.prototype={
k(d){var x=this
return B.C(x).k(0)+" "+B.n(x.a)+"x"+B.n(x.b)+" margins:"+B.n(x.e)+", "+B.n(x.c)+", "+B.n(x.f)+", "+B.n(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.Lw))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gv(d){return C.e.gv(this.k(0))}}
A.hi.prototype={
k(d){return"PdfPoint("+B.n(this.a)+", "+B.n(this.b)+")"}}
A.bev.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.Lx.prototype={
k(d){var x=this
return"PdfRect("+B.n(x.a)+", "+B.n(x.b)+", "+B.n(x.c)+", "+B.n(x.d)+")"},
av(d,e){var x=this
return new A.Lx(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.VM.prototype={
L(){return"BoxFit."+this.b}}
A.apa.prototype={
lO(){var x=0,w=B.A(y.D),v,u=this
var $async$lO=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:x=3
return B.v(u.G2(!1),$async$lO)
case 3:x=4
return B.v(u.a.LD(!1),$async$lO)
case 4:v=e
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$lO,w)},
G2(d){return this.aHr(!1)},
aHr(a7){var x=0,w=B.A(y.o),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$G2=B.B(function(a8,a9){if(a8===1)return B.x(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.w,p=y.B,o=y.bv,n=y.ai,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.ap($.aA,m)
j.a=8
j.c=null
x=7
return B.v(j,$async$G2)
case 7:j=k.c
i=A.bCw(j.x,!1,null)
h=i.cx
g=new A.a2P(new B.wN(B.bd(B.blB(null),null,!1,o),n),j,h)
g.b=new A.Fm(B.dL())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.cu("0 Tr ")
h.eu(j.gC(0))
C.v.q1(h.a,h.b,j)
h.b=h.b+j.gC(0)
j=k.a
f=j.gafR()
h=j.gJB()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.VL(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.VL(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.bnX(null,D.Rd,D.kkD,null,D.kkA,1,null,new A.we(D.OA),new A.we(D.OB),D.h_L,new A.we(D.OC),new A.we(D.Oz),12,D.Ws,D.Wu,1,!1,0,0,D.kbr,1).aPK(null,null,null,null,null,null)
a2=a1.w
a1.abJ(5)
a1.abJ(5)
a1.tR(a2*2)
a1.tR(a2*1.5)
a1.tR(a2*1.4)
a1.tR(a2*1.3)
a1.tR(a2*1.2)
a1.tR(a2*1.1)
h=a2*0.8
a1.aPu(h,D.hs)
a1.tR(h)
a3=new A.a64()
e.toString
h=B.f6(null,null,null,q,p)
d=B.a([a3],s)
a4=new A.AJ(e,g,h,r,new A.aWp()).aTa(d)
a5=k.b.$1(a4)
a6=k.aU_(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.Lw(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gJB()}k.b4(a5,a4)
case 5:u.length===t||(0,B.u)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.y(null,w)}})
return B.z($async$G2,w)}}
A.hQ.prototype={
L(){return"Type1Fonts."+this.b}}
A.we.prototype={
k(d){var x=D.k6B.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.VL.prototype={
k(d){return"BoxConstraint <0, "+B.n(this.b)+"> <0, "+B.n(this.d)+">"}}
A.apz.prototype={
gex(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+C.c.ar(u,1)+")"
return"EdgeInsets("+C.c.ar(u,1)+", "+C.c.ar(v.b,1)+", "+C.c.ar(x,1)+", "+C.c.ar(v.d,1)+")"}}
A.Iu.prototype={
Z(d,e){var x=this
return new A.Iu(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.alg.prototype={}
A.alf.prototype={
k(d){return A.bxg(0,0)}}
A.Zr.prototype={}
A.Jn.prototype={
K1(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.aq_(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.b()
u=new B.bM(new Float64Array(16))
u.cd(v.a)
v=x.a
t=x.b
s=new B.cg(new Float64Array(3))
s.eW(v,t,0)
r=u.k9(s)
s=t+x.d
q=new B.cg(new Float64Array(3))
q.eW(v,s,0)
p=u.k9(q)
x=v+x.c
v=new B.cg(new Float64Array(3))
v.eW(x,t,0)
o=u.k9(v)
v=new B.cg(new Float64Array(3))
v.eW(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.k9(v).a
q=y.n
n=B.a([s[0],x[0],t[0],v[0]],q)
m=B.a([s[1],x[1],t[1],v[1]],q)
C.b.h5(n,D.uo)
C.b.h5(m,D.uo)
C.b.h5(n,C.h2)
C.b.h5(m,C.h2)
q=a2.b
x=q.e
v=a3.d
B.w5(v)
l=x.a.get(v)
if(l==null){l=B.q(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,C.rv)
if(x==null){x=q.aNK(a3,null,null)
l.m(0,C.rv,x)}v=a2.a
t=v.c
s=v.d
q=x.gdq()
k=x.gbm()
j=A.bre(a2.c,new A.hi(q/1,k/1),new A.hi(t,s))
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
w.YR()
w.aQD(s,v,f,t)
w.aO9()
w.aQC(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gdq()*a0,x.gbm()*a1)
w.aiy()}}
A.auJ.prototype={
gdq(){return this.d.a>=4?this.c:this.b},
gbm(){return this.d.a<4?this.c:this.b}}
A.auI.prototype={
aNK(d,e,f){if(f==null||f>=this.f.gdq())return A.bmw(d.d,this.f)
return A.bmw(d.d,A.brr(this.f,null,null,D.dC,!1,null,f))}}
A.aDu.prototype={}
A.CC.prototype={
L(){return"PageOrientation."+this.b}}
A.a2x.prototype={
gpE(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gWl(){var x=this.a.gafR()
return x},
aU_(d,e,f){var x,w,v,u,t,s,r=this,q=r.gWl()
q.toString
x=f.b
w=x<1/0?x:A.bjl(d.b.gdq(),0,x)
x=f.d
v=x<1/0?x:A.bjl(d.b.gbm(),0,x)
x=d.b
x=A.bre(d.c,new A.hi(x.gdq(),x.gbm()),new A.hi(w,v)).b
u=x.a
x=x.b
d.a=new A.Lx(0,0,u,x)
t=r.gpE().a===1/0?u+q.a+q.c:r.gpE().a
s=r.gpE().b===1/0?x+q.b+q.d:r.gpE().b
d.a=new A.Lx(q.a,s-x-q.b,u,x)
return new A.hi(t,s)},
b4(d,e){var x,w,v,u,t=this,s=t.gWl()
s.toString
t.gpE()
s.gex()
t.gpE()
if(t.a.gJB()){s=t.gWl()
s.toString
x=e.b
x.YR()
w=B.dL()
w.xV(-1.5707963267948966)
v=s.b
w.dT(-t.gpE().b-s.a+v,-t.gpE().b+t.gpE().a+v-s.c,0,1)
u=w.a
s=x.e
new A.jQ(B.a([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).mt(x.d,s)
s.dD(new B.cu(" cm "))
s=x.b
s===$&&B.b()
s.a.eJ(w)
d.K1(e)
x.aiy()}else d.K1(e)}}
A.aB3.prototype={
gJB(){var x,w=this.b
if(w===D.kaU){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===D.kaV){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
gafR(){var x=this.c
if(this.gJB())return new A.Iu(x.d,x.a,x.b,x.c)
else return x}}
A.IY.prototype={
L(){return"FontWeight."+this.b}}
A.IX.prototype={
L(){return"FontStyle."+this.b}}
A.a5P.prototype={
L(){return"TextDecorationStyle."+this.b}}
A.a5O.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a5O))return!1
return this.a===e.a},
gv(d){return C.d.gv(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.a([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+C.b.b6(x,", ")+"])"}}
A.aKO.prototype={
HO(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gIE(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.bnX(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aPK(d,e,f,g,h,i){var x=null
return this.HO(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
abJ(d){var x=null
return this.HO(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
tR(d){var x=null
return this.HO(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aPu(d,e){var x=null
return this.HO(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gIE(){var x,w=this
if(w.x!==D.hs)if(w.y!==D.hr){x=w.c
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.e
if(x==null)x=w.c
if(x==null)x=w.d
return x==null?w.f:x}else if(w.y!==D.hr){x=w.d
if(x==null)x=w.c
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.f
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.c:x}},
k(d){var x=this
return"TextStyle(color:"+x.b.k(0)+" font:"+B.n(x.gIE())+" size:"+B.n(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.n(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.n(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a64.prototype={}
A.aWp.prototype={}
A.AJ.prototype={
aTa(d){var x,w,v,u=this,t=B.f6(null,null,null,y.w,y.B)
t.N(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.u)(d),++w){v=d[w]
t.m(0,B.C(v),v)}x=u.e
return new A.AJ(u.a,u.b,t,u.d,x)}}
A.BN.prototype={}
A.a6E.prototype={
K1(d){}}
var z=a.updateTypes(["t(iA)","~(d,pA)","t(fB<c8>)","j(lw,lw)","D<j>(D<j>{level:j?,windowBits:j})","~(j,BE)","iA(iA,iA)","Jn(AJ)","j(p)","eZ(eZ,ex<c8>)","eK(ex<c8>)","fW(aV)","bS<d,eK>(d,ex<c8>)"])
A.auy.prototype={
$2(d,e){var x=A.bkZ(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.auz.prototype={
$2(d,e){var x=e.dw()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.auA.prototype={
$2(d,e){var x=A.bkZ(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.bbi.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.Li(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.Lb(d)/t:s,n=o-v.e
p=p?u.L6(d)/t:s
x=p-v.f
u=q>=4?u.v8(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:242}
A.auU.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:937}
A.auT.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:938}
A.bae.prototype={
$1(d){return A.brn(d,this.a.a)},
$S:z+0}
A.baE.prototype={
$1(d){var x=this.a
return d.gdq()!==x.gdq()||d.gbm()!==x.gbm()},
$S:z+0}
A.baV.prototype={
$2(d,e){return e.gdq()*e.gbm()>d.gdq()*d.gbm()?e:d},
$S:z+6}
A.bc4.prototype={
$1(d){return d.gBK()},
$S:z+0}
A.aWC.prototype={
$0(){return this.a.y=!0},
$S:0}
A.aWD.prototype={
$0(){return this.a.y=!1},
$S:0}
A.aWE.prototype={
$0(){var x=this.b,w=this.a.a.d,v=B.fj(x).c
v===$&&B.b()
if(v.m7()){x=B.fj(x).c
x===$&&B.b()
x.kQ(null)
x=null}else x=B.fj(x).ox("/chart/"+w,null)
return x},
$S:0}
A.aWF.prototype={
$0(){var x=this.a
return x.y?null:x.w9(this.b)},
$S:0}
A.aWG.prototype={
$2(d,e){var x,w,v=e.b,u=v==null
if(u&&e.c==null)v=C.iL
else{x=this.a
w=x.ghz()
if(u)v=B.q(y.N,y.cf)
v=x.aG7(A.bNd(this.b,w,this.c,v))}return v},
$S:939}
A.bbh.prototype={
$1(d){return new A.Jn(this.a,D.Qh)},
$S:z+7}
A.baT.prototype={
$2(d,e){return B.N8(B.bBF(new B.ur(B.bj2(C.b7),new B.e6(new A.baU(d,e),null),null)),D.kjF)},
$S:940}
A.baU.prototype={
$1(d){var x=null,w=B.L(d).ax,v=w.p2
w=v==null?w.k2:v
return B.ew(!1,C.Y,!0,x,B.hC(new B.aQ(C.le,new A.VH(this.a,this.b,x),x),!0,x),C.q,w,0,x,x,x,x,x,C.bB)},
$S:941}
A.baS.prototype={
$1(d){var x,w,v,u=B.a([],y.p)
for(x=J.b1(d),w=this.a;x.n();){v=x.gI()
u.push(w.$2(v.a,v.b))}return u},
$S:942}
A.aQ8.prototype={
$1(d){return B.eb(d.ez().D(0,B.ro(this.a.c)),$.ao)},
$S:116}
A.amv.prototype={
$0(){var x=null
return B.bg(B.bI(x,x,C.q,this.a,x,x,x,0.8,x,x,x,x,x),1,x)},
$S:310}
A.amu.prototype={
$2(d,e){return B.pV(this.a.d,B.aZ(d,null,y.bN).w.AU(new B.P(e.b,e.d)))},
$S:284}
A.amr.prototype={
$1(d){var x=""+d
return this.a?B.b6(x):x},
$S:311}
A.ams.prototype={
$1(d){return C.b.kC(this.a.b,new A.amt(d)).b},
$S:943}
A.amt.prototype={
$1(d){return d.a===this.a},
$S:48}
A.amp.prototype={
$1(d){var x=null,w=this.a.bf(0.3),v=this.b.b.h(0,600)
v.toString
return B.bI(x,B.b0(B.a([B.bg(B.R(d.a,x,x,x,x,B.ai(v,13,C.j,1.4,x),x,x,x),4,x),B.bg(B.R(d.b,x,x,x,x,B.ai(this.c,15,C.A,1.4,x),x,x,x),5,x)],y.p),C.F,C.h,C.i,0),C.q,x,x,new B.bX(x,x,new B.cA(C.l,C.l,new B.aX(w,0.8,C.y,-1),C.l),x,x,x,C.Z),x,x,x,C.dB,x,x,x)},
$S:944}
A.amq.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e.b>=560,j=C.d.e3(4),i=y.p
if(k){x=B.a([],i)
for(w=m.b,v=B.Z(w).c,u=B.eN(w,0,B.ir(j,"count",y.S),v),t=u.$ti,u=new B.bx(u,u.gC(0),t.i("bx<az.E>")),s=m.c,t=t.i("az.E");u.n();){r=u.d
x.push(s.$1(r==null?t.a(r):r))}x=B.bg(B.aB(x,C.o,C.h,C.i,0),1,l)
u=B.a([],i)
for(w=B.eN(w,j,l,v),v=w.$ti,w=new B.bx(w,w.gC(0),v.i("bx<az.E>")),v=v.i("az.E");w.n();){r=w.d
u.push(s.$1(r==null?v.a(r):r))}q=B.b0(B.a([x,C.t4,B.bg(B.aB(u,C.o,C.h,C.i,0),1,l)],i),C.F,C.h,C.i,0)}else{x=B.a([],i)
for(w=m.b,v=m.c,p=0;p<8;++p)x.push(v.$1(w[p]))
q=B.aB(x,C.o,C.h,C.i,0)}x=k?360:300
w=k?360:300
v=m.e
u=m.f.b
v=m.d.eB($.akU(),y.q)===C.ez?new B.DF(v,u,!1,l):new B.Cr(v,u,!1,l)
u=m.r
t=B.R("\u0965 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0965",l,l,l,l,B.cn(17,1.35,u),C.bh,l,l)
s=m.w
o=B.R(s.gHo(),l,l,l,l,B.cn(21,1.3,u),C.bh,l,l)
n=m.a.e.b
s=n.length===0?s.grH():n
return B.kT(new B.cG(new B.a5(0,1/0,e.d,1/0),B.aB(B.a([B.aB(B.a([t,C.an,o,B.R(s,l,l,l,l,B.cn(30,1.25,m.x),C.bh,l,l)],i),C.o,C.h,C.i,0),new B.aQ(D.Vs,B.ce(new B.cG(new B.a5(0,x,0,w),v,l),l,l),l),B.aB(B.a([B.bI(l,l,C.q,u,l,l,l,1.2,l,l,l,l,l),q,C.a6,B.R("\u0965 \u0936\u0941\u092d\u092e\u094d \u0965",l,l,l,l,B.ai(u,15,C.A,1.4,l),C.bh,l,l)],i),C.aq,C.h,C.i,0)],i),C.aq,C.ea,C.i,0),l),l,l,C.a3)},
$S:281}
A.avS.prototype={
$1(d){var x=this.a
return B.fA(d.ez().D(0,B.ro(x.a)),x.x)},
$S:116}
A.avZ.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=this.a,e=f.a,d=B.Os(f.gbD(),e.d),a0=B.eN(d,0,B.ir(9,"count",y.S),B.Z(d).c).eU(0)
d=B.a([],y.I)
for(x=B.Z(a0),w=x.c,x=x.i("fb<1>"),v=y.p,u=f.c,t=0;t<9;t+=3){s=u.gac8()
r=B.a([],v)
for(q=new B.fb(a0,t,g,x),q.oK(a0,t,g,w),q=q.ii(0,3),p=q.$ti,q=new B.bx(q,q.gC(0),p.i("bx<az.E>")),p=p.i("az.E");q.n();){o=q.d
if(o==null)o=p.a(o)
n=f.gna().cS(o.a)
m=f.a5s(o.b,o.c)
l=f.gjC()
k=B.nb(l,e,!1).ab6(o,!0)
j=f.x
k=j?k.b:k.a
k=B.a([new A.l0(n+" \xb7 "+m,g),new A.k4(k,g,g)],v)
for(o=B.nb(l,e,!1).ab7(o,!0),n=o.length,i=0;i<o.length;o.length===n||(0,B.u)(o),++i){h=o[i]
m=h.b
m=j?m.b:m.a
l=h.a
k.push(new A.k4(m,j?l.b:l.a,g))}C.b.N(r,k)}d.push(new B.h(s,new A.oE(r,g)))}d.push(new B.h(u.gakK()+" \xb7 "+u.gKB(),f.aMx()))
return d},
$S:314}
A.avL.prototype={
$1(d){var x=this.a.c
return d?x.gTg():x.gTf()},
$S:45}
A.avU.prototype={
$3(d,e,f){var x,w,v,u=this.a,t=u.gna(),s=e.b,r=t.dV(0,s),q=u.a2d(e.c)
s=C.U.h(0,C.b.be(C.u,s))
s.toString
s=t.cS(s)
x=e.d
w=t.hT(x)
u=u.x
v=""+e.e
if(u)v=B.b6(v)
x=t.cS(C.c5[C.d.q(C.b.be(C.cY,x),9)])
t=""+f
u=u?B.b6(t):t
return B.a([d,r,q,s,w+" "+v,x,u],y.s)},
$S:946}
A.avT.prototype={
$1(d){return this.a.gIl().a[2].p(0,d)&&d!==C.b0&&d!==C.bz},
$S:9}
A.avN.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this.a,o=new A.avO(p),n=B.q(y.Q,y.bp)
for(x=0;x<9;++x){w=C.aj[x]
n.m(0,w,p.gbD().aA(w).b)}v=new A.avP(p,n)
u=p.gbD().a.a
t=p.c
s=p.x
p=B.a([new B.h(t.gafZ(),o.$2(v.$1(C.x),n)),new B.h(t.ga_1(),o.$2(v.$1(C.M),n)),new B.h(t.gWy()+" \xb7 "+B.eb(new B.ah(Date.now(),0,!1),s),o.$2(C.c.af(C.c.q(u,360)/30),p.gIl().a[3]))],y.I)
for(x=0;x<15;++x){r=C.qs[x]
q=s?B.b6(r):r
p.push(new B.h(q+" \xb7 "+B.bgz(t,r),o.$3(B.B0(r,u),n,new A.avM(r))))}return p},
$S:314}
A.avO.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q=B.a([],y.c)
for(x=e.gh_(),x=x.gR(x),w=f==null,v=this.a,u=v.gaJT();x.n();){t=x.gI()
s=t.a
t=t.b
r=w?u:f
q.push(new B.dp(s,t,C.c.q(r.$1(t.a)-d,12)+1))}return v.b===C.ez?new B.DF(d,q,!0,null):new B.Cr(d,q,!0,null)},
$2(d,e){return this.$3(d,e,null)},
$S:947}
A.avP.prototype={
$1(d){return C.c.af(C.c.q(this.b.h(0,d).a,360)/30)},
$S:239}
A.avM.prototype={
$1(d){return B.B0(this.a,d)},
$S:163}
A.avV.prototype={
$2(d,e){var x,w,v,u=B.a([d],y.s)
for(x=this.a.x,w=1;w<=12;++w){v=e.h(0,w)
v.toString
v=""+v
u.push(x?B.b6(v):v)}v=""+new B.b7(e,B.l(e).i("b7<2>")).kD(0,0,new A.avW())
u.push(x?B.b6(v):v)
return u},
$S:948}
A.avW.prototype={
$2(d,e){return d+e},
$S:57}
A.avX.prototype={
$1(d){var x=C.c.ar(d/60,2)
return this.a.x?B.b6(x):x},
$S:265}
A.avR.prototype={
$2(d,e){var x=B.oA(e),w=this.a,v=w.gna()
return B.a([d,v.dV(0,x.b)+" "+w.a2d(x.c),v.cS(C.c5[C.d.q(C.b.be(C.cY,x.d),9)]),v.cS(B.avJ(e)),v.cS(B.be2(e))],y.s)},
$S:949}
A.avQ.prototype={
$1(d){var x=this.a.c
return B.a([d,x.gUG(),x.gJi(),x.gJj(),x.gJk()],y.s)},
$S:950}
A.avY.prototype={
$1(d){return d.b},
$S:81}
A.aRK.prototype={
$2(d,e){return B.bdx(C.f4,new B.aU(e.b,null,B.aB(this.a.c,C.aq,C.h,C.i,0),null),C.ex)},
$S:951}
A.b33.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o=null,n=B.a([],y.p)
for(x=B.fk(d,0,y.N),w=J.b1(x.a),x=x.b,v=new B.eu(w,x),u=e.b,t=this.a,s=t.d,r=J.rr(u),t=t.b;v.n();){q=v.c
q=q>=0?new B.h(x+q,w.gI()):B.a2(B.bV())
p=q.a===0&&!r.j(u,s.h(0,500))?e.dj(t.h(0,950)):e
n.push(new B.aQ(D.W0,B.R(q.b,o,o,o,o,p,o,o,o),o))}return new B.fF(new B.bX(f,o,o,o,o,o,C.Z),n)},
$2(d,e){return this.$3(d,e,null)},
$S:952}
A.aBo.prototype={
$2(d,e){return d},
$S:z+9}
A.aBn.prototype={
$1(d){return d.y},
$S:z+2}
A.aBp.prototype={
$0(){var x=0,w=B.A(y.D),v,u=this,t
var $async$$0=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:t=new A.CH(new Uint8Array(65536))
x=3
return B.v(u.a.Rd(t,u.b),$async$$0)
case 3:v=C.v.dN(t.a,0,t.b)
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$$0,w)},
$S:953}
A.aBh.prototype={
$1(d){return new A.eK(d.a,d.b)},
$S:z+10}
A.aBg.prototype={
$1(d){return new A.fW(d)},
$S:z+11}
A.aBj.prototype={
$2(d,e){return new B.bS(d,new A.eK(e.a,e.b),y.Z)},
$S:z+12}
A.aBk.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:954}
A.aBl.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.dD(B.bd(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.dD(new B.cu(d))
if(v.a!=null)if(e instanceof A.cC||e instanceof A.kM)u.kR(10)
else u.dD(B.bd(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.fW))if(!(e instanceof A.xf))x=e instanceof A.eK
if(x)u.kR(32)}e.ic(w.d,u,v.a)
if(v.a!=null)u.kR(10)},
$S(){return B.l(this.b).i("~(d,cC.T)")}}
A.aBv.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=C.d.DU(e,(d-u-1)*8)
v&2&&B.G(x,9)
x.setUint8(t,s&255);++w.a}},
$S:955}
A.aBu.prototype={
$2(d,e){return C.d.bY(d.a,e.a)},
$S:z+3}
A.aBs.prototype={
$2(d,e){return C.d.bY(d.a,e.a)},
$S:z+3}
A.aBt.prototype={
$2(d,e){return d+e},
$S:57}
A.aBr.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.fB.prototype
x.E7=x.ru
x=A.CG.prototype
x.aoD=x.De
x=A.R8.prototype
x.aqr=x.ru
x=A.a6E.prototype
x.aq_=x.K1})();(function installTearOffs(){var x=a.installInstanceTearOff,w=a._instance_1u
x(A.a8B.prototype,"gaQM",0,1,null,["$3$level$windowBits","$1"],["ad8","pk"],4,0,0)
w(A.a_U.prototype,"gaJT","aJU",8)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.F,[A.aMw,A.aoJ,A.lU,A.aTI,A.b2r,A.a8B,A.av3,A.aAt,A.ei,A.wy,A.Zk,A.pA,A.BE,A.aW7,A.ali,A.a_z,A.a_U,A.a2M,A.aBm,A.c8,A.a2N,A.a2V,A.adT,A.CH,A.Fm,A.a2P,A.aBq,A.Lw,A.hi,A.bev,A.Lx,A.apa,A.we,A.VL,A.apz,A.alg,A.Zr,A.a6E,A.auJ,A.a2x,A.aB3,A.a5O,A.aKO,A.BN,A.aWp,A.AJ])
u(A.b5o,A.aMw)
v(B.ES,[A.yR,A.Hh,A.mh,A.i6,A.Bn,A.pB,A.ZF,A.BT,A.Zv,A.a2T,A.a2Y,A.a2W,A.Lr,A.a2X,A.a2Q,A.a2U,A.VM,A.hQ,A.CC,A.IY,A.IX,A.a5P])
u(A.av2,A.av3)
u(A.aAs,A.aAt)
v(B.o,[A.Aq,A.Ar,A.As,A.At,A.Au,A.Av,A.Ax,A.Ay,A.Az,A.AA,A.AB,A.vI,A.iA,A.ia,A.xh,A.xi,A.xj,A.xk,A.xl,A.xm,A.xn,A.xo,A.xp,A.xq,A.xr,A.xs,A.f8])
v(A.vI,[A.anQ,A.Wq])
u(A.IG,A.wy)
v(B.rJ,[A.auy,A.auz,A.auA,A.baV,A.aWG,A.baT,A.amu,A.amq,A.avV,A.avW,A.avR,A.aRK,A.aBo,A.aBj,A.aBk,A.aBl,A.aBv,A.aBu,A.aBs,A.aBt])
v(B.kk,[A.bbi,A.auU,A.auT,A.bae,A.baE,A.bc4,A.bbh,A.baU,A.baS,A.aQ8,A.amr,A.ams,A.amt,A.amp,A.avS,A.avL,A.avU,A.avT,A.avO,A.avP,A.avM,A.avX,A.avQ,A.avY,A.b33,A.aBn,A.aBh,A.aBg,A.aBr])
v(A.ia,[A.Jr,A.Js,A.Jt,A.Ju,A.Jv,A.Jw,A.BG,A.BH,A.BI,A.Jx,A.BJ,A.pC])
u(A.tK,B.AI)
u(A.adU,B.vO)
v(B.rI,[A.aWC,A.aWD,A.aWE,A.aWF,A.amv,A.avZ,A.avN,A.aBp])
v(B.ab,[A.aaE,A.VH,A.oE,A.l0,A.k4,A.nf,A.a9N,A.a0e])
u(A.VG,B.i2)
u(A.abU,B.AP)
v(A.c8,[A.kM,A.xf,A.cC,A.eK,A.ec,A.fW,A.jQ,A.tL,A.adV])
u(A.Vi,B.cw)
u(A.Lt,A.cC)
u(A.ex,A.adT)
u(A.lw,A.eK)
u(A.a2Z,A.adV)
u(A.fB,A.ex)
v(A.fB,[A.a2O,A.a2L,A.CG,A.a2R,A.R8,A.a2S])
u(A.CI,A.CG)
u(A.Lu,A.CI)
u(A.Lv,A.R8)
u(A.Iu,A.apz)
u(A.alf,A.alg)
u(A.Jn,A.a6E)
u(A.auI,A.auJ)
u(A.aDu,A.auI)
u(A.a64,A.BN)
x(A.adT,A.a2N)
x(A.adV,A.a2N)
w(A.R8,A.aBq)})()
B.FY(b.typeUniverse,JSON.parse('{"yR":{"Q":[]},"Hh":{"Q":[]},"mh":{"Q":[]},"Aq":{"cc":[],"o":["aV"],"o.E":"aV"},"Ar":{"cc":[],"o":["aV"],"o.E":"aV"},"As":{"cc":[],"o":["aV"],"o.E":"aV"},"At":{"cc":[],"o":["aV"],"o.E":"aV"},"Au":{"cc":[],"o":["aV"],"o.E":"aV"},"Av":{"cc":[],"o":["aV"],"o.E":"aV"},"Ax":{"cc":[],"o":["aV"],"o.E":"aV"},"Ay":{"cc":[],"o":["aV"],"o.E":"aV"},"Az":{"cc":[],"o":["aV"],"o.E":"aV"},"AA":{"cc":[],"o":["aV"],"o.E":"aV"},"AB":{"cc":[],"o":["aV"],"o.E":"aV"},"vI":{"cc":[],"o":["aV"],"o.E":"aV"},"anQ":{"cc":[],"o":["aV"],"o.E":"aV"},"Wq":{"cc":[],"o":["aV"],"o.E":"aV"},"i6":{"Q":[]},"Bn":{"Q":[]},"pB":{"Q":[]},"iA":{"o":["ca"],"o.E":"ca"},"ZF":{"Q":[]},"ia":{"o":["ca"]},"Jr":{"ia":[],"o":["ca"],"o.E":"ca"},"Js":{"ia":[],"o":["ca"],"o.E":"ca"},"Jt":{"ia":[],"o":["ca"],"o.E":"ca"},"Ju":{"ia":[],"o":["ca"],"o.E":"ca"},"Jv":{"ia":[],"o":["ca"],"o.E":"ca"},"Jw":{"ia":[],"o":["ca"],"o.E":"ca"},"BG":{"ia":[],"o":["ca"],"o.E":"ca"},"BH":{"ia":[],"o":["ca"],"o.E":"ca"},"BI":{"ia":[],"o":["ca"],"o.E":"ca"},"Jx":{"ia":[],"o":["ca"],"o.E":"ca"},"BJ":{"ia":[],"o":["ca"],"o.E":"ca"},"pC":{"ia":[],"o":["ca"],"o.E":"ca"},"BT":{"Q":[]},"xh":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xi":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xj":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xk":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xl":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xm":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xn":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xo":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xp":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xq":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xr":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"xs":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"f8":{"ca":[],"cc":[],"o":["aV"],"o.E":"aV"},"Zv":{"Q":[]},"a_z":{"bP":[]},"tK":{"V":[],"c":[]},"adU":{"a1":["tK"]},"aaE":{"ab":[],"c":[]},"VH":{"ab":[],"c":[]},"VG":{"i2":[],"V":[],"c":[]},"oE":{"ab":[],"c":[]},"l0":{"ab":[],"c":[]},"k4":{"ab":[],"c":[]},"nf":{"ab":[],"c":[]},"a9N":{"ab":[],"c":[]},"a0e":{"ab":[],"c":[]},"abU":{"am":[]},"a2T":{"Q":[]},"kM":{"c8":[]},"Vi":{"cw":["eZ","eZ"],"cw.S":"eZ","cw.T":"eZ"},"xf":{"c8":[]},"cC":{"c8":[],"cC.T":"1"},"Lt":{"cC":["c8"],"c8":[],"cC.T":"c8"},"eK":{"c8":[]},"ec":{"c8":[]},"fW":{"c8":[]},"jQ":{"c8":[]},"a2Y":{"Q":[]},"tL":{"c8":[]},"a2W":{"Q":[]},"lw":{"eK":[],"c8":[]},"Lr":{"Q":[]},"a2Z":{"c8":[]},"a2O":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"a2X":{"Q":[]},"a2L":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"Lu":{"CI":[],"fB":["cC<c8>"],"ex":["cC<c8>"]},"a2Q":{"Q":[]},"a2R":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"fB":{"ex":["1"]},"CG":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"Lv":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"a2U":{"Q":[]},"a2S":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"CI":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"VM":{"Q":[]},"hQ":{"Q":[]},"CC":{"Q":[]},"IY":{"Q":[]},"IX":{"Q":[]},"a5P":{"Q":[]},"a64":{"BN":[]},"ca":{"cc":[],"o":["aV"]},"bCq":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"bCs":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"bCy":{"fB":["cC<c8>"],"ex":["cC<c8>"]},"bCA":{"fB":["cC<c8>"],"ex":["cC<c8>"]}}'))
var y=(function rtii(){var x=B.aa
return{x:x("hX"),J:x("it"),F:x("dG<ck?>"),q:x("f1"),V:x("cu"),G:x("cc"),U:x("bs<i6,j>"),Q:x("a9"),P:x("pA"),r:x("BE"),u:x("ia"),W:x("pC"),B:x("BN"),X:x("r<ah>"),_:x("r<fQ<a1<V>>>"),c:x("r<dp>"),g:x("r<iA>"),T:x("r<BN>"),R:x("r<fy>"),E:x("r<D<d>>"),m:x("r<a2x>"),k:x("r<bCq>"),O:x("r<bRn>"),Y:x("r<fB<c8>>"),f:x("r<Lv>"),e:x("r<tL>"),d:x("r<lw>"),C:x("r<ca>"),h:x("r<+(d,d)>"),I:x("r<+(d,c)>"),a7:x("r<ql>"),s:x("r<d>"),aY:x("r<fF>"),p:x("r<c>"),n:x("r<p>"),t:x("r<j>"),d7:x("r<aV>"),cl:x("bD<a1<V>>"),ai:x("wN<Fm>"),bF:x("D<d>"),L:x("D<j>"),Z:x("bS<d,eK>"),cg:x("b2<d,@>"),cF:x("de<a9,d>"),A:x("Y<ah,d>"),bN:x("iD"),as:x("bk"),ab:x("kK"),bJ:x("kM<c8>"),K:x("c8"),cu:x("cC<c8>"),v:x("bCs"),bS:x("a2P"),az:x("Lu"),z:x("eK"),bm:x("ec"),ac:x("fW"),a:x("ex<c8>"),cK:x("ex<Lt>"),M:x("fB<c8>"),cC:x("bCy"),b0:x("bCA"),aI:x("tL"),bG:x("CI"),bq:x("+(j?,j?)"),cU:x("ql"),N:x("d"),bA:x("yj"),w:x("iL"),D:x("eZ"),j:x("an<a9>"),ci:x("d1<eK>"),l:x("c"),bp:x("iq"),d4:x("ap<~>"),cB:x("FI"),y:x("t"),i:x("p"),cf:x("@"),S:x("j"),H:x("hX?"),b:x("fW?"),bv:x("Fm?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.Qh=new A.VM(0,"fill")
D.un=new A.Hh(0,"littleEndian")
D.oz=new A.Hh(1,"bigEndian")
D.uo=new B.j3(B.bs9(),B.aa("j3<p>"))
D.kuF=new A.alf()
D.Rd=new A.a2M()
D.Ry=new A.a8B()
D.oF=new A.mh(0,"rgba")
D.uN=new A.mh(1,"bgra")
D.uO=new A.mh(2,"abgr")
D.uP=new A.mh(3,"argb")
D.oG=new A.mh(4,"rgb")
D.uQ=new A.mh(5,"bgr")
D.uR=new A.mh(6,"grayAlpha")
D.uS=new A.mh(7,"red")
D.Vl=new A.Iu(0,0,0,0)
D.Vs=new B.aj(0,16,0,16)
D.Vt=new B.aj(0,16,0,4)
D.VC=new B.aj(12,8,12,0)
D.VD=new B.aj(14,14,14,10)
D.VK=new B.aj(16,16,16,96)
D.W0=new B.aj(4,3,4,3)
D.IZ=new A.hi(0,0)
D.Wi=new A.Zr(D.IZ,D.IZ)
D.Wq=new A.Zv(2,"both")
D.Ws=new A.IX(0,"normal")
D.hr=new A.IX(1,"italic")
D.Wu=new A.IY(0,"normal")
D.hs=new A.IY(1,"bold")
D.fj=new A.Bn(0,"uint")
D.lx=new A.Bn(1,"int")
D.ly=new A.Bn(2,"float")
D.ht=new A.i6(0,"uint1")
D.hu=new A.i6(1,"uint2")
D.hv=new A.i6(10,"float32")
D.hw=new A.i6(11,"float64")
D.hx=new A.i6(2,"uint4")
D.cu=new A.i6(3,"uint8")
D.jb=new A.i6(4,"uint16")
D.jc=new A.i6(5,"uint32")
D.jd=new A.i6(6,"int8")
D.je=new A.i6(7,"int16")
D.jf=new A.i6(8,"int32")
D.hy=new A.i6(9,"float16")
D.lA=new A.ZF(2,"sequence")
D.WM=new B.bB(57857,"MaterialIcons",null,!1)
D.Xy=new B.eH(D.WM,null,null,null,null)
D.D=new A.pB(0,"none")
D.b8=new A.pB(2,"ascii")
D.aG=new A.pB(3,"short")
D.cv=new A.pB(4,"long")
D.dm=new A.pB(5,"rational")
D.lG=new A.pB(7,"undefined")
D.dC=new A.BT(0,"nearest")
D.Yc=new A.BT(1,"linear")
D.Yd=new A.BT(3,"average")
D.acx=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.agG=x([252,243,207,63],y.t)
D.al7=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.amz=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.aua=x([3,5],y.t)
D.aS_=x([60,60],y.t)
D.aSg=x([62,62],y.t)
D.aSp=x([63,207,243,252],y.t)
D.xM=x([3,5,3,3,3],y.t)
D.bjL=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.bGq=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.bUL=x([5,2,2,2,2,2,2,2,2,2,2,2,2,3],y.t)
D.ci3=x([37,194,165,194,177,195,171,10],y.t)
D.cqE=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.cBG=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.cXZ=x([4,4,3,4,6,4,2],y.t)
D.d2R=x([254,253,251,247,239,223,191,127],y.t)
D.d5A=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.d6G=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.dHs=x([4,3,3,3,3,3,3],y.t)
D.h_L=x([],B.aa("r<we>"))
D.kbj=new A.ec("/PDF")
D.kbk=new A.ec("/Text")
D.kbc=new A.ec("/ImageB")
D.kbh=new A.ec("/ImageC")
D.hLL=x([D.kbj,D.kbk,D.kbc,D.kbh],B.aa("r<ec>"))
D.dI=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.i1Z=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.jNN=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
D.k99={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
D.I0=new B.ag(D.k99,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.aa("ag<d,j>"))
D.kpu=new A.hQ(0,"courier")
D.kpv=new A.hQ(1,"courierBold")
D.kpA=new A.hQ(2,"courierBoldOblique")
D.kpB=new A.hQ(3,"courierOblique")
D.Oz=new A.hQ(4,"helvetica")
D.OA=new A.hQ(5,"helveticaBold")
D.OB=new A.hQ(6,"helveticaBoldOblique")
D.OC=new A.hQ(7,"helveticaOblique")
D.kpC=new A.hQ(8,"times")
D.kpD=new A.hQ(9,"timesBold")
D.kpw=new A.hQ(10,"timesBoldItalic")
D.kpx=new A.hQ(11,"timesItalic")
D.kpy=new A.hQ(12,"symbol")
D.kpz=new A.hQ(13,"zapfDingbats")
D.k6B=new B.bs([D.kpu,"Courier",D.kpv,"Courier-Bold",D.kpA,"Courier-BoldOblique",D.kpB,"Courier-Oblique",D.Oz,"Helvetica",D.OA,"Helvetica-Bold",D.OB,"Helvetica-BoldOblique",D.OC,"Helvetica-Oblique",D.kpC,"Times-Roman",D.kpD,"Times-Bold",D.kpw,"Times-BoldItalic",D.kpx,"Times-Italic",D.kpy,"Symbol",D.kpz,"ZapfDingbats"],B.aa("bs<hQ,d>"))
D.Ir=new B.bs([D.ht,1,D.hu,3,D.hx,15,D.cu,255,D.jb,65535,D.jc,4294967295,D.jd,127,D.je,32767,D.jf,2147483647,D.hy,1,D.hv,1,D.hw,1],y.U)
D.k8A=new B.bs([D.ht,1,D.hu,1,D.hx,1,D.cu,1,D.jb,2,D.jc,4,D.jd,1,D.je,2,D.jf,4,D.hy,2,D.hv,4,D.hw,8],y.U)
D.k9q=new B.i(0,-4)
D.k9z=new B.i(4.5,-4.5)
D.k9K=new B.i(-4.5,4.5)
D.k9O=new B.i(-4.5,-4.5)
D.k9U=new B.i(4.5,4.5)
D.kaT=new A.CC(0,"natural")
D.kaU=new A.CC(1,"landscape")
D.kaV=new A.CC(2,"portrait")
D.n8=new A.Lr(1,"inUse")
D.IW=new A.a2Q(0,"topLeft")
D.IX=new A.ec("/DeviceRGB")
D.kb9=new A.ec("/Page")
D.kba=new A.ec("/ASCII85Decode")
D.kbb=new A.ec("/FlateDecode")
D.kbd=new A.ec("/Pages")
D.kbe=new A.ec("/DeviceGray")
D.kbf=new A.ec("/Group")
D.kbg=new A.ec("/XRef")
D.kbi=new A.ec("/Catalog")
D.kbl=new A.ec("/Transparency")
D.kbm=new A.fW(0)
D.IY=new A.fW(8)
D.kbn=new A.Lw(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.kbo=new A.a2T(0,"none")
D.kv1=new A.a2U(0,"none")
D.J_=new A.a2Y(1,"pdf_1_5")
D.kbp=new A.a2V(null,null,!1,D.J_)
D.kbq=new A.a2W(0,"binary")
D.kbr=new A.a2X(0,"fill")
D.kb8=new A.Lr(0,"free")
D.kbs=new A.lw(0,D.kb8,0,65535)
D.Nq=new B.cT([D.hy,D.hv,D.hw],B.aa("cT<i6>"))
D.kjF=new B.P(640,905)
D.kkA=new A.a5P(0,"solid")
D.kkD=new A.a5O(0)
D.nX=new A.yR(0,"none")
D.ktb=new A.yR(1,"partial")
D.ktc=new A.yR(2,"full")
D.kd=new A.yR(3,"finish")
D.kuC=new A.b5o(null)})();(function staticFields(){$.nB=B.cd()
$.br3=null
$.hc=null
$.bkz=B.cd()
$.beu=B.q(y.i,y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bSN","bhM",()=>B.KR(D.acx))
x($,"bSM","bcg",()=>B.KR(D.cBG))
x($,"bSL","buX",()=>B.KR(D.amz))
x($,"bSK","bhL",()=>B.KR(D.i1Z))
x($,"bSH","bhK",()=>B.KR(D.bGq))
x($,"bSO","bhN",()=>B.KR(D.cqE))
x($,"bSJ","buW",()=>B.a2d(D.al7))
x($,"bSI","buV",()=>B.a2d(D.bjL))
x($,"bT0","bci",()=>B.a2d(D.d5A))
x($,"bSZ","bhP",()=>B.a2d(D.d6G))
x($,"bT_","bv3",()=>A.bfL($.bci(),$.bhM(),257,286,15))
x($,"bSY","bv2",()=>A.bfL($.bhP(),$.bcg(),0,30,15))
x($,"bSX","bv1",()=>A.bfL(null,$.buX(),0,19,7))
x($,"bVN","bin",()=>{var v=null,u="ISOSpeed"
return B.al([11,A.ac("ProcessingSoftware",D.b8,v),254,A.ac("SubfileType",D.cv,1),255,A.ac("OldSubfileType",D.cv,1),256,A.ac("ImageWidth",D.cv,1),257,A.ac("ImageLength",D.cv,1),258,A.ac("BitsPerSample",D.aG,1),259,A.ac("Compression",D.aG,1),262,A.ac("PhotometricInterpretation",D.aG,1),263,A.ac("Thresholding",D.aG,1),264,A.ac("CellWidth",D.aG,1),265,A.ac("CellLength",D.aG,1),266,A.ac("FillOrder",D.aG,1),269,A.ac("DocumentName",D.b8,v),270,A.ac("ImageDescription",D.b8,v),271,A.ac("Make",D.b8,v),272,A.ac("Model",D.b8,v),273,A.ac("StripOffsets",D.cv,v),274,A.ac("Orientation",D.aG,1),277,A.ac("SamplesPerPixel",D.aG,1),278,A.ac("RowsPerStrip",D.cv,1),279,A.ac("StripByteCounts",D.cv,1),280,A.ac("MinSampleValue",D.aG,1),281,A.ac("MaxSampleValue",D.aG,1),282,A.ac("XResolution",D.dm,1),283,A.ac("YResolution",D.dm,1),284,A.ac("PlanarConfiguration",D.aG,1),285,A.ac("PageName",D.b8,v),286,A.ac("XPosition",D.dm,1),287,A.ac("YPosition",D.dm,1),290,A.ac("GrayResponseUnit",D.aG,1),291,A.ac("GrayResponseCurve",D.D,v),292,A.ac("T4Options",D.D,v),293,A.ac("T6Options",D.D,v),296,A.ac("ResolutionUnit",D.aG,1),297,A.ac("PageNumber",D.aG,2),300,A.ac("ColorResponseUnit",D.D,v),301,A.ac("TransferFunction",D.aG,768),305,A.ac("Software",D.b8,v),306,A.ac("DateTime",D.b8,v),315,A.ac("Artist",D.b8,v),316,A.ac("HostComputer",D.b8,v),317,A.ac("Predictor",D.aG,1),318,A.ac("WhitePoint",D.dm,2),319,A.ac("PrimaryChromaticities",D.dm,6),320,A.ac("ColorMap",D.aG,v),321,A.ac("HalftoneHints",D.aG,2),322,A.ac("TileWidth",D.cv,1),323,A.ac("TileLength",D.cv,1),324,A.ac("TileOffsets",D.cv,v),325,A.ac("TileByteCounts",D.cv,v),326,A.ac("BadFaxLines",D.D,v),327,A.ac("CleanFaxData",D.D,v),328,A.ac("ConsecutiveBadFaxLines",D.D,v),332,A.ac("InkSet",D.D,v),333,A.ac("InkNames",D.D,v),334,A.ac("NumberofInks",D.D,v),336,A.ac("DotRange",D.D,v),337,A.ac("TargetPrinter",D.b8,v),338,A.ac("ExtraSamples",D.aG,v),339,A.ac("SampleFormat",D.aG,1),340,A.ac("SMinSampleValue",D.D,v),341,A.ac("SMaxSampleValue",D.D,v),342,A.ac("TransferRange",D.D,v),343,A.ac("ClipPath",D.D,v),512,A.ac("JPEGProc",D.D,v),513,A.ac("JPEGInterchangeFormat",D.D,v),514,A.ac("JPEGInterchangeFormatLength",D.D,v),529,A.ac("YCbCrCoefficients",D.dm,3),530,A.ac("YCbCrSubSampling",D.aG,1),531,A.ac("YCbCrPositioning",D.aG,1),532,A.ac("ReferenceBlackWhite",D.dm,6),700,A.ac("ApplicationNotes",D.aG,1),18246,A.ac("Rating",D.aG,1),33421,A.ac("CFARepeatPatternDim",D.D,v),33422,A.ac("CFAPattern",D.D,v),33423,A.ac("BatteryLevel",D.D,v),33432,A.ac("Copyright",D.b8,v),33434,A.ac("ExposureTime",D.dm,1),33437,A.ac("FNumber",D.dm,v),33723,A.ac("IPTC-NAA",D.cv,1),34665,A.ac("ExifOffset",D.D,v),34675,A.ac("InterColorProfile",D.D,v),34850,A.ac("ExposureProgram",D.aG,1),34852,A.ac("SpectralSensitivity",D.b8,v),34853,A.ac("GPSOffset",D.D,v),34855,A.ac(u,D.cv,1),34856,A.ac("OECF",D.D,v),34864,A.ac("SensitivityType",D.aG,1),34866,A.ac("RecommendedExposureIndex",D.cv,1),34867,A.ac(u,D.cv,1),36864,A.ac("ExifVersion",D.lG,v),36867,A.ac("DateTimeOriginal",D.b8,v),36868,A.ac("DateTimeDigitized",D.b8,v),36880,A.ac("OffsetTime",D.b8,v),36881,A.ac("OffsetTimeOriginal",D.b8,v),36882,A.ac("OffsetTimeDigitized",D.b8,v),37121,A.ac("ComponentsConfiguration",D.lG,v),37122,A.ac("CompressedBitsPerPixel",D.D,v),37377,A.ac("ShutterSpeedValue",D.D,v),37378,A.ac("ApertureValue",D.D,v),37379,A.ac("BrightnessValue",D.D,v),37380,A.ac("ExposureBiasValue",D.D,v),37381,A.ac("MaxApertureValue",D.D,v),37382,A.ac("SubjectDistance",D.D,v),37383,A.ac("MeteringMode",D.D,v),37384,A.ac("LightSource",D.D,v),37385,A.ac("Flash",D.D,v),37386,A.ac("FocalLength",D.D,v),37396,A.ac("SubjectArea",D.D,v),37500,A.ac("MakerNote",D.lG,v),37510,A.ac("UserComment",D.lG,v),37520,A.ac("SubSecTime",D.D,v),37521,A.ac("SubSecTimeOriginal",D.D,v),37522,A.ac("SubSecTimeDigitized",D.D,v),40091,A.ac("XPTitle",D.D,v),40092,A.ac("XPComment",D.D,v),40093,A.ac("XPAuthor",D.D,v),40094,A.ac("XPKeywords",D.D,v),40095,A.ac("XPSubject",D.D,v),40960,A.ac("FlashPixVersion",D.D,v),40961,A.ac("ColorSpace",D.aG,1),40962,A.ac("ExifImageWidth",D.aG,1),40963,A.ac("ExifImageLength",D.aG,1),40964,A.ac("RelatedSoundFile",D.D,v),40965,A.ac("InteroperabilityOffset",D.D,v),41483,A.ac("FlashEnergy",D.D,v),41484,A.ac("SpatialFrequencyResponse",D.D,v),41486,A.ac("FocalPlaneXResolution",D.D,v),41487,A.ac("FocalPlaneYResolution",D.D,v),41488,A.ac("FocalPlaneResolutionUnit",D.D,v),41492,A.ac("SubjectLocation",D.D,v),41493,A.ac("ExposureIndex",D.D,v),41495,A.ac("SensingMethod",D.D,v),41728,A.ac("FileSource",D.D,v),41729,A.ac("SceneType",D.D,v),41730,A.ac("CVAPattern",D.D,v),41985,A.ac("CustomRendered",D.D,v),41986,A.ac("ExposureMode",D.D,v),41987,A.ac("WhiteBalance",D.D,v),41988,A.ac("DigitalZoomRatio",D.D,v),41989,A.ac("FocalLengthIn35mmFilm",D.D,v),41990,A.ac("SceneCaptureType",D.D,v),41991,A.ac("GainControl",D.D,v),41992,A.ac("Contrast",D.D,v),41993,A.ac("Saturation",D.D,v),41994,A.ac("Sharpness",D.D,v),41995,A.ac("DeviceSettingDescription",D.D,v),41996,A.ac("SubjectDistanceRange",D.D,v),42016,A.ac("ImageUniqueID",D.D,v),42032,A.ac("CameraOwnerName",D.b8,v),42033,A.ac("BodySerialNumber",D.b8,v),42034,A.ac("LensSpecification",D.D,v),42035,A.ac("LensMake",D.b8,v),42036,A.ac("LensModel",D.b8,v),42037,A.ac("LensSerialNumber",D.b8,v),42240,A.ac("Gamma",D.dm,1),50341,A.ac("PrintIM",D.D,v),59932,A.ac("Padding",D.D,v),59933,A.ac("OffsetSchema",D.D,v),65e3,A.ac("OwnerName",D.b8,v),65001,A.ac("SerialNumber",D.b8,v)],y.S,B.aa("Zk"))})
x($,"bTk","bhS",()=>B.azP(1))
x($,"bTl","bvj",()=>A.bFv(C.fD.gaH($.bhS())))
x($,"bRo","bhy",()=>B.bd(4096,null,!1,B.aa("d?")))
w($,"bVJ","bwF",()=>D.Ry.gaQM())})()};
(a=>{a["K8enP/QEEWtneCMTyIEjtfm1azc="]=a.current})($__dart_deferred_initializers__);