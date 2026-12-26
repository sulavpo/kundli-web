((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={aLk:function aLk(){},b2Z:function b2Z(d){this.a=d},
bw7(d,e,f,g,h,i){var x=A.bcZ(),w=A.bcZ(),v=A.bcZ(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.anX(d,h,x,w,v,u,t,s)
x.aBd(g,e,f,i)
x.aue(D.k1)
return x},
bhk(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
bcZ(){return new A.aS0()},
bDy(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bDz(r,s)
v&2&&B.F(d)
d[t]=r}},
bDz(d,e){var x,w=0
do{x=A.k1(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.k1(w,1)},
bmo(d){return d<256?$.bf8()[d]:$.bf8()[256+A.k1(d,7)]},
bda(d,e,f,g,h){return new A.b09(d,e,f,g,h)},
k1(d,e){if(d>=0)return C.d.Dq(d,e)
else return C.d.Dq(d,e)+C.d.kZ(2,(~e>>>0)+65536&65535)},
yv:function yv(d,e){this.a=d
this.b=e},
anX:function anX(d,e,f,g,h,i,j,k){var _=this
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
_.a4=_.a5=_.X=_.U=_.A=_.b8=_.bk=_.y2=_.y1=_.xr=$},
lH:function lH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aS0:function aS0(){this.c=this.b=this.a=$},
b09:function b09(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a80:function a80(){},
GN:function GN(d,e){this.a=d
this.b=e},
bbr(d,e,f,g){var x,w,v,u,t=new A.auc(e)
if(g==null)g=0
B.e7(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.cF(d))
u=J.hO(C.u.gaH(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
auc:function auc(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
aud:function aud(){},
bzx(d,e){var x=e==null?32768:e
return new A.azh(new Uint8Array(x),d)},
azh:function azh(d,e){this.b=0
this.c=d
this.a=e},
azi:function azi(){},
ee:function ee(d){this.a=-1
this.b=d},
m5:function m5(d,e){this.a=d
this.b=e},
A5:function A5(d){this.a=d},
bvo(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.A6(x)},
A6:function A6(d){this.a=d},
A7:function A7(d){this.a=d},
A8:function A8(d){this.a=d},
A9:function A9(d){this.a=d},
Aa:function Aa(d){this.a=d},
Ac:function Ac(d,e){this.a=d
this.b=e},
Ad:function Ad(d){this.a=d},
Ae:function Ae(d,e){this.a=d
this.b=e},
Af:function Af(d){this.a=d},
Ag:function Ag(d,e){this.a=d
this.b=e},
vv:function vv(d){this.a=d},
an4:function an4(d){this.a=d},
VP:function VP(d){this.a=d},
FM(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=D.I0.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+C.d.bM(B.bB(d),1)
case 7:return d*10922+C.d.bM(B.bB(d),1)
case 8:return d*715827882+C.d.bM(B.bB(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bM(B.bB(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+C.d.bM(B.bB(d),1)
case 7:return d*2184+C.d.bM(B.bB(d),1)
case 8:return d*143165576+C.d.bM(B.bB(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bM(B.bB(d),6)
case 2:return C.d.bM(B.bB(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return C.d.bM(B.bB(d),1)
case 7:return d*128+C.d.bM(B.bB(d),1)
case 8:return d*8421504+C.d.bM(B.bB(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bM(B.bB(d),14)
case 2:return C.d.bM(B.bB(d),12)
case 3:return C.d.bM(B.bB(d),8)
case 4:return d
case 5:return d*65537
case 6:return C.d.bM(B.bB(d),9)
case 7:return C.d.bM(B.bB(d),1)
case 8:return d*32768+C.d.bM(B.bB(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bM(B.bB(d),30)
case 2:return C.d.bM(B.bB(d),28)
case 3:return C.d.bM(B.bB(d),24)
case 4:return C.d.bM(B.bB(d),16)
case 5:return d
case 6:return C.d.bM(B.bB(d),25)
case 7:return C.d.bM(B.bB(d),17)
case 8:return C.d.bM(B.bB(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bM(B.bB(d),5)
case 2:return d<=0?0:C.d.bM(B.bB(d),3)
case 3:return d<=0?0:d*2+C.d.bM(B.bB(d),6)
case 4:return d<=0?0:d*516+C.d.bM(B.bB(d),5)
case 5:return d<=0?0:d*33818640+C.d.bM(B.bB(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+C.d.bM(B.bB(d),6)
case 8:return d<0?d*16777216:d*16909320+C.d.bM(B.bB(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bM(B.bB(d),13)
case 2:return d<=0?0:C.d.bM(B.bB(d),11)
case 3:return d<=0?0:C.d.bM(B.bB(d),7)
case 4:return d<=0?0:d*2+C.d.bM(B.bB(d),14)
case 5:return d<=0?0:d*131076+C.d.bM(B.bB(d),13)
case 6:return C.d.bM(B.bB(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+C.d.bM(B.bB(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bM(B.bB(d),29)
case 2:return d<=0?0:C.d.bM(B.bB(d),27)
case 3:return d<=0?0:C.d.bM(B.bB(d),23)
case 4:return d<=0?0:C.d.bM(B.bB(d),15)
case 5:return d<=0?0:d*2+C.d.bM(B.bB(d),30)
case 6:return C.d.bM(B.bB(d),24)
case 7:return C.d.bM(B.bB(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return C.b.T(C.b.a_(d,0,1)*3)
case 2:return C.b.T(C.b.a_(d,0,1)*15)
case 3:return C.b.T(C.b.a_(d,0,1)*255)
case 4:return C.b.T(C.b.a_(d,0,1)*65535)
case 5:return C.b.T(C.b.a_(d,0,1)*4294967295)
case 6:return C.b.T(d<0?C.b.a_(d,-1,1)*128:C.b.a_(d,-1,1)*127)
case 7:return C.b.T(d<0?C.b.a_(d,-1,1)*32768:C.b.a_(d,-1,1)*32767)
case 8:return C.b.T(d<0?C.b.a_(d,-1,1)*2147483648:C.b.a_(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
i1:function i1(d,e){this.a=d
this.b=e},
B0:function B0(d,e){this.a=d
this.b=e},
YK(d){var x,w=new A.Ib(B.r(y.N,y.P))
w.aqM(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.cF(x))
return w},
Ib:function Ib(d){this.b=null
this.a=d},
aa(d,e,f){return new A.YL(d,e)},
YL:function YL(d,e){this.a=d
this.b=e},
wi:function wi(d){this.a=d},
atI:function atI(d){this.a=d},
bil(d){var x=new A.pn(B.r(y.S,y.r),new A.wi(B.r(y.N,y.P)))
x.aMO(d)
return x},
pn:function pn(d,e){this.a=d
this.b=e},
atJ:function atJ(d){this.a=d},
atK:function atK(d){this.a=d},
po:function po(d,e){this.a=d
this.b=e},
Bg:function Bg(){},
TY(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gcU()
if(k==null||k===d)return e.gc2()
x=C.b.T(e.gc2())
w=k.gd5()
v=k.KN(x)/w
u=k.b
t=u>=3
s=t?k.KG(x)/w:v
r=t?k.KB(x)/w:v
q=u>=4?k.uH(x)/w:1
p=new A.b8P(d,d.gd5(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.e(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
b8P:function b8P(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bbk(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.iw(null,null,null,d,k,h,g,0)
x.gdJ().push(x)
x.a3c(n,i,e,f,j,l,m,D.cq,!1)
return x},
ZW(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.YK(w)
w=new A.iw(x,x,w,x,d.r,d.w,d.y,d.z)
w.aqP(d,e,f,g)
return w},
mc(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.lQ(f)
x=d.e
x=x==null?w:A.YK(x)
v=new A.iw(v,w,x,w,d.r,d.w,d.y,d.z)
v.aqN(d,e,f)
return v},
bbm(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&C.d.kZ(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
bip(d,e,f){var x,w=d.jY(0,0)
for(x=e.a,x=x.gR(x);x.n();){A.boP(w,f,null,null,x.gM())
w.n()}},
by9(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gcU()
if(!(f instanceof A.pp)||!(e instanceof A.pp)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.bbk(g,g,D.cq,0,D.ll,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.W
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.F(t)
t[s]=s}r=e.c
q=A.bbk(g,g,D.cq,0,D.ll,1,g,0,r,g,x,!1)
A.bip(w,q,a2)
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
v&2&&B.F(n)
n[l]=u
n[l+1]=p[j+1]
n[l+2]=p[j+2]
n[l+3]=p[j+3]}return!0}for(v=n.$flags|0,s=0,l=0;s<m;++s){k=o[s]
if(k>=x)return!1
j=k*r
for(i=0;i<r;++i,l=h){h=l+1
u=p[j+i]
v&2&&B.F(n)
n[l]=u}}return!0},
Z5:function Z5(d,e){this.a=d
this.b=e},
iw:function iw(d,e,f,g,h,i,j,k){var _=this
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
au3:function au3(d,e){this.a=d
this.b=e},
au2:function au2(){},
i6:function i6(){},
IV:function IV(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
IW:function IW(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
IX:function IX(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
IY:function IY(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
IZ:function IZ(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
J_:function J_(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Bi:function Bi(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Bj:function Bj(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Bk:function Bk(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
J0:function J0(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Bl:function Bl(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
pp:function pp(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Bv:function Bv(d,e){this.a=d
this.b=e},
bjY(d){return new A.wZ(-1,0,-d.c,d)},
wZ:function wZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bjZ(d){return new A.x_(-1,0,-d.c,d)},
x_:function x_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bk_(d){return new A.x0(-1,0,-d.c,d)},
x0:function x0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bk0(d){return new A.x1(-1,0,-d.c,d)},
x1:function x1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bk1(d){return new A.x2(-1,0,-d.c,d)},
x2:function x2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bk2(d){return new A.x3(-1,0,-d.c,d)},
x3:function x3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAJ(d){return new A.x4(-1,0,0,-1,0,d)},
x4:function x4(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bk3(d){return new A.x5(-1,0,-d.c,d)},
x5:function x5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAK(d){return new A.x6(-1,0,0,-2,0,d)},
x6:function x6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bk4(d){return new A.x7(-1,0,-d.c,d)},
x7:function x7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAL(d){return new A.x8(-1,0,0,-(d.c<<2>>>0),d)},
x8:function x8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bk5(d){return new A.x9(-1,0,-d.c,d)},
x9:function x9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f_:function f_(){},
boM(d,e){var x
if(e===D.dz)x=A.oG(d)>0
else x=d.gct()===D.cq&&!d.gBn()
return x},
beh(d,e){return e>=5&&e<=8?d.gbe():d.gd7()},
beg(d,e){return e>=5&&e<=8?d.gd7():d.gbe()},
bLe(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.boM(d,f))return!1
x=d.xJ()
w=A.oG(d)
v=new A.aUu(x,w,A.beh(d,o),A.beg(d,o))
v.ar6(d,o)
u=e.xJ()
t=e.a.giP()
if(f===D.dz){if(A.oG(e)!==w)return!1
A.bHB(v,u,t,g,h,i,j,m,n)
return!0}if(e.gct()!==D.cq||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.bHz(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.bHw(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.bHy(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
bHB(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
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
x&2&&B.F(e)
e[p]=r}}}},
bHz(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=C.b.T(w)
h[x]=w-v
u=d.f
u===$&&B.b()
j[x]=v*u
i[x]=C.d.a_(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=C.b.T(r)
p=C.d.a_(q+1,0,k)
o=d.e
o===$&&B.b()
n=d.r
n===$&&B.b()
A.bGY(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
bGY(d,e,f,g,h,i,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=g.$flags|0,w=(i&1)===0,v=0;v<a0;++v){u=a1[v]
t=e+u
s=a2[v]
r=e+s
q=f+u
p=f+s
o=a3[v]
if(w){A.bIJ(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=C.b.T(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.F(g)
g[h]=u}}},
b3f(d,e,f,g,h,i){return C.b.T(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bIJ(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bF0(d,e,f,g,h,i,j,k,l,m)
return}x=A.b3f(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.F(k)
k[l]=x
if(m===4){k[l+1]=A.b3f(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.b3f(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bF0(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.b3f(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
x&2&&B.F(a3)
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
x&2&&B.F(a3)
a3[a4+w]=v}}x=C.b.T(h)
a3.$flags&2&&B.F(a3)
a3[a4+m]=x},
bHw(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=C.b.T(x*b1)
v=x+1
u=C.b.T(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}if((a1&1)===0){A.bHx(a4,a5,a6,a7,a8,a9,b0,b2,a2,a3)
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
A.bI1(r,g+h*f+w*e,i,e,a1,t)}d=k*i
for(j=0;j<a1;++j,l=a0){a0=l+1
i=C.d.e0(t[j],d)
s&2&&B.F(a5)
a5[l]=i}}}},
bHx(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0.a,d=a0.f
d===$&&B.b()
x=a0.b
w=a0.r
w===$&&B.b()
v=x===4
u=new A.akx()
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
u.amf(e,j+l+i*d,d,w,h,m,x)
f=n+1
if(u.w){j=u.e
i=u.d
j=C.d.e0(j,i)
t&2&&B.F(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.e0(u.f,i)
f=n+1
a1[n]=C.d.e0(u.r,i)
n=f}else n=f}else{j=C.d.e0(u.a,g)
t&2&&B.F(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.e0(u.b,g)
f=n+1
a1[n]=C.d.e0(u.c,g)
n=f}else n=f}f=n+1
j=C.d.e0(u.d,g)
t&2&&B.F(a1)
a1[n]=j}}},
bI1(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&B.F(i)
i[v]=u+t}},
bHy(c7,c8,c9,d0,d1,d2,d3,d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=c7.b,c2=c7.a,c3=d2*4,c4=new Int32Array(c3),c5=new Uint8Array(c3),c6=new Float64Array(d2)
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
if(!a9){b1=A.bFC(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=C.d.kZ(1,b0)
a6=A.boZ(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&C.d.kZ(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:C.b.T(b7)
c3&2&&B.F(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.FF(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.FF(f,m[0],m[1],m[2],m[3])
b9=a0+1
if(b7<0)q=0
else q=b7>255?255:C.b.T(b7)
c3&2&&B.F(c8)
c8[a0]=q}if(k){b9=a0+1
if(b1<0)q=0
else q=b1>255?255:C.b.T(b1)
c3&2&&B.F(c8)
c8[a0]=q
a0=b9}}}},
bFC(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.F(i)
i[w]=v}return A.FF(h,A.FF(g,i[0],i[1],i[2],i[3]),A.FF(g,i[4],i[5],i[6],i[7]),A.FF(g,i[8],i[9],i[10],i[11]),A.FF(g,i[12],i[13],i[14],i[15]))},
FF(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aUu:function aUu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
akx:function akx(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bEX(d){var x=d.gnC().h(0,"ifd0").gjn()
if(x==null)x=1
return new B.i(A.beh(d,x),A.beg(d,x))},
bHA(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.bKw(a4),a1=A.bEX(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=C.b.aD(b1*(a3/a2))}if(b1==null||b1<=0)b1=C.b.aD(a6*(a2/a3))
for(a0=a4.gdJ(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.u)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.Ib(B.r(w,v)):o).a
if(!o.am(d))o.m(0,d,new A.pn(B.r(u,t),new A.wi(B.r(w,v))))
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
j=o==null?0:o}i=Math.max(1,C.b.aD(b1*k/a2))
h=Math.max(1,C.b.aD(a6*j/a3))
g=p.x
f=A.boQ((g===$?p.x=B.a([],s):g).length>1?A.mc(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.oF(f)
if(o)r=f}r.toString
return r},
boQ(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.j(A.bim("Invalid size"))
if(A.bK2(f9))return A.bHA(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gBn())f8.a=D.dz
w=1
if(f9.gnC().h(0,f7).a.am(274)&&f9.gnC().h(0,f7).gjn()!==1){v=f9.gnC().h(0,f7).gjn()
v.toString
if(v>=2&&v<=8&&C.c.ev(f9.gdJ(),new A.b7O(f8)))w=v
else f9=A.boH(f9)}u=A.beh(f9,w)
t=A.beg(f9,w)
if(g1==null||g1<=0){g5.toString
g1=C.b.aD(g5*(t/u))}if(x||g5<=0)g5=C.b.aD(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.mc(f9,!1,!1):A.boH(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=C.d.e0(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=C.d.e0(p*t,g1)
o=f9.gdJ().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.a([],v):k)[l]
i=A.ZW(j,g1,!0,g5)
h=m==null
if(!h)m.oF(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.bLe(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===D.Xp){d=j.eX(0,0)
a0=j.gnT()===2||j.gnT()===4
for(p=0;p<g1;p=a2){a1=C.b.T(p*f)
a2=p+1
a3=C.b.T(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=C.b.T(r*e)
a5=r+1
a6=C.b.T(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cG(b9,a7,d)
c0=d.gaf()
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
if(h!=null)h.i6(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.i6(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===D.dz){h=j.a
if((h==null?f6:h.gcU())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:C.b.T(g.jY(h,c4).gc2())
if(h==null)h=0
g=i.a
if(g!=null)g.kG(r,p,h)}}else{d=j.eX(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cG(h,a7,d)
h=d.gaf()
g=d.gaw()
c5=d.gau()
c6=d.gaC()
c7=i.a
if(c7!=null)c7.i6(r,p,h,g,c5,c6)}}}}else if(h===D.Xo){c8=j.eX(0,0)
c9=j.eX(0,0)
d0=j.eX(0,0)
d1=j.eX(0,0)
h=j.a
g=h==null
c5=g?f6:h.a
d2=(c5==null?0:c5)-1
h=g?f6:h.b
d3=(h==null?0:h)-1
for(p=0;p<g1;++p){d4=p*f
d5=C.b.T(d4)
d6=d4-d5
d7=C.d.a_(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=C.b.T(d8)
e0=d8-d9
e1=C.d.a_(d9+1,0,d2)
h=j.a
if(h!=null)h.cG(d9,d5,c8)
h=j.a
if(h!=null)h.cG(d9,d7,c9)
h=j.a
if(h!=null)h.cG(e1,d5,d0)
h=j.a
if(h!=null)h.cG(e1,d7,d1)
e2=c8.gaC()
e3=d0.gaC()
e4=c9.gaC()
e5=d1.gaC()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.TR(c8.gaf(),d0.gaf(),c9.gaf(),d1.gaf(),e2,e3,e4,e5,e0,d6,e6)
g=A.TR(c8.gaw(),d0.gaw(),c9.gaw(),d1.gaw(),e2,e3,e4,e5,e0,d6,e6)
c5=A.TR(c8.gau(),d0.gau(),c9.gau(),d1.gau(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.i6(r,p,h,g,c5,e6)
continue}h=c8.gaf()
g=d0.gaf()
c5=c9.gaf()
c6=d1.gaf()
c7=c8.gaw()
e7=d0.gaw()
e8=c9.gaw()
e9=d1.gaw()
f0=c8.gau()
f1=d0.gau()
f2=c9.gau()
f3=d1.gau()
f4=i.a
if(f4!=null)f4.i6(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.yg(r,p,j.WB(r*e,f5,f8.a))}}if(w!==1)m.gnC().h(0,f7).sjn(f6)
m.toString
return m},
b7O:function b7O(d){this.a=d},
bJy(d,e){switch(e.a){case 0:A.b85(d)
break
case 1:A.bp7(d)
break
case 2:A.bJB(d)
break}return d},
bp7(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdJ().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=C.d.b1(q,2)
if(!s){o=J.dm(t.gaH(t))
if(o==null){t=u.a
t=t==null?d:t.gaH(t)
if(t==null)t=C.u.gaH(new Uint8Array(0))
o=J.dm(t)}n=u.a.giP()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
C.u.d1(m,0,n,o,j)
C.u.d1(o,j,j+n,o,i)
C.u.fD(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gcU())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cG(h,k,d)
if(g==null)g=new A.f_()
t=u.a
f=t==null?d:t.cG(h,l,d)
if(f==null)f=new A.f_()
e=g.gc2()
g.sc2(f.gc2())
f.sc2(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cG(h,k,d)
if(g==null)g=new A.f_()
t=u.a
f=t==null?d:t.cG(h,l,d)
if(f==null)f=new A.f_()
e=g.gaf()
g.saf(f.gaf())
f.saf(e)
e=g.gaw()
g.saw(f.gaw())
f.saw(e)
e=g.gau()
g.sau(f.gau())
f.sau(e)
e=g.gaC()
g.saC(f.gaC())
f.saC(e)}}return a1},
b85(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdJ().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=C.d.b1(r,2)
o=A.oG(u)
if(o>0){t=u.a
n=t==null?e:J.dm(t.gaH(t))
if(n==null){t=u.a
t=t==null?e:t.gaH(t)
if(t==null)t=C.u.gaH(new Uint8Array(0))
n=J.dm(t)}m=u.a.giP()
for(l=0;l<q;++l)A.bpU(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gcU())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cG(i,l,e)
if(h==null)h=new A.f_()
t=u.a
g=t==null?e:t.cG(j,l,e)
if(g==null)g=new A.f_()
f=h.gc2()
h.sc2(g.gc2())
g.sc2(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cG(i,l,e)
if(h==null)h=new A.f_()
t=u.a
g=t==null?e:t.cG(j,l,e)
if(g==null)g=new A.f_()
f=h.gaf()
h.saf(g.gaf())
g.saf(f)
f=h.gaw()
h.saw(g.gaw())
g.saw(f)
f=h.gau()
h.sau(g.gau())
g.sau(f)
f=h.gaC()
h.saC(g.gaC())
g.saC(f)}}return a0},
bJB(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdJ().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.oG(u)
if(p>0){t=u.a
t=t==null?f:J.dm(t.gaH(t))
if(t==null){t=u.a
t=t==null?f:t.gaH(t)
if(t==null)t=C.u.gaH(new Uint8Array(0))
t=J.dm(t)}A.bpU(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gcU())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b1(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cG(j,m,f)
if(i==null)i=new A.f_()
t=u.a
h=t==null?f:t.cG(k,o,f)
if(h==null)h=new A.f_()
g=i.gc2()
i.sc2(h.gc2())
h.sc2(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b1(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cG(j,m,f)
if(i==null)i=new A.f_()
t=u.a
h=t==null?f:t.cG(k,o,f)
if(h==null)h=new A.f_()
g=i.gaf()
i.saf(h.gaf())
h.saf(g)
g=i.gaw()
i.saw(h.gaw())
h.saw(g)
g=i.gau()
i.sau(h.gau())
h.sau(g)
g=i.gaC()
i.saC(h.gaC())
h.saC(g)}}}return d},
YW:function YW(d,e){this.a=d
this.b=e},
bK2(d){return C.c.cZ(d.gdJ(),new A.b8b(d))},
bKw(d){return C.c.fW(d.gdJ(),new A.b8r())},
b8b:function b8b(d){this.a=d},
b8r:function b8r(){},
bMb(d){var x,w,v,u,t,s,r
for(x=d.gdJ(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gcU())!=null?t.aMM(!0,t.gnT()):A.mc(t,!0,!1)
s=v==null
if(!s)v.oF(r)
if(s)v=r}v.toString
return v},
bMc(d){return C.c.cZ(d.gdJ(),new A.b9A())?A.bMb(d):d},
b9A:function b9A(){},
bim(d){return new A.a__(d)},
a__:function a__(d){this.a=d},
bzT(d){return new A.tz(d,null)},
bDP(){var x,w,v=J.iY(4,y.Q)
for(x=y.c,w=0;w<4;++w)v[w]=new B.bH(null,x)
return new A.adg(v)},
ajL(d){var x=0,w=B.B(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ajL=B.C(function(e,f){if(e===1)return B.y(f,w)
for(;;)switch(x){case 0:j=B.a([],y.w)
i=A.bzL(!0,null,D.k9T,!1,!1,D.Iu)
u=d.length,t=y.j,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a3(B.aJ("RenderBox was not laid out: "+B.x(r).k(0)+"#"+B.bF(r)))
x=6
return B.v(q.CB(new B.w(0,0,0+p.a,0+p.b),3),$async$ajL)
case 6:o=f
x=7
return B.v(o.o6(C.pY),$async$ajL)
case 7:n=f
n.toString
p=J.dm(C.b4.gaH(n))
q=o.c
m=o.d
l=new A.iw(null,null,null,null,0,D.ll,0,0)
l.aqO(null,C.u.gaH(p),p.byteOffset,null,D.cq,0,0,D.ll,m,null,0,4,null,null,D.cq,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.azU(D.k9S,D.k9n,D.UD,null,!1,null)
p=new A.a1Y(k,new A.b8O(new A.aCk(l,null,m,q,D.Iq,new B.AT(p))))
q=k.a
p.c=A.bzR(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.u)(d),++s
x=3
break
case 5:v=new A.aon(i,j).lw()
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$ajL,w)},
bKu(d,e,f){var x=null,w=e.eB($.ak7(),y.q),v=new A.b8p(),u=y.p
return B.a([v.$2(x,new A.V4(d,x)),v.$2(f.gVi(),B.aS(B.a([B.bv(B.cf(new B.Kj(d,w,!0,x),x,x),1),C.Z,new B.xb(d,x)],u),C.p,C.j,C.k)),v.$2(f.gVj(),new B.KP(d,!0,x)),v.$2(f.gaiv(),new A.aa0(d,x))],u)},
tz:function tz(d,e){this.d=d
this.a=e},
adg:function adg(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
aV_:function aV_(d){this.a=d},
aV0:function aV0(d){this.a=d},
aV1:function aV1(d,e){this.a=d
this.b=e},
b8O:function b8O(d){this.a=d},
b8p:function b8p(){},
b8q:function b8q(d,e){this.a=d
this.b=e},
aa0:function aa0(d,e){this.c=d
this.a=e},
aOC:function aOC(d){this.a=d},
V5:function V5(d,e,f){this.c=d
this.d=e
this.a=f},
alK:function alK(d){this.a=d},
alJ:function alJ(d){this.a=d},
V4:function V4(d,e){this.e=d
this.a=e},
alG:function alG(d){this.a=d},
alH:function alH(d){this.a=d},
alI:function alI(d){this.a=d},
alE:function alE(d,e,f){this.a=d
this.b=e
this.c=f},
alF:function alF(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a_E:function a_E(d,e,f){this.c=d
this.d=e
this.a=f},
abf:function abf(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a2b:function a2b(){},
bzL(d,e,f,g,h,i){var x=new A.aAc(B.aN(y.M),B.aN(y.u))
x.aqW(!0,e,f,!1,!1,i)
return x},
a2i:function a2i(d,e){this.a=d
this.b=e},
aAc:function aAc(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
aAe:function aAe(d){this.a=d},
aAd:function aAd(){},
aAf:function aAf(d,e){this.a=d
this.b=e},
a29(d,e){var x=B.a([],e.i("t<0>"))
if(d!=null)C.c.O(x,d)
return new A.kA(x,e.i("kA<0>"))},
bjR(d){var x=B.a0(d).i("a_<1,eD>")
x=B.R(new B.a_(d,new A.aA7(),x),x.i("aA.E"))
return A.a29(x,y.z)},
bbZ(d){var x=B.a0(d).i("a_<1,fM>")
x=B.R(new B.a_(d,new A.aA6(),x),x.i("aA.E"))
return A.a29(x,y.ac)},
kA:function kA(d,e){this.a=d
this.$ti=e},
aA7:function aA7(){},
aA6:function aA6(){},
UJ:function UJ(){},
c6:function c6(){},
wX:function wX(d){this.a=d},
a2c:function a2c(){},
KW(d,e){var x=B.r(y.N,e)
if(d!=null)x.O(0,d)
return new A.cy(x,e.i("cy<0>"))},
wY(d,e){return new A.cy(d,e.i("cy<0>"))},
aA8(d){var x=y.z
return A.wY(d.ue(0,new A.aA9(),y.N,x),x)},
cy:function cy(d,e){this.a=d
this.$ti=e},
aA9:function aA9(){},
aAa:function aAa(){},
aAb:function aAb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bjS(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.r(y.N,y.K):h
return new A.KX(x,g,f,d,w)},
KX:function KX(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
eD:function eD(d,e){this.a=d
this.b=e},
e6:function e6(d){this.a=d},
bzP(d){var x,w,v=C.b.ar(d,5)
if(C.e.p(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=C.e.ak(v,0,(w==="."?x-1:x)+1)}return v},
bjV(d,e){var x,w,v,u
if(B.jh(e)){if(e>=0){$.beY()
x=e<4096}else x=!1
if(x){x=$.beY()
w=x[e]
if(w==null){w=C.d.k(e)
x[e]=w
x=w}else x=w
d.dr(new B.cs(x))}else d.dr(new B.cs(C.d.k(e)))
return}if(e===0){d.dr(new B.cs(C.b.gmK(e)?"-0":"0"))
return}v=$.bc_.h(0,e)
if(v!=null){d.dr(new B.cs(v))
return}u=A.bzP(e)
if($.bc_.a<65536)$.bc_.m(0,e,u)
d.dr(new B.cs(u))},
fM:function fM(d){this.a=d},
jL:function jL(d){this.a=d},
a2n:function a2n(d,e){this.a=d
this.b=e},
a2k:function a2k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
er:function er(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.qN$=h
_.qO$=i
_.qP$=j
_.qQ$=k
_.$ti=l},
adf:function adf(){},
Ch:function Ch(d){this.a=d
this.b=0},
a2l:function a2l(d,e){this.a=d
this.b=e},
tA:function tA(d,e,f){this.a=d
this.b=e
this.c=f},
KV:function KV(d,e){this.a=d
this.b=e},
lk:function lk(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
aAl:function aAl(d,e){this.a=d
this.b=e},
a2o:function a2o(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.qN$=g
_.qO$=h
_.qP$=i
_.qQ$=j},
aAk:function aAk(){},
aAi:function aAi(){},
aAj:function aAj(){},
adh:function adh(){},
a2d:function a2d(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.qN$=j
_.qO$=k
_.qP$=l
_.qQ$=m},
a2m:function a2m(d,e){this.a=d
this.b=e},
EX:function EX(d){this.a=d},
a2e:function a2e(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a2a:function a2a(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.qN$=k
_.qO$=l
_.qP$=m
_.qQ$=n},
aAg:function aAg(){},
bzN(d,e,f,g,h,i){var x,w,v,u,t=A.bjT(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",D.Is)
s.m(0,"/Name",new A.e6("/I"+t.a))
s.m(0,"/ColorSpace",D.Ir)
s.m(0,"/SMask",new A.eD(A.bzO(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.dr(w)
return t},
bjU(d,e){var x=e.aa9(D.cq,!0,4).xJ(),w=e.gd7()
return A.bzN(d,!0,e.gbe(),x,D.Iq,w)},
bzO(d,e,f,g,h){var x,w,v,u=A.bjT(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",D.Is)
t.m(0,"/Name",new A.e6("/I"+u.a))
t.m(0,"/ColorSpace",D.k9J)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.dr(w)
return u},
bjT(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.r(y.N,v)
u.m(0,"/Type",new A.e6("/XObject"))
v=A.wY(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.KY(e,f,g,new A.Ch(w),!0,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.E(0,x)
x.aqX(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.fM(e))
v.m(0,"/Height",new A.fM(f))
return x},
a2f:function a2f(d,e){this.a=d
this.b=e},
KY:function KY(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.qN$=n
_.qO$=o
_.qP$=p
_.qQ$=q},
a2g:function a2g(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.qN$=i
_.qO$=j
_.qP$=k
_.qQ$=l},
fo:function fo(){},
bzQ(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.r(y.N,v)
if(f!=null)u.m(0,"/Type",new A.e6(f))
v=A.wY(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.Cg(new A.Ch(w),e,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.E(0,x)
return x},
Cg:function Cg(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.qN$=k
_.qO$=l
_.qP$=m
_.qQ$=n},
bzR(d,e,f){var x,w,v=B.a([],y.Y),u=B.a([],y.R),t=y.N,s=y.K
s=A.wY(B.ak(["/Type",D.k9E],t,s),s)
x=d.b++
w=d.e
w===$&&B.b()
w=new A.KZ(f,v,u,B.r(y.M,y.bS),!1,!1,B.r(t,y.u),B.r(t,y.b0),B.r(t,y.cC),B.r(t,y.aY),!1,d,x,0,s,w,B.a([],y.s),null,null,0)
d.c.E(0,w)
v=d.d
v===$&&B.b()
v.cx.cx.push(w)
return w},
a2j:function a2j(d,e){this.a=d
this.b=e},
KZ:function KZ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aXo$=h
_.aXp$=i
_.aPh$=j
_.aPi$=k
_.aPj$=l
_.abO$=m
_.SJ$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.qN$=t
_.qO$=u
_.qP$=v
_.qQ$=w},
aAh:function aAh(){},
QA:function QA(){},
a2h:function a2h(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.qN$=j
_.qO$=k
_.qP$=l
_.qQ$=m},
Ci:function Ci(){},
L_:function L_(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hb:function hb(d,e){this.a=d
this.b=e},
bc0:function bc0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
L0:function L0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Va:function Va(d,e){this.a=d
this.b=e},
aon:function aon(d,e){this.a=d
this.c=e
this.d=!1},
hK:function hK(d,e){this.a=d
this.b=e},
vZ:function vZ(d){this.a=d},
bgJ(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
buA(d,e){var x,w,v=d===-1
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
boD(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return D.Vw
switch(d.a){case 0:x=f
w=e
break
case 1:v=f.a
u=f.b
t=e.a
x=v/u>t/r?new A.hb(t*u/r,u):new A.hb(v,r*v/t)
w=e
break
case 2:v=f.a
u=f.b
t=e.a
w=v/u>t/r?new A.hb(t,t*u/v):new A.hb(r*v/u,r)
x=f
break
case 3:r=e.a
v=f.a
u=r*f.b/v
w=new A.hb(r,u)
x=new A.hb(v,u*v/r)
break
case 4:v=f.b
u=r*f.a/v
w=new A.hb(u,r)
x=new A.hb(u*v/r,v)
break
case 5:w=new A.hb(Math.min(e.a,f.a),Math.min(r,f.b))
x=w
break
case 6:s=e.a/r
v=f.b
x=r>v?new A.hb(v*s,v):e
r=f.a
if(x.a>r)x=new A.hb(r,r/s)
w=e
break
default:w=null
x=null}return new A.YS(w,x)},
V9:function V9(d,e){this.b=d
this.d=e},
aoM:function aoM(){},
I0:function I0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
akv:function akv(){},
aku:function aku(){},
YS:function YS(d,e){this.a=d
this.b=e},
IR:function IR(d,e){this.b=d
this.c=e
this.a=null},
atT:function atT(){},
atS:function atS(){},
aCk:function aCk(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Cc:function Cc(d,e){this.a=d
this.b=e},
a1Y:function a1Y(d,e){this.a=d
this.b=e
this.c=null},
azU:function azU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
bll(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==D.hd&&r!==D.he?j:t
else x=o
if(k==null)w=q!==D.hd&&r===D.he?j:t
else w=k
if(n==null)v=q===D.hd&&r!==D.he?j:t
else v=n
if(l==null)u=q===D.hd&&r===D.he?j:t
else u=l
return new A.aJE(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
Ir:function Ir(d,e){this.a=d
this.b=e},
Iq:function Iq(d,e){this.a=d
this.b=e},
a5f:function a5f(d,e){this.a=d
this.b=e},
a5e:function a5e(d){this.a=d},
aJE:function aJE(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
a5v:function a5v(){},
aUM:function aUM(){},
Ao:function Ao(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Bp:function Bp(){},
a63:function a63(){},
bCO(d){return J.bg6(d,0,null)},
bJU(d){var x=A.bJT(d.agx(d.gC(0)).xJ(),1)
return x},
bJT(d,e){var x=A.bEN(d,e)
return x},
bEN(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
l+=m}m=C.d.u(m,65521)
l=C.d.u(l,65521)}return(l<<16|m)>>>0},
bJW(d,e){var x,w,v=d.length
if(v>=32)return A.bFz(d,e)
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
bF6(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bFz(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.bot
if(j==null)j=$.bot=A.bF6(D.dF)
x=d.length
w=J.zn(C.u.gaH(d),d.byteOffset,x)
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
oG(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.glN()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.giP()===d.gd7()*v?v:0},
bLO(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.F(d)
d[v]=s
d[t]=u}},
bpU(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.bLO(d,w,x,g)},
boH(d){var x,w="ifd0"
if(!d.gnC().h(0,w).a.am(274)||d.gnC().h(0,w).gjn()===1)return A.mc(d,!1,!1)
switch(d.gnC().h(0,w).gjn()){case 2:x=A.b85(A.mc(d,!1,!1))
break
case 3:x=A.bJy(A.mc(d,!1,!1),D.VE)
break
case 4:x=A.bp7(A.mc(d,!1,!1))
break
case 5:x=A.b85(A.b7P(d,90,D.dz))
break
case 6:x=A.b7P(d,90,D.dz)
break
case 7:x=A.b85(A.b7P(d,-90,D.dz))
break
case 8:x=A.b7P(d,-90,D.dz)
break
default:x=A.mc(d,!1,!1)
break}x.e=A.YK(d.gnC())
x.gnC().h(0,w).sjn(null)
return x},
b7P(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.d.u(a7,360)
a6=a6.gBn()?a6:A.bMc(a6)
if(a6.gBn())a8=D.dz
if(C.d.u(a5,90)===0)switch(C.d.b1(a5,90)){case 1:return A.bHE(a6)
case 2:return A.bHC(a6)
case 3:return A.bHD(a6)
default:return A.mc(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gd7()
t=a6.gd7()
s=a6.gbe()
r=a6.gbe()
q=0.5*a6.gd7()
p=0.5*a6.gbe()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdJ().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.a([],u):j)[k]
t=C.b.T(s)
h=A.ZW(i,C.b.T(r),!0,t)
t=l==null
if(!t)l.oF(h)
if(t)l=h
for(t=h.a,t=t.gR(t);t.n();){g=t.gM()
f=g.gjW()
e=g.gls()
d=f-o
a0=e-n
a1=q+d*w+a0*v
a2=p-d*v+a0*w
d=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?null:a0.a
if(a1<(a4==null?0:a4)){d=a3?null:a0.b
d=a2<(d==null?0:d)}}if(d)h.yg(f,e,i.WB(a1,a2,a8))}}l.toString
return l},
bHE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdJ(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.ZW(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oF(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.oG(t)
if(n>0&&A.oG(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.dm(s.gaH(s))
if(l==null){s=t.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
l=J.dm(s)}s=p.a
k=s==null?g:J.dm(s.gaH(s))
if(k==null){s=p.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
k=J.dm(s)}j=0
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
A.bdn(l,(o*q+j)*n,m,k,j*i*n,s,n);++j}continue}j=0
for(;;){s=p.a
s=s==null?g:s.b
if(!(j<(s==null?0:s)))break
h=0
for(;;){s=p.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.cG(j,o-h,g)
p.yg(h,j,s==null?new A.f_():s);++h}++j}}v.toString
return v},
bHC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdJ(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.mc(t,!0,!0)
s=v==null
if(!s)v.oF(n)
if(s)v=n
m=A.oG(t)
if(m>0&&A.oG(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.dm(s.gaH(s))
if(s==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
s=J.dm(s)}r=n.a
r=r==null?h:J.dm(r.gaH(r))
if(r==null){r=n.a
r=r==null?h:r.gaH(r)
if(r==null)r=C.u.gaH(new Uint8Array(0))
r=J.dm(r)}A.bdn(s,(k-1)*m,-m,r,0,k,m)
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
r=r==null?h:r.cG(p-i,s,h)
n.yg(i,j,r==null?new A.f_():r);++i}++j}}v.toString
return v},
bHD(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdJ(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.ZW(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oF(o)
if(s)v=o
n=A.oG(t)
s=!1
if(n>0)if(A.oG(o)===n){s=t.a
s=s==null?h:s.a
if(s==null)s=0
r=d.a
r=r==null?h:r.a
s=s===(r==null?0:r)}if(s){s=t.a
r=s==null
q=r?h:s.a
m=(q==null?0:q)*n
l=r?h:J.dm(s.gaH(s))
if(l==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
l=J.dm(s)}s=o.a
k=s==null?h:J.dm(s.gaH(s))
if(k==null){s=o.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
k=J.dm(s)}j=0
for(;;){s=o.a
r=s==null
q=r?h:s.b
if(!(j<(q==null?0:q)))break
q=r?h:s.a
if(q==null)q=0
s=r?h:s.a
if(s==null)s=0
A.bdn(l,(p-j)*n,m,k,j*q*n,s,n);++j}continue}j=0
for(;;){s=o.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=p-j
i=0
for(;;){r=o.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.cG(s,i,h)
o.yg(i,j,r==null?new A.f_():r);++i}++j}}v.toString
return v},
bdn(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.F(g)
g[h]=t}},
TR(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
boZ(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
for(i=d.$flags|0,x=0.5*(-l+k),w=3*k,v=0.5*(a0+4*l-w),w=1+0.5*(-5*l+w),u=0.5*(-a0+2*l-k),t=0;t<4;++t){if(t===0)s=u
else if(t===1)s=w
else{r=t===2?v:x
s=r}q=t*4
r=d[q]
i&2&&B.F(d)
d[q]=r*(s*j)
r=q+1
d[r]=d[r]*(s*h)
r=q+2
d[r]=d[r]*(s*g)
r=q+3
d[r]=d[r]*(s*f)}for(p=0,o=1;o<16;++o)if(d[o]>d[p])p=o
return p},
bdL(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
n3(d,e,f){var x,w,v,u,t,s=e.gC(e),r=e.gct(),q=d.gcU(),p=q==null?null:q.gct()
if(p==null)p=d.gct()
x=d.gC(d)
if(s===1){w=d.gC(d)>2?d.gfa():d.h(0,0)
e.m(0,0,A.FM(!D.MS.p(0,p)?C.b.an(w):w,p,r))}else if(s===2){w=x>2?d.gfa():d.h(0,0)
e.m(0,0,A.FM(!D.MS.p(0,p)?C.b.an(w):w,p,r))
e.m(0,1,A.FM(x===2?d.h(0,1):d.gaC(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.FM(d.h(0,v),p,r))
else if(x===2){u=A.FM(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.FM(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.FM(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
boP(d,e,f,g,h){var x,w,v=d.gcU(),u=v==null?null:v.gct()
if(u==null)u=d.gct()
v=h==null
x=v?null:h.gct()
f=x==null?f:x
if(f==null)f=d.gct()
x=v?null:h.gC(h)
g=x==null?g:x
if(g==null)g=d.gC(d)
if(e==null)e=0
if(f===u&&g===d.gC(d)){if(v)return d.dg()
h.cX(d)
return h}switch(f.a){case 3:if(v)w=new A.vv(new Uint8Array(g))
else w=h
return A.n3(d,w,e)
case 0:return A.n3(d,v?new A.Ac(g,0):h,e)
case 1:return A.n3(d,v?new A.Ae(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Ag(g,new Uint8Array(v))}else w=h
return A.n3(d,w,e)
case 4:if(v)w=new A.Ad(new Uint16Array(g))
else w=h
return A.n3(d,w,e)
case 5:if(v)w=new A.Af(new Uint32Array(g))
else w=h
return A.n3(d,w,e)
case 6:if(v)w=new A.Aa(new Int8Array(g))
else w=h
return A.n3(d,w,e)
case 7:if(v)w=new A.A8(new Int16Array(g))
else w=h
return A.n3(d,w,e)
case 8:if(v)w=new A.A9(new Int32Array(g))
else w=h
return A.n3(d,w,e)
case 9:if(v)w=new A.A5(new Uint16Array(g))
else w=h
return A.n3(d,w,e)
case 10:if(v)w=new A.A6(new Float32Array(g))
else w=h
return A.n3(d,w,e)
case 11:if(v)w=new A.A7(new Float64Array(g))
else w=h
return A.n3(d,w,e)}},
f6(d){return d.gC(d)<3?d.gaf():0.299*d.gaf()+0.587*d.gaw()+0.114*d.gau()},
hv(d){var x,w,v,u=$.bfg()
u.$flags&2&&B.F(u)
u[0]=d
x=$.bsF()[0]
if(d===0)return x>>>16
if($.h5==null)A.it()
w=$.bhW.bA()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bxm(x)},
bxm(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|C.d.Dq(t+(C.d.iZ(1,x-1)-1)+(C.d.oy(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
it(){var x,w,v,u,t=$.h5
if(t!=null)return t
x=new Uint32Array(65536)
$.h5=J.bg3(C.hO.gaH(x),0,null)
t=new Uint16Array(512)
$.bhW.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.bxn(w)
t=$.h5
t.toString
return t},
bxn(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
b8Q(d,e){return A.bKS(d,e,e)},
bKS(d,e,f){var x=0,w=B.B(f),v,u
var $async$b8Q=B.C(function(g,h){if(g===1)return B.y(h,w)
for(;;)switch(x){case 0:u=B.dJ(null,y.i)
x=3
return B.v(u,$async$b8Q)
case 3:v=d.$0()
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$b8Q,w)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[5],A)
D=c[11]
A.aLk.prototype={}
A.b2Z.prototype={
aOU(d,e,f,g,h){var x=e.a
e.a=D.ok
try{this.aKK(d,e,f,h)}finally{e.a=x}},
aKK(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.fs(w)
v=w*256
for(u=0;t=(u|0)>>>0,C.d.u(v+t,31)!==0;)++u
e.fs(t)
s=d.c
r=A.bJU(d)
d.c=s
t=d.gC(0)
A.bw7(d,this.a,t,6,e,g)
e.aWK(r)}}
A.yv.prototype={
L(){return"_DeflateFlushMode."+this.b}}
A.anX.prototype={
aBd(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.j(B.c0("Invalid Deflate parameters",null))
w=r.awk(d)
if(w==null)return!1
$.nn.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&C.d.kZ(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&C.d.kZ(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=C.d.kZ(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.d.kZ(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.bk=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.bsp()
x=r.R8
x.a=r.p2
x.c=$.bso()
x=r.RG
x.a=r.p3
x.c=$.bsn()
r.a4=r.a5=0
r.X=8
r.a3g()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
aue(d){var x,w,v,u,t=this,s=t.x
s===$&&B.b()
if(s!==0)t.No()
s=t.a
x=s.c
s=s.d
s===$&&B.b()
w=!0
if(x>=s){s=t.k2
s===$&&B.b()
if(s===0)s=d!==D.nH&&t.c!==666
else s=w}else s=w
if(s){switch($.nn.bA().e){case 0:v=t.auh(d)
break
case 1:v=t.auf(d)
break
case 2:v=t.aug(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===D.kqj){t.hh(2,3)
s=$.b9P()
t.vM(256,s)
t.a9c()
x=t.X
x===$&&B.b()
w=t.a4
w===$&&B.b()
if(1+x+10-w<9){t.hh(2,3)
t.vM(256,s)
t.a9c()}t.X=7}else{t.a77(0,0,!1)
if(d===D.kqk){s=t.cy
s===$&&B.b()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.b()
x.$flags&2&&B.F(x)
x[u]=0}}}t.No()}}if(d!==D.k1)return 0
return 1},
a3g(){var x=this,w=x.p1
w===$&&B.b()
C.dd.tW(w,0,572,0)
w=x.p2
w===$&&B.b()
C.dd.tW(w,0,60,0)
w=x.p3
w===$&&B.b()
C.dd.tW(w,0,38,0)
w=x.p1
w.$flags&2&&B.F(w)
w[512]=1
x.y2=x.U=x.b8=x.A=0},
P_(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.b()
if(!(t<=x))break
if(t<x&&A.bhk(d,v[t+1],v[t],r))++t
if(A.bhk(d,u,v[t],r))break
x=v[t]
s&2&&B.F(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.F(v)
v[e]=u},
a5t(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&B.F(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&B.b()
p=n*2
o=v[p]
v.$flags&2&&B.F(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&B.b()
p=n*2
o=v[p]
v.$flags&2&&B.F(v)
v[p]=o+1}v===$&&B.b()
p=v[32]
v.$flags&2&&B.F(v)
v[32]=p+1}else if(s<=10){v===$&&B.b()
p=v[34]
v.$flags&2&&B.F(v)
v[34]=p+1}else{v===$&&B.b()
p=v[36]
v.$flags&2&&B.F(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
asc(){var x,w,v=this,u=v.p1
u===$&&B.b()
x=v.p4.b
x===$&&B.b()
v.a5t(u,x)
x=v.p2
x===$&&B.b()
u=v.R8.b
u===$&&B.b()
v.a5t(x,u)
v.RG.Md(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.b()
if(u[$.bf9()[w]*2+1]!==0)break}u=v.b8
u===$&&B.b()
v.b8=u+(3*(w+1)+5+5+4)
return w},
aHB(d,e,f){var x,w,v,u=this
u.hh(d-257,5)
x=e-1
u.hh(x,5)
u.hh(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.b()
u.hh(v[$.bf9()[w]*2+1],3)}v=u.p1
v===$&&B.b()
u.a5Z(v,d-1)
v=u.p2
v===$&&B.b()
u.a5Z(v,x)},
a5Z(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.hh(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.b()
p=m*2
n.hh(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.b()
n.hh(q[32]&65535,q[33]&65535)
n.hh(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.b()
n.hh(q[34]&65535,q[35]&65535)
n.hh(t-3,3)}else{q===$&&B.b()
n.hh(q[36]&65535,q[37]&65535)
n.hh(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aFR(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.b()
w=v.x
w===$&&B.b()
C.u.d1(x,w,w+f,d,e)
v.x=v.x+f},
lD(d){var x,w=this.f
w===$&&B.b()
x=this.x
x===$&&B.b()
this.x=x+1
w.$flags&2&&B.F(w)
w[x]=d},
vM(d,e){var x=d*2
this.hh(e[x]&65535,e[x+1]&65535)},
hh(d,e){var x,w=this,v=w.a4
v===$&&B.b()
x=w.a5
if(v>16-e){x===$&&B.b()
v=w.a5=(x|C.d.iZ(d,v)&65535)>>>0
w.lD(v)
w.lD(A.k1(v,8))
w.a5=A.k1(d,16-w.a4)
w.a4=w.a4+(e-16)}else{x===$&&B.b()
w.a5=(x|C.d.iZ(d,v)&65535)>>>0
w.a4=v+e}},
zY(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.b()
x=s.bk
x===$&&B.b()
w=s.y2
w===$&&B.b()
v=A.k1(d,8)
r.$flags&2&&B.F(r)
r[x+w*2]=v
v=s.f
w=s.bk
x=s.y2
v.$flags&2&&B.F(v)
v[w+x*2+1]=d
w=s.xr
w===$&&B.b()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&B.b()
x=e*2
w=r[x]
r.$flags&2&&B.F(r)
r[x]=w+1}else{r=s.U
r===$&&B.b()
s.U=r+1
r=s.p1
r===$&&B.b()
x=($.bfb()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.F(r)
r[x]=w+1
w=s.p2
w===$&&B.b()
x=A.bmo(d-1)*2
r=w[x]
w.$flags&2&&B.F(w)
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
u+=w[t*2]*(5+$.b9N()[t])}u=A.k1(u,3)
w=s.U
w===$&&B.b()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.b()
return r===x-1},
a0r(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.b()
if(q!==0){x=0
do{q=r.f
q===$&&B.b()
w=r.bk
w===$&&B.b()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.b()
u=q[w+x]&255;++x
if(v===0)r.vM(u,d)
else{t=$.bfb()[u]
r.vM(t+256+1,d)
s=$.bfa()[t]
if(s!==0)r.hh(u-$.bsh()[t],s);--v
t=A.bmo(v)
r.vM(t,e)
s=$.b9N()[t]
if(s!==0)r.hh(v-$.bsg()[t],s)}}while(x<r.y2)}r.vM(256,d)
r.X=d[513]},
alh(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.b()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.b()
u+=x[w*2];++w}while(w<256){x===$&&B.b()
v+=x[w*2];++w}this.y=v>A.k1(u,2)?0:1},
a9c(){var x=this,w=x.a4
w===$&&B.b()
if(w===16){w=x.a5
w===$&&B.b()
x.lD(w)
x.lD(A.k1(w,8))
x.a4=x.a5=0}else if(w>=8){w=x.a5
w===$&&B.b()
x.lD(w)
x.a5=A.k1(x.a5,8)
x.a4=x.a4-8}},
a_v(){var x=this,w=x.a4
w===$&&B.b()
if(w>8){w=x.a5
w===$&&B.b()
x.lD(w)
x.lD(A.k1(w,8))}else if(w>0){w=x.a5
w===$&&B.b()
x.lD(w)}x.a4=x.a5=0},
q_(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.b()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.b()
r=w-r
w=s.k4
w===$&&B.b()
if(w>0){if(s.y===2)s.alh()
s.p4.Md(s)
s.R8.Md(s)
v=s.asc()
w=s.b8
w===$&&B.b()
u=A.k1(w+3+7,3)
w=s.A
w===$&&B.b()
t=A.k1(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a77(x,r,d)
else if(t===u){s.hh(2+(d?1:0),3)
s.a0r($.b9P(),$.bfd())}else{s.hh(4+(d?1:0),3)
r=s.p4.b
r===$&&B.b()
x=s.R8.b
x===$&&B.b()
s.aHB(r+1,x+1,v+1)
x=s.p1
x===$&&B.b()
r=s.p2
r===$&&B.b()
s.a0r(x,r)}s.a3g()
if(d)s.a_v()
s.fr=s.id
s.No()},
auh(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.b()
x=r-5
x=65535>x?x:65535
for(r=d===D.nH;;){w=s.k2
w===$&&B.b()
if(w<=1){s.Ne()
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
s.q_(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.b()
if(w-v>=t-262)s.q_(!1)}r=d===D.k1
s.q_(r)
return r?3:1},
a77(d,e,f){var x,w=this
w.hh(f?1:0,3)
w.a_v()
w.X=8
w.lD(e)
w.lD(A.k1(e,8))
x=(~e>>>0)+65536&65535
w.lD(x)
w.lD(A.k1(x,8))
x=w.ax
x===$&&B.b()
w.aFR(x,d,e)},
Ne(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
C.u.d1(w,0,x,w,x)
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
v&2&&B.F(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&B.b()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&B.F(x)
x[s]=v}while(--r,r!==0)
u+=t}}x=m.c
w=m.d
w===$&&B.b()
if(x>=w)return
x=n.ax
x===$&&B.b()
r=n.aFZ(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.b()
o=C.d.iZ(p,o)
v=w[v+1]
w=n.dx
w===$&&B.b()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
auf(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.nH,w=$.nn.a,v=0;;){u=m.k2
u===$&&B.b()
if(u<262){m.Ne()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.b()
t=m.dy
t===$&&B.b()
t=C.d.iZ(u,t)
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
q.$flags&2&&B.F(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.F(u)
u[r]=s}if(v!==0){u=m.id
u===$&&B.b()
t=m.Q
t===$&&B.b()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&B.b()
if(u!==2)m.fx=m.a3O(v)}u=m.fx
u===$&&B.b()
t=m.id
if(u>=3){t===$&&B.b()
o=m.zY(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.nn.b
if(s===$.nn)B.a3(B.wr(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.b()
r=m.dy
r===$&&B.b()
r=C.d.iZ(s,r)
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
p.$flags&2&&B.F(p)
p[(t&n)>>>0]=r
s.$flags&2&&B.F(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&B.b()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&B.b()
r=C.d.iZ(s,r)
u=t[u+1]
t=m.dx
t===$&&B.b()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.b()
t===$&&B.b()
o=m.zY(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.q_(!1)}x=d===D.k1
m.q_(x)
return x?3:1},
aug(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.nH,w=$.nn.a,v=0;;){u=l.k2
u===$&&B.b()
if(u<262){l.Ne()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.b()
t=l.dy
t===$&&B.b()
t=C.d.iZ(u,t)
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
q.$flags&2&&B.F(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.F(u)
u[r]=s}u=l.fx
u===$&&B.b()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.nn.b
if(s===$.nn)B.a3(B.wr(w))
if(u<s.b){u=l.id
u===$&&B.b()
t=l.Q
t===$&&B.b()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.b()
if(u!==2){u=l.a3O(v)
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
n=l.zY(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.b()
r=l.dy
r===$&&B.b()
r=C.d.iZ(s,r)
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
p.$flags&2&&B.F(p)
p[(t&m)>>>0]=r
s.$flags&2&&B.F(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.q_(!1)}else{u=l.go
u===$&&B.b()
if(u!==0){u=l.ax
u===$&&B.b()
t=l.id
t===$&&B.b()
if(l.zY(0,u[t-1]&255))l.q_(!1)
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
l.zY(0,x[w-1]&255)
l.go=0}x=d===D.k1
l.q_(x)
return x?3:1},
a3O(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.nn.bA().d,g=i.id
g===$&&B.b()
x=i.k3
x===$&&B.b()
w=i.Q
w===$&&B.b()
w-=262
v=g>w?g-w:0
u=$.nn.bA().c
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
if(i.k3>=$.nn.bA().a)h=h>>>2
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
aFZ(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.b()
x=w>=x}else x=!0
if(x)return 0
v=r.a.agx(f)
u=v.gC(0)
if(u===0)return 0
t=v.xJ()
s=t.length
if(u>s)u=s
C.u.fD(d,e,e+u,t)
r.e+=u
r.d=A.bJW(t,r.d)
return u},
No(){var x,w=this,v=w.x
v===$&&B.b()
x=w.f
x===$&&B.b()
w.b.aWJ(x,v)
x=w.w
x===$&&B.b()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
awk(d){switch(d){case 0:return new A.lH(0,0,0,0,0)
case 1:return new A.lH(4,4,8,4,1)
case 2:return new A.lH(4,5,16,8,1)
case 3:return new A.lH(4,6,32,32,1)
case 4:return new A.lH(4,4,16,16,2)
case 5:return new A.lH(8,16,32,32,2)
case 6:return new A.lH(8,16,128,128,2)
case 7:return new A.lH(8,32,128,256,2)
case 8:return new A.lH(32,128,258,1024,2)
case 9:return new A.lH(32,258,258,4096,2)}return null}}
A.lH.prototype={}
A.aS0.prototype={
aw9(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&B.b()
x=e.c
x===$&&B.b()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&B.F(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&B.b()
o=q[p]
d.$flags&2&&B.F(d)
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
s&2&&B.F(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.b8
o===$&&B.b()
a0.b8=o+h*(r+i)
if(p){o=a0.A
o===$&&B.b()
a0.A=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&B.F(x)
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
if(o!==r){k=a0.b8
k===$&&B.b()
a0.b8=k+(r-o)*d[s]
d[p]=r}--l}}},
Md(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&B.b()
x=h.c
x===$&&B.b()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&B.F(u)
u[o]=q
r&2&&B.F(s)
s[q]=0
p=q}else{x&2&&B.F(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&B.F(u)
u[n]=m
n=m*2
x&2&&B.F(g)
g[n]=1
r&2&&B.F(s)
s[m]=0
l=d.b8
l===$&&B.b()
d.b8=l-1
if(o){l=d.A
l===$&&B.b()
d.A=l-w[n+1]}}h.b=p
for(q=C.d.b1(n,2);q>=1;--q)d.P_(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.F(u)
u[1]=o
d.P_(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&B.F(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&B.F(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.P_(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aw9(d)
A.bDy(g,p,d.rx)}}
A.b09.prototype={}
A.a80.prototype={
abC(d,e,f){var x=d.length,w=A.bzx(D.ok,x<32768?x+64:null)
D.krN.aOU(A.bbr(d,D.tZ,null,null),w,e,!1,f)
return J.hO(C.u.gaH(w.c),w.c.byteOffset,w.b)},
oU(d){return this.abC(d,null,15)}}
A.GN.prototype={
L(){return"ByteOrder."+this.b}}
A.auc.prototype={
gC(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){var x=this.b
x.toString
return x[C.d.Y(this.c,e)]},
amd(d,e){var x=this.b
if(x==null)return A.bbr(B.a([],y.t),D.tZ,null,null)
return A.bbr(x,this.a,d,e)},
xJ(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gC(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.j(B.db(v,0,w,"position",null))
return J.hO(C.u.gaH(s),t.b.byteOffset+t.c,x)}}
A.aud.prototype={
agx(d){var x=this,w=x.amd(d,x.c)
x.c=x.c+w.gC(0)
return w}}
A.azh.prototype={
fs(d){var x,w,v=this
if(v.b===v.c.length)v.avu()
x=v.c
w=v.b++
x.$flags&2&&B.F(x)
x[w]=d},
aWJ(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.a1o(w-u)
C.u.fD(v,x,w,d)
t.b+=e},
a1o(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.u.fD(x,0,this.b,w)
this.c=x},
avu(){return this.a1o(null)},
gC(d){return this.b}}
A.azi.prototype={
aWK(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===D.ok){x.fs(v)
x.fs(u)
x.fs(t)
x.fs(w)}else{x.fs(w)
x.fs(t)
x.fs(u)
x.fs(v)}}}
A.ee.prototype={
n(){var x=this.b
return++this.a<x.gC(x)},
gM(){return this.b.h(0,this.a)}}
A.m5.prototype={
L(){return"ChannelOrder."+this.b}}
A.A5.prototype={
dg(){return new A.A5(new Uint16Array(B.cF(this.a)))},
gct(){return D.hk},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.h5
w=(x!=null?x:A.it())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hv(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc2(){return this.gaf()},
gaf(){var x,w=this.a
if(!C.dd.gZ(w)){w=w[0]
x=$.h5
w=(x!=null?x:A.it())[w]}else w=0
return w},
gaw(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.h5
x=(w!=null?w:A.it())[x]}else if(w>1){x=x[1]
w=$.h5
x=(w!=null?w:A.it())[x]}else x=0
return x},
gau(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.h5
x=(w!=null?w:A.it())[x]}else if(w>2){x=x[2]
w=$.h5
x=(w!=null?w:A.it())[x]}else x=0
return x},
gaC(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.h5
x=(w!=null?w:A.it())[x]}else if(w>3){x=x[3]
w=$.h5
x=(w!=null?w:A.it())[x]}else x=0
return x},
gfa(){return this.a.length===2?this.gaf():A.f6(this)},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1}
A.A6.prototype={
dg(){return new A.A6(new Float32Array(B.cF(this.a)))},
gct(){return D.hh},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.F(x)
x[e]=f}},
gc2(){var x=this.a
return!C.fq.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.fq.gZ(x)?x[0]:0},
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
gfa(){var x=this.a
if(x.length===2)x=!C.fq.gZ(x)?x[0]:0
else x=A.f6(this)
return x},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1}
A.A7.prototype={
dg(){return new A.A7(new Float64Array(B.cF(this.a)))},
gct(){return D.hi},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.F(x)
x[e]=f}},
gc2(){var x=this.a
return!C.hN.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.hN.gZ(x)?x[0]:0},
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
gfa(){var x=this.a
if(x.length===2)x=!C.hN.gZ(x)?x[0]:0
else x=A.f6(this)
return x},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1}
A.A8.prototype={
dg(){return new A.A8(new Int16Array(B.cF(this.a)))},
gct(){return D.j3},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc2(){var x=this.a
return!C.mH.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.mH.gZ(x)?x[0]:0},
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
gfa(){var x=this.a
if(x.length===2)x=!C.mH.gZ(x)?x[0]:0
else x=A.f6(this)
return x},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1}
A.A9.prototype={
dg(){return new A.A9(new Int32Array(B.cF(this.a)))},
gct(){return D.j4},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc2(){var x=this.a
return!C.cc.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.cc.gZ(x)?x[0]:0},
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
gfa(){var x=this.a
if(x.length===2)x=!C.cc.gZ(x)?x[0]:0
else x=A.f6(this)
return x},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1}
A.Aa.prototype={
dg(){return new A.Aa(new Int8Array(B.cF(this.a)))},
gct(){return D.j2},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc2(){var x=this.a
return!C.mI.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.mI.gZ(x)?x[0]:0},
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
gfa(){var x=this.a
if(x.length===2)x=!C.mI.gZ(x)?x[0]:0
else x=A.f6(this)
return x},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1}
A.Ac.prototype={
dg(){var x=this.b
x===$&&B.b()
return new A.Ac(this.a,x)},
gct(){return D.hf},
gcU(){return null},
rP(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oy(x,7-d)&1}else x=0
return x},
va(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.b()
this.b=e!==0?(x|C.d.iZ(1,d))>>>0:(x&~(C.d.iZ(1,d)&255))>>>0},
h(d,e){return this.rP(e)},
m(d,e,f){return this.va(e,f)},
gc2(){return this.rP(0)},
gaf(){return this.rP(0)},
gaw(){return this.rP(this.a===2?0:1)},
gau(){return this.rP(this.a===2?0:2)},
gaC(){return this.rP(this.a===2?1:3)},
gfa(){return this.a===2?this.rP(0):A.f6(this)},
yh(d,e,f,g){var x,w=this
w.va(0,d)
x=w.a
if(x===2)w.va(1,g)
else if(x>2){w.va(1,e)
w.va(2,f)
w.va(3,g)}},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
gC(d){return this.a}}
A.Ad.prototype={
dg(){return new A.Ad(new Uint16Array(B.cF(this.a)))},
gct(){return D.j0},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc2(){var x=this.a
return!C.dd.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.dd.gZ(x)?x[0]:0},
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
gfa(){var x=this.a
if(x.length===2)x=!C.dd.gZ(x)?x[0]:0
else x=A.f6(this)
return x},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1}
A.Ae.prototype={
dg(){var x=this.b
x===$&&B.b()
return new A.Ae(this.a,x)},
gct(){return D.hg},
gcU(){return null},
rQ(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oy(x,6-(d<<1>>>0))&3}else x=0
return x},
vb(d,e){var x,w,v
if(d>=this.a)return
x=D.aRt[d]
w=C.b.T(e)
v=this.b
v===$&&B.b()
this.b=(v&x|C.d.iZ(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.rQ(e)},
m(d,e,f){return this.vb(e,f)},
gc2(){return this.rQ(0)},
gaf(){return this.rQ(0)},
gaw(){return this.rQ(this.a===2?0:1)},
gau(){return this.rQ(this.a===2?0:2)},
gaC(){return this.rQ(this.a===2?1:3)},
gfa(){return this.a===2?this.rQ(0):A.f6(this)},
yh(d,e,f,g){var x,w=this
w.vb(0,d)
x=w.a
if(x===2)w.vb(1,g)
else if(x>2){w.vb(1,e)
w.vb(2,f)
w.vb(3,g)}},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
gC(d){return this.a}}
A.Af.prototype={
dg(){return new A.Af(new Uint32Array(B.cF(this.a)))},
gct(){return D.j1},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc2(){var x=this.a
return!C.hO.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.hO.gZ(x)?x[0]:0},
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
gfa(){var x=this.a
if(x.length===2)x=!C.hO.gZ(x)?x[0]:0
else x=A.f6(this)
return x},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1}
A.Ag.prototype={
dg(){return new A.Ag(this.a,new Uint8Array(B.cF(this.b)))},
gct(){return D.hj},
gcU(){return null},
rR(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?C.d.oy(x[0],4-(d<<2>>>0))&15:C.d.oy(x[1],4-((d&1)<<2))&15}return x},
vc(d,e){var x,w,v,u
if(d>=this.a)return
x=C.d.a_(C.b.T(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.F(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.F(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.rR(e)},
m(d,e,f){return this.vc(e,f)},
gc2(){return this.rR(0)},
gaf(){return this.rR(0)},
gaw(){return this.rR(this.a===2?0:1)},
gau(){return this.rR(this.a===2?0:2)},
gaC(){return this.rR(this.a===2?1:3)},
gfa(){return this.a===2?this.rR(0):A.f6(this)},
yh(d,e,f,g){var x,w=this
w.vc(0,d)
x=w.a
if(x===2)w.vc(1,g)
else if(x>2){w.vc(1,e)
w.vc(2,f)
w.vc(3,g)}},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
gC(d){return this.a}}
A.vv.prototype={
aqD(d,e,f,g){var x=this.a
x.$flags&2&&B.F(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
dg(){return new A.vv(new Uint8Array(B.cF(this.a)))},
gct(){return D.cq},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc2(){var x=this.a
return!C.u.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.u.gZ(x)?x[0]:0},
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
gfa(){var x=this.a
if(x.length===2)x=!C.u.gZ(x)?x[0]:0
else x=A.f6(this)
return x},
gR(d){return new A.ee(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("n.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1}
A.an4.prototype={}
A.VP.prototype={}
A.i1.prototype={
L(){return"Format."+this.b}}
A.B0.prototype={
L(){return"FormatType."+this.b}}
A.Ib.prototype={
D0(d){var x=$.bfM()
if(!x.am(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dX(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.n();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dX(q,q.r,q.e);q.n();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.D0(o)+"\n"):r+("\t"+j.D0(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dX(q,q.r,q.e);o.n();){m=o.d
r+=m+"\n"
if(!q.am(m))q.m(0,m,new A.pn(B.r(v,u),new A.wi(B.r(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dX(m,m.r,m.e);m.n();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.D0(k)+"\n"):r+("\t"+j.D0(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.YL.prototype={}
A.wi.prototype={
aqM(d){d.a.aO(0,new A.atI(this))},
am(d){return this.a.am(d)},
h(d,e){var x=this.a
if(!x.am(e))x.m(0,e,new A.pn(B.r(y.S,y.r),new A.wi(B.r(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.pn.prototype={
aMO(d){d.a.aO(0,new A.atJ(this))
d.b.a.aO(0,new A.atK(this))},
am(d){return this.a.am(d)},
h(d,e){if(typeof e=="string")e=D.HA.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=D.HA.h(0,e)
if(!B.jh(e))return
if(f instanceof A.Bg)this.a.m(0,e,f)
else{x=$.bfM().h(0,e)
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
gjn(){var x=this.a.h(0,274)
return x==null?null:x.T(0)},
sjn(d){this.a.H(0,274)}}
A.po.prototype={
L(){return"IfdValueType."+this.b}}
A.Bg.prototype={}
A.Z5.prototype={
L(){return"FrameType."+this.b}}
A.iw.prototype={
gdJ(){var x=this.x
return x===$?this.x=B.a([],y.g):x},
aqP(d,e,f,g){var x,w,v,u=this,t=d.gct(),s=d.gnT(),r=d.a
u.a0I(g,e,t,s,r==null?null:r.gcU())
t=d.b
if(t!=null)u.b=B.Jz(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=B.Jz(t,s,s)}u.gdJ().push(u)
if(!f){x=d.gdJ().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.oF(A.ZW((v===$?d.x=B.a([],t):v)[w],e,!1,g))}}},
aqN(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.Jz(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=B.Jz(s,x,x)}t.gdJ().push(t)
if(!e&&d.gdJ().length>1){w=d.gdJ().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.oF(A.mc((u===$?d.x=B.a([],s):u)[v],!1,!1))}}},
aqO(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdJ().push(j)
if(a5>4)throw B.j(A.bim("An Image can only have 1-4 channels."))
if(a5===3)a6=D.or
else if(a5===4)a6=D.oq
else{x=a5===1?D.ut:D.us
a6=x}if(a5===1)a6=D.ut
else if(a5===2)a6=D.us
else if(a5===3){if(a6!==D.or&&a6!==D.ur)a6=D.or}else if(a5===4)if(a6!==D.uo&&a6!==D.oq&&a6!==D.up&&a6!==D.uq)a6=D.oq
j.a3c(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.dm(x.gaH(x))
v=J.hO(e,f,null)
if(h===D.hf)a9=C.b.dT(b1*a5/8)
else if(h===D.hg){x=C.b.dT(b1*a5/4)
a9=x}else{x=b1*a5
if(h===D.hj)x=C.b.dT(x/2)
else{u=D.k7l.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.giP()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)C.u.fD(w,r,r+s,B.DR(v,q,q+s))
if(a5===3&&a6===D.ur)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gaf()
o.saf(o.gau())
o.sau(n)}else{x=a5===4
if(x&&a6===D.up)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gaf()
m=o.gaw()
l=o.gau()
o.saf(o.gaC())
o.saw(l)
o.sau(m)
o.saC(n)}else if(x&&a6===D.uq)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gaf()
m=o.gaw()
l=o.gau()
o.saf(o.gaC())
o.saw(n)
o.sau(m)
o.saC(l)}else if(x&&a6===D.uo)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gaf()
m=o.gaw()
l=o.gau()
k=o.gaC()
o.saf(l)
o.saw(m)
o.sau(n)
o.saC(k)}}},
oF(d){var x=this
d.z=x.gdJ().length
if(x.gdJ().length===0||C.c.gag(x.gdJ())!==d)x.gdJ().push(d)
return d},
a3c(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.j(B.c0("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.YK(f)
this.a0I(d,e,g,i,j)},
a0I(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=C.b.dT(d*g/8)
w=new A.Bi($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.dT(d/8)
w=new A.Bi($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=C.b.dT(d*(g<<1>>>0)/8)
w=new A.Bk($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.dT(d/4)
w=new A.Bk($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?C.b.dT(d*1.5):C.b.dT(d/2)
w=new A.Bl($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.dT(d/2)
w=new A.Bl($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.pp(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.pp(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Bj(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Bj(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=new A.J0(new Uint32Array(d*e*g),d,e,g)
break
case 6:v.a=new A.J_(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.IY(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.IZ(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=new A.IV(new Uint16Array(d*e*g),d,e,g)
break
case 10:v.a=new A.IW(new Float32Array(d*e*g),d,e,g)
break
case 11:v.a=new A.IX(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gd7()+", "+x.gbe()+", "+x.gct().b+", "+x.gnT()+")"},
gd7(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbe(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gct(){var x=this.a
x=x==null?null:x.gct()
return x==null?D.cq:x},
gjD(){var x=this.a
x=x==null?null:x.gjD()
return x==null?D.fb:x},
gnC(){var x=this.e
return x==null?this.e=new A.Ib(B.r(y.N,y.P)):x},
gR(d){var x=this.a
return x.gR(x)},
xJ(){var x=this.a
x=x==null?null:J.dm(x.gaH(x))
if(x==null){x=this.a
x=x==null?null:x.gaH(x)
if(x==null)x=C.u.gaH(new Uint8Array(0))
x=J.dm(x)}return x},
gnT(){var x=this.a
x=x==null?null:x.gcU()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gBn(){var x=this.a
return(x==null?null:x.gcU())!=null},
hs(d,e,f,g){var x=this.a
x=x==null?null:x.hs(d,e,f,g)
if(x==null)x=new A.vv(new Uint8Array(0))
return x},
cG(d,e,f){var x=this.a
x=x==null?null:x.cG(d,e,f)
return x==null?new A.f_():x},
jY(d,e){return this.cG(d,e,null)},
eX(d,e){if(d<0||d>=this.gd7()||e<0||e>=this.gbe())return new A.f_()
return this.cG(d,e,null)},
WB(d,e,f){switch(f.a){case 0:return this.eX(C.b.T(d),C.b.T(e))
case 1:case 3:return this.akr(d,e)
case 2:return this.akq(d,e)}},
akr(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=C.b.T(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=C.b.T(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.au3(v,u)
t=e.eX(a0,x)
s=w>=e.gbe()?t:e.eX(a0,w)
r=a1>=e.gd7()?t:e.eX(a1,x)
q=a1>=e.gd7()||w>=e.gbe()?t:e.eX(a1,w)
p=t.gaC()
o=r.gaC()
n=s.gaC()
m=q.gaC()
l=d.$4(p,o,n,m)
if(e.gnT()===2||e.gnT()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gaC()
o=r.gaC()
n=s.gaC()
m=q.gaC()
d=t.gaf()
j=r.gaf()
i=s.gaf()
h=q.gaf()
g=A.TR(d,j,i,h,p,o,n,m,v,u,l)
d=t.gaw()
j=r.gaw()
i=s.gaw()
h=q.gaw()
f=A.TR(d,j,i,h,p,o,n,m,v,u,l)
d=t.gau()
j=r.gau()
i=s.gau()
h=q.gau()
return e.hs(g,f,A.TR(d,j,i,h,p,o,n,m,v,u,l),l)}return e.hs(d.$4(t.gaf(),r.gaf(),s.gaf(),q.gaf()),d.$4(t.gaw(),r.gaw(),s.gaw(),q.gaw()),d.$4(t.gau(),r.gau(),s.gau(),q.gau()),l)},
akq(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=C.b.T(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=C.b.T(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.au2()
r=e8.eX(f0,x)
q=r.gaC()
p=f1<0
o=!p
n=!o||w<0?r:e8.eX(f1,w)
m=w<0
l=m?r:e8.eX(f0,w)
k=m||f2>=e8.gd7()?r:e8.eX(f2,w)
j=f3>=e8.gd7()||m?r:e8.eX(f3,w)
i=n.gaC()
h=l.gaC()
g=k.gaC()
f=j.gaC()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.eX(f1,x)
a1=f2>=e8.gd7()?r:e8.eX(f2,x)
a2=f3>=e8.gd7()?r:e8.eX(f3,x)
a3=a0.gaC()
a4=a1.gaC()
a5=a2.gaC()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gbe()?r:e8.eX(f1,v)
a9=v>=e8.gbe()?r:e8.eX(f0,v)
b0=f2>=e8.gd7()||v>=e8.gbe()?r:e8.eX(f2,v)
b1=f3>=e8.gd7()||v>=e8.gbe()?r:e8.eX(f3,v)
b2=a8.gaC()
b3=a9.gaC()
b4=b0.gaC()
b5=b1.gaC()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gbe()?r:e8.eX(f1,u)
b9=u>=e8.gbe()?r:e8.eX(f0,u)
c0=f2>=e8.gd7()||u>=e8.gbe()?r:e8.eX(f2,u)
c1=f3>=e8.gd7()||u>=e8.gbe()?r:e8.eX(f3,u)
c2=b8.gaC()
c3=b9.gaC()
c4=c0.gaC()
c5=c1.gaC()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjD()!==D.lj
p=e8.a
d0=p==null?null:p.gd5()
if(d0==null)d0=0
d1=e8.gjD()===D.li?-d0-1:0
if(e8.gnT()===2||e8.gnT()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aKD(B.a([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
d3=e9.$5(t,n.gaf(),l.gaf(),k.gaf(),j.gaf())
d4=e9.$5(t,n.gaw(),l.gaw(),k.gaw(),j.gaw())
d5=e9.$5(t,n.gau(),l.gau(),k.gau(),j.gau())
d6=e9.$5(t,a0.gaf(),r.gaf(),a1.gaf(),a2.gaf())
d7=e9.$5(t,a0.gaw(),r.gaw(),a1.gaw(),a2.gaw())
d8=e9.$5(t,a0.gau(),r.gau(),a1.gau(),a2.gau())
d9=e9.$5(t,a8.gaf(),a9.gaf(),b0.gaf(),b1.gaf())
e0=e9.$5(t,a8.gaw(),a9.gaw(),b0.gaw(),b1.gaw())
e1=e9.$5(t,a8.gau(),a9.gau(),b0.gau(),b1.gau())
e2=e9.$5(t,b8.gaf(),b9.gaf(),c0.gaf(),c1.gaf())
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
return e8.hs(e9,p,o,m)}return e8.hs(e5,e6,e7,c8)},
aKD(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gaC()
p[w]=v
if(v!==0)x=(x|C.d.kZ(1,w))>>>0}u=A.boZ(p,e,f)
for(w=0;w<16;++w){t=d[w].gaf()
o[w]=t}s=A.bbm(A.bdL(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gaw()
o[w]=t}r=A.bbm(A.bdL(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gau()
o[w]=t}q=A.bbm(A.bdL(o,p,u,g),o,x)
if(!h)return this.hs(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.hs(s,r,q,t)},
yg(d,e,f){var x=this.a,w=x==null?null:x.gcU()
if(w!=null){x=this.a
if(x!=null)x.kG(d,e,A.TY(w,f))
return}x=this.a
if(x!=null)x.i6(d,e,f.gaf(),f.gaw(),f.gau(),f.gaC())},
aa9(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gct()
x=D.I0.h(0,a3)
w=!1
if(a3===a1.gct())if(a5===a1.gnT()){v=a1.a
w=(v==null?a2:v.gcU())==null}if(w){u=A.mc(a1,!1,!1)
return u}w=a1.gdJ()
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
p=p==null?a2:A.YK(p)
u=A.bbk(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.Jz(q,v,v):a2
q=u.a
n=q==null?a2:q.gcU()
q=u.a
q=q==null?a2:q.gcU()
m=q==null?a2:q.gct()
if(m==null)m=a3
if(n!=null){l=B.r(s,s)
q=r.a
k=q==null?a2:q.cG(0,0,a2)
if(k==null)k=new A.f_()
for(q=u.a,q=q.gR(q),p=n.b>3,j=0;q.n();){i=q.gM()
h=C.b.an(k.gll()*255)
g=C.b.an(k.gkC()*255)
f=C.b.an(k.gl4()*255)
e=p?C.b.an(k.gl1()*255):0
d=(C.d.a_(h,0,255)|C.d.a_(g,0,255)<<8|C.d.a_(f,0,255)<<16|C.d.a_(e,0,255)<<24)>>>0
if(l.am(d)){o=l.h(0,d)
o.toString
i.sc2(o)}else{l.m(0,d,j)
i.sc2(j)
a0=A.boP(k,x,m,a5,a2)
if(p)n.aWU(j,a0.gaf(),a0.gaw(),a0.gau(),a0.gaC())
else n.aWT(j,a0.gaf(),a0.gaw(),a0.gau());++j}k.n()}}else if(!A.by9(r,u,x))A.bip(r,u,x)
t=u
break}t.toString
return t},
aMM(d,e){return this.aa9(null,d,e)}}
A.i6.prototype={
gcU(){return null}}
A.IV.prototype={
lQ(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.cF(w))
return new A.IV(w,x.a,x.b,x.c)},
gct(){return D.hk},
gjD(){return D.lj},
gaH(d){return C.dd.gaH(this.d)},
glN(){return 16},
giP(){return this.a*this.c*2},
gR(d){return A.bjY(this)},
gC(d){return this.d.byteLength},
gd5(){return 1},
hs(d,e,f,g){var x=new Uint16Array(4),w=new A.A5(x)
x[0]=A.hv(d)
x[1]=A.hv(e)
x[2]=A.hv(f)
x[3]=A.hv(g)
x=w
return x},
cG(d,e,f){var x,w
if(f==null||!(f instanceof A.wZ)||f.d!==this)f=A.bjY(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x=this.c,w=this.d,v=A.hv(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hv(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=A.hv(i)
else if(x>2){v[w+1]=A.hv(g)
v[w+2]=A.hv(h)
if(x>3)v[w+3]=A.hv(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.IW.prototype={
lQ(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.cF(w))
return new A.IW(w,x.a,x.b,x.c)},
gct(){return D.hh},
gjD(){return D.lj},
gaH(d){return C.fq.gaH(this.d)},
glN(){return 32},
gR(d){return A.bjZ(this)},
gC(d){return this.d.byteLength},
gd5(){return 1},
giP(){return this.a*this.c*4},
hs(d,e,f,g){var x=A.bvo(d,e,f,g)
return x},
cG(d,e,f){var x,w
if(f==null||!(f instanceof A.x_)||f.d!==this)f=A.bjZ(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=f},
i6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.F(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.IX.prototype={
lQ(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.cF(w))
return new A.IX(w,x.a,x.b,x.c)},
gct(){return D.hi},
gjD(){return D.lj},
gaH(d){return C.hN.gaH(this.d)},
gC(d){return this.d.byteLength},
glN(){return 64},
gR(d){return A.bk_(this)},
gd5(){return 1},
giP(){return this.a*this.c*8},
hs(d,e,f,g){var x=new Float64Array(4),w=new A.A7(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cG(d,e,f){var x,w
if(f==null||!(f instanceof A.x0)||f.d!==this)f=A.bk_(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=f},
i6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.F(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.IY.prototype={
lQ(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.cF(w))
return new A.IY(w,x.a,x.b,x.c)},
gct(){return D.j3},
gjD(){return D.li},
gaH(d){return C.mH.gaH(this.d)},
gR(d){return A.bk0(this)},
gC(d){return this.d.byteLength},
gd5(){return 32767},
glN(){return 16},
giP(){return this.a*this.c*2},
hs(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Int16Array(4),s=new A.A8(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cG(d,e,f){var x,w
if(f==null||!(f instanceof A.x1)||f.d!==this)f=A.bk0(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.IZ.prototype={
lQ(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.cF(w))
return new A.IZ(w,x.a,x.b,x.c)},
gct(){return D.j4},
gjD(){return D.li},
gaH(d){return C.cc.gaH(this.d)},
glN(){return 32},
giP(){return this.a*this.c*4},
gR(d){return A.bk1(this)},
gC(d){return this.d.byteLength},
gd5(){return 2147483647},
hs(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Int32Array(4),s=new A.A9(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cG(d,e,f){var x,w
if(f==null||!(f instanceof A.x2)||f.d!==this)f=A.bk1(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.J_.prototype={
lQ(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.cF(w))
return new A.J_(w,x.a,x.b,x.c)},
gct(){return D.j2},
gjD(){return D.li},
gaH(d){return C.mI.gaH(this.d)},
giP(){return this.a*this.c},
gR(d){return A.bk2(this)},
gC(d){return this.d.byteLength},
gd5(){return 127},
glN(){return 8},
hs(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Int8Array(4),s=new A.Aa(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cG(d,e,f){var x,w
if(f==null||!(f instanceof A.x3)||f.d!==this)f=A.bk2(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*(this.a*x)+d*x]=v},
i6(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.Bi.prototype={
aWY(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aH()
this.d=x},
lQ(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cF(v))}x=w.f
x=x==null?null:x.dg()
return new A.Bi(v,w.e,x,w.a,w.b,w.c)},
gct(){return D.hf},
gjD(){return D.fb},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gd5(){var x=this.f
x=x==null?null:x.gd5()
return x==null?1:x},
gaH(d){var x=this.d
x===$&&B.b()
return C.u.gaH(x)},
glN(){return 1},
gR(d){return A.aAJ(this)},
hs(d,e,f,g){var x=new A.Ac(4,0)
x.yh(C.b.T(d),C.b.T(e),C.b.T(f),C.b.T(g))
return x},
cG(d,e,f){if(f==null||!(f instanceof A.x4)||f.f!==this)f=A.aAJ(this)
f.mo(d,e)
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aAJ(w):x).mo(d,e)
w.r.ig(0,f)},
i6(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aAJ(v):x).mo(d,e)
x=v.r
w=x.f.c
if(w>0){x.ig(0,f)
if(w===2)x.ig(1,i)
else if(w>2){x.ig(1,g)
x.ig(2,h)
if(w>3)x.ig(3,i)}}},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
giP(){return this.e},
gcU(){return this.f}}
A.Bj.prototype={
lQ(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.cF(v))
x=w.e
x=x==null?null:x.dg()
return new A.Bj(v,x,w.a,w.b,w.c)},
gct(){return D.j0},
gjD(){return D.fb},
gaH(d){return C.dd.gaH(this.d)},
glN(){return 16},
gd5(){var x=this.e
x=x==null?null:x.gd5()
return x==null?65535:x},
giP(){return this.a*this.c*2},
gR(d){return A.bk3(this)},
gC(d){return this.d.byteLength},
hs(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Uint16Array(4),s=new A.Ad(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cG(d,e,f){var x,w
if(f==null||!(f instanceof A.x5)||f.d!==this)f=A.bk3(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gcU(){return this.e}}
A.Bk.prototype={
aWZ(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aH()
this.d=x},
lQ(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cF(v))}x=w.f
x=x==null?null:x.dg()
return new A.Bk(v,w.e,x,w.a,w.b,w.c)},
gct(){return D.hg},
gjD(){return D.fb},
glN(){return 2},
gaH(d){var x=this.d
x===$&&B.b()
return C.u.gaH(x)},
gR(d){return A.aAK(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gd5(){var x=this.f
x=x==null?null:x.gd5()
return x==null?3:x},
hs(d,e,f,g){var x=new A.Ae(4,0)
x.yh(C.b.T(d),C.b.T(e),C.b.T(f),C.b.T(g))
return x},
cG(d,e,f){if(f==null||!(f instanceof A.x6)||f.f!==this)f=A.aAK(this)
f.mo(d,e)
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aAK(w):x).mo(d,e)
w.r.ih(0,f)},
i6(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aAK(v):x).mo(d,e)
x=v.r
w=x.f.c
if(w>0){x.ih(0,f)
if(w===2)x.ih(1,i)
else if(w>2){x.ih(1,g)
x.ih(2,h)
if(w>3)x.ih(3,i)}}},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
giP(){return this.e},
gcU(){return this.f}}
A.J0.prototype={
lQ(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.cF(w))
return new A.J0(w,x.a,x.b,x.c)},
gct(){return D.j1},
gjD(){return D.fb},
gaH(d){return C.hO.gaH(this.d)},
giP(){return this.a*this.c*4},
glN(){return 32},
gd5(){return 4294967295},
gR(d){return A.bk4(this)},
gC(d){return this.d.byteLength},
hs(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Uint32Array(4),s=new A.Af(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cG(d,e,f){var x,w
if(f==null||!(f instanceof A.x7)||f.d!==this)f=A.bk4(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i6(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.Bl.prototype={
aX_(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aH()
this.d=x},
lQ(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cF(v))}x=w.f
x=x==null?null:x.dg()
return new A.Bl(v,w.e,x,w.a,w.b,w.c)},
gct(){return D.hj},
gjD(){return D.fb},
gaH(d){var x=this.d
x===$&&B.b()
return C.u.gaH(x)},
gR(d){return A.aAL(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gd5(){var x=this.f
x=x==null?null:x.gd5()
return x==null?15:x},
glN(){return 4},
hs(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new A.Ag(4,new Uint8Array(2))
t.yh(x,w,v,u)
x=t
return x},
cG(d,e,f){if(f==null||!(f instanceof A.x8)||f.e!==this)f=A.aAL(this)
f.mo(d,e)
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aAL(w):x).mo(d,e)
w.r.ik(0,f)},
i6(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aAL(v):x).mo(d,e)
x=v.r
w=x.e.c
if(w>0){x.ik(0,f)
if(w===2)x.ik(1,i)
else if(w>2){x.ik(1,g)
x.ik(2,h)
if(w>3)x.ik(3,i)}}},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
giP(){return this.e},
gcU(){return this.f}}
A.pp.prototype={
lQ(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.cF(v))
x=w.e
x=x==null?null:x.dg()
return new A.pp(v,x,w.a,w.b,w.c)},
gct(){return D.cq},
gjD(){return D.fb},
gaH(d){return C.u.gaH(this.d)},
giP(){return this.a*this.c},
glN(){return 8},
gR(d){return A.bk5(this)},
gC(d){return this.d.byteLength},
gd5(){var x=this.e
x=x==null?null:x.gd5()
return x==null?255:x},
hs(d,e,f,g){var x=C.b.T(C.b.a_(d,0,255)),w=C.b.T(C.b.a_(e,0,255)),v=C.b.T(C.b.a_(f,0,255)),u=C.b.T(C.b.a_(g,0,255)),t=new A.VP(new Uint8Array(4))
t.aqD(x,w,v,u)
x=t
return x},
cG(d,e,f){var x,w
if(f==null||!(f instanceof A.x9)||f.d!==this)f=A.bk5(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jY(d,e){return this.cG(d,e,null)},
kG(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*(this.a*x)+d*x]=v},
i6(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gcU(){return this.e}}
A.Bv.prototype={
L(){return"Interpolation."+this.b}}
A.wZ.prototype={
dg(){var x=this
return new A.wZ(x.a,x.b,x.c,x.d)},
gct(){return D.hk},
gC(d){return this.d.c},
gcU(){return null},
gjW(){return this.a},
gls(){return this.b},
gM(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.h5
w=(x!=null?x:A.it())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hv(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc2(){return this.gaf()},
sc2(d){this.saf(d)},
gaf(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.h5
w=(x!=null?x:A.it())[w]}else w=0
return w},
saf(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hv(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.h5
x=(w!=null?w:A.it())[x]}else if(w>1){x=x.d[this.c+1]
w=$.h5
x=(w!=null?w:A.it())[x]}else x=0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hv(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=A.hv(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.h5
x=(w!=null?w:A.it())[x]}else if(w>2){x=x.d[this.c+2]
w=$.h5
x=(w!=null?w:A.it())[x]}else x=0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hv(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=A.hv(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.h5
x=(w!=null?w:A.it())[x]}else if(w>3){x=x.d[this.c+3]
w=$.h5
x=(w!=null?w:A.it())[x]}else x=1
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hv(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.hv(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gaf()/1},
gkC(){return this.gaw()/1},
gl4(){return this.gau()/1},
gl1(){return this.gaC()/1},
gfa(){return this.d.c===2?this.gaf():A.f6(this)},
cX(d){var x=this
if(x.d.c>0){x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())}},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wZ){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x_.prototype={
dg(){var x=this
return new A.x_(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.hh},
gjW(){return this.a},
gls(){return this.b},
gM(){return this},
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
w.$flags&2&&B.F(w)
w[x+e]=f}},
gc2(){return this.gaf()},
sc2(d){this.saf(d)},
gaf(){var x=this.d
return x.c>0?x.d[this.c]:0},
saf(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.F(w)
w[x]=d}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+1]=d}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+2]=d}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saC(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+3]=d}},
gll(){return this.gaf()/1},
gkC(){return this.gaw()/1},
gl4(){return this.gau()/1},
gl1(){return this.gaC()/1},
gfa(){return this.d.c===2?this.gaf():A.f6(this)},
cX(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x_){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x0.prototype={
dg(){var x=this
return new A.x0(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.hi},
gjW(){return this.a},
gls(){return this.b},
gM(){return this},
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
w.$flags&2&&B.F(w)
w[x+e]=f}},
gc2(){return this.gaf()},
sc2(d){this.saf(d)},
gaf(){var x=this.d
return x.c>0?x.d[this.c]:0},
saf(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.F(w)
w[x]=d}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+1]=d}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+2]=d}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saC(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+3]=d}},
gll(){return this.gaf()/1},
gkC(){return this.gaw()/1},
gl4(){return this.gau()/1},
gl1(){return this.gaC()/1},
gfa(){return this.d.c===2?this.gaf():A.f6(this)},
cX(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x0){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x1.prototype={
dg(){var x=this
return new A.x1(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.j3},
gjW(){return this.a},
gls(){return this.b},
gM(){return this},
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
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc2(){return this.gaf()},
sc2(d){this.saf(d)},
gaf(){var x=this.d
return x.c>0?x.d[this.c]:0},
saf(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:32767
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gaf()/32767},
gkC(){return this.gaw()/32767},
gl4(){return this.gau()/32767},
gl1(){return this.gaC()/32767},
gfa(){return this.d.c===2?this.gaf():A.f6(this)},
cX(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x1){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x2.prototype={
dg(){var x=this
return new A.x2(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.j4},
gjW(){return this.a},
gls(){return this.b},
gM(){return this},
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
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc2(){return this.gaf()},
sc2(d){this.saf(d)},
gaf(){var x=this.d
return x.c>0?x.d[this.c]:0},
saf(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:2147483647
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gaf()/2147483647},
gkC(){return this.gaw()/2147483647},
gl4(){return this.gau()/2147483647},
gl1(){return this.gaC()/2147483647},
gfa(){return this.d.c===2?this.gaf():A.f6(this)},
cX(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x2){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x3.prototype={
dg(){var x=this
return new A.x3(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.j2},
gjW(){return this.a},
gls(){return this.b},
gM(){return this},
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
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc2(){return this.gaf()},
sc2(d){this.saf(d)},
gaf(){var x=this.d
return x.c>0?x.d[this.c]:0},
saf(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:127
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gaf()/127},
gkC(){return this.gaw()/127},
gl4(){return this.gau()/127},
gl1(){return this.gaC()/127},
gfa(){return this.d.c===2?this.gaf():A.f6(this)},
cX(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x3){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x4.prototype={
dg(){var x=this
return new A.x4(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.f.f},
gct(){return D.hf},
gjW(){return this.a},
gls(){return this.b},
mo(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+C.d.bM(x,3)
v.d=x&7},
gM(){return this},
n(){var x,w=this,v=++w.a,u=w.f
if(v===u.a){w.a=0
v=++w.b
w.d=0
w.c=w.e=w.e+u.e
return v<u.b}x=u.c
if(u.f!=null||x===1){if(++w.d>7){w.d=0;++w.c}}else{v*=x
w.d=v&7
w.c=w.e+C.d.bM(v,3)}v=w.c
u=u.d
u===$&&B.b()
return v<u.byteLength},
Fv(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
if(w>=x.length)return 0
return C.d.oy(x[w],v)&1},
kd(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Fv(d):0
else x=w.CO(this.Fv(0),d)
return x},
ig(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a_(C.b.T(e),0,1)
s=D.d1O[w]
v=C.d.iZ(t,w)
r=r.d
r.$flags&2&&B.F(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kd(e)},
m(d,e,f){return this.ig(e,f)},
gc2(){return this.Fv(0)},
sc2(d){this.ig(0,d)},
gaf(){return this.kd(0)},
saf(d){this.ig(0,d)},
gaw(){return this.f.c===2?this.kd(0):this.kd(1)},
saw(d){this.ig(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.kd(0):this.kd(2)},
sau(d){this.ig(this.f.c===2?0:2,d)},
gaC(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.uH(x.Fv(0))
else{v=w.c
if(v===2)w=x.kd(1)
else w=v<4?w.gd5():x.kd(3)}return w},
saC(d){this.ig(this.f.c===2?1:3,d)},
gll(){return this.kd(0)/this.f.gd5()},
gkC(){return this.gaw()/this.f.gd5()},
gl4(){return this.gau()/this.f.gd5()},
gl1(){return this.gaC()/this.f.gd5()},
gfa(){return this.f.c===2?this.kd(0):A.f6(this)},
cX(d){var x=this,w=x.f,v=w.f
if(v!=null)x.ig(0,A.TY(v,d))
else{x.ig(0,d.gaf())
v=d.gaw()
w=w.c===2
x.ig(w?0:1,v)
v=d.gau()
x.ig(w?0:2,v)
v=d.gaC()
x.ig(w?1:3,v)}},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x4){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.kd(0)!==x.h(e,0))return!1
if(v>1){if(u.kd(1)!==x.h(e,1))return!1
if(v>2){if(u.kd(2)!==x.h(e,2))return!1
if(v>3)if(u.kd(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x5.prototype={
dg(){var x=this
return new A.x5(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.d.e},
gct(){return D.j0},
gjW(){return this.a},
gls(){return this.b},
gM(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eC(d){var x=this.d,w=x.e
if(w!=null)x=w.CO(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eC(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.T(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc2(){return this.d.d[this.c]},
sc2(d){this.saf(d)},
gaf(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.KN(x.d[this.c])
return x},
saf(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gaw(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.KG(w.d[x.c])
return w},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.KB(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaC(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:w.gd5()}else w=v.uH(w.d[x.c])
return w},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gaf()/this.d.gd5()},
gkC(){return this.gaw()/this.d.gd5()},
gl4(){return this.gau()/this.d.gd5()},
gl1(){return this.gaC()/this.d.gd5()},
gfa(){return this.d.c===2?this.gaf():A.f6(this)},
cX(d){var x=this,w=x.d.e
if(w!=null)x.saf(A.TY(w,d))
else{x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())}},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x5){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.eC(0)!==x.h(e,0))return!1
if(v>1){if(u.eC(1)!==x.h(e,1))return!1
if(v>2){if(u.eC(2)!==x.h(e,2))return!1
if(v>3)if(u.eC(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x6.prototype={
dg(){var x=this
return new A.x6(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.f.f},
gct(){return D.hg},
ga9g(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gjW(){return this.a},
gls(){return this.b},
mo(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.ga9g()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+C.d.bM(v,3)
u.d=v&7},
gM(){return this},
n(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.ga9g()
x.d=w&7
x.c=x.e+C.d.bM(w,3)}w=x.c
v=v.d
v===$&&B.b()
return w<v.length},
Fw(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
return C.d.oy(x[w],v)&3},
ke(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Fw(d):0
else x=w.CO(this.Fw(0),d)
return x},
ih(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a_(C.b.T(e),0,3)
s=D.afP[C.d.bM(w,1)]
v=C.d.iZ(t,w)
r=r.d
r.$flags&2&&B.F(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.ke(e)},
m(d,e,f){return this.ih(e,f)},
gc2(){return this.Fw(0)},
sc2(d){this.ih(0,d)},
gaf(){return this.ke(0)},
saf(d){this.ih(0,d)},
gaw(){return this.f.c===2?this.ke(0):this.ke(1)},
saw(d){this.ih(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.ke(0):this.ke(2)},
sau(d){this.ih(this.f.c===2?0:2,d)},
gaC(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.uH(x.Fw(0))
else{v=w.c
if(v===2)w=x.ke(1)
else w=v<4?w.gd5():x.ke(3)}return w},
saC(d){this.ih(this.f.c===2?1:3,d)},
gll(){return this.ke(0)/this.f.gd5()},
gkC(){return this.gaw()/this.f.gd5()},
gl4(){return this.gau()/this.f.gd5()},
gl1(){return this.gaC()/this.f.gd5()},
gfa(){return this.f.c===2?this.ke(0):A.f6(this)},
cX(d){var x=this,w=x.f,v=w.f
if(v!=null)x.ih(0,A.TY(v,d))
else{x.ih(0,d.gaf())
v=d.gaw()
w=w.c===2
x.ih(w?0:1,v)
v=d.gau()
x.ih(w?0:2,v)
v=d.gaC()
x.ih(w?1:3,v)}},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x6){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.ke(0)!==x.h(e,0))return!1
if(v>1){if(u.ke(1)!==x.h(e,1))return!1
if(v>2){if(u.ke(2)!==x.h(e,2))return!1
if(v>3)if(u.ke(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x7.prototype={
dg(){var x=this
return new A.x7(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.j1},
gjW(){return this.a},
gls(){return this.b},
gM(){return this},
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
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc2(){return this.gaf()},
sc2(d){this.saf(d)},
gaf(){var x=this.d
return x.c>0?x.d[this.c]:0},
saf(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:4294967295
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gaf()/4294967295},
gkC(){return this.gaw()/4294967295},
gl4(){return this.gau()/4294967295},
gl1(){return this.gaC()/4294967295},
gfa(){return this.d.c===2?this.gaf():A.f6(this)},
cX(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x7){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x8.prototype={
dg(){var x=this
return new A.x8(x.a,x.b,x.c,x.d,x.e)},
gC(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.e.f},
gct(){return D.hj},
gjW(){return this.a},
gls(){return this.b},
mo(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.e
w=x.c*4
v=x.e
if(w===4)x=e*v+C.d.bM(d,1)
else if(w===8)x=e*v+d
else{x=e*v
x=w===16?x+(d<<1>>>0):x+C.d.bM(d*w,3)}u.c=x
x=d*w
u.d=w>7?x&4:x&7},
gM(){return this},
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
Fx(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.b()
return C.d.oy(x[w],v)&15},
kb(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Fx(d):0
else x=w.CO(this.Fx(0),d)
return x},
ik(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a_(C.b.T(e),0,15)
s=w===4?15:240
v=C.d.iZ(t,w)
r=r.d
r.$flags&2&&B.F(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kb(e)},
m(d,e,f){return this.ik(e,f)},
gc2(){return this.Fx(0)},
sc2(d){this.ik(0,d)},
gaf(){return this.kb(0)},
saf(d){this.ik(0,d)},
gaw(){return this.e.c===2?this.kb(0):this.kb(1)},
saw(d){this.ik(this.e.c===2?0:1,d)},
gau(){return this.e.c===2?this.kb(0):this.kb(2)},
sau(d){this.ik(this.e.c===2?0:2,d)},
gaC(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.uH(x.Fx(0))
else{v=w.c
if(v===2)w=x.kb(1)
else w=v<4?w.gd5():x.kb(3)}return w},
saC(d){this.ik(this.e.c===2?1:3,d)},
gll(){return this.kb(0)/this.e.gd5()},
gkC(){return this.gaw()/this.e.gd5()},
gl4(){return this.gau()/this.e.gd5()},
gl1(){return this.gaC()/this.e.gd5()},
gfa(){return this.e.c===2?this.kb(0):A.f6(this)},
cX(d){var x=this,w=x.e,v=w.f
if(v!=null)x.ik(0,A.TY(v,d))
else{x.ik(0,d.gaf())
v=d.gaw()
w=w.c===2
x.ik(w?0:1,v)
v=d.gau()
x.ik(w?0:2,v)
v=d.gaC()
x.ik(w?1:3,v)}},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x8){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){v=u.e.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.kb(0)!==x.h(e,0))return!1
if(v>1){if(u.kb(1)!==x.h(e,1))return!1
if(v>2){if(u.kb(2)!==x.h(e,2))return!1
if(v>3)if(u.kb(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x9.prototype={
dg(){var x=this
return new A.x9(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.d.e},
gct(){return D.cq},
gjW(){return this.a},
gls(){return this.b},
gM(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eC(d){var x=this.d,w=x.e
if(w!=null)x=w.CO(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eC(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.T(C.b.a_(f,0,255))
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc2(){return this.d.d[this.c]},
sc2(d){var x=this.d.d,w=this.c,v=C.b.T(C.b.a_(d,0,255))
x.$flags&2&&B.F(x)
x[w]=v},
gaf(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.KN(x.d[this.c])
return x},
saf(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(C.b.a_(d,0,255))
v.$flags&2&&B.F(v)
v[x]=w}},
gaw(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.KG(w.d[x.c])
return w},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(C.b.a_(d,0,255))
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(C.b.a_(d,0,255))
w.$flags&2&&B.F(w)
w[v+1]=x}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.KB(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(C.b.a_(d,0,255))
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(C.b.a_(d,0,255))
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaC(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.uH(w.d[x.c])
return w},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(C.b.a_(d,0,255))
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(C.b.a_(d,0,255))
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gaf()/this.d.gd5()},
gkC(){return this.gaw()/this.d.gd5()},
gl4(){return this.gau()/this.d.gd5()},
gl1(){return this.gaC()/this.d.gd5()},
gfa(){return this.d.c===2?this.gaf():A.f6(this)},
cX(d){var x=this,w=x.d.e
if(w!=null)x.sc2(A.TY(w,d))
else{x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())}},
gR(d){return new A.ee(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x9){x=B.R(u,B.m(u).i("n.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("n.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.eC(0)!==x.h(e,0))return!1
if(v>1){if(u.eC(1)!==x.h(e,1))return!1
if(v>2){if(u.eC(2)!==x.h(e,2))return!1
if(v>3)if(u.eC(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("n.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.f_.prototype={
dg(){return new A.f_()},
gjW(){return 0},
gls(){return 0},
gC(d){return 0},
gct(){return D.cq},
gcU(){return null},
h(d,e){return 0},
m(d,e,f){},
gc2(){return 0},
sc2(d){},
gaf(){return 0},
saf(d){},
gaw(){return 0},
saw(d){},
gau(){return 0},
sau(d){},
gaC(){return 0},
saC(d){},
gll(){return 0},
gkC(){return 0},
gl4(){return 0},
gl1(){return 0},
gfa(){return 0},
cX(d){},
gM(){return this},
n(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.f_},
gv(d){return 0},
gR(d){return new A.ee(this)},
$ica:1,
$ic8:1}
A.aUu.prototype={
ar6(d,e){var x=this,w=d.a.giP(),v=x.b,u=(d.gd7()-1)*v,t=(d.gbe()-1)*w,s=x.e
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
A.akx.prototype={
amf(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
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
A.YW.prototype={
L(){return"FlipDirection."+this.b}}
A.a__.prototype={
k(d){return"ImageException: "+this.a},
$ibO:1}
A.tz.prototype={
ae(){return A.bDP()}}
A.adg.prototype={
vI(d){return this.aGV(d)},
aGV(d){var x=0,w=B.B(y.o),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$vI=B.C(function(a0,a1){if(a0===1){u.push(a1)
x=v}for(;;)switch(x){case 0:f=s.c
f.toString
f=B.bb(f,C.O,y.J)
f.toString
r=f
q=s.c.aM(y.cB).f
s.V(new A.aV_(s))
x=2
return B.v(B.w5(C.cB,y.o),$async$vI)
case 2:v=4
p=B.a([],y._)
for(f=s.w,j=y.A,i=0;i<4;++i){o=f[i]
h=$.a5.ai$.x.h(0,o).ga6()
h.toString
J.de(p,j.a(h))}x=7
return B.v(A.ajL(p),$async$vI)
case 7:n=a1
p=B.b0('[\\\\/:*?"<>|]',!0,!1,!1)
m=C.e.fq(B.dC(d.b,p," "))
p=J.cz(m)===0?"kundali":B.o(m)+" - kundali"
x=8
return B.v($.bqp().uQ(null,n,C.PV,null,p+".pdf",null,C.Qr,"application/pdf",null,C.QU,C.QV),$async$vI)
case 8:l=a1
if(l!=null)q.Lq(B.aI_(null,null,null,null,null,C.E,null,B.T(r.gafW(),null,null,null,null,null,null,null,null),null,C.p2,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
e=u.pop()
k=B.ad(e)
B.bpQ().$1("PDF: "+B.o(k))
q.Lq(B.aI_(null,null,null,null,null,C.E,null,B.T(r.gafV(),null,null,null,null,null,null,null,null),null,C.p2,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.V(new A.aV0(s))
x=t.pop()
break
case 6:return B.z(null,w)
case 1:return B.y(u.at(-1),w)}})
return B.A($async$vI,w)},
G(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.bb(d,C.O,y.J)
m.toString
x=o.gi1()
w=x.eB($.aka().$1(o.a.d),y.F)
v=B.k8(w)
u=B.va(n,n,B.T(m.gGV(),n,n,n,n,n,n,n,n),n)
t=v==null
if(t)s=n
else{s=o.x?B.ME(new B.oY(2,n,n,B.P(d).ax.c,n,n,n,n),20):D.WL
s=B.aqJ(s,B.T(m.gSo(),n,n,n,n,n,n,n,n),new A.aV1(o,v))}if(t){if(w.gjG())m=C.kw
else m=B.T(w.gkk()!=null?m.gHn():m.gAo(),n,n,n,n,n,n,n,n)
m=B.cf(m,n,n)}else{t=B.a([],y.p)
for(m=B.ix(A.bKu(v,x,m),0,y.l),x=J.b7(m.a),m=m.b,r=new B.fG(x,m),q=o.w;r.n();){p=r.c
p=p>=0?new B.i(m+p,x.gM()):B.a3(B.c1())
t.push(new B.aY(C.p5,new B.rO(C.oi,C.M,new B.fq(p.b,q[p.a]),n),n))}m=B.qh(B.cf(new B.cS(new B.a9(0,640,0,1/0),B.aS(t,C.p,C.j,C.k),n),n,n),n,D.V2,C.a5)}return B.o8(u,n,m,s,C.uj,n)}}
A.aa0.prototype={
G(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.H.a(B.P(a1).c.h(0,B.am(y.x)))
a0.toString
x=B.bb(a1,C.O,y.J)
x.toString
w=new B.d8(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aOC(this)
s=this.c
s=B.NW(s.y,s.d)
r=B.f2(s,0,B.ji(9,"count",y.S),B.a0(s).c).fb(0)
x=x.gaaD()
s=v.h(0,600)
s.toString
q=y.p
s=B.a([B.T(x,d,d,d,d,B.an(s,13,C.i,1.4,d),d,d,d),C.ax],q)
for(p=0;p<r.length;p=o){x=B.a([],q)
for(o=p+3,n=p;n<o;++n){m=B.a([],q)
if(n>p)m.push(C.jT)
if(n>=r.length)l=C.rN
else{l=w.dN(r[n].a)
l=B.a([B.T(l,d,d,d,d,B.ck().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,C.W,15,C.F,$.ay?1.5499999999999998:1.4,d),d,d,d),B.bK(d,d,C.q,a0,d,d,d,1.2,d,d,d,d,d),C.d2],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.u)(k),++i){h=k[i]
g=w.dN(h.a)
g=B.T(g,d,d,d,d,B.ck().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,C.W,13,C.i,$.ay?1.5499999999999998:1.4,d),d,d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.bd(B.a([g,B.T(f,d,d,d,d,B.ck().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.W,13,C.i,$.ay?1.5499999999999998:1.4,d),d,d,d)],q),C.p,C.dJ,C.k,0))}l=B.aS(l,C.aQ,C.j,C.k)}m.push(new B.dN(1,C.bh,l,d))
C.c.O(x,m)}s.push(new B.dN(1,C.bh,B.bd(x,C.P,C.j,C.k,0),d))}return B.aS(s,C.p,C.j,C.k)}}
A.V5.prototype={
G(d){var x,w,v,u,t,s=null,r=y.H.a(B.P(d).c.h(0,B.am(y.x))),q=r.c.h(0,500)
q.toString
q=new A.alK(q)
x=y.p
w=B.a([],x)
v=this.c
if(v!=null){u=q.$0()
t=r.d.h(0,500)
t.toString
C.c.O(w,B.a([B.bd(B.a([u,new B.aY(C.l4,B.T(v,s,s,s,s,B.cA(17,1.35,t),s,s,s),s),q.$0()],x),C.p,C.j,C.k,0),C.ax],x))}w.push(B.bv(B.eY(new A.alJ(this)),1))
return new B.aY(D.UU,new A.a_E(B.aS(w,C.aQ,C.j,C.k),D.UV,s),s)}}
A.V4.prototype={
j5(a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=y.H.a(B.P(a8).c.h(0,B.am(y.x)))
a7.toString
x=B.bb(a8,C.O,y.J)
x.toString
w=new B.d8(x)
v=$.ay
u=a7.d.h(0,500)
u.toString
t=a7.b.h(0,950)
t.toString
s=this.e
r=s.y
q=s.c
p=new A.alH(r)
o=p.$1(C.z)
n=B.wU(o.a,p.$1(C.K).a)
p=r.a.b
m=C.c.bl(C.w,p)
l=v?x.gqy()+" (\u0935\u093f.\u0938\u0902.)":x.gqy()+" (BS)"
k=B.ek(q,!0)
j=v?x.gqy()+" (\u0908.\u0938\u0902.)":x.gqy()+" (AD)"
i=B.ek(q,!1)
h=x.gCA()
g=B.iZ(q,v)
f=x.gJM()
s=s.gxk()
e=x.gAg()
p=w.eb(0,p)
d=x.gx5()
a0=w.eb(0,o.b)
a1=x.gmP()
a2=w.iJ(o.d)
a3=x.gxe()
a4=B.o(new A.alG(v).$1(o.e))
a5=x.gxE()
a6=n.a==="Shukla"?x.gnV():x.gnU()
return B.eY(new A.alF(this,B.a([new B.i(l,k),new B.i(j,i),new B.i(h,g),new B.i(f,s),new B.i(e,p),new B.i(d,a0),new B.i(a1,a2+" \xb7 "+a3+" "+a4),new B.i(a5,a6+" "+w.pr(n.c))],y.X),new A.alE(u,a7,t),a9,m,r,u,x,t))}}
A.a_E.prototype={
G(d){var x,w,v=this,u=null,t=y.H.a(B.P(d).c.h(0,B.am(y.x)))
t.toString
if(B.P(d).ax.a===C.ak)return B.bK(u,v.c,C.q,u,u,B.oI(t),u,u,u,v.d,u,u,u)
x=t.d.h(0,500)
x.toString
w=t.c.h(0,500)
w.toString
t=t.a.h(0,100).bf(0.7)
return B.eN(new B.aY(v.d,v.c,u),u,u,new A.abf(x,w,t,u),C.N)}}
A.abf.prototype={
aZ(d,e){var x,w,v,u,t=this,s=0+e.a,r=0+e.b,q=new B.w(0,0,s,r),p=t.d
if(p!=null){$.Y()
x=B.aE()
x.r=p.gt()
d.eP(q,x)}$.Y()
w=B.aE()
w.b=C.aW
w.c=1.8
p=t.b
w.r=p.gt()
v=B.aE()
v.b=C.aW
v.c=0.7
v.r=p.gt()
d.eP(q.dq(-0.9),w)
d.eP(q.dq(-4.5),v)
p=q.dq(-6.5)
x=B.aE()
x.b=C.aW
x.c=0.5
x.r=t.c.bf(0.7).gt()
d.eP(p,x)
for(s=[new B.h(0,0).Y(0,D.k8z),new B.h(s,0).Y(0,D.k8o),new B.h(0,r).Y(0,D.k8h),new B.h(s,r).Y(0,D.k8r)],u=0;u<4;++u)t.aFv(d,s[u])},
aFv(d,e){var x,w,v,u,t,s,r
$.Y()
x=B.aE()
x.r=this.b.gt()
for(w=d.a,v=e.a,u=e.b,t=0;t<4;++t){J.aM(w.save())
w.translate(v,u)
w.rotate((t*3.141592653589793/2+0.7853981633974483)*180/3.141592653589793,0,0)
s=B.tM(D.k8a,7,3.6)
r=x.cI()
w.drawOval(B.cW(s),r)
r.delete()
w.restore()}$.Y()
w=B.aE()
v=this.d
w.r=(v==null?C.dV:v).gt()
d.jc(e,2.6,w)
w=B.aE()
w.r=this.c.gt()
d.jc(e,1.6,w)},
ea(d){return!d.b.j(0,this.b)||!d.c.j(0,this.c)||!J.e(d.d,this.d)}}
A.a2b.prototype={
T(d){return 4278190080},
k(d){return B.x(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.a2(e)!==B.x(this))return!1
return e instanceof A.a2b},
gv(d){return this.T(0)}}
A.a2i.prototype={
L(){return"PdfPageMode."+this.b}}
A.aAc.prototype={
aqW(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bu_()
r.e!==$&&B.aH()
p=r.e=new A.a2k(p,new A.aAe(r),!1,i)
x=B.a([],y.f)
w=y.N
v=y.K
u=A.wY(B.ak(["/Type",D.k9I],w,v),v)
t=r.b++
s=y.s
u=new A.a2h(x,r,t,0,u,p,B.a([],s),q,q,0)
t=r.c
t.E(0,u)
v=A.wY(B.ak(["/Type",D.k9N],w,v),v)
x=r.b++
p=new A.a2a(u,f,r,x,0,v,p,B.a([],s),q,q,0)
t.E(0,p)
r.d!==$&&B.aH()
r.d=p},
gaOF(){var x,w,v,u=this.as
if(u==null){x=$.beZ()
u=new B.cs(new B.av(Date.now(),0,!1).xF())
w=J.iY(32,y.S)
for(v=0;v<32;++v)w[v]=x.x6(256)
u=this.as=new Uint8Array(B.cF(C.um.f0(u.Y(u,w)).a))}return u},
Qv(d,e){return this.aKH(d,!1)},
aKH(d,e){var x=0,w=B.B(y.o),v=this,u,t,s,r,q,p,o,n,m
var $async$Qv=B.C(function(f,g){if(f===1)return B.y(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.KW(null,y.K)
n=B.aN(y.a)
m=B.a([],y.s)
for(u=v.c.gR(0),t=new B.iG(u,new A.aAd()),s=o.a;t.n();){r=u.gM()
r.r5()
if(r instanceof A.a2g)s.m(0,"/Info",new A.eD(r.a,r.b))
n.E(0,r)}q=new A.tA(v.gaOF(),D.k9V,!1)
s.m(0,"/ID",A.a29(B.a([q,q],y.E),y.aI))
u=v.d
u===$&&B.b()
new A.a2o(o,n,p,m,null,null,0).mb(u,d)
return B.z(null,w)}})
return B.A($async$Qv,w)},
L6(d){return this.akI(!1)},
akI(d){var x=0,w=B.B(y.D),v,u=this
var $async$L6=B.C(function(e,f){if(e===1)return B.y(f,w)
for(;;)switch(x){case 0:v=A.b8Q(new A.aAf(u,!1),y.D)
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$L6,w)}}
A.kA.prototype={
hY(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.dr(B.b9(f,32,!1,y.S))
f+=2}e.dr(new B.cs("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.ek(1)
s=e.a
r=e.b++
s.$flags&2&&B.F(s)
s[r]=10
if(!(t instanceof A.cy)&&!(t instanceof A.kA)){s=B.b9(f,32,!1,v)
e.ek(f)
C.u.pG(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.e6||t instanceof A.tA||t instanceof A.kA||t instanceof A.cy)
else s=!1
if(s){e.ek(1)
s=e.a
r=e.b++
s.$flags&2&&B.F(s)
s[r]=32}}t.hY(d,e,f)}if(w)e.ky(10)}if(f!=null)e.dr(B.b9(f-2,32,!1,y.S))
e.dr(new B.cs("]"))},
ai7(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.av7(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.u)(u),++v)x.m(0,u[v],!0)
C.c.W(u)
C.c.O(u,new B.b2(x,B.m(x).i("b2<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.kA)return this.a===e.a
return!1},
gv(d){return B.fN(this.a)}}
A.UJ.prototype={
f0(d){var x,w,v,u,t,s=d.length,r=C.d.b1(s+3,4),q=new Uint8Array(r*5+2)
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
continue}for(t=4;t>=0;--t){q[x+t]=33+C.d.u(u,85)
u=u/85|0}if(r<4){x+=r+1
break}w+=4
x+=5}v=x+1
q[x]=126
q[v]=62
return C.u.dD(q,0,v+1)}}
A.c6.prototype={
k(d){var x=null,w=new A.Ch(new Uint8Array(65536))
this.hY(new A.er(0,0,this,D.k9U,B.a([],y.s),x,x,0,y.a),w,x)
return B.qp(C.u.dD(w.a,0,w.b),0,x)}}
A.wX.prototype={
hY(d,e,f){e.dr(new B.cs("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.wX)return!0
return!1},
gv(d){return 218159}}
A.a2c.prototype={}
A.cy.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
hY(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.dr(B.b9(f,32,!1,y.S))
e.dr(D.aR3)
w.b=0
w.c=1
if(x){e.ky(10)
w.a=f+2
x=this.a
w.b=new B.b2(x,B.m(x).i("b2<1>")).m5(0,0,new A.aAa())}this.a.aO(0,new A.aAb(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.dr(B.b9(f,32,!1,y.S))}e.dr(D.aRk)},
am(d){return this.a.am(d)},
bP(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dX(x,x.r,x.e),v=this.a;w.n();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.kA&&s instanceof A.kA){C.c.O(s.a,t.a)
s.ai7()}else if(t instanceof A.cy&&s instanceof A.cy)s.bP(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cy)return this.a===e.a
return!1},
gv(d){return B.fN(this.a)}}
A.KX.prototype={
hY(d,e,f){var x,w,v=this,u="/Filter",t=A.KW(v.a,y.K),s=t.a
if(s.am(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.cF(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,D.k9G)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.UJ().f0(x)
s.m(0,u,D.k9F)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.fM(x.length))
t.hY(d,e,f)
if(f!=null)e.ky(10)
e.dr(new B.cs("stream\n"))
e.dr(x)
e.dr(new B.cs("\nendstream"))}}
A.eD.prototype={
hY(d,e,f){e.dr(new B.cs(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.eD)return this.a===e.a&&this.b===e.b
return!1},
gv(d){return C.d.gv(this.a)+C.d.gv(this.b)}}
A.e6.prototype={
hY(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.dr(new B.cs(s))
return}u=B.a([],y.t)
for(s=new B.cs(s),r=y.V,s=new B.bA(s,s.gC(0),r.i("bA<bz.E>")),r=r.i("bz.E");s.n();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
C.c.O(u,new B.cs(C.e.hZ(C.d.lq(v,16),2,"0")))}else u.push(v)}e.dr(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.e6)return this.a===e.a
return!1},
gv(d){return C.e.gv(this.a)}}
A.fM.prototype={
hY(d,e,f){A.bjV(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.fM)return this.a===e.a
return!1},
gv(d){return C.b.gv(this.a)}}
A.jL.prototype={
hY(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.ek(1)
v=e.a
u=e.b++
v.$flags&2&&B.F(v)
v[u]=32}A.bjV(e,x[w])}},
mb(d,e){return this.hY(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.jL)return this.a===e.a
return!1},
gv(d){return B.fN(this.a)}}
A.a2n.prototype={
L(){return"PdfVersion."+this.b}}
A.a2k.prototype={}
A.er.prototype={
aU9(d){var x=d.b
d.dr(new B.cs(""+this.a+" "+this.b+" obj\n"))
this.CM(d)
d.dr(new B.cs("endobj\n"))
return x},
CM(d){this.c.hY(this,d,null)
d.ky(10)}}
A.adf.prototype={}
A.Ch.prototype={
ek(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
C.u.pG(w,0,v)
this.a=w},
ky(d){var x,w
this.ek(1)
x=this.a
w=this.b++
x.$flags&2&&B.F(x)
x[w]=d},
dr(d){var x=this,w=J.bg(d)
x.ek(w.gC(d))
C.u.pG(x.a,x.b,d)
x.b=x.b+w.gC(d)},
aUP(d){var x,w,v,u,t,s=this
if(d.length===0)s.ky(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.cs("% "+u+"\n")
s.ek(t.gC(0))
C.u.pG(s.a,s.b,t)
s.b=s.b+t.gC(0)}}}}
A.a2l.prototype={
L(){return"PdfStringFormat."+this.b}}
A.tA.prototype={
aFT(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.ek(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ek(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=110
break
case 13:d.ek(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ek(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=114
break
case 9:d.ek(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ek(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=116
break
case 8:d.ek(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ek(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=98
break
case 12:d.ek(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ek(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=102
break
case 40:d.ek(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ek(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=40
break
case 41:d.ek(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ek(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=41
break
case 92:d.ek(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ek(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=92
break
default:d.ek(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=v}}},
a4o(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.ky(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.ek(1)
t=d.a
s=d.b++
t.$flags&2&&B.F(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.ek(1)
t=d.a
s=d.b++
t.$flags&2&&B.F(t)
t[s]=u}d.ky(62)
break
case 1:d.ky(40)
this.aFT(d,e)
d.ky(41)
break}},
hY(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a4o(e,x.a)
x.a4o(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.tA)return this.a===e.a
return!1},
gv(d){return B.fN(this.a)}}
A.KV.prototype={
L(){return"PdfCrossRefEntryType."+this.b}}
A.lk.prototype={
ats(d,e,f){var x,w,v={}
v.a=e
x=new A.aAl(v,d)
w=f[0]
x.$2(w,this.e===D.mT?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.lk)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gv(d){return this.c}}
A.a2o.prototype={
a8h(d,e,f){var x,w,v,u,t,s
d.dr(new B.cs(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.u)(f),++w){v=f[w]
u=C.e.hZ(C.d.k(v.c),10,"0")
t=C.e.hZ(C.d.k(v.b),5,"0")
s=v.e===D.mT?" n ":" f "
s=new B.cs(u+" "+t+s)
d.ek(s.gC(0))
C.u.pG(d.a,d.b,s)
d.b=d.b+s.gC(0)
d.ek(1)
s=d.a
t=d.b++
s.$flags&2&&B.F(s)
s[t]=10}},
hY(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.dr(new B.cs("%PDF-"+B.o(x)+"\n"))
e.dr(D.ch2)
e.aUP("https://github.com/DavBfr/dart_pdf")
w=B.a([],y.d)
for(v=n.b,v=B.cg(v,v.r,B.m(v).c),u=v.$ti.c;v.n();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.cs(""+r+" "+q+" obj\n")
e.ek(p.gC(0))
C.u.pG(e.a,e.b,p)
e.b=e.b+p.gC(0)
t.CM(e)
t=new B.cs("endobj\n")
e.ek(t.gC(0))
C.u.pG(e.a,e.b,t)
e.b=e.b+t.gC(0)
w.push(new A.lk(s,D.mT,r,q))}n.a.a.m(0,"/Root",new A.eD(d.a,d.b))
switch(m){case 0:o=n.aEp(d,e,w)
break
case 1:o=n.aEo(d,e,w)
break
default:o=null}e.dr(new B.cs("startxref\n"+B.o(o)+"\n%%EOF\n"))},
mb(d,e){return this.hY(d,e,null)},
aEp(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
C.c.ec(f,new A.aAk())
x=Math.max(o.c,C.c.gag(f).a+1)
w=B.a([],y.d)
w.push(D.k9X)
v=e.b
e.dr(new B.cs("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.u)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a8h(e,t,w)
C.c.W(w)
t=p}w.push(q)}o.a8h(e,t,w)
e.dr(new B.cs("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.fM(x))
u.hY(d,e,null)
e.ky(10)
return v},
aEo(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
C.c.ec(f,new A.aAi())
x=Math.max(this.c,C.c.gag(f).a+1)
w=x+1
f.push(new A.lk(i,D.mT,x,0))
v=this.a.a
v.m(0,"/Type",D.k9L)
v.m(0,"/Size",new A.fM(w))
u=y.t
t=B.a([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.u)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.bbZ(t))
n=B.a([1,Math.max(1,C.d.b1(C.d.gaLJ(i)+7,8)),1],u)
v.m(0,"/W",A.bbZ(n))
m=C.c.fW(n,new A.aAj())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.u)(f),++p)k=f[p].ats(l,k,n)
j=e.b
new A.er(x,0,A.bjS(!0,J.dm(C.b4.gaH(l)),!1,!1,v),d.d,B.a([],y.s),null,null,0,y.cK).aU9(e)
return j}}
A.adh.prototype={}
A.a2d.prototype={
r5(){var x,w,v
this.DF()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aXw())}}
A.a2m.prototype={
L(){return"PdfTextRenderingMode."+this.b}}
A.EX.prototype={}
A.a2e.prototype={
aMi(){this.e.dr(new B.cs("W n "))},
ah6(){var x=this.c
if(!x.gZ(0)){this.e.dr(new B.cs("Q "))
this.b=x.kz(0)}},
Xy(){var x,w
this.e.dr(new B.cs("q "))
x=this.b
x===$&&B.b()
w=new B.bI(new Float64Array(16))
w.c4(x.a)
this.c.hM(new A.EX(w))},
aOJ(d,e,f,g,h){var x=this.d,w=x.abO$,v="/I"+d.a
if(!w.am(v))w.m(0,v,d)
w=this.e
w.dr(new B.cs("q "))
switch(d.y2.a){case 0:new A.jL(B.a([g,0,0,h,e,f],y.n)).mb(x,w)
break
case 1:new A.jL(B.a([-g,0,0,h,g+e,f],y.n)).mb(x,w)
break
case 2:new A.jL(B.a([-g,0,0,-h,g+e,h+f],y.n)).mb(x,w)
break
case 3:new A.jL(B.a([g,0,0,-h,e,h+f],y.n)).mb(x,w)
break
case 4:new A.jL(B.a([0,-h,-g,0,g+e,h+f],y.n)).mb(x,w)
break
case 5:new A.jL(B.a([0,-h,g,0,e,h+f],y.n)).mb(x,w)
break
case 6:new A.jL(B.a([0,h,g,0,e,f],y.n)).mb(x,w)
break
case 7:new A.jL(B.a([0,h,-g,0,g+e,f],y.n)).mb(x,w)
break}w.dr(new B.cs(" cm "+v+" Do Q "))
x.SJ$=!0},
aOK(d,e,f,g){var x=this.e
new A.jL(B.a([d,e,f,g],y.h)).mb(this.d,x)
x.dr(new B.cs(" re "))}}
A.a2a.prototype={
r5(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.DF()
x=i.c.a
x.m(0,"/Version",new A.e6("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.eD(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.eD(w.a,w.b))
x.m(0,"/PageMode",new A.e6(D.jMH[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.b()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.u)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].ga8B().gaWV()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.KW(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.cu
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.fM((C.b.T((u==null?D.k9R:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a29(null,y.K)
x.m(0,"/Fields",u)}y.k.a(u)
s=y.K
q=A.KW(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.u)(v),++t){m=v[t]
m.ga8B()
l=m.ga8B()
k=B.ak([l.gI9().gJe(),l.gI9().aV4()],o,s)
n.O(0,k)
j=m.aV4()
if(!C.c.p(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.wY(B.ak(["/Font",q],o,w),w))}}}
A.aAg.prototype={}
A.a2f.prototype={
L(){return"PdfImageOrientation."+this.b}}
A.KY.prototype={
gd7(){return this.y2.a>=4?this.y1:this.x1},
gbe(){return this.y2.a<4?this.y1:this.x1},
CM(d){this.anh(d)
return}}
A.a2g.prototype={}
A.fo.prototype={
r5(){},
k(d){return B.x(this).k(0)+" "+this.c.k(0)}}
A.Cg.prototype={
CM(d){var x=this,w=x.cx
w=A.bjS(!0,C.u.dD(w.a,0,w.b),!0,x.cy,x.c.a)
w.hY(x,d,null)
d.ky(10)}}
A.a2j.prototype={
L(){return"PdfPageRotation."+this.b}}
A.KZ.prototype={
r5(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.ap4()
x=q.x.d
x===$&&B.b()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.eD(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.bbZ(B.a([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.u)(x),++t){s=x[t]
if(!u.h(0,s).d.SJ$)s.y=!1}v=B.a0(x).i("aw<1>")
x=B.R(new B.aw(x,new A.aAh(),v),v.i("n.E"))
r=A.bjR(x)
if(w.am(p)){x=w.h(0,p)
x.toString
if(x instanceof A.kA)C.c.u3(r.a,0,new B.d_(x.a,y.ci))
else if(x instanceof A.eD)C.c.hV(r.a,0,x)}r.ai7()
x=r.a
v=x.length
if(v===1)w.m(0,p,C.c.ga2(x))
else if(v!==0)w.m(0,p,r)}}
A.QA.prototype={
r5(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.DF()
x=y.K
w=A.KW(p,x)
if(q.SJ$)w.a.m(0,"/ProcSet",A.a29(D.hKF,y.bm))
v=q.aPh$
if(v.a!==0)w.a.m(0,"/Font",A.aA8(v))
v=q.aPi$
if(v.a!==0)w.a.m(0,"/Shading",A.aA8(v))
v=q.aPj$
if(v.a!==0)w.a.m(0,"/Pattern",A.aA8(v))
v=q.abO$
if(v.a!==0)w.a.m(0,"/XObject",A.aA8(v))
v=q.x
if(v.y!=null&&!q.c.a.am("/Group")){q.c.a.m(0,"/Group",A.wY(B.ak(["/Type",D.k9K,"/S",D.k9Q,"/CS",D.Ir,"/I",new A.wX(!1),"/K",new A.wX(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.a([],y.O)
x=A.KW(p,x)
t=v.b++
s=v.e
s===$&&B.b()
s=new A.a2d(u,v,t,0,x,s,B.a([],y.s),p,p,0)
v.c.E(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.eD(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.am(o)){r=x.h(0,o)
if(r instanceof A.cy){r.bP(w)
return}}x.m(0,o,w)}}}
A.a2h.prototype={
r5(){var x,w
this.DF()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.bjR(x))
w.m(0,"/Count",new A.fM(x.length))}}
A.Ci.prototype={
aqX(d,e,f){this.c.a.m(0,"/Subtype",new A.e6(e))}}
A.L_.prototype={
k(d){var x=this
return B.x(x).k(0)+" "+B.o(x.a)+"x"+B.o(x.b)+" margins:"+B.o(x.e)+", "+B.o(x.c)+", "+B.o(x.f)+", "+B.o(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.L_))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gv(d){return C.e.gv(this.k(0))}}
A.hb.prototype={
k(d){return"PdfPoint("+B.o(this.a)+", "+B.o(this.b)+")"}}
A.bc0.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.L0.prototype={
k(d){var x=this
return"PdfRect("+B.o(x.a)+", "+B.o(x.b)+", "+B.o(x.c)+", "+B.o(x.d)+")"},
av(d,e){var x=this
return new A.L0(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.Va.prototype={
L(){return"BoxFit."+this.b}}
A.aon.prototype={
lw(){var x=0,w=B.B(y.D),v,u=this
var $async$lw=B.C(function(d,e){if(d===1)return B.y(e,w)
for(;;)switch(x){case 0:x=3
return B.v(u.FA(!1),$async$lw)
case 3:x=4
return B.v(u.a.L6(!1),$async$lw)
case 4:v=e
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$lw,w)},
FA(d){return this.aFM(!1)},
aFM(a7){var x=0,w=B.B(y.o),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$FA=B.C(function(a8,a9){if(a8===1)return B.y(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.v,p=y.B,o=y.bv,n=y.e,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.ao($.az,m)
j.a=8
j.c=null
x=7
return B.v(j,$async$FA)
case 7:j=k.c
i=A.bzQ(j.x,!1,null)
h=i.cx
g=new A.a2e(new B.ww(B.b9(B.bj_(null),null,!1,o),n),j,h)
g.b=new A.EX(B.dG())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.cs("0 Tr ")
h.ek(j.gC(0))
C.u.pG(h.a,h.b,j)
h.b=h.b+j.gC(0)
j=k.a
f=j.gaes()
h=j.gJd()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.V9(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.V9(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.bll(null,D.QB,D.khM,null,D.khJ,1,null,new A.vZ(D.O1),new A.vZ(D.O2),D.fZC,new A.vZ(D.O3),new A.vZ(D.O0),12,D.VG,D.VI,1,!1,0,0,D.k9W,1).aNS(null,null,null,null,null,null)
a2=a1.w
a1.aad(5)
a1.aad(5)
a1.tr(a2*2)
a1.tr(a2*1.5)
a1.tr(a2*1.4)
a1.tr(a2*1.3)
a1.tr(a2*1.2)
a1.tr(a2*1.1)
h=a2*0.8
a1.aNC(h,D.he)
a1.tr(h)
a3=new A.a5v()
e.toString
h=B.eW(null,null,null,q,p)
d=B.a([a3],s)
a4=new A.Ao(e,g,h,r,new A.aUM()).aRc(d)
a5=k.b.$1(a4)
a6=k.aS1(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.L_(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gJd()}k.aZ(a5,a4)
case 5:u.length===t||(0,B.u)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.z(null,w)}})
return B.A($async$FA,w)}}
A.hK.prototype={
L(){return"Type1Fonts."+this.b}}
A.vZ.prototype={
k(d){var x=D.k5s.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.V9.prototype={
k(d){return"BoxConstraint <0, "+B.o(this.b)+"> <0, "+B.o(this.d)+">"}}
A.aoM.prototype={
gen(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+C.b.ar(u,1)+")"
return"EdgeInsets("+C.b.ar(u,1)+", "+C.b.ar(v.b,1)+", "+C.b.ar(x,1)+", "+C.b.ar(v.d,1)+")"}}
A.I0.prototype={
Y(d,e){var x=this
return new A.I0(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.akv.prototype={}
A.aku.prototype={
k(d){return A.buA(0,0)}}
A.YS.prototype={}
A.IR.prototype={
JC(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.aoD(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.b()
u=new B.bI(new Float64Array(16))
u.c4(v.a)
v=x.a
t=x.b
s=new B.cd(new Float64Array(3))
s.eK(v,t,0)
r=u.jS(s)
s=t+x.d
q=new B.cd(new Float64Array(3))
q.eK(v,s,0)
p=u.jS(q)
x=v+x.c
v=new B.cd(new Float64Array(3))
v.eK(x,t,0)
o=u.jS(v)
v=new B.cd(new Float64Array(3))
v.eK(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.jS(v).a
q=y.n
n=B.a([s[0],x[0],t[0],v[0]],q)
m=B.a([s[1],x[1],t[1],v[1]],q)
C.c.fW(n,D.u_)
C.c.fW(m,D.u_)
C.c.fW(n,C.fN)
C.c.fW(m,C.fN)
q=a2.b
x=q.e
v=a3.d
B.vQ(v)
l=x.a.get(v)
if(l==null){l=B.r(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,C.r9)
if(x==null){x=q.aLU(a3,null,null)
l.m(0,C.r9,x)}v=a2.a
t=v.c
s=v.d
q=x.gd7()
k=x.gbe()
j=A.boD(a2.c,new A.hb(q/1,k/1),new A.hb(t,s))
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
w.Xy()
w.aOK(s,v,f,t)
w.aMi()
w.aOJ(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gd7()*a0,x.gbe()*a1)
w.ah6()}}
A.atT.prototype={
gd7(){return this.d.a>=4?this.c:this.b},
gbe(){return this.d.a<4?this.c:this.b}}
A.atS.prototype={
aLU(d,e,f){if(f==null||f>=this.f.gd7())return A.bjU(d.d,this.f)
return A.bjU(d.d,A.boQ(this.f,null,null,D.dz,!1,null,f))}}
A.aCk.prototype={}
A.Cc.prototype={
L(){return"PageOrientation."+this.b}}
A.a1Y.prototype={
gph(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gVb(){var x=this.a.gaes()
return x},
aS1(d,e,f){var x,w,v,u,t,s,r=this,q=r.gVb()
q.toString
x=f.b
w=x<1/0?x:A.bgJ(d.b.gd7(),0,x)
x=f.d
v=x<1/0?x:A.bgJ(d.b.gbe(),0,x)
x=d.b
x=A.boD(d.c,new A.hb(x.gd7(),x.gbe()),new A.hb(w,v)).b
u=x.a
x=x.b
d.a=new A.L0(0,0,u,x)
t=r.gph().a===1/0?u+q.a+q.c:r.gph().a
s=r.gph().b===1/0?x+q.b+q.d:r.gph().b
d.a=new A.L0(q.a,s-x-q.b,u,x)
return new A.hb(t,s)},
aZ(d,e){var x,w,v,u,t=this,s=t.gVb()
s.toString
t.gph()
s.gen()
t.gph()
if(t.a.gJd()){s=t.gVb()
s.toString
x=e.b
x.Xy()
w=B.dG()
w.xA(-1.5707963267948966)
v=s.b
w.dG(-t.gph().b-s.a+v,-t.gph().b+t.gph().a+v-s.c,0,1)
u=w.a
s=x.e
new A.jL(B.a([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).mb(x.d,s)
s.dr(new B.cs(" cm "))
s=x.b
s===$&&B.b()
s.a.ey(w)
d.JC(e)
x.ah6()}else d.JC(e)}}
A.azU.prototype={
gJd(){var x,w=this.b
if(w===D.k9o){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===D.k9p){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
gaes(){var x=this.c
if(this.gJd())return new A.I0(x.d,x.a,x.b,x.c)
else return x}}
A.Ir.prototype={
L(){return"FontWeight."+this.b}}
A.Iq.prototype={
L(){return"FontStyle."+this.b}}
A.a5f.prototype={
L(){return"TextDecorationStyle."+this.b}}
A.a5e.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a5e))return!1
return this.a===e.a},
gv(d){return C.d.gv(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.a([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+C.c.bb(x,", ")+"])"}}
A.aJE.prototype={
Hk(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gI9(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.bll(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aNS(d,e,f,g,h,i){var x=null
return this.Hk(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
aad(d){var x=null
return this.Hk(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
tr(d){var x=null
return this.Hk(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aNC(d,e){var x=null
return this.Hk(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gI9(){var x,w=this
if(w.x!==D.he)if(w.y!==D.hd){x=w.c
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.e
if(x==null)x=w.c
if(x==null)x=w.d
return x==null?w.f:x}else if(w.y!==D.hd){x=w.d
if(x==null)x=w.c
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.f
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.c:x}},
k(d){var x=this
return"TextStyle(color:"+x.b.k(0)+" font:"+B.o(x.gI9())+" size:"+B.o(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.o(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.o(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a5v.prototype={}
A.aUM.prototype={}
A.Ao.prototype={
aRc(d){var x,w,v,u=this,t=B.eW(null,null,null,y.v,y.B)
t.O(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.u)(d),++w){v=d[w]
t.m(0,B.x(v),v)}x=u.e
return new A.Ao(u.a,u.b,t,u.d,x)}}
A.Bp.prototype={}
A.a63.prototype={
JC(d){}}
var z=a.updateTypes(["q(iw)","~(f,pn)","q(fo<c6>)","k(lk,lk)","H<k>(H<k>{level:k?,windowBits:k})","~(k,Bg)","iw(iw,iw)","IR(Ao)","eR(eR,er<c6>)","eD(er<c6>)","fM(aP)","bR<f,eD>(f,er<c6>)"])
A.atI.prototype={
$2(d,e){var x=A.bil(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.atJ.prototype={
$2(d,e){var x=e.dg()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.atK.prototype={
$2(d,e){var x=A.bil(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.b8P.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.KN(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.KG(d)/t:s,n=o-v.e
p=p?u.KB(d)/t:s
x=p-v.f
u=q>=4?u.uH(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:272}
A.au3.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:905}
A.au2.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:906}
A.b7O.prototype={
$1(d){return A.boM(d,this.a.a)},
$S:z+0}
A.b8b.prototype={
$1(d){var x=this.a
return d.gd7()!==x.gd7()||d.gbe()!==x.gbe()},
$S:z+0}
A.b8r.prototype={
$2(d,e){return e.gd7()*e.gbe()>d.gd7()*d.gbe()?e:d},
$S:z+6}
A.b9A.prototype={
$1(d){return d.gBn()},
$S:z+0}
A.aV_.prototype={
$0(){return this.a.x=!0},
$S:0}
A.aV0.prototype={
$0(){return this.a.x=!1},
$S:0}
A.aV1.prototype={
$0(){var x=this.a
return x.x?null:x.vI(this.b)},
$S:0}
A.b8O.prototype={
$1(d){return new A.IR(this.a,D.PF)},
$S:z+7}
A.b8p.prototype={
$2(d,e){return B.MD(B.byZ(new B.uf(B.bgq(C.b0),new B.ed(new A.b8q(d,e),null),null)),D.kgN)},
$S:907}
A.b8q.prototype={
$1(d){var x=null,w=B.P(d).ax,v=w.p2
w=v==null?w.k2:v
return B.hz(!1,C.a9,!0,x,B.hw(new B.aY(C.l3,new A.V5(this.a,this.b,x),x),!0,x),C.q,w,0,x,x,x,x,x,C.c0)},
$S:908}
A.aOC.prototype={
$1(d){return B.ek(d.eV().E(0,B.z8(this.a.c)),$.ay)},
$S:149}
A.alK.prototype={
$0(){var x=null
return B.bv(B.bK(x,x,C.q,this.a,x,x,x,0.8,x,x,x,x,x),1)},
$S:312}
A.alJ.prototype={
$2(d,e){return B.pI(this.a.d,B.b8(d,null,y.m).w.Ax(new B.M(e.b,e.d)))},
$S:297}
A.alG.prototype={
$1(d){var x=""+d
return this.a?B.bo(x):x},
$S:313}
A.alH.prototype={
$1(d){return C.c.ko(this.a.b,new A.alI(d)).b},
$S:909}
A.alI.prototype={
$1(d){return d.a===this.a},
$S:45}
A.alE.prototype={
$1(d){var x=null,w=this.a.bf(0.3),v=this.b.b.h(0,600)
v.toString
return B.bK(x,B.bd(B.a([B.bv(B.T(d.a,x,x,x,x,B.an(v,13,C.i,1.4,x),x,x,x),4),B.bv(B.T(d.b,x,x,x,x,B.an(this.c,15,C.F,1.4,x),x,x,x),5)],y.p),C.P,C.j,C.k,0),C.q,x,x,new B.bZ(x,x,new B.cO(C.l,C.l,new B.aT(w,0.8,C.y,-1),C.l),x,x,x,C.a_),x,x,x,C.dy,x,x,x)},
$S:910}
A.alF.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e.b>=560,j=C.d.dT(4),i=y.p
if(k){x=B.a([],i)
for(w=m.b,v=B.a0(w).c,u=B.f2(w,0,B.ji(j,"count",y.S),v),t=u.$ti,u=new B.bA(u,u.gC(0),t.i("bA<aA.E>")),s=m.c,t=t.i("aA.E");u.n();){r=u.d
x.push(s.$1(r==null?t.a(r):r))}x=B.bv(B.aS(x,C.p,C.j,C.k),1)
u=B.a([],i)
for(w=B.f2(w,j,l,v),v=w.$ti,w=new B.bA(w,w.gC(0),v.i("bA<aA.E>")),v=v.i("aA.E");w.n();){r=w.d
u.push(s.$1(r==null?v.a(r):r))}q=B.bd(B.a([x,C.rI,B.bv(B.aS(u,C.p,C.j,C.k),1)],i),C.P,C.j,C.k,0)}else{x=B.a([],i)
for(w=m.b,v=m.c,p=0;p<8;++p)x.push(v.$1(w[p]))
q=B.aS(x,C.p,C.j,C.k)}x=k?360:300
w=k?360:300
v=m.e
u=m.f.b
v=m.d.eB($.ak7(),y.q)===C.f3?new B.MN(v,u,!1,l):new B.Kr(v,u,!1,l)
u=m.r
t=B.T("\u0965 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0965",l,l,l,l,B.cA(17,1.35,u),C.bl,l,l)
s=m.w
o=B.T(s.gGV(),l,l,l,l,B.cA(21,1.3,u),C.bl,l,l)
n=m.a.e.b
s=n.length===0?s.grg():n
return B.qh(new B.cS(new B.a9(0,1/0,e.d,1/0),B.aS(B.a([B.aS(B.a([t,C.ax,o,B.T(s,l,l,l,l,B.cA(30,1.25,m.x),C.bl,l,l)],i),C.p,C.j,C.k),new B.aY(D.UK,B.cf(new B.cS(new B.a9(0,x,0,w),v,l),l,l),l),B.aS(B.a([B.bK(l,l,C.q,u,l,l,l,1.2,l,l,l,l,l),q,C.Z,B.T("\u0965 \u0936\u0941\u092d\u092e\u094d \u0965",l,l,l,l,B.an(u,15,C.F,1.4,l),C.bl,l,l)],i),C.aQ,C.j,C.k)],i),C.aQ,C.dJ,C.k),l),l,l,C.a5)},
$S:294}
A.aAe.prototype={
$2(d,e){return d},
$S:z+8}
A.aAd.prototype={
$1(d){return d.y},
$S:z+2}
A.aAf.prototype={
$0(){var x=0,w=B.B(y.D),v,u=this,t
var $async$$0=B.C(function(d,e){if(d===1)return B.y(e,w)
for(;;)switch(x){case 0:t=new A.Ch(new Uint8Array(65536))
x=3
return B.v(u.a.Qv(t,u.b),$async$$0)
case 3:v=C.u.dD(t.a,0,t.b)
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$$0,w)},
$S:911}
A.aA7.prototype={
$1(d){return new A.eD(d.a,d.b)},
$S:z+9}
A.aA6.prototype={
$1(d){return new A.fM(d)},
$S:z+10}
A.aA9.prototype={
$2(d,e){return new B.bR(d,new A.eD(e.a,e.b),y.Z)},
$S:z+11}
A.aAa.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:912}
A.aAb.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.dr(B.b9(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.dr(new B.cs(d))
if(v.a!=null)if(e instanceof A.cy||e instanceof A.kA)u.ky(10)
else u.dr(B.b9(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.fM))if(!(e instanceof A.wX))x=e instanceof A.eD
if(x)u.ky(32)}e.hY(w.d,u,v.a)
if(v.a!=null)u.ky(10)},
$S(){return B.m(this.b).i("~(f,cy.T)")}}
A.aAl.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=C.d.Dq(e,(d-u-1)*8)
v&2&&B.F(x,9)
x.setUint8(t,s&255);++w.a}},
$S:913}
A.aAk.prototype={
$2(d,e){return C.d.bT(d.a,e.a)},
$S:z+3}
A.aAi.prototype={
$2(d,e){return C.d.bT(d.a,e.a)},
$S:z+3}
A.aAj.prototype={
$2(d,e){return d+e},
$S:72}
A.aAh.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.fo.prototype
x.DF=x.r5
x=A.Cg.prototype
x.anh=x.CM
x=A.QA.prototype
x.ap4=x.r5
x=A.a63.prototype
x.aoD=x.JC})();(function installTearOffs(){var x=a.installInstanceTearOff
x(A.a80.prototype,"gaOT",0,1,null,["$3$level$windowBits","$1"],["abC","oU"],4,0,0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.D,[A.aLk,A.anX,A.lH,A.aS0,A.b09,A.a80,A.aud,A.azi,A.ee,A.wi,A.YL,A.pn,A.Bg,A.aUu,A.akx,A.a__,A.a2b,A.aAc,A.c6,A.a2c,A.a2k,A.adf,A.Ch,A.EX,A.a2e,A.aAg,A.L_,A.hb,A.bc0,A.L0,A.aon,A.vZ,A.V9,A.aoM,A.akv,A.YS,A.a63,A.atT,A.a1Y,A.azU,A.a5e,A.aJE,A.Bp,A.aUM,A.Ao])
u(A.b2Z,A.aLk)
v(B.Es,[A.yv,A.GN,A.m5,A.i1,A.B0,A.po,A.Z5,A.Bv,A.YW,A.a2i,A.a2n,A.a2l,A.KV,A.a2m,A.a2f,A.a2j,A.Va,A.hK,A.Cc,A.Ir,A.Iq,A.a5f])
u(A.auc,A.aud)
u(A.azh,A.azi)
v(B.n,[A.A5,A.A6,A.A7,A.A8,A.A9,A.Aa,A.Ac,A.Ad,A.Ae,A.Af,A.Ag,A.vv,A.iw,A.i6,A.wZ,A.x_,A.x0,A.x1,A.x2,A.x3,A.x4,A.x5,A.x6,A.x7,A.x8,A.x9,A.f_])
v(A.vv,[A.an4,A.VP])
u(A.Ib,A.wi)
v(B.rw,[A.atI,A.atJ,A.atK,A.b8r,A.b8p,A.alJ,A.alF,A.aAe,A.aA9,A.aAa,A.aAb,A.aAl,A.aAk,A.aAi,A.aAj])
v(B.kb,[A.b8P,A.au3,A.au2,A.b7O,A.b8b,A.b9A,A.b8O,A.b8q,A.aOC,A.alG,A.alH,A.alI,A.alE,A.aAd,A.aA7,A.aA6,A.aAh])
v(A.i6,[A.IV,A.IW,A.IX,A.IY,A.IZ,A.J_,A.Bi,A.Bj,A.Bk,A.J0,A.Bl,A.pp])
u(A.tz,B.An)
u(A.adg,B.vA)
v(B.rv,[A.aV_,A.aV0,A.aV1,A.alK,A.aAf])
v(B.af,[A.aa0,A.V5,A.a_E])
u(A.V4,B.hX)
u(A.abf,B.Au)
v(A.c6,[A.kA,A.wX,A.cy,A.eD,A.e6,A.fM,A.jL,A.tA,A.adh])
u(A.UJ,B.cu)
u(A.KX,A.cy)
u(A.er,A.adf)
u(A.lk,A.eD)
u(A.a2o,A.adh)
u(A.fo,A.er)
v(A.fo,[A.a2d,A.a2a,A.Cg,A.a2g,A.QA,A.a2h])
u(A.Ci,A.Cg)
u(A.KY,A.Ci)
u(A.KZ,A.QA)
u(A.I0,A.aoM)
u(A.aku,A.akv)
u(A.IR,A.a63)
u(A.atS,A.atT)
u(A.aCk,A.atS)
u(A.a5v,A.Bp)
x(A.adf,A.a2c)
x(A.adh,A.a2c)
w(A.QA,A.aAg)})()
B.Fv(b.typeUniverse,JSON.parse('{"yv":{"O":[]},"GN":{"O":[]},"m5":{"O":[]},"A5":{"ca":[],"n":["aP"],"n.E":"aP"},"A6":{"ca":[],"n":["aP"],"n.E":"aP"},"A7":{"ca":[],"n":["aP"],"n.E":"aP"},"A8":{"ca":[],"n":["aP"],"n.E":"aP"},"A9":{"ca":[],"n":["aP"],"n.E":"aP"},"Aa":{"ca":[],"n":["aP"],"n.E":"aP"},"Ac":{"ca":[],"n":["aP"],"n.E":"aP"},"Ad":{"ca":[],"n":["aP"],"n.E":"aP"},"Ae":{"ca":[],"n":["aP"],"n.E":"aP"},"Af":{"ca":[],"n":["aP"],"n.E":"aP"},"Ag":{"ca":[],"n":["aP"],"n.E":"aP"},"vv":{"ca":[],"n":["aP"],"n.E":"aP"},"an4":{"ca":[],"n":["aP"],"n.E":"aP"},"VP":{"ca":[],"n":["aP"],"n.E":"aP"},"i1":{"O":[]},"B0":{"O":[]},"po":{"O":[]},"iw":{"n":["c8"],"n.E":"c8"},"Z5":{"O":[]},"i6":{"n":["c8"]},"IV":{"i6":[],"n":["c8"],"n.E":"c8"},"IW":{"i6":[],"n":["c8"],"n.E":"c8"},"IX":{"i6":[],"n":["c8"],"n.E":"c8"},"IY":{"i6":[],"n":["c8"],"n.E":"c8"},"IZ":{"i6":[],"n":["c8"],"n.E":"c8"},"J_":{"i6":[],"n":["c8"],"n.E":"c8"},"Bi":{"i6":[],"n":["c8"],"n.E":"c8"},"Bj":{"i6":[],"n":["c8"],"n.E":"c8"},"Bk":{"i6":[],"n":["c8"],"n.E":"c8"},"J0":{"i6":[],"n":["c8"],"n.E":"c8"},"Bl":{"i6":[],"n":["c8"],"n.E":"c8"},"pp":{"i6":[],"n":["c8"],"n.E":"c8"},"Bv":{"O":[]},"wZ":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x_":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x0":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x1":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x2":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x3":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x4":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x5":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x6":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x7":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x8":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"x9":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"f_":{"c8":[],"ca":[],"n":["aP"],"n.E":"aP"},"YW":{"O":[]},"a__":{"bO":[]},"tz":{"W":[],"c":[]},"adg":{"a1":["tz"]},"aa0":{"af":[],"c":[]},"V5":{"af":[],"c":[]},"V4":{"hX":[],"W":[],"c":[]},"a_E":{"af":[],"c":[]},"abf":{"ah":[]},"a2i":{"O":[]},"kA":{"c6":[]},"UJ":{"cu":["eR","eR"],"cu.S":"eR","cu.T":"eR"},"wX":{"c6":[]},"cy":{"c6":[],"cy.T":"1"},"KX":{"cy":["c6"],"c6":[],"cy.T":"c6"},"eD":{"c6":[]},"e6":{"c6":[]},"fM":{"c6":[]},"jL":{"c6":[]},"a2n":{"O":[]},"tA":{"c6":[]},"a2l":{"O":[]},"lk":{"eD":[],"c6":[]},"KV":{"O":[]},"a2o":{"c6":[]},"a2d":{"fo":["cy<c6>"],"er":["cy<c6>"]},"a2m":{"O":[]},"a2a":{"fo":["cy<c6>"],"er":["cy<c6>"]},"KY":{"Ci":[],"fo":["cy<c6>"],"er":["cy<c6>"]},"a2f":{"O":[]},"a2g":{"fo":["cy<c6>"],"er":["cy<c6>"]},"fo":{"er":["1"]},"Cg":{"fo":["cy<c6>"],"er":["cy<c6>"]},"KZ":{"fo":["cy<c6>"],"er":["cy<c6>"]},"a2j":{"O":[]},"a2h":{"fo":["cy<c6>"],"er":["cy<c6>"]},"Ci":{"fo":["cy<c6>"],"er":["cy<c6>"]},"Va":{"O":[]},"hK":{"O":[]},"Cc":{"O":[]},"Ir":{"O":[]},"Iq":{"O":[]},"a5f":{"O":[]},"a5v":{"Bp":[]},"c8":{"ca":[],"n":["aP"]},"bzK":{"fo":["cy<c6>"],"er":["cy<c6>"]},"bzM":{"fo":["cy<c6>"],"er":["cy<c6>"]},"bzS":{"fo":["cy<c6>"],"er":["cy<c6>"]},"bzU":{"fo":["cy<c6>"],"er":["cy<c6>"]}}'))
var y=(function rtii(){var x=B.a8
return{x:x("hR"),J:x("iq"),F:x("dL<ch?>"),q:x("eT"),V:x("cs"),G:x("ca"),U:x("br<i1,k>"),Q:x("fE<a1<W>>"),P:x("pn"),r:x("Bg"),I:x("i6"),W:x("pp"),B:x("Bp"),g:x("t<iw>"),T:x("t<Bp>"),w:x("t<a1Y>"),R:x("t<bzK>"),O:x("t<bOE>"),Y:x("t<fo<c6>>"),f:x("t<KZ>"),E:x("t<tA>"),d:x("t<lk>"),C:x("t<c8>"),X:x("t<+(f,f)>"),_:x("t<q7>"),s:x("t<f>"),p:x("t<c>"),n:x("t<p>"),t:x("t<k>"),h:x("t<aP>"),c:x("bH<a1<W>>"),e:x("ww<EX>"),L:x("H<k>"),Z:x("bR<f,eD>"),m:x("j_"),i:x("bh"),j:x("ky"),k:x("kA<c6>"),K:x("c6"),cu:x("cy<c6>"),u:x("bzM"),bS:x("a2e"),az:x("KY"),z:x("eD"),bm:x("e6"),ac:x("fM"),a:x("er<c6>"),cK:x("er<KX>"),M:x("fo<c6>"),cC:x("bzS"),b0:x("bzU"),aI:x("tA"),aY:x("Ci"),bq:x("+(k?,k?)"),A:x("q7"),N:x("f"),v:x("iF"),D:x("eR"),ci:x("d_<eD>"),l:x("c"),d4:x("ao<~>"),cB:x("Fh"),y:x("q"),S:x("k"),H:x("hR?"),b:x("fM?"),bv:x("EX?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.PF=new A.Va(0,"fill")
D.tZ=new A.GN(0,"littleEndian")
D.ok=new A.GN(1,"bigEndian")
D.u_=new B.iX(B.bpy(),B.a8("iX<p>"))
D.krQ=new A.aku()
D.QB=new A.a2b()
D.QW=new A.a80()
D.oq=new A.m5(0,"rgba")
D.uo=new A.m5(1,"bgra")
D.up=new A.m5(2,"abgr")
D.uq=new A.m5(3,"argb")
D.or=new A.m5(4,"rgb")
D.ur=new A.m5(5,"bgr")
D.us=new A.m5(6,"grayAlpha")
D.ut=new A.m5(7,"red")
D.UD=new A.I0(0,0,0,0)
D.UK=new B.ai(0,16,0,16)
D.UU=new B.ai(12,8,12,0)
D.UV=new B.ai(14,14,14,10)
D.V2=new B.ai(16,16,16,96)
D.It=new A.hb(0,0)
D.Vw=new A.YS(D.It,D.It)
D.VE=new A.YW(2,"both")
D.VG=new A.Iq(0,"normal")
D.hd=new A.Iq(1,"italic")
D.VI=new A.Ir(0,"normal")
D.he=new A.Ir(1,"bold")
D.fb=new A.B0(0,"uint")
D.li=new A.B0(1,"int")
D.lj=new A.B0(2,"float")
D.hf=new A.i1(0,"uint1")
D.hg=new A.i1(1,"uint2")
D.hh=new A.i1(10,"float32")
D.hi=new A.i1(11,"float64")
D.hj=new A.i1(2,"uint4")
D.cq=new A.i1(3,"uint8")
D.j0=new A.i1(4,"uint16")
D.j1=new A.i1(5,"uint32")
D.j2=new A.i1(6,"int8")
D.j3=new A.i1(7,"int16")
D.j4=new A.i1(8,"int32")
D.hk=new A.i1(9,"float16")
D.ll=new A.Z5(2,"sequence")
D.W_=new B.bL(57857,"MaterialIcons",null,!1)
D.WL=new B.eX(D.W_,null,null,null,null)
D.B=new A.po(0,"none")
D.b2=new A.po(2,"ascii")
D.aD=new A.po(3,"short")
D.cr=new A.po(4,"long")
D.di=new A.po(5,"rational")
D.lr=new A.po(7,"undefined")
D.dz=new A.Bv(0,"nearest")
D.Xo=new A.Bv(1,"linear")
D.Xp=new A.Bv(3,"average")
D.abH=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.afP=x([252,243,207,63],y.t)
D.akg=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.alH=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.aR3=x([60,60],y.t)
D.aRk=x([62,62],y.t)
D.aRt=x([63,207,243,252],y.t)
D.biO=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.bFs=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.ch2=x([37,194,165,194,177,195,171,10],y.t)
D.cpD=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.cAE=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.d1O=x([254,253,251,247,239,223,191,127],y.t)
D.d4x=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.d5D=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.fZC=x([],B.a8("t<vZ>"))
D.k9O=new A.e6("/PDF")
D.k9P=new A.e6("/Text")
D.k9H=new A.e6("/ImageB")
D.k9M=new A.e6("/ImageC")
D.hKF=x([D.k9O,D.k9P,D.k9H,D.k9M],B.a8("t<e6>"))
D.dF=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.i0T=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.jMH=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
D.k7V={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
D.HA=new B.ag(D.k7V,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.a8("ag<f,k>"))
D.kmD=new A.hK(0,"courier")
D.kmE=new A.hK(1,"courierBold")
D.kmJ=new A.hK(2,"courierBoldOblique")
D.kmK=new A.hK(3,"courierOblique")
D.O0=new A.hK(4,"helvetica")
D.O1=new A.hK(5,"helveticaBold")
D.O2=new A.hK(6,"helveticaBoldOblique")
D.O3=new A.hK(7,"helveticaOblique")
D.kmL=new A.hK(8,"times")
D.kmM=new A.hK(9,"timesBold")
D.kmF=new A.hK(10,"timesBoldItalic")
D.kmG=new A.hK(11,"timesItalic")
D.kmH=new A.hK(12,"symbol")
D.kmI=new A.hK(13,"zapfDingbats")
D.k5s=new B.br([D.kmD,"Courier",D.kmE,"Courier-Bold",D.kmJ,"Courier-BoldOblique",D.kmK,"Courier-Oblique",D.O0,"Helvetica",D.O1,"Helvetica-Bold",D.O2,"Helvetica-BoldOblique",D.O3,"Helvetica-Oblique",D.kmL,"Times-Roman",D.kmM,"Times-Bold",D.kmF,"Times-BoldItalic",D.kmG,"Times-Italic",D.kmH,"Symbol",D.kmI,"ZapfDingbats"],B.a8("br<hK,f>"))
D.I0=new B.br([D.hf,1,D.hg,3,D.hj,15,D.cq,255,D.j0,65535,D.j1,4294967295,D.j2,127,D.j3,32767,D.j4,2147483647,D.hk,1,D.hh,1,D.hi,1],y.U)
D.k7l=new B.br([D.hf,1,D.hg,1,D.hj,1,D.cq,1,D.j0,2,D.j1,4,D.j2,1,D.j3,2,D.j4,4,D.hk,2,D.hh,4,D.hi,8],y.U)
D.k8a=new B.h(0,-4)
D.k8h=new B.h(4.5,-4.5)
D.k8o=new B.h(-4.5,4.5)
D.k8r=new B.h(-4.5,-4.5)
D.k8z=new B.h(4.5,4.5)
D.k9n=new A.Cc(0,"natural")
D.k9o=new A.Cc(1,"landscape")
D.k9p=new A.Cc(2,"portrait")
D.mT=new A.KV(1,"inUse")
D.Iq=new A.a2f(0,"topLeft")
D.Ir=new A.e6("/DeviceRGB")
D.k9E=new A.e6("/Page")
D.k9F=new A.e6("/ASCII85Decode")
D.k9G=new A.e6("/FlateDecode")
D.k9I=new A.e6("/Pages")
D.k9J=new A.e6("/DeviceGray")
D.k9K=new A.e6("/Group")
D.k9L=new A.e6("/XRef")
D.k9N=new A.e6("/Catalog")
D.k9Q=new A.e6("/Transparency")
D.k9R=new A.fM(0)
D.Is=new A.fM(8)
D.k9S=new A.L_(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.k9T=new A.a2i(0,"none")
D.ksc=new A.a2j(0,"none")
D.Iu=new A.a2n(1,"pdf_1_5")
D.k9U=new A.a2k(null,null,!1,D.Iu)
D.k9V=new A.a2l(0,"binary")
D.k9W=new A.a2m(0,"fill")
D.k9D=new A.KV(0,"free")
D.k9X=new A.lk(0,D.k9D,0,65535)
D.MS=new B.d9([D.hk,D.hh,D.hi],B.a8("d9<i1>"))
D.kgN=new B.M(640,905)
D.khJ=new A.a5f(0,"solid")
D.khM=new A.a5e(0)
D.nH=new A.yv(0,"none")
D.kqj=new A.yv(1,"partial")
D.kqk=new A.yv(2,"full")
D.k1=new A.yv(3,"finish")
D.krN=new A.b2Z(null)})();(function staticFields(){$.nn=B.cb()
$.bot=null
$.h5=null
$.bhW=B.cb()
$.bc_=B.r(B.a8("p"),y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bQ0","bfa",()=>B.Ki(D.abH))
x($,"bQ_","b9N",()=>B.Ki(D.cAE))
x($,"bPZ","bsi",()=>B.Ki(D.alH))
x($,"bPY","bf9",()=>B.Ki(D.i0T))
x($,"bPV","bf8",()=>B.Ki(D.bFs))
x($,"bQ1","bfb",()=>B.Ki(D.cpD))
x($,"bPX","bsh",()=>B.a1E(D.akg))
x($,"bPW","bsg",()=>B.a1E(D.biO))
x($,"bQe","b9P",()=>B.a1E(D.d4x))
x($,"bQc","bfd",()=>B.a1E(D.d5D))
x($,"bQd","bsp",()=>A.bda($.b9P(),$.bfa(),257,286,15))
x($,"bQb","bso",()=>A.bda($.bfd(),$.b9N(),0,30,15))
x($,"bQa","bsn",()=>A.bda(null,$.bsi(),0,19,7))
x($,"bT_","bfM",()=>{var v=null,u="ISOSpeed"
return B.ak([11,A.aa("ProcessingSoftware",D.b2,v),254,A.aa("SubfileType",D.cr,1),255,A.aa("OldSubfileType",D.cr,1),256,A.aa("ImageWidth",D.cr,1),257,A.aa("ImageLength",D.cr,1),258,A.aa("BitsPerSample",D.aD,1),259,A.aa("Compression",D.aD,1),262,A.aa("PhotometricInterpretation",D.aD,1),263,A.aa("Thresholding",D.aD,1),264,A.aa("CellWidth",D.aD,1),265,A.aa("CellLength",D.aD,1),266,A.aa("FillOrder",D.aD,1),269,A.aa("DocumentName",D.b2,v),270,A.aa("ImageDescription",D.b2,v),271,A.aa("Make",D.b2,v),272,A.aa("Model",D.b2,v),273,A.aa("StripOffsets",D.cr,v),274,A.aa("Orientation",D.aD,1),277,A.aa("SamplesPerPixel",D.aD,1),278,A.aa("RowsPerStrip",D.cr,1),279,A.aa("StripByteCounts",D.cr,1),280,A.aa("MinSampleValue",D.aD,1),281,A.aa("MaxSampleValue",D.aD,1),282,A.aa("XResolution",D.di,1),283,A.aa("YResolution",D.di,1),284,A.aa("PlanarConfiguration",D.aD,1),285,A.aa("PageName",D.b2,v),286,A.aa("XPosition",D.di,1),287,A.aa("YPosition",D.di,1),290,A.aa("GrayResponseUnit",D.aD,1),291,A.aa("GrayResponseCurve",D.B,v),292,A.aa("T4Options",D.B,v),293,A.aa("T6Options",D.B,v),296,A.aa("ResolutionUnit",D.aD,1),297,A.aa("PageNumber",D.aD,2),300,A.aa("ColorResponseUnit",D.B,v),301,A.aa("TransferFunction",D.aD,768),305,A.aa("Software",D.b2,v),306,A.aa("DateTime",D.b2,v),315,A.aa("Artist",D.b2,v),316,A.aa("HostComputer",D.b2,v),317,A.aa("Predictor",D.aD,1),318,A.aa("WhitePoint",D.di,2),319,A.aa("PrimaryChromaticities",D.di,6),320,A.aa("ColorMap",D.aD,v),321,A.aa("HalftoneHints",D.aD,2),322,A.aa("TileWidth",D.cr,1),323,A.aa("TileLength",D.cr,1),324,A.aa("TileOffsets",D.cr,v),325,A.aa("TileByteCounts",D.cr,v),326,A.aa("BadFaxLines",D.B,v),327,A.aa("CleanFaxData",D.B,v),328,A.aa("ConsecutiveBadFaxLines",D.B,v),332,A.aa("InkSet",D.B,v),333,A.aa("InkNames",D.B,v),334,A.aa("NumberofInks",D.B,v),336,A.aa("DotRange",D.B,v),337,A.aa("TargetPrinter",D.b2,v),338,A.aa("ExtraSamples",D.aD,v),339,A.aa("SampleFormat",D.aD,1),340,A.aa("SMinSampleValue",D.B,v),341,A.aa("SMaxSampleValue",D.B,v),342,A.aa("TransferRange",D.B,v),343,A.aa("ClipPath",D.B,v),512,A.aa("JPEGProc",D.B,v),513,A.aa("JPEGInterchangeFormat",D.B,v),514,A.aa("JPEGInterchangeFormatLength",D.B,v),529,A.aa("YCbCrCoefficients",D.di,3),530,A.aa("YCbCrSubSampling",D.aD,1),531,A.aa("YCbCrPositioning",D.aD,1),532,A.aa("ReferenceBlackWhite",D.di,6),700,A.aa("ApplicationNotes",D.aD,1),18246,A.aa("Rating",D.aD,1),33421,A.aa("CFARepeatPatternDim",D.B,v),33422,A.aa("CFAPattern",D.B,v),33423,A.aa("BatteryLevel",D.B,v),33432,A.aa("Copyright",D.b2,v),33434,A.aa("ExposureTime",D.di,1),33437,A.aa("FNumber",D.di,v),33723,A.aa("IPTC-NAA",D.cr,1),34665,A.aa("ExifOffset",D.B,v),34675,A.aa("InterColorProfile",D.B,v),34850,A.aa("ExposureProgram",D.aD,1),34852,A.aa("SpectralSensitivity",D.b2,v),34853,A.aa("GPSOffset",D.B,v),34855,A.aa(u,D.cr,1),34856,A.aa("OECF",D.B,v),34864,A.aa("SensitivityType",D.aD,1),34866,A.aa("RecommendedExposureIndex",D.cr,1),34867,A.aa(u,D.cr,1),36864,A.aa("ExifVersion",D.lr,v),36867,A.aa("DateTimeOriginal",D.b2,v),36868,A.aa("DateTimeDigitized",D.b2,v),36880,A.aa("OffsetTime",D.b2,v),36881,A.aa("OffsetTimeOriginal",D.b2,v),36882,A.aa("OffsetTimeDigitized",D.b2,v),37121,A.aa("ComponentsConfiguration",D.lr,v),37122,A.aa("CompressedBitsPerPixel",D.B,v),37377,A.aa("ShutterSpeedValue",D.B,v),37378,A.aa("ApertureValue",D.B,v),37379,A.aa("BrightnessValue",D.B,v),37380,A.aa("ExposureBiasValue",D.B,v),37381,A.aa("MaxApertureValue",D.B,v),37382,A.aa("SubjectDistance",D.B,v),37383,A.aa("MeteringMode",D.B,v),37384,A.aa("LightSource",D.B,v),37385,A.aa("Flash",D.B,v),37386,A.aa("FocalLength",D.B,v),37396,A.aa("SubjectArea",D.B,v),37500,A.aa("MakerNote",D.lr,v),37510,A.aa("UserComment",D.lr,v),37520,A.aa("SubSecTime",D.B,v),37521,A.aa("SubSecTimeOriginal",D.B,v),37522,A.aa("SubSecTimeDigitized",D.B,v),40091,A.aa("XPTitle",D.B,v),40092,A.aa("XPComment",D.B,v),40093,A.aa("XPAuthor",D.B,v),40094,A.aa("XPKeywords",D.B,v),40095,A.aa("XPSubject",D.B,v),40960,A.aa("FlashPixVersion",D.B,v),40961,A.aa("ColorSpace",D.aD,1),40962,A.aa("ExifImageWidth",D.aD,1),40963,A.aa("ExifImageLength",D.aD,1),40964,A.aa("RelatedSoundFile",D.B,v),40965,A.aa("InteroperabilityOffset",D.B,v),41483,A.aa("FlashEnergy",D.B,v),41484,A.aa("SpatialFrequencyResponse",D.B,v),41486,A.aa("FocalPlaneXResolution",D.B,v),41487,A.aa("FocalPlaneYResolution",D.B,v),41488,A.aa("FocalPlaneResolutionUnit",D.B,v),41492,A.aa("SubjectLocation",D.B,v),41493,A.aa("ExposureIndex",D.B,v),41495,A.aa("SensingMethod",D.B,v),41728,A.aa("FileSource",D.B,v),41729,A.aa("SceneType",D.B,v),41730,A.aa("CVAPattern",D.B,v),41985,A.aa("CustomRendered",D.B,v),41986,A.aa("ExposureMode",D.B,v),41987,A.aa("WhiteBalance",D.B,v),41988,A.aa("DigitalZoomRatio",D.B,v),41989,A.aa("FocalLengthIn35mmFilm",D.B,v),41990,A.aa("SceneCaptureType",D.B,v),41991,A.aa("GainControl",D.B,v),41992,A.aa("Contrast",D.B,v),41993,A.aa("Saturation",D.B,v),41994,A.aa("Sharpness",D.B,v),41995,A.aa("DeviceSettingDescription",D.B,v),41996,A.aa("SubjectDistanceRange",D.B,v),42016,A.aa("ImageUniqueID",D.B,v),42032,A.aa("CameraOwnerName",D.b2,v),42033,A.aa("BodySerialNumber",D.b2,v),42034,A.aa("LensSpecification",D.B,v),42035,A.aa("LensMake",D.b2,v),42036,A.aa("LensModel",D.b2,v),42037,A.aa("LensSerialNumber",D.b2,v),42240,A.aa("Gamma",D.di,1),50341,A.aa("PrintIM",D.B,v),59932,A.aa("Padding",D.B,v),59933,A.aa("OffsetSchema",D.B,v),65e3,A.aa("OwnerName",D.b2,v),65001,A.aa("SerialNumber",D.b2,v)],y.S,B.a8("YL"))})
x($,"bQy","bfg",()=>B.ayI(1))
x($,"bQz","bsF",()=>A.bCO(C.fq.gaH($.bfg())))
x($,"bOF","beY",()=>B.b9(4096,null,!1,B.a8("f?")))
w($,"bSW","bu_",()=>D.QW.gaOT())})()};
(a=>{a["E/rd2x+pGg1pggA9dlw3Op913Zo="]=a.current})($__dart_deferred_initializers__);