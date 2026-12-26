((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={aLg:function aLg(){},b2F:function b2F(d){this.a=d},
buR(d,e,f,g,h,i){var x=A.bbP(),w=A.bbP(),v=A.bbP(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.anT(d,h,x,w,v,u,t,s)
x.aBa(g,e,f,i)
x.aua(D.k0)
return x},
bgd(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
bbP(){return new A.aS_()},
bCi(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bCj(r,s)
v&2&&B.F(d)
d[t]=r}},
bCj(d,e){var x,w=0
do{x=A.jZ(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.jZ(w,1)},
bli(d){return d<256?$.be0()[d]:$.be0()[256+A.jZ(d,7)]},
bc1(d,e,f,g,h){return new A.b_Q(d,e,f,g,h)},
jZ(d,e){if(d>=0)return C.d.Dr(d,e)
else return C.d.Dr(d,e)+C.d.kZ(2,(~e>>>0)+65536&65535)},
yy:function yy(d,e){this.a=d
this.b=e},
anT:function anT(d,e,f,g,h,i,j,k){var _=this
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
_.a9=_.a4=_.X=_.U=_.v=_.b7=_.bi=_.y2=_.y1=_.xr=$},
lG:function lG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aS_:function aS_(){this.c=this.b=this.a=$},
b_Q:function b_Q(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a81:function a81(){},
GR:function GR(d,e){this.a=d
this.b=e},
baj(d,e,f,g){var x,w,v,u,t=new A.au9(e)
if(g==null)g=0
B.e5(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.cz(d))
u=J.ho(C.t.gaG(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
au9:function au9(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
aua:function aua(){},
byh(d,e){var x=e==null?32768:e
return new A.azf(new Uint8Array(x),d)},
azf:function azf(d,e){this.b=0
this.c=d
this.a=e},
azg:function azg(){},
eb:function eb(d){this.a=-1
this.b=d},
m3:function m3(d,e){this.a=d
this.b=e},
A7:function A7(d){this.a=d},
bu7(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.A8(x)},
A8:function A8(d){this.a=d},
A9:function A9(d){this.a=d},
Aa:function Aa(d){this.a=d},
Ab:function Ab(d){this.a=d},
Ac:function Ac(d){this.a=d},
Ae:function Ae(d,e){this.a=d
this.b=e},
Af:function Af(d){this.a=d},
Ag:function Ag(d,e){this.a=d
this.b=e},
Ah:function Ah(d){this.a=d},
Ai:function Ai(d,e){this.a=d
this.b=e},
vw:function vw(d){this.a=d},
an0:function an0(d){this.a=d},
VS:function VS(d){this.a=d},
FP(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=D.HW.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+C.d.bL(B.bq(d),1)
case 7:return d*10922+C.d.bL(B.bq(d),1)
case 8:return d*715827882+C.d.bL(B.bq(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bL(B.bq(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+C.d.bL(B.bq(d),1)
case 7:return d*2184+C.d.bL(B.bq(d),1)
case 8:return d*143165576+C.d.bL(B.bq(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bL(B.bq(d),6)
case 2:return C.d.bL(B.bq(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return C.d.bL(B.bq(d),1)
case 7:return d*128+C.d.bL(B.bq(d),1)
case 8:return d*8421504+C.d.bL(B.bq(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bL(B.bq(d),14)
case 2:return C.d.bL(B.bq(d),12)
case 3:return C.d.bL(B.bq(d),8)
case 4:return d
case 5:return d*65537
case 6:return C.d.bL(B.bq(d),9)
case 7:return C.d.bL(B.bq(d),1)
case 8:return d*32768+C.d.bL(B.bq(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bL(B.bq(d),30)
case 2:return C.d.bL(B.bq(d),28)
case 3:return C.d.bL(B.bq(d),24)
case 4:return C.d.bL(B.bq(d),16)
case 5:return d
case 6:return C.d.bL(B.bq(d),25)
case 7:return C.d.bL(B.bq(d),17)
case 8:return C.d.bL(B.bq(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bL(B.bq(d),5)
case 2:return d<=0?0:C.d.bL(B.bq(d),3)
case 3:return d<=0?0:d*2+C.d.bL(B.bq(d),6)
case 4:return d<=0?0:d*516+C.d.bL(B.bq(d),5)
case 5:return d<=0?0:d*33818640+C.d.bL(B.bq(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+C.d.bL(B.bq(d),6)
case 8:return d<0?d*16777216:d*16909320+C.d.bL(B.bq(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bL(B.bq(d),13)
case 2:return d<=0?0:C.d.bL(B.bq(d),11)
case 3:return d<=0?0:C.d.bL(B.bq(d),7)
case 4:return d<=0?0:d*2+C.d.bL(B.bq(d),14)
case 5:return d<=0?0:d*131076+C.d.bL(B.bq(d),13)
case 6:return C.d.bL(B.bq(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+C.d.bL(B.bq(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bL(B.bq(d),29)
case 2:return d<=0?0:C.d.bL(B.bq(d),27)
case 3:return d<=0?0:C.d.bL(B.bq(d),23)
case 4:return d<=0?0:C.d.bL(B.bq(d),15)
case 5:return d<=0?0:d*2+C.d.bL(B.bq(d),30)
case 6:return C.d.bL(B.bq(d),24)
case 7:return C.d.bL(B.bq(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return C.c.T(C.c.Z(d,0,1)*3)
case 2:return C.c.T(C.c.Z(d,0,1)*15)
case 3:return C.c.T(C.c.Z(d,0,1)*255)
case 4:return C.c.T(C.c.Z(d,0,1)*65535)
case 5:return C.c.T(C.c.Z(d,0,1)*4294967295)
case 6:return C.c.T(d<0?C.c.Z(d,-1,1)*128:C.c.Z(d,-1,1)*127)
case 7:return C.c.T(d<0?C.c.Z(d,-1,1)*32768:C.c.Z(d,-1,1)*32767)
case 8:return C.c.T(d<0?C.c.Z(d,-1,1)*2147483648:C.c.Z(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
hZ:function hZ(d,e){this.a=d
this.b=e},
B2:function B2(d,e){this.a=d
this.b=e},
YO(d){var x,w=new A.Ig(B.q(y.N,y.P))
w.aqJ(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.cz(x))
return w},
Ig:function Ig(d){this.b=null
this.a=d},
aa(d,e,f){return new A.YP(d,e)},
YP:function YP(d,e){this.a=d
this.b=e},
wj:function wj(d){this.a=d},
atF:function atF(d){this.a=d},
bhd(d){var x=new A.po(B.q(y.S,y.r),new A.wj(B.q(y.N,y.P)))
x.aMJ(d)
return x},
po:function po(d,e){this.a=d
this.b=e},
atG:function atG(d){this.a=d},
atH:function atH(d){this.a=d},
pp:function pp(d,e){this.a=d
this.b=e},
Bi:function Bi(){},
U2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gcU()
if(k==null||k===d)return e.gc1()
x=C.c.T(e.gc1())
w=k.gd4()
v=k.KO(x)/w
u=k.b
t=u>=3
s=t?k.KH(x)/w:v
r=t?k.KC(x)/w:v
q=u>=4?k.uF(x)/w:1
p=new A.b7D(d,d.gd4(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.e(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
b7D:function b7D(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bac(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.iu(null,null,null,d,k,h,g,0)
x.gdI().push(x)
x.a34(n,i,e,f,j,l,m,D.cp,!1)
return x},
ZZ(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.YO(w)
w=new A.iu(x,x,w,x,d.r,d.w,d.y,d.z)
w.aqM(d,e,f,g)
return w},
ma(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.lN(f)
x=d.e
x=x==null?w:A.YO(x)
v=new A.iu(v,w,x,w,d.r,d.w,d.y,d.z)
v.aqK(d,e,f)
return v},
bae(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&C.d.kZ(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
bhh(d,e,f){var x,w=d.jW(0,0)
for(x=e.a,x=x.gR(x);x.n();){A.bnK(w,f,null,null,x.gM())
w.n()}},
bwU(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gcU()
if(!(f instanceof A.pq)||!(e instanceof A.pq)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.bac(g,g,D.cp,0,D.lk,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.W
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.F(t)
t[s]=s}r=e.c
q=A.bac(g,g,D.cp,0,D.lk,1,g,0,r,g,x,!1)
A.bhh(w,q,a2)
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
Z9:function Z9(d,e){this.a=d
this.b=e},
iu:function iu(d,e,f,g,h,i,j,k){var _=this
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
au0:function au0(d,e){this.a=d
this.b=e},
au_:function au_(){},
i3:function i3(){},
J0:function J0(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
J1:function J1(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
J2:function J2(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
J3:function J3(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
J4:function J4(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
J5:function J5(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Bk:function Bk(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Bl:function Bl(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Bm:function Bm(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
J6:function J6(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Bn:function Bn(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
pq:function pq(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Bx:function Bx(d,e){this.a=d
this.b=e},
biR(d){return new A.x_(-1,0,-d.c,d)},
x_:function x_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
biS(d){return new A.x0(-1,0,-d.c,d)},
x0:function x0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
biT(d){return new A.x1(-1,0,-d.c,d)},
x1:function x1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
biU(d){return new A.x2(-1,0,-d.c,d)},
x2:function x2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
biV(d){return new A.x3(-1,0,-d.c,d)},
x3:function x3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
biW(d){return new A.x4(-1,0,-d.c,d)},
x4:function x4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAG(d){return new A.x5(-1,0,0,-1,0,d)},
x5:function x5(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
biX(d){return new A.x6(-1,0,-d.c,d)},
x6:function x6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAH(d){return new A.x7(-1,0,0,-2,0,d)},
x7:function x7(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
biY(d){return new A.x8(-1,0,-d.c,d)},
x8:function x8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAI(d){return new A.x9(-1,0,0,-(d.c<<2>>>0),d)},
x9:function x9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
biZ(d){return new A.xa(-1,0,-d.c,d)},
xa:function xa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eZ:function eZ(){},
bnH(d,e){var x
if(e===D.dz)x=A.oI(d)>0
else x=d.gct()===D.cp&&!d.gBn()
return x},
bd8(d,e){return e>=5&&e<=8?d.gbc():d.gd6()},
bd7(d,e){return e>=5&&e<=8?d.gd6():d.gbc()},
bJY(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.bnH(d,f))return!1
x=d.xK()
w=A.oI(d)
v=new A.aUt(x,w,A.bd8(d,o),A.bd7(d,o))
v.ar3(d,o)
u=e.xK()
t=e.a.giN()
if(f===D.dz){if(A.oI(e)!==w)return!1
A.bGk(v,u,t,g,h,i,j,m,n)
return!0}if(e.gct()!==D.cp||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.bGi(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.bGf(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.bGh(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
bGk(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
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
bGi(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=C.c.T(w)
h[x]=w-v
u=d.f
u===$&&B.b()
j[x]=v*u
i[x]=C.d.Z(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=C.c.T(r)
p=C.d.Z(q+1,0,k)
o=d.e
o===$&&B.b()
n=d.r
n===$&&B.b()
A.bFG(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
bFG(d,e,f,g,h,i,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=g.$flags|0,w=(i&1)===0,v=0;v<a0;++v){u=a1[v]
t=e+u
s=a2[v]
r=e+s
q=f+u
p=f+s
o=a3[v]
if(w){A.bHs(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=C.c.T(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.F(g)
g[h]=u}}},
b2Q(d,e,f,g,h,i){return C.c.T(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bHs(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bDL(d,e,f,g,h,i,j,k,l,m)
return}x=A.b2Q(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.F(k)
k[l]=x
if(m===4){k[l+1]=A.b2Q(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.b2Q(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bDL(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.b2Q(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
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
v=C.c.T(n+(t*(d[e+w]-n)+s*(d[f+w]-n)+r*(d[g+w]-n)+q*(d[a0+w]-n))/h)
x&2&&B.F(a3)
a3[a4+w]=v}}x=C.c.T(h)
a3.$flags&2&&B.F(a3)
a3[a4+m]=x},
bGf(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=C.c.T(x*b1)
v=x+1
u=C.c.T(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}if((a1&1)===0){A.bGg(a4,a5,a6,a7,a8,a9,b0,b2,a2,a3)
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
A.bGL(r,g+h*f+w*e,i,e,a1,t)}d=k*i
for(j=0;j<a1;++j,l=a0){a0=l+1
i=C.d.e_(t[j],d)
s&2&&B.F(a5)
a5[l]=i}}}},
bGg(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0.a,d=a0.f
d===$&&B.b()
x=a0.b
w=a0.r
w===$&&B.b()
v=x===4
u=new A.aks()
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
u.amc(e,j+l+i*d,d,w,h,m,x)
f=n+1
if(u.w){j=u.e
i=u.d
j=C.d.e_(j,i)
t&2&&B.F(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.e_(u.f,i)
f=n+1
a1[n]=C.d.e_(u.r,i)
n=f}else n=f}else{j=C.d.e_(u.a,g)
t&2&&B.F(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.e_(u.b,g)
f=n+1
a1[n]=C.d.e_(u.c,g)
n=f}else n=f}f=n+1
j=C.d.e_(u.d,g)
t&2&&B.F(a1)
a1[n]=j}}},
bGL(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&B.F(i)
i[v]=u+t}},
bGh(c7,c8,c9,d0,d1,d2,d3,d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=c7.b,c2=c7.a,c3=d2*4,c4=new Int32Array(c3),c5=new Uint8Array(c3),c6=new Float64Array(d2)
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
if(!a9){b1=A.bEl(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=C.d.kZ(1,b0)
a6=A.bnU(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&C.d.kZ(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:C.c.T(b7)
c3&2&&B.F(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.FI(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.FI(f,m[0],m[1],m[2],m[3])
b9=a0+1
if(b7<0)q=0
else q=b7>255?255:C.c.T(b7)
c3&2&&B.F(c8)
c8[a0]=q}if(k){b9=a0+1
if(b1<0)q=0
else q=b1>255?255:C.c.T(b1)
c3&2&&B.F(c8)
c8[a0]=q
a0=b9}}}},
bEl(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.F(i)
i[w]=v}return A.FI(h,A.FI(g,i[0],i[1],i[2],i[3]),A.FI(g,i[4],i[5],i[6],i[7]),A.FI(g,i[8],i[9],i[10],i[11]),A.FI(g,i[12],i[13],i[14],i[15]))},
FI(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aUt:function aUt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
aks:function aks(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bDH(d){var x=d.gnx().h(0,"ifd0").gjk()
if(x==null)x=1
return new B.k(A.bd8(d,x),A.bd7(d,x))},
bGj(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.bJf(a4),a1=A.bDH(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=C.c.aD(b1*(a3/a2))}if(b1==null||b1<=0)b1=C.c.aD(a6*(a2/a3))
for(a0=a4.gdI(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.u)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.Ig(B.q(w,v)):o).a
if(!o.ah(d))o.m(0,d,new A.po(B.q(u,t),new A.wj(B.q(w,v))))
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
f=A.bnL((g===$?p.x=B.a([],s):g).length>1?A.ma(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.oB(f)
if(o)r=f}r.toString
return r},
bnL(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.i(A.bhe("Invalid size"))
if(A.bIM(f9))return A.bGj(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gBn())f8.a=D.dz
w=1
if(f9.gnx().h(0,f7).a.ah(274)&&f9.gnx().h(0,f7).gjk()!==1){v=f9.gnx().h(0,f7).gjk()
v.toString
if(v>=2&&v<=8&&C.b.ek(f9.gdI(),new A.b6C(f8)))w=v
else f9=A.bnD(f9)}u=A.bd8(f9,w)
t=A.bd7(f9,w)
if(g1==null||g1<=0){g5.toString
g1=C.c.aD(g5*(t/u))}if(x||g5<=0)g5=C.c.aD(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.ma(f9,!1,!1):A.bnD(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=C.d.e_(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=C.d.e_(p*t,g1)
o=f9.gdI().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.a([],v):k)[l]
i=A.ZZ(j,g1,!0,g5)
h=m==null
if(!h)m.oB(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.bJY(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===D.Xe){d=j.eV(0,0)
a0=j.gnP()===2||j.gnP()===4
for(p=0;p<g1;p=a2){a1=C.c.T(p*f)
a2=p+1
a3=C.c.T(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=C.c.T(r*e)
a5=r+1
a6=C.c.T(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cF(b9,a7,d)
c0=d.gae()
c1=d.gav()
c2=d.gaq()
c3=d.gaB()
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
if(h!=null)h.i4(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.i4(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===D.dz){h=j.a
if((h==null?f6:h.gcU())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:C.c.T(g.jW(h,c4).gc1())
if(h==null)h=0
g=i.a
if(g!=null)g.kF(r,p,h)}}else{d=j.eV(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cF(h,a7,d)
h=d.gae()
g=d.gav()
c5=d.gaq()
c6=d.gaB()
c7=i.a
if(c7!=null)c7.i4(r,p,h,g,c5,c6)}}}}else if(h===D.Xd){c8=j.eV(0,0)
c9=j.eV(0,0)
d0=j.eV(0,0)
d1=j.eV(0,0)
h=j.a
g=h==null
c5=g?f6:h.a
d2=(c5==null?0:c5)-1
h=g?f6:h.b
d3=(h==null?0:h)-1
for(p=0;p<g1;++p){d4=p*f
d5=C.c.T(d4)
d6=d4-d5
d7=C.d.Z(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=C.c.T(d8)
e0=d8-d9
e1=C.d.Z(d9+1,0,d2)
h=j.a
if(h!=null)h.cF(d9,d5,c8)
h=j.a
if(h!=null)h.cF(d9,d7,c9)
h=j.a
if(h!=null)h.cF(e1,d5,d0)
h=j.a
if(h!=null)h.cF(e1,d7,d1)
e2=c8.gaB()
e3=d0.gaB()
e4=c9.gaB()
e5=d1.gaB()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.TW(c8.gae(),d0.gae(),c9.gae(),d1.gae(),e2,e3,e4,e5,e0,d6,e6)
g=A.TW(c8.gav(),d0.gav(),c9.gav(),d1.gav(),e2,e3,e4,e5,e0,d6,e6)
c5=A.TW(c8.gaq(),d0.gaq(),c9.gaq(),d1.gaq(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.i4(r,p,h,g,c5,e6)
continue}h=c8.gae()
g=d0.gae()
c5=c9.gae()
c6=d1.gae()
c7=c8.gav()
e7=d0.gav()
e8=c9.gav()
e9=d1.gav()
f0=c8.gaq()
f1=d0.gaq()
f2=c9.gaq()
f3=d1.gaq()
f4=i.a
if(f4!=null)f4.i4(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.yh(r,p,j.Wu(r*e,f5,f8.a))}}if(w!==1)m.gnx().h(0,f7).sjk(f6)
m.toString
return m},
b6C:function b6C(d){this.a=d},
bIh(d,e){switch(e.a){case 0:A.b6U(d)
break
case 1:A.bo2(d)
break
case 2:A.bIk(d)
break}return d},
bo2(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdI().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=C.d.b1(q,2)
if(!s){o=J.dm(t.gaG(t))
if(o==null){t=u.a
t=t==null?d:t.gaG(t)
if(t==null)t=C.t.gaG(new Uint8Array(0))
o=J.dm(t)}n=u.a.giN()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
C.t.d0(m,0,n,o,j)
C.t.d0(o,j,j+n,o,i)
C.t.f9(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gcU())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cF(h,k,d)
if(g==null)g=new A.eZ()
t=u.a
f=t==null?d:t.cF(h,l,d)
if(f==null)f=new A.eZ()
e=g.gc1()
g.sc1(f.gc1())
f.sc1(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cF(h,k,d)
if(g==null)g=new A.eZ()
t=u.a
f=t==null?d:t.cF(h,l,d)
if(f==null)f=new A.eZ()
e=g.gae()
g.sae(f.gae())
f.sae(e)
e=g.gav()
g.sav(f.gav())
f.sav(e)
e=g.gaq()
g.saq(f.gaq())
f.saq(e)
e=g.gaB()
g.saB(f.gaB())
f.saB(e)}}return a1},
b6U(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdI().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=C.d.b1(r,2)
o=A.oI(u)
if(o>0){t=u.a
n=t==null?e:J.dm(t.gaG(t))
if(n==null){t=u.a
t=t==null?e:t.gaG(t)
if(t==null)t=C.t.gaG(new Uint8Array(0))
n=J.dm(t)}m=u.a.giN()
for(l=0;l<q;++l)A.boO(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gcU())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cF(i,l,e)
if(h==null)h=new A.eZ()
t=u.a
g=t==null?e:t.cF(j,l,e)
if(g==null)g=new A.eZ()
f=h.gc1()
h.sc1(g.gc1())
g.sc1(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cF(i,l,e)
if(h==null)h=new A.eZ()
t=u.a
g=t==null?e:t.cF(j,l,e)
if(g==null)g=new A.eZ()
f=h.gae()
h.sae(g.gae())
g.sae(f)
f=h.gav()
h.sav(g.gav())
g.sav(f)
f=h.gaq()
h.saq(g.gaq())
g.saq(f)
f=h.gaB()
h.saB(g.gaB())
g.saB(f)}}return a0},
bIk(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdI().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.oI(u)
if(p>0){t=u.a
t=t==null?f:J.dm(t.gaG(t))
if(t==null){t=u.a
t=t==null?f:t.gaG(t)
if(t==null)t=C.t.gaG(new Uint8Array(0))
t=J.dm(t)}A.boO(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gcU())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b1(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cF(j,m,f)
if(i==null)i=new A.eZ()
t=u.a
h=t==null?f:t.cF(k,o,f)
if(h==null)h=new A.eZ()
g=i.gc1()
i.sc1(h.gc1())
h.sc1(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b1(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cF(j,m,f)
if(i==null)i=new A.eZ()
t=u.a
h=t==null?f:t.cF(k,o,f)
if(h==null)h=new A.eZ()
g=i.gae()
i.sae(h.gae())
h.sae(g)
g=i.gav()
i.sav(h.gav())
h.sav(g)
g=i.gaq()
i.saq(h.gaq())
h.saq(g)
g=i.gaB()
i.saB(h.gaB())
h.saB(g)}}}return d},
Z_:function Z_(d,e){this.a=d
this.b=e},
bIM(d){return C.b.dd(d.gdI(),new A.b7_(d))},
bJf(d){return C.b.fV(d.gdI(),new A.b7f())},
b7_:function b7_(d){this.a=d},
b7f:function b7f(){},
bKW(d){var x,w,v,u,t,s,r
for(x=d.gdI(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gcU())!=null?t.aMH(!0,t.gnP()):A.ma(t,!0,!1)
s=v==null
if(!s)v.oB(r)
if(s)v=r}v.toString
return v},
bKX(d){return C.b.dd(d.gdI(),new A.b8r())?A.bKW(d):d},
b8r:function b8r(){},
bhe(d){return new A.a_2(d)},
a_2:function a_2(d){this.a=d},
byD(d){return new A.tB(d,null)},
bCz(){var x,w,v=J.iV(4,y.Q)
for(x=y.c,w=0;w<4;++w)v[w]=new B.bE(null,x)
return new A.adg(v)},
ajH(d){var x=0,w=B.A(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ajH=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:j=B.a([],y.w)
i=A.byv(!0,null,D.k9r,!1,!1,D.Io)
u=d.length,t=y.j,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a3(B.aF("RenderBox was not laid out: "+B.C(r).k(0)+"#"+B.bC(r)))
x=6
return B.v(q.CB(new B.w(0,0,0+p.a,0+p.b),3),$async$ajH)
case 6:o=f
x=7
return B.v(o.o2(C.pX),$async$ajH)
case 7:n=f
n.toString
p=J.dm(C.b4.gaG(n))
q=o.c
m=o.d
l=new A.iu(null,null,null,null,0,D.lk,0,0)
l.aqL(null,C.t.gaG(p),p.byteOffset,null,D.cp,0,0,D.lk,m,null,0,4,null,null,D.cp,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.azS(D.k9q,D.k8W,D.Uu,null,!1,null)
p=new A.a2_(k,new A.b7C(new A.aCh(l,null,m,q,D.Ik,new B.AV(p))))
q=k.a
p.c=A.byB(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.u)(d),++s
x=3
break
case 5:v=new A.aoj(i,j).lu()
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$ajH,w)},
bJd(d,e,f){var x=null,w=e.ez($.ak1(),y.q),v=new A.b7d(),u=y.p
return B.a([v.$2(x,new A.V7(d,x)),v.$2(f.gVb(),B.aQ(B.a([B.bt(B.ce(new B.Ko(d,w,!0,x),x,x),1),C.a_,new B.xc(d,x)],u),C.p,C.j,C.k)),v.$2(f.gVc(),new B.KT(d,!0,x)),v.$2(f.gaio(),new A.aa1(d,x))],u)},
tB:function tB(d,e){this.d=d
this.a=e},
adg:function adg(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
aUZ:function aUZ(d){this.a=d},
aV_:function aV_(d){this.a=d},
aV0:function aV0(d,e){this.a=d
this.b=e},
b7C:function b7C(d){this.a=d},
b7d:function b7d(){},
b7e:function b7e(d,e){this.a=d
this.b=e},
aa1:function aa1(d,e){this.c=d
this.a=e},
aOA:function aOA(d){this.a=d},
V8:function V8(d,e,f){this.c=d
this.d=e
this.a=f},
alG:function alG(d){this.a=d},
alF:function alF(d){this.a=d},
V7:function V7(d,e){this.e=d
this.a=e},
alC:function alC(d){this.a=d},
alD:function alD(d){this.a=d},
alE:function alE(d){this.a=d},
alA:function alA(d,e,f){this.a=d
this.b=e
this.c=f},
alB:function alB(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a_H:function a_H(d,e,f){this.c=d
this.d=e
this.a=f},
abg:function abg(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a2d:function a2d(){},
byv(d,e,f,g,h,i){var x=new A.aAa(B.aK(y.M),B.aK(y.u))
x.aqT(!0,e,f,!1,!1,i)
return x},
a2k:function a2k(d,e){this.a=d
this.b=e},
aAa:function aAa(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
aAc:function aAc(d){this.a=d},
aAb:function aAb(){},
aAd:function aAd(d,e){this.a=d
this.b=e},
a2b(d,e){var x=B.a([],e.i("t<0>"))
if(d!=null)C.b.O(x,d)
return new A.ky(x,e.i("ky<0>"))},
biK(d){var x=B.a0(d).i("a_<1,eC>")
x=B.R(new B.a_(d,new A.aA5(),x),x.i("aD.E"))
return A.a2b(x,y.z)},
baP(d){var x=B.a0(d).i("a_<1,fL>")
x=B.R(new B.a_(d,new A.aA4(),x),x.i("aD.E"))
return A.a2b(x,y.ac)},
ky:function ky(d,e){this.a=d
this.$ti=e},
aA5:function aA5(){},
aA4:function aA4(){},
UN:function UN(){},
c4:function c4(){},
wY:function wY(d){this.a=d},
a2e:function a2e(){},
L_(d,e){var x=B.q(y.N,e)
if(d!=null)x.O(0,d)
return new A.cy(x,e.i("cy<0>"))},
wZ(d,e){return new A.cy(d,e.i("cy<0>"))},
aA6(d){var x=y.z
return A.wZ(d.uc(0,new A.aA7(),y.N,x),x)},
cy:function cy(d,e){this.a=d
this.$ti=e},
aA7:function aA7(){},
aA8:function aA8(){},
aA9:function aA9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
biL(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.q(y.N,y.K):h
return new A.L0(x,g,f,d,w)},
L0:function L0(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
eC:function eC(d,e){this.a=d
this.b=e},
e4:function e4(d){this.a=d},
byz(d){var x,w,v=C.c.ap(d,5)
if(C.e.p(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=C.e.al(v,0,(w==="."?x-1:x)+1)}return v},
biO(d,e){var x,w,v,u
if(B.jg(e)){if(e>=0){$.bdP()
x=e<4096}else x=!1
if(x){x=$.bdP()
w=x[e]
if(w==null){w=C.d.k(e)
x[e]=w
x=w}else x=w
d.dq(new B.cr(x))}else d.dq(new B.cr(C.d.k(e)))
return}if(e===0){d.dq(new B.cr(C.c.gmI(e)?"-0":"0"))
return}v=$.baQ.h(0,e)
if(v!=null){d.dq(new B.cr(v))
return}u=A.byz(e)
if($.baQ.a<65536)$.baQ.m(0,e,u)
d.dq(new B.cr(u))},
fL:function fL(d){this.a=d},
jJ:function jJ(d){this.a=d},
a2p:function a2p(d,e){this.a=d
this.b=e},
a2m:function a2m(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
er:function er(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.qI$=h
_.qJ$=i
_.qK$=j
_.qL$=k
_.$ti=l},
adf:function adf(){},
Ck:function Ck(d){this.a=d
this.b=0},
a2n:function a2n(d,e){this.a=d
this.b=e},
tC:function tC(d,e,f){this.a=d
this.b=e
this.c=f},
KZ:function KZ(d,e){this.a=d
this.b=e},
lk:function lk(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
aAj:function aAj(d,e){this.a=d
this.b=e},
a2q:function a2q(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.qI$=g
_.qJ$=h
_.qK$=i
_.qL$=j},
aAi:function aAi(){},
aAg:function aAg(){},
aAh:function aAh(){},
adh:function adh(){},
a2f:function a2f(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.qI$=j
_.qJ$=k
_.qK$=l
_.qL$=m},
a2o:function a2o(d,e){this.a=d
this.b=e},
F0:function F0(d){this.a=d},
a2g:function a2g(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a2c:function a2c(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.qI$=k
_.qJ$=l
_.qK$=m
_.qL$=n},
aAe:function aAe(){},
byx(d,e,f,g,h,i){var x,w,v,u,t=A.biM(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",D.Im)
s.m(0,"/Name",new A.e4("/I"+t.a))
s.m(0,"/ColorSpace",D.Il)
s.m(0,"/SMask",new A.eC(A.byy(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.dq(w)
return t},
biN(d,e){var x=e.aa3(D.cp,!0,4).xK(),w=e.gd6()
return A.byx(d,!0,e.gbc(),x,D.Ik,w)},
byy(d,e,f,g,h){var x,w,v,u=A.biM(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",D.Im)
t.m(0,"/Name",new A.e4("/I"+u.a))
t.m(0,"/ColorSpace",D.k9h)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.dq(w)
return u},
biM(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.q(y.N,v)
u.m(0,"/Type",new A.e4("/XObject"))
v=A.wZ(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.L1(e,f,g,new A.Ck(w),!0,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.E(0,x)
x.aqU(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.fL(e))
v.m(0,"/Height",new A.fL(f))
return x},
a2h:function a2h(d,e){this.a=d
this.b=e},
L1:function L1(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.qI$=n
_.qJ$=o
_.qK$=p
_.qL$=q},
a2i:function a2i(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.qI$=i
_.qJ$=j
_.qK$=k
_.qL$=l},
fo:function fo(){},
byA(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.q(y.N,v)
if(f!=null)u.m(0,"/Type",new A.e4(f))
v=A.wZ(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.Cj(new A.Ck(w),e,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.E(0,x)
return x},
Cj:function Cj(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.qI$=k
_.qJ$=l
_.qK$=m
_.qL$=n},
byB(d,e,f){var x,w,v=B.a([],y.Y),u=B.a([],y.R),t=y.N,s=y.K
s=A.wZ(B.ai(["/Type",D.k9c],t,s),s)
x=d.b++
w=d.e
w===$&&B.b()
w=new A.L2(f,v,u,B.q(y.M,y.bS),!1,!1,B.q(t,y.u),B.q(t,y.b0),B.q(t,y.cC),B.q(t,y.aY),!1,d,x,0,s,w,B.a([],y.s),null,null,0)
d.c.E(0,w)
v=d.d
v===$&&B.b()
v.cx.cx.push(w)
return w},
a2l:function a2l(d,e){this.a=d
this.b=e},
L2:function L2(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aXb$=h
_.aXc$=i
_.aPc$=j
_.aPd$=k
_.aPe$=l
_.abJ$=m
_.SD$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.qI$=t
_.qJ$=u
_.qK$=v
_.qL$=w},
aAf:function aAf(){},
QE:function QE(){},
a2j:function a2j(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.qI$=j
_.qJ$=k
_.qK$=l
_.qL$=m},
Cl:function Cl(){},
L3:function L3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ha:function ha(d,e){this.a=d
this.b=e},
baR:function baR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
L4:function L4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Vd:function Vd(d,e){this.a=d
this.b=e},
aoj:function aoj(d,e){this.a=d
this.c=e
this.d=!1},
hJ:function hJ(d,e){this.a=d
this.b=e},
w_:function w_(d){this.a=d},
bfC(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
btj(d,e){var x,w,v=d===-1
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
bnz(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return D.Vn
switch(d.a){case 0:x=f
w=e
break
case 1:v=f.a
u=f.b
t=e.a
x=v/u>t/r?new A.ha(t*u/r,u):new A.ha(v,r*v/t)
w=e
break
case 2:v=f.a
u=f.b
t=e.a
w=v/u>t/r?new A.ha(t,t*u/v):new A.ha(r*v/u,r)
x=f
break
case 3:r=e.a
v=f.a
u=r*f.b/v
w=new A.ha(r,u)
x=new A.ha(v,u*v/r)
break
case 4:v=f.b
u=r*f.a/v
w=new A.ha(u,r)
x=new A.ha(u*v/r,v)
break
case 5:w=new A.ha(Math.min(e.a,f.a),Math.min(r,f.b))
x=w
break
case 6:s=e.a/r
v=f.b
x=r>v?new A.ha(v*s,v):e
r=f.a
if(x.a>r)x=new A.ha(r,r/s)
w=e
break
default:w=null
x=null}return new A.YW(w,x)},
Vc:function Vc(d,e){this.b=d
this.d=e},
aoI:function aoI(){},
I5:function I5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
akq:function akq(){},
akp:function akp(){},
YW:function YW(d,e){this.a=d
this.b=e},
IX:function IX(d,e){this.b=d
this.c=e
this.a=null},
atQ:function atQ(){},
atP:function atP(){},
aCh:function aCh(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Cf:function Cf(d,e){this.a=d
this.b=e},
a2_:function a2_(d,e){this.a=d
this.b=e
this.c=null},
azS:function azS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
bke(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==D.hd&&r!==D.he?j:t
else x=o
if(k==null)w=q!==D.hd&&r===D.he?j:t
else w=k
if(n==null)v=q===D.hd&&r!==D.he?j:t
else v=n
if(l==null)u=q===D.hd&&r===D.he?j:t
else u=l
return new A.aJA(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
Iw:function Iw(d,e){this.a=d
this.b=e},
Iv:function Iv(d,e){this.a=d
this.b=e},
a5h:function a5h(d,e){this.a=d
this.b=e},
a5g:function a5g(d){this.a=d},
aJA:function aJA(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
a5x:function a5x(){},
aUL:function aUL(){},
Aq:function Aq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Br:function Br(){},
a64:function a64(){},
bBy(d){return J.bf_(d,0,null)},
bID(d){var x=A.bIC(d.ags(d.gC(0)).xK(),1)
return x},
bIC(d,e){var x=A.bDx(d,e)
return x},
bDx(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
l+=m}m=C.d.A(m,65521)
l=C.d.A(l,65521)}return(l<<16|m)>>>0},
bIF(d,e){var x,w,v=d.length
if(v>=32)return A.bEi(d,e)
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
bDR(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bEi(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.bno
if(j==null)j=$.bno=A.bDR(D.dF)
x=d.length
w=J.zq(C.t.gaG(d),d.byteOffset,x)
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
oI(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.glK()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.giN()===d.gd6()*v?v:0},
bKy(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.F(d)
d[v]=s
d[t]=u}},
boO(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.bKy(d,w,x,g)},
bnD(d){var x,w="ifd0"
if(!d.gnx().h(0,w).a.ah(274)||d.gnx().h(0,w).gjk()===1)return A.ma(d,!1,!1)
switch(d.gnx().h(0,w).gjk()){case 2:x=A.b6U(A.ma(d,!1,!1))
break
case 3:x=A.bIh(A.ma(d,!1,!1),D.Vv)
break
case 4:x=A.bo2(A.ma(d,!1,!1))
break
case 5:x=A.b6U(A.b6D(d,90,D.dz))
break
case 6:x=A.b6D(d,90,D.dz)
break
case 7:x=A.b6U(A.b6D(d,-90,D.dz))
break
case 8:x=A.b6D(d,-90,D.dz)
break
default:x=A.ma(d,!1,!1)
break}x.e=A.YO(d.gnx())
x.gnx().h(0,w).sjk(null)
return x},
b6D(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.d.A(a7,360)
a6=a6.gBn()?a6:A.bKX(a6)
if(a6.gBn())a8=D.dz
if(C.d.A(a5,90)===0)switch(C.d.b1(a5,90)){case 1:return A.bGn(a6)
case 2:return A.bGl(a6)
case 3:return A.bGm(a6)
default:return A.ma(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gd6()
t=a6.gd6()
s=a6.gbc()
r=a6.gbc()
q=0.5*a6.gd6()
p=0.5*a6.gbc()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdI().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.a([],u):j)[k]
t=C.c.T(s)
h=A.ZZ(i,C.c.T(r),!0,t)
t=l==null
if(!t)l.oB(h)
if(t)l=h
for(t=h.a,t=t.gR(t);t.n();){g=t.gM()
f=g.gjU()
e=g.glq()
d=f-o
a0=e-n
a1=q+d*w+a0*v
a2=p-d*v+a0*w
d=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?null:a0.a
if(a1<(a4==null?0:a4)){d=a3?null:a0.b
d=a2<(d==null?0:d)}}if(d)h.yh(f,e,i.Wu(a1,a2,a8))}}l.toString
return l},
bGn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdI(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.ZZ(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oB(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.oI(t)
if(n>0&&A.oI(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.dm(s.gaG(s))
if(l==null){s=t.a
s=s==null?g:s.gaG(s)
if(s==null)s=C.t.gaG(new Uint8Array(0))
l=J.dm(s)}s=p.a
k=s==null?g:J.dm(s.gaG(s))
if(k==null){s=p.a
s=s==null?g:s.gaG(s)
if(s==null)s=C.t.gaG(new Uint8Array(0))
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
A.bce(l,(o*q+j)*n,m,k,j*i*n,s,n);++j}continue}j=0
for(;;){s=p.a
s=s==null?g:s.b
if(!(j<(s==null?0:s)))break
h=0
for(;;){s=p.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.cF(j,o-h,g)
p.yh(h,j,s==null?new A.eZ():s);++h}++j}}v.toString
return v},
bGl(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdI(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.ma(t,!0,!0)
s=v==null
if(!s)v.oB(n)
if(s)v=n
m=A.oI(t)
if(m>0&&A.oI(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.dm(s.gaG(s))
if(s==null){s=t.a
s=s==null?h:s.gaG(s)
if(s==null)s=C.t.gaG(new Uint8Array(0))
s=J.dm(s)}r=n.a
r=r==null?h:J.dm(r.gaG(r))
if(r==null){r=n.a
r=r==null?h:r.gaG(r)
if(r==null)r=C.t.gaG(new Uint8Array(0))
r=J.dm(r)}A.bce(s,(k-1)*m,-m,r,0,k,m)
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
r=r==null?h:r.cF(p-i,s,h)
n.yh(i,j,r==null?new A.eZ():r);++i}++j}}v.toString
return v},
bGm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdI(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.ZZ(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oB(o)
if(s)v=o
n=A.oI(t)
s=!1
if(n>0)if(A.oI(o)===n){s=t.a
s=s==null?h:s.a
if(s==null)s=0
r=d.a
r=r==null?h:r.a
s=s===(r==null?0:r)}if(s){s=t.a
r=s==null
q=r?h:s.a
m=(q==null?0:q)*n
l=r?h:J.dm(s.gaG(s))
if(l==null){s=t.a
s=s==null?h:s.gaG(s)
if(s==null)s=C.t.gaG(new Uint8Array(0))
l=J.dm(s)}s=o.a
k=s==null?h:J.dm(s.gaG(s))
if(k==null){s=o.a
s=s==null?h:s.gaG(s)
if(s==null)s=C.t.gaG(new Uint8Array(0))
k=J.dm(s)}j=0
for(;;){s=o.a
r=s==null
q=r?h:s.b
if(!(j<(q==null?0:q)))break
q=r?h:s.a
if(q==null)q=0
s=r?h:s.a
if(s==null)s=0
A.bce(l,(p-j)*n,m,k,j*q*n,s,n);++j}continue}j=0
for(;;){s=o.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=p-j
i=0
for(;;){r=o.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.cF(s,i,h)
o.yh(i,j,r==null?new A.eZ():r);++i}++j}}v.toString
return v},
bce(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.F(g)
g[h]=t}},
TW(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
bnU(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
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
bcD(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
n0(d,e,f){var x,w,v,u,t,s=e.gC(e),r=e.gct(),q=d.gcU(),p=q==null?null:q.gct()
if(p==null)p=d.gct()
x=d.gC(d)
if(s===1){w=d.gC(d)>2?d.gf8():d.h(0,0)
e.m(0,0,A.FP(!D.MN.p(0,p)?C.c.aC(w):w,p,r))}else if(s===2){w=x>2?d.gf8():d.h(0,0)
e.m(0,0,A.FP(!D.MN.p(0,p)?C.c.aC(w):w,p,r))
e.m(0,1,A.FP(x===2?d.h(0,1):d.gaB(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.FP(d.h(0,v),p,r))
else if(x===2){u=A.FP(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.FP(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.FP(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
bnK(d,e,f,g,h){var x,w,v=d.gcU(),u=v==null?null:v.gct()
if(u==null)u=d.gct()
v=h==null
x=v?null:h.gct()
f=x==null?f:x
if(f==null)f=d.gct()
x=v?null:h.gC(h)
g=x==null?g:x
if(g==null)g=d.gC(d)
if(e==null)e=0
if(f===u&&g===d.gC(d)){if(v)return d.de()
h.cX(d)
return h}switch(f.a){case 3:if(v)w=new A.vw(new Uint8Array(g))
else w=h
return A.n0(d,w,e)
case 0:return A.n0(d,v?new A.Ae(g,0):h,e)
case 1:return A.n0(d,v?new A.Ag(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Ai(g,new Uint8Array(v))}else w=h
return A.n0(d,w,e)
case 4:if(v)w=new A.Af(new Uint16Array(g))
else w=h
return A.n0(d,w,e)
case 5:if(v)w=new A.Ah(new Uint32Array(g))
else w=h
return A.n0(d,w,e)
case 6:if(v)w=new A.Ac(new Int8Array(g))
else w=h
return A.n0(d,w,e)
case 7:if(v)w=new A.Aa(new Int16Array(g))
else w=h
return A.n0(d,w,e)
case 8:if(v)w=new A.Ab(new Int32Array(g))
else w=h
return A.n0(d,w,e)
case 9:if(v)w=new A.A7(new Uint16Array(g))
else w=h
return A.n0(d,w,e)
case 10:if(v)w=new A.A8(new Float32Array(g))
else w=h
return A.n0(d,w,e)
case 11:if(v)w=new A.A9(new Float64Array(g))
else w=h
return A.n0(d,w,e)}},
f5(d){return d.gC(d)<3?d.gae():0.299*d.gae()+0.587*d.gav()+0.114*d.gaq()},
hu(d){var x,w,v,u=$.be8()
u.$flags&2&&B.F(u)
u[0]=d
x=$.brw()[0]
if(d===0)return x>>>16
if($.h3==null)A.ir()
w=$.bgP.bA()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bw5(x)},
bw5(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|C.d.Dr(t+(C.d.iX(1,x-1)-1)+(C.d.ou(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
ir(){var x,w,v,u,t=$.h3
if(t!=null)return t
x=new Uint32Array(65536)
$.h3=J.beX(C.hN.gaG(x),0,null)
t=new Uint16Array(512)
$.bgP.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.bw6(w)
t=$.h3
t.toString
return t},
bw6(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
b7E(d,e){return A.bJB(d,e,e)},
bJB(d,e,f){var x=0,w=B.A(f),v,u
var $async$b7E=B.B(function(g,h){if(g===1)return B.x(h,w)
for(;;)switch(x){case 0:u=B.dH(null,y.i)
x=3
return B.v(u,$async$b7E)
case 3:v=d.$0()
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$b7E,w)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[5],A)
D=c[11]
A.aLg.prototype={}
A.b2F.prototype={
aOP(d,e,f,g,h){var x=e.a
e.a=D.oj
try{this.aKH(d,e,f,h)}finally{e.a=x}},
aKH(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.fq(w)
v=w*256
for(u=0;t=(u|0)>>>0,C.d.A(v+t,31)!==0;)++u
e.fq(t)
s=d.c
r=A.bID(d)
d.c=s
t=d.gC(0)
A.buR(d,this.a,t,6,e,g)
e.aWy(r)}}
A.yy.prototype={
L(){return"_DeflateFlushMode."+this.b}}
A.anT.prototype={
aBa(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.i(B.c_("Invalid Deflate parameters",null))
w=r.awg(d)
if(w==null)return!1
$.nl.b=w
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
r.bi=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.brg()
x=r.R8
x.a=r.p2
x.c=$.brf()
x=r.RG
x.a=r.p3
x.c=$.bre()
r.a9=r.a4=0
r.X=8
r.a38()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
aua(d){var x,w,v,u,t=this,s=t.x
s===$&&B.b()
if(s!==0)t.Nm()
s=t.a
x=s.c
s=s.d
s===$&&B.b()
w=!0
if(x>=s){s=t.k2
s===$&&B.b()
if(s===0)s=d!==D.nG&&t.c!==666
else s=w}else s=w
if(s){switch($.nl.bA().e){case 0:v=t.aud(d)
break
case 1:v=t.aub(d)
break
case 2:v=t.auc(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===D.kpG){t.hg(2,3)
s=$.b8G()
t.vL(256,s)
t.a97()
x=t.X
x===$&&B.b()
w=t.a9
w===$&&B.b()
if(1+x+10-w<9){t.hg(2,3)
t.vL(256,s)
t.a97()}t.X=7}else{t.a70(0,0,!1)
if(d===D.kpH){s=t.cy
s===$&&B.b()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.b()
x.$flags&2&&B.F(x)
x[u]=0}}}t.Nm()}}if(d!==D.k0)return 0
return 1},
a38(){var x=this,w=x.p1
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
x.y2=x.U=x.b7=x.v=0},
OX(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.b()
if(!(t<=x))break
if(t<x&&A.bgd(d,v[t+1],v[t],r))++t
if(A.bgd(d,u,v[t],r))break
x=v[t]
s&2&&B.F(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.F(v)
v[e]=u},
a5m(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
as9(){var x,w,v=this,u=v.p1
u===$&&B.b()
x=v.p4.b
x===$&&B.b()
v.a5m(u,x)
x=v.p2
x===$&&B.b()
u=v.R8.b
u===$&&B.b()
v.a5m(x,u)
v.RG.Mc(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.b()
if(u[$.be1()[w]*2+1]!==0)break}u=v.b7
u===$&&B.b()
v.b7=u+(3*(w+1)+5+5+4)
return w},
aHy(d,e,f){var x,w,v,u=this
u.hg(d-257,5)
x=e-1
u.hg(x,5)
u.hg(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.b()
u.hg(v[$.be1()[w]*2+1],3)}v=u.p1
v===$&&B.b()
u.a5S(v,d-1)
v=u.p2
v===$&&B.b()
u.a5S(v,x)},
a5S(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.hg(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.b()
p=m*2
n.hg(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.b()
n.hg(q[32]&65535,q[33]&65535)
n.hg(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.b()
n.hg(q[34]&65535,q[35]&65535)
n.hg(t-3,3)}else{q===$&&B.b()
n.hg(q[36]&65535,q[37]&65535)
n.hg(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aFO(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.b()
w=v.x
w===$&&B.b()
C.t.d0(x,w,w+f,d,e)
v.x=v.x+f},
lA(d){var x,w=this.f
w===$&&B.b()
x=this.x
x===$&&B.b()
this.x=x+1
w.$flags&2&&B.F(w)
w[x]=d},
vL(d,e){var x=d*2
this.hg(e[x]&65535,e[x+1]&65535)},
hg(d,e){var x,w=this,v=w.a9
v===$&&B.b()
x=w.a4
if(v>16-e){x===$&&B.b()
v=w.a4=(x|C.d.iX(d,v)&65535)>>>0
w.lA(v)
w.lA(A.jZ(v,8))
w.a4=A.jZ(d,16-w.a9)
w.a9=w.a9+(e-16)}else{x===$&&B.b()
w.a4=(x|C.d.iX(d,v)&65535)>>>0
w.a9=v+e}},
zY(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.b()
x=s.bi
x===$&&B.b()
w=s.y2
w===$&&B.b()
v=A.jZ(d,8)
r.$flags&2&&B.F(r)
r[x+w*2]=v
v=s.f
w=s.bi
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
x=($.be3()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.F(r)
r[x]=w+1
w=s.p2
w===$&&B.b()
x=A.bli(d-1)*2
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
u+=w[t*2]*(5+$.b8E()[t])}u=A.jZ(u,3)
w=s.U
w===$&&B.b()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.b()
return r===x-1},
a0k(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.b()
if(q!==0){x=0
do{q=r.f
q===$&&B.b()
w=r.bi
w===$&&B.b()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.b()
u=q[w+x]&255;++x
if(v===0)r.vL(u,d)
else{t=$.be3()[u]
r.vL(t+256+1,d)
s=$.be2()[t]
if(s!==0)r.hg(u-$.br8()[t],s);--v
t=A.bli(v)
r.vL(t,e)
s=$.b8E()[t]
if(s!==0)r.hg(v-$.br7()[t],s)}}while(x<r.y2)}r.vL(256,d)
r.X=d[513]},
alc(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.b()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.b()
u+=x[w*2];++w}while(w<256){x===$&&B.b()
v+=x[w*2];++w}this.y=v>A.jZ(u,2)?0:1},
a97(){var x=this,w=x.a9
w===$&&B.b()
if(w===16){w=x.a4
w===$&&B.b()
x.lA(w)
x.lA(A.jZ(w,8))
x.a9=x.a4=0}else if(w>=8){w=x.a4
w===$&&B.b()
x.lA(w)
x.a4=A.jZ(x.a4,8)
x.a9=x.a9-8}},
a_p(){var x=this,w=x.a9
w===$&&B.b()
if(w>8){w=x.a4
w===$&&B.b()
x.lA(w)
x.lA(A.jZ(w,8))}else if(w>0){w=x.a4
w===$&&B.b()
x.lA(w)}x.a9=x.a4=0},
pU(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.b()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.b()
r=w-r
w=s.k4
w===$&&B.b()
if(w>0){if(s.y===2)s.alc()
s.p4.Mc(s)
s.R8.Mc(s)
v=s.as9()
w=s.b7
w===$&&B.b()
u=A.jZ(w+3+7,3)
w=s.v
w===$&&B.b()
t=A.jZ(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a70(x,r,d)
else if(t===u){s.hg(2+(d?1:0),3)
s.a0k($.b8G(),$.be5())}else{s.hg(4+(d?1:0),3)
r=s.p4.b
r===$&&B.b()
x=s.R8.b
x===$&&B.b()
s.aHy(r+1,x+1,v+1)
x=s.p1
x===$&&B.b()
r=s.p2
r===$&&B.b()
s.a0k(x,r)}s.a38()
if(d)s.a_p()
s.fr=s.id
s.Nm()},
aud(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.b()
x=r-5
x=65535>x?x:65535
for(r=d===D.nG;;){w=s.k2
w===$&&B.b()
if(w<=1){s.Nd()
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
s.pU(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.b()
if(w-v>=t-262)s.pU(!1)}r=d===D.k0
s.pU(r)
return r?3:1},
a70(d,e,f){var x,w=this
w.hg(f?1:0,3)
w.a_p()
w.X=8
w.lA(e)
w.lA(A.jZ(e,8))
x=(~e>>>0)+65536&65535
w.lA(x)
w.lA(A.jZ(x,8))
x=w.ax
x===$&&B.b()
w.aFO(x,d,e)},
Nd(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
C.t.d0(w,0,x,w,x)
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
r=n.aFW(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.b()
o=C.d.iX(p,o)
v=w[v+1]
w=n.dx
w===$&&B.b()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aub(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.nG,w=$.nl.a,v=0;;){u=m.k2
u===$&&B.b()
if(u<262){m.Nd()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.b()
t=m.dy
t===$&&B.b()
t=C.d.iX(u,t)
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
if(u!==2)m.fx=m.a3G(v)}u=m.fx
u===$&&B.b()
t=m.id
if(u>=3){t===$&&B.b()
o=m.zY(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.nl.b
if(s===$.nl)B.a3(B.wt(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.b()
r=m.dy
r===$&&B.b()
r=C.d.iX(s,r)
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
r=C.d.iX(s,r)
u=t[u+1]
t=m.dx
t===$&&B.b()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.b()
t===$&&B.b()
o=m.zY(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.pU(!1)}x=d===D.k0
m.pU(x)
return x?3:1},
auc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.nG,w=$.nl.a,v=0;;){u=l.k2
u===$&&B.b()
if(u<262){l.Nd()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.b()
t=l.dy
t===$&&B.b()
t=C.d.iX(u,t)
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
if(v!==0){s=$.nl.b
if(s===$.nl)B.a3(B.wt(w))
if(u<s.b){u=l.id
u===$&&B.b()
t=l.Q
t===$&&B.b()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.b()
if(u!==2){u=l.a3G(v)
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
r=C.d.iX(s,r)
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
if(n)l.pU(!1)}else{u=l.go
u===$&&B.b()
if(u!==0){u=l.ax
u===$&&B.b()
t=l.id
t===$&&B.b()
if(l.zY(0,u[t-1]&255))l.pU(!1)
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
l.go=0}x=d===D.k0
l.pU(x)
return x?3:1},
a3G(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.nl.bA().d,g=i.id
g===$&&B.b()
x=i.k3
x===$&&B.b()
w=i.Q
w===$&&B.b()
w-=262
v=g>w?g-w:0
u=$.nl.bA().c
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
if(i.k3>=$.nl.bA().a)h=h>>>2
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
aFW(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.b()
x=w>=x}else x=!0
if(x)return 0
v=r.a.ags(f)
u=v.gC(0)
if(u===0)return 0
t=v.xK()
s=t.length
if(u>s)u=s
C.t.f9(d,e,e+u,t)
r.e+=u
r.d=A.bIF(t,r.d)
return u},
Nm(){var x,w=this,v=w.x
v===$&&B.b()
x=w.f
x===$&&B.b()
w.b.aWx(x,v)
x=w.w
x===$&&B.b()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
awg(d){switch(d){case 0:return new A.lG(0,0,0,0,0)
case 1:return new A.lG(4,4,8,4,1)
case 2:return new A.lG(4,5,16,8,1)
case 3:return new A.lG(4,6,32,32,1)
case 4:return new A.lG(4,4,16,16,2)
case 5:return new A.lG(8,16,32,32,2)
case 6:return new A.lG(8,16,128,128,2)
case 7:return new A.lG(8,32,128,256,2)
case 8:return new A.lG(32,128,258,1024,2)
case 9:return new A.lG(32,258,258,4096,2)}return null}}
A.lG.prototype={}
A.aS_.prototype={
aw5(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.b7
o===$&&B.b()
a0.b7=o+h*(r+i)
if(p){o=a0.v
o===$&&B.b()
a0.v=o+h*(w[k]+i)}}if(m===0)return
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
if(o!==r){k=a0.b7
k===$&&B.b()
a0.b7=k+(r-o)*d[s]
d[p]=r}--l}}},
Mc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.b7
l===$&&B.b()
d.b7=l-1
if(o){l=d.v
l===$&&B.b()
d.v=l-w[n+1]}}h.b=p
for(q=C.d.b1(n,2);q>=1;--q)d.OX(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.F(u)
u[1]=o
d.OX(g,1)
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
d.OX(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aw5(d)
A.bCi(g,p,d.rx)}}
A.b_Q.prototype={}
A.a81.prototype={
abx(d,e,f){var x=d.length,w=A.byh(D.oj,x<32768?x+64:null)
D.kr9.aOP(A.baj(d,D.tV,null,null),w,e,!1,f)
return J.ho(C.t.gaG(w.c),w.c.byteOffset,w.b)},
oQ(d){return this.abx(d,null,15)}}
A.GR.prototype={
L(){return"ByteOrder."+this.b}}
A.au9.prototype={
gC(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){var x=this.b
x.toString
return x[C.d.Y(this.c,e)]},
ama(d,e){var x=this.b
if(x==null)return A.baj(B.a([],y.t),D.tV,null,null)
return A.baj(x,this.a,d,e)},
xK(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gC(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.i(B.dc(v,0,w,"position",null))
return J.ho(C.t.gaG(s),t.b.byteOffset+t.c,x)}}
A.aua.prototype={
ags(d){var x=this,w=x.ama(d,x.c)
x.c=x.c+w.gC(0)
return w}}
A.azf.prototype={
fq(d){var x,w,v=this
if(v.b===v.c.length)v.avq()
x=v.c
w=v.b++
x.$flags&2&&B.F(x)
x[w]=d},
aWx(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.a1h(w-u)
C.t.f9(v,x,w,d)
t.b+=e},
a1h(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.t.f9(x,0,this.b,w)
this.c=x},
avq(){return this.a1h(null)},
gC(d){return this.b}}
A.azg.prototype={
aWy(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===D.oj){x.fq(v)
x.fq(u)
x.fq(t)
x.fq(w)}else{x.fq(w)
x.fq(t)
x.fq(u)
x.fq(v)}}}
A.eb.prototype={
n(){var x=this.b
return++this.a<x.gC(x)},
gM(){return this.b.h(0,this.a)}}
A.m3.prototype={
L(){return"ChannelOrder."+this.b}}
A.A7.prototype={
de(){return new A.A7(new Uint16Array(B.cz(this.a)))},
gct(){return D.hk},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.h3
w=(x!=null?x:A.ir())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hu(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc1(){return this.gae()},
gae(){var x,w=this.a
if(!C.dd.ga_(w)){w=w[0]
x=$.h3
w=(x!=null?x:A.ir())[w]}else w=0
return w},
gav(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.h3
x=(w!=null?w:A.ir())[x]}else if(w>1){x=x[1]
w=$.h3
x=(w!=null?w:A.ir())[x]}else x=0
return x},
gaq(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.h3
x=(w!=null?w:A.ir())[x]}else if(w>2){x=x[2]
w=$.h3
x=(w!=null?w:A.ir())[x]}else x=0
return x},
gaB(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.h3
x=(w!=null?w:A.ir())[x]}else if(w>3){x=x[3]
w=$.h3
x=(w!=null?w:A.ir())[x]}else x=0
return x},
gf8(){return this.a.length===2?this.gae():A.f5(this)},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1}
A.A8.prototype={
de(){return new A.A8(new Float32Array(B.cz(this.a)))},
gct(){return D.hh},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.F(x)
x[e]=f}},
gc1(){var x=this.a
return!C.fo.ga_(x)?x[0]:0},
gae(){var x=this.a
return!C.fo.ga_(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaq(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaB(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gf8(){var x=this.a
if(x.length===2)x=!C.fo.ga_(x)?x[0]:0
else x=A.f5(this)
return x},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1}
A.A9.prototype={
de(){return new A.A9(new Float64Array(B.cz(this.a)))},
gct(){return D.hi},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.F(x)
x[e]=f}},
gc1(){var x=this.a
return!C.hM.ga_(x)?x[0]:0},
gae(){var x=this.a
return!C.hM.ga_(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaq(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaB(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gf8(){var x=this.a
if(x.length===2)x=!C.hM.ga_(x)?x[0]:0
else x=A.f5(this)
return x},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1}
A.Aa.prototype={
de(){return new A.Aa(new Int16Array(B.cz(this.a)))},
gct(){return D.j2},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc1(){var x=this.a
return!C.mF.ga_(x)?x[0]:0},
gae(){var x=this.a
return!C.mF.ga_(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaq(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaB(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf8(){var x=this.a
if(x.length===2)x=!C.mF.ga_(x)?x[0]:0
else x=A.f5(this)
return x},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1}
A.Ab.prototype={
de(){return new A.Ab(new Int32Array(B.cz(this.a)))},
gct(){return D.j3},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc1(){var x=this.a
return!C.cb.ga_(x)?x[0]:0},
gae(){var x=this.a
return!C.cb.ga_(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaq(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaB(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf8(){var x=this.a
if(x.length===2)x=!C.cb.ga_(x)?x[0]:0
else x=A.f5(this)
return x},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1}
A.Ac.prototype={
de(){return new A.Ac(new Int8Array(B.cz(this.a)))},
gct(){return D.j1},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc1(){var x=this.a
return!C.mG.ga_(x)?x[0]:0},
gae(){var x=this.a
return!C.mG.ga_(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaq(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaB(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf8(){var x=this.a
if(x.length===2)x=!C.mG.ga_(x)?x[0]:0
else x=A.f5(this)
return x},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1}
A.Ae.prototype={
de(){var x=this.b
x===$&&B.b()
return new A.Ae(this.a,x)},
gct(){return D.hf},
gcU(){return null},
rO(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.ou(x,7-d)&1}else x=0
return x},
v9(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.b()
this.b=e!==0?(x|C.d.iX(1,d))>>>0:(x&~(C.d.iX(1,d)&255))>>>0},
h(d,e){return this.rO(e)},
m(d,e,f){return this.v9(e,f)},
gc1(){return this.rO(0)},
gae(){return this.rO(0)},
gav(){return this.rO(this.a===2?0:1)},
gaq(){return this.rO(this.a===2?0:2)},
gaB(){return this.rO(this.a===2?1:3)},
gf8(){return this.a===2?this.rO(0):A.f5(this)},
yi(d,e,f,g){var x,w=this
w.v9(0,d)
x=w.a
if(x===2)w.v9(1,g)
else if(x>2){w.v9(1,e)
w.v9(2,f)
w.v9(3,g)}},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
gC(d){return this.a}}
A.Af.prototype={
de(){return new A.Af(new Uint16Array(B.cz(this.a)))},
gct(){return D.j_},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc1(){var x=this.a
return!C.dd.ga_(x)?x[0]:0},
gae(){var x=this.a
return!C.dd.ga_(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaq(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaB(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf8(){var x=this.a
if(x.length===2)x=!C.dd.ga_(x)?x[0]:0
else x=A.f5(this)
return x},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1}
A.Ag.prototype={
de(){var x=this.b
x===$&&B.b()
return new A.Ag(this.a,x)},
gct(){return D.hg},
gcU(){return null},
rP(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.ou(x,6-(d<<1>>>0))&3}else x=0
return x},
va(d,e){var x,w,v
if(d>=this.a)return
x=D.aRd[d]
w=C.c.T(e)
v=this.b
v===$&&B.b()
this.b=(v&x|C.d.iX(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.rP(e)},
m(d,e,f){return this.va(e,f)},
gc1(){return this.rP(0)},
gae(){return this.rP(0)},
gav(){return this.rP(this.a===2?0:1)},
gaq(){return this.rP(this.a===2?0:2)},
gaB(){return this.rP(this.a===2?1:3)},
gf8(){return this.a===2?this.rP(0):A.f5(this)},
yi(d,e,f,g){var x,w=this
w.va(0,d)
x=w.a
if(x===2)w.va(1,g)
else if(x>2){w.va(1,e)
w.va(2,f)
w.va(3,g)}},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
gC(d){return this.a}}
A.Ah.prototype={
de(){return new A.Ah(new Uint32Array(B.cz(this.a)))},
gct(){return D.j0},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc1(){var x=this.a
return!C.hN.ga_(x)?x[0]:0},
gae(){var x=this.a
return!C.hN.ga_(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaq(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaB(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf8(){var x=this.a
if(x.length===2)x=!C.hN.ga_(x)?x[0]:0
else x=A.f5(this)
return x},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1}
A.Ai.prototype={
de(){return new A.Ai(this.a,new Uint8Array(B.cz(this.b)))},
gct(){return D.hj},
gcU(){return null},
rQ(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?C.d.ou(x[0],4-(d<<2>>>0))&15:C.d.ou(x[1],4-((d&1)<<2))&15}return x},
vb(d,e){var x,w,v,u
if(d>=this.a)return
x=C.d.Z(C.c.T(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.F(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.F(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.rQ(e)},
m(d,e,f){return this.vb(e,f)},
gc1(){return this.rQ(0)},
gae(){return this.rQ(0)},
gav(){return this.rQ(this.a===2?0:1)},
gaq(){return this.rQ(this.a===2?0:2)},
gaB(){return this.rQ(this.a===2?1:3)},
gf8(){return this.a===2?this.rQ(0):A.f5(this)},
yi(d,e,f,g){var x,w=this
w.vb(0,d)
x=w.a
if(x===2)w.vb(1,g)
else if(x>2){w.vb(1,e)
w.vb(2,f)
w.vb(3,g)}},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
gC(d){return this.a}}
A.vw.prototype={
aqA(d,e,f,g){var x=this.a
x.$flags&2&&B.F(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
de(){return new A.vw(new Uint8Array(B.cz(this.a)))},
gct(){return D.cp},
gC(d){return this.a.length},
gcU(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gc1(){var x=this.a
return!C.t.ga_(x)?x[0]:0},
gae(){var x=this.a
return!C.t.ga_(x)?x[0]:0},
gav(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gaq(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaB(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:255
return x},
gf8(){var x=this.a
if(x.length===2)x=!C.t.ga_(x)?x[0]:0
else x=A.f5(this)
return x},
gR(d){return new A.eb(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aw(w)}return x},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1}
A.an0.prototype={}
A.VS.prototype={}
A.hZ.prototype={
L(){return"Format."+this.b}}
A.B2.prototype={
L(){return"FormatType."+this.b}}
A.Ig.prototype={
D0(d){var x=$.beF()
if(!x.ah(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dV(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.n();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dV(q,q.r,q.e);q.n();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.D0(o)+"\n"):r+("\t"+j.D0(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dV(q,q.r,q.e);o.n();){m=o.d
r+=m+"\n"
if(!q.ah(m))q.m(0,m,new A.po(B.q(v,u),new A.wj(B.q(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dV(m,m.r,m.e);m.n();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.D0(k)+"\n"):r+("\t"+j.D0(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.YP.prototype={}
A.wj.prototype={
aqJ(d){d.a.aN(0,new A.atF(this))},
ah(d){return this.a.ah(d)},
h(d,e){var x=this.a
if(!x.ah(e))x.m(0,e,new A.po(B.q(y.S,y.r),new A.wj(B.q(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.po.prototype={
aMJ(d){d.a.aN(0,new A.atG(this))
d.b.a.aN(0,new A.atH(this))},
ah(d){return this.a.ah(d)},
h(d,e){if(typeof e=="string")e=D.Hv.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=D.Hv.h(0,e)
if(!B.jg(e))return
if(f instanceof A.Bi)this.a.m(0,e,f)
else{x=$.beF().h(0,e)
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
gjk(){var x=this.a.h(0,274)
return x==null?null:x.T(0)},
sjk(d){this.a.H(0,274)}}
A.pp.prototype={
L(){return"IfdValueType."+this.b}}
A.Bi.prototype={}
A.Z9.prototype={
L(){return"FrameType."+this.b}}
A.iu.prototype={
gdI(){var x=this.x
return x===$?this.x=B.a([],y.g):x},
aqM(d,e,f,g){var x,w,v,u=this,t=d.gct(),s=d.gnP(),r=d.a
u.a0B(g,e,t,s,r==null?null:r.gcU())
t=d.b
if(t!=null)u.b=B.JF(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=B.JF(t,s,s)}u.gdI().push(u)
if(!f){x=d.gdI().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.oB(A.ZZ((v===$?d.x=B.a([],t):v)[w],e,!1,g))}}},
aqK(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.JF(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=B.JF(s,x,x)}t.gdI().push(t)
if(!e&&d.gdI().length>1){w=d.gdI().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.oB(A.ma((u===$?d.x=B.a([],s):u)[v],!1,!1))}}},
aqL(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdI().push(j)
if(a5>4)throw B.i(A.bhe("An Image can only have 1-4 channels."))
if(a5===3)a6=D.oq
else if(a5===4)a6=D.op
else{x=a5===1?D.up:D.uo
a6=x}if(a5===1)a6=D.up
else if(a5===2)a6=D.uo
else if(a5===3){if(a6!==D.oq&&a6!==D.un)a6=D.oq}else if(a5===4)if(a6!==D.uk&&a6!==D.op&&a6!==D.ul&&a6!==D.um)a6=D.op
j.a34(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.dm(x.gaG(x))
v=J.ho(e,f,null)
if(h===D.hf)a9=C.c.dT(b1*a5/8)
else if(h===D.hg){x=C.c.dT(b1*a5/4)
a9=x}else{x=b1*a5
if(h===D.hj)x=C.c.dT(x/2)
else{u=D.k6V.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.giN()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)C.t.f9(w,r,r+s,B.yj(v,q,q+s))
if(a5===3&&a6===D.un)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gae()
o.sae(o.gaq())
o.saq(n)}else{x=a5===4
if(x&&a6===D.ul)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gae()
m=o.gav()
l=o.gaq()
o.sae(o.gaB())
o.sav(l)
o.saq(m)
o.saB(n)}else if(x&&a6===D.um)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gae()
m=o.gav()
l=o.gaq()
o.sae(o.gaB())
o.sav(n)
o.saq(m)
o.saB(l)}else if(x&&a6===D.uk)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gae()
m=o.gav()
l=o.gaq()
k=o.gaB()
o.sae(l)
o.sav(m)
o.saq(n)
o.saB(k)}}},
oB(d){var x=this
d.z=x.gdI().length
if(x.gdI().length===0||C.b.gag(x.gdI())!==d)x.gdI().push(d)
return d},
a34(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.i(B.c_("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.YO(f)
this.a0B(d,e,g,i,j)},
a0B(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=C.c.dT(d*g/8)
w=new A.Bk($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.dT(d/8)
w=new A.Bk($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=C.c.dT(d*(g<<1>>>0)/8)
w=new A.Bm($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.dT(d/4)
w=new A.Bm($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?C.c.dT(d*1.5):C.c.dT(d/2)
w=new A.Bn($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.dT(d/2)
w=new A.Bn($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.pq(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.pq(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Bl(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Bl(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=new A.J6(new Uint32Array(d*e*g),d,e,g)
break
case 6:v.a=new A.J5(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.J3(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.J4(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=new A.J0(new Uint16Array(d*e*g),d,e,g)
break
case 10:v.a=new A.J1(new Float32Array(d*e*g),d,e,g)
break
case 11:v.a=new A.J2(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gd6()+", "+x.gbc()+", "+x.gct().b+", "+x.gnP()+")"},
gd6(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbc(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gct(){var x=this.a
x=x==null?null:x.gct()
return x==null?D.cp:x},
gjA(){var x=this.a
x=x==null?null:x.gjA()
return x==null?D.f9:x},
gnx(){var x=this.e
return x==null?this.e=new A.Ig(B.q(y.N,y.P)):x},
gR(d){var x=this.a
return x.gR(x)},
xK(){var x=this.a
x=x==null?null:J.dm(x.gaG(x))
if(x==null){x=this.a
x=x==null?null:x.gaG(x)
if(x==null)x=C.t.gaG(new Uint8Array(0))
x=J.dm(x)}return x},
gnP(){var x=this.a
x=x==null?null:x.gcU()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gBn(){var x=this.a
return(x==null?null:x.gcU())!=null},
hq(d,e,f,g){var x=this.a
x=x==null?null:x.hq(d,e,f,g)
if(x==null)x=new A.vw(new Uint8Array(0))
return x},
cF(d,e,f){var x=this.a
x=x==null?null:x.cF(d,e,f)
return x==null?new A.eZ():x},
jW(d,e){return this.cF(d,e,null)},
eV(d,e){if(d<0||d>=this.gd6()||e<0||e>=this.gbc())return new A.eZ()
return this.cF(d,e,null)},
Wu(d,e,f){switch(f.a){case 0:return this.eV(C.c.T(d),C.c.T(e))
case 1:case 3:return this.akn(d,e)
case 2:return this.akm(d,e)}},
akn(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=C.c.T(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=C.c.T(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.au0(v,u)
t=e.eV(a0,x)
s=w>=e.gbc()?t:e.eV(a0,w)
r=a1>=e.gd6()?t:e.eV(a1,x)
q=a1>=e.gd6()||w>=e.gbc()?t:e.eV(a1,w)
p=t.gaB()
o=r.gaB()
n=s.gaB()
m=q.gaB()
l=d.$4(p,o,n,m)
if(e.gnP()===2||e.gnP()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gaB()
o=r.gaB()
n=s.gaB()
m=q.gaB()
d=t.gae()
j=r.gae()
i=s.gae()
h=q.gae()
g=A.TW(d,j,i,h,p,o,n,m,v,u,l)
d=t.gav()
j=r.gav()
i=s.gav()
h=q.gav()
f=A.TW(d,j,i,h,p,o,n,m,v,u,l)
d=t.gaq()
j=r.gaq()
i=s.gaq()
h=q.gaq()
return e.hq(g,f,A.TW(d,j,i,h,p,o,n,m,v,u,l),l)}return e.hq(d.$4(t.gae(),r.gae(),s.gae(),q.gae()),d.$4(t.gav(),r.gav(),s.gav(),q.gav()),d.$4(t.gaq(),r.gaq(),s.gaq(),q.gaq()),l)},
akm(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=C.c.T(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=C.c.T(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.au_()
r=e8.eV(f0,x)
q=r.gaB()
p=f1<0
o=!p
n=!o||w<0?r:e8.eV(f1,w)
m=w<0
l=m?r:e8.eV(f0,w)
k=m||f2>=e8.gd6()?r:e8.eV(f2,w)
j=f3>=e8.gd6()||m?r:e8.eV(f3,w)
i=n.gaB()
h=l.gaB()
g=k.gaB()
f=j.gaB()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.eV(f1,x)
a1=f2>=e8.gd6()?r:e8.eV(f2,x)
a2=f3>=e8.gd6()?r:e8.eV(f3,x)
a3=a0.gaB()
a4=a1.gaB()
a5=a2.gaB()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gbc()?r:e8.eV(f1,v)
a9=v>=e8.gbc()?r:e8.eV(f0,v)
b0=f2>=e8.gd6()||v>=e8.gbc()?r:e8.eV(f2,v)
b1=f3>=e8.gd6()||v>=e8.gbc()?r:e8.eV(f3,v)
b2=a8.gaB()
b3=a9.gaB()
b4=b0.gaB()
b5=b1.gaB()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gbc()?r:e8.eV(f1,u)
b9=u>=e8.gbc()?r:e8.eV(f0,u)
c0=f2>=e8.gd6()||u>=e8.gbc()?r:e8.eV(f2,u)
c1=f3>=e8.gd6()||u>=e8.gbc()?r:e8.eV(f3,u)
c2=b8.gaB()
c3=b9.gaB()
c4=c0.gaB()
c5=c1.gaB()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjA()!==D.li
p=e8.a
d0=p==null?null:p.gd4()
if(d0==null)d0=0
d1=e8.gjA()===D.lh?-d0-1:0
if(e8.gnP()===2||e8.gnP()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aKB(B.a([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
d3=e9.$5(t,n.gae(),l.gae(),k.gae(),j.gae())
d4=e9.$5(t,n.gav(),l.gav(),k.gav(),j.gav())
d5=e9.$5(t,n.gaq(),l.gaq(),k.gaq(),j.gaq())
d6=e9.$5(t,a0.gae(),r.gae(),a1.gae(),a2.gae())
d7=e9.$5(t,a0.gav(),r.gav(),a1.gav(),a2.gav())
d8=e9.$5(t,a0.gaq(),r.gaq(),a1.gaq(),a2.gaq())
d9=e9.$5(t,a8.gae(),a9.gae(),b0.gae(),b1.gae())
e0=e9.$5(t,a8.gav(),a9.gav(),b0.gav(),b1.gav())
e1=e9.$5(t,a8.gaq(),a9.gaq(),b0.gaq(),b1.gaq())
e2=e9.$5(t,b8.gae(),b9.gae(),c0.gae(),c1.gae())
e3=e9.$5(t,b8.gav(),b9.gav(),c0.gav(),c1.gav())
e4=e9.$5(t,b8.gaq(),b9.gaq(),c0.gaq(),c1.gaq())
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
return e8.hq(e9,p,o,m)}return e8.hq(e5,e6,e7,c8)},
aKB(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gaB()
p[w]=v
if(v!==0)x=(x|C.d.kZ(1,w))>>>0}u=A.bnU(p,e,f)
for(w=0;w<16;++w){t=d[w].gae()
o[w]=t}s=A.bae(A.bcD(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gav()
o[w]=t}r=A.bae(A.bcD(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gaq()
o[w]=t}q=A.bae(A.bcD(o,p,u,g),o,x)
if(!h)return this.hq(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.hq(s,r,q,t)},
yh(d,e,f){var x=this.a,w=x==null?null:x.gcU()
if(w!=null){x=this.a
if(x!=null)x.kF(d,e,A.U2(w,f))
return}x=this.a
if(x!=null)x.i4(d,e,f.gae(),f.gav(),f.gaq(),f.gaB())},
aa3(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gct()
x=D.HW.h(0,a3)
w=!1
if(a3===a1.gct())if(a5===a1.gnP()){v=a1.a
w=(v==null?a2:v.gcU())==null}if(w){u=A.ma(a1,!1,!1)
return u}w=a1.gdI()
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
p=p==null?a2:A.YO(p)
u=A.bac(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.JF(q,v,v):a2
q=u.a
n=q==null?a2:q.gcU()
q=u.a
q=q==null?a2:q.gcU()
m=q==null?a2:q.gct()
if(m==null)m=a3
if(n!=null){l=B.q(s,s)
q=r.a
k=q==null?a2:q.cF(0,0,a2)
if(k==null)k=new A.eZ()
for(q=u.a,q=q.gR(q),p=n.b>3,j=0;q.n();){i=q.gM()
h=C.c.aC(k.gll()*255)
g=C.c.aC(k.gkB()*255)
f=C.c.aC(k.gl4()*255)
e=p?C.c.aC(k.gl1()*255):0
d=(C.d.Z(h,0,255)|C.d.Z(g,0,255)<<8|C.d.Z(f,0,255)<<16|C.d.Z(e,0,255)<<24)>>>0
if(l.ah(d)){o=l.h(0,d)
o.toString
i.sc1(o)}else{l.m(0,d,j)
i.sc1(j)
a0=A.bnK(k,x,m,a5,a2)
if(p)n.aWH(j,a0.gae(),a0.gav(),a0.gaq(),a0.gaB())
else n.aWG(j,a0.gae(),a0.gav(),a0.gaq());++j}k.n()}}else if(!A.bwU(r,u,x))A.bhh(r,u,x)
t=u
break}t.toString
return t},
aMH(d,e){return this.aa3(null,d,e)}}
A.i3.prototype={
gcU(){return null}}
A.J0.prototype={
lN(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.cz(w))
return new A.J0(w,x.a,x.b,x.c)},
gct(){return D.hk},
gjA(){return D.li},
gaG(d){return C.dd.gaG(this.d)},
glK(){return 16},
giN(){return this.a*this.c*2},
gR(d){return A.biR(this)},
gC(d){return this.d.byteLength},
gd4(){return 1},
hq(d,e,f,g){var x=new Uint16Array(4),w=new A.A7(x)
x[0]=A.hu(d)
x[1]=A.hu(e)
x[2]=A.hu(f)
x[3]=A.hu(g)
x=w
return x},
cF(d,e,f){var x,w
if(f==null||!(f instanceof A.x_)||f.d!==this)f=A.biR(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x=this.c,w=this.d,v=A.hu(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i4(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hu(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=A.hu(i)
else if(x>2){v[w+1]=A.hu(g)
v[w+2]=A.hu(h)
if(x>3)v[w+3]=A.hu(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.J1.prototype={
lN(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.cz(w))
return new A.J1(w,x.a,x.b,x.c)},
gct(){return D.hh},
gjA(){return D.li},
gaG(d){return C.fo.gaG(this.d)},
glK(){return 32},
gR(d){return A.biS(this)},
gC(d){return this.d.byteLength},
gd4(){return 1},
giN(){return this.a*this.c*4},
hq(d,e,f,g){var x=A.bu7(d,e,f,g)
return x},
cF(d,e,f){var x,w
if(f==null||!(f instanceof A.x0)||f.d!==this)f=A.biS(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=f},
i4(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.F(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.J2.prototype={
lN(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.cz(w))
return new A.J2(w,x.a,x.b,x.c)},
gct(){return D.hi},
gjA(){return D.li},
gaG(d){return C.hM.gaG(this.d)},
gC(d){return this.d.byteLength},
glK(){return 64},
gR(d){return A.biT(this)},
gd4(){return 1},
giN(){return this.a*this.c*8},
hq(d,e,f,g){var x=new Float64Array(4),w=new A.A9(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cF(d,e,f){var x,w
if(f==null||!(f instanceof A.x1)||f.d!==this)f=A.biT(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=f},
i4(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.F(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.J3.prototype={
lN(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.cz(w))
return new A.J3(w,x.a,x.b,x.c)},
gct(){return D.j2},
gjA(){return D.lh},
gaG(d){return C.mF.gaG(this.d)},
gR(d){return A.biU(this)},
gC(d){return this.d.byteLength},
gd4(){return 32767},
glK(){return 16},
giN(){return this.a*this.c*2},
hq(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int16Array(4),s=new A.Aa(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cF(d,e,f){var x,w
if(f==null||!(f instanceof A.x2)||f.d!==this)f=A.biU(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i4(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.J4.prototype={
lN(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.cz(w))
return new A.J4(w,x.a,x.b,x.c)},
gct(){return D.j3},
gjA(){return D.lh},
gaG(d){return C.cb.gaG(this.d)},
glK(){return 32},
giN(){return this.a*this.c*4},
gR(d){return A.biV(this)},
gC(d){return this.d.byteLength},
gd4(){return 2147483647},
hq(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int32Array(4),s=new A.Ab(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cF(d,e,f){var x,w
if(f==null||!(f instanceof A.x3)||f.d!==this)f=A.biV(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i4(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.J5.prototype={
lN(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.cz(w))
return new A.J5(w,x.a,x.b,x.c)},
gct(){return D.j1},
gjA(){return D.lh},
gaG(d){return C.mG.gaG(this.d)},
giN(){return this.a*this.c},
gR(d){return A.biW(this)},
gC(d){return this.d.byteLength},
gd4(){return 127},
glK(){return 8},
hq(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Int8Array(4),s=new A.Ac(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cF(d,e,f){var x,w
if(f==null||!(f instanceof A.x4)||f.d!==this)f=A.biW(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.F(w)
w[e*(this.a*x)+d*x]=v},
i4(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.Bk.prototype={
aWL(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aA()
this.d=x},
lN(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cz(v))}x=w.f
x=x==null?null:x.de()
return new A.Bk(v,w.e,x,w.a,w.b,w.c)},
gct(){return D.hf},
gjA(){return D.f9},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gd4(){var x=this.f
x=x==null?null:x.gd4()
return x==null?1:x},
gaG(d){var x=this.d
x===$&&B.b()
return C.t.gaG(x)},
glK(){return 1},
gR(d){return A.aAG(this)},
hq(d,e,f,g){var x=new A.Ae(4,0)
x.yi(C.c.T(d),C.c.T(e),C.c.T(f),C.c.T(g))
return x},
cF(d,e,f){if(f==null||!(f instanceof A.x5)||f.f!==this)f=A.aAG(this)
f.mm(d,e)
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aAG(w):x).mm(d,e)
w.r.ic(0,f)},
i4(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aAG(v):x).mm(d,e)
x=v.r
w=x.f.c
if(w>0){x.ic(0,f)
if(w===2)x.ic(1,i)
else if(w>2){x.ic(1,g)
x.ic(2,h)
if(w>3)x.ic(3,i)}}},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
giN(){return this.e},
gcU(){return this.f}}
A.Bl.prototype={
lN(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.cz(v))
x=w.e
x=x==null?null:x.de()
return new A.Bl(v,x,w.a,w.b,w.c)},
gct(){return D.j_},
gjA(){return D.f9},
gaG(d){return C.dd.gaG(this.d)},
glK(){return 16},
gd4(){var x=this.e
x=x==null?null:x.gd4()
return x==null?65535:x},
giN(){return this.a*this.c*2},
gR(d){return A.biX(this)},
gC(d){return this.d.byteLength},
hq(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Uint16Array(4),s=new A.Af(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cF(d,e,f){var x,w
if(f==null||!(f instanceof A.x6)||f.d!==this)f=A.biX(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i4(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gcU(){return this.e}}
A.Bm.prototype={
aWM(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aA()
this.d=x},
lN(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cz(v))}x=w.f
x=x==null?null:x.de()
return new A.Bm(v,w.e,x,w.a,w.b,w.c)},
gct(){return D.hg},
gjA(){return D.f9},
glK(){return 2},
gaG(d){var x=this.d
x===$&&B.b()
return C.t.gaG(x)},
gR(d){return A.aAH(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gd4(){var x=this.f
x=x==null?null:x.gd4()
return x==null?3:x},
hq(d,e,f,g){var x=new A.Ag(4,0)
x.yi(C.c.T(d),C.c.T(e),C.c.T(f),C.c.T(g))
return x},
cF(d,e,f){if(f==null||!(f instanceof A.x7)||f.f!==this)f=A.aAH(this)
f.mm(d,e)
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aAH(w):x).mm(d,e)
w.r.ie(0,f)},
i4(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aAH(v):x).mm(d,e)
x=v.r
w=x.f.c
if(w>0){x.ie(0,f)
if(w===2)x.ie(1,i)
else if(w>2){x.ie(1,g)
x.ie(2,h)
if(w>3)x.ie(3,i)}}},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
giN(){return this.e},
gcU(){return this.f}}
A.J6.prototype={
lN(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.cz(w))
return new A.J6(w,x.a,x.b,x.c)},
gct(){return D.j0},
gjA(){return D.f9},
gaG(d){return C.hN.gaG(this.d)},
giN(){return this.a*this.c*4},
glK(){return 32},
gd4(){return 4294967295},
gR(d){return A.biY(this)},
gC(d){return this.d.byteLength},
hq(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new Uint32Array(4),s=new A.Ah(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cF(d,e,f){var x,w
if(f==null||!(f instanceof A.x8)||f.d!==this)f=A.biY(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
i4(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.Bn.prototype={
aWN(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aA()
this.d=x},
lN(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cz(v))}x=w.f
x=x==null?null:x.de()
return new A.Bn(v,w.e,x,w.a,w.b,w.c)},
gct(){return D.hj},
gjA(){return D.f9},
gaG(d){var x=this.d
x===$&&B.b()
return C.t.gaG(x)},
gR(d){return A.aAI(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gd4(){var x=this.f
x=x==null?null:x.gd4()
return x==null?15:x},
glK(){return 4},
hq(d,e,f,g){var x=C.c.T(d),w=C.c.T(e),v=C.c.T(f),u=C.c.T(g),t=new A.Ai(4,new Uint8Array(2))
t.yi(x,w,v,u)
x=t
return x},
cF(d,e,f){if(f==null||!(f instanceof A.x9)||f.e!==this)f=A.aAI(this)
f.mm(d,e)
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aAI(w):x).mm(d,e)
w.r.ii(0,f)},
i4(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aAI(v):x).mm(d,e)
x=v.r
w=x.e.c
if(w>0){x.ii(0,f)
if(w===2)x.ii(1,i)
else if(w>2){x.ii(1,g)
x.ii(2,h)
if(w>3)x.ii(3,i)}}},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
giN(){return this.e},
gcU(){return this.f}}
A.pq.prototype={
lN(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.cz(v))
x=w.e
x=x==null?null:x.de()
return new A.pq(v,x,w.a,w.b,w.c)},
gct(){return D.cp},
gjA(){return D.f9},
gaG(d){return C.t.gaG(this.d)},
giN(){return this.a*this.c},
glK(){return 8},
gR(d){return A.biZ(this)},
gC(d){return this.d.byteLength},
gd4(){var x=this.e
x=x==null?null:x.gd4()
return x==null?255:x},
hq(d,e,f,g){var x=C.c.T(C.c.Z(d,0,255)),w=C.c.T(C.c.Z(e,0,255)),v=C.c.T(C.c.Z(f,0,255)),u=C.c.T(C.c.Z(g,0,255)),t=new A.VS(new Uint8Array(4))
t.aqA(x,w,v,u)
x=t
return x},
cF(d,e,f){var x,w
if(f==null||!(f instanceof A.xa)||f.d!==this)f=A.biZ(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jW(d,e){return this.cF(d,e,null)},
kF(d,e,f){var x=this.c,w=this.d,v=C.c.T(f)
w.$flags&2&&B.F(w)
w[e*(this.a*x)+d*x]=v},
i4(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.c.T(i)
else if(x>2){v[w+1]=C.c.T(g)
v[w+2]=C.c.T(h)
if(x>3)v[w+3]=C.c.T(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gcU(){return this.e}}
A.Bx.prototype={
L(){return"Interpolation."+this.b}}
A.x_.prototype={
de(){var x=this
return new A.x_(x.a,x.b,x.c,x.d)},
gct(){return D.hk},
gC(d){return this.d.c},
gcU(){return null},
gjU(){return this.a},
glq(){return this.b},
gM(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.h3
w=(x!=null?x:A.ir())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hu(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc1(){return this.gae()},
sc1(d){this.sae(d)},
gae(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.h3
w=(x!=null?x:A.ir())[w]}else w=0
return w},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hu(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.h3
x=(w!=null?w:A.ir())[x]}else if(w>1){x=x.d[this.c+1]
w=$.h3
x=(w!=null?w:A.ir())[x]}else x=0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hu(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=A.hu(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gaq(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.h3
x=(w!=null?w:A.ir())[x]}else if(w>2){x=x.d[this.c+2]
w=$.h3
x=(w!=null?w:A.ir())[x]}else x=0
return x},
saq(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hu(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=A.hu(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaB(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.h3
x=(w!=null?w:A.ir())[x]}else if(w>3){x=x.d[this.c+3]
w=$.h3
x=(w!=null?w:A.ir())[x]}else x=1
return x},
saB(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hu(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.hu(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gae()/1},
gkB(){return this.gav()/1},
gl4(){return this.gaq()/1},
gl1(){return this.gaB()/1},
gf8(){return this.d.c===2?this.gae():A.f5(this)},
cX(d){var x=this
if(x.d.c>0){x.sae(d.gae())
x.sav(d.gav())
x.saq(d.gaq())
x.saB(d.gaB())}},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x_){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x0.prototype={
de(){var x=this
return new A.x0(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.hh},
gjU(){return this.a},
glq(){return this.b},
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
gc1(){return this.gae()},
sc1(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.F(w)
w[x]=d}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+1]=d}},
gaq(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saq(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+2]=d}},
gaB(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saB(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+3]=d}},
gll(){return this.gae()/1},
gkB(){return this.gav()/1},
gl4(){return this.gaq()/1},
gl1(){return this.gaB()/1},
gf8(){return this.d.c===2?this.gae():A.f5(this)},
cX(d){var x=this
x.sae(d.gae())
x.sav(d.gav())
x.saq(d.gaq())
x.saB(d.gaB())},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x0){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x1.prototype={
de(){var x=this
return new A.x1(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.hi},
gjU(){return this.a},
glq(){return this.b},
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
gc1(){return this.gae()},
sc1(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.F(w)
w[x]=d}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+1]=d}},
gaq(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saq(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+2]=d}},
gaB(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saB(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.F(x)
x[w+3]=d}},
gll(){return this.gae()/1},
gkB(){return this.gav()/1},
gl4(){return this.gaq()/1},
gl1(){return this.gaB()/1},
gf8(){return this.d.c===2?this.gae():A.f5(this)},
cX(d){var x=this
x.sae(d.gae())
x.sav(d.gav())
x.saq(d.gaq())
x.saB(d.gaB())},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x1){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x2.prototype={
de(){var x=this
return new A.x2(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.j2},
gjU(){return this.a},
glq(){return this.b},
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
w=C.c.T(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc1(){return this.gae()},
sc1(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gaq(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saq(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaB(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:32767
return x},
saB(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gae()/32767},
gkB(){return this.gav()/32767},
gl4(){return this.gaq()/32767},
gl1(){return this.gaB()/32767},
gf8(){return this.d.c===2?this.gae():A.f5(this)},
cX(d){var x=this
x.sae(d.gae())
x.sav(d.gav())
x.saq(d.gaq())
x.saB(d.gaB())},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x2){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x3.prototype={
de(){var x=this
return new A.x3(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.j3},
gjU(){return this.a},
glq(){return this.b},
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
w=C.c.T(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc1(){return this.gae()},
sc1(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gaq(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saq(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaB(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:2147483647
return x},
saB(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gae()/2147483647},
gkB(){return this.gav()/2147483647},
gl4(){return this.gaq()/2147483647},
gl1(){return this.gaB()/2147483647},
gf8(){return this.d.c===2?this.gae():A.f5(this)},
cX(d){var x=this
x.sae(d.gae())
x.sav(d.gav())
x.saq(d.gaq())
x.saB(d.gaB())},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x3){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x4.prototype={
de(){var x=this
return new A.x4(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.j1},
gjU(){return this.a},
glq(){return this.b},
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
w=C.c.T(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc1(){return this.gae()},
sc1(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gaq(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saq(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaB(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:127
return x},
saB(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gae()/127},
gkB(){return this.gav()/127},
gl4(){return this.gaq()/127},
gl1(){return this.gaB()/127},
gf8(){return this.d.c===2?this.gae():A.f5(this)},
cX(d){var x=this
x.sae(d.gae())
x.sav(d.gav())
x.saq(d.gaq())
x.saB(d.gaB())},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x4){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x5.prototype={
de(){var x=this
return new A.x5(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.f.f},
gct(){return D.hf},
gjU(){return this.a},
glq(){return this.b},
mm(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+C.d.bL(x,3)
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
w.c=w.e+C.d.bL(v,3)}v=w.c
u=u.d
u===$&&B.b()
return v<u.byteLength},
Fw(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
if(w>=x.length)return 0
return C.d.ou(x[w],v)&1},
kb(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Fw(d):0
else x=w.CO(this.Fw(0),d)
return x},
ic(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.Z(C.c.T(e),0,1)
s=D.d1v[w]
v=C.d.iX(t,w)
r=r.d
r.$flags&2&&B.F(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kb(e)},
m(d,e,f){return this.ic(e,f)},
gc1(){return this.Fw(0)},
sc1(d){this.ic(0,d)},
gae(){return this.kb(0)},
sae(d){this.ic(0,d)},
gav(){return this.f.c===2?this.kb(0):this.kb(1)},
sav(d){this.ic(this.f.c===2?0:1,d)},
gaq(){return this.f.c===2?this.kb(0):this.kb(2)},
saq(d){this.ic(this.f.c===2?0:2,d)},
gaB(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.uF(x.Fw(0))
else{v=w.c
if(v===2)w=x.kb(1)
else w=v<4?w.gd4():x.kb(3)}return w},
saB(d){this.ic(this.f.c===2?1:3,d)},
gll(){return this.kb(0)/this.f.gd4()},
gkB(){return this.gav()/this.f.gd4()},
gl4(){return this.gaq()/this.f.gd4()},
gl1(){return this.gaB()/this.f.gd4()},
gf8(){return this.f.c===2?this.kb(0):A.f5(this)},
cX(d){var x=this,w=x.f,v=w.f
if(v!=null)x.ic(0,A.U2(v,d))
else{x.ic(0,d.gae())
v=d.gav()
w=w.c===2
x.ic(w?0:1,v)
v=d.gaq()
x.ic(w?0:2,v)
v=d.gaB()
x.ic(w?1:3,v)}},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x5){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bd(e)
if(x.gC(e)!==v)return!1
if(u.kb(0)!==x.h(e,0))return!1
if(v>1){if(u.kb(1)!==x.h(e,1))return!1
if(v>2){if(u.kb(2)!==x.h(e,2))return!1
if(v>3)if(u.kb(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x6.prototype={
de(){var x=this
return new A.x6(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.d.e},
gct(){return D.j_},
gjU(){return this.a},
glq(){return this.b},
gM(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eA(d){var x=this.d,w=x.e
if(w!=null)x=w.CO(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eA(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc1(){return this.d.d[this.c]},
sc1(d){this.sae(d)},
gae(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.KO(x.d[this.c])
return x},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gav(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.KH(w.d[x.c])
return w},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gaq(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.KC(w.d[x.c])
return w},
saq(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaB(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:w.gd4()}else w=v.uF(w.d[x.c])
return w},
saB(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gae()/this.d.gd4()},
gkB(){return this.gav()/this.d.gd4()},
gl4(){return this.gaq()/this.d.gd4()},
gl1(){return this.gaB()/this.d.gd4()},
gf8(){return this.d.c===2?this.gae():A.f5(this)},
cX(d){var x=this,w=x.d.e
if(w!=null)x.sae(A.U2(w,d))
else{x.sae(d.gae())
x.sav(d.gav())
x.saq(d.gaq())
x.saB(d.gaB())}},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x6){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bd(e)
if(x.gC(e)!==v)return!1
if(u.eA(0)!==x.h(e,0))return!1
if(v>1){if(u.eA(1)!==x.h(e,1))return!1
if(v>2){if(u.eA(2)!==x.h(e,2))return!1
if(v>3)if(u.eA(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x7.prototype={
de(){var x=this
return new A.x7(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.f.f},
gct(){return D.hg},
ga9b(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gjU(){return this.a},
glq(){return this.b},
mm(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.ga9b()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+C.d.bL(v,3)
u.d=v&7},
gM(){return this},
n(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.ga9b()
x.d=w&7
x.c=x.e+C.d.bL(w,3)}w=x.c
v=v.d
v===$&&B.b()
return w<v.length},
Fx(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
return C.d.ou(x[w],v)&3},
kc(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Fx(d):0
else x=w.CO(this.Fx(0),d)
return x},
ie(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.Z(C.c.T(e),0,3)
s=D.afD[C.d.bL(w,1)]
v=C.d.iX(t,w)
r=r.d
r.$flags&2&&B.F(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kc(e)},
m(d,e,f){return this.ie(e,f)},
gc1(){return this.Fx(0)},
sc1(d){this.ie(0,d)},
gae(){return this.kc(0)},
sae(d){this.ie(0,d)},
gav(){return this.f.c===2?this.kc(0):this.kc(1)},
sav(d){this.ie(this.f.c===2?0:1,d)},
gaq(){return this.f.c===2?this.kc(0):this.kc(2)},
saq(d){this.ie(this.f.c===2?0:2,d)},
gaB(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.uF(x.Fx(0))
else{v=w.c
if(v===2)w=x.kc(1)
else w=v<4?w.gd4():x.kc(3)}return w},
saB(d){this.ie(this.f.c===2?1:3,d)},
gll(){return this.kc(0)/this.f.gd4()},
gkB(){return this.gav()/this.f.gd4()},
gl4(){return this.gaq()/this.f.gd4()},
gl1(){return this.gaB()/this.f.gd4()},
gf8(){return this.f.c===2?this.kc(0):A.f5(this)},
cX(d){var x=this,w=x.f,v=w.f
if(v!=null)x.ie(0,A.U2(v,d))
else{x.ie(0,d.gae())
v=d.gav()
w=w.c===2
x.ie(w?0:1,v)
v=d.gaq()
x.ie(w?0:2,v)
v=d.gaB()
x.ie(w?1:3,v)}},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x7){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bd(e)
if(x.gC(e)!==v)return!1
if(u.kc(0)!==x.h(e,0))return!1
if(v>1){if(u.kc(1)!==x.h(e,1))return!1
if(v>2){if(u.kc(2)!==x.h(e,2))return!1
if(v>3)if(u.kc(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x8.prototype={
de(){var x=this
return new A.x8(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcU(){return null},
gct(){return D.j0},
gjU(){return this.a},
glq(){return this.b},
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
w=C.c.T(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc1(){return this.gae()},
sc1(d){this.sae(d)},
gae(){var x=this.d
return x.c>0?x.d[this.c]:0},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gaq(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
saq(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaB(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:4294967295
return x},
saB(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gae()/4294967295},
gkB(){return this.gav()/4294967295},
gl4(){return this.gaq()/4294967295},
gl1(){return this.gaB()/4294967295},
gf8(){return this.d.c===2?this.gae():A.f5(this)},
cX(d){var x=this
x.sae(d.gae())
x.sav(d.gav())
x.saq(d.gaq())
x.saB(d.gaB())},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x8){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.x9.prototype={
de(){var x=this
return new A.x9(x.a,x.b,x.c,x.d,x.e)},
gC(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.e.f},
gct(){return D.hj},
gjU(){return this.a},
glq(){return this.b},
mm(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.e
w=x.c*4
v=x.e
if(w===4)x=e*v+C.d.bL(d,1)
else if(w===8)x=e*v+d
else{x=e*v
x=w===16?x+(d<<1>>>0):x+C.d.bL(d*w,3)}u.c=x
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
Fy(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.b()
return C.d.ou(x[w],v)&15},
k9(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Fy(d):0
else x=w.CO(this.Fy(0),d)
return x},
ii(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.Z(C.c.T(e),0,15)
s=w===4?15:240
v=C.d.iX(t,w)
r=r.d
r.$flags&2&&B.F(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.k9(e)},
m(d,e,f){return this.ii(e,f)},
gc1(){return this.Fy(0)},
sc1(d){this.ii(0,d)},
gae(){return this.k9(0)},
sae(d){this.ii(0,d)},
gav(){return this.e.c===2?this.k9(0):this.k9(1)},
sav(d){this.ii(this.e.c===2?0:1,d)},
gaq(){return this.e.c===2?this.k9(0):this.k9(2)},
saq(d){this.ii(this.e.c===2?0:2,d)},
gaB(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.uF(x.Fy(0))
else{v=w.c
if(v===2)w=x.k9(1)
else w=v<4?w.gd4():x.k9(3)}return w},
saB(d){this.ii(this.e.c===2?1:3,d)},
gll(){return this.k9(0)/this.e.gd4()},
gkB(){return this.gav()/this.e.gd4()},
gl4(){return this.gaq()/this.e.gd4()},
gl1(){return this.gaB()/this.e.gd4()},
gf8(){return this.e.c===2?this.k9(0):A.f5(this)},
cX(d){var x=this,w=x.e,v=w.f
if(v!=null)x.ii(0,A.U2(v,d))
else{x.ii(0,d.gae())
v=d.gav()
w=w.c===2
x.ii(w?0:1,v)
v=d.gaq()
x.ii(w?0:2,v)
v=d.gaB()
x.ii(w?1:3,v)}},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x9){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){v=u.e.c
x=J.bd(e)
if(x.gC(e)!==v)return!1
if(u.k9(0)!==x.h(e,0))return!1
if(v>1){if(u.k9(1)!==x.h(e,1))return!1
if(v>2){if(u.k9(2)!==x.h(e,2))return!1
if(v>3)if(u.k9(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.xa.prototype={
de(){var x=this
return new A.xa(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcU(){return this.d.e},
gct(){return D.cp},
gjU(){return this.a},
glq(){return this.b},
gM(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eA(d){var x=this.d,w=x.e
if(w!=null)x=w.CO(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eA(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.T(C.c.Z(f,0,255))
v.$flags&2&&B.F(v)
v[x+e]=w}},
gc1(){return this.d.d[this.c]},
sc1(d){var x=this.d.d,w=this.c,v=C.c.T(C.c.Z(d,0,255))
x.$flags&2&&B.F(x)
x[w]=v},
gae(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.KO(x.d[this.c])
return x},
sae(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.T(C.c.Z(d,0,255))
v.$flags&2&&B.F(v)
v[x]=w}},
gav(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.KH(w.d[x.c])
return w},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.Z(d,0,255))
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.T(C.c.Z(d,0,255))
w.$flags&2&&B.F(w)
w[v+1]=x}},
gaq(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.KC(w.d[x.c])
return w},
saq(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.Z(d,0,255))
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.T(C.c.Z(d,0,255))
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaB(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.uF(w.d[x.c])
return w},
saB(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.T(C.c.Z(d,0,255))
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.T(C.c.Z(d,0,255))
w.$flags&2&&B.F(w)
w[v+3]=x}},
gll(){return this.gae()/this.d.gd4()},
gkB(){return this.gav()/this.d.gd4()},
gl4(){return this.gaq()/this.d.gd4()},
gl1(){return this.gaB()/this.d.gd4()},
gf8(){return this.d.c===2?this.gae():A.f5(this)},
cX(d){var x=this,w=x.d.e
if(w!=null)x.sc1(A.U2(w,d))
else{x.sae(d.gae())
x.sav(d.gav())
x.saq(d.gaq())
x.saB(d.gaB())}},
gR(d){return new A.eb(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xa){x=B.R(u,B.m(u).i("o.E"))
x=B.aw(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aw(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bd(e)
if(x.gC(e)!==v)return!1
if(u.eA(0)!==x.h(e,0))return!1
if(v>1){if(u.eA(1)!==x.h(e,1))return!1
if(v>2){if(u.eA(2)!==x.h(e,2))return!1
if(v>3)if(u.eA(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aw(x)},
$ic9:1,
$ic7:1}
A.eZ.prototype={
de(){return new A.eZ()},
gjU(){return 0},
glq(){return 0},
gC(d){return 0},
gct(){return D.cp},
gcU(){return null},
h(d,e){return 0},
m(d,e,f){},
gc1(){return 0},
sc1(d){},
gae(){return 0},
sae(d){},
gav(){return 0},
sav(d){},
gaq(){return 0},
saq(d){},
gaB(){return 0},
saB(d){},
gll(){return 0},
gkB(){return 0},
gl4(){return 0},
gl1(){return 0},
gf8(){return 0},
cX(d){},
gM(){return this},
n(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.eZ},
gu(d){return 0},
gR(d){return new A.eb(this)},
$ic9:1,
$ic7:1}
A.aUt.prototype={
ar3(d,e){var x=this,w=d.a.giN(),v=x.b,u=(d.gd6()-1)*v,t=(d.gbc()-1)*w,s=x.e
switch(e){case 2:s!==$&&B.aA()
x.e=u
x.f!==$&&B.aA()
x.f=-v
x.r!==$&&B.aA()
x.r=w
break
case 3:s!==$&&B.aA()
x.e=t+u
x.f!==$&&B.aA()
x.f=-v
x.r!==$&&B.aA()
x.r=-w
break
case 4:s!==$&&B.aA()
x.e=t
x.f!==$&&B.aA()
x.f=v
x.r!==$&&B.aA()
x.r=-w
break
case 5:s!==$&&B.aA()
x.e=0
x.f!==$&&B.aA()
x.f=w
x.r!==$&&B.aA()
x.r=v
break
case 6:s!==$&&B.aA()
x.e=t
x.f!==$&&B.aA()
x.f=-w
x.r!==$&&B.aA()
x.r=v
break
case 7:s!==$&&B.aA()
x.e=t+u
x.f!==$&&B.aA()
x.f=-w
x.r!==$&&B.aA()
x.r=-v
break
case 8:s!==$&&B.aA()
x.e=u
x.f!==$&&B.aA()
x.f=w
x.r!==$&&B.aA()
x.r=-v
break
default:s!==$&&B.aA()
x.e=0
x.f!==$&&B.aA()
x.f=v
x.r!==$&&B.aA()
x.r=w
break}}}
A.aks.prototype={
amc(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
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
A.Z_.prototype={
L(){return"FlipDirection."+this.b}}
A.a_2.prototype={
k(d){return"ImageException: "+this.a},
$ibN:1}
A.tB.prototype={
ad(){return A.bCz()}}
A.adg.prototype={
vH(d){return this.aGS(d)},
aGS(d){var x=0,w=B.A(y.o),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$vH=B.B(function(a0,a1){if(a0===1){u.push(a1)
x=v}for(;;)switch(x){case 0:f=s.c
f.toString
f=B.b7(f,C.L,y.J)
f.toString
r=f
q=s.c.aL(y.cB).f
s.V(new A.aUZ(s))
x=2
return B.v(B.w6(C.cB,y.o),$async$vH)
case 2:v=4
p=B.a([],y._)
for(f=s.w,j=y.A,i=0;i<4;++i){o=f[i]
h=$.a5.aj$.x.h(0,o).ga5()
h.toString
J.d8(p,j.a(h))}x=7
return B.v(A.ajH(p),$async$vH)
case 7:n=a1
p=B.bf('[\\\\/:*?"<>|]',!0,!1,!1)
m=C.e.fp(B.eS(d.b,p," "))
p=J.cx(m)===0?"kundali":B.n(m)+" - kundali"
x=8
return B.v($.bpj().uO(null,n,C.PR,null,p+".pdf",null,C.Qn,"application/pdf",null,C.QQ,C.QR),$async$vH)
case 8:l=a1
if(l!=null)q.Lq(B.aHX(null,null,null,null,null,C.D,null,B.U(r.gafR(),null,null,null,null,null,null,null,null),null,C.p1,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
e=u.pop()
k=B.ab(e)
B.bdf().$1("PDF: "+B.n(k))
q.Lq(B.aHX(null,null,null,null,null,C.D,null,B.U(r.gafQ(),null,null,null,null,null,null,null,null),null,C.p1,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.V(new A.aV_(s))
x=t.pop()
break
case 6:return B.y(null,w)
case 1:return B.x(u.at(-1),w)}})
return B.z($async$vH,w)},
G(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.b7(d,C.L,y.J)
m.toString
x=o.gi_()
w=x.ez($.ak4().$1(o.a.d),y.F)
v=B.k6(w)
u=B.vc(n,n,B.U(m.gGW(),n,n,n,n,n,n,n,n),n)
t=v==null
if(t)s=n
else{s=o.x?B.MI(new B.rw(2,n,n,B.P(d).ax.c,n,n,n,n),20):D.WA
s=B.b9W(s,B.U(m.gSi(),n,n,n,n,n,n,n,n),new A.aV0(o,v))}if(t){if(w.gjE())m=C.kv
else m=B.U(w.gkj()!=null?m.gHo():m.gAo(),n,n,n,n,n,n,n,n)
m=B.ce(m,n,n)}else{t=B.a([],y.p)
for(m=B.iS(A.bJd(v,x,m),0,y.l),x=J.b3(m.a),m=m.b,r=new B.h5(x,m),q=o.w;r.n();){p=r.c
p=p>=0?new B.k(m+p,x.gM()):B.a3(B.c5())
t.push(new B.aU(C.p4,new B.rR(C.oh,C.M,new B.fq(p.b,q[p.a]),n),n))}m=B.qi(B.ce(new B.cT(new B.a8(0,640,0,1/0),B.aQ(t,C.p,C.j,C.k),n),n,n),n,D.UU,C.a6)}return B.o7(u,n,m,s,C.uf,n)}}
A.aa1.prototype={
G(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.H.a(B.P(a1).c.h(0,B.al(y.x)))
a0.toString
x=B.b7(a1,C.L,y.J)
x.toString
w=new B.d9(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aOA(this)
s=this.c
s=B.O_(s.y,s.d)
r=B.ff(s,0,B.k0(9,"count",y.S),B.a0(s).c).fn(0)
x=x.gaax()
s=v.h(0,600)
s.toString
q=y.p
s=B.a([B.U(x,d,d,d,d,B.am(s,13,C.i,1.4,d),d,d,d),C.ax],q)
for(p=0;p<r.length;p=o){x=B.a([],q)
for(o=p+3,n=p;n<o;++n){m=B.a([],q)
if(n>p)m.push(C.jS)
if(n>=r.length)l=C.rJ
else{l=w.dP(r[n].a)
l=B.a([B.U(l,d,d,d,d,B.cg().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,C.V,15,C.E,$.av?1.5499999999999998:1.4,d),d,d,d),B.bI(d,d,C.q,a0,d,d,d,1.2,d,d,d,d,d),C.d1],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.u)(k),++i){h=k[i]
g=w.dP(h.a)
g=B.U(g,d,d,d,d,B.cg().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,C.V,13,C.i,$.av?1.5499999999999998:1.4,d),d,d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.ba(B.a([g,B.U(f,d,d,d,d,B.cg().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.V,13,C.i,$.av?1.5499999999999998:1.4,d),d,d,d)],q),C.p,C.dJ,C.k,0))}l=B.aQ(l,C.aV,C.j,C.k)}m.push(new B.dL(1,C.bf,l,d))
C.b.O(x,m)}s.push(new B.dL(1,C.bf,B.ba(x,C.N,C.j,C.k,0),d))}return B.aQ(s,C.p,C.j,C.k)}}
A.V8.prototype={
G(d){var x,w,v,u,t,s=null,r=y.H.a(B.P(d).c.h(0,B.al(y.x))),q=r.c.h(0,500)
q.toString
q=new A.alG(q)
x=y.p
w=B.a([],x)
v=this.c
if(v!=null){u=q.$0()
t=r.d.h(0,500)
t.toString
C.b.O(w,B.a([B.ba(B.a([u,new B.aU(C.l3,B.U(v,s,s,s,s,B.cA(17,1.35,t),s,s,s),s),q.$0()],x),C.p,C.j,C.k,0),C.ax],x))}w.push(B.bt(B.eX(new A.alF(this)),1))
return new B.aU(D.UL,new A.a_H(B.aQ(w,C.aV,C.j,C.k),D.UM,s),s)}}
A.V7.prototype={
j3(a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=y.H.a(B.P(a8).c.h(0,B.al(y.x)))
a7.toString
x=B.b7(a8,C.L,y.J)
x.toString
w=new B.d9(x)
v=$.av
u=a7.d.h(0,500)
u.toString
t=a7.b.h(0,950)
t.toString
s=this.e
r=s.y
q=s.c
p=new A.alD(r)
o=p.$1(C.B)
n=B.wV(o.a,p.$1(C.Q).a)
p=r.a.b
m=C.b.bk(C.w,p)
l=v?x.gqt()+" (\u0935\u093f.\u0938\u0902.)":x.gqt()+" (BS)"
k=B.eh(q,!0)
j=v?x.gqt()+" (\u0908.\u0938\u0902.)":x.gqt()+" (AD)"
i=B.eh(q,!1)
h=x.gCA()
g=B.iW(q,v)
f=x.gJN()
s=s.gxj()
e=x.gAg()
p=w.ea(0,p)
d=x.gx4()
a0=w.ea(0,o.b)
a1=x.gmM()
a2=w.iH(o.d)
a3=x.gxd()
a4=B.n(new A.alC(v).$1(o.e))
a5=x.gxE()
a6=n.a==="Shukla"?x.gnR():x.gnQ()
return B.eX(new A.alB(this,B.a([new B.k(l,k),new B.k(j,i),new B.k(h,g),new B.k(f,s),new B.k(e,p),new B.k(d,a0),new B.k(a1,a2+" \xb7 "+a3+" "+a4),new B.k(a5,a6+" "+w.pn(n.c))],y.X),new A.alA(u,a7,t),a9,m,r,u,x,t))}}
A.a_H.prototype={
G(d){var x,w,v=this,u=null,t=y.H.a(B.P(d).c.h(0,B.al(y.x)))
t.toString
if(B.P(d).ax.a===C.ak)return B.bI(u,v.c,C.q,u,u,B.oK(t),u,u,u,v.d,u,u,u)
x=t.d.h(0,500)
x.toString
w=t.c.h(0,500)
w.toString
t=t.a.h(0,100).bd(0.7)
return B.eM(new B.aU(v.d,v.c,u),u,u,new A.abg(x,w,t,u),C.K)}}
A.abg.prototype={
aZ(d,e){var x,w,v,u,t=this,s=0+e.a,r=0+e.b,q=new B.w(0,0,s,r),p=t.d
if(p!=null){$.Y()
x=B.aB()
x.r=p.gt()
d.eN(q,x)}$.Y()
w=B.aB()
w.b=C.aW
w.c=1.8
p=t.b
w.r=p.gt()
v=B.aB()
v.b=C.aW
v.c=0.7
v.r=p.gt()
d.eN(q.dn(-0.9),w)
d.eN(q.dn(-4.5),v)
p=q.dn(-6.5)
x=B.aB()
x.b=C.aW
x.c=0.5
x.r=t.c.bd(0.7).gt()
d.eN(p,x)
for(s=[new B.h(0,0).Y(0,D.k87),new B.h(s,0).Y(0,D.k7X),new B.h(0,r).Y(0,D.k7Q),new B.h(s,r).Y(0,D.k8_)],u=0;u<4;++u)t.aFs(d,s[u])},
aFs(d,e){var x,w,v,u,t,s,r
$.Y()
x=B.aB()
x.r=this.b.gt()
for(w=d.a,v=e.a,u=e.b,t=0;t<4;++t){J.aJ(w.save())
w.translate(v,u)
w.rotate((t*3.141592653589793/2+0.7853981633974483)*180/3.141592653589793,0,0)
s=B.tO(D.k7J,7,3.6)
r=x.cI()
w.drawOval(B.cV(s),r)
r.delete()
w.restore()}$.Y()
w=B.aB()
v=this.d
w.r=(v==null?C.dV:v).gt()
d.j9(e,2.6,w)
w=B.aB()
w.r=this.c.gt()
d.j9(e,1.6,w)},
e9(d){return!d.b.j(0,this.b)||!d.c.j(0,this.c)||!J.e(d.d,this.d)}}
A.a2d.prototype={
T(d){return 4278190080},
k(d){return B.C(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.a2(e)!==B.C(this))return!1
return e instanceof A.a2d},
gu(d){return this.T(0)}}
A.a2k.prototype={
L(){return"PdfPageMode."+this.b}}
A.aAa.prototype={
aqT(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bsJ()
r.e!==$&&B.aA()
p=r.e=new A.a2m(p,new A.aAc(r),!1,i)
x=B.a([],y.f)
w=y.N
v=y.K
u=A.wZ(B.ai(["/Type",D.k9g],w,v),v)
t=r.b++
s=y.s
u=new A.a2j(x,r,t,0,u,p,B.a([],s),q,q,0)
t=r.c
t.E(0,u)
v=A.wZ(B.ai(["/Type",D.k9l],w,v),v)
x=r.b++
p=new A.a2c(u,f,r,x,0,v,p,B.a([],s),q,q,0)
t.E(0,p)
r.d!==$&&B.aA()
r.d=p},
gaOA(){var x,w,v,u=this.as
if(u==null){x=$.bdQ()
u=new B.cr(new B.as(Date.now(),0,!1).xG())
w=J.iV(32,y.S)
for(v=0;v<32;++v)w[v]=x.x5(256)
u=this.as=new Uint8Array(B.cz(C.ui.eZ(u.Y(u,w)).a))}return u},
Qs(d,e){return this.aKF(d,!1)},
aKF(d,e){var x=0,w=B.A(y.o),v=this,u,t,s,r,q,p,o,n,m
var $async$Qs=B.B(function(f,g){if(f===1)return B.x(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.L_(null,y.K)
n=B.aK(y.a)
m=B.a([],y.s)
for(u=v.c.gR(0),t=new B.iD(u,new A.aAb()),s=o.a;t.n();){r=u.gM()
r.r2()
if(r instanceof A.a2i)s.m(0,"/Info",new A.eC(r.a,r.b))
n.E(0,r)}q=new A.tC(v.gaOA(),D.k9t,!1)
s.m(0,"/ID",A.a2b(B.a([q,q],y.E),y.aI))
u=v.d
u===$&&B.b()
new A.a2q(o,n,p,m,null,null,0).ma(u,d)
return B.y(null,w)}})
return B.z($async$Qs,w)},
L6(d){return this.akD(!1)},
akD(d){var x=0,w=B.A(y.D),v,u=this
var $async$L6=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:v=A.b7E(new A.aAd(u,!1),y.D)
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$L6,w)}}
A.ky.prototype={
hX(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.dq(B.b5(f,32,!1,y.S))
f+=2}e.dq(new B.cr("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.ei(1)
s=e.a
r=e.b++
s.$flags&2&&B.F(s)
s[r]=10
if(!(t instanceof A.cy)&&!(t instanceof A.ky)){s=B.b5(f,32,!1,v)
e.ei(f)
C.t.pB(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.e4||t instanceof A.tC||t instanceof A.ky||t instanceof A.cy)
else s=!1
if(s){e.ei(1)
s=e.a
r=e.b++
s.$flags&2&&B.F(s)
s[r]=32}}t.hX(d,e,f)}if(w)e.kw(10)}if(f!=null)e.dq(B.b5(f-2,32,!1,y.S))
e.dq(new B.cr("]"))},
ai1(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.av4(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.u)(u),++v)x.m(0,u[v],!0)
C.b.W(u)
C.b.O(u,new B.b_(x,B.m(x).i("b_<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.ky)return this.a===e.a
return!1},
gu(d){return B.fM(this.a)}}
A.UN.prototype={
eZ(d){var x,w,v,u,t,s=d.length,r=C.d.b1(s+3,4),q=new Uint8Array(r*5+2)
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
continue}for(t=4;t>=0;--t){q[x+t]=33+C.d.A(u,85)
u=u/85|0}if(r<4){x+=r+1
break}w+=4
x+=5}v=x+1
q[x]=126
q[v]=62
return C.t.dC(q,0,v+1)}}
A.c4.prototype={
k(d){var x=null,w=new A.Ck(new Uint8Array(65536))
this.hX(new A.er(0,0,this,D.k9s,B.a([],y.s),x,x,0,y.a),w,x)
return B.qq(C.t.dC(w.a,0,w.b),0,x)}}
A.wY.prototype={
hX(d,e,f){e.dq(new B.cr("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.wY)return!0
return!1},
gu(d){return 218159}}
A.a2e.prototype={}
A.cy.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
hX(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.dq(B.b5(f,32,!1,y.S))
e.dq(D.aQO)
w.b=0
w.c=1
if(x){e.kw(10)
w.a=f+2
x=this.a
w.b=new B.b_(x,B.m(x).i("b_<1>")).m3(0,0,new A.aA8())}this.a.aN(0,new A.aA9(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.dq(B.b5(f,32,!1,y.S))}e.dq(D.aR4)},
ah(d){return this.a.ah(d)},
bP(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dV(x,x.r,x.e),v=this.a;w.n();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.ky&&s instanceof A.ky){C.b.O(s.a,t.a)
s.ai1()}else if(t instanceof A.cy&&s instanceof A.cy)s.bP(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cy)return this.a===e.a
return!1},
gu(d){return B.fM(this.a)}}
A.L0.prototype={
hX(d,e,f){var x,w,v=this,u="/Filter",t=A.L_(v.a,y.K),s=t.a
if(s.ah(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.cz(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,D.k9e)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.UN().eZ(x)
s.m(0,u,D.k9d)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.fL(x.length))
t.hX(d,e,f)
if(f!=null)e.kw(10)
e.dq(new B.cr("stream\n"))
e.dq(x)
e.dq(new B.cr("\nendstream"))}}
A.eC.prototype={
hX(d,e,f){e.dq(new B.cr(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.eC)return this.a===e.a&&this.b===e.b
return!1},
gu(d){return C.d.gu(this.a)+C.d.gu(this.b)}}
A.e4.prototype={
hX(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.dq(new B.cr(s))
return}u=B.a([],y.t)
for(s=new B.cr(s),r=y.V,s=new B.bJ(s,s.gC(0),r.i("bJ<bx.E>")),r=r.i("bx.E");s.n();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
C.b.O(u,new B.cr(C.e.hC(C.d.kz(v,16),2,"0")))}else u.push(v)}e.dq(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.e4)return this.a===e.a
return!1},
gu(d){return C.e.gu(this.a)}}
A.fL.prototype={
hX(d,e,f){A.biO(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.fL)return this.a===e.a
return!1},
gu(d){return C.c.gu(this.a)}}
A.jJ.prototype={
hX(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.ei(1)
v=e.a
u=e.b++
v.$flags&2&&B.F(v)
v[u]=32}A.biO(e,x[w])}},
ma(d,e){return this.hX(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.jJ)return this.a===e.a
return!1},
gu(d){return B.fM(this.a)}}
A.a2p.prototype={
L(){return"PdfVersion."+this.b}}
A.a2m.prototype={}
A.er.prototype={
aU1(d){var x=d.b
d.dq(new B.cr(""+this.a+" "+this.b+" obj\n"))
this.CM(d)
d.dq(new B.cr("endobj\n"))
return x},
CM(d){this.c.hX(this,d,null)
d.kw(10)}}
A.adf.prototype={}
A.Ck.prototype={
ei(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
C.t.pB(w,0,v)
this.a=w},
kw(d){var x,w
this.ei(1)
x=this.a
w=this.b++
x.$flags&2&&B.F(x)
x[w]=d},
dq(d){var x=this,w=J.bd(d)
x.ei(w.gC(d))
C.t.pB(x.a,x.b,d)
x.b=x.b+w.gC(d)},
aUF(d){var x,w,v,u,t,s=this
if(d.length===0)s.kw(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.cr("% "+u+"\n")
s.ei(t.gC(0))
C.t.pB(s.a,s.b,t)
s.b=s.b+t.gC(0)}}}}
A.a2n.prototype={
L(){return"PdfStringFormat."+this.b}}
A.tC.prototype={
aFQ(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.ei(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ei(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=110
break
case 13:d.ei(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ei(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=114
break
case 9:d.ei(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ei(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=116
break
case 8:d.ei(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ei(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=98
break
case 12:d.ei(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ei(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=102
break
case 40:d.ei(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ei(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=40
break
case 41:d.ei(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ei(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=41
break
case 92:d.ei(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.ei(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=92
break
default:d.ei(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=v}}},
a4h(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.kw(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.ei(1)
t=d.a
s=d.b++
t.$flags&2&&B.F(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.ei(1)
t=d.a
s=d.b++
t.$flags&2&&B.F(t)
t[s]=u}d.kw(62)
break
case 1:d.kw(40)
this.aFQ(d,e)
d.kw(41)
break}},
hX(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a4h(e,x.a)
x.a4h(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.tC)return this.a===e.a
return!1},
gu(d){return B.fM(this.a)}}
A.KZ.prototype={
L(){return"PdfCrossRefEntryType."+this.b}}
A.lk.prototype={
ato(d,e,f){var x,w,v={}
v.a=e
x=new A.aAj(v,d)
w=f[0]
x.$2(w,this.e===D.mR?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.lk)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gu(d){return this.c}}
A.a2q.prototype={
a8a(d,e,f){var x,w,v,u,t,s
d.dq(new B.cr(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.u)(f),++w){v=f[w]
u=C.e.hC(C.d.k(v.c),10,"0")
t=C.e.hC(C.d.k(v.b),5,"0")
s=v.e===D.mR?" n ":" f "
s=new B.cr(u+" "+t+s)
d.ei(s.gC(0))
C.t.pB(d.a,d.b,s)
d.b=d.b+s.gC(0)
d.ei(1)
s=d.a
t=d.b++
s.$flags&2&&B.F(s)
s[t]=10}},
hX(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.dq(new B.cr("%PDF-"+B.n(x)+"\n"))
e.dq(D.cgK)
e.aUF("https://github.com/DavBfr/dart_pdf")
w=B.a([],y.d)
for(v=n.b,v=B.cf(v,v.r,B.m(v).c),u=v.$ti.c;v.n();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.cr(""+r+" "+q+" obj\n")
e.ei(p.gC(0))
C.t.pB(e.a,e.b,p)
e.b=e.b+p.gC(0)
t.CM(e)
t=new B.cr("endobj\n")
e.ei(t.gC(0))
C.t.pB(e.a,e.b,t)
e.b=e.b+t.gC(0)
w.push(new A.lk(s,D.mR,r,q))}n.a.a.m(0,"/Root",new A.eC(d.a,d.b))
switch(m){case 0:o=n.aEm(d,e,w)
break
case 1:o=n.aEl(d,e,w)
break
default:o=null}e.dq(new B.cr("startxref\n"+B.n(o)+"\n%%EOF\n"))},
ma(d,e){return this.hX(d,e,null)},
aEm(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
C.b.eb(f,new A.aAi())
x=Math.max(o.c,C.b.gag(f).a+1)
w=B.a([],y.d)
w.push(D.k9v)
v=e.b
e.dq(new B.cr("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.u)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a8a(e,t,w)
C.b.W(w)
t=p}w.push(q)}o.a8a(e,t,w)
e.dq(new B.cr("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.fL(x))
u.hX(d,e,null)
e.kw(10)
return v},
aEl(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
C.b.eb(f,new A.aAg())
x=Math.max(this.c,C.b.gag(f).a+1)
w=x+1
f.push(new A.lk(i,D.mR,x,0))
v=this.a.a
v.m(0,"/Type",D.k9j)
v.m(0,"/Size",new A.fL(w))
u=y.t
t=B.a([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.u)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.baP(t))
n=B.a([1,Math.max(1,C.d.b1(C.d.gaLE(i)+7,8)),1],u)
v.m(0,"/W",A.baP(n))
m=C.b.fV(n,new A.aAh())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.u)(f),++p)k=f[p].ato(l,k,n)
j=e.b
new A.er(x,0,A.biL(!0,J.dm(C.b4.gaG(l)),!1,!1,v),d.d,B.a([],y.s),null,null,0,y.cK).aU1(e)
return j}}
A.adh.prototype={}
A.a2f.prototype={
r2(){var x,w,v
this.DG()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aXj())}}
A.a2o.prototype={
L(){return"PdfTextRenderingMode."+this.b}}
A.F0.prototype={}
A.a2g.prototype={
aMd(){this.e.dq(new B.cr("W n "))},
ah1(){var x=this.c
if(!x.ga_(0)){this.e.dq(new B.cr("Q "))
this.b=x.kx(0)}},
Xr(){var x,w
this.e.dq(new B.cr("q "))
x=this.b
x===$&&B.b()
w=new B.bF(new Float64Array(16))
w.c3(x.a)
this.c.hM(new A.F0(w))},
aOE(d,e,f,g,h){var x=this.d,w=x.abJ$,v="/I"+d.a
if(!w.ah(v))w.m(0,v,d)
w=this.e
w.dq(new B.cr("q "))
switch(d.y2.a){case 0:new A.jJ(B.a([g,0,0,h,e,f],y.n)).ma(x,w)
break
case 1:new A.jJ(B.a([-g,0,0,h,g+e,f],y.n)).ma(x,w)
break
case 2:new A.jJ(B.a([-g,0,0,-h,g+e,h+f],y.n)).ma(x,w)
break
case 3:new A.jJ(B.a([g,0,0,-h,e,h+f],y.n)).ma(x,w)
break
case 4:new A.jJ(B.a([0,-h,-g,0,g+e,h+f],y.n)).ma(x,w)
break
case 5:new A.jJ(B.a([0,-h,g,0,e,h+f],y.n)).ma(x,w)
break
case 6:new A.jJ(B.a([0,h,g,0,e,f],y.n)).ma(x,w)
break
case 7:new A.jJ(B.a([0,h,-g,0,g+e,f],y.n)).ma(x,w)
break}w.dq(new B.cr(" cm "+v+" Do Q "))
x.SD$=!0},
aOF(d,e,f,g){var x=this.e
new A.jJ(B.a([d,e,f,g],y.h)).ma(this.d,x)
x.dq(new B.cr(" re "))}}
A.a2c.prototype={
r2(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.DG()
x=i.c.a
x.m(0,"/Version",new A.e4("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.eC(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.eC(w.a,w.b))
x.m(0,"/PageMode",new A.e4(D.jMi[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.b()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.u)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].ga8w().gaWI()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.L_(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.cu
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.fL((C.c.T((u==null?D.k9p:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a2b(null,y.K)
x.m(0,"/Fields",u)}y.k.a(u)
s=y.K
q=A.L_(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.u)(v),++t){m=v[t]
m.ga8w()
l=m.ga8w()
k=B.ai([l.gIa().gJf(),l.gIa().aUV()],o,s)
n.O(0,k)
j=m.aUV()
if(!C.b.p(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.wZ(B.ai(["/Font",q],o,w),w))}}}
A.aAe.prototype={}
A.a2h.prototype={
L(){return"PdfImageOrientation."+this.b}}
A.L1.prototype={
gd6(){return this.y2.a>=4?this.y1:this.x1},
gbc(){return this.y2.a<4?this.y1:this.x1},
CM(d){this.ane(d)
return}}
A.a2i.prototype={}
A.fo.prototype={
r2(){},
k(d){return B.C(this).k(0)+" "+this.c.k(0)}}
A.Cj.prototype={
CM(d){var x=this,w=x.cx
w=A.biL(!0,C.t.dC(w.a,0,w.b),!0,x.cy,x.c.a)
w.hX(x,d,null)
d.kw(10)}}
A.a2l.prototype={
L(){return"PdfPageRotation."+this.b}}
A.L2.prototype={
r2(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.ap1()
x=q.x.d
x===$&&B.b()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.eC(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.baP(B.a([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.u)(x),++t){s=x[t]
if(!u.h(0,s).d.SD$)s.y=!1}v=B.a0(x).i("ay<1>")
x=B.R(new B.ay(x,new A.aAf(),v),v.i("o.E"))
r=A.biK(x)
if(w.ah(p)){x=w.h(0,p)
x.toString
if(x instanceof A.ky)C.b.u2(r.a,0,new B.cZ(x.a,y.ci))
else if(x instanceof A.eC)C.b.hV(r.a,0,x)}r.ai1()
x=r.a
v=x.length
if(v===1)w.m(0,p,C.b.ga2(x))
else if(v!==0)w.m(0,p,r)}}
A.QE.prototype={
r2(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.DG()
x=y.K
w=A.L_(p,x)
if(q.SD$)w.a.m(0,"/ProcSet",A.a2b(D.hKi,y.bm))
v=q.aPc$
if(v.a!==0)w.a.m(0,"/Font",A.aA6(v))
v=q.aPd$
if(v.a!==0)w.a.m(0,"/Shading",A.aA6(v))
v=q.aPe$
if(v.a!==0)w.a.m(0,"/Pattern",A.aA6(v))
v=q.abJ$
if(v.a!==0)w.a.m(0,"/XObject",A.aA6(v))
v=q.x
if(v.y!=null&&!q.c.a.ah("/Group")){q.c.a.m(0,"/Group",A.wZ(B.ai(["/Type",D.k9i,"/S",D.k9o,"/CS",D.Il,"/I",new A.wY(!1),"/K",new A.wY(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.a([],y.O)
x=A.L_(p,x)
t=v.b++
s=v.e
s===$&&B.b()
s=new A.a2f(u,v,t,0,x,s,B.a([],y.s),p,p,0)
v.c.E(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.eC(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.ah(o)){r=x.h(0,o)
if(r instanceof A.cy){r.bP(w)
return}}x.m(0,o,w)}}}
A.a2j.prototype={
r2(){var x,w
this.DG()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.biK(x))
w.m(0,"/Count",new A.fL(x.length))}}
A.Cl.prototype={
aqU(d,e,f){this.c.a.m(0,"/Subtype",new A.e4(e))}}
A.L3.prototype={
k(d){var x=this
return B.C(x).k(0)+" "+B.n(x.a)+"x"+B.n(x.b)+" margins:"+B.n(x.e)+", "+B.n(x.c)+", "+B.n(x.f)+", "+B.n(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.L3))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gu(d){return C.e.gu(this.k(0))}}
A.ha.prototype={
k(d){return"PdfPoint("+B.n(this.a)+", "+B.n(this.b)+")"}}
A.baR.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.L4.prototype={
k(d){var x=this
return"PdfRect("+B.n(x.a)+", "+B.n(x.b)+", "+B.n(x.c)+", "+B.n(x.d)+")"},
au(d,e){var x=this
return new A.L4(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.Vd.prototype={
L(){return"BoxFit."+this.b}}
A.aoj.prototype={
lu(){var x=0,w=B.A(y.D),v,u=this
var $async$lu=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:x=3
return B.v(u.FB(!1),$async$lu)
case 3:x=4
return B.v(u.a.L6(!1),$async$lu)
case 4:v=e
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$lu,w)},
FB(d){return this.aFJ(!1)},
aFJ(a7){var x=0,w=B.A(y.o),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$FB=B.B(function(a8,a9){if(a8===1)return B.x(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.v,p=y.B,o=y.bv,n=y.e,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.an($.au,m)
j.a=8
j.c=null
x=7
return B.v(j,$async$FB)
case 7:j=k.c
i=A.byA(j.x,!1,null)
h=i.cx
g=new A.a2g(new B.wy(B.b5(B.bhT(null),null,!1,o),n),j,h)
g.b=new A.F0(B.dE())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.cr("0 Tr ")
h.ei(j.gC(0))
C.t.pB(h.a,h.b,j)
h.b=h.b+j.gC(0)
j=k.a
f=j.gaeo()
h=j.gJe()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.Vc(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.Vc(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.bke(null,D.Qx,D.kha,null,D.kh7,1,null,new A.w_(D.NX),new A.w_(D.NY),D.fZg,new A.w_(D.NZ),new A.w_(D.NW),12,D.Vx,D.Vz,1,!1,0,0,D.k9u,1).aNN(null,null,null,null,null,null)
a2=a1.w
a1.aa7(5)
a1.aa7(5)
a1.tr(a2*2)
a1.tr(a2*1.5)
a1.tr(a2*1.4)
a1.tr(a2*1.3)
a1.tr(a2*1.2)
a1.tr(a2*1.1)
h=a2*0.8
a1.aNx(h,D.he)
a1.tr(h)
a3=new A.a5x()
e.toString
h=B.eW(null,null,null,q,p)
d=B.a([a3],s)
a4=new A.Aq(e,g,h,r,new A.aUL()).aR6(d)
a5=k.b.$1(a4)
a6=k.aRW(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.L3(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gJe()}k.aZ(a5,a4)
case 5:u.length===t||(0,B.u)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.y(null,w)}})
return B.z($async$FB,w)}}
A.hJ.prototype={
L(){return"Type1Fonts."+this.b}}
A.w_.prototype={
k(d){var x=D.k52.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.Vc.prototype={
k(d){return"BoxConstraint <0, "+B.n(this.b)+"> <0, "+B.n(this.d)+">"}}
A.aoI.prototype={
gem(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+C.c.ap(u,1)+")"
return"EdgeInsets("+C.c.ap(u,1)+", "+C.c.ap(v.b,1)+", "+C.c.ap(x,1)+", "+C.c.ap(v.d,1)+")"}}
A.I5.prototype={
Y(d,e){var x=this
return new A.I5(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.akq.prototype={}
A.akp.prototype={
k(d){return A.btj(0,0)}}
A.YW.prototype={}
A.IX.prototype={
JD(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.aoA(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.b()
u=new B.bF(new Float64Array(16))
u.c3(v.a)
v=x.a
t=x.b
s=new B.cc(new Float64Array(3))
s.eI(v,t,0)
r=u.jQ(s)
s=t+x.d
q=new B.cc(new Float64Array(3))
q.eI(v,s,0)
p=u.jQ(q)
x=v+x.c
v=new B.cc(new Float64Array(3))
v.eI(x,t,0)
o=u.jQ(v)
v=new B.cc(new Float64Array(3))
v.eI(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.jQ(v).a
q=y.n
n=B.a([s[0],x[0],t[0],v[0]],q)
m=B.a([s[1],x[1],t[1],v[1]],q)
C.b.fV(n,D.tW)
C.b.fV(m,D.tW)
C.b.fV(n,C.fN)
C.b.fV(m,C.fN)
q=a2.b
x=q.e
v=a3.d
B.vR(v)
l=x.a.get(v)
if(l==null){l=B.q(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,C.r6)
if(x==null){x=q.aLP(a3,null,null)
l.m(0,C.r6,x)}v=a2.a
t=v.c
s=v.d
q=x.gd6()
k=x.gbc()
j=A.bnz(a2.c,new A.ha(q/1,k/1),new A.ha(t,s))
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
w.Xr()
w.aOF(s,v,f,t)
w.aMd()
w.aOE(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gd6()*a0,x.gbc()*a1)
w.ah1()}}
A.atQ.prototype={
gd6(){return this.d.a>=4?this.c:this.b},
gbc(){return this.d.a<4?this.c:this.b}}
A.atP.prototype={
aLP(d,e,f){if(f==null||f>=this.f.gd6())return A.biN(d.d,this.f)
return A.biN(d.d,A.bnL(this.f,null,null,D.dz,!1,null,f))}}
A.aCh.prototype={}
A.Cf.prototype={
L(){return"PageOrientation."+this.b}}
A.a2_.prototype={
gpd(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gV4(){var x=this.a.gaeo()
return x},
aRW(d,e,f){var x,w,v,u,t,s,r=this,q=r.gV4()
q.toString
x=f.b
w=x<1/0?x:A.bfC(d.b.gd6(),0,x)
x=f.d
v=x<1/0?x:A.bfC(d.b.gbc(),0,x)
x=d.b
x=A.bnz(d.c,new A.ha(x.gd6(),x.gbc()),new A.ha(w,v)).b
u=x.a
x=x.b
d.a=new A.L4(0,0,u,x)
t=r.gpd().a===1/0?u+q.a+q.c:r.gpd().a
s=r.gpd().b===1/0?x+q.b+q.d:r.gpd().b
d.a=new A.L4(q.a,s-x-q.b,u,x)
return new A.ha(t,s)},
aZ(d,e){var x,w,v,u,t=this,s=t.gV4()
s.toString
t.gpd()
s.gem()
t.gpd()
if(t.a.gJe()){s=t.gV4()
s.toString
x=e.b
x.Xr()
w=B.dE()
w.xA(-1.5707963267948966)
v=s.b
w.dF(-t.gpd().b-s.a+v,-t.gpd().b+t.gpd().a+v-s.c,0,1)
u=w.a
s=x.e
new A.jJ(B.a([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).ma(x.d,s)
s.dq(new B.cr(" cm "))
s=x.b
s===$&&B.b()
s.a.ew(w)
d.JD(e)
x.ah1()}else d.JD(e)}}
A.azS.prototype={
gJe(){var x,w=this.b
if(w===D.k8X){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===D.k8Y){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
gaeo(){var x=this.c
if(this.gJe())return new A.I5(x.d,x.a,x.b,x.c)
else return x}}
A.Iw.prototype={
L(){return"FontWeight."+this.b}}
A.Iv.prototype={
L(){return"FontStyle."+this.b}}
A.a5h.prototype={
L(){return"TextDecorationStyle."+this.b}}
A.a5g.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a5g))return!1
return this.a===e.a},
gu(d){return C.d.gu(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.a([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+C.b.bs(x,", ")+"])"}}
A.aJA.prototype={
Hl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gIa(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.bke(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aNN(d,e,f,g,h,i){var x=null
return this.Hl(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
aa7(d){var x=null
return this.Hl(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
tr(d){var x=null
return this.Hl(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aNx(d,e){var x=null
return this.Hl(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gIa(){var x,w=this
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
return"TextStyle(color:"+x.b.k(0)+" font:"+B.n(x.gIa())+" size:"+B.n(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.n(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.n(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a5x.prototype={}
A.aUL.prototype={}
A.Aq.prototype={
aR6(d){var x,w,v,u=this,t=B.eW(null,null,null,y.v,y.B)
t.O(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.u)(d),++w){v=d[w]
t.m(0,B.C(v),v)}x=u.e
return new A.Aq(u.a,u.b,t,u.d,x)}}
A.Br.prototype={}
A.a64.prototype={
JD(d){}}
var z=a.updateTypes(["r(iu)","~(f,po)","r(fo<c4>)","j(lk,lk)","I<j>(I<j>{level:j?,windowBits:j})","~(j,Bi)","iu(iu,iu)","IX(Aq)","eQ(eQ,er<c4>)","eC(er<c4>)","fL(aM)","bQ<f,eC>(f,er<c4>)"])
A.atF.prototype={
$2(d,e){var x=A.bhd(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.atG.prototype={
$2(d,e){var x=e.de()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.atH.prototype={
$2(d,e){var x=A.bhd(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.b7D.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.KO(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.KH(d)/t:s,n=o-v.e
p=p?u.KC(d)/t:s
x=p-v.f
u=q>=4?u.uF(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:241}
A.au0.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:903}
A.au_.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:904}
A.b6C.prototype={
$1(d){return A.bnH(d,this.a.a)},
$S:z+0}
A.b7_.prototype={
$1(d){var x=this.a
return d.gd6()!==x.gd6()||d.gbc()!==x.gbc()},
$S:z+0}
A.b7f.prototype={
$2(d,e){return e.gd6()*e.gbc()>d.gd6()*d.gbc()?e:d},
$S:z+6}
A.b8r.prototype={
$1(d){return d.gBn()},
$S:z+0}
A.aUZ.prototype={
$0(){return this.a.x=!0},
$S:0}
A.aV_.prototype={
$0(){return this.a.x=!1},
$S:0}
A.aV0.prototype={
$0(){var x=this.a
return x.x?null:x.vH(this.b)},
$S:0}
A.b7C.prototype={
$1(d){return new A.IX(this.a,D.PA)},
$S:z+7}
A.b7d.prototype={
$2(d,e){return B.MH(B.bxJ(new B.uh(B.bfj(C.b0),new B.ea(new A.b7e(d,e),null),null)),D.kgb)},
$S:905}
A.b7e.prototype={
$1(d){var x=null,w=B.P(d).ax,v=w.p2
w=v==null?w.k2:v
return B.hy(!1,C.a8,!0,x,B.hv(new B.aU(C.l2,new A.V8(this.a,this.b,x),x),!0,x),C.q,w,0,x,x,x,x,x,C.c0)},
$S:906}
A.aOA.prototype={
$1(d){return B.eh(d.eT().E(0,B.zb(this.a.c)),$.av)},
$S:147}
A.alG.prototype={
$0(){var x=null
return B.bt(B.bI(x,x,C.q,this.a,x,x,x,0.8,x,x,x,x,x),1)},
$S:309}
A.alF.prototype={
$2(d,e){return B.pJ(this.a.d,B.b4(d,null,y.m).w.Ax(new B.N(e.b,e.d)))},
$S:294}
A.alC.prototype={
$1(d){var x=""+d
return this.a?B.br(x):x},
$S:310}
A.alD.prototype={
$1(d){return C.b.m1(this.a.b,new A.alE(d)).b},
$S:907}
A.alE.prototype={
$1(d){return d.a===this.a},
$S:44}
A.alA.prototype={
$1(d){var x=null,w=this.a.bd(0.3),v=this.b.b.h(0,600)
v.toString
return B.bI(x,B.ba(B.a([B.bt(B.U(d.a,x,x,x,x,B.am(v,13,C.i,1.4,x),x,x,x),4),B.bt(B.U(d.b,x,x,x,x,B.am(this.c,15,C.E,1.4,x),x,x,x),5)],y.p),C.N,C.j,C.k,0),C.q,x,x,new B.bZ(x,x,new B.cP(C.l,C.l,new B.aP(w,0.8,C.y,-1),C.l),x,x,x,C.Y),x,x,x,C.dy,x,x,x)},
$S:908}
A.alB.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e.b>=560,j=C.d.dT(4),i=y.p
if(k){x=B.a([],i)
for(w=m.b,v=B.a0(w).c,u=B.ff(w,0,B.k0(j,"count",y.S),v),t=u.$ti,u=new B.bJ(u,u.gC(0),t.i("bJ<aD.E>")),s=m.c,t=t.i("aD.E");u.n();){r=u.d
x.push(s.$1(r==null?t.a(r):r))}x=B.bt(B.aQ(x,C.p,C.j,C.k),1)
u=B.a([],i)
for(w=B.ff(w,j,l,v),v=w.$ti,w=new B.bJ(w,w.gC(0),v.i("bJ<aD.E>")),v=v.i("aD.E");w.n();){r=w.d
u.push(s.$1(r==null?v.a(r):r))}q=B.ba(B.a([x,C.rF,B.bt(B.aQ(u,C.p,C.j,C.k),1)],i),C.N,C.j,C.k,0)}else{x=B.a([],i)
for(w=m.b,v=m.c,p=0;p<8;++p)x.push(v.$1(w[p]))
q=B.aQ(x,C.p,C.j,C.k)}x=k?360:300
w=k?360:300
v=m.e
u=m.f.b
v=m.d.ez($.ak1(),y.q)===C.f1?new B.MR(v,u,!1,l):new B.Kv(v,u,!1,l)
u=m.r
t=B.U("\u0965 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0965",l,l,l,l,B.cA(17,1.35,u),C.bl,l,l)
s=m.w
o=B.U(s.gGW(),l,l,l,l,B.cA(21,1.3,u),C.bl,l,l)
n=m.a.e.b
s=n.length===0?s.gre():n
return B.qi(new B.cT(new B.a8(0,1/0,e.d,1/0),B.aQ(B.a([B.aQ(B.a([t,C.ax,o,B.U(s,l,l,l,l,B.cA(30,1.25,m.x),C.bl,l,l)],i),C.p,C.j,C.k),new B.aU(D.UB,B.ce(new B.cT(new B.a8(0,x,0,w),v,l),l,l),l),B.aQ(B.a([B.bI(l,l,C.q,u,l,l,l,1.2,l,l,l,l,l),q,C.a_,B.U("\u0965 \u0936\u0941\u092d\u092e\u094d \u0965",l,l,l,l,B.am(u,15,C.E,1.4,l),C.bl,l,l)],i),C.aV,C.j,C.k)],i),C.aV,C.dJ,C.k),l),l,l,C.a6)},
$S:292}
A.aAc.prototype={
$2(d,e){return d},
$S:z+8}
A.aAb.prototype={
$1(d){return d.y},
$S:z+2}
A.aAd.prototype={
$0(){var x=0,w=B.A(y.D),v,u=this,t
var $async$$0=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:t=new A.Ck(new Uint8Array(65536))
x=3
return B.v(u.a.Qs(t,u.b),$async$$0)
case 3:v=C.t.dC(t.a,0,t.b)
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$$0,w)},
$S:909}
A.aA5.prototype={
$1(d){return new A.eC(d.a,d.b)},
$S:z+9}
A.aA4.prototype={
$1(d){return new A.fL(d)},
$S:z+10}
A.aA7.prototype={
$2(d,e){return new B.bQ(d,new A.eC(e.a,e.b),y.Z)},
$S:z+11}
A.aA8.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:910}
A.aA9.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.dq(B.b5(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.dq(new B.cr(d))
if(v.a!=null)if(e instanceof A.cy||e instanceof A.ky)u.kw(10)
else u.dq(B.b5(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.fL))if(!(e instanceof A.wY))x=e instanceof A.eC
if(x)u.kw(32)}e.hX(w.d,u,v.a)
if(v.a!=null)u.kw(10)},
$S(){return B.m(this.b).i("~(f,cy.T)")}}
A.aAj.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=C.d.Dr(e,(d-u-1)*8)
v&2&&B.F(x,9)
x.setUint8(t,s&255);++w.a}},
$S:911}
A.aAi.prototype={
$2(d,e){return C.d.bT(d.a,e.a)},
$S:z+3}
A.aAg.prototype={
$2(d,e){return C.d.bT(d.a,e.a)},
$S:z+3}
A.aAh.prototype={
$2(d,e){return d+e},
$S:75}
A.aAf.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.fo.prototype
x.DG=x.r2
x=A.Cj.prototype
x.ane=x.CM
x=A.QE.prototype
x.ap1=x.r2
x=A.a64.prototype
x.aoA=x.JD})();(function installTearOffs(){var x=a.installInstanceTearOff
x(A.a81.prototype,"gaOO",0,1,null,["$3$level$windowBits","$1"],["abx","oQ"],4,0,0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.D,[A.aLg,A.anT,A.lG,A.aS_,A.b_Q,A.a81,A.aua,A.azg,A.eb,A.wj,A.YP,A.po,A.Bi,A.aUt,A.aks,A.a_2,A.a2d,A.aAa,A.c4,A.a2e,A.a2m,A.adf,A.Ck,A.F0,A.a2g,A.aAe,A.L3,A.ha,A.baR,A.L4,A.aoj,A.w_,A.Vc,A.aoI,A.akq,A.YW,A.a64,A.atQ,A.a2_,A.azS,A.a5g,A.aJA,A.Br,A.aUL,A.Aq])
u(A.b2F,A.aLg)
v(B.Ew,[A.yy,A.GR,A.m3,A.hZ,A.B2,A.pp,A.Z9,A.Bx,A.Z_,A.a2k,A.a2p,A.a2n,A.KZ,A.a2o,A.a2h,A.a2l,A.Vd,A.hJ,A.Cf,A.Iw,A.Iv,A.a5h])
u(A.au9,A.aua)
u(A.azf,A.azg)
v(B.o,[A.A7,A.A8,A.A9,A.Aa,A.Ab,A.Ac,A.Ae,A.Af,A.Ag,A.Ah,A.Ai,A.vw,A.iu,A.i3,A.x_,A.x0,A.x1,A.x2,A.x3,A.x4,A.x5,A.x6,A.x7,A.x8,A.x9,A.xa,A.eZ])
v(A.vw,[A.an0,A.VS])
u(A.Ig,A.wj)
v(B.rz,[A.atF,A.atG,A.atH,A.b7f,A.b7d,A.alF,A.alB,A.aAc,A.aA7,A.aA8,A.aA9,A.aAj,A.aAi,A.aAg,A.aAh])
v(B.k9,[A.b7D,A.au0,A.au_,A.b6C,A.b7_,A.b8r,A.b7C,A.b7e,A.aOA,A.alC,A.alD,A.alE,A.alA,A.aAb,A.aA5,A.aA4,A.aAf])
v(A.i3,[A.J0,A.J1,A.J2,A.J3,A.J4,A.J5,A.Bk,A.Bl,A.Bm,A.J6,A.Bn,A.pq])
u(A.tB,B.Ap)
u(A.adg,B.vB)
v(B.ry,[A.aUZ,A.aV_,A.aV0,A.alG,A.aAd])
v(B.ad,[A.aa1,A.V8,A.a_H])
u(A.V7,B.hV)
u(A.abg,B.Aw)
v(A.c4,[A.ky,A.wY,A.cy,A.eC,A.e4,A.fL,A.jJ,A.tC,A.adh])
u(A.UN,B.ct)
u(A.L0,A.cy)
u(A.er,A.adf)
u(A.lk,A.eC)
u(A.a2q,A.adh)
u(A.fo,A.er)
v(A.fo,[A.a2f,A.a2c,A.Cj,A.a2i,A.QE,A.a2j])
u(A.Cl,A.Cj)
u(A.L1,A.Cl)
u(A.L2,A.QE)
u(A.I5,A.aoI)
u(A.akp,A.akq)
u(A.IX,A.a64)
u(A.atP,A.atQ)
u(A.aCh,A.atP)
u(A.a5x,A.Br)
x(A.adf,A.a2e)
x(A.adh,A.a2e)
w(A.QE,A.aAe)})()
B.Fy(b.typeUniverse,JSON.parse('{"yy":{"O":[]},"GR":{"O":[]},"m3":{"O":[]},"A7":{"c9":[],"o":["aM"],"o.E":"aM"},"A8":{"c9":[],"o":["aM"],"o.E":"aM"},"A9":{"c9":[],"o":["aM"],"o.E":"aM"},"Aa":{"c9":[],"o":["aM"],"o.E":"aM"},"Ab":{"c9":[],"o":["aM"],"o.E":"aM"},"Ac":{"c9":[],"o":["aM"],"o.E":"aM"},"Ae":{"c9":[],"o":["aM"],"o.E":"aM"},"Af":{"c9":[],"o":["aM"],"o.E":"aM"},"Ag":{"c9":[],"o":["aM"],"o.E":"aM"},"Ah":{"c9":[],"o":["aM"],"o.E":"aM"},"Ai":{"c9":[],"o":["aM"],"o.E":"aM"},"vw":{"c9":[],"o":["aM"],"o.E":"aM"},"an0":{"c9":[],"o":["aM"],"o.E":"aM"},"VS":{"c9":[],"o":["aM"],"o.E":"aM"},"hZ":{"O":[]},"B2":{"O":[]},"pp":{"O":[]},"iu":{"o":["c7"],"o.E":"c7"},"Z9":{"O":[]},"i3":{"o":["c7"]},"J0":{"i3":[],"o":["c7"],"o.E":"c7"},"J1":{"i3":[],"o":["c7"],"o.E":"c7"},"J2":{"i3":[],"o":["c7"],"o.E":"c7"},"J3":{"i3":[],"o":["c7"],"o.E":"c7"},"J4":{"i3":[],"o":["c7"],"o.E":"c7"},"J5":{"i3":[],"o":["c7"],"o.E":"c7"},"Bk":{"i3":[],"o":["c7"],"o.E":"c7"},"Bl":{"i3":[],"o":["c7"],"o.E":"c7"},"Bm":{"i3":[],"o":["c7"],"o.E":"c7"},"J6":{"i3":[],"o":["c7"],"o.E":"c7"},"Bn":{"i3":[],"o":["c7"],"o.E":"c7"},"pq":{"i3":[],"o":["c7"],"o.E":"c7"},"Bx":{"O":[]},"x_":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x0":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x1":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x2":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x3":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x4":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x5":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x6":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x7":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x8":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"x9":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"xa":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"eZ":{"c7":[],"c9":[],"o":["aM"],"o.E":"aM"},"Z_":{"O":[]},"a_2":{"bN":[]},"tB":{"W":[],"c":[]},"adg":{"a1":["tB"]},"aa1":{"ad":[],"c":[]},"V8":{"ad":[],"c":[]},"V7":{"hV":[],"W":[],"c":[]},"a_H":{"ad":[],"c":[]},"abg":{"ag":[]},"a2k":{"O":[]},"ky":{"c4":[]},"UN":{"ct":["eQ","eQ"],"ct.S":"eQ","ct.T":"eQ"},"wY":{"c4":[]},"cy":{"c4":[],"cy.T":"1"},"L0":{"cy":["c4"],"c4":[],"cy.T":"c4"},"eC":{"c4":[]},"e4":{"c4":[]},"fL":{"c4":[]},"jJ":{"c4":[]},"a2p":{"O":[]},"tC":{"c4":[]},"a2n":{"O":[]},"lk":{"eC":[],"c4":[]},"KZ":{"O":[]},"a2q":{"c4":[]},"a2f":{"fo":["cy<c4>"],"er":["cy<c4>"]},"a2o":{"O":[]},"a2c":{"fo":["cy<c4>"],"er":["cy<c4>"]},"L1":{"Cl":[],"fo":["cy<c4>"],"er":["cy<c4>"]},"a2h":{"O":[]},"a2i":{"fo":["cy<c4>"],"er":["cy<c4>"]},"fo":{"er":["1"]},"Cj":{"fo":["cy<c4>"],"er":["cy<c4>"]},"L2":{"fo":["cy<c4>"],"er":["cy<c4>"]},"a2l":{"O":[]},"a2j":{"fo":["cy<c4>"],"er":["cy<c4>"]},"Cl":{"fo":["cy<c4>"],"er":["cy<c4>"]},"Vd":{"O":[]},"hJ":{"O":[]},"Cf":{"O":[]},"Iw":{"O":[]},"Iv":{"O":[]},"a5h":{"O":[]},"a5x":{"Br":[]},"c7":{"c9":[],"o":["aM"]},"byu":{"fo":["cy<c4>"],"er":["cy<c4>"]},"byw":{"fo":["cy<c4>"],"er":["cy<c4>"]},"byC":{"fo":["cy<c4>"],"er":["cy<c4>"]},"byE":{"fo":["cy<c4>"],"er":["cy<c4>"]}}'))
var y=(function rtii(){var x=B.a7
return{x:x("hP"),J:x("im"),F:x("dJ<ch?>"),q:x("eT"),V:x("cr"),G:x("c9"),U:x("by<hZ,j>"),Q:x("fE<a1<W>>"),P:x("po"),r:x("Bi"),I:x("i3"),W:x("pq"),B:x("Br"),g:x("t<iu>"),T:x("t<Br>"),w:x("t<a2_>"),R:x("t<byu>"),O:x("t<bNi>"),Y:x("t<fo<c4>>"),f:x("t<L2>"),E:x("t<tC>"),d:x("t<lk>"),C:x("t<c7>"),X:x("t<+(f,f)>"),_:x("t<q8>"),s:x("t<f>"),p:x("t<c>"),n:x("t<p>"),t:x("t<j>"),h:x("t<aM>"),c:x("bE<a1<W>>"),e:x("wy<F0>"),L:x("I<j>"),Z:x("bQ<f,eC>"),m:x("iX"),i:x("be"),j:x("kw"),k:x("ky<c4>"),K:x("c4"),cu:x("cy<c4>"),u:x("byw"),bS:x("a2g"),az:x("L1"),z:x("eC"),bm:x("e4"),ac:x("fL"),a:x("er<c4>"),cK:x("er<L0>"),M:x("fo<c4>"),cC:x("byC"),b0:x("byE"),aI:x("tC"),aY:x("Cl"),bq:x("+(j?,j?)"),A:x("q8"),N:x("f"),v:x("iC"),D:x("eQ"),ci:x("cZ<eC>"),l:x("c"),d4:x("an<~>"),cB:x("Fl"),y:x("r"),S:x("j"),H:x("hP?"),b:x("fL?"),bv:x("F0?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.PA=new A.Vd(0,"fill")
D.tV=new A.GR(0,"littleEndian")
D.oj=new A.GR(1,"bigEndian")
D.tW=new B.iU(B.bot(),B.a7("iU<p>"))
D.krc=new A.akp()
D.Qx=new A.a2d()
D.QS=new A.a81()
D.op=new A.m3(0,"rgba")
D.uk=new A.m3(1,"bgra")
D.ul=new A.m3(2,"abgr")
D.um=new A.m3(3,"argb")
D.oq=new A.m3(4,"rgb")
D.un=new A.m3(5,"bgr")
D.uo=new A.m3(6,"grayAlpha")
D.up=new A.m3(7,"red")
D.Uu=new A.I5(0,0,0,0)
D.UB=new B.ah(0,16,0,16)
D.UL=new B.ah(12,8,12,0)
D.UM=new B.ah(14,14,14,10)
D.UU=new B.ah(16,16,16,96)
D.In=new A.ha(0,0)
D.Vn=new A.YW(D.In,D.In)
D.Vv=new A.Z_(2,"both")
D.Vx=new A.Iv(0,"normal")
D.hd=new A.Iv(1,"italic")
D.Vz=new A.Iw(0,"normal")
D.he=new A.Iw(1,"bold")
D.f9=new A.B2(0,"uint")
D.lh=new A.B2(1,"int")
D.li=new A.B2(2,"float")
D.hf=new A.hZ(0,"uint1")
D.hg=new A.hZ(1,"uint2")
D.hh=new A.hZ(10,"float32")
D.hi=new A.hZ(11,"float64")
D.hj=new A.hZ(2,"uint4")
D.cp=new A.hZ(3,"uint8")
D.j_=new A.hZ(4,"uint16")
D.j0=new A.hZ(5,"uint32")
D.j1=new A.hZ(6,"int8")
D.j2=new A.hZ(7,"int16")
D.j3=new A.hZ(8,"int32")
D.hk=new A.hZ(9,"float16")
D.lk=new A.Z9(2,"sequence")
D.VR=new B.bL(57857,"MaterialIcons",null,!1)
D.WA=new B.f9(D.VR,null,null,null,null)
D.A=new A.pp(0,"none")
D.b2=new A.pp(2,"ascii")
D.aC=new A.pp(3,"short")
D.cr=new A.pp(4,"long")
D.di=new A.pp(5,"rational")
D.lq=new A.pp(7,"undefined")
D.dz=new A.Bx(0,"nearest")
D.Xd=new A.Bx(1,"linear")
D.Xe=new A.Bx(3,"average")
D.abv=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.afD=x([252,243,207,63],y.t)
D.ak4=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.alu=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.aQO=x([60,60],y.t)
D.aR4=x([62,62],y.t)
D.aRd=x([63,207,243,252],y.t)
D.biw=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.bF9=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.cgK=x([37,194,165,194,177,195,171,10],y.t)
D.cpk=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.cAl=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.d1v=x([254,253,251,247,239,223,191,127],y.t)
D.d4e=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.d5k=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.fZg=x([],B.a7("t<w_>"))
D.k9m=new A.e4("/PDF")
D.k9n=new A.e4("/Text")
D.k9f=new A.e4("/ImageB")
D.k9k=new A.e4("/ImageC")
D.hKi=x([D.k9m,D.k9n,D.k9f,D.k9k],B.a7("t<e4>"))
D.dF=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.i0w=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.jMi=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
D.k7t={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
D.Hv=new B.ae(D.k7t,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.a7("ae<f,j>"))
D.km_=new A.hJ(0,"courier")
D.km0=new A.hJ(1,"courierBold")
D.km5=new A.hJ(2,"courierBoldOblique")
D.km6=new A.hJ(3,"courierOblique")
D.NW=new A.hJ(4,"helvetica")
D.NX=new A.hJ(5,"helveticaBold")
D.NY=new A.hJ(6,"helveticaBoldOblique")
D.NZ=new A.hJ(7,"helveticaOblique")
D.km7=new A.hJ(8,"times")
D.km8=new A.hJ(9,"timesBold")
D.km1=new A.hJ(10,"timesBoldItalic")
D.km2=new A.hJ(11,"timesItalic")
D.km3=new A.hJ(12,"symbol")
D.km4=new A.hJ(13,"zapfDingbats")
D.k52=new B.by([D.km_,"Courier",D.km0,"Courier-Bold",D.km5,"Courier-BoldOblique",D.km6,"Courier-Oblique",D.NW,"Helvetica",D.NX,"Helvetica-Bold",D.NY,"Helvetica-BoldOblique",D.NZ,"Helvetica-Oblique",D.km7,"Times-Roman",D.km8,"Times-Bold",D.km1,"Times-BoldItalic",D.km2,"Times-Italic",D.km3,"Symbol",D.km4,"ZapfDingbats"],B.a7("by<hJ,f>"))
D.HW=new B.by([D.hf,1,D.hg,3,D.hj,15,D.cp,255,D.j_,65535,D.j0,4294967295,D.j1,127,D.j2,32767,D.j3,2147483647,D.hk,1,D.hh,1,D.hi,1],y.U)
D.k6V=new B.by([D.hf,1,D.hg,1,D.hj,1,D.cp,1,D.j_,2,D.j0,4,D.j1,1,D.j2,2,D.j3,4,D.hk,2,D.hh,4,D.hi,8],y.U)
D.k7J=new B.h(0,-4)
D.k7Q=new B.h(4.5,-4.5)
D.k7X=new B.h(-4.5,4.5)
D.k8_=new B.h(-4.5,-4.5)
D.k87=new B.h(4.5,4.5)
D.k8W=new A.Cf(0,"natural")
D.k8X=new A.Cf(1,"landscape")
D.k8Y=new A.Cf(2,"portrait")
D.mR=new A.KZ(1,"inUse")
D.Ik=new A.a2h(0,"topLeft")
D.Il=new A.e4("/DeviceRGB")
D.k9c=new A.e4("/Page")
D.k9d=new A.e4("/ASCII85Decode")
D.k9e=new A.e4("/FlateDecode")
D.k9g=new A.e4("/Pages")
D.k9h=new A.e4("/DeviceGray")
D.k9i=new A.e4("/Group")
D.k9j=new A.e4("/XRef")
D.k9l=new A.e4("/Catalog")
D.k9o=new A.e4("/Transparency")
D.k9p=new A.fL(0)
D.Im=new A.fL(8)
D.k9q=new A.L3(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.k9r=new A.a2k(0,"none")
D.kry=new A.a2l(0,"none")
D.Io=new A.a2p(1,"pdf_1_5")
D.k9s=new A.a2m(null,null,!1,D.Io)
D.k9t=new A.a2n(0,"binary")
D.k9u=new A.a2o(0,"fill")
D.k9b=new A.KZ(0,"free")
D.k9v=new A.lk(0,D.k9b,0,65535)
D.MN=new B.da([D.hk,D.hh,D.hi],B.a7("da<hZ>"))
D.kgb=new B.N(640,905)
D.kh7=new A.a5h(0,"solid")
D.kha=new A.a5g(0)
D.nG=new A.yy(0,"none")
D.kpG=new A.yy(1,"partial")
D.kpH=new A.yy(2,"full")
D.k0=new A.yy(3,"finish")
D.kr9=new A.b2F(null)})();(function staticFields(){$.nl=B.ca()
$.bno=null
$.h3=null
$.bgP=B.ca()
$.baQ=B.q(B.a7("p"),y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bOG","be2",()=>B.Kn(D.abv))
x($,"bOF","b8E",()=>B.Kn(D.cAl))
x($,"bOE","br9",()=>B.Kn(D.alu))
x($,"bOD","be1",()=>B.Kn(D.i0w))
x($,"bOA","be0",()=>B.Kn(D.bF9))
x($,"bOH","be3",()=>B.Kn(D.cpk))
x($,"bOC","br8",()=>B.a1H(D.ak4))
x($,"bOB","br7",()=>B.a1H(D.biw))
x($,"bOU","b8G",()=>B.a1H(D.d4e))
x($,"bOS","be5",()=>B.a1H(D.d5k))
x($,"bOT","brg",()=>A.bc1($.b8G(),$.be2(),257,286,15))
x($,"bOR","brf",()=>A.bc1($.be5(),$.b8E(),0,30,15))
x($,"bOQ","bre",()=>A.bc1(null,$.br9(),0,19,7))
x($,"bRx","beF",()=>{var v=null,u="ISOSpeed"
return B.ai([11,A.aa("ProcessingSoftware",D.b2,v),254,A.aa("SubfileType",D.cr,1),255,A.aa("OldSubfileType",D.cr,1),256,A.aa("ImageWidth",D.cr,1),257,A.aa("ImageLength",D.cr,1),258,A.aa("BitsPerSample",D.aC,1),259,A.aa("Compression",D.aC,1),262,A.aa("PhotometricInterpretation",D.aC,1),263,A.aa("Thresholding",D.aC,1),264,A.aa("CellWidth",D.aC,1),265,A.aa("CellLength",D.aC,1),266,A.aa("FillOrder",D.aC,1),269,A.aa("DocumentName",D.b2,v),270,A.aa("ImageDescription",D.b2,v),271,A.aa("Make",D.b2,v),272,A.aa("Model",D.b2,v),273,A.aa("StripOffsets",D.cr,v),274,A.aa("Orientation",D.aC,1),277,A.aa("SamplesPerPixel",D.aC,1),278,A.aa("RowsPerStrip",D.cr,1),279,A.aa("StripByteCounts",D.cr,1),280,A.aa("MinSampleValue",D.aC,1),281,A.aa("MaxSampleValue",D.aC,1),282,A.aa("XResolution",D.di,1),283,A.aa("YResolution",D.di,1),284,A.aa("PlanarConfiguration",D.aC,1),285,A.aa("PageName",D.b2,v),286,A.aa("XPosition",D.di,1),287,A.aa("YPosition",D.di,1),290,A.aa("GrayResponseUnit",D.aC,1),291,A.aa("GrayResponseCurve",D.A,v),292,A.aa("T4Options",D.A,v),293,A.aa("T6Options",D.A,v),296,A.aa("ResolutionUnit",D.aC,1),297,A.aa("PageNumber",D.aC,2),300,A.aa("ColorResponseUnit",D.A,v),301,A.aa("TransferFunction",D.aC,768),305,A.aa("Software",D.b2,v),306,A.aa("DateTime",D.b2,v),315,A.aa("Artist",D.b2,v),316,A.aa("HostComputer",D.b2,v),317,A.aa("Predictor",D.aC,1),318,A.aa("WhitePoint",D.di,2),319,A.aa("PrimaryChromaticities",D.di,6),320,A.aa("ColorMap",D.aC,v),321,A.aa("HalftoneHints",D.aC,2),322,A.aa("TileWidth",D.cr,1),323,A.aa("TileLength",D.cr,1),324,A.aa("TileOffsets",D.cr,v),325,A.aa("TileByteCounts",D.cr,v),326,A.aa("BadFaxLines",D.A,v),327,A.aa("CleanFaxData",D.A,v),328,A.aa("ConsecutiveBadFaxLines",D.A,v),332,A.aa("InkSet",D.A,v),333,A.aa("InkNames",D.A,v),334,A.aa("NumberofInks",D.A,v),336,A.aa("DotRange",D.A,v),337,A.aa("TargetPrinter",D.b2,v),338,A.aa("ExtraSamples",D.aC,v),339,A.aa("SampleFormat",D.aC,1),340,A.aa("SMinSampleValue",D.A,v),341,A.aa("SMaxSampleValue",D.A,v),342,A.aa("TransferRange",D.A,v),343,A.aa("ClipPath",D.A,v),512,A.aa("JPEGProc",D.A,v),513,A.aa("JPEGInterchangeFormat",D.A,v),514,A.aa("JPEGInterchangeFormatLength",D.A,v),529,A.aa("YCbCrCoefficients",D.di,3),530,A.aa("YCbCrSubSampling",D.aC,1),531,A.aa("YCbCrPositioning",D.aC,1),532,A.aa("ReferenceBlackWhite",D.di,6),700,A.aa("ApplicationNotes",D.aC,1),18246,A.aa("Rating",D.aC,1),33421,A.aa("CFARepeatPatternDim",D.A,v),33422,A.aa("CFAPattern",D.A,v),33423,A.aa("BatteryLevel",D.A,v),33432,A.aa("Copyright",D.b2,v),33434,A.aa("ExposureTime",D.di,1),33437,A.aa("FNumber",D.di,v),33723,A.aa("IPTC-NAA",D.cr,1),34665,A.aa("ExifOffset",D.A,v),34675,A.aa("InterColorProfile",D.A,v),34850,A.aa("ExposureProgram",D.aC,1),34852,A.aa("SpectralSensitivity",D.b2,v),34853,A.aa("GPSOffset",D.A,v),34855,A.aa(u,D.cr,1),34856,A.aa("OECF",D.A,v),34864,A.aa("SensitivityType",D.aC,1),34866,A.aa("RecommendedExposureIndex",D.cr,1),34867,A.aa(u,D.cr,1),36864,A.aa("ExifVersion",D.lq,v),36867,A.aa("DateTimeOriginal",D.b2,v),36868,A.aa("DateTimeDigitized",D.b2,v),36880,A.aa("OffsetTime",D.b2,v),36881,A.aa("OffsetTimeOriginal",D.b2,v),36882,A.aa("OffsetTimeDigitized",D.b2,v),37121,A.aa("ComponentsConfiguration",D.lq,v),37122,A.aa("CompressedBitsPerPixel",D.A,v),37377,A.aa("ShutterSpeedValue",D.A,v),37378,A.aa("ApertureValue",D.A,v),37379,A.aa("BrightnessValue",D.A,v),37380,A.aa("ExposureBiasValue",D.A,v),37381,A.aa("MaxApertureValue",D.A,v),37382,A.aa("SubjectDistance",D.A,v),37383,A.aa("MeteringMode",D.A,v),37384,A.aa("LightSource",D.A,v),37385,A.aa("Flash",D.A,v),37386,A.aa("FocalLength",D.A,v),37396,A.aa("SubjectArea",D.A,v),37500,A.aa("MakerNote",D.lq,v),37510,A.aa("UserComment",D.lq,v),37520,A.aa("SubSecTime",D.A,v),37521,A.aa("SubSecTimeOriginal",D.A,v),37522,A.aa("SubSecTimeDigitized",D.A,v),40091,A.aa("XPTitle",D.A,v),40092,A.aa("XPComment",D.A,v),40093,A.aa("XPAuthor",D.A,v),40094,A.aa("XPKeywords",D.A,v),40095,A.aa("XPSubject",D.A,v),40960,A.aa("FlashPixVersion",D.A,v),40961,A.aa("ColorSpace",D.aC,1),40962,A.aa("ExifImageWidth",D.aC,1),40963,A.aa("ExifImageLength",D.aC,1),40964,A.aa("RelatedSoundFile",D.A,v),40965,A.aa("InteroperabilityOffset",D.A,v),41483,A.aa("FlashEnergy",D.A,v),41484,A.aa("SpatialFrequencyResponse",D.A,v),41486,A.aa("FocalPlaneXResolution",D.A,v),41487,A.aa("FocalPlaneYResolution",D.A,v),41488,A.aa("FocalPlaneResolutionUnit",D.A,v),41492,A.aa("SubjectLocation",D.A,v),41493,A.aa("ExposureIndex",D.A,v),41495,A.aa("SensingMethod",D.A,v),41728,A.aa("FileSource",D.A,v),41729,A.aa("SceneType",D.A,v),41730,A.aa("CVAPattern",D.A,v),41985,A.aa("CustomRendered",D.A,v),41986,A.aa("ExposureMode",D.A,v),41987,A.aa("WhiteBalance",D.A,v),41988,A.aa("DigitalZoomRatio",D.A,v),41989,A.aa("FocalLengthIn35mmFilm",D.A,v),41990,A.aa("SceneCaptureType",D.A,v),41991,A.aa("GainControl",D.A,v),41992,A.aa("Contrast",D.A,v),41993,A.aa("Saturation",D.A,v),41994,A.aa("Sharpness",D.A,v),41995,A.aa("DeviceSettingDescription",D.A,v),41996,A.aa("SubjectDistanceRange",D.A,v),42016,A.aa("ImageUniqueID",D.A,v),42032,A.aa("CameraOwnerName",D.b2,v),42033,A.aa("BodySerialNumber",D.b2,v),42034,A.aa("LensSpecification",D.A,v),42035,A.aa("LensMake",D.b2,v),42036,A.aa("LensModel",D.b2,v),42037,A.aa("LensSerialNumber",D.b2,v),42240,A.aa("Gamma",D.di,1),50341,A.aa("PrintIM",D.A,v),59932,A.aa("Padding",D.A,v),59933,A.aa("OffsetSchema",D.A,v),65e3,A.aa("OwnerName",D.b2,v),65001,A.aa("SerialNumber",D.b2,v)],y.S,B.a7("YP"))})
x($,"bPd","be8",()=>B.ayF(1))
x($,"bPe","brw",()=>A.bBy(C.fo.gaG($.be8())))
x($,"bNj","bdP",()=>B.b5(4096,null,!1,B.a7("f?")))
w($,"bRt","bsJ",()=>D.QS.gaOO())})()};
(a=>{a["WW5zdQ+6qs288DglpVHCxCPNPQY="]=a.current})($__dart_deferred_initializers__);