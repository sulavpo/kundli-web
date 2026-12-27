((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={aLH:function aLH(){},b3M:function b3M(d){this.a=d},
bx2(d,e,f,g,h,i){var x=A.bdP(),w=A.bdP(),v=A.bdP(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aof(d,h,x,w,v,u,t,s)
x.aBO(g,e,f,i)
x.auQ(D.k4)
return x},
bia(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
bdP(){return new A.aSL()},
bEs(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bEt(r,s)
v&2&&B.F(d)
d[t]=r}},
bEt(d,e){var x,w=0
do{x=A.k2(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.k2(w,1)},
bnh(d){return d<256?$.bfZ()[d]:$.bfZ()[256+A.k2(d,7)]},
be0(d,e,f,g,h){return new A.b0X(d,e,f,g,h)},
k2(d,e){if(d>=0)return C.d.DD(d,e)
else return C.d.DD(d,e)+C.d.l7(2,(~e>>>0)+65536&65535)},
yD:function yD(d,e){this.a=d
this.b=e},
aof:function aof(d,e,f,g,h,i,j,k){var _=this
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
_.a3=_.a5=_.X=_.U=_.A=_.bh=_.bq=_.y2=_.y1=_.xr=$},
lM:function lM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aSL:function aSL(){this.c=this.b=this.a=$},
b0X:function b0X(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a8h:function a8h(){},
H_:function H_(d,e){this.a=d
this.b=e},
bcg(d,e,f,g){var x,w,v,u,t=new A.auw(e)
if(g==null)g=0
B.ea(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.cH(d))
u=J.hN(C.u.gaH(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
auw:function auw(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
aux:function aux(){},
bAr(d,e){var x=e==null?32768:e
return new A.azD(new Uint8Array(x),d)},
azD:function azD(d,e){this.b=0
this.c=d
this.a=e},
azE:function azE(){},
eg:function eg(d){this.a=-1
this.b=d},
ma:function ma(d,e){this.a=d
this.b=e},
Ad:function Ad(d){this.a=d},
bwj(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.Ae(x)},
Ae:function Ae(d){this.a=d},
Af:function Af(d){this.a=d},
Ag:function Ag(d){this.a=d},
Ah:function Ah(d){this.a=d},
Ai:function Ai(d){this.a=d},
Ak:function Ak(d,e){this.a=d
this.b=e},
Al:function Al(d){this.a=d},
Am:function Am(d,e){this.a=d
this.b=e},
An:function An(d){this.a=d},
Ao:function Ao(d,e){this.a=d
this.b=e},
vA:function vA(d){this.a=d},
ann:function ann(d){this.a=d},
W4:function W4(d){this.a=d},
FY(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=D.If.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+C.d.bT(B.bC(d),1)
case 7:return d*10922+C.d.bT(B.bC(d),1)
case 8:return d*715827882+C.d.bT(B.bC(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bT(B.bC(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+C.d.bT(B.bC(d),1)
case 7:return d*2184+C.d.bT(B.bC(d),1)
case 8:return d*143165576+C.d.bT(B.bC(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bT(B.bC(d),6)
case 2:return C.d.bT(B.bC(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return C.d.bT(B.bC(d),1)
case 7:return d*128+C.d.bT(B.bC(d),1)
case 8:return d*8421504+C.d.bT(B.bC(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bT(B.bC(d),14)
case 2:return C.d.bT(B.bC(d),12)
case 3:return C.d.bT(B.bC(d),8)
case 4:return d
case 5:return d*65537
case 6:return C.d.bT(B.bC(d),9)
case 7:return C.d.bT(B.bC(d),1)
case 8:return d*32768+C.d.bT(B.bC(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bT(B.bC(d),30)
case 2:return C.d.bT(B.bC(d),28)
case 3:return C.d.bT(B.bC(d),24)
case 4:return C.d.bT(B.bC(d),16)
case 5:return d
case 6:return C.d.bT(B.bC(d),25)
case 7:return C.d.bT(B.bC(d),17)
case 8:return C.d.bT(B.bC(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bT(B.bC(d),5)
case 2:return d<=0?0:C.d.bT(B.bC(d),3)
case 3:return d<=0?0:d*2+C.d.bT(B.bC(d),6)
case 4:return d<=0?0:d*516+C.d.bT(B.bC(d),5)
case 5:return d<=0?0:d*33818640+C.d.bT(B.bC(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+C.d.bT(B.bC(d),6)
case 8:return d<0?d*16777216:d*16909320+C.d.bT(B.bC(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bT(B.bC(d),13)
case 2:return d<=0?0:C.d.bT(B.bC(d),11)
case 3:return d<=0?0:C.d.bT(B.bC(d),7)
case 4:return d<=0?0:d*2+C.d.bT(B.bC(d),14)
case 5:return d<=0?0:d*131076+C.d.bT(B.bC(d),13)
case 6:return C.d.bT(B.bC(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+C.d.bT(B.bC(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bT(B.bC(d),29)
case 2:return d<=0?0:C.d.bT(B.bC(d),27)
case 3:return d<=0?0:C.d.bT(B.bC(d),23)
case 4:return d<=0?0:C.d.bT(B.bC(d),15)
case 5:return d<=0?0:d*2+C.d.bT(B.bC(d),30)
case 6:return C.d.bT(B.bC(d),24)
case 7:return C.d.bT(B.bC(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return C.b.T(C.b.a0(d,0,1)*3)
case 2:return C.b.T(C.b.a0(d,0,1)*15)
case 3:return C.b.T(C.b.a0(d,0,1)*255)
case 4:return C.b.T(C.b.a0(d,0,1)*65535)
case 5:return C.b.T(C.b.a0(d,0,1)*4294967295)
case 6:return C.b.T(d<0?C.b.a0(d,-1,1)*128:C.b.a0(d,-1,1)*127)
case 7:return C.b.T(d<0?C.b.a0(d,-1,1)*32768:C.b.a0(d,-1,1)*32767)
case 8:return C.b.T(d<0?C.b.a0(d,-1,1)*2147483648:C.b.a0(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
i0:function i0(d,e){this.a=d
this.b=e},
B9:function B9(d,e){this.a=d
this.b=e},
YZ(d){var x,w=new A.Im(B.q(y.N,y.P))
w.are(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.cH(x))
return w},
Im:function Im(d){this.b=null
this.a=d},
aa(d,e,f){return new A.Z_(d,e)},
Z_:function Z_(d,e){this.a=d
this.b=e},
wp:function wp(d){this.a=d},
au1:function au1(d){this.a=d},
bje(d){var x=new A.pq(B.q(y.S,y.r),new A.wp(B.q(y.N,y.P)))
x.aNw(d)
return x},
pq:function pq(d,e){this.a=d
this.b=e},
au2:function au2(d){this.a=d},
au3:function au3(d){this.a=d},
pr:function pr(d,e){this.a=d
this.b=e},
Bq:function Bq(){},
Uc(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gd1()
if(k==null||k===d)return e.gca()
x=C.b.T(e.gca())
w=k.gdf()
v=k.KQ(x)/w
u=k.b
t=u>=3
s=t?k.KJ(x)/w:v
r=t?k.KE(x)/w:v
q=u>=4?k.uQ(x)/w:1
p=new A.b9C(d,d.gdf(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.e(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
b9C:function b9C(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bc9(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.iw(null,null,null,d,k,h,g,0)
x.gdR().push(x)
x.a3F(n,i,e,f,j,l,m,D.cr,!1)
return x},
a_a(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.YZ(w)
w=new A.iw(x,x,w,x,d.r,d.w,d.y,d.z)
w.arh(d,e,f,g)
return w},
mh(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.lZ(f)
x=d.e
x=x==null?w:A.YZ(x)
v=new A.iw(v,w,x,w,d.r,d.w,d.y,d.z)
v.arf(d,e,f)
return v},
bcb(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&C.d.l7(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
bji(d,e,f){var x,w=d.k8(0,0)
for(x=e.a,x=x.gR(x);x.n();){A.bpI(w,f,null,null,x.gM())
w.n()}},
bz4(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gd1()
if(!(f instanceof A.ps)||!(e instanceof A.ps)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.bc9(g,g,D.cr,0,D.lo,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.W
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.F(t)
t[s]=s}r=e.c
q=A.bc9(g,g,D.cr,0,D.lo,1,g,0,r,g,x,!1)
A.bji(w,q,a2)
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
Zk:function Zk(d,e){this.a=d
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
aun:function aun(d,e){this.a=d
this.b=e},
aum:function aum(){},
i4:function i4(){},
J7:function J7(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
J8:function J8(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
J9:function J9(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Ja:function Ja(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jb:function Jb(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Jc:function Jc(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Bs:function Bs(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Bt:function Bt(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Bu:function Bu(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Jd:function Jd(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Bv:function Bv(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
ps:function ps(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
BF:function BF(d,e){this.a=d
this.b=e},
bkR(d){return new A.x5(-1,0,-d.c,d)},
x5:function x5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkS(d){return new A.x6(-1,0,-d.c,d)},
x6:function x6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkT(d){return new A.x7(-1,0,-d.c,d)},
x7:function x7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkU(d){return new A.x8(-1,0,-d.c,d)},
x8:function x8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkV(d){return new A.x9(-1,0,-d.c,d)},
x9:function x9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkW(d){return new A.xa(-1,0,-d.c,d)},
xa:function xa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aB3(d){return new A.xb(-1,0,0,-1,0,d)},
xb:function xb(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bkX(d){return new A.xc(-1,0,-d.c,d)},
xc:function xc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aB4(d){return new A.xd(-1,0,0,-2,0,d)},
xd:function xd(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bkY(d){return new A.xe(-1,0,-d.c,d)},
xe:function xe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aB5(d){return new A.xf(-1,0,0,-(d.c<<2>>>0),d)},
xf:function xf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bkZ(d){return new A.xg(-1,0,-d.c,d)},
xg:function xg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f3:function f3(){},
bpF(d,e){var x
if(e===D.dA)x=A.oJ(d)>0
else x=d.gcB()===D.cr&&!d.gBu()
return x},
bf7(d,e){return e>=5&&e<=8?d.gbk():d.gdh()},
bf6(d,e){return e>=5&&e<=8?d.gdh():d.gbk()},
bM8(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.bpF(d,f))return!1
x=d.xP()
w=A.oJ(d)
v=new A.aV8(x,w,A.bf7(d,o),A.bf6(d,o))
v.arz(d,o)
u=e.xP()
t=e.a.giV()
if(f===D.dA){if(A.oJ(e)!==w)return!1
A.bIv(v,u,t,g,h,i,j,m,n)
return!0}if(e.gcB()!==D.cr||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.bIt(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.bIq(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.bIs(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
bIv(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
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
bIt(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=C.b.T(w)
h[x]=w-v
u=d.f
u===$&&B.b()
j[x]=v*u
i[x]=C.d.a0(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=C.b.T(r)
p=C.d.a0(q+1,0,k)
o=d.e
o===$&&B.b()
n=d.r
n===$&&B.b()
A.bHS(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
bHS(d,e,f,g,h,i,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=g.$flags|0,w=(i&1)===0,v=0;v<a0;++v){u=a1[v]
t=e+u
s=a2[v]
r=e+s
q=f+u
p=f+s
o=a3[v]
if(w){A.bJD(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=C.b.T(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.F(g)
g[h]=u}}},
b42(d,e,f,g,h,i){return C.b.T(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bJD(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bFV(d,e,f,g,h,i,j,k,l,m)
return}x=A.b42(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.F(k)
k[l]=x
if(m===4){k[l+1]=A.b42(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.b42(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bFV(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.b42(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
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
bIq(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=C.b.T(x*b1)
v=x+1
u=C.b.T(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}if((a1&1)===0){A.bIr(a4,a5,a6,a7,a8,a9,b0,b2,a2,a3)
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
A.bIW(r,g+h*f+w*e,i,e,a1,t)}d=k*i
for(j=0;j<a1;++j,l=a0){a0=l+1
i=C.d.dZ(t[j],d)
s&2&&B.F(a5)
a5[l]=i}}}},
bIr(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0.a,d=a0.f
d===$&&B.b()
x=a0.b
w=a0.r
w===$&&B.b()
v=x===4
u=new A.akQ()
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
u.amG(e,j+l+i*d,d,w,h,m,x)
f=n+1
if(u.w){j=u.e
i=u.d
j=C.d.dZ(j,i)
t&2&&B.F(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dZ(u.f,i)
f=n+1
a1[n]=C.d.dZ(u.r,i)
n=f}else n=f}else{j=C.d.dZ(u.a,g)
t&2&&B.F(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dZ(u.b,g)
f=n+1
a1[n]=C.d.dZ(u.c,g)
n=f}else n=f}f=n+1
j=C.d.dZ(u.d,g)
t&2&&B.F(a1)
a1[n]=j}}},
bIW(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&B.F(i)
i[v]=u+t}},
bIs(c7,c8,c9,d0,d1,d2,d3,d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=c7.b,c2=c7.a,c3=d2*4,c4=new Int32Array(c3),c5=new Uint8Array(c3),c6=new Float64Array(d2)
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
if(!a9){b1=A.bGw(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=C.d.l7(1,b0)
a6=A.bpS(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&C.d.l7(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:C.b.T(b7)
c3&2&&B.F(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.FR(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.FR(f,m[0],m[1],m[2],m[3])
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
bGw(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.F(i)
i[w]=v}return A.FR(h,A.FR(g,i[0],i[1],i[2],i[3]),A.FR(g,i[4],i[5],i[6],i[7]),A.FR(g,i[8],i[9],i[10],i[11]),A.FR(g,i[12],i[13],i[14],i[15]))},
FR(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aV8:function aV8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
akQ:function akQ(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bFR(d){var x=d.gnN().h(0,"ifd0").gju()
if(x==null)x=1
return new B.i(A.bf7(d,x),A.bf6(d,x))},
bIu(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.bLq(a4),a1=A.bFR(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=C.b.aD(b1*(a3/a2))}if(b1==null||b1<=0)b1=C.b.aD(a6*(a2/a3))
for(a0=a4.gdR(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.u)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.Im(B.q(w,v)):o).a
if(!o.an(d))o.m(0,d,new A.pq(B.q(u,t),new A.wp(B.q(w,v))))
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
f=A.bpJ((g===$?p.x=B.a([],s):g).length>1?A.mh(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.oO(f)
if(o)r=f}r.toString
return r},
bpJ(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.k(A.bjf("Invalid size"))
if(A.bKX(f9))return A.bIu(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gBu())f8.a=D.dA
w=1
if(f9.gnN().h(0,f7).a.an(274)&&f9.gnN().h(0,f7).gju()!==1){v=f9.gnN().h(0,f7).gju()
v.toString
if(v>=2&&v<=8&&C.c.eE(f9.gdR(),new A.b8B(f8)))w=v
else f9=A.bpA(f9)}u=A.bf7(f9,w)
t=A.bf6(f9,w)
if(g1==null||g1<=0){g5.toString
g1=C.b.aD(g5*(t/u))}if(x||g5<=0)g5=C.b.aD(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.mh(f9,!1,!1):A.bpA(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=C.d.dZ(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=C.d.dZ(p*t,g1)
o=f9.gdR().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.a([],v):k)[l]
i=A.a_a(j,g1,!0,g5)
h=m==null
if(!h)m.oO(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.bM8(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===D.XD){d=j.f1(0,0)
a0=j.go3()===2||j.go3()===4
for(p=0;p<g1;p=a2){a1=C.b.T(p*f)
a2=p+1
a3=C.b.T(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=C.b.T(r*e)
a5=r+1
a6=C.b.T(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cN(b9,a7,d)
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
if(h!=null)h.ih(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.ih(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===D.dA){h=j.a
if((h==null?f6:h.gd1())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:C.b.T(g.k8(h,c4).gca())
if(h==null)h=0
g=i.a
if(g!=null)g.kP(r,p,h)}}else{d=j.f1(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cN(h,a7,d)
h=d.gaf()
g=d.gaw()
c5=d.gau()
c6=d.gaC()
c7=i.a
if(c7!=null)c7.ih(r,p,h,g,c5,c6)}}}}else if(h===D.XC){c8=j.f1(0,0)
c9=j.f1(0,0)
d0=j.f1(0,0)
d1=j.f1(0,0)
h=j.a
g=h==null
c5=g?f6:h.a
d2=(c5==null?0:c5)-1
h=g?f6:h.b
d3=(h==null?0:h)-1
for(p=0;p<g1;++p){d4=p*f
d5=C.b.T(d4)
d6=d4-d5
d7=C.d.a0(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=C.b.T(d8)
e0=d8-d9
e1=C.d.a0(d9+1,0,d2)
h=j.a
if(h!=null)h.cN(d9,d5,c8)
h=j.a
if(h!=null)h.cN(d9,d7,c9)
h=j.a
if(h!=null)h.cN(e1,d5,d0)
h=j.a
if(h!=null)h.cN(e1,d7,d1)
e2=c8.gaC()
e3=d0.gaC()
e4=c9.gaC()
e5=d1.gaC()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.U5(c8.gaf(),d0.gaf(),c9.gaf(),d1.gaf(),e2,e3,e4,e5,e0,d6,e6)
g=A.U5(c8.gaw(),d0.gaw(),c9.gaw(),d1.gaw(),e2,e3,e4,e5,e0,d6,e6)
c5=A.U5(c8.gau(),d0.gau(),c9.gau(),d1.gau(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.ih(r,p,h,g,c5,e6)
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
if(f4!=null)f4.ih(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.yl(r,p,j.X2(r*e,f5,f8.a))}}if(w!==1)m.gnN().h(0,f7).sju(f6)
m.toString
return m},
b8B:function b8B(d){this.a=d},
bKs(d,e){switch(e.a){case 0:A.b8T(d)
break
case 1:A.bq0(d)
break
case 2:A.bKv(d)
break}return d},
bq0(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdR().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=C.d.b5(q,2)
if(!s){o=J.dl(t.gaH(t))
if(o==null){t=u.a
t=t==null?d:t.gaH(t)
if(t==null)t=C.u.gaH(new Uint8Array(0))
o=J.dl(t)}n=u.a.giV()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
C.u.d9(m,0,n,o,j)
C.u.d9(o,j,j+n,o,i)
C.u.fJ(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gd1())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cN(h,k,d)
if(g==null)g=new A.f3()
t=u.a
f=t==null?d:t.cN(h,l,d)
if(f==null)f=new A.f3()
e=g.gca()
g.sca(f.gca())
f.sca(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cN(h,k,d)
if(g==null)g=new A.f3()
t=u.a
f=t==null?d:t.cN(h,l,d)
if(f==null)f=new A.f3()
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
b8T(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdR().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=C.d.b5(r,2)
o=A.oJ(u)
if(o>0){t=u.a
n=t==null?e:J.dl(t.gaH(t))
if(n==null){t=u.a
t=t==null?e:t.gaH(t)
if(t==null)t=C.u.gaH(new Uint8Array(0))
n=J.dl(t)}m=u.a.giV()
for(l=0;l<q;++l)A.bqN(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gd1())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cN(i,l,e)
if(h==null)h=new A.f3()
t=u.a
g=t==null?e:t.cN(j,l,e)
if(g==null)g=new A.f3()
f=h.gca()
h.sca(g.gca())
g.sca(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cN(i,l,e)
if(h==null)h=new A.f3()
t=u.a
g=t==null?e:t.cN(j,l,e)
if(g==null)g=new A.f3()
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
bKv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdR().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.a([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.oJ(u)
if(p>0){t=u.a
t=t==null?f:J.dl(t.gaH(t))
if(t==null){t=u.a
t=t==null?f:t.gaH(t)
if(t==null)t=C.u.gaH(new Uint8Array(0))
t=J.dl(t)}A.bqN(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gd1())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b5(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cN(j,m,f)
if(i==null)i=new A.f3()
t=u.a
h=t==null?f:t.cN(k,o,f)
if(h==null)h=new A.f3()
g=i.gca()
i.sca(h.gca())
h.sca(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b5(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cN(j,m,f)
if(i==null)i=new A.f3()
t=u.a
h=t==null?f:t.cN(k,o,f)
if(h==null)h=new A.f3()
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
Za:function Za(d,e){this.a=d
this.b=e},
bKX(d){return C.c.d7(d.gdR(),new A.b8Z(d))},
bLq(d){return C.c.h2(d.gdR(),new A.b9e())},
b8Z:function b8Z(d){this.a=d},
b9e:function b9e(){},
bN5(d){var x,w,v,u,t,s,r
for(x=d.gdR(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gd1())!=null?t.aNu(!0,t.go3()):A.mh(t,!0,!1)
s=v==null
if(!s)v.oO(r)
if(s)v=r}v.toString
return v},
bN6(d){return C.c.d7(d.gdR(),new A.bao())?A.bN5(d):d},
bao:function bao(){},
bjf(d){return new A.a_e(d)},
a_e:function a_e(d){this.a=d},
bAN(d){return new A.tB(d,null)},
bEJ(){var x,w,v=J.iY(4,y.Q)
for(x=y.c,w=0;w<4;++w)v[w]=new B.bJ(null,x)
return new A.adx(v)},
ak3(d){var x=0,w=B.B(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ak3=B.C(function(e,f){if(e===1)return B.y(f,w)
for(;;)switch(x){case 0:j=B.a([],y.w)
i=A.bAF(!0,null,D.ka5,!1,!1,D.IJ)
u=d.length,t=y.j,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a3(B.aK("RenderBox was not laid out: "+B.x(r).k(0)+"#"+B.bL(r)))
x=6
return B.v(q.CO(new B.w(0,0,0+p.a,0+p.b),3),$async$ak3)
case 6:o=f
x=7
return B.v(o.of(C.q2),$async$ak3)
case 7:n=f
n.toString
p=J.dl(C.b6.gaH(n))
q=o.c
m=o.d
l=new A.iw(null,null,null,null,0,D.lo,0,0)
l.arg(null,C.u.gaH(p),p.byteOffset,null,D.cr,0,0,D.lo,m,null,0,4,null,null,D.cr,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.aAe(D.ka4,D.k9A,D.UR,null,!1,null)
p=new A.a2b(k,new A.b9B(new A.aCF(l,null,m,q,D.IF,new B.B0(p))))
q=k.a
p.c=A.bAL(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.u)(d),++s
x=3
break
case 5:v=new A.aoG(i,j).lF()
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$ak3,w)},
bLo(d,e,f){var x=null,w=e.eJ($.akq(),y.q),v=new A.b9c(),u=y.p
return B.a([v.$2(x,new A.Vk(d,x)),v.$2(f.gVJ(),B.aO(B.a([B.bh(B.cc(new B.Kx(d,w,!0,x),x,x),1,x),C.a8,new B.Lk(d,x)],u),C.o,C.h,C.k)),v.$2(f.gVK(),new B.L2(d,!0,x)),v.$2(f.gaiY(),new A.aai(d,x))],u)},
tB:function tB(d,e){this.d=d
this.a=e},
adx:function adx(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
aVD:function aVD(d){this.a=d},
aVE:function aVE(d){this.a=d},
aVF:function aVF(d,e){this.a=d
this.b=e},
aVG:function aVG(d,e){this.a=d
this.b=e},
b9B:function b9B(d){this.a=d},
b9c:function b9c(){},
b9d:function b9d(d,e){this.a=d
this.b=e},
aai:function aai(d,e){this.c=d
this.a=e},
aPe:function aPe(d){this.a=d},
Vl:function Vl(d,e,f){this.c=d
this.d=e
this.a=f},
am2:function am2(d){this.a=d},
am1:function am1(d){this.a=d},
Vk:function Vk(d,e){this.e=d
this.a=e},
alZ:function alZ(d){this.a=d},
am_:function am_(d){this.a=d},
am0:function am0(d){this.a=d},
alX:function alX(d,e,f){this.a=d
this.b=e
this.c=f},
alY:function alY(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a_T:function a_T(d,e,f){this.c=d
this.d=e
this.a=f},
aby:function aby(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a2p:function a2p(){},
bAF(d,e,f,g,h,i){var x=new A.aAx(B.aQ(y.M),B.aQ(y.u))
x.aro(!0,e,f,!1,!1,i)
return x},
a2w:function a2w(d,e){this.a=d
this.b=e},
aAx:function aAx(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
aAz:function aAz(d){this.a=d},
aAy:function aAy(){},
aAA:function aAA(d,e){this.a=d
this.b=e},
a2n(d,e){var x=B.a([],e.i("t<0>"))
if(d!=null)C.c.O(x,d)
return new A.kB(x,e.i("kB<0>"))},
bkK(d){var x=B.a0(d).i("a_<1,eI>")
x=B.R(new B.a_(d,new A.aAs(),x),x.i("aA.E"))
return A.a2n(x,y.z)},
bcP(d){var x=B.a0(d).i("a_<1,fP>")
x=B.R(new B.a_(d,new A.aAr(),x),x.i("aA.E"))
return A.a2n(x,y.ac)},
kB:function kB(d,e){this.a=d
this.$ti=e},
aAs:function aAs(){},
aAr:function aAr(){},
UY:function UY(){},
c6:function c6(){},
x3:function x3(d){this.a=d},
a2q:function a2q(){},
L9(d,e){var x=B.q(y.N,e)
if(d!=null)x.O(0,d)
return new A.cA(x,e.i("cA<0>"))},
x4(d,e){return new A.cA(d,e.i("cA<0>"))},
aAt(d){var x=y.z
return A.x4(d.uo(0,new A.aAu(),y.N,x),x)},
cA:function cA(d,e){this.a=d
this.$ti=e},
aAu:function aAu(){},
aAv:function aAv(){},
aAw:function aAw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkL(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.q(y.N,y.K):h
return new A.La(x,g,f,d,w)},
La:function La(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
eI:function eI(d,e){this.a=d
this.b=e},
e9:function e9(d){this.a=d},
bAJ(d){var x,w,v=C.b.ar(d,5)
if(C.e.p(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=C.e.ak(v,0,(w==="."?x-1:x)+1)}return v},
bkO(d,e){var x,w,v,u
if(B.ji(e)){if(e>=0){$.bfN()
x=e<4096}else x=!1
if(x){x=$.bfN()
w=x[e]
if(w==null){w=C.d.k(e)
x[e]=w
x=w}else x=w
d.dB(new B.ct(x))}else d.dB(new B.ct(C.d.k(e)))
return}if(e===0){d.dB(new B.ct(C.b.gmU(e)?"-0":"0"))
return}v=$.bcQ.h(0,e)
if(v!=null){d.dB(new B.ct(v))
return}u=A.bAJ(e)
if($.bcQ.a<65536)$.bcQ.m(0,e,u)
d.dB(new B.ct(u))},
fP:function fP(d){this.a=d},
jM:function jM(d){this.a=d},
a2B:function a2B(d,e){this.a=d
this.b=e},
a2y:function a2y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
et:function et(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.qW$=h
_.qX$=i
_.qY$=j
_.qZ$=k
_.$ti=l},
adw:function adw(){},
Ct:function Ct(d){this.a=d
this.b=0},
a2z:function a2z(d,e){this.a=d
this.b=e},
tC:function tC(d,e,f){this.a=d
this.b=e
this.c=f},
L8:function L8(d,e){this.a=d
this.b=e},
lk:function lk(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
aAG:function aAG(d,e){this.a=d
this.b=e},
a2C:function a2C(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.qW$=g
_.qX$=h
_.qY$=i
_.qZ$=j},
aAF:function aAF(){},
aAD:function aAD(){},
aAE:function aAE(){},
ady:function ady(){},
a2r:function a2r(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.qW$=j
_.qX$=k
_.qY$=l
_.qZ$=m},
a2A:function a2A(d,e){this.a=d
this.b=e},
F7:function F7(d){this.a=d},
a2s:function a2s(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a2o:function a2o(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.qW$=k
_.qX$=l
_.qY$=m
_.qZ$=n},
aAB:function aAB(){},
bAH(d,e,f,g,h,i){var x,w,v,u,t=A.bkM(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",D.IH)
s.m(0,"/Name",new A.e9("/I"+t.a))
s.m(0,"/ColorSpace",D.IG)
s.m(0,"/SMask",new A.eI(A.bAI(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.dB(w)
return t},
bkN(d,e){var x=e.aaG(D.cr,!0,4).xP(),w=e.gdh()
return A.bAH(d,!0,e.gbk(),x,D.IF,w)},
bAI(d,e,f,g,h){var x,w,v,u=A.bkM(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",D.IH)
t.m(0,"/Name",new A.e9("/I"+u.a))
t.m(0,"/ColorSpace",D.k9W)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.dB(w)
return u},
bkM(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.q(y.N,v)
u.m(0,"/Type",new A.e9("/XObject"))
v=A.x4(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.Lb(e,f,g,new A.Ct(w),!0,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.E(0,x)
x.arp(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.fP(e))
v.m(0,"/Height",new A.fP(f))
return x},
a2t:function a2t(d,e){this.a=d
this.b=e},
Lb:function Lb(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.qW$=n
_.qX$=o
_.qY$=p
_.qZ$=q},
a2u:function a2u(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.qW$=i
_.qX$=j
_.qY$=k
_.qZ$=l},
fu:function fu(){},
bAK(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.q(y.N,v)
if(f!=null)u.m(0,"/Type",new A.e9(f))
v=A.x4(u,v)
u=d.b++
x=d.e
x===$&&B.b()
x=new A.Cs(new A.Ct(w),e,d,u,0,v,x,B.a([],y.s),null,null,0)
d.c.E(0,x)
return x},
Cs:function Cs(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.qW$=k
_.qX$=l
_.qY$=m
_.qZ$=n},
bAL(d,e,f){var x,w,v=B.a([],y.Y),u=B.a([],y.R),t=y.N,s=y.K
s=A.x4(B.al(["/Type",D.k9R],t,s),s)
x=d.b++
w=d.e
w===$&&B.b()
w=new A.Lc(f,v,u,B.q(y.M,y.bS),!1,!1,B.q(t,y.u),B.q(t,y.b0),B.q(t,y.cC),B.q(t,y.aY),!1,d,x,0,s,w,B.a([],y.s),null,null,0)
d.c.E(0,w)
v=d.d
v===$&&B.b()
v.cx.cx.push(w)
return w},
a2x:function a2x(d,e){this.a=d
this.b=e},
Lc:function Lc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aY9$=h
_.aYa$=i
_.aQ2$=j
_.aQ3$=k
_.aQ4$=l
_.acl$=m
_.SR$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.qW$=t
_.qX$=u
_.qY$=v
_.qZ$=w},
aAC:function aAC(){},
QN:function QN(){},
a2v:function a2v(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.qW$=j
_.qX$=k
_.qY$=l
_.qZ$=m},
Cu:function Cu(){},
Ld:function Ld(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hd:function hd(d,e){this.a=d
this.b=e},
bcR:function bcR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Le:function Le(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Vq:function Vq(d,e){this.a=d
this.b=e},
aoG:function aoG(d,e){this.a=d
this.c=e
this.d=!1},
hJ:function hJ(d,e){this.a=d
this.b=e},
w5:function w5(d){this.a=d},
bhz(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
bvv(d,e){var x,w,v=d===-1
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
bpw(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return D.VK
switch(d.a){case 0:x=f
w=e
break
case 1:v=f.a
u=f.b
t=e.a
x=v/u>t/r?new A.hd(t*u/r,u):new A.hd(v,r*v/t)
w=e
break
case 2:v=f.a
u=f.b
t=e.a
w=v/u>t/r?new A.hd(t,t*u/v):new A.hd(r*v/u,r)
x=f
break
case 3:r=e.a
v=f.a
u=r*f.b/v
w=new A.hd(r,u)
x=new A.hd(v,u*v/r)
break
case 4:v=f.b
u=r*f.a/v
w=new A.hd(u,r)
x=new A.hd(u*v/r,v)
break
case 5:w=new A.hd(Math.min(e.a,f.a),Math.min(r,f.b))
x=w
break
case 6:s=e.a/r
v=f.b
x=r>v?new A.hd(v*s,v):e
r=f.a
if(x.a>r)x=new A.hd(r,r/s)
w=e
break
default:w=null
x=null}return new A.Z6(w,x)},
Vp:function Vp(d,e){this.b=d
this.d=e},
ap4:function ap4(){},
Ia:function Ia(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
akO:function akO(){},
akN:function akN(){},
Z6:function Z6(d,e){this.a=d
this.b=e},
J3:function J3(d,e){this.b=d
this.c=e
this.a=null},
auc:function auc(){},
aub:function aub(){},
aCF:function aCF(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Cn:function Cn(d,e){this.a=d
this.b=e},
a2b:function a2b(d,e){this.a=d
this.b=e
this.c=null},
aAe:function aAe(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
bme(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==D.hl&&r!==D.hm?j:t
else x=o
if(k==null)w=q!==D.hl&&r===D.hm?j:t
else w=k
if(n==null)v=q===D.hl&&r!==D.hm?j:t
else v=n
if(l==null)u=q===D.hl&&r===D.hm?j:t
else u=l
return new A.aK_(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
IE:function IE(d,e){this.a=d
this.b=e},
ID:function ID(d,e){this.a=d
this.b=e},
a5u:function a5u(d,e){this.a=d
this.b=e},
a5t:function a5t(d){this.a=d},
aK_:function aK_(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
a5K:function a5K(){},
aVq:function aVq(){},
Aw:function Aw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Bz:function Bz(){},
a6k:function a6k(){},
bDI(d){return J.bgX(d,0,null)},
bKO(d){var x=A.bKN(d.ah1(d.gC(0)).xP(),1)
return x},
bKN(d,e){var x=A.bFH(d,e)
return x},
bFH(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
bKQ(d,e){var x,w,v=d.length
if(v>=32)return A.bGt(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.dG[(e^d[x])&255]^e>>>8
x=w+1
e=D.dG[(e^d[w])&255]^e>>>8
w=x+1
e=D.dG[(e^d[x])&255]^e>>>8
x=w+1
e=D.dG[(e^d[w])&255]^e>>>8
w=x+1
e=D.dG[(e^d[x])&255]^e>>>8
x=w+1
e=D.dG[(e^d[w])&255]^e>>>8
w=x+1
e=D.dG[(e^d[x])&255]^e>>>8
x=w+1
e=D.dG[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.dG[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
bG0(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bGt(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.bpm
if(j==null)j=$.bpm=A.bG0(D.dG)
x=d.length
w=J.zv(C.u.gaH(d),d.byteOffset,x)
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
oJ(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.glV()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.giV()===d.gdh()*v?v:0},
bMI(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.F(d)
d[v]=s
d[t]=u}},
bqN(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.bMI(d,w,x,g)},
bpA(d){var x,w="ifd0"
if(!d.gnN().h(0,w).a.an(274)||d.gnN().h(0,w).gju()===1)return A.mh(d,!1,!1)
switch(d.gnN().h(0,w).gju()){case 2:x=A.b8T(A.mh(d,!1,!1))
break
case 3:x=A.bKs(A.mh(d,!1,!1),D.VS)
break
case 4:x=A.bq0(A.mh(d,!1,!1))
break
case 5:x=A.b8T(A.b8C(d,90,D.dA))
break
case 6:x=A.b8C(d,90,D.dA)
break
case 7:x=A.b8T(A.b8C(d,-90,D.dA))
break
case 8:x=A.b8C(d,-90,D.dA)
break
default:x=A.mh(d,!1,!1)
break}x.e=A.YZ(d.gnN())
x.gnN().h(0,w).sju(null)
return x},
b8C(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.d.u(a7,360)
a6=a6.gBu()?a6:A.bN6(a6)
if(a6.gBu())a8=D.dA
if(C.d.u(a5,90)===0)switch(C.d.b5(a5,90)){case 1:return A.bIy(a6)
case 2:return A.bIw(a6)
case 3:return A.bIx(a6)
default:return A.mh(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gdh()
t=a6.gdh()
s=a6.gbk()
r=a6.gbk()
q=0.5*a6.gdh()
p=0.5*a6.gbk()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdR().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.a([],u):j)[k]
t=C.b.T(s)
h=A.a_a(i,C.b.T(r),!0,t)
t=l==null
if(!t)l.oO(h)
if(t)l=h
for(t=h.a,t=t.gR(t);t.n();){g=t.gM()
f=g.gk6()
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
d=a2<(d==null?0:d)}}if(d)h.yl(f,e,i.X2(a1,a2,a8))}}l.toString
return l},
bIy(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdR(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.a_a(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oO(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.oJ(t)
if(n>0&&A.oJ(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.dl(s.gaH(s))
if(l==null){s=t.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
l=J.dl(s)}s=p.a
k=s==null?g:J.dl(s.gaH(s))
if(k==null){s=p.a
s=s==null?g:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
k=J.dl(s)}j=0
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
A.bed(l,(o*q+j)*n,m,k,j*i*n,s,n);++j}continue}j=0
for(;;){s=p.a
s=s==null?g:s.b
if(!(j<(s==null?0:s)))break
h=0
for(;;){s=p.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.cN(j,o-h,g)
p.yl(h,j,s==null?new A.f3():s);++h}++j}}v.toString
return v},
bIw(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdR(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.mh(t,!0,!0)
s=v==null
if(!s)v.oO(n)
if(s)v=n
m=A.oJ(t)
if(m>0&&A.oJ(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.dl(s.gaH(s))
if(s==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
s=J.dl(s)}r=n.a
r=r==null?h:J.dl(r.gaH(r))
if(r==null){r=n.a
r=r==null?h:r.gaH(r)
if(r==null)r=C.u.gaH(new Uint8Array(0))
r=J.dl(r)}A.bed(s,(k-1)*m,-m,r,0,k,m)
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
r=r==null?h:r.cN(p-i,s,h)
n.yl(i,j,r==null?new A.f3():r);++i}++j}}v.toString
return v},
bIx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdR(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.u)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.a_a(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.oO(o)
if(s)v=o
n=A.oJ(t)
s=!1
if(n>0)if(A.oJ(o)===n){s=t.a
s=s==null?h:s.a
if(s==null)s=0
r=d.a
r=r==null?h:r.a
s=s===(r==null?0:r)}if(s){s=t.a
r=s==null
q=r?h:s.a
m=(q==null?0:q)*n
l=r?h:J.dl(s.gaH(s))
if(l==null){s=t.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
l=J.dl(s)}s=o.a
k=s==null?h:J.dl(s.gaH(s))
if(k==null){s=o.a
s=s==null?h:s.gaH(s)
if(s==null)s=C.u.gaH(new Uint8Array(0))
k=J.dl(s)}j=0
for(;;){s=o.a
r=s==null
q=r?h:s.b
if(!(j<(q==null?0:q)))break
q=r?h:s.a
if(q==null)q=0
s=r?h:s.a
if(s==null)s=0
A.bed(l,(p-j)*n,m,k,j*q*n,s,n);++j}continue}j=0
for(;;){s=o.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=p-j
i=0
for(;;){r=o.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.cN(s,i,h)
o.yl(i,j,r==null?new A.f3():r);++i}++j}}v.toString
return v},
bed(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.F(g)
g[h]=t}},
U5(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
bpS(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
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
beB(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
n6(d,e,f){var x,w,v,u,t,s=e.gC(e),r=e.gcB(),q=d.gd1(),p=q==null?null:q.gcB()
if(p==null)p=d.gcB()
x=d.gC(d)
if(s===1){w=d.gC(d)>2?d.gfg():d.h(0,0)
e.m(0,0,A.FY(!D.N7.p(0,p)?C.b.al(w):w,p,r))}else if(s===2){w=x>2?d.gfg():d.h(0,0)
e.m(0,0,A.FY(!D.N7.p(0,p)?C.b.al(w):w,p,r))
e.m(0,1,A.FY(x===2?d.h(0,1):d.gaC(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.FY(d.h(0,v),p,r))
else if(x===2){u=A.FY(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.FY(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.FY(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
bpI(d,e,f,g,h){var x,w,v=d.gd1(),u=v==null?null:v.gcB()
if(u==null)u=d.gcB()
v=h==null
x=v?null:h.gcB()
f=x==null?f:x
if(f==null)f=d.gcB()
x=v?null:h.gC(h)
g=x==null?g:x
if(g==null)g=d.gC(d)
if(e==null)e=0
if(f===u&&g===d.gC(d)){if(v)return d.ds()
h.d5(d)
return h}switch(f.a){case 3:if(v)w=new A.vA(new Uint8Array(g))
else w=h
return A.n6(d,w,e)
case 0:return A.n6(d,v?new A.Ak(g,0):h,e)
case 1:return A.n6(d,v?new A.Am(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.Ao(g,new Uint8Array(v))}else w=h
return A.n6(d,w,e)
case 4:if(v)w=new A.Al(new Uint16Array(g))
else w=h
return A.n6(d,w,e)
case 5:if(v)w=new A.An(new Uint32Array(g))
else w=h
return A.n6(d,w,e)
case 6:if(v)w=new A.Ai(new Int8Array(g))
else w=h
return A.n6(d,w,e)
case 7:if(v)w=new A.Ag(new Int16Array(g))
else w=h
return A.n6(d,w,e)
case 8:if(v)w=new A.Ah(new Int32Array(g))
else w=h
return A.n6(d,w,e)
case 9:if(v)w=new A.Ad(new Uint16Array(g))
else w=h
return A.n6(d,w,e)
case 10:if(v)w=new A.Ae(new Float32Array(g))
else w=h
return A.n6(d,w,e)
case 11:if(v)w=new A.Af(new Float64Array(g))
else w=h
return A.n6(d,w,e)}},
fa(d){return d.gC(d)<3?d.gaf():0.299*d.gaf()+0.587*d.gaw()+0.114*d.gau()},
hx(d){var x,w,v,u=$.bg6()
u.$flags&2&&B.F(u)
u[0]=d
x=$.btA()[0]
if(d===0)return x>>>16
if($.h7==null)A.it()
w=$.biO.bH()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.byh(x)},
byh(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|C.d.DD(t+(C.d.j4(1,x-1)-1)+(C.d.oH(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
it(){var x,w,v,u,t=$.h7
if(t!=null)return t
x=new Uint32Array(65536)
$.h7=J.bgU(C.hT.gaH(x),0,null)
t=new Uint16Array(512)
$.biO.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.byi(w)
t=$.h7
t.toString
return t},
byi(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
b9D(d,e){return A.bLM(d,e,e)},
bLM(d,e,f){var x=0,w=B.B(f),v,u
var $async$b9D=B.C(function(g,h){if(g===1)return B.y(h,w)
for(;;)switch(x){case 0:u=B.dL(null,y.i)
x=3
return B.v(u,$async$b9D)
case 3:v=d.$0()
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$b9D,w)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[5],A)
D=c[11]
A.aLH.prototype={}
A.b3M.prototype={
aPC(d,e,f,g,h){var x=e.a
e.a=D.op
try{this.aLp(d,e,f,h)}finally{e.a=x}},
aLp(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.fA(w)
v=w*256
for(u=0;t=(u|0)>>>0,C.d.u(v+t,31)!==0;)++u
e.fA(t)
s=d.c
r=A.bKO(d)
d.c=s
t=d.gC(0)
A.bx2(d,this.a,t,6,e,g)
e.aXv(r)}}
A.yD.prototype={
K(){return"_DeflateFlushMode."+this.b}}
A.aof.prototype={
aBO(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.k(B.c1("Invalid Deflate parameters",null))
w=r.awW(d)
if(w==null)return!1
$.nr.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&C.d.l7(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&C.d.l7(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=C.d.l7(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.d.l7(1,t)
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
x.c=$.btk()
x=r.R8
x.a=r.p2
x.c=$.btj()
x=r.RG
x.a=r.p3
x.c=$.bti()
r.a3=r.a5=0
r.X=8
r.a3J()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
auQ(d){var x,w,v,u,t=this,s=t.x
s===$&&B.b()
if(s!==0)t.Nw()
s=t.a
x=s.c
s=s.d
s===$&&B.b()
w=!0
if(x>=s){s=t.k2
s===$&&B.b()
if(s===0)s=d!==D.nL&&t.c!==666
else s=w}else s=w
if(s){switch($.nr.bH().e){case 0:v=t.auT(d)
break
case 1:v=t.auR(d)
break
case 2:v=t.auS(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===D.kqx){t.hp(2,3)
s=$.baD()
t.vV(256,s)
t.a9M()
x=t.X
x===$&&B.b()
w=t.a3
w===$&&B.b()
if(1+x+10-w<9){t.hp(2,3)
t.vV(256,s)
t.a9M()}t.X=7}else{t.a7F(0,0,!1)
if(d===D.kqy){s=t.cy
s===$&&B.b()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.b()
x.$flags&2&&B.F(x)
x[u]=0}}}t.Nw()}}if(d!==D.k4)return 0
return 1},
a3J(){var x=this,w=x.p1
w===$&&B.b()
C.dd.u5(w,0,572,0)
w=x.p2
w===$&&B.b()
C.dd.u5(w,0,60,0)
w=x.p3
w===$&&B.b()
C.dd.u5(w,0,38,0)
w=x.p1
w.$flags&2&&B.F(w)
w[512]=1
x.y2=x.U=x.bh=x.A=0},
P7(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.b()
if(!(t<=x))break
if(t<x&&A.bia(d,v[t+1],v[t],r))++t
if(A.bia(d,u,v[t],r))break
x=v[t]
s&2&&B.F(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.F(v)
v[e]=u},
a6_(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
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
asE(){var x,w,v=this,u=v.p1
u===$&&B.b()
x=v.p4.b
x===$&&B.b()
v.a6_(u,x)
x=v.p2
x===$&&B.b()
u=v.R8.b
u===$&&B.b()
v.a6_(x,u)
v.RG.Mj(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.b()
if(u[$.bg_()[w]*2+1]!==0)break}u=v.bh
u===$&&B.b()
v.bh=u+(3*(w+1)+5+5+4)
return w},
aIe(d,e,f){var x,w,v,u=this
u.hp(d-257,5)
x=e-1
u.hp(x,5)
u.hp(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.b()
u.hp(v[$.bg_()[w]*2+1],3)}v=u.p1
v===$&&B.b()
u.a6v(v,d-1)
v=u.p2
v===$&&B.b()
u.a6v(v,x)},
a6v(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
aGt(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.b()
w=v.x
w===$&&B.b()
C.u.d9(x,w,w+f,d,e)
v.x=v.x+f},
lL(d){var x,w=this.f
w===$&&B.b()
x=this.x
x===$&&B.b()
this.x=x+1
w.$flags&2&&B.F(w)
w[x]=d},
vV(d,e){var x=d*2
this.hp(e[x]&65535,e[x+1]&65535)},
hp(d,e){var x,w=this,v=w.a3
v===$&&B.b()
x=w.a5
if(v>16-e){x===$&&B.b()
v=w.a5=(x|C.d.j4(d,v)&65535)>>>0
w.lL(v)
w.lL(A.k2(v,8))
w.a5=A.k2(d,16-w.a3)
w.a3=w.a3+(e-16)}else{x===$&&B.b()
w.a5=(x|C.d.j4(d,v)&65535)>>>0
w.a3=v+e}},
A2(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.b()
x=s.bq
x===$&&B.b()
w=s.y2
w===$&&B.b()
v=A.k2(d,8)
r.$flags&2&&B.F(r)
r[x+w*2]=v
v=s.f
w=s.bq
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
x=($.bg1()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.F(r)
r[x]=w+1
w=s.p2
w===$&&B.b()
x=A.bnh(d-1)*2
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
u+=w[t*2]*(5+$.baB()[t])}u=A.k2(u,3)
w=s.U
w===$&&B.b()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.b()
return r===x-1},
a0T(d,e){var x,w,v,u,t,s,r=this,q=r.y2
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
if(v===0)r.vV(u,d)
else{t=$.bg1()[u]
r.vV(t+256+1,d)
s=$.bg0()[t]
if(s!==0)r.hp(u-$.btc()[t],s);--v
t=A.bnh(v)
r.vV(t,e)
s=$.baB()[t]
if(s!==0)r.hp(v-$.btb()[t],s)}}while(x<r.y2)}r.vV(256,d)
r.X=d[513]},
alK(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.b()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.b()
u+=x[w*2];++w}while(w<256){x===$&&B.b()
v+=x[w*2];++w}this.y=v>A.k2(u,2)?0:1},
a9M(){var x=this,w=x.a3
w===$&&B.b()
if(w===16){w=x.a5
w===$&&B.b()
x.lL(w)
x.lL(A.k2(w,8))
x.a3=x.a5=0}else if(w>=8){w=x.a5
w===$&&B.b()
x.lL(w)
x.a5=A.k2(x.a5,8)
x.a3=x.a3-8}},
a_V(){var x=this,w=x.a3
w===$&&B.b()
if(w>8){w=x.a5
w===$&&B.b()
x.lL(w)
x.lL(A.k2(w,8))}else if(w>0){w=x.a5
w===$&&B.b()
x.lL(w)}x.a3=x.a5=0},
q8(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.b()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.b()
r=w-r
w=s.k4
w===$&&B.b()
if(w>0){if(s.y===2)s.alK()
s.p4.Mj(s)
s.R8.Mj(s)
v=s.asE()
w=s.bh
w===$&&B.b()
u=A.k2(w+3+7,3)
w=s.A
w===$&&B.b()
t=A.k2(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a7F(x,r,d)
else if(t===u){s.hp(2+(d?1:0),3)
s.a0T($.baD(),$.bg3())}else{s.hp(4+(d?1:0),3)
r=s.p4.b
r===$&&B.b()
x=s.R8.b
x===$&&B.b()
s.aIe(r+1,x+1,v+1)
x=s.p1
x===$&&B.b()
r=s.p2
r===$&&B.b()
s.a0T(x,r)}s.a3J()
if(d)s.a_V()
s.fr=s.id
s.Nw()},
auT(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.b()
x=r-5
x=65535>x?x:65535
for(r=d===D.nL;;){w=s.k2
w===$&&B.b()
if(w<=1){s.Nm()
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
s.q8(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.b()
if(w-v>=t-262)s.q8(!1)}r=d===D.k4
s.q8(r)
return r?3:1},
a7F(d,e,f){var x,w=this
w.hp(f?1:0,3)
w.a_V()
w.X=8
w.lL(e)
w.lL(A.k2(e,8))
x=(~e>>>0)+65536&65535
w.lL(x)
w.lL(A.k2(x,8))
x=w.ax
x===$&&B.b()
w.aGt(x,d,e)},
Nm(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
C.u.d9(w,0,x,w,x)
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
r=n.aGB(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.b()
o=C.d.j4(p,o)
v=w[v+1]
w=n.dx
w===$&&B.b()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
auR(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.nL,w=$.nr.a,v=0;;){u=m.k2
u===$&&B.b()
if(u<262){m.Nm()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.b()
t=m.dy
t===$&&B.b()
t=C.d.j4(u,t)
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
if(u!==2)m.fx=m.a4h(v)}u=m.fx
u===$&&B.b()
t=m.id
if(u>=3){t===$&&B.b()
o=m.A2(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.nr.b
if(s===$.nr)B.a3(B.wy(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.b()
r=m.dy
r===$&&B.b()
r=C.d.j4(s,r)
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
r=C.d.j4(s,r)
u=t[u+1]
t=m.dx
t===$&&B.b()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.b()
t===$&&B.b()
o=m.A2(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.q8(!1)}x=d===D.k4
m.q8(x)
return x?3:1},
auS(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.nL,w=$.nr.a,v=0;;){u=l.k2
u===$&&B.b()
if(u<262){l.Nm()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.b()
t=l.dy
t===$&&B.b()
t=C.d.j4(u,t)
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
if(v!==0){s=$.nr.b
if(s===$.nr)B.a3(B.wy(w))
if(u<s.b){u=l.id
u===$&&B.b()
t=l.Q
t===$&&B.b()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.b()
if(u!==2){u=l.a4h(v)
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
n=l.A2(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.b()
r=l.dy
r===$&&B.b()
r=C.d.j4(s,r)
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
if(n)l.q8(!1)}else{u=l.go
u===$&&B.b()
if(u!==0){u=l.ax
u===$&&B.b()
t=l.id
t===$&&B.b()
if(l.A2(0,u[t-1]&255))l.q8(!1)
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
l.A2(0,x[w-1]&255)
l.go=0}x=d===D.k4
l.q8(x)
return x?3:1},
a4h(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.nr.bH().d,g=i.id
g===$&&B.b()
x=i.k3
x===$&&B.b()
w=i.Q
w===$&&B.b()
w-=262
v=g>w?g-w:0
u=$.nr.bH().c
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
if(i.k3>=$.nr.bH().a)h=h>>>2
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
aGB(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.b()
x=w>=x}else x=!0
if(x)return 0
v=r.a.ah1(f)
u=v.gC(0)
if(u===0)return 0
t=v.xP()
s=t.length
if(u>s)u=s
C.u.fJ(d,e,e+u,t)
r.e+=u
r.d=A.bKQ(t,r.d)
return u},
Nw(){var x,w=this,v=w.x
v===$&&B.b()
x=w.f
x===$&&B.b()
w.b.aXu(x,v)
x=w.w
x===$&&B.b()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
awW(d){switch(d){case 0:return new A.lM(0,0,0,0,0)
case 1:return new A.lM(4,4,8,4,1)
case 2:return new A.lM(4,5,16,8,1)
case 3:return new A.lM(4,6,32,32,1)
case 4:return new A.lM(4,4,16,16,2)
case 5:return new A.lM(8,16,32,32,2)
case 6:return new A.lM(8,16,128,128,2)
case 7:return new A.lM(8,32,128,256,2)
case 8:return new A.lM(32,128,258,1024,2)
case 9:return new A.lM(32,258,258,4096,2)}return null}}
A.lM.prototype={}
A.aSL.prototype={
awL(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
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
o=a0.bh
o===$&&B.b()
a0.bh=o+h*(r+i)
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
if(o!==r){k=a0.bh
k===$&&B.b()
a0.bh=k+(r-o)*d[s]
d[p]=r}--l}}},
Mj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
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
l=d.bh
l===$&&B.b()
d.bh=l-1
if(o){l=d.A
l===$&&B.b()
d.A=l-w[n+1]}}h.b=p
for(q=C.d.b5(n,2);q>=1;--q)d.P7(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.F(u)
u[1]=o
d.P7(g,1)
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
d.P7(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.awL(d)
A.bEs(g,p,d.rx)}}
A.b0X.prototype={}
A.a8h.prototype={
ac9(d,e,f){var x=d.length,w=A.bAr(D.op,x<32768?x+64:null)
D.ks0.aPC(A.bcg(d,D.u6,null,null),w,e,!1,f)
return J.hN(C.u.gaH(w.c),w.c.byteOffset,w.b)},
p5(d){return this.ac9(d,null,15)}}
A.H_.prototype={
K(){return"ByteOrder."+this.b}}
A.auw.prototype={
gC(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){return this.b[this.c+e]},
amE(d,e){var x=this.b
if(x==null)return A.bcg(B.a([],y.t),D.u6,null,null)
return A.bcg(x,this.a,d,e)},
xP(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gC(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.k(B.dc(v,0,w,"position",null))
return J.hN(C.u.gaH(s),t.b.byteOffset+t.c,x)}}
A.aux.prototype={
ah1(d){var x=this,w=x.amE(d,x.c)
x.c=x.c+w.gC(0)
return w}}
A.azD.prototype={
fA(d){var x,w,v=this
if(v.b===v.c.length)v.aw5()
x=v.c
w=v.b++
x.$flags&2&&B.F(x)
x[w]=d},
aXu(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.a1Q(w-u)
C.u.fJ(v,x,w,d)
t.b+=e},
a1Q(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.u.fJ(x,0,this.b,w)
this.c=x},
aw5(){return this.a1Q(null)},
gC(d){return this.b}}
A.azE.prototype={
aXv(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===D.op){x.fA(v)
x.fA(u)
x.fA(t)
x.fA(w)}else{x.fA(w)
x.fA(t)
x.fA(u)
x.fA(v)}}}
A.eg.prototype={
n(){var x=this.b
return++this.a<x.gC(x)},
gM(){return this.b.h(0,this.a)}}
A.ma.prototype={
K(){return"ChannelOrder."+this.b}}
A.Ad.prototype={
ds(){return new A.Ad(new Uint16Array(B.cH(this.a)))},
gcB(){return D.hs},
gC(d){return this.a.length},
gd1(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.h7
w=(x!=null?x:A.it())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hx(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gca(){return this.gaf()},
gaf(){var x,w=this.a
if(!C.dd.gZ(w)){w=w[0]
x=$.h7
w=(x!=null?x:A.it())[w]}else w=0
return w},
gaw(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.h7
x=(w!=null?w:A.it())[x]}else if(w>1){x=x[1]
w=$.h7
x=(w!=null?w:A.it())[x]}else x=0
return x},
gau(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.h7
x=(w!=null?w:A.it())[x]}else if(w>2){x=x[2]
w=$.h7
x=(w!=null?w:A.it())[x]}else x=0
return x},
gaC(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.h7
x=(w!=null?w:A.it())[x]}else if(w>3){x=x[3]
w=$.h7
x=(w!=null?w:A.it())[x]}else x=0
return x},
gfg(){return this.a.length===2?this.gaf():A.fa(this)},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1}
A.Ae.prototype={
ds(){return new A.Ae(new Float32Array(B.cH(this.a)))},
gcB(){return D.hp},
gC(d){return this.a.length},
gd1(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.F(x)
x[e]=f}},
gca(){var x=this.a
return!C.fv.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.fv.gZ(x)?x[0]:0},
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
gfg(){var x=this.a
if(x.length===2)x=!C.fv.gZ(x)?x[0]:0
else x=A.fa(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1}
A.Af.prototype={
ds(){return new A.Af(new Float64Array(B.cH(this.a)))},
gcB(){return D.hq},
gC(d){return this.a.length},
gd1(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.F(x)
x[e]=f}},
gca(){var x=this.a
return!C.hS.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.hS.gZ(x)?x[0]:0},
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
gfg(){var x=this.a
if(x.length===2)x=!C.hS.gZ(x)?x[0]:0
else x=A.fa(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1}
A.Ag.prototype={
ds(){return new A.Ag(new Int16Array(B.cH(this.a)))},
gcB(){return D.j6},
gC(d){return this.a.length},
gd1(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gca(){var x=this.a
return!C.mK.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.mK.gZ(x)?x[0]:0},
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
gfg(){var x=this.a
if(x.length===2)x=!C.mK.gZ(x)?x[0]:0
else x=A.fa(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1}
A.Ah.prototype={
ds(){return new A.Ah(new Int32Array(B.cH(this.a)))},
gcB(){return D.j7},
gC(d){return this.a.length},
gd1(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gca(){var x=this.a
return!C.cd.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.cd.gZ(x)?x[0]:0},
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
gfg(){var x=this.a
if(x.length===2)x=!C.cd.gZ(x)?x[0]:0
else x=A.fa(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1}
A.Ai.prototype={
ds(){return new A.Ai(new Int8Array(B.cH(this.a)))},
gcB(){return D.j5},
gC(d){return this.a.length},
gd1(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gca(){var x=this.a
return!C.mL.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.mL.gZ(x)?x[0]:0},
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
gfg(){var x=this.a
if(x.length===2)x=!C.mL.gZ(x)?x[0]:0
else x=A.fa(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1}
A.Ak.prototype={
ds(){var x=this.b
x===$&&B.b()
return new A.Ak(this.a,x)},
gcB(){return D.hn},
gd1(){return null},
rZ(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oH(x,7-d)&1}else x=0
return x},
vj(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.b()
this.b=e!==0?(x|C.d.j4(1,d))>>>0:(x&~(C.d.j4(1,d)&255))>>>0},
h(d,e){return this.rZ(e)},
m(d,e,f){return this.vj(e,f)},
gca(){return this.rZ(0)},
gaf(){return this.rZ(0)},
gaw(){return this.rZ(this.a===2?0:1)},
gau(){return this.rZ(this.a===2?0:2)},
gaC(){return this.rZ(this.a===2?1:3)},
gfg(){return this.a===2?this.rZ(0):A.fa(this)},
ym(d,e,f,g){var x,w=this
w.vj(0,d)
x=w.a
if(x===2)w.vj(1,g)
else if(x>2){w.vj(1,e)
w.vj(2,f)
w.vj(3,g)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
gC(d){return this.a}}
A.Al.prototype={
ds(){return new A.Al(new Uint16Array(B.cH(this.a)))},
gcB(){return D.j3},
gC(d){return this.a.length},
gd1(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gca(){var x=this.a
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
gfg(){var x=this.a
if(x.length===2)x=!C.dd.gZ(x)?x[0]:0
else x=A.fa(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1}
A.Am.prototype={
ds(){var x=this.b
x===$&&B.b()
return new A.Am(this.a,x)},
gcB(){return D.ho},
gd1(){return null},
t_(d){var x
if(d<this.a){x=this.b
x===$&&B.b()
x=C.d.oH(x,6-(d<<1>>>0))&3}else x=0
return x},
vk(d,e){var x,w,v
if(d>=this.a)return
x=D.aRI[d]
w=C.b.T(e)
v=this.b
v===$&&B.b()
this.b=(v&x|C.d.j4(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.t_(e)},
m(d,e,f){return this.vk(e,f)},
gca(){return this.t_(0)},
gaf(){return this.t_(0)},
gaw(){return this.t_(this.a===2?0:1)},
gau(){return this.t_(this.a===2?0:2)},
gaC(){return this.t_(this.a===2?1:3)},
gfg(){return this.a===2?this.t_(0):A.fa(this)},
ym(d,e,f,g){var x,w=this
w.vk(0,d)
x=w.a
if(x===2)w.vk(1,g)
else if(x>2){w.vk(1,e)
w.vk(2,f)
w.vk(3,g)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
gC(d){return this.a}}
A.An.prototype={
ds(){return new A.An(new Uint32Array(B.cH(this.a)))},
gcB(){return D.j4},
gC(d){return this.a.length},
gd1(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gca(){var x=this.a
return!C.hT.gZ(x)?x[0]:0},
gaf(){var x=this.a
return!C.hT.gZ(x)?x[0]:0},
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
gfg(){var x=this.a
if(x.length===2)x=!C.hT.gZ(x)?x[0]:0
else x=A.fa(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1}
A.Ao.prototype={
ds(){return new A.Ao(this.a,new Uint8Array(B.cH(this.b)))},
gcB(){return D.hr},
gd1(){return null},
t0(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?C.d.oH(x[0],4-(d<<2>>>0))&15:C.d.oH(x[1],4-((d&1)<<2))&15}return x},
vl(d,e){var x,w,v,u
if(d>=this.a)return
x=C.d.a0(C.b.T(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.F(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.F(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.t0(e)},
m(d,e,f){return this.vl(e,f)},
gca(){return this.t0(0)},
gaf(){return this.t0(0)},
gaw(){return this.t0(this.a===2?0:1)},
gau(){return this.t0(this.a===2?0:2)},
gaC(){return this.t0(this.a===2?1:3)},
gfg(){return this.a===2?this.t0(0):A.fa(this)},
ym(d,e,f,g){var x,w=this
w.vl(0,d)
x=w.a
if(x===2)w.vl(1,g)
else if(x>2){w.vl(1,e)
w.vl(2,f)
w.vl(3,g)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
gC(d){return this.a}}
A.vA.prototype={
ar4(d,e,f,g){var x=this.a
x.$flags&2&&B.F(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
ds(){return new A.vA(new Uint8Array(B.cH(this.a)))},
gcB(){return D.cr},
gC(d){return this.a.length},
gd1(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.b.T(f)
w.$flags&2&&B.F(w)
w[e]=x}},
gca(){var x=this.a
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
gfg(){var x=this.a
if(x.length===2)x=!C.u.gZ(x)?x[0]:0
else x=A.fa(this)
return x},
gR(d){return new A.eg(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gv(e)
w=B.R(this,B.m(this).i("o.E"))
x=x===B.aB(w)}return x},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1}
A.ann.prototype={}
A.W4.prototype={}
A.i0.prototype={
K(){return"Format."+this.b}}
A.B9.prototype={
K(){return"FormatType."+this.b}}
A.Im.prototype={
Dd(d){var x=$.bgC()
if(!x.an(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dY(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.n();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dY(q,q.r,q.e);q.n();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Dd(o)+"\n"):r+("\t"+j.Dd(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dY(q,q.r,q.e);o.n();){m=o.d
r+=m+"\n"
if(!q.an(m))q.m(0,m,new A.pq(B.q(v,u),new A.wp(B.q(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dY(m,m.r,m.e);m.n();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Dd(k)+"\n"):r+("\t"+j.Dd(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.Z_.prototype={}
A.wp.prototype={
are(d){d.a.aR(0,new A.au1(this))},
an(d){return this.a.an(d)},
h(d,e){var x=this.a
if(!x.an(e))x.m(0,e,new A.pq(B.q(y.S,y.r),new A.wp(B.q(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.pq.prototype={
aNw(d){d.a.aR(0,new A.au2(this))
d.b.a.aR(0,new A.au3(this))},
an(d){return this.a.an(d)},
h(d,e){if(typeof e=="string")e=D.HP.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=D.HP.h(0,e)
if(!B.ji(e))return
if(f instanceof A.Bq)this.a.m(0,e,f)
else{x=$.bgC().h(0,e)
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
gju(){var x=this.a.h(0,274)
return x==null?null:x.T(0)},
sju(d){this.a.H(0,274)}}
A.pr.prototype={
K(){return"IfdValueType."+this.b}}
A.Bq.prototype={}
A.Zk.prototype={
K(){return"FrameType."+this.b}}
A.iw.prototype={
gdR(){var x=this.x
return x===$?this.x=B.a([],y.g):x},
arh(d,e,f,g){var x,w,v,u=this,t=d.gcB(),s=d.go3(),r=d.a
u.a19(g,e,t,s,r==null?null:r.gd1())
t=d.b
if(t!=null)u.b=B.JL(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=B.JL(t,s,s)}u.gdR().push(u)
if(!f){x=d.gdR().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.oO(A.a_a((v===$?d.x=B.a([],t):v)[w],e,!1,g))}}},
arf(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.JL(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=B.JL(s,x,x)}t.gdR().push(t)
if(!e&&d.gdR().length>1){w=d.gdR().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.oO(A.mh((u===$?d.x=B.a([],s):u)[v],!1,!1))}}},
arg(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdR().push(j)
if(a5>4)throw B.k(A.bjf("An Image can only have 1-4 channels."))
if(a5===3)a6=D.ow
else if(a5===4)a6=D.ov
else{x=a5===1?D.uB:D.uA
a6=x}if(a5===1)a6=D.uB
else if(a5===2)a6=D.uA
else if(a5===3){if(a6!==D.ow&&a6!==D.uz)a6=D.ow}else if(a5===4)if(a6!==D.uw&&a6!==D.ov&&a6!==D.ux&&a6!==D.uy)a6=D.ov
j.a3F(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.dl(x.gaH(x))
v=J.hN(e,f,null)
if(h===D.hn)a9=C.b.e0(b1*a5/8)
else if(h===D.ho){x=C.b.e0(b1*a5/4)
a9=x}else{x=b1*a5
if(h===D.hr)x=C.b.e0(x/2)
else{u=D.k7y.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.giV()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)C.u.fJ(w,r,r+s,B.E2(v,q,q+s))
if(a5===3&&a6===D.uz)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gaf()
o.saf(o.gau())
o.sau(n)}else{x=a5===4
if(x&&a6===D.ux)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gaf()
m=o.gaw()
l=o.gau()
o.saf(o.gaC())
o.saw(l)
o.sau(m)
o.saC(n)}else if(x&&a6===D.uy)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gaf()
m=o.gaw()
l=o.gau()
o.saf(o.gaC())
o.saw(n)
o.sau(m)
o.saC(l)}else if(x&&a6===D.uw)for(x=j.a,x=x.gR(x);x.n();){o=x.gM()
n=o.gaf()
m=o.gaw()
l=o.gau()
k=o.gaC()
o.saf(l)
o.saw(m)
o.sau(n)
o.saC(k)}}},
oO(d){var x=this
d.z=x.gdR().length
if(x.gdR().length===0||C.c.gag(x.gdR())!==d)x.gdR().push(d)
return d},
a3F(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.k(B.c1("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.YZ(f)
this.a19(d,e,g,i,j)},
a19(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=C.b.e0(d*g/8)
w=new A.Bs($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.e0(d/8)
w=new A.Bs($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=C.b.e0(d*(g<<1>>>0)/8)
w=new A.Bu($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.e0(d/4)
w=new A.Bu($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?C.b.e0(d*1.5):C.b.e0(d/2)
w=new A.Bv($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.b.e0(d/2)
w=new A.Bv($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.ps(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.ps(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Bt(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Bt(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=new A.Jd(new Uint32Array(d*e*g),d,e,g)
break
case 6:v.a=new A.Jc(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.Ja(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.Jb(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=new A.J7(new Uint16Array(d*e*g),d,e,g)
break
case 10:v.a=new A.J8(new Float32Array(d*e*g),d,e,g)
break
case 11:v.a=new A.J9(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gdh()+", "+x.gbk()+", "+x.gcB().b+", "+x.go3()+")"},
gdh(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbk(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gcB(){var x=this.a
x=x==null?null:x.gcB()
return x==null?D.cr:x},
gjK(){var x=this.a
x=x==null?null:x.gjK()
return x==null?D.fe:x},
gnN(){var x=this.e
return x==null?this.e=new A.Im(B.q(y.N,y.P)):x},
gR(d){var x=this.a
return x.gR(x)},
xP(){var x=this.a
x=x==null?null:J.dl(x.gaH(x))
if(x==null){x=this.a
x=x==null?null:x.gaH(x)
if(x==null)x=C.u.gaH(new Uint8Array(0))
x=J.dl(x)}return x},
go3(){var x=this.a
x=x==null?null:x.gd1()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gBu(){var x=this.a
return(x==null?null:x.gd1())!=null},
hz(d,e,f,g){var x=this.a
x=x==null?null:x.hz(d,e,f,g)
if(x==null)x=new A.vA(new Uint8Array(0))
return x},
cN(d,e,f){var x=this.a
x=x==null?null:x.cN(d,e,f)
return x==null?new A.f3():x},
k8(d,e){return this.cN(d,e,null)},
f1(d,e){if(d<0||d>=this.gdh()||e<0||e>=this.gbk())return new A.f3()
return this.cN(d,e,null)},
X2(d,e,f){switch(f.a){case 0:return this.f1(C.b.T(d),C.b.T(e))
case 1:case 3:return this.akS(d,e)
case 2:return this.akR(d,e)}},
akS(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=C.b.T(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=C.b.T(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.aun(v,u)
t=e.f1(a0,x)
s=w>=e.gbk()?t:e.f1(a0,w)
r=a1>=e.gdh()?t:e.f1(a1,x)
q=a1>=e.gdh()||w>=e.gbk()?t:e.f1(a1,w)
p=t.gaC()
o=r.gaC()
n=s.gaC()
m=q.gaC()
l=d.$4(p,o,n,m)
if(e.go3()===2||e.go3()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gaC()
o=r.gaC()
n=s.gaC()
m=q.gaC()
d=t.gaf()
j=r.gaf()
i=s.gaf()
h=q.gaf()
g=A.U5(d,j,i,h,p,o,n,m,v,u,l)
d=t.gaw()
j=r.gaw()
i=s.gaw()
h=q.gaw()
f=A.U5(d,j,i,h,p,o,n,m,v,u,l)
d=t.gau()
j=r.gau()
i=s.gau()
h=q.gau()
return e.hz(g,f,A.U5(d,j,i,h,p,o,n,m,v,u,l),l)}return e.hz(d.$4(t.gaf(),r.gaf(),s.gaf(),q.gaf()),d.$4(t.gaw(),r.gaw(),s.gaw(),q.gaw()),d.$4(t.gau(),r.gau(),s.gau(),q.gau()),l)},
akR(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=C.b.T(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=C.b.T(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.aum()
r=e8.f1(f0,x)
q=r.gaC()
p=f1<0
o=!p
n=!o||w<0?r:e8.f1(f1,w)
m=w<0
l=m?r:e8.f1(f0,w)
k=m||f2>=e8.gdh()?r:e8.f1(f2,w)
j=f3>=e8.gdh()||m?r:e8.f1(f3,w)
i=n.gaC()
h=l.gaC()
g=k.gaC()
f=j.gaC()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.f1(f1,x)
a1=f2>=e8.gdh()?r:e8.f1(f2,x)
a2=f3>=e8.gdh()?r:e8.f1(f3,x)
a3=a0.gaC()
a4=a1.gaC()
a5=a2.gaC()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gbk()?r:e8.f1(f1,v)
a9=v>=e8.gbk()?r:e8.f1(f0,v)
b0=f2>=e8.gdh()||v>=e8.gbk()?r:e8.f1(f2,v)
b1=f3>=e8.gdh()||v>=e8.gbk()?r:e8.f1(f3,v)
b2=a8.gaC()
b3=a9.gaC()
b4=b0.gaC()
b5=b1.gaC()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gbk()?r:e8.f1(f1,u)
b9=u>=e8.gbk()?r:e8.f1(f0,u)
c0=f2>=e8.gdh()||u>=e8.gbk()?r:e8.f1(f2,u)
c1=f3>=e8.gdh()||u>=e8.gbk()?r:e8.f1(f3,u)
c2=b8.gaC()
c3=b9.gaC()
c4=c0.gaC()
c5=c1.gaC()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjK()!==D.lm
p=e8.a
d0=p==null?null:p.gdf()
if(d0==null)d0=0
d1=e8.gjK()===D.ll?-d0-1:0
if(e8.go3()===2||e8.go3()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aLi(B.a([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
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
return e8.hz(e9,p,o,m)}return e8.hz(e5,e6,e7,c8)},
aLi(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gaC()
p[w]=v
if(v!==0)x=(x|C.d.l7(1,w))>>>0}u=A.bpS(p,e,f)
for(w=0;w<16;++w){t=d[w].gaf()
o[w]=t}s=A.bcb(A.beB(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gaw()
o[w]=t}r=A.bcb(A.beB(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gau()
o[w]=t}q=A.bcb(A.beB(o,p,u,g),o,x)
if(!h)return this.hz(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.hz(s,r,q,t)},
yl(d,e,f){var x=this.a,w=x==null?null:x.gd1()
if(w!=null){x=this.a
if(x!=null)x.kP(d,e,A.Uc(w,f))
return}x=this.a
if(x!=null)x.ih(d,e,f.gaf(),f.gaw(),f.gau(),f.gaC())},
aaG(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gcB()
x=D.If.h(0,a3)
w=!1
if(a3===a1.gcB())if(a5===a1.go3()){v=a1.a
w=(v==null?a2:v.gd1())==null}if(w){u=A.mh(a1,!1,!1)
return u}w=a1.gdR()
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
p=p==null?a2:A.YZ(p)
u=A.bc9(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.JL(q,v,v):a2
q=u.a
n=q==null?a2:q.gd1()
q=u.a
q=q==null?a2:q.gd1()
m=q==null?a2:q.gcB()
if(m==null)m=a3
if(n!=null){l=B.q(s,s)
q=r.a
k=q==null?a2:q.cN(0,0,a2)
if(k==null)k=new A.f3()
for(q=u.a,q=q.gR(q),p=n.b>3,j=0;q.n();){i=q.gM()
h=C.b.al(k.glv()*255)
g=C.b.al(k.gkM()*255)
f=C.b.al(k.gld()*255)
e=p?C.b.al(k.gla()*255):0
d=(C.d.a0(h,0,255)|C.d.a0(g,0,255)<<8|C.d.a0(f,0,255)<<16|C.d.a0(e,0,255)<<24)>>>0
if(l.an(d)){o=l.h(0,d)
o.toString
i.sca(o)}else{l.m(0,d,j)
i.sca(j)
a0=A.bpI(k,x,m,a5,a2)
if(p)n.aXF(j,a0.gaf(),a0.gaw(),a0.gau(),a0.gaC())
else n.aXE(j,a0.gaf(),a0.gaw(),a0.gau());++j}k.n()}}else if(!A.bz4(r,u,x))A.bji(r,u,x)
t=u
break}t.toString
return t},
aNu(d,e){return this.aaG(null,d,e)}}
A.i4.prototype={
gd1(){return null}}
A.J7.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.cH(w))
return new A.J7(w,x.a,x.b,x.c)},
gcB(){return D.hs},
gjK(){return D.lm},
gaH(d){return C.dd.gaH(this.d)},
glV(){return 16},
giV(){return this.a*this.c*2},
gR(d){return A.bkR(this)},
gC(d){return this.d.byteLength},
gdf(){return 1},
hz(d,e,f,g){var x=new Uint16Array(4),w=new A.Ad(x)
x[0]=A.hx(d)
x[1]=A.hx(e)
x[2]=A.hx(f)
x[3]=A.hx(g)
x=w
return x},
cN(d,e,f){var x,w
if(f==null||!(f instanceof A.x5)||f.d!==this)f=A.bkR(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x=this.c,w=this.d,v=A.hx(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
ih(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hx(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=A.hx(i)
else if(x>2){v[w+1]=A.hx(g)
v[w+2]=A.hx(h)
if(x>3)v[w+3]=A.hx(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.J8.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.cH(w))
return new A.J8(w,x.a,x.b,x.c)},
gcB(){return D.hp},
gjK(){return D.lm},
gaH(d){return C.fv.gaH(this.d)},
glV(){return 32},
gR(d){return A.bkS(this)},
gC(d){return this.d.byteLength},
gdf(){return 1},
giV(){return this.a*this.c*4},
hz(d,e,f,g){var x=A.bwj(d,e,f,g)
return x},
cN(d,e,f){var x,w
if(f==null||!(f instanceof A.x6)||f.d!==this)f=A.bkS(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=f},
ih(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.F(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.J9.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.cH(w))
return new A.J9(w,x.a,x.b,x.c)},
gcB(){return D.hq},
gjK(){return D.lm},
gaH(d){return C.hS.gaH(this.d)},
gC(d){return this.d.byteLength},
glV(){return 64},
gR(d){return A.bkT(this)},
gdf(){return 1},
giV(){return this.a*this.c*8},
hz(d,e,f,g){var x=new Float64Array(4),w=new A.Af(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cN(d,e,f){var x,w
if(f==null||!(f instanceof A.x7)||f.d!==this)f=A.bkT(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=f},
ih(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.F(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.Ja.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.cH(w))
return new A.Ja(w,x.a,x.b,x.c)},
gcB(){return D.j6},
gjK(){return D.ll},
gaH(d){return C.mK.gaH(this.d)},
gR(d){return A.bkU(this)},
gC(d){return this.d.byteLength},
gdf(){return 32767},
glV(){return 16},
giV(){return this.a*this.c*2},
hz(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Int16Array(4),s=new A.Ag(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cN(d,e,f){var x,w
if(f==null||!(f instanceof A.x8)||f.d!==this)f=A.bkU(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
ih(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.Jb.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.cH(w))
return new A.Jb(w,x.a,x.b,x.c)},
gcB(){return D.j7},
gjK(){return D.ll},
gaH(d){return C.cd.gaH(this.d)},
glV(){return 32},
giV(){return this.a*this.c*4},
gR(d){return A.bkV(this)},
gC(d){return this.d.byteLength},
gdf(){return 2147483647},
hz(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Int32Array(4),s=new A.Ah(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cN(d,e,f){var x,w
if(f==null||!(f instanceof A.x9)||f.d!==this)f=A.bkV(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
ih(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.Jc.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.cH(w))
return new A.Jc(w,x.a,x.b,x.c)},
gcB(){return D.j5},
gjK(){return D.ll},
gaH(d){return C.mL.gaH(this.d)},
giV(){return this.a*this.c},
gR(d){return A.bkW(this)},
gC(d){return this.d.byteLength},
gdf(){return 127},
glV(){return 8},
hz(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Int8Array(4),s=new A.Ai(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cN(d,e,f){var x,w
if(f==null||!(f instanceof A.xa)||f.d!==this)f=A.bkW(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*(this.a*x)+d*x]=v},
ih(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.Bs.prototype={
aXJ(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aI()
this.d=x},
lZ(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cH(v))}x=w.f
x=x==null?null:x.ds()
return new A.Bs(v,w.e,x,w.a,w.b,w.c)},
gcB(){return D.hn},
gjK(){return D.fe},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdf(){var x=this.f
x=x==null?null:x.gdf()
return x==null?1:x},
gaH(d){var x=this.d
x===$&&B.b()
return C.u.gaH(x)},
glV(){return 1},
gR(d){return A.aB3(this)},
hz(d,e,f,g){var x=new A.Ak(4,0)
x.ym(C.b.T(d),C.b.T(e),C.b.T(f),C.b.T(g))
return x},
cN(d,e,f){if(f==null||!(f instanceof A.xb)||f.f!==this)f=A.aB3(this)
f.mx(d,e)
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aB3(w):x).mx(d,e)
w.r.iq(0,f)},
ih(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aB3(v):x).mx(d,e)
x=v.r
w=x.f.c
if(w>0){x.iq(0,f)
if(w===2)x.iq(1,i)
else if(w>2){x.iq(1,g)
x.iq(2,h)
if(w>3)x.iq(3,i)}}},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
giV(){return this.e},
gd1(){return this.f}}
A.Bt.prototype={
lZ(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.cH(v))
x=w.e
x=x==null?null:x.ds()
return new A.Bt(v,x,w.a,w.b,w.c)},
gcB(){return D.j3},
gjK(){return D.fe},
gaH(d){return C.dd.gaH(this.d)},
glV(){return 16},
gdf(){var x=this.e
x=x==null?null:x.gdf()
return x==null?65535:x},
giV(){return this.a*this.c*2},
gR(d){return A.bkX(this)},
gC(d){return this.d.byteLength},
hz(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Uint16Array(4),s=new A.Al(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cN(d,e,f){var x,w
if(f==null||!(f instanceof A.xc)||f.d!==this)f=A.bkX(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
ih(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gd1(){return this.e}}
A.Bu.prototype={
aXK(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aI()
this.d=x},
lZ(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cH(v))}x=w.f
x=x==null?null:x.ds()
return new A.Bu(v,w.e,x,w.a,w.b,w.c)},
gcB(){return D.ho},
gjK(){return D.fe},
glV(){return 2},
gaH(d){var x=this.d
x===$&&B.b()
return C.u.gaH(x)},
gR(d){return A.aB4(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdf(){var x=this.f
x=x==null?null:x.gdf()
return x==null?3:x},
hz(d,e,f,g){var x=new A.Am(4,0)
x.ym(C.b.T(d),C.b.T(e),C.b.T(f),C.b.T(g))
return x},
cN(d,e,f){if(f==null||!(f instanceof A.xd)||f.f!==this)f=A.aB4(this)
f.mx(d,e)
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aB4(w):x).mx(d,e)
w.r.ir(0,f)},
ih(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aB4(v):x).mx(d,e)
x=v.r
w=x.f.c
if(w>0){x.ir(0,f)
if(w===2)x.ir(1,i)
else if(w>2){x.ir(1,g)
x.ir(2,h)
if(w>3)x.ir(3,i)}}},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
giV(){return this.e},
gd1(){return this.f}}
A.Jd.prototype={
lZ(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.cH(w))
return new A.Jd(w,x.a,x.b,x.c)},
gcB(){return D.j4},
gjK(){return D.fe},
gaH(d){return C.hT.gaH(this.d)},
giV(){return this.a*this.c*4},
glV(){return 32},
gdf(){return 4294967295},
gR(d){return A.bkY(this)},
gC(d){return this.d.byteLength},
hz(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new Uint32Array(4),s=new A.An(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cN(d,e,f){var x,w
if(f==null||!(f instanceof A.xe)||f.d!==this)f=A.bkY(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*this.a*x+d*x]=v},
ih(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.Bv.prototype={
aXL(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.aI()
this.d=x},
lZ(d){var x,w=this,v=w.d
if(d){v===$&&B.b()
v=new Uint8Array(v.length)}else{v===$&&B.b()
v=new Uint8Array(B.cH(v))}x=w.f
x=x==null?null:x.ds()
return new A.Bv(v,w.e,x,w.a,w.b,w.c)},
gcB(){return D.hr},
gjK(){return D.fe},
gaH(d){var x=this.d
x===$&&B.b()
return C.u.gaH(x)},
gR(d){return A.aB5(this)},
gC(d){var x=this.d
x===$&&B.b()
return x.byteLength},
gdf(){var x=this.f
x=x==null?null:x.gdf()
return x==null?15:x},
glV(){return 4},
hz(d,e,f,g){var x=C.b.T(d),w=C.b.T(e),v=C.b.T(f),u=C.b.T(g),t=new A.Ao(4,new Uint8Array(2))
t.ym(x,w,v,u)
x=t
return x},
cN(d,e,f){if(f==null||!(f instanceof A.xf)||f.e!==this)f=A.aB5(this)
f.mx(d,e)
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.aB5(w):x).mx(d,e)
w.r.iu(0,f)},
ih(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.aB5(v):x).mx(d,e)
x=v.r
w=x.e.c
if(w>0){x.iu(0,f)
if(w===2)x.iu(1,i)
else if(w>2){x.iu(1,g)
x.iu(2,h)
if(w>3)x.iu(3,i)}}},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
giV(){return this.e},
gd1(){return this.f}}
A.ps.prototype={
lZ(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.cH(v))
x=w.e
x=x==null?null:x.ds()
return new A.ps(v,x,w.a,w.b,w.c)},
gcB(){return D.cr},
gjK(){return D.fe},
gaH(d){return C.u.gaH(this.d)},
giV(){return this.a*this.c},
glV(){return 8},
gR(d){return A.bkZ(this)},
gC(d){return this.d.byteLength},
gdf(){var x=this.e
x=x==null?null:x.gdf()
return x==null?255:x},
hz(d,e,f,g){var x=C.b.T(C.b.a0(d,0,255)),w=C.b.T(C.b.a0(e,0,255)),v=C.b.T(C.b.a0(f,0,255)),u=C.b.T(C.b.a0(g,0,255)),t=new A.W4(new Uint8Array(4))
t.ar4(x,w,v,u)
x=t
return x},
cN(d,e,f){var x,w
if(f==null||!(f instanceof A.xg)||f.d!==this)f=A.bkZ(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
k8(d,e){return this.cN(d,e,null)},
kP(d,e,f){var x=this.c,w=this.d,v=C.b.T(f)
w.$flags&2&&B.F(w)
w[e*(this.a*x)+d*x]=v},
ih(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.b.T(f)
v.$flags&2&&B.F(v)
v[w]=u
if(x===2)v[w+1]=C.b.T(i)
else if(x>2){v[w+1]=C.b.T(g)
v[w+2]=C.b.T(h)
if(x>3)v[w+3]=C.b.T(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gd1(){return this.e}}
A.BF.prototype={
K(){return"Interpolation."+this.b}}
A.x5.prototype={
ds(){var x=this
return new A.x5(x.a,x.b,x.c,x.d)},
gcB(){return D.hs},
gC(d){return this.d.c},
gd1(){return null},
gk6(){return this.a},
glB(){return this.b},
gM(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.h7
w=(x!=null?x:A.it())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hx(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gca(){return this.gaf()},
sca(d){this.saf(d)},
gaf(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.h7
w=(x!=null?x:A.it())[w]}else w=0
return w},
saf(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hx(d)
v.$flags&2&&B.F(v)
v[x]=w}},
gaw(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.h7
x=(w!=null?w:A.it())[x]}else if(w>1){x=x.d[this.c+1]
w=$.h7
x=(w!=null?w:A.it())[x]}else x=0
return x},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hx(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=A.hx(d)
w.$flags&2&&B.F(w)
w[v+1]=x}},
gau(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.h7
x=(w!=null?w:A.it())[x]}else if(w>2){x=x.d[this.c+2]
w=$.h7
x=(w!=null?w:A.it())[x]}else x=0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hx(d)
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=A.hx(d)
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaC(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.h7
x=(w!=null?w:A.it())[x]}else if(w>3){x=x.d[this.c+3]
w=$.h7
x=(w!=null?w:A.it())[x]}else x=1
return x},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hx(d)
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.hx(d)
w.$flags&2&&B.F(w)
w[v+3]=x}},
glv(){return this.gaf()/1},
gkM(){return this.gaw()/1},
gld(){return this.gau()/1},
gla(){return this.gaC()/1},
gfg(){return this.d.c===2?this.gaf():A.fa(this)},
d5(d){var x=this
if(x.d.c>0){x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x5){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x6.prototype={
ds(){var x=this
return new A.x6(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd1(){return null},
gcB(){return D.hp},
gk6(){return this.a},
glB(){return this.b},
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
gca(){return this.gaf()},
sca(d){this.saf(d)},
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
glv(){return this.gaf()/1},
gkM(){return this.gaw()/1},
gld(){return this.gau()/1},
gla(){return this.gaC()/1},
gfg(){return this.d.c===2?this.gaf():A.fa(this)},
d5(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x6){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x7.prototype={
ds(){var x=this
return new A.x7(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd1(){return null},
gcB(){return D.hq},
gk6(){return this.a},
glB(){return this.b},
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
gca(){return this.gaf()},
sca(d){this.saf(d)},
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
glv(){return this.gaf()/1},
gkM(){return this.gaw()/1},
gld(){return this.gau()/1},
gla(){return this.gaC()/1},
gfg(){return this.d.c===2?this.gaf():A.fa(this)},
d5(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x7){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x8.prototype={
ds(){var x=this
return new A.x8(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd1(){return null},
gcB(){return D.j6},
gk6(){return this.a},
glB(){return this.b},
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
gca(){return this.gaf()},
sca(d){this.saf(d)},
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
glv(){return this.gaf()/32767},
gkM(){return this.gaw()/32767},
gld(){return this.gau()/32767},
gla(){return this.gaC()/32767},
gfg(){return this.d.c===2?this.gaf():A.fa(this)},
d5(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x8){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.x9.prototype={
ds(){var x=this
return new A.x9(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd1(){return null},
gcB(){return D.j7},
gk6(){return this.a},
glB(){return this.b},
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
gca(){return this.gaf()},
sca(d){this.saf(d)},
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
glv(){return this.gaf()/2147483647},
gkM(){return this.gaw()/2147483647},
gld(){return this.gau()/2147483647},
gla(){return this.gaC()/2147483647},
gfg(){return this.d.c===2?this.gaf():A.fa(this)},
d5(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.x9){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.xa.prototype={
ds(){var x=this
return new A.xa(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd1(){return null},
gcB(){return D.j5},
gk6(){return this.a},
glB(){return this.b},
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
gca(){return this.gaf()},
sca(d){this.saf(d)},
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
glv(){return this.gaf()/127},
gkM(){return this.gaw()/127},
gld(){return this.gau()/127},
gla(){return this.gaC()/127},
gfg(){return this.d.c===2?this.gaf():A.fa(this)},
d5(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xa){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.xb.prototype={
ds(){var x=this
return new A.xb(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd1(){return this.f.f},
gcB(){return D.hn},
gk6(){return this.a},
glB(){return this.b},
mx(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+C.d.bT(x,3)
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
w.c=w.e+C.d.bT(v,3)}v=w.c
u=u.d
u===$&&B.b()
return v<u.byteLength},
FI(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
if(w>=x.length)return 0
return C.d.oH(x[w],v)&1},
kl(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FI(d):0
else x=w.D1(this.FI(0),d)
return x},
iq(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a0(C.b.T(e),0,1)
s=D.d23[w]
v=C.d.j4(t,w)
r=r.d
r.$flags&2&&B.F(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kl(e)},
m(d,e,f){return this.iq(e,f)},
gca(){return this.FI(0)},
sca(d){this.iq(0,d)},
gaf(){return this.kl(0)},
saf(d){this.iq(0,d)},
gaw(){return this.f.c===2?this.kl(0):this.kl(1)},
saw(d){this.iq(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.kl(0):this.kl(2)},
sau(d){this.iq(this.f.c===2?0:2,d)},
gaC(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.uQ(x.FI(0))
else{v=w.c
if(v===2)w=x.kl(1)
else w=v<4?w.gdf():x.kl(3)}return w},
saC(d){this.iq(this.f.c===2?1:3,d)},
glv(){return this.kl(0)/this.f.gdf()},
gkM(){return this.gaw()/this.f.gdf()},
gld(){return this.gau()/this.f.gdf()},
gla(){return this.gaC()/this.f.gdf()},
gfg(){return this.f.c===2?this.kl(0):A.fa(this)},
d5(d){var x=this,w=x.f,v=w.f
if(v!=null)x.iq(0,A.Uc(v,d))
else{x.iq(0,d.gaf())
v=d.gaw()
w=w.c===2
x.iq(w?0:1,v)
v=d.gau()
x.iq(w?0:2,v)
v=d.gaC()
x.iq(w?1:3,v)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xb){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.kl(0)!==x.h(e,0))return!1
if(v>1){if(u.kl(1)!==x.h(e,1))return!1
if(v>2){if(u.kl(2)!==x.h(e,2))return!1
if(v>3)if(u.kl(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.xc.prototype={
ds(){var x=this
return new A.xc(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd1(){return this.d.e},
gcB(){return D.j3},
gk6(){return this.a},
glB(){return this.b},
gM(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eK(d){var x=this.d,w=x.e
if(w!=null)x=w.D1(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eK(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.T(f)
v.$flags&2&&B.F(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){this.saf(d)},
gaf(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.KQ(x.d[this.c])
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
else w=v>1?w.d[x.c+1]:0}else w=v.KJ(w.d[x.c])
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
else w=v>2?w.d[x.c+2]:0}else w=v.KE(w.d[x.c])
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
else w=v>3?w.d[x.c+3]:w.gdf()}else w=v.uQ(w.d[x.c])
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
glv(){return this.gaf()/this.d.gdf()},
gkM(){return this.gaw()/this.d.gdf()},
gld(){return this.gau()/this.d.gdf()},
gla(){return this.gaC()/this.d.gdf()},
gfg(){return this.d.c===2?this.gaf():A.fa(this)},
d5(d){var x=this,w=x.d.e
if(w!=null)x.saf(A.Uc(w,d))
else{x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xc){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.eK(0)!==x.h(e,0))return!1
if(v>1){if(u.eK(1)!==x.h(e,1))return!1
if(v>2){if(u.eK(2)!==x.h(e,2))return!1
if(v>3)if(u.eK(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.xd.prototype={
ds(){var x=this
return new A.xd(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd1(){return this.f.f},
gcB(){return D.ho},
ga9P(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gk6(){return this.a},
glB(){return this.b},
mx(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.ga9P()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+C.d.bT(v,3)
u.d=v&7},
gM(){return this},
n(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.ga9P()
x.d=w&7
x.c=x.e+C.d.bT(w,3)}w=x.c
v=v.d
v===$&&B.b()
return w<v.length},
FJ(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.b()
return C.d.oH(x[w],v)&3},
km(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.FJ(d):0
else x=w.D1(this.FJ(0),d)
return x},
ir(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a0(C.b.T(e),0,3)
s=D.ag3[C.d.bT(w,1)]
v=C.d.j4(t,w)
r=r.d
r.$flags&2&&B.F(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.km(e)},
m(d,e,f){return this.ir(e,f)},
gca(){return this.FJ(0)},
sca(d){this.ir(0,d)},
gaf(){return this.km(0)},
saf(d){this.ir(0,d)},
gaw(){return this.f.c===2?this.km(0):this.km(1)},
saw(d){this.ir(this.f.c===2?0:1,d)},
gau(){return this.f.c===2?this.km(0):this.km(2)},
sau(d){this.ir(this.f.c===2?0:2,d)},
gaC(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.uQ(x.FJ(0))
else{v=w.c
if(v===2)w=x.km(1)
else w=v<4?w.gdf():x.km(3)}return w},
saC(d){this.ir(this.f.c===2?1:3,d)},
glv(){return this.km(0)/this.f.gdf()},
gkM(){return this.gaw()/this.f.gdf()},
gld(){return this.gau()/this.f.gdf()},
gla(){return this.gaC()/this.f.gdf()},
gfg(){return this.f.c===2?this.km(0):A.fa(this)},
d5(d){var x=this,w=x.f,v=w.f
if(v!=null)x.ir(0,A.Uc(v,d))
else{x.ir(0,d.gaf())
v=d.gaw()
w=w.c===2
x.ir(w?0:1,v)
v=d.gau()
x.ir(w?0:2,v)
v=d.gaC()
x.ir(w?1:3,v)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xd){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.km(0)!==x.h(e,0))return!1
if(v>1){if(u.km(1)!==x.h(e,1))return!1
if(v>2){if(u.km(2)!==x.h(e,2))return!1
if(v>3)if(u.km(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.xe.prototype={
ds(){var x=this
return new A.xe(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gd1(){return null},
gcB(){return D.j4},
gk6(){return this.a},
glB(){return this.b},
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
gca(){return this.gaf()},
sca(d){this.saf(d)},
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
glv(){return this.gaf()/4294967295},
gkM(){return this.gaw()/4294967295},
gld(){return this.gau()/4294967295},
gla(){return this.gaC()/4294967295},
gfg(){return this.d.c===2?this.gaf():A.fa(this)},
d5(d){var x=this
x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xe){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=J.bg(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.xf.prototype={
ds(){var x=this
return new A.xf(x.a,x.b,x.c,x.d,x.e)},
gC(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gd1(){return this.e.f},
gcB(){return D.hr},
gk6(){return this.a},
glB(){return this.b},
mx(d,e){var x,w,v,u=this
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
FK(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.b()
return C.d.oH(x[w],v)&15},
kj(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.FK(d):0
else x=w.D1(this.FK(0),d)
return x},
iu(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.b()
u=v[x]
t=C.d.a0(C.b.T(e),0,15)
s=w===4?15:240
v=C.d.j4(t,w)
r=r.d
r.$flags&2&&B.F(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.kj(e)},
m(d,e,f){return this.iu(e,f)},
gca(){return this.FK(0)},
sca(d){this.iu(0,d)},
gaf(){return this.kj(0)},
saf(d){this.iu(0,d)},
gaw(){return this.e.c===2?this.kj(0):this.kj(1)},
saw(d){this.iu(this.e.c===2?0:1,d)},
gau(){return this.e.c===2?this.kj(0):this.kj(2)},
sau(d){this.iu(this.e.c===2?0:2,d)},
gaC(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.uQ(x.FK(0))
else{v=w.c
if(v===2)w=x.kj(1)
else w=v<4?w.gdf():x.kj(3)}return w},
saC(d){this.iu(this.e.c===2?1:3,d)},
glv(){return this.kj(0)/this.e.gdf()},
gkM(){return this.gaw()/this.e.gdf()},
gld(){return this.gau()/this.e.gdf()},
gla(){return this.gaC()/this.e.gdf()},
gfg(){return this.e.c===2?this.kj(0):A.fa(this)},
d5(d){var x=this,w=x.e,v=w.f
if(v!=null)x.iu(0,A.Uc(v,d))
else{x.iu(0,d.gaf())
v=d.gaw()
w=w.c===2
x.iu(w?0:1,v)
v=d.gau()
x.iu(w?0:2,v)
v=d.gaC()
x.iu(w?1:3,v)}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xf){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){v=u.e.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.kj(0)!==x.h(e,0))return!1
if(v>1){if(u.kj(1)!==x.h(e,1))return!1
if(v>2){if(u.kj(2)!==x.h(e,2))return!1
if(v>3)if(u.kj(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.xg.prototype={
ds(){var x=this
return new A.xg(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gd1(){return this.d.e},
gcB(){return D.cr},
gk6(){return this.a},
glB(){return this.b},
gM(){return this},
n(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eK(d){var x=this.d,w=x.e
if(w!=null)x=w.D1(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eK(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.b.T(C.b.a0(f,0,255))
v.$flags&2&&B.F(v)
v[x+e]=w}},
gca(){return this.d.d[this.c]},
sca(d){var x=this.d.d,w=this.c,v=C.b.T(C.b.a0(d,0,255))
x.$flags&2&&B.F(x)
x[w]=v},
gaf(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.KQ(x.d[this.c])
return x},
saf(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.b.T(C.b.a0(d,0,255))
v.$flags&2&&B.F(v)
v[x]=w}},
gaw(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.KJ(w.d[x.c])
return w},
saw(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(C.b.a0(d,0,255))
w.$flags&2&&B.F(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.b.T(C.b.a0(d,0,255))
w.$flags&2&&B.F(w)
w[v+1]=x}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.KE(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(C.b.a0(d,0,255))
w.$flags&2&&B.F(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.b.T(C.b.a0(d,0,255))
w.$flags&2&&B.F(w)
w[v+2]=x}},
gaC(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.uQ(w.d[x.c])
return w},
saC(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.b.T(C.b.a0(d,0,255))
w.$flags&2&&B.F(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.b.T(C.b.a0(d,0,255))
w.$flags&2&&B.F(w)
w[v+3]=x}},
glv(){return this.gaf()/this.d.gdf()},
gkM(){return this.gaw()/this.d.gdf()},
gld(){return this.gau()/this.d.gdf()},
gla(){return this.gaC()/this.d.gdf()},
gfg(){return this.d.c===2?this.gaf():A.fa(this)},
d5(d){var x=this,w=x.d.e
if(w!=null)x.sca(A.Uc(w,d))
else{x.saf(d.gaf())
x.saw(d.gaw())
x.sau(d.gau())
x.saC(d.gaC())}},
gR(d){return new A.eg(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.xg){x=B.R(u,B.m(u).i("o.E"))
x=B.aB(x)
w=B.R(e,B.m(e).i("o.E"))
return x===B.aB(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bg(e)
if(x.gC(e)!==v)return!1
if(u.eK(0)!==x.h(e,0))return!1
if(v>1){if(u.eK(1)!==x.h(e,1))return!1
if(v>2){if(u.eK(2)!==x.h(e,2))return!1
if(v>3)if(u.eK(3)!==x.h(e,3))return!1}}return!0}return!1},
gv(d){var x=B.R(this,B.m(this).i("o.E"))
return B.aB(x)},
$ica:1,
$ic8:1}
A.f3.prototype={
ds(){return new A.f3()},
gk6(){return 0},
glB(){return 0},
gC(d){return 0},
gcB(){return D.cr},
gd1(){return null},
h(d,e){return 0},
m(d,e,f){},
gca(){return 0},
sca(d){},
gaf(){return 0},
saf(d){},
gaw(){return 0},
saw(d){},
gau(){return 0},
sau(d){},
gaC(){return 0},
saC(d){},
glv(){return 0},
gkM(){return 0},
gld(){return 0},
gla(){return 0},
gfg(){return 0},
d5(d){},
gM(){return this},
n(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.f3},
gv(d){return 0},
gR(d){return new A.eg(this)},
$ica:1,
$ic8:1}
A.aV8.prototype={
arz(d,e){var x=this,w=d.a.giV(),v=x.b,u=(d.gdh()-1)*v,t=(d.gbk()-1)*w,s=x.e
switch(e){case 2:s!==$&&B.aI()
x.e=u
x.f!==$&&B.aI()
x.f=-v
x.r!==$&&B.aI()
x.r=w
break
case 3:s!==$&&B.aI()
x.e=t+u
x.f!==$&&B.aI()
x.f=-v
x.r!==$&&B.aI()
x.r=-w
break
case 4:s!==$&&B.aI()
x.e=t
x.f!==$&&B.aI()
x.f=v
x.r!==$&&B.aI()
x.r=-w
break
case 5:s!==$&&B.aI()
x.e=0
x.f!==$&&B.aI()
x.f=w
x.r!==$&&B.aI()
x.r=v
break
case 6:s!==$&&B.aI()
x.e=t
x.f!==$&&B.aI()
x.f=-w
x.r!==$&&B.aI()
x.r=v
break
case 7:s!==$&&B.aI()
x.e=t+u
x.f!==$&&B.aI()
x.f=-w
x.r!==$&&B.aI()
x.r=-v
break
case 8:s!==$&&B.aI()
x.e=u
x.f!==$&&B.aI()
x.f=w
x.r!==$&&B.aI()
x.r=-v
break
default:s!==$&&B.aI()
x.e=0
x.f!==$&&B.aI()
x.f=v
x.r!==$&&B.aI()
x.r=w
break}}}
A.akQ.prototype={
amG(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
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
A.Za.prototype={
K(){return"FlipDirection."+this.b}}
A.a_e.prototype={
k(d){return"ImageException: "+this.a},
$ibO:1}
A.tB.prototype={
ab(){return A.bEJ()}}
A.adx.prototype={
vR(d){return this.aHx(d)},
aHx(d){var x=0,w=B.B(y.o),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$vR=B.C(function(a0,a1){if(a0===1){u.push(a1)
x=v}for(;;)switch(x){case 0:f=s.c
f.toString
f=B.b3(f,C.M,y.J)
f.toString
r=f
q=s.c.aO(y.cB).f
s.V(new A.aVD(s))
x=2
return B.v(B.wc(C.cC,y.o),$async$vR)
case 2:v=4
p=B.a([],y._)
for(f=s.w,j=y.A,i=0;i<4;++i){o=f[i]
h=$.a5.ah$.x.h(0,o).ga6()
h.toString
J.de(p,j.a(h))}x=7
return B.v(A.ak3(p),$async$vR)
case 7:n=a1
p=B.b1('[\\\\/:*?"<>|]',!0,!1,!1)
m=C.e.fz(B.dD(d.b,p," "))
p=J.cC(m)===0?"kundali":B.n(m)+" - kundali"
x=8
return B.v($.bri().uZ(null,n,C.Q8,null,p+".pdf",null,C.QF,"application/pdf",null,C.R7,C.R8),$async$vR)
case 8:l=a1
if(l!=null)q.Lw(B.aIk(null,null,null,null,null,C.F,null,B.S(r.gagr(),null,null,null,null,null,null,null,null),null,C.p7,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
e=u.pop()
k=B.ad(e)
B.bqJ().$1("PDF: "+B.n(k))
q.Lw(B.aIk(null,null,null,null,null,C.F,null,B.S(r.gagq(),null,null,null,null,null,null,null,null),null,C.p7,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.V(new A.aVE(s))
x=t.pop()
break
case 6:return B.z(null,w)
case 1:return B.y(u.at(-1),w)}})
return B.A($async$vR,w)},
G(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.b3(d,C.M,y.J)
m.toString
x=o.gia()
w=x.eJ($.akt().$1(o.a.d),y.F)
v=B.k9(w)
u=B.ve(n,B.zN(n,new A.aVF(o,d)),B.S(m.gH9(),n,n,n,n,n,n,n,n),n)
t=v==null
if(t)s=n
else{s=o.x?B.MQ(new B.p_(2,n,n,B.P(d).ax.c,n,n,n,n),20):D.WZ
s=B.ar1(s,B.S(m.gHZ(),n,n,n,n,n,n,n,n),new A.aVG(o,v))}if(t){if(w.gjN())m=C.kA
else m=B.S(w.gks()!=null?m.gHC():m.gAt(),n,n,n,n,n,n,n,n)
m=B.cc(m,n,n)}else{t=B.a([],y.p)
for(m=B.i5(A.bLo(v,x,m),0,y.l),x=J.b4(m.a),m=m.b,r=new B.fs(x,m),q=o.w;r.n();){p=r.c
p=p>=0?new B.i(m+p,x.gM()):B.a3(B.c_())
t.push(new B.aS(C.vt,new B.ph(C.on,C.L,new B.fw(p.b,q[p.a]),n),n))}m=B.lw(B.cc(new B.cM(new B.a4(0,640,0,1/0),B.aO(t,C.o,C.h,C.k),n),n,n),n,D.Vf,C.a5)}return B.oc(u,n,m,s,C.ur,n)}}
A.aai.prototype={
G(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.H.a(B.P(a1).c.h(0,B.ak(y.x)))
a0.toString
x=B.b3(a1,C.M,y.J)
x.toString
w=new B.da(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aPe(this)
s=this.c
s=B.a6f(s.y,s.d)
r=B.f6(s,0,B.jj(9,"count",y.S),B.a0(s).c).fh(0)
x=x.gab8()
s=v.h(0,600)
s.toString
q=y.p
s=B.a([B.S(x,d,d,d,d,B.ai(s,13,C.j,1.4,d),d,d,d),C.ap],q)
for(p=0;p<r.length;p=o){x=B.a([],q)
for(o=p+3,n=p;n<o;++n){m=B.a([],q)
if(n>p)m.push(C.jW)
if(n>=r.length)l=C.np
else{l=w.dW(r[n].a)
l=B.a([B.S(l,d,d,d,d,B.cm().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,C.X,15,C.C,$.av?1.5499999999999998:1.4,d),d,d,d),B.bH(d,d,C.q,a0,d,d,d,1.2,d,d,d,d,d),C.cP],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.u)(k),++i){h=k[i]
g=w.dW(h.a)
g=B.S(g,d,d,d,d,B.cm().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,C.X,13,C.j,$.av?1.5499999999999998:1.4,d),d,d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.b2(B.a([g,B.S(f,d,d,d,d,B.cm().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.X,13,C.j,$.av?1.5499999999999998:1.4,d),d,d,d)],q),C.o,C.e8,C.k,0))}l=B.aO(l,C.as,C.h,C.k)}m.push(new B.dF(1,C.ba,l,d))
C.c.O(x,m)}s.push(new B.dF(1,C.ba,B.b2(x,C.K,C.h,C.k,0),d))}return B.aO(s,C.o,C.h,C.k)}}
A.Vl.prototype={
G(d){var x,w,v,u,t,s=null,r=y.H.a(B.P(d).c.h(0,B.ak(y.x))),q=r.c.h(0,500)
q.toString
q=new A.am2(q)
x=y.p
w=B.a([],x)
v=this.c
if(v!=null){u=q.$0()
t=r.d.h(0,500)
t.toString
C.c.O(w,B.a([B.b2(B.a([u,new B.aS(C.l7,B.S(v,s,s,s,s,B.cs(17,1.35,t),s,s,s),s),q.$0()],x),C.o,C.h,C.k,0),C.ap],x))}w.push(B.bh(B.eE(new A.am1(this)),1,s))
return new B.aS(D.V7,new A.a_T(B.aO(w,C.as,C.h,C.k),D.V8,s),s)}}
A.Vk.prototype={
jb(a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=y.H.a(B.P(a8).c.h(0,B.ak(y.x)))
a7.toString
x=B.b3(a8,C.M,y.J)
x.toString
w=new B.da(x)
v=$.av
u=a7.d.h(0,500)
u.toString
t=a7.b.h(0,950)
t.toString
s=this.e
r=s.y
q=s.c
p=new A.am_(r)
o=p.$1(C.z)
n=B.Cq(o.a,p.$1(C.O).a)
p=r.a.b
m=C.c.br(C.w,p)
l=v?x.gqH()+" (\u0935\u093f.\u0938\u0902.)":x.gqH()+" (BS)"
k=B.es(q,!0)
j=v?x.gqH()+" (\u0908.\u0938\u0902.)":x.gqH()+" (AD)"
i=B.es(q,!1)
h=x.gCM()
g=B.iZ(q,v)
f=x.gJO()
s=s.gCj()
e=x.gH5()
p=w.eA(0,p)
d=x.gC_()
a0=w.eA(0,o.b)
a1=x.gmj()
a2=w.iP(o.d)
a3=x.gxm()
a4=B.n(new A.alZ(v).$1(o.e))
a5=x.gCN()
a6=n.a==="Shukla"?x.gps():x.gpr()
return B.eE(new A.alY(this,B.a([new B.i(l,k),new B.i(j,i),new B.i(h,g),new B.i(f,s),new B.i(e,p),new B.i(d,a0),new B.i(a1,a2+" \xb7 "+a3+" "+a4),new B.i(a5,a6+" "+w.rm(n.c))],y.X),new A.alX(u,a7,t),a9,m,r,u,x,t))}}
A.a_T.prototype={
G(d){var x,w,v=this,u=null,t=y.H.a(B.P(d).c.h(0,B.ak(y.x)))
t.toString
if(B.P(d).ax.a===C.ak)return B.bH(u,v.c,C.q,u,u,B.m2(t),u,u,u,v.d,u,u,u)
x=t.d.h(0,500)
x.toString
w=t.c.h(0,500)
w.toString
t=t.a.h(0,100).be(0.7)
return B.f0(new B.aS(v.d,v.c,u),u,u,new A.aby(x,w,t,u),C.P)}}
A.aby.prototype={
b4(d,e){var x,w,v,u,t=this,s=0+e.a,r=0+e.b,q=new B.w(0,0,s,r),p=t.d
if(p!=null){$.Z()
x=B.aH()
x.r=p.gt()
d.eX(q,x)}$.Z()
w=B.aH()
w.b=C.b7
w.c=1.8
p=t.b
w.r=p.gt()
v=B.aH()
v.b=C.b7
v.c=0.7
v.r=p.gt()
d.eX(q.dA(-0.9),w)
d.eX(q.dA(-4.5),v)
p=q.dA(-6.5)
x=B.aH()
x.b=C.b7
x.c=0.5
x.r=t.c.be(0.7).gt()
d.eX(p,x)
for(s=[new B.h(0,0).Y(0,D.k8M),new B.h(s,0).Y(0,D.k8B),new B.h(0,r).Y(0,D.k8u),new B.h(s,r).Y(0,D.k8E)],u=0;u<4;++u)t.aG7(d,s[u])},
aG7(d,e){var x,w,v,u,t,s,r
$.Z()
x=B.aH()
x.r=this.b.gt()
for(w=d.a,v=e.a,u=e.b,t=0;t<4;++t){J.aP(w.save())
w.translate(v,u)
w.rotate((t*3.141592653589793/2+0.7853981633974483)*180/3.141592653589793,0,0)
s=B.tN(D.k8n,7,3.6)
r=x.cP()
w.drawOval(B.cW(s),r)
r.delete()
w.restore()}$.Z()
w=B.aH()
v=this.d
w.r=(v==null?C.dV:v).gt()
d.ji(e,2.6,w)
w=B.aH()
w.r=this.c.gt()
d.ji(e,1.6,w)},
eq(d){return!d.b.j(0,this.b)||!d.c.j(0,this.c)||!J.e(d.d,this.d)}}
A.a2p.prototype={
T(d){return 4278190080},
k(d){return B.x(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.a2(e)!==B.x(this))return!1
return e instanceof A.a2p},
gv(d){return this.T(0)}}
A.a2w.prototype={
K(){return"PdfPageMode."+this.b}}
A.aAx.prototype={
aro(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.buV()
r.e!==$&&B.aI()
p=r.e=new A.a2y(p,new A.aAz(r),!1,i)
x=B.a([],y.f)
w=y.N
v=y.K
u=A.x4(B.al(["/Type",D.k9V],w,v),v)
t=r.b++
s=y.s
u=new A.a2v(x,r,t,0,u,p,B.a([],s),q,q,0)
t=r.c
t.E(0,u)
v=A.x4(B.al(["/Type",D.ka_],w,v),v)
x=r.b++
p=new A.a2o(u,f,r,x,0,v,p,B.a([],s),q,q,0)
t.E(0,p)
r.d!==$&&B.aI()
r.d=p},
gaPn(){var x,w,v,u=this.as
if(u==null){x=$.bfO()
u=new B.ct(new B.ay(Date.now(),0,!1).xL())
w=J.iY(32,y.S)
for(v=0;v<32;++v)w[v]=x.xe(256)
u=this.as=new Uint8Array(B.cH(C.uu.f4(u.Y(u,w)).a))}return u},
QE(d,e){return this.aLm(d,!1)},
aLm(d,e){var x=0,w=B.B(y.o),v=this,u,t,s,r,q,p,o,n,m
var $async$QE=B.C(function(f,g){if(f===1)return B.y(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.L9(null,y.K)
n=B.aQ(y.a)
m=B.a([],y.s)
for(u=v.c.gR(0),t=new B.iF(u,new A.aAy()),s=o.a;t.n();){r=u.gM()
r.rf()
if(r instanceof A.a2u)s.m(0,"/Info",new A.eI(r.a,r.b))
n.E(0,r)}q=new A.tC(v.gaPn(),D.ka7,!1)
s.m(0,"/ID",A.a2n(B.a([q,q],y.E),y.aI))
u=v.d
u===$&&B.b()
new A.a2C(o,n,p,m,null,null,0).mk(u,d)
return B.z(null,w)}})
return B.A($async$QE,w)},
Lb(d){return this.al8(!1)},
al8(d){var x=0,w=B.B(y.D),v,u=this
var $async$Lb=B.C(function(e,f){if(e===1)return B.y(f,w)
for(;;)switch(x){case 0:v=A.b9D(new A.aAA(u,!1),y.D)
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$Lb,w)}}
A.kB.prototype={
i6(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.dB(B.bc(f,32,!1,y.S))
f+=2}e.dB(new B.ct("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.er(1)
s=e.a
r=e.b++
s.$flags&2&&B.F(s)
s[r]=10
if(!(t instanceof A.cA)&&!(t instanceof A.kB)){s=B.bc(f,32,!1,v)
e.er(f)
C.u.pP(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.e9||t instanceof A.tC||t instanceof A.kB||t instanceof A.cA)
else s=!1
if(s){e.er(1)
s=e.a
r=e.b++
s.$flags&2&&B.F(s)
s[r]=32}}t.i6(d,e,f)}if(w)e.kH(10)}if(f!=null)e.dB(B.bc(f-2,32,!1,y.S))
e.dB(new B.ct("]"))},
aiB(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.avs(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.u)(u),++v)x.m(0,u[v],!0)
C.c.W(u)
C.c.O(u,new B.b6(x,B.m(x).i("b6<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.kB)return this.a===e.a
return!1},
gv(d){return B.fQ(this.a)}}
A.UY.prototype={
f4(d){var x,w,v,u,t,s=d.length,r=C.d.b5(s+3,4),q=new Uint8Array(r*5+2)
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
return C.u.dK(q,0,v+1)}}
A.c6.prototype={
k(d){var x=null,w=new A.Ct(new Uint8Array(65536))
this.i6(new A.et(0,0,this,D.ka6,B.a([],y.s),x,x,0,y.a),w,x)
return B.qr(C.u.dK(w.a,0,w.b),0,x)}}
A.x3.prototype={
i6(d,e,f){e.dB(new B.ct("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.x3)return!0
return!1},
gv(d){return 218159}}
A.a2q.prototype={}
A.cA.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
i6(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.dB(B.bc(f,32,!1,y.S))
e.dB(D.aRi)
w.b=0
w.c=1
if(x){e.kH(10)
w.a=f+2
x=this.a
w.b=new B.b6(x,B.m(x).i("b6<1>")).mc(0,0,new A.aAv())}this.a.aR(0,new A.aAw(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.dB(B.bc(f,32,!1,y.S))}e.dB(D.aRz)},
an(d){return this.a.an(d)},
bW(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dY(x,x.r,x.e),v=this.a;w.n();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.kB&&s instanceof A.kB){C.c.O(s.a,t.a)
s.aiB()}else if(t instanceof A.cA&&s instanceof A.cA)s.bW(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cA)return this.a===e.a
return!1},
gv(d){return B.fQ(this.a)}}
A.La.prototype={
i6(d,e,f){var x,w,v=this,u="/Filter",t=A.L9(v.a,y.K),s=t.a
if(s.an(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.cH(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,D.k9T)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.UY().f4(x)
s.m(0,u,D.k9S)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.fP(x.length))
t.i6(d,e,f)
if(f!=null)e.kH(10)
e.dB(new B.ct("stream\n"))
e.dB(x)
e.dB(new B.ct("\nendstream"))}}
A.eI.prototype={
i6(d,e,f){e.dB(new B.ct(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.eI)return this.a===e.a&&this.b===e.b
return!1},
gv(d){return C.d.gv(this.a)+C.d.gv(this.b)}}
A.e9.prototype={
i6(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.dB(new B.ct(s))
return}u=B.a([],y.t)
for(s=new B.ct(s),r=y.V,s=new B.bG(s,s.gC(0),r.i("bG<bA.E>")),r=r.i("bA.E");s.n();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
C.c.O(u,new B.ct(C.e.i7(C.d.lz(v,16),2,"0")))}else u.push(v)}e.dB(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.e9)return this.a===e.a
return!1},
gv(d){return C.e.gv(this.a)}}
A.fP.prototype={
i6(d,e,f){A.bkO(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.fP)return this.a===e.a
return!1},
gv(d){return C.b.gv(this.a)}}
A.jM.prototype={
i6(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.er(1)
v=e.a
u=e.b++
v.$flags&2&&B.F(v)
v[u]=32}A.bkO(e,x[w])}},
mk(d,e){return this.i6(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.jM)return this.a===e.a
return!1},
gv(d){return B.fQ(this.a)}}
A.a2B.prototype={
K(){return"PdfVersion."+this.b}}
A.a2y.prototype={}
A.et.prototype={
aUW(d){var x=d.b
d.dB(new B.ct(""+this.a+" "+this.b+" obj\n"))
this.D_(d)
d.dB(new B.ct("endobj\n"))
return x},
D_(d){this.c.i6(this,d,null)
d.kH(10)}}
A.adw.prototype={}
A.Ct.prototype={
er(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
C.u.pP(w,0,v)
this.a=w},
kH(d){var x,w
this.er(1)
x=this.a
w=this.b++
x.$flags&2&&B.F(x)
x[w]=d},
dB(d){var x=this,w=J.bg(d)
x.er(w.gC(d))
C.u.pP(x.a,x.b,d)
x.b=x.b+w.gC(d)},
aVB(d){var x,w,v,u,t,s=this
if(d.length===0)s.kH(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.ct("% "+u+"\n")
s.er(t.gC(0))
C.u.pP(s.a,s.b,t)
s.b=s.b+t.gC(0)}}}}
A.a2z.prototype={
K(){return"PdfStringFormat."+this.b}}
A.tC.prototype={
aGv(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.er(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.er(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=110
break
case 13:d.er(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.er(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=114
break
case 9:d.er(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.er(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=116
break
case 8:d.er(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.er(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=98
break
case 12:d.er(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.er(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=102
break
case 40:d.er(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.er(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=40
break
case 41:d.er(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.er(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=41
break
case 92:d.er(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=92
d.er(1)
t=d.a
u=d.b++
t.$flags&2&&B.F(t)
t[u]=92
break
default:d.er(1)
u=d.a
t=d.b++
u.$flags&2&&B.F(u)
u[t]=v}}},
a4U(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.kH(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.er(1)
t=d.a
s=d.b++
t.$flags&2&&B.F(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.er(1)
t=d.a
s=d.b++
t.$flags&2&&B.F(t)
t[s]=u}d.kH(62)
break
case 1:d.kH(40)
this.aGv(d,e)
d.kH(41)
break}},
i6(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a4U(e,x.a)
x.a4U(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.tC)return this.a===e.a
return!1},
gv(d){return B.fQ(this.a)}}
A.L8.prototype={
K(){return"PdfCrossRefEntryType."+this.b}}
A.lk.prototype={
au2(d,e,f){var x,w,v={}
v.a=e
x=new A.aAG(v,d)
w=f[0]
x.$2(w,this.e===D.mW?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.lk)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gv(d){return this.c}}
A.a2C.prototype={
a8Q(d,e,f){var x,w,v,u,t,s
d.dB(new B.ct(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.u)(f),++w){v=f[w]
u=C.e.i7(C.d.k(v.c),10,"0")
t=C.e.i7(C.d.k(v.b),5,"0")
s=v.e===D.mW?" n ":" f "
s=new B.ct(u+" "+t+s)
d.er(s.gC(0))
C.u.pP(d.a,d.b,s)
d.b=d.b+s.gC(0)
d.er(1)
s=d.a
t=d.b++
s.$flags&2&&B.F(s)
s[t]=10}},
i6(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.dB(new B.ct("%PDF-"+B.n(x)+"\n"))
e.dB(D.chi)
e.aVB("https://github.com/DavBfr/dart_pdf")
w=B.a([],y.d)
for(v=n.b,v=B.ci(v,v.r,B.m(v).c),u=v.$ti.c;v.n();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.ct(""+r+" "+q+" obj\n")
e.er(p.gC(0))
C.u.pP(e.a,e.b,p)
e.b=e.b+p.gC(0)
t.D_(e)
t=new B.ct("endobj\n")
e.er(t.gC(0))
C.u.pP(e.a,e.b,t)
e.b=e.b+t.gC(0)
w.push(new A.lk(s,D.mW,r,q))}n.a.a.m(0,"/Root",new A.eI(d.a,d.b))
switch(m){case 0:o=n.aF1(d,e,w)
break
case 1:o=n.aF0(d,e,w)
break
default:o=null}e.dB(new B.ct("startxref\n"+B.n(o)+"\n%%EOF\n"))},
mk(d,e){return this.i6(d,e,null)},
aF1(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
C.c.ei(f,new A.aAF())
x=Math.max(o.c,C.c.gag(f).a+1)
w=B.a([],y.d)
w.push(D.ka9)
v=e.b
e.dB(new B.ct("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.u)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a8Q(e,t,w)
C.c.W(w)
t=p}w.push(q)}o.a8Q(e,t,w)
e.dB(new B.ct("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.fP(x))
u.i6(d,e,null)
e.kH(10)
return v},
aF0(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
C.c.ei(f,new A.aAD())
x=Math.max(this.c,C.c.gag(f).a+1)
w=x+1
f.push(new A.lk(i,D.mW,x,0))
v=this.a.a
v.m(0,"/Type",D.k9Y)
v.m(0,"/Size",new A.fP(w))
u=y.t
t=B.a([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.u)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.bcP(t))
n=B.a([1,Math.max(1,C.d.b5(C.d.gaMo(i)+7,8)),1],u)
v.m(0,"/W",A.bcP(n))
m=C.c.h2(n,new A.aAE())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.u)(f),++p)k=f[p].au2(l,k,n)
j=e.b
new A.et(x,0,A.bkL(!0,J.dl(C.b6.gaH(l)),!1,!1,v),d.d,B.a([],y.s),null,null,0,y.cK).aUW(e)
return j}}
A.ady.prototype={}
A.a2r.prototype={
rf(){var x,w,v
this.DS()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aYh())}}
A.a2A.prototype={
K(){return"PdfTextRenderingMode."+this.b}}
A.F7.prototype={}
A.a2s.prototype={
aMZ(){this.e.dB(new B.ct("W n "))},
ahz(){var x=this.c
if(!x.gZ(0)){this.e.dB(new B.ct("Q "))
this.b=x.kI(0)}},
XZ(){var x,w
this.e.dB(new B.ct("q "))
x=this.b
x===$&&B.b()
w=new B.bM(new Float64Array(16))
w.cc(x.a)
this.c.hX(new A.F7(w))},
aPr(d,e,f,g,h){var x=this.d,w=x.acl$,v="/I"+d.a
if(!w.an(v))w.m(0,v,d)
w=this.e
w.dB(new B.ct("q "))
switch(d.y2.a){case 0:new A.jM(B.a([g,0,0,h,e,f],y.n)).mk(x,w)
break
case 1:new A.jM(B.a([-g,0,0,h,g+e,f],y.n)).mk(x,w)
break
case 2:new A.jM(B.a([-g,0,0,-h,g+e,h+f],y.n)).mk(x,w)
break
case 3:new A.jM(B.a([g,0,0,-h,e,h+f],y.n)).mk(x,w)
break
case 4:new A.jM(B.a([0,-h,-g,0,g+e,h+f],y.n)).mk(x,w)
break
case 5:new A.jM(B.a([0,-h,g,0,e,h+f],y.n)).mk(x,w)
break
case 6:new A.jM(B.a([0,h,g,0,e,f],y.n)).mk(x,w)
break
case 7:new A.jM(B.a([0,h,-g,0,g+e,f],y.n)).mk(x,w)
break}w.dB(new B.ct(" cm "+v+" Do Q "))
x.SR$=!0},
aPs(d,e,f,g){var x=this.e
new A.jM(B.a([d,e,f,g],y.h)).mk(this.d,x)
x.dB(new B.ct(" re "))}}
A.a2o.prototype={
rf(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.DS()
x=i.c.a
x.m(0,"/Version",new A.e9("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.eI(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.eI(w.a,w.b))
x.m(0,"/PageMode",new A.e9(D.jMU[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.b()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.u)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].ga9a().gaXG()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.L9(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.cu
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.fP((C.b.T((u==null?D.ka3:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a2n(null,y.K)
x.m(0,"/Fields",u)}y.k.a(u)
s=y.K
q=A.L9(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.u)(v),++t){m=v[t]
m.ga9a()
l=m.ga9a()
k=B.al([l.gIp().gJf(),l.gIp().aVR()],o,s)
n.O(0,k)
j=m.aVR()
if(!C.c.p(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.x4(B.al(["/Font",q],o,w),w))}}}
A.aAB.prototype={}
A.a2t.prototype={
K(){return"PdfImageOrientation."+this.b}}
A.Lb.prototype={
gdh(){return this.y2.a>=4?this.y1:this.x1},
gbk(){return this.y2.a<4?this.y1:this.x1},
D_(d){this.anI(d)
return}}
A.a2u.prototype={}
A.fu.prototype={
rf(){},
k(d){return B.x(this).k(0)+" "+this.c.k(0)}}
A.Cs.prototype={
D_(d){var x=this,w=x.cx
w=A.bkL(!0,C.u.dK(w.a,0,w.b),!0,x.cy,x.c.a)
w.i6(x,d,null)
d.kH(10)}}
A.a2x.prototype={
K(){return"PdfPageRotation."+this.b}}
A.Lc.prototype={
rf(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.apv()
x=q.x.d
x===$&&B.b()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.eI(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.bcP(B.a([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.u)(x),++t){s=x[t]
if(!u.h(0,s).d.SR$)s.y=!1}v=B.a0(x).i("aw<1>")
x=B.R(new B.aw(x,new A.aAC(),v),v.i("o.E"))
r=A.bkK(x)
if(w.an(p)){x=w.h(0,p)
x.toString
if(x instanceof A.kB)C.c.ue(r.a,0,new B.cZ(x.a,y.ci))
else if(x instanceof A.eI)C.c.i4(r.a,0,x)}r.aiB()
x=r.a
v=x.length
if(v===1)w.m(0,p,C.c.ga2(x))
else if(v!==0)w.m(0,p,r)}}
A.QN.prototype={
rf(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.DS()
x=y.K
w=A.L9(p,x)
if(q.SR$)w.a.m(0,"/ProcSet",A.a2n(D.hKU,y.bm))
v=q.aQ2$
if(v.a!==0)w.a.m(0,"/Font",A.aAt(v))
v=q.aQ3$
if(v.a!==0)w.a.m(0,"/Shading",A.aAt(v))
v=q.aQ4$
if(v.a!==0)w.a.m(0,"/Pattern",A.aAt(v))
v=q.acl$
if(v.a!==0)w.a.m(0,"/XObject",A.aAt(v))
v=q.x
if(v.y!=null&&!q.c.a.an("/Group")){q.c.a.m(0,"/Group",A.x4(B.al(["/Type",D.k9X,"/S",D.ka2,"/CS",D.IG,"/I",new A.x3(!1),"/K",new A.x3(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.a([],y.O)
x=A.L9(p,x)
t=v.b++
s=v.e
s===$&&B.b()
s=new A.a2r(u,v,t,0,x,s,B.a([],y.s),p,p,0)
v.c.E(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.eI(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.an(o)){r=x.h(0,o)
if(r instanceof A.cA){r.bW(w)
return}}x.m(0,o,w)}}}
A.a2v.prototype={
rf(){var x,w
this.DS()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.bkK(x))
w.m(0,"/Count",new A.fP(x.length))}}
A.Cu.prototype={
arp(d,e,f){this.c.a.m(0,"/Subtype",new A.e9(e))}}
A.Ld.prototype={
k(d){var x=this
return B.x(x).k(0)+" "+B.n(x.a)+"x"+B.n(x.b)+" margins:"+B.n(x.e)+", "+B.n(x.c)+", "+B.n(x.f)+", "+B.n(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.Ld))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gv(d){return C.e.gv(this.k(0))}}
A.hd.prototype={
k(d){return"PdfPoint("+B.n(this.a)+", "+B.n(this.b)+")"}}
A.bcR.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.Le.prototype={
k(d){var x=this
return"PdfRect("+B.n(x.a)+", "+B.n(x.b)+", "+B.n(x.c)+", "+B.n(x.d)+")"},
av(d,e){var x=this
return new A.Le(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.Vq.prototype={
K(){return"BoxFit."+this.b}}
A.aoG.prototype={
lF(){var x=0,w=B.B(y.D),v,u=this
var $async$lF=B.C(function(d,e){if(d===1)return B.y(e,w)
for(;;)switch(x){case 0:x=3
return B.v(u.FN(!1),$async$lF)
case 3:x=4
return B.v(u.a.Lb(!1),$async$lF)
case 4:v=e
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$lF,w)},
FN(d){return this.aGo(!1)},
aGo(a7){var x=0,w=B.B(y.o),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$FN=B.C(function(a8,a9){if(a8===1)return B.y(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.v,p=y.B,o=y.bv,n=y.e,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.ao($.az,m)
j.a=8
j.c=null
x=7
return B.v(j,$async$FN)
case 7:j=k.c
i=A.bAK(j.x,!1,null)
h=i.cx
g=new A.a2s(new B.wD(B.bc(B.bjS(null),null,!1,o),n),j,h)
g.b=new A.F7(B.dI())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.ct("0 Tr ")
h.er(j.gC(0))
C.u.pP(h.a,h.b,j)
h.b=h.b+j.gC(0)
j=k.a
f=j.gaeZ()
h=j.gJe()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.Vp(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.Vp(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.bme(null,D.QP,D.khY,null,D.khV,1,null,new A.w5(D.Og),new A.w5(D.Oh),D.fZS,new A.w5(D.Oi),new A.w5(D.Of),12,D.VU,D.VW,1,!1,0,0,D.ka8,1).aOA(null,null,null,null,null,null)
a2=a1.w
a1.aaK(5)
a1.aaK(5)
a1.tC(a2*2)
a1.tC(a2*1.5)
a1.tC(a2*1.4)
a1.tC(a2*1.3)
a1.tC(a2*1.2)
a1.tC(a2*1.1)
h=a2*0.8
a1.aOk(h,D.hm)
a1.tC(h)
a3=new A.a5K()
e.toString
h=B.f1(null,null,null,q,p)
d=B.a([a3],s)
a4=new A.Aw(e,g,h,r,new A.aVq()).aRZ(d)
a5=k.b.$1(a4)
a6=k.aSO(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.Ld(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gJe()}k.b4(a5,a4)
case 5:u.length===t||(0,B.u)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.z(null,w)}})
return B.A($async$FN,w)}}
A.hJ.prototype={
K(){return"Type1Fonts."+this.b}}
A.w5.prototype={
k(d){var x=D.k5F.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.Vp.prototype={
k(d){return"BoxConstraint <0, "+B.n(this.b)+"> <0, "+B.n(this.d)+">"}}
A.ap4.prototype={
gew(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+C.b.ar(u,1)+")"
return"EdgeInsets("+C.b.ar(u,1)+", "+C.b.ar(v.b,1)+", "+C.b.ar(x,1)+", "+C.b.ar(v.d,1)+")"}}
A.Ia.prototype={
Y(d,e){var x=this
return new A.Ia(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.akO.prototype={}
A.akN.prototype={
k(d){return A.bvv(0,0)}}
A.Z6.prototype={}
A.J3.prototype={
JE(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.ap3(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.b()
u=new B.bM(new Float64Array(16))
u.cc(v.a)
v=x.a
t=x.b
s=new B.ce(new Float64Array(3))
s.eT(v,t,0)
r=u.jZ(s)
s=t+x.d
q=new B.ce(new Float64Array(3))
q.eT(v,s,0)
p=u.jZ(q)
x=v+x.c
v=new B.ce(new Float64Array(3))
v.eT(x,t,0)
o=u.jZ(v)
v=new B.ce(new Float64Array(3))
v.eT(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.jZ(v).a
q=y.n
n=B.a([s[0],x[0],t[0],v[0]],q)
m=B.a([s[1],x[1],t[1],v[1]],q)
C.c.h2(n,D.u7)
C.c.h2(m,D.u7)
C.c.h2(n,C.fV)
C.c.h2(m,C.fV)
q=a2.b
x=q.e
v=a3.d
B.vX(v)
l=x.a.get(v)
if(l==null){l=B.q(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,C.rf)
if(x==null){x=q.aMA(a3,null,null)
l.m(0,C.rf,x)}v=a2.a
t=v.c
s=v.d
q=x.gdh()
k=x.gbk()
j=A.bpw(a2.c,new A.hd(q/1,k/1),new A.hd(t,s))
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
w.XZ()
w.aPs(s,v,f,t)
w.aMZ()
w.aPr(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gdh()*a0,x.gbk()*a1)
w.ahz()}}
A.auc.prototype={
gdh(){return this.d.a>=4?this.c:this.b},
gbk(){return this.d.a<4?this.c:this.b}}
A.aub.prototype={
aMA(d,e,f){if(f==null||f>=this.f.gdh())return A.bkN(d.d,this.f)
return A.bkN(d.d,A.bpJ(this.f,null,null,D.dA,!1,null,f))}}
A.aCF.prototype={}
A.Cn.prototype={
K(){return"PageOrientation."+this.b}}
A.a2b.prototype={
gpp(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gVC(){var x=this.a.gaeZ()
return x},
aSO(d,e,f){var x,w,v,u,t,s,r=this,q=r.gVC()
q.toString
x=f.b
w=x<1/0?x:A.bhz(d.b.gdh(),0,x)
x=f.d
v=x<1/0?x:A.bhz(d.b.gbk(),0,x)
x=d.b
x=A.bpw(d.c,new A.hd(x.gdh(),x.gbk()),new A.hd(w,v)).b
u=x.a
x=x.b
d.a=new A.Le(0,0,u,x)
t=r.gpp().a===1/0?u+q.a+q.c:r.gpp().a
s=r.gpp().b===1/0?x+q.b+q.d:r.gpp().b
d.a=new A.Le(q.a,s-x-q.b,u,x)
return new A.hd(t,s)},
b4(d,e){var x,w,v,u,t=this,s=t.gVC()
s.toString
t.gpp()
s.gew()
t.gpp()
if(t.a.gJe()){s=t.gVC()
s.toString
x=e.b
x.XZ()
w=B.dI()
w.xH(-1.5707963267948966)
v=s.b
w.dN(-t.gpp().b-s.a+v,-t.gpp().b+t.gpp().a+v-s.c,0,1)
u=w.a
s=x.e
new A.jM(B.a([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).mk(x.d,s)
s.dB(new B.ct(" cm "))
s=x.b
s===$&&B.b()
s.a.eG(w)
d.JE(e)
x.ahz()}else d.JE(e)}}
A.aAe.prototype={
gJe(){var x,w=this.b
if(w===D.k9B){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===D.k9C){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
gaeZ(){var x=this.c
if(this.gJe())return new A.Ia(x.d,x.a,x.b,x.c)
else return x}}
A.IE.prototype={
K(){return"FontWeight."+this.b}}
A.ID.prototype={
K(){return"FontStyle."+this.b}}
A.a5u.prototype={
K(){return"TextDecorationStyle."+this.b}}
A.a5t.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a5t))return!1
return this.a===e.a},
gv(d){return C.d.gv(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.a([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+C.c.bg(x,", ")+"])"}}
A.aK_.prototype={
Hz(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gIp(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.bme(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aOA(d,e,f,g,h,i){var x=null
return this.Hz(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
aaK(d){var x=null
return this.Hz(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
tC(d){var x=null
return this.Hz(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aOk(d,e){var x=null
return this.Hz(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gIp(){var x,w=this
if(w.x!==D.hm)if(w.y!==D.hl){x=w.c
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.e
if(x==null)x=w.c
if(x==null)x=w.d
return x==null?w.f:x}else if(w.y!==D.hl){x=w.d
if(x==null)x=w.c
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.f
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.c:x}},
k(d){var x=this
return"TextStyle(color:"+x.b.k(0)+" font:"+B.n(x.gIp())+" size:"+B.n(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.n(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.n(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a5K.prototype={}
A.aVq.prototype={}
A.Aw.prototype={
aRZ(d){var x,w,v,u=this,t=B.f1(null,null,null,y.v,y.B)
t.O(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.u)(d),++w){v=d[w]
t.m(0,B.x(v),v)}x=u.e
return new A.Aw(u.a,u.b,t,u.d,x)}}
A.Bz.prototype={}
A.a6k.prototype={
JE(d){}}
var z=a.updateTypes(["r(iw)","~(f,pq)","r(fu<c6>)","j(lk,lk)","H<j>(H<j>{level:j?,windowBits:j})","~(j,Bq)","iw(iw,iw)","J3(Aw)","eV(eV,et<c6>)","eI(et<c6>)","fP(aT)","bR<f,eI>(f,et<c6>)"])
A.au1.prototype={
$2(d,e){var x=A.bje(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.au2.prototype={
$2(d,e){var x=e.ds()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.au3.prototype={
$2(d,e){var x=A.bje(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.b9C.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.KQ(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.KJ(d)/t:s,n=o-v.e
p=p?u.KE(d)/t:s
x=p-v.f
u=q>=4?u.uQ(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:269}
A.aun.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:919}
A.aum.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:920}
A.b8B.prototype={
$1(d){return A.bpF(d,this.a.a)},
$S:z+0}
A.b8Z.prototype={
$1(d){var x=this.a
return d.gdh()!==x.gdh()||d.gbk()!==x.gbk()},
$S:z+0}
A.b9e.prototype={
$2(d,e){return e.gdh()*e.gbk()>d.gdh()*d.gbk()?e:d},
$S:z+6}
A.bao.prototype={
$1(d){return d.gBu()},
$S:z+0}
A.aVD.prototype={
$0(){return this.a.x=!0},
$S:0}
A.aVE.prototype={
$0(){return this.a.x=!1},
$S:0}
A.aVF.prototype={
$0(){var x=this.b,w=this.a.a.d,v=B.ff(x).c
v===$&&B.b()
if(v.lY()){x=B.ff(x).c
x===$&&B.b()
x.kG(null)
x=null}else x=B.ff(x).ol("/chart/"+w,null)
return x},
$S:0}
A.aVG.prototype={
$0(){var x=this.a
return x.x?null:x.vR(this.b)},
$S:0}
A.b9B.prototype={
$1(d){return new A.J3(this.a,D.PT)},
$S:z+7}
A.b9c.prototype={
$2(d,e){return B.MP(B.bzT(new B.ui(B.bhg(C.b1),new B.ef(new A.b9d(d,e),null),null)),D.kgZ)},
$S:921}
A.b9d.prototype={
$1(d){var x=null,w=B.P(d).ax,v=w.p2
w=v==null?w.k2:v
return B.eF(!1,C.W,!0,x,B.hy(new B.aS(C.iY,new A.Vl(this.a,this.b,x),x),!0,x),C.q,w,0,x,x,x,x,x,C.bA)},
$S:922}
A.aPe.prototype={
$1(d){return B.es(d.f9().E(0,B.zg(this.a.c)),$.av)},
$S:136}
A.am2.prototype={
$0(){var x=null
return B.bh(B.bH(x,x,C.q,this.a,x,x,x,0.8,x,x,x,x,x),1,x)},
$S:310}
A.am1.prototype={
$2(d,e){return B.pL(this.a.d,B.b0(d,null,y.m).w.AE(new B.O(e.b,e.d)))},
$S:295}
A.alZ.prototype={
$1(d){var x=""+d
return this.a?B.bq(x):x},
$S:311}
A.am_.prototype={
$1(d){return C.c.kw(this.a.b,new A.am0(d)).b},
$S:923}
A.am0.prototype={
$1(d){return d.a===this.a},
$S:46}
A.alX.prototype={
$1(d){var x=null,w=this.a.be(0.3),v=this.b.b.h(0,600)
v.toString
return B.bH(x,B.b2(B.a([B.bh(B.S(d.a,x,x,x,x,B.ai(v,13,C.j,1.4,x),x,x,x),4,x),B.bh(B.S(d.b,x,x,x,x,B.ai(this.c,15,C.C,1.4,x),x,x,x),5,x)],y.p),C.K,C.h,C.k,0),C.q,x,x,new B.bZ(x,x,new B.cD(C.l,C.l,new B.aW(w,0.8,C.x,-1),C.l),x,x,x,C.Z),x,x,x,C.dz,x,x,x)},
$S:924}
A.alY.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e.b>=560,j=C.d.e0(4),i=y.p
if(k){x=B.a([],i)
for(w=m.b,v=B.a0(w).c,u=B.f6(w,0,B.jj(j,"count",y.S),v),t=u.$ti,u=new B.bG(u,u.gC(0),t.i("bG<aA.E>")),s=m.c,t=t.i("aA.E");u.n();){r=u.d
x.push(s.$1(r==null?t.a(r):r))}x=B.bh(B.aO(x,C.o,C.h,C.k),1,l)
u=B.a([],i)
for(w=B.f6(w,j,l,v),v=w.$ti,w=new B.bG(w,w.gC(0),v.i("bG<aA.E>")),v=v.i("aA.E");w.n();){r=w.d
u.push(s.$1(r==null?v.a(r):r))}q=B.b2(B.a([x,C.rO,B.bh(B.aO(u,C.o,C.h,C.k),1,l)],i),C.K,C.h,C.k,0)}else{x=B.a([],i)
for(w=m.b,v=m.c,p=0;p<8;++p)x.push(v.$1(w[p]))
q=B.aO(x,C.o,C.h,C.k)}x=k?360:300
w=k?360:300
v=m.e
u=m.f.b
v=m.d.eJ($.akq(),y.q)===C.f5?new B.MZ(v,u,!1,l):new B.KE(v,u,!1,l)
u=m.r
t=B.S("\u0965 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0965",l,l,l,l,B.cs(17,1.35,u),C.bp,l,l)
s=m.w
o=B.S(s.gH9(),l,l,l,l,B.cs(21,1.3,u),C.bp,l,l)
n=m.a.e.b
s=n.length===0?s.grq():n
return B.lw(new B.cM(new B.a4(0,1/0,e.d,1/0),B.aO(B.a([B.aO(B.a([t,C.ap,o,B.S(s,l,l,l,l,B.cs(30,1.25,m.x),C.bp,l,l)],i),C.o,C.h,C.k),new B.aS(D.UY,B.cc(new B.cM(new B.a4(0,x,0,w),v,l),l,l),l),B.aO(B.a([B.bH(l,l,C.q,u,l,l,l,1.2,l,l,l,l,l),q,C.a8,B.S("\u0965 \u0936\u0941\u092d\u092e\u094d \u0965",l,l,l,l,B.ai(u,15,C.C,1.4,l),C.bp,l,l)],i),C.as,C.h,C.k)],i),C.as,C.e8,C.k),l),l,l,C.a5)},
$S:292}
A.aAz.prototype={
$2(d,e){return d},
$S:z+8}
A.aAy.prototype={
$1(d){return d.y},
$S:z+2}
A.aAA.prototype={
$0(){var x=0,w=B.B(y.D),v,u=this,t
var $async$$0=B.C(function(d,e){if(d===1)return B.y(e,w)
for(;;)switch(x){case 0:t=new A.Ct(new Uint8Array(65536))
x=3
return B.v(u.a.QE(t,u.b),$async$$0)
case 3:v=C.u.dK(t.a,0,t.b)
x=1
break
case 1:return B.z(v,w)}})
return B.A($async$$0,w)},
$S:925}
A.aAs.prototype={
$1(d){return new A.eI(d.a,d.b)},
$S:z+9}
A.aAr.prototype={
$1(d){return new A.fP(d)},
$S:z+10}
A.aAu.prototype={
$2(d,e){return new B.bR(d,new A.eI(e.a,e.b),y.Z)},
$S:z+11}
A.aAv.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:926}
A.aAw.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.dB(B.bc(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.dB(new B.ct(d))
if(v.a!=null)if(e instanceof A.cA||e instanceof A.kB)u.kH(10)
else u.dB(B.bc(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.fP))if(!(e instanceof A.x3))x=e instanceof A.eI
if(x)u.kH(32)}e.i6(w.d,u,v.a)
if(v.a!=null)u.kH(10)},
$S(){return B.m(this.b).i("~(f,cA.T)")}}
A.aAG.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=C.d.DD(e,(d-u-1)*8)
v&2&&B.F(x,9)
x.setUint8(t,s&255);++w.a}},
$S:927}
A.aAF.prototype={
$2(d,e){return C.d.c0(d.a,e.a)},
$S:z+3}
A.aAD.prototype={
$2(d,e){return C.d.c0(d.a,e.a)},
$S:z+3}
A.aAE.prototype={
$2(d,e){return d+e},
$S:73}
A.aAC.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.fu.prototype
x.DS=x.rf
x=A.Cs.prototype
x.anI=x.D_
x=A.QN.prototype
x.apv=x.rf
x=A.a6k.prototype
x.ap3=x.JE})();(function installTearOffs(){var x=a.installInstanceTearOff
x(A.a8h.prototype,"gaPB",0,1,null,["$3$level$windowBits","$1"],["ac9","p5"],4,0,0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.D,[A.aLH,A.aof,A.lM,A.aSL,A.b0X,A.a8h,A.aux,A.azE,A.eg,A.wp,A.Z_,A.pq,A.Bq,A.aV8,A.akQ,A.a_e,A.a2p,A.aAx,A.c6,A.a2q,A.a2y,A.adw,A.Ct,A.F7,A.a2s,A.aAB,A.Ld,A.hd,A.bcR,A.Le,A.aoG,A.w5,A.Vp,A.ap4,A.akO,A.Z6,A.a6k,A.auc,A.a2b,A.aAe,A.a5t,A.aK_,A.Bz,A.aVq,A.Aw])
u(A.b3M,A.aLH)
v(B.ED,[A.yD,A.H_,A.ma,A.i0,A.B9,A.pr,A.Zk,A.BF,A.Za,A.a2w,A.a2B,A.a2z,A.L8,A.a2A,A.a2t,A.a2x,A.Vq,A.hJ,A.Cn,A.IE,A.ID,A.a5u])
u(A.auw,A.aux)
u(A.azD,A.azE)
v(B.o,[A.Ad,A.Ae,A.Af,A.Ag,A.Ah,A.Ai,A.Ak,A.Al,A.Am,A.An,A.Ao,A.vA,A.iw,A.i4,A.x5,A.x6,A.x7,A.x8,A.x9,A.xa,A.xb,A.xc,A.xd,A.xe,A.xf,A.xg,A.f3])
v(A.vA,[A.ann,A.W4])
u(A.Im,A.wp)
v(B.rz,[A.au1,A.au2,A.au3,A.b9e,A.b9c,A.am1,A.alY,A.aAz,A.aAu,A.aAv,A.aAw,A.aAG,A.aAF,A.aAD,A.aAE])
v(B.kc,[A.b9C,A.aun,A.aum,A.b8B,A.b8Z,A.bao,A.b9B,A.b9d,A.aPe,A.alZ,A.am_,A.am0,A.alX,A.aAy,A.aAs,A.aAr,A.aAC])
v(A.i4,[A.J7,A.J8,A.J9,A.Ja,A.Jb,A.Jc,A.Bs,A.Bt,A.Bu,A.Jd,A.Bv,A.ps])
u(A.tB,B.Av)
u(A.adx,B.vG)
v(B.ry,[A.aVD,A.aVE,A.aVF,A.aVG,A.am2,A.aAA])
v(B.af,[A.aai,A.Vl,A.a_T])
u(A.Vk,B.hW)
u(A.aby,B.AC)
v(A.c6,[A.kB,A.x3,A.cA,A.eI,A.e9,A.fP,A.jM,A.tC,A.ady])
u(A.UY,B.cv)
u(A.La,A.cA)
u(A.et,A.adw)
u(A.lk,A.eI)
u(A.a2C,A.ady)
u(A.fu,A.et)
v(A.fu,[A.a2r,A.a2o,A.Cs,A.a2u,A.QN,A.a2v])
u(A.Cu,A.Cs)
u(A.Lb,A.Cu)
u(A.Lc,A.QN)
u(A.Ia,A.ap4)
u(A.akN,A.akO)
u(A.J3,A.a6k)
u(A.aub,A.auc)
u(A.aCF,A.aub)
u(A.a5K,A.Bz)
x(A.adw,A.a2q)
x(A.ady,A.a2q)
w(A.QN,A.aAB)})()
B.FI(b.typeUniverse,JSON.parse('{"yD":{"Q":[]},"H_":{"Q":[]},"ma":{"Q":[]},"Ad":{"ca":[],"o":["aT"],"o.E":"aT"},"Ae":{"ca":[],"o":["aT"],"o.E":"aT"},"Af":{"ca":[],"o":["aT"],"o.E":"aT"},"Ag":{"ca":[],"o":["aT"],"o.E":"aT"},"Ah":{"ca":[],"o":["aT"],"o.E":"aT"},"Ai":{"ca":[],"o":["aT"],"o.E":"aT"},"Ak":{"ca":[],"o":["aT"],"o.E":"aT"},"Al":{"ca":[],"o":["aT"],"o.E":"aT"},"Am":{"ca":[],"o":["aT"],"o.E":"aT"},"An":{"ca":[],"o":["aT"],"o.E":"aT"},"Ao":{"ca":[],"o":["aT"],"o.E":"aT"},"vA":{"ca":[],"o":["aT"],"o.E":"aT"},"ann":{"ca":[],"o":["aT"],"o.E":"aT"},"W4":{"ca":[],"o":["aT"],"o.E":"aT"},"i0":{"Q":[]},"B9":{"Q":[]},"pr":{"Q":[]},"iw":{"o":["c8"],"o.E":"c8"},"Zk":{"Q":[]},"i4":{"o":["c8"]},"J7":{"i4":[],"o":["c8"],"o.E":"c8"},"J8":{"i4":[],"o":["c8"],"o.E":"c8"},"J9":{"i4":[],"o":["c8"],"o.E":"c8"},"Ja":{"i4":[],"o":["c8"],"o.E":"c8"},"Jb":{"i4":[],"o":["c8"],"o.E":"c8"},"Jc":{"i4":[],"o":["c8"],"o.E":"c8"},"Bs":{"i4":[],"o":["c8"],"o.E":"c8"},"Bt":{"i4":[],"o":["c8"],"o.E":"c8"},"Bu":{"i4":[],"o":["c8"],"o.E":"c8"},"Jd":{"i4":[],"o":["c8"],"o.E":"c8"},"Bv":{"i4":[],"o":["c8"],"o.E":"c8"},"ps":{"i4":[],"o":["c8"],"o.E":"c8"},"BF":{"Q":[]},"x5":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"x6":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"x7":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"x8":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"x9":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"xa":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"xb":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"xc":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"xd":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"xe":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"xf":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"xg":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"f3":{"c8":[],"ca":[],"o":["aT"],"o.E":"aT"},"Za":{"Q":[]},"a_e":{"bO":[]},"tB":{"V":[],"c":[]},"adx":{"a1":["tB"]},"aai":{"af":[],"c":[]},"Vl":{"af":[],"c":[]},"Vk":{"hW":[],"V":[],"c":[]},"a_T":{"af":[],"c":[]},"aby":{"aj":[]},"a2w":{"Q":[]},"kB":{"c6":[]},"UY":{"cv":["eV","eV"],"cv.S":"eV","cv.T":"eV"},"x3":{"c6":[]},"cA":{"c6":[],"cA.T":"1"},"La":{"cA":["c6"],"c6":[],"cA.T":"c6"},"eI":{"c6":[]},"e9":{"c6":[]},"fP":{"c6":[]},"jM":{"c6":[]},"a2B":{"Q":[]},"tC":{"c6":[]},"a2z":{"Q":[]},"lk":{"eI":[],"c6":[]},"L8":{"Q":[]},"a2C":{"c6":[]},"a2r":{"fu":["cA<c6>"],"et":["cA<c6>"]},"a2A":{"Q":[]},"a2o":{"fu":["cA<c6>"],"et":["cA<c6>"]},"Lb":{"Cu":[],"fu":["cA<c6>"],"et":["cA<c6>"]},"a2t":{"Q":[]},"a2u":{"fu":["cA<c6>"],"et":["cA<c6>"]},"fu":{"et":["1"]},"Cs":{"fu":["cA<c6>"],"et":["cA<c6>"]},"Lc":{"fu":["cA<c6>"],"et":["cA<c6>"]},"a2x":{"Q":[]},"a2v":{"fu":["cA<c6>"],"et":["cA<c6>"]},"Cu":{"fu":["cA<c6>"],"et":["cA<c6>"]},"Vq":{"Q":[]},"hJ":{"Q":[]},"Cn":{"Q":[]},"IE":{"Q":[]},"ID":{"Q":[]},"a5u":{"Q":[]},"a5K":{"Bz":[]},"c8":{"ca":[],"o":["aT"]},"bAE":{"fu":["cA<c6>"],"et":["cA<c6>"]},"bAG":{"fu":["cA<c6>"],"et":["cA<c6>"]},"bAM":{"fu":["cA<c6>"],"et":["cA<c6>"]},"bAO":{"fu":["cA<c6>"],"et":["cA<c6>"]}}'))
var y=(function rtii(){var x=B.a9
return{x:x("hQ"),J:x("iq"),F:x("dN<cj?>"),q:x("eX"),V:x("ct"),G:x("ca"),U:x("bu<i0,j>"),Q:x("fI<a1<V>>"),P:x("pq"),r:x("Bq"),I:x("i4"),W:x("ps"),B:x("Bz"),g:x("t<iw>"),T:x("t<Bz>"),w:x("t<a2b>"),R:x("t<bAE>"),O:x("t<bPy>"),Y:x("t<fu<c6>>"),f:x("t<Lc>"),E:x("t<tC>"),d:x("t<lk>"),C:x("t<c8>"),X:x("t<+(f,f)>"),_:x("t<qa>"),s:x("t<f>"),p:x("t<c>"),n:x("t<p>"),t:x("t<j>"),h:x("t<aT>"),c:x("bJ<a1<V>>"),e:x("wD<F7>"),L:x("H<j>"),Z:x("bR<f,eI>"),m:x("j_"),i:x("bi"),j:x("kz"),k:x("kB<c6>"),K:x("c6"),cu:x("cA<c6>"),u:x("bAG"),bS:x("a2s"),az:x("Lb"),z:x("eI"),bm:x("e9"),ac:x("fP"),a:x("et<c6>"),cK:x("et<La>"),M:x("fu<c6>"),cC:x("bAM"),b0:x("bAO"),aI:x("tC"),aY:x("Cu"),bq:x("+(j?,j?)"),A:x("qa"),N:x("f"),v:x("iE"),D:x("eV"),ci:x("cZ<eI>"),l:x("c"),d4:x("ao<~>"),cB:x("Ft"),y:x("r"),S:x("j"),H:x("hQ?"),b:x("fP?"),bv:x("F7?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.PT=new A.Vq(0,"fill")
D.u6=new A.H_(0,"littleEndian")
D.op=new A.H_(1,"bigEndian")
D.u7=new B.iX(B.bqr(),B.a9("iX<p>"))
D.ks3=new A.akN()
D.QP=new A.a2p()
D.R9=new A.a8h()
D.ov=new A.ma(0,"rgba")
D.uw=new A.ma(1,"bgra")
D.ux=new A.ma(2,"abgr")
D.uy=new A.ma(3,"argb")
D.ow=new A.ma(4,"rgb")
D.uz=new A.ma(5,"bgr")
D.uA=new A.ma(6,"grayAlpha")
D.uB=new A.ma(7,"red")
D.UR=new A.Ia(0,0,0,0)
D.UY=new B.ah(0,16,0,16)
D.V7=new B.ah(12,8,12,0)
D.V8=new B.ah(14,14,14,10)
D.Vf=new B.ah(16,16,16,96)
D.II=new A.hd(0,0)
D.VK=new A.Z6(D.II,D.II)
D.VS=new A.Za(2,"both")
D.VU=new A.ID(0,"normal")
D.hl=new A.ID(1,"italic")
D.VW=new A.IE(0,"normal")
D.hm=new A.IE(1,"bold")
D.fe=new A.B9(0,"uint")
D.ll=new A.B9(1,"int")
D.lm=new A.B9(2,"float")
D.hn=new A.i0(0,"uint1")
D.ho=new A.i0(1,"uint2")
D.hp=new A.i0(10,"float32")
D.hq=new A.i0(11,"float64")
D.hr=new A.i0(2,"uint4")
D.cr=new A.i0(3,"uint8")
D.j3=new A.i0(4,"uint16")
D.j4=new A.i0(5,"uint32")
D.j5=new A.i0(6,"int8")
D.j6=new A.i0(7,"int16")
D.j7=new A.i0(8,"int32")
D.hs=new A.i0(9,"float16")
D.lo=new A.Zk(2,"sequence")
D.Wc=new B.bE(57857,"MaterialIcons",null,!1)
D.WZ=new B.eD(D.Wc,null,null,null,null)
D.B=new A.pr(0,"none")
D.b3=new A.pr(2,"ascii")
D.aF=new A.pr(3,"short")
D.cs=new A.pr(4,"long")
D.dk=new A.pr(5,"rational")
D.lu=new A.pr(7,"undefined")
D.dA=new A.BF(0,"nearest")
D.XC=new A.BF(1,"linear")
D.XD=new A.BF(3,"average")
D.abW=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.ag3=x([252,243,207,63],y.t)
D.akv=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.alW=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.aRi=x([60,60],y.t)
D.aRz=x([62,62],y.t)
D.aRI=x([63,207,243,252],y.t)
D.bj3=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.bFI=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.chi=x([37,194,165,194,177,195,171,10],y.t)
D.cpT=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.cAU=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.d23=x([254,253,251,247,239,223,191,127],y.t)
D.d4N=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.d5T=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.fZS=x([],B.a9("t<w5>"))
D.ka0=new A.e9("/PDF")
D.ka1=new A.e9("/Text")
D.k9U=new A.e9("/ImageB")
D.k9Z=new A.e9("/ImageC")
D.hKU=x([D.ka0,D.ka1,D.k9U,D.k9Z],B.a9("t<e9>"))
D.dG=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.i17=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.jMU=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
D.k87={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
D.HP=new B.ag(D.k87,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.a9("ag<f,j>"))
D.kmP=new A.hJ(0,"courier")
D.kmQ=new A.hJ(1,"courierBold")
D.kmV=new A.hJ(2,"courierBoldOblique")
D.kmW=new A.hJ(3,"courierOblique")
D.Of=new A.hJ(4,"helvetica")
D.Og=new A.hJ(5,"helveticaBold")
D.Oh=new A.hJ(6,"helveticaBoldOblique")
D.Oi=new A.hJ(7,"helveticaOblique")
D.kmX=new A.hJ(8,"times")
D.kmY=new A.hJ(9,"timesBold")
D.kmR=new A.hJ(10,"timesBoldItalic")
D.kmS=new A.hJ(11,"timesItalic")
D.kmT=new A.hJ(12,"symbol")
D.kmU=new A.hJ(13,"zapfDingbats")
D.k5F=new B.bu([D.kmP,"Courier",D.kmQ,"Courier-Bold",D.kmV,"Courier-BoldOblique",D.kmW,"Courier-Oblique",D.Of,"Helvetica",D.Og,"Helvetica-Bold",D.Oh,"Helvetica-BoldOblique",D.Oi,"Helvetica-Oblique",D.kmX,"Times-Roman",D.kmY,"Times-Bold",D.kmR,"Times-BoldItalic",D.kmS,"Times-Italic",D.kmT,"Symbol",D.kmU,"ZapfDingbats"],B.a9("bu<hJ,f>"))
D.If=new B.bu([D.hn,1,D.ho,3,D.hr,15,D.cr,255,D.j3,65535,D.j4,4294967295,D.j5,127,D.j6,32767,D.j7,2147483647,D.hs,1,D.hp,1,D.hq,1],y.U)
D.k7y=new B.bu([D.hn,1,D.ho,1,D.hr,1,D.cr,1,D.j3,2,D.j4,4,D.j5,1,D.j6,2,D.j7,4,D.hs,2,D.hp,4,D.hq,8],y.U)
D.k8n=new B.h(0,-4)
D.k8u=new B.h(4.5,-4.5)
D.k8B=new B.h(-4.5,4.5)
D.k8E=new B.h(-4.5,-4.5)
D.k8M=new B.h(4.5,4.5)
D.k9A=new A.Cn(0,"natural")
D.k9B=new A.Cn(1,"landscape")
D.k9C=new A.Cn(2,"portrait")
D.mW=new A.L8(1,"inUse")
D.IF=new A.a2t(0,"topLeft")
D.IG=new A.e9("/DeviceRGB")
D.k9R=new A.e9("/Page")
D.k9S=new A.e9("/ASCII85Decode")
D.k9T=new A.e9("/FlateDecode")
D.k9V=new A.e9("/Pages")
D.k9W=new A.e9("/DeviceGray")
D.k9X=new A.e9("/Group")
D.k9Y=new A.e9("/XRef")
D.ka_=new A.e9("/Catalog")
D.ka2=new A.e9("/Transparency")
D.ka3=new A.fP(0)
D.IH=new A.fP(8)
D.ka4=new A.Ld(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.ka5=new A.a2w(0,"none")
D.ksq=new A.a2x(0,"none")
D.IJ=new A.a2B(1,"pdf_1_5")
D.ka6=new A.a2y(null,null,!1,D.IJ)
D.ka7=new A.a2z(0,"binary")
D.ka8=new A.a2A(0,"fill")
D.k9Q=new A.L8(0,"free")
D.ka9=new A.lk(0,D.k9Q,0,65535)
D.N7=new B.d0([D.hs,D.hp,D.hq],B.a9("d0<i0>"))
D.kgZ=new B.O(640,905)
D.khV=new A.a5u(0,"solid")
D.khY=new A.a5t(0)
D.nL=new A.yD(0,"none")
D.kqx=new A.yD(1,"partial")
D.kqy=new A.yD(2,"full")
D.k4=new A.yD(3,"finish")
D.ks0=new A.b3M(null)})();(function staticFields(){$.nr=B.cb()
$.bpm=null
$.h7=null
$.biO=B.cb()
$.bcQ=B.q(B.a9("p"),y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bQY","bg0",()=>B.Kw(D.abW))
x($,"bQX","baB",()=>B.Kw(D.cAU))
x($,"bQW","btd",()=>B.Kw(D.alW))
x($,"bQV","bg_",()=>B.Kw(D.i17))
x($,"bQS","bfZ",()=>B.Kw(D.bFI))
x($,"bQZ","bg1",()=>B.Kw(D.cpT))
x($,"bQU","btc",()=>B.a1S(D.akv))
x($,"bQT","btb",()=>B.a1S(D.bj3))
x($,"bRb","baD",()=>B.a1S(D.d4N))
x($,"bR9","bg3",()=>B.a1S(D.d5T))
x($,"bRa","btk",()=>A.be0($.baD(),$.bg0(),257,286,15))
x($,"bR8","btj",()=>A.be0($.bg3(),$.baB(),0,30,15))
x($,"bR7","bti",()=>A.be0(null,$.btd(),0,19,7))
x($,"bTX","bgC",()=>{var v=null,u="ISOSpeed"
return B.al([11,A.aa("ProcessingSoftware",D.b3,v),254,A.aa("SubfileType",D.cs,1),255,A.aa("OldSubfileType",D.cs,1),256,A.aa("ImageWidth",D.cs,1),257,A.aa("ImageLength",D.cs,1),258,A.aa("BitsPerSample",D.aF,1),259,A.aa("Compression",D.aF,1),262,A.aa("PhotometricInterpretation",D.aF,1),263,A.aa("Thresholding",D.aF,1),264,A.aa("CellWidth",D.aF,1),265,A.aa("CellLength",D.aF,1),266,A.aa("FillOrder",D.aF,1),269,A.aa("DocumentName",D.b3,v),270,A.aa("ImageDescription",D.b3,v),271,A.aa("Make",D.b3,v),272,A.aa("Model",D.b3,v),273,A.aa("StripOffsets",D.cs,v),274,A.aa("Orientation",D.aF,1),277,A.aa("SamplesPerPixel",D.aF,1),278,A.aa("RowsPerStrip",D.cs,1),279,A.aa("StripByteCounts",D.cs,1),280,A.aa("MinSampleValue",D.aF,1),281,A.aa("MaxSampleValue",D.aF,1),282,A.aa("XResolution",D.dk,1),283,A.aa("YResolution",D.dk,1),284,A.aa("PlanarConfiguration",D.aF,1),285,A.aa("PageName",D.b3,v),286,A.aa("XPosition",D.dk,1),287,A.aa("YPosition",D.dk,1),290,A.aa("GrayResponseUnit",D.aF,1),291,A.aa("GrayResponseCurve",D.B,v),292,A.aa("T4Options",D.B,v),293,A.aa("T6Options",D.B,v),296,A.aa("ResolutionUnit",D.aF,1),297,A.aa("PageNumber",D.aF,2),300,A.aa("ColorResponseUnit",D.B,v),301,A.aa("TransferFunction",D.aF,768),305,A.aa("Software",D.b3,v),306,A.aa("DateTime",D.b3,v),315,A.aa("Artist",D.b3,v),316,A.aa("HostComputer",D.b3,v),317,A.aa("Predictor",D.aF,1),318,A.aa("WhitePoint",D.dk,2),319,A.aa("PrimaryChromaticities",D.dk,6),320,A.aa("ColorMap",D.aF,v),321,A.aa("HalftoneHints",D.aF,2),322,A.aa("TileWidth",D.cs,1),323,A.aa("TileLength",D.cs,1),324,A.aa("TileOffsets",D.cs,v),325,A.aa("TileByteCounts",D.cs,v),326,A.aa("BadFaxLines",D.B,v),327,A.aa("CleanFaxData",D.B,v),328,A.aa("ConsecutiveBadFaxLines",D.B,v),332,A.aa("InkSet",D.B,v),333,A.aa("InkNames",D.B,v),334,A.aa("NumberofInks",D.B,v),336,A.aa("DotRange",D.B,v),337,A.aa("TargetPrinter",D.b3,v),338,A.aa("ExtraSamples",D.aF,v),339,A.aa("SampleFormat",D.aF,1),340,A.aa("SMinSampleValue",D.B,v),341,A.aa("SMaxSampleValue",D.B,v),342,A.aa("TransferRange",D.B,v),343,A.aa("ClipPath",D.B,v),512,A.aa("JPEGProc",D.B,v),513,A.aa("JPEGInterchangeFormat",D.B,v),514,A.aa("JPEGInterchangeFormatLength",D.B,v),529,A.aa("YCbCrCoefficients",D.dk,3),530,A.aa("YCbCrSubSampling",D.aF,1),531,A.aa("YCbCrPositioning",D.aF,1),532,A.aa("ReferenceBlackWhite",D.dk,6),700,A.aa("ApplicationNotes",D.aF,1),18246,A.aa("Rating",D.aF,1),33421,A.aa("CFARepeatPatternDim",D.B,v),33422,A.aa("CFAPattern",D.B,v),33423,A.aa("BatteryLevel",D.B,v),33432,A.aa("Copyright",D.b3,v),33434,A.aa("ExposureTime",D.dk,1),33437,A.aa("FNumber",D.dk,v),33723,A.aa("IPTC-NAA",D.cs,1),34665,A.aa("ExifOffset",D.B,v),34675,A.aa("InterColorProfile",D.B,v),34850,A.aa("ExposureProgram",D.aF,1),34852,A.aa("SpectralSensitivity",D.b3,v),34853,A.aa("GPSOffset",D.B,v),34855,A.aa(u,D.cs,1),34856,A.aa("OECF",D.B,v),34864,A.aa("SensitivityType",D.aF,1),34866,A.aa("RecommendedExposureIndex",D.cs,1),34867,A.aa(u,D.cs,1),36864,A.aa("ExifVersion",D.lu,v),36867,A.aa("DateTimeOriginal",D.b3,v),36868,A.aa("DateTimeDigitized",D.b3,v),36880,A.aa("OffsetTime",D.b3,v),36881,A.aa("OffsetTimeOriginal",D.b3,v),36882,A.aa("OffsetTimeDigitized",D.b3,v),37121,A.aa("ComponentsConfiguration",D.lu,v),37122,A.aa("CompressedBitsPerPixel",D.B,v),37377,A.aa("ShutterSpeedValue",D.B,v),37378,A.aa("ApertureValue",D.B,v),37379,A.aa("BrightnessValue",D.B,v),37380,A.aa("ExposureBiasValue",D.B,v),37381,A.aa("MaxApertureValue",D.B,v),37382,A.aa("SubjectDistance",D.B,v),37383,A.aa("MeteringMode",D.B,v),37384,A.aa("LightSource",D.B,v),37385,A.aa("Flash",D.B,v),37386,A.aa("FocalLength",D.B,v),37396,A.aa("SubjectArea",D.B,v),37500,A.aa("MakerNote",D.lu,v),37510,A.aa("UserComment",D.lu,v),37520,A.aa("SubSecTime",D.B,v),37521,A.aa("SubSecTimeOriginal",D.B,v),37522,A.aa("SubSecTimeDigitized",D.B,v),40091,A.aa("XPTitle",D.B,v),40092,A.aa("XPComment",D.B,v),40093,A.aa("XPAuthor",D.B,v),40094,A.aa("XPKeywords",D.B,v),40095,A.aa("XPSubject",D.B,v),40960,A.aa("FlashPixVersion",D.B,v),40961,A.aa("ColorSpace",D.aF,1),40962,A.aa("ExifImageWidth",D.aF,1),40963,A.aa("ExifImageLength",D.aF,1),40964,A.aa("RelatedSoundFile",D.B,v),40965,A.aa("InteroperabilityOffset",D.B,v),41483,A.aa("FlashEnergy",D.B,v),41484,A.aa("SpatialFrequencyResponse",D.B,v),41486,A.aa("FocalPlaneXResolution",D.B,v),41487,A.aa("FocalPlaneYResolution",D.B,v),41488,A.aa("FocalPlaneResolutionUnit",D.B,v),41492,A.aa("SubjectLocation",D.B,v),41493,A.aa("ExposureIndex",D.B,v),41495,A.aa("SensingMethod",D.B,v),41728,A.aa("FileSource",D.B,v),41729,A.aa("SceneType",D.B,v),41730,A.aa("CVAPattern",D.B,v),41985,A.aa("CustomRendered",D.B,v),41986,A.aa("ExposureMode",D.B,v),41987,A.aa("WhiteBalance",D.B,v),41988,A.aa("DigitalZoomRatio",D.B,v),41989,A.aa("FocalLengthIn35mmFilm",D.B,v),41990,A.aa("SceneCaptureType",D.B,v),41991,A.aa("GainControl",D.B,v),41992,A.aa("Contrast",D.B,v),41993,A.aa("Saturation",D.B,v),41994,A.aa("Sharpness",D.B,v),41995,A.aa("DeviceSettingDescription",D.B,v),41996,A.aa("SubjectDistanceRange",D.B,v),42016,A.aa("ImageUniqueID",D.B,v),42032,A.aa("CameraOwnerName",D.b3,v),42033,A.aa("BodySerialNumber",D.b3,v),42034,A.aa("LensSpecification",D.B,v),42035,A.aa("LensMake",D.b3,v),42036,A.aa("LensModel",D.b3,v),42037,A.aa("LensSerialNumber",D.b3,v),42240,A.aa("Gamma",D.dk,1),50341,A.aa("PrintIM",D.B,v),59932,A.aa("Padding",D.B,v),59933,A.aa("OffsetSchema",D.B,v),65e3,A.aa("OwnerName",D.b3,v),65001,A.aa("SerialNumber",D.b3,v)],y.S,B.a9("Z_"))})
x($,"bRv","bg6",()=>B.az2(1))
x($,"bRw","btA",()=>A.bDI(C.fv.gaH($.bg6())))
x($,"bPz","bfN",()=>B.bc(4096,null,!1,B.a9("f?")))
w($,"bTT","buV",()=>D.R9.gaPB())})()};
(a=>{a["tHvmpGAEguuuidDD5jRvIiTBUws="]=a.current})($__dart_deferred_initializers__);