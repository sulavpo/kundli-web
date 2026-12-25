((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,A={aLP:function aLP(d){this.a=d},aGh:function aGh(){},aTn:function aTn(d){this.a=d},
bgp(d,e,f,g,h,i){var x=A.b_7(),w=A.b_7(),v=A.b_7(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.ajD(d,h,x,w,v,u,t,s)
x.avi(g,e,f,i)
x.aoC(C.jd)
return x},
b33(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
b_7(){return new A.aLe()},
bnM(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bnN(r,s)
v&2&&B.u(d)
d[t]=r}},
bnN(d,e){var x,w=0
do{x=A.j5(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.j5(w,1)},
b7O(d){return d<256?$.b0Z()[d]:$.b0Z()[256+A.j5(d,7)]},
b_j(d,e,f,g,h){return new A.aRh(d,e,f,g,h)},
j5(d,e){if(d>=0)return D.d.Bn(d,e)
else return D.d.Bn(d,e)+D.d.ks(2,(~e>>>0)+65536&65535)},
BC:function BC(d,e){this.a=d
this.b=e},
ajD:function ajD(d,e,f,g,h,i,j,k){var _=this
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
_.a7=_.a9=_.Y=_.S=_.u=_.b9=_.bi=_.y2=_.y1=_.xr=$},
kP:function kP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aLe:function aLe(){this.c=this.b=this.a=$},
aRh:function aRh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a4G:function a4G(){},
S6:function S6(d,e){this.a=d
this.b=e},
aYJ(d,e,f,g){var x,w,v,u,t=new A.apd(e)
if(g==null)g=0
B.dI(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.p.b(d)?d:new Uint8Array(B.cn(d))
u=J.h8(D.u.gaF(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
apd:function apd(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
ape:function ape(){},
bjI(d,e){var x=e==null?32768:e
return new A.aub(new Uint8Array(x),d)},
aub:function aub(d,e){this.b=0
this.c=d
this.a=e},
auc:function auc(){},
a7o:function a7o(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dL:function dL(d){this.a=-1
this.b=d},
mh:function mh(d,e){this.a=d
this.b=e},
xN:function xN(d){this.a=d},
bfH(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.xO(x)},
xO:function xO(d){this.a=d},
xP:function xP(d){this.a=d},
xQ:function xQ(d){this.a=d},
xR:function xR(d){this.a=d},
xS:function xS(d){this.a=d},
xU:function xU(d,e){this.a=d
this.b=e},
xV:function xV(d){this.a=d},
xW:function xW(d,e){this.a=d
this.b=e},
xX:function xX(d){this.a=d},
xY:function xY(d,e){this.a=d
this.b=e},
tC:function tC(d){this.a=d},
aiJ:function aiJ(d){this.a=d},
SB:function SB(d){this.a=d},
CX(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=C.Gm.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+D.d.bA(B.bl(d),1)
case 7:return d*10922+D.d.bA(B.bl(d),1)
case 8:return d*715827882+D.d.bA(B.bl(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return D.d.bA(B.bl(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+D.d.bA(B.bl(d),1)
case 7:return d*2184+D.d.bA(B.bl(d),1)
case 8:return d*143165576+D.d.bA(B.bl(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return D.d.bA(B.bl(d),6)
case 2:return D.d.bA(B.bl(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return D.d.bA(B.bl(d),1)
case 7:return d*128+D.d.bA(B.bl(d),1)
case 8:return d*8421504+D.d.bA(B.bl(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return D.d.bA(B.bl(d),14)
case 2:return D.d.bA(B.bl(d),12)
case 3:return D.d.bA(B.bl(d),8)
case 4:return d
case 5:return d*65537
case 6:return D.d.bA(B.bl(d),9)
case 7:return D.d.bA(B.bl(d),1)
case 8:return d*32768+D.d.bA(B.bl(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return D.d.bA(B.bl(d),30)
case 2:return D.d.bA(B.bl(d),28)
case 3:return D.d.bA(B.bl(d),24)
case 4:return D.d.bA(B.bl(d),16)
case 5:return d
case 6:return D.d.bA(B.bl(d),25)
case 7:return D.d.bA(B.bl(d),17)
case 8:return D.d.bA(B.bl(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:D.d.bA(B.bl(d),5)
case 2:return d<=0?0:D.d.bA(B.bl(d),3)
case 3:return d<=0?0:d*2+D.d.bA(B.bl(d),6)
case 4:return d<=0?0:d*516+D.d.bA(B.bl(d),5)
case 5:return d<=0?0:d*33818640+D.d.bA(B.bl(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+D.d.bA(B.bl(d),6)
case 8:return d<0?d*16777216:d*16909320+D.d.bA(B.bl(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:D.d.bA(B.bl(d),13)
case 2:return d<=0?0:D.d.bA(B.bl(d),11)
case 3:return d<=0?0:D.d.bA(B.bl(d),7)
case 4:return d<=0?0:d*2+D.d.bA(B.bl(d),14)
case 5:return d<=0?0:d*131076+D.d.bA(B.bl(d),13)
case 6:return D.d.bA(B.bl(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+D.d.bA(B.bl(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:D.d.bA(B.bl(d),29)
case 2:return d<=0?0:D.d.bA(B.bl(d),27)
case 3:return d<=0?0:D.d.bA(B.bl(d),23)
case 4:return d<=0?0:D.d.bA(B.bl(d),15)
case 5:return d<=0?0:d*2+D.d.bA(B.bl(d),30)
case 6:return D.d.bA(B.bl(d),24)
case 7:return D.d.bA(B.bl(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return D.b.R(D.b.a5(d,0,1)*3)
case 2:return D.b.R(D.b.a5(d,0,1)*15)
case 3:return D.b.R(D.b.a5(d,0,1)*255)
case 4:return D.b.R(D.b.a5(d,0,1)*65535)
case 5:return D.b.R(D.b.a5(d,0,1)*4294967295)
case 6:return D.b.R(d<0?D.b.a5(d,-1,1)*128:D.b.a5(d,-1,1)*127)
case 7:return D.b.R(d<0?D.b.a5(d,-1,1)*32768:D.b.a5(d,-1,1)*32767)
case 8:return D.b.R(d<0?D.b.a5(d,-1,1)*2147483648:D.b.a5(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
hD:function hD(d,e){this.a=d
this.b=e},
FB:function FB(d,e){this.a=d
this.b=e},
Vx(d){var x,w=new A.Fj(B.o(y.N,y.P))
w.alo(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.cn(x))
return w},
Fj:function Fj(d){this.b=null
this.a=d},
a6(d,e,f){return new A.Vy(d,e)},
Vy:function Vy(d,e){this.a=d
this.b=e},
un:function un(d){this.a=d},
aoK:function aoK(d){this.a=d},
b4_(d){var x=new A.nZ(B.o(y.S,y.r),new A.un(B.o(y.N,y.P)))
x.aFX(d)
return x},
nZ:function nZ(d,e){this.a=d
this.b=e},
aoL:function aoL(d){this.a=d},
aoM:function aoM(d){this.a=d},
qf:function qf(d,e){this.a=d
this.b=e},
yP:function yP(){},
QN(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gcw()
if(k==null||k===d)return e.gbQ()
x=D.b.R(e.gbQ())
w=k.gcI()
v=k.I9(x)/w
u=k.b
t=u>=3
s=t?k.I2(x)/w:v
r=t?k.HY(x)/w:v
q=u>=4?k.tx(x)/w:1
p=new A.aWk(d,d.gcI(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.d(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
aWk:function aWk(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aYB(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.hF(null,null,null,d,k,h,g,0)
x.gdj().push(x)
x.ZH(n,i,e,f,j,l,m,C.c4,!1)
return x},
WE(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.Vx(w)
w=new A.hF(x,x,w,x,d.r,d.w,d.y,d.z)
w.alr(d,e,f,g)
return w},
li(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.ld(f)
x=d.e
x=x==null?w:A.Vx(x)
v=new A.hF(v,w,x,w,d.r,d.w,d.y,d.z)
v.alp(d,e,f)
return v},
aYD(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&D.d.ks(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
b43(d,e,f){var x,w=d.ju(0,0)
for(x=e.a,x=x.gT(x);x.q();){A.ba6(w,f,null,null,x.gN())
w.q()}},
bio(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gcw()
if(!(f instanceof A.o_)||!(e instanceof A.o_)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.aYB(g,g,C.c4,0,C.ks,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.X
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.u(t)
t[s]=s}r=e.c
q=A.aYB(g,g,C.c4,0,C.ks,1,g,0,r,g,x,!1)
A.b43(w,q,a2)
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
v&2&&B.u(n)
n[l]=u
n[l+1]=p[j+1]
n[l+2]=p[j+2]
n[l+3]=p[j+3]}return!0}for(v=n.$flags|0,s=0,l=0;s<m;++s){k=o[s]
if(k>=x)return!1
j=k*r
for(i=0;i<r;++i,l=h){h=l+1
u=p[j+i]
v&2&&B.u(n)
n[l]=u}}return!0},
an1:function an1(d,e){this.a=d
this.b=e},
hF:function hF(d,e,f,g,h,i,j,k){var _=this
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
ap4:function ap4(d,e){this.a=d
this.b=e},
ap3:function ap3(){},
hl:function hl(){},
G_:function G_(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
G0:function G0(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
G1:function G1(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
G2:function G2(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
G3:function G3(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
G4:function G4(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
yR:function yR(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
yS:function yS(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
yT:function yT(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
G5:function G5(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
yU:function yU(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
o_:function o_(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Gi:function Gi(d,e){this.a=d
this.b=e},
b5t(d){return new A.v7(-1,0,-d.c,d)},
v7:function v7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b5u(d){return new A.v8(-1,0,-d.c,d)},
v8:function v8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b5v(d){return new A.v9(-1,0,-d.c,d)},
v9:function v9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b5w(d){return new A.va(-1,0,-d.c,d)},
va:function va(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b5x(d){return new A.vb(-1,0,-d.c,d)},
vb:function vb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b5y(d){return new A.vc(-1,0,-d.c,d)},
vc:function vc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
avB(d){return new A.vd(-1,0,0,-1,0,d)},
vd:function vd(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b5z(d){return new A.ve(-1,0,-d.c,d)},
ve:function ve(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
avC(d){return new A.vf(-1,0,0,-2,0,d)},
vf:function vf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b5A(d){return new A.vg(-1,0,-d.c,d)},
vg:function vg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
avD(d){return new A.vh(-1,0,0,-(d.c<<2>>>0),d)},
vh:function vh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b5B(d){return new A.vi(-1,0,-d.c,d)},
vi:function vi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
es:function es(){},
ba3(d,e){var x
if(e===C.dc)x=A.ni(d)>0
else x=d.gcd()===C.c4&&!d.gzA()
return x},
b0p(d,e){return e>=5&&e<=8?d.gbd():d.gcJ()},
b0o(d,e){return e>=5&&e<=8?d.gcJ():d.gbd()},
bun(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.ba3(d,f))return!1
x=d.wk()
w=A.ni(d)
v=new A.aNj(x,w,A.b0p(d,o),A.b0o(d,o))
v.alL(d,o)
u=e.wk()
t=e.a.gic()
if(f===C.dc){if(A.ni(e)!==w)return!1
A.brg(v,u,t,g,h,i,j,m,n)
return!0}if(e.gcd()!==C.c4||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.bre(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.brb(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.brd(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
brg(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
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
x&2&&B.u(e)
e[p]=r}}}},
bre(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=D.b.R(w)
h[x]=w-v
u=d.f
u===$&&B.a()
j[x]=v*u
i[x]=D.d.a5(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=D.b.R(r)
p=D.d.a5(q+1,0,k)
o=d.e
o===$&&B.a()
n=d.r
n===$&&B.a()
A.bqN(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
bqN(d,e,f,g,h,i,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=g.$flags|0,w=(i&1)===0,v=0;v<a0;++v){u=a1[v]
t=e+u
s=a2[v]
r=e+s
q=f+u
p=f+s
o=a3[v]
if(w){A.bsa(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=D.b.R(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.u(g)
g[h]=u}}},
aTy(d,e,f,g,h,i){return D.b.R(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bsa(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bp7(d,e,f,g,h,i,j,k,l,m)
return}x=A.aTy(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.u(k)
k[l]=x
if(m===4){k[l+1]=A.aTy(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.aTy(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bp7(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.aTy(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
x&2&&B.u(a3)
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
v=D.b.R(n+(t*(d[e+w]-n)+s*(d[f+w]-n)+r*(d[g+w]-n)+q*(d[a0+w]-n))/h)
x&2&&B.u(a3)
a3[a4+w]=v}}x=D.b.R(h)
a3.$flags&2&&B.u(a3)
a3[a4+m]=x},
brb(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=D.b.R(x*b1)
v=x+1
u=D.b.R(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}if((a1&1)===0){A.brc(a4,a5,a6,a7,a8,a9,b0,b2,a2,a3)
return}t=new Int32Array(a1)
for(s=a5.$flags|0,r=a4.a,q=a7*a1,p=0;p<b0;p=n){o=D.b.R(p*b2)
n=p+1
m=D.b.R(n*b2)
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
A.brD(r,g+h*f+w*e,i,e,a1,t)}d=k*i
for(j=0;j<a1;++j,l=a0){a0=l+1
i=D.d.dX(t[j],d)
s&2&&B.u(a5)
a5[l]=i}}}},
brc(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0.a,d=a0.f
d===$&&B.a()
x=a0.b
w=a0.r
w===$&&B.a()
v=x===4
u=new A.agh()
for(t=a1.$flags|0,s=a3*x,r=0;r<a6;r=p){q=D.b.R(r*a7)
p=r+1
o=D.b.R(p*a7)
if(o===q)++o
n=(a4+r)*a2+s
for(m=o-q,l=q*w,k=0;k<a5;++k,n=f){j=a9[k]
i=a8[k]
h=j-i
j=a0.e
j===$&&B.a()
g=m*h
u.agZ(e,j+l+i*d,d,w,h,m,x)
f=n+1
if(u.w){j=u.e
i=u.d
j=D.d.dX(j,i)
t&2&&B.u(a1)
a1[n]=j
if(v){n=f+1
a1[f]=D.d.dX(u.f,i)
f=n+1
a1[n]=D.d.dX(u.r,i)
n=f}else n=f}else{j=D.d.dX(u.a,g)
t&2&&B.u(a1)
a1[n]=j
if(v){n=f+1
a1[f]=D.d.dX(u.b,g)
f=n+1
a1[n]=D.d.dX(u.c,g)
n=f}else n=f}f=n+1
j=D.d.dX(u.d,g)
t&2&&B.u(a1)
a1[n]=j}}},
brD(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&B.u(i)
i[v]=u+t}},
brd(c7,c8,c9,d0,d1,d2,d3,d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=c7.b,c2=c7.a,c3=d2*4,c4=new Int32Array(c3),c5=new Uint8Array(c3),c6=new Float64Array(d2)
for(c3=c7.f,x=c7.c,w=0;w<d2;++w){v=w*d4
u=D.b.R(v)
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
g=D.b.R(h)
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
if(!a9){b1=A.bpC(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=D.d.ks(1,b0)
a6=A.bag(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&D.d.ks(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:D.b.R(b7)
c3&2&&B.u(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.CR(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.CR(f,m[0],m[1],m[2],m[3])
b9=a0+1
if(b7<0)q=0
else q=b7>255?255:D.b.R(b7)
c3&2&&B.u(c8)
c8[a0]=q}if(k){b9=a0+1
if(b1<0)q=0
else q=b1>255?255:D.b.R(b1)
c3&2&&B.u(c8)
c8[a0]=q
a0=b9}}}},
bpC(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.u(i)
i[w]=v}return A.CR(h,A.CR(g,i[0],i[1],i[2],i[3]),A.CR(g,i[4],i[5],i[6],i[7]),A.CR(g,i[8],i[9],i[10],i[11]),A.CR(g,i[12],i[13],i[14],i[15]))},
CR(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aNj:function aNj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
agh:function agh(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bp4(d){var x=d.gmW().h(0,"ifd0").giQ()
if(x==null)x=1
return new B.N(A.b0p(d,x),A.b0o(d,x))},
brf(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.btV(a4),a1=A.bp4(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=D.b.aM(b1*(a3/a2))}if(b1==null||b1<=0)b1=D.b.aM(a6*(a2/a3))
for(a0=a4.gdj(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.q)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.Fj(B.o(w,v)):o).a
if(!o.al(d))o.m(0,d,new A.nZ(B.o(u,t),new A.un(B.o(w,v))))
o=o.h(0,d).a.h(0,274)
n=o==null?e:o.R(0)
if(n==null)n=1
o=n>=5
m=o&&n<=8
l=p.a
if(m){m=l==null?e:l.b
k=m==null?0:m}else{m=l==null?e:l.a
k=m==null?0:m}if(o&&n<=8){o=l==null?e:l.a
j=o==null?0:o}else{o=l==null?e:l.b
j=o==null?0:o}i=Math.max(1,D.b.aM(b1*k/a2))
h=Math.max(1,D.b.aM(a6*j/a3))
g=p.x
f=A.ba7((g===$?p.x=B.b([],s):g).length>1?A.li(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.nM(f)
if(o)r=f}r.toString
return r},
ba7(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.h(A.b40("Invalid size"))
if(A.btr(f9))return A.brf(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gzA())f8.a=C.dc
w=1
if(f9.gmW().h(0,f7).a.al(274)&&f9.gmW().h(0,f7).giQ()!==1){v=f9.gmW().h(0,f7).giQ()
v.toString
if(v>=2&&v<=8&&D.c.eN(f9.gdj(),new A.aVk(f8)))w=v
else f9=A.ba_(f9)}u=A.b0p(f9,w)
t=A.b0o(f9,w)
if(g1==null||g1<=0){g5.toString
g1=D.b.aM(g5*(t/u))}if(x||g5<=0)g5=D.b.aM(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.li(f9,!1,!1):A.ba_(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=D.d.dX(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=D.d.dX(p*t,g1)
o=f9.gdj().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.b([],v):k)[l]
i=A.WE(j,g1,!0,g5)
h=m==null
if(!h)m.nM(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.bun(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===C.V0){d=j.eo(0,0)
a0=j.gnd()===2||j.gnd()===4
for(p=0;p<g1;p=a2){a1=D.b.R(p*f)
a2=p+1
a3=D.b.R(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=D.b.R(r*e)
a5=r+1
a6=D.b.R(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cn(b9,a7,d)
c0=d.ga3()
c1=d.gao()
c2=d.gam()
c3=d.gav()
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
if(h!=null)h.hE(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.hE(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===C.dc){h=j.a
if((h==null?f6:h.gcw())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:D.b.R(g.ju(h,c4).gbQ())
if(h==null)h=0
g=i.a
if(g!=null)g.ke(r,p,h)}}else{d=j.eo(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cn(h,a7,d)
h=d.ga3()
g=d.gao()
c5=d.gam()
c6=d.gav()
c7=i.a
if(c7!=null)c7.hE(r,p,h,g,c5,c6)}}}}else if(h===C.V_){c8=j.eo(0,0)
c9=j.eo(0,0)
d0=j.eo(0,0)
d1=j.eo(0,0)
h=j.a
g=h==null
c5=g?f6:h.a
d2=(c5==null?0:c5)-1
h=g?f6:h.b
d3=(h==null?0:h)-1
for(p=0;p<g1;++p){d4=p*f
d5=D.b.R(d4)
d6=d4-d5
d7=D.d.a5(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=D.b.R(d8)
e0=d8-d9
e1=D.d.a5(d9+1,0,d2)
h=j.a
if(h!=null)h.cn(d9,d5,c8)
h=j.a
if(h!=null)h.cn(d9,d7,c9)
h=j.a
if(h!=null)h.cn(e1,d5,d0)
h=j.a
if(h!=null)h.cn(e1,d7,d1)
e2=c8.gav()
e3=d0.gav()
e4=c9.gav()
e5=d1.gav()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.QH(c8.ga3(),d0.ga3(),c9.ga3(),d1.ga3(),e2,e3,e4,e5,e0,d6,e6)
g=A.QH(c8.gao(),d0.gao(),c9.gao(),d1.gao(),e2,e3,e4,e5,e0,d6,e6)
c5=A.QH(c8.gam(),d0.gam(),c9.gam(),d1.gam(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.hE(r,p,h,g,c5,e6)
continue}h=c8.ga3()
g=d0.ga3()
c5=c9.ga3()
c6=d1.ga3()
c7=c8.gao()
e7=d0.gao()
e8=c9.gao()
e9=d1.gao()
f0=c8.gam()
f1=d0.gam()
f2=c9.gam()
f3=d1.gam()
f4=i.a
if(f4!=null)f4.hE(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.wO(r,p,j.SU(r*e,f5,f8.a))}}if(w!==1)m.gmW().h(0,f7).siQ(f6)
m.toString
return m},
aVk:function aVk(d){this.a=d},
bsZ(d,e){switch(e.a){case 0:A.aVB(d)
break
case 1:A.bao(d)
break
case 2:A.bt1(d)
break}return d},
bao(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdj().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=D.d.bp(q,2)
if(!s){o=J.cY(t.gaF(t))
if(o==null){t=u.a
t=t==null?d:t.gaF(t)
if(t==null)t=D.u.gaF(new Uint8Array(0))
o=J.cY(t)}n=u.a.gic()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
D.u.cF(m,0,n,o,j)
D.u.cF(o,j,j+n,o,i)
D.u.f5(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gcw())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cn(h,k,d)
if(g==null)g=new A.es()
t=u.a
f=t==null?d:t.cn(h,l,d)
if(f==null)f=new A.es()
e=g.gbQ()
g.sbQ(f.gbQ())
f.sbQ(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cn(h,k,d)
if(g==null)g=new A.es()
t=u.a
f=t==null?d:t.cn(h,l,d)
if(f==null)f=new A.es()
e=g.ga3()
g.sa3(f.ga3())
f.sa3(e)
e=g.gao()
g.sao(f.gao())
f.sao(e)
e=g.gam()
g.sam(f.gam())
f.sam(e)
e=g.gav()
g.sav(f.gav())
f.sav(e)}}return a1},
aVB(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdj().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=D.d.bp(r,2)
o=A.ni(u)
if(o>0){t=u.a
n=t==null?e:J.cY(t.gaF(t))
if(n==null){t=u.a
t=t==null?e:t.gaF(t)
if(t==null)t=D.u.gaF(new Uint8Array(0))
n=J.cY(t)}m=u.a.gic()
for(l=0;l<q;++l)A.bb0(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gcw())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cn(i,l,e)
if(h==null)h=new A.es()
t=u.a
g=t==null?e:t.cn(j,l,e)
if(g==null)g=new A.es()
f=h.gbQ()
h.sbQ(g.gbQ())
g.sbQ(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cn(i,l,e)
if(h==null)h=new A.es()
t=u.a
g=t==null?e:t.cn(j,l,e)
if(g==null)g=new A.es()
f=h.ga3()
h.sa3(g.ga3())
g.sa3(f)
f=h.gao()
h.sao(g.gao())
g.sao(f)
f=h.gam()
h.sam(g.gam())
g.sam(f)
f=h.gav()
h.sav(g.gav())
g.sav(f)}}return a0},
bt1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdj().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.ni(u)
if(p>0){t=u.a
t=t==null?f:J.cY(t.gaF(t))
if(t==null){t=u.a
t=t==null?f:t.gaF(t)
if(t==null)t=D.u.gaF(new Uint8Array(0))
t=J.cY(t)}A.bb0(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gcw())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?D.d.bp(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cn(j,m,f)
if(i==null)i=new A.es()
t=u.a
h=t==null?f:t.cn(k,o,f)
if(h==null)h=new A.es()
g=i.gbQ()
i.sbQ(h.gbQ())
h.sbQ(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?D.d.bp(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cn(j,m,f)
if(i==null)i=new A.es()
t=u.a
h=t==null?f:t.cn(k,o,f)
if(h==null)h=new A.es()
g=i.ga3()
i.sa3(h.ga3())
h.sa3(g)
g=i.gao()
i.sao(h.gao())
h.sao(g)
g=i.gam()
i.sam(h.gam())
h.sam(g)
g=i.gav()
i.sav(h.gav())
h.sav(g)}}}return d},
amm:function amm(d,e){this.a=d
this.b=e},
btr(d){return D.c.ei(d.gdj(),new A.aVG(d))},
btV(d){return D.c.k0(d.gdj(),new A.aVW())},
aVG:function aVG(d){this.a=d},
aVW:function aVW(){},
bvk(d){var x,w,v,u,t,s,r
for(x=d.gdj(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.q)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gcw())!=null?t.aFV(!0,t.gnd()):A.li(t,!0,!1)
s=v==null
if(!s)v.nM(r)
if(s)v=r}v.toString
return v},
bvl(d){return D.c.ei(d.gdj(),new A.aWY())?A.bvk(d):d},
aWY:function aWY(){},
b40(d){return new A.WI(d)},
WI:function WI(d){this.a=d},
bk5(d){return new A.qN(d,null)},
bo3(){var x,w,v=J.kp(4,y.W)
for(x=y.c,w=0;w<4;++w)v[w]=new B.br(null,x)
return new A.a9r(v)},
afA(d){var x=0,w=B.I(y.p),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$afA=B.J(function(e,f){if(e===1)return B.F(f,w)
for(;;)switch(x){case 0:j=B.b([],y.w)
i=A.bjY(!0,null,C.k6H,!1,!1,C.GK)
u=d.length,t=y.o,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a3(B.az("RenderBox was not laid out: "+B.r(r).k(0)+"#"+B.bv(r)))
x=6
return B.B(q.AG(new B.v(0,0,0+p.a,0+p.b),3),$async$afA)
case 6:o=f
x=7
return B.B(o.nn(D.p5),$async$afA)
case 7:n=f
n.toString
p=J.cY(D.aO.gaF(n))
q=o.c
m=o.d
l=new A.hF(null,null,null,null,0,C.ks,0,0)
l.alq(null,D.u.gaF(p),p.byteOffset,null,C.c4,0,0,C.ks,m,null,0,4,null,null,C.c4,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.auP(C.k6G,C.k6b,C.SD,null,!1,null)
p=new A.ZK(k,new A.aWi(new A.axa(l,null,m,q,C.GG,new B.yx(p))))
q=k.a
p.c=A.bk3(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.q)(d),++s
x=3
break
case 5:v=new A.ak4(i,j).kS()
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$afA,w)},
btT(d,e,f){var x=null,w=e.dH($.Dj(),y.Q),v=new A.aVU(),u=y.D
return B.b([v.$2(x,B.aXD(!0,d)),v.$2(f.gRK(),B.aR(B.b([B.aV(B.cp(new B.Ho(d,w,!0,x),x,x),1),D.X,new B.zP(d,x)],u),D.r,D.j,D.k)),v.$2(f.gRL(),new B.HO(d,x)),v.$2(f.gadv(),new A.a6t(d,x))],u)},
qN:function qN(d,e){this.d=d
this.a=e},
a9r:function a9r(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
aNO:function aNO(d){this.a=d},
aNP:function aNP(d){this.a=d},
aNQ:function aNQ(d,e){this.a=d
this.b=e},
aWi:function aWi(d){this.a=d},
aVU:function aVU(){},
aVV:function aVV(d,e){this.a=d
this.b=e},
a6t:function a6t(d,e){this.c=d
this.a=e},
aJ7:function aJ7(d){this.a=d},
a_2:function a_2(){},
bjY(d,e,f,g,h,i){var x=new A.ava(B.aE(y.M),B.aE(y.u))
x.alz(!0,e,f,!1,!1,i)
return x},
avg:function avg(d,e){this.a=d
this.b=e},
ava:function ava(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
avc:function avc(d){this.a=d},
avb:function avb(){},
avd:function avd(d,e){this.a=d
this.b=e},
a_0(d,e){var x=B.b([],e.i("p<0>"))
if(d!=null)D.c.P(x,d)
return new A.jG(x,e.i("jG<0>"))},
b5n(d){var x=B.a0(d).i("Z<1,e4>")
x=B.Q(new B.Z(d,new A.av5(),x),x.i("ar.E"))
return A.a_0(x,y.z)},
aZa(d){var x=B.a0(d).i("Z<1,f8>")
x=B.Q(new B.Z(d,new A.av4(),x),x.i("ar.E"))
return A.a_0(x,y.ac)},
jG:function jG(d,e){this.a=d
this.$ti=e},
av5:function av5(){},
av4:function av4(){},
RA:function RA(){},
bU:function bU(){},
v5:function v5(d){this.a=d},
a_4:function a_4(){},
HQ(d,e){var x=B.o(y.N,e)
if(d!=null)x.P(0,d)
return new A.ce(x,e.i("ce<0>"))},
v6(d,e){return new A.ce(d,e.i("ce<0>"))},
av6(d){var x=y.z
return A.v6(d.t5(0,new A.av7(),y.N,x),x)},
ce:function ce(d,e){this.a=d
this.$ti=e},
av7:function av7(){},
av8:function av8(){},
av9:function av9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b5o(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.o(y.N,y.K):h
return new A.HR(x,g,f,d,w)},
HR:function HR(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
e4:function e4(d,e){this.a=d
this.b=e},
dH:function dH(d){this.a=d},
bk1(d){var x,w,v=D.b.ar(d,5)
if(D.e.t(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=D.e.aj(v,0,(w==="."?x-1:x)+1)}return v},
b5r(d,e){var x,w,v,u
if(B.ik(e)){if(e>=0){$.b0O()
x=e<4096}else x=!1
if(x){x=$.b0O()
w=x[e]
if(w==null){w=D.d.k(e)
x[e]=w
x=w}else x=w
d.cV(new B.c9(x))}else d.cV(new B.c9(D.d.k(e)))
return}if(e===0){d.cV(new B.c9(D.b.gmb(e)?"-0":"0"))
return}v=$.aZb.h(0,e)
if(v!=null){d.cV(new B.c9(v))
return}u=A.bk1(e)
if($.aZb.a<65536)$.aZb.m(0,e,u)
d.cV(new B.c9(u))},
f8:function f8(d){this.a=d},
iM:function iM(d){this.a=d},
avl:function avl(d,e){this.a=d
this.b=e},
a_9:function a_9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dT:function dT(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.pG$=h
_.pH$=i
_.pI$=j
_.pJ$=k
_.$ti=l},
a9q:function a9q(){},
zM:function zM(d){this.a=d
this.b=0},
avj:function avj(d,e){this.a=d
this.b=e},
qO:function qO(d,e,f){this.a=d
this.b=e
this.c=f},
a_3:function a_3(d,e){this.a=d
this.b=e},
ky:function ky(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
avp:function avp(d,e){this.a=d
this.b=e},
a_a:function a_a(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.pG$=g
_.pH$=h
_.pI$=i
_.pJ$=j},
avo:function avo(){},
avm:function avm(){},
avn:function avn(){},
a9s:function a9s(){},
a_5:function a_5(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.pG$=j
_.pH$=k
_.pI$=l
_.pJ$=m},
avk:function avk(d,e){this.a=d
this.b=e},
C8:function C8(d){this.a=d},
a_6:function a_6(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a_1:function a_1(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.pG$=k
_.pH$=l
_.pI$=m
_.pJ$=n},
ave:function ave(){},
bk_(d,e,f,g,h,i){var x,w,v,u,t=A.b5p(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",C.GI)
s.m(0,"/Name",new A.dH("/I"+t.a))
s.m(0,"/ColorSpace",C.GH)
s.m(0,"/SMask",new A.e4(A.bk0(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.cV(w)
return t},
b5q(d,e){var x=e.a5j(C.c4,!0,4).wk(),w=e.gcJ()
return A.bk_(d,!0,e.gbd(),x,C.GG,w)},
bk0(d,e,f,g,h){var x,w,v,u=A.b5p(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",C.GI)
t.m(0,"/Name",new A.dH("/I"+u.a))
t.m(0,"/ColorSpace",C.k6x)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.cV(w)
return u},
b5p(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.o(y.N,v)
u.m(0,"/Type",new A.dH("/XObject"))
v=A.v6(u,v)
u=d.b++
x=d.e
x===$&&B.a()
x=new A.HS(e,f,g,new A.zM(w),!0,d,u,0,v,x,B.b([],y.s),null,null,0)
d.c.E(0,x)
x.alA(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.f8(e))
v.m(0,"/Height",new A.f8(f))
return x},
avf:function avf(d,e){this.a=d
this.b=e},
HS:function HS(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.pG$=n
_.pH$=o
_.pI$=p
_.pJ$=q},
a_7:function a_7(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.pG$=i
_.pH$=j
_.pI$=k
_.pJ$=l},
eP:function eP(){},
bk2(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.o(y.N,v)
if(f!=null)u.m(0,"/Type",new A.dH(f))
v=A.v6(u,v)
u=d.b++
x=d.e
x===$&&B.a()
x=new A.zL(new A.zM(w),e,d,u,0,v,x,B.b([],y.s),null,null,0)
d.c.E(0,x)
return x},
zL:function zL(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.pG$=k
_.pH$=l
_.pI$=m
_.pJ$=n},
bk3(d,e,f){var x,w,v=B.b([],y.Y),u=B.b([],y.R),t=y.N,s=y.K
s=A.v6(B.aq(["/Type",C.k6s],t,s),s)
x=d.b++
w=d.e
w===$&&B.a()
w=new A.HT(f,v,u,B.o(y.M,y.k),!1,!1,B.o(t,y.u),B.o(t,y.b0),B.o(t,y.cC),B.o(t,y.aY),!1,d,x,0,s,w,B.b([],y.s),null,null,0)
d.c.E(0,w)
v=d.d
v===$&&B.a()
v.cx.cx.push(w)
return w},
avh:function avh(d,e){this.a=d
this.b=e},
HT:function HT(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aPM$=h
_.aPN$=i
_.aIe$=j
_.aIf$=k
_.aIg$=l
_.a6X$=m
_.Pr$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.pG$=t
_.pH$=u
_.pI$=v
_.pJ$=w},
avi:function avi(){},
NB:function NB(){},
a_8:function a_8(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.pG$=j
_.pH$=k
_.pI$=l
_.pJ$=m},
zN:function zN(){},
HU:function HU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fv:function fv(d,e){this.a=d
this.b=e},
aZc:function aZc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
HV:function HV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ahk:function ahk(d,e){this.a=d
this.b=e},
ak4:function ak4(d,e){this.a=d
this.c=e
this.d=!1},
hu:function hu(d,e){this.a=d
this.b=e},
u7:function u7(d){this.a=d},
b2v(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
beX(d,e){var x,w,v=d===-1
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
return"Alignment("+D.d.ar(d,1)+", "+D.d.ar(e,1)+")"},
b9V(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return C.Tm
switch(d.a){case 0:x=f
w=e
break
case 1:v=f.a
u=f.b
t=e.a
x=v/u>t/r?new A.fv(t*u/r,u):new A.fv(v,r*v/t)
w=e
break
case 2:v=f.a
u=f.b
t=e.a
w=v/u>t/r?new A.fv(t,t*u/v):new A.fv(r*v/u,r)
x=f
break
case 3:r=e.a
v=f.a
u=r*f.b/v
w=new A.fv(r,u)
x=new A.fv(v,u*v/r)
break
case 4:v=f.b
u=r*f.a/v
w=new A.fv(u,r)
x=new A.fv(u*v/r,v)
break
case 5:w=new A.fv(Math.min(e.a,f.a),Math.min(r,f.b))
x=w
break
case 6:s=e.a/r
v=f.b
x=r>v?new A.fv(v*s,v):e
r=f.a
if(x.a>r)x=new A.fv(r,r/s)
w=e
break
default:w=null
x=null}return new A.VF(w,x)},
RZ:function RZ(d,e){this.b=d
this.d=e},
aku:function aku(){},
F6:function F6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
agf:function agf(){},
age:function age(){},
VF:function VF(d,e){this.a=d
this.b=e},
FV:function FV(d,e){this.b=d
this.c=e
this.a=null},
aoU:function aoU(){},
aoT:function aoT(){},
axa:function axa(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
HL:function HL(d,e){this.a=d
this.b=e},
ZK:function ZK(d,e){this.a=d
this.b=e
this.c=null},
auP:function auP(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
b6R(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==C.fD&&r!==C.fE?j:t
else x=o
if(k==null)w=q!==C.fD&&r===C.fE?j:t
else w=k
if(n==null)v=q===C.fD&&r!==C.fE?j:t
else v=n
if(l==null)u=q===C.fD&&r===C.fE?j:t
else u=l
return new A.aED(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
VQ:function VQ(d,e){this.a=d
this.b=e},
VP:function VP(d,e){this.a=d
this.b=e},
aE3:function aE3(d,e){this.a=d
this.b=e},
a1W:function a1W(d){this.a=d},
aED:function aED(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
a2a:function a2a(){},
aNB:function aNB(){},
y5:function y5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
yZ:function yZ(){},
a2I:function a2I(){},
bmZ(d){return J.b1T(d,0,null)},
bti(d){var x=A.bth(d.abC(d.gC(0)).wk(),1)
return x},
bth(d,e){var x=A.bp0(d,e)
return x},
bp0(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
l+=m}m=D.d.M(m,65521)
l=D.d.M(l,65521)}return(l<<16|m)>>>0},
btk(d,e){var x,w,v=d.length
if(v>=32)return A.bpA(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=C.di[(e^d[x])&255]^e>>>8
x=w+1
e=C.di[(e^d[w])&255]^e>>>8
w=x+1
e=C.di[(e^d[x])&255]^e>>>8
x=w+1
e=C.di[(e^d[w])&255]^e>>>8
w=x+1
e=C.di[(e^d[x])&255]^e>>>8
x=w+1
e=C.di[(e^d[w])&255]^e>>>8
w=x+1
e=C.di[(e^d[x])&255]^e>>>8
x=w+1
e=C.di[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=C.di[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
bpb(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
bpA(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.b9M
if(j==null)j=$.b9M=A.bpb(C.di)
x=d.length
w=J.x8(D.u.gaF(d),d.byteOffset,x)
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
ni(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.gla()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.gic()===d.gcJ()*v?v:0},
buX(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.u(d)
d[v]=s
d[t]=u}},
bb0(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.buX(d,w,x,g)},
ba_(d){var x,w="ifd0"
if(!d.gmW().h(0,w).a.al(274)||d.gmW().h(0,w).giQ()===1)return A.li(d,!1,!1)
switch(d.gmW().h(0,w).giQ()){case 2:x=A.aVB(A.li(d,!1,!1))
break
case 3:x=A.bsZ(A.li(d,!1,!1),C.Ts)
break
case 4:x=A.bao(A.li(d,!1,!1))
break
case 5:x=A.aVB(A.aVl(d,90,C.dc))
break
case 6:x=A.aVl(d,90,C.dc)
break
case 7:x=A.aVB(A.aVl(d,-90,C.dc))
break
case 8:x=A.aVl(d,-90,C.dc)
break
default:x=A.li(d,!1,!1)
break}x.e=A.Vx(d.gmW())
x.gmW().h(0,w).siQ(null)
return x},
aVl(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=D.d.M(a7,360)
a6=a6.gzA()?a6:A.bvl(a6)
if(a6.gzA())a8=C.dc
if(D.d.M(a5,90)===0)switch(D.d.bp(a5,90)){case 1:return A.brj(a6)
case 2:return A.brh(a6)
case 3:return A.bri(a6)
default:return A.li(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gcJ()
t=a6.gcJ()
s=a6.gbd()
r=a6.gbd()
q=0.5*a6.gcJ()
p=0.5*a6.gbd()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdj().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.b([],u):j)[k]
t=D.b.R(s)
h=A.WE(i,D.b.R(r),!0,t)
t=l==null
if(!t)l.nM(h)
if(t)l=h
for(t=h.a,t=t.gT(t);t.q();){g=t.gN()
f=g.gjs()
e=g.gkO()
d=f-o
a0=e-n
a1=q+d*w+a0*v
a2=p-d*v+a0*w
d=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?null:a0.a
if(a1<(a4==null?0:a4)){d=a3?null:a0.b
d=a2<(d==null?0:d)}}if(d)h.wO(f,e,i.SU(a1,a2,a8))}}l.toString
return l},
brj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdj(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.q)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.WE(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.nM(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.ni(t)
if(n>0&&A.ni(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.cY(s.gaF(s))
if(l==null){s=t.a
s=s==null?g:s.gaF(s)
if(s==null)s=D.u.gaF(new Uint8Array(0))
l=J.cY(s)}s=p.a
k=s==null?g:J.cY(s.gaF(s))
if(k==null){s=p.a
s=s==null?g:s.gaF(s)
if(s==null)s=D.u.gaF(new Uint8Array(0))
k=J.cY(s)}j=0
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
A.b_v(l,(o*q+j)*n,m,k,j*i*n,s,n);++j}continue}j=0
for(;;){s=p.a
s=s==null?g:s.b
if(!(j<(s==null?0:s)))break
h=0
for(;;){s=p.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.cn(j,o-h,g)
p.wO(h,j,s==null?new A.es():s);++h}++j}}v.toString
return v},
brh(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdj(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.q)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.li(t,!0,!0)
s=v==null
if(!s)v.nM(n)
if(s)v=n
m=A.ni(t)
if(m>0&&A.ni(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.cY(s.gaF(s))
if(s==null){s=t.a
s=s==null?h:s.gaF(s)
if(s==null)s=D.u.gaF(new Uint8Array(0))
s=J.cY(s)}r=n.a
r=r==null?h:J.cY(r.gaF(r))
if(r==null){r=n.a
r=r==null?h:r.gaF(r)
if(r==null)r=D.u.gaF(new Uint8Array(0))
r=J.cY(r)}A.b_v(s,(k-1)*m,-m,r,0,k,m)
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
r=r==null?h:r.cn(p-i,s,h)
n.wO(i,j,r==null?new A.es():r);++i}++j}}v.toString
return v},
bri(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdj(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.q)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.WE(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.nM(o)
if(s)v=o
n=A.ni(t)
s=!1
if(n>0)if(A.ni(o)===n){s=t.a
s=s==null?h:s.a
if(s==null)s=0
r=d.a
r=r==null?h:r.a
s=s===(r==null?0:r)}if(s){s=t.a
r=s==null
q=r?h:s.a
m=(q==null?0:q)*n
l=r?h:J.cY(s.gaF(s))
if(l==null){s=t.a
s=s==null?h:s.gaF(s)
if(s==null)s=D.u.gaF(new Uint8Array(0))
l=J.cY(s)}s=o.a
k=s==null?h:J.cY(s.gaF(s))
if(k==null){s=o.a
s=s==null?h:s.gaF(s)
if(s==null)s=D.u.gaF(new Uint8Array(0))
k=J.cY(s)}j=0
for(;;){s=o.a
r=s==null
q=r?h:s.b
if(!(j<(q==null?0:q)))break
q=r?h:s.a
if(q==null)q=0
s=r?h:s.a
if(s==null)s=0
A.b_v(l,(p-j)*n,m,k,j*q*n,s,n);++j}continue}j=0
for(;;){s=o.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=p-j
i=0
for(;;){r=o.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.cn(s,i,h)
o.wO(i,j,r==null?new A.es():r);++i}++j}}v.toString
return v},
b_v(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.u(g)
g[h]=t}},
QH(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
bag(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
for(i=d.$flags|0,x=0.5*(-l+k),w=3*k,v=0.5*(a0+4*l-w),w=1+0.5*(-5*l+w),u=0.5*(-a0+2*l-k),t=0;t<4;++t){if(t===0)s=u
else if(t===1)s=w
else{r=t===2?v:x
s=r}q=t*4
r=d[q]
i&2&&B.u(d)
d[q]=r*(s*j)
r=q+1
d[r]=d[r]*(s*h)
r=q+2
d[r]=d[r]*(s*g)
r=q+3
d[r]=d[r]*(s*f)}for(p=0,o=1;o<16;++o)if(d[o]>d[p])p=o
return p},
b_U(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
m0(d,e,f){var x,w,v,u,t,s=e.gC(e),r=e.gcd(),q=d.gcw(),p=q==null?null:q.gcd()
if(p==null)p=d.gcd()
x=d.gC(d)
if(s===1){w=d.gC(d)>2?d.geD():d.h(0,0)
e.m(0,0,A.CX(!C.KU.t(0,p)?D.b.bt(w):w,p,r))}else if(s===2){w=x>2?d.geD():d.h(0,0)
e.m(0,0,A.CX(!C.KU.t(0,p)?D.b.bt(w):w,p,r))
e.m(0,1,A.CX(x===2?d.h(0,1):d.gav(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.CX(d.h(0,v),p,r))
else if(x===2){u=A.CX(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.CX(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.CX(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
ba6(d,e,f,g,h){var x,w,v=d.gcw(),u=v==null?null:v.gcd()
if(u==null)u=d.gcd()
v=h==null
x=v?null:h.gcd()
f=x==null?f:x
if(f==null)f=d.gcd()
x=v?null:h.gC(h)
g=x==null?g:x
if(g==null)g=d.gC(d)
if(e==null)e=0
if(f===u&&g===d.gC(d)){if(v)return d.cN()
h.c1(d)
return h}switch(f.a){case 3:if(v)w=new A.tC(new Uint8Array(g))
else w=h
return A.m0(d,w,e)
case 0:return A.m0(d,v?new A.xU(g,0):h,e)
case 1:return A.m0(d,v?new A.xW(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.xY(g,new Uint8Array(v))}else w=h
return A.m0(d,w,e)
case 4:if(v)w=new A.xV(new Uint16Array(g))
else w=h
return A.m0(d,w,e)
case 5:if(v)w=new A.xX(new Uint32Array(g))
else w=h
return A.m0(d,w,e)
case 6:if(v)w=new A.xS(new Int8Array(g))
else w=h
return A.m0(d,w,e)
case 7:if(v)w=new A.xQ(new Int16Array(g))
else w=h
return A.m0(d,w,e)
case 8:if(v)w=new A.xR(new Int32Array(g))
else w=h
return A.m0(d,w,e)
case 9:if(v)w=new A.xN(new Uint16Array(g))
else w=h
return A.m0(d,w,e)
case 10:if(v)w=new A.xO(new Float32Array(g))
else w=h
return A.m0(d,w,e)
case 11:if(v)w=new A.xP(new Float64Array(g))
else w=h
return A.m0(d,w,e)}},
ey(d){return d.gC(d)<3?d.ga3():0.299*d.ga3()+0.587*d.gao()+0.114*d.gam()},
fN(d){var x,w,v,u=$.b15()
u.$flags&2&&B.u(u)
u[0]=d
x=$.bdb()[0]
if(d===0)return x>>>16
if($.fm==null)A.hC()
w=$.b3D.bq()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bhF(x)},
bhF(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|D.d.Bn(t+(D.d.io(1,x-1)-1)+(D.d.nH(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
hC(){var x,w,v,u,t=$.fm
if(t!=null)return t
x=new Uint32Array(65536)
$.fm=J.b1Q(D.ha.gaF(x),0,null)
t=new Uint16Array(512)
$.b3D.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.bhG(w)
t=$.fm
t.toString
return t},
bhG(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
aWl(d,e){return A.buf(d,e,e)},
buf(d,e,f){var x=0,w=B.I(f),v,u
var $async$aWl=B.J(function(g,h){if(g===1)return B.F(h,w)
for(;;)switch(x){case 0:u=B.fG(null,y.i)
x=3
return B.B(u,$async$aWl)
case 3:v=d.$0()
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$aWl,w)}},C,E
J=c[1]
B=c[0]
D=c[2]
A=a.updateHolder(c[4],A)
C=c[10]
E=c[7]
A.aLP.prototype={
alJ(){var x=self.crypto
if(x!=null)if(x.getRandomValues!=null)return
throw B.h(B.bD("No source of cryptographically secure random numbers available."))},
A3(d){var x,w,v,u,t,s,r,q
if(d<=0||d>4294967296)throw B.h(B.Ik("max must be in range 0 < max \u2264 2^32, was "+d))
if(d>255)if(d>65535)x=d>16777215?4:3
else x=2
else x=1
w=this.a
w.$flags&2&&B.u(w,11)
w.setUint32(0,0,!1)
v=4-x
u=B.bl(Math.pow(256,x))
for(t=d-1,s=(d&t)===0;;){crypto.getRandomValues(J.h8(D.aO.gaF(w),v,x))
r=w.getUint32(0,!1)
if(s)return(r&t)>>>0
q=r%d
if(r-q+d<u)return q}}}
A.aGh.prototype={}
A.aTn.prototype={
aHR(d,e,f,g,h){var x=e.a
e.a=C.nn
try{this.aE1(d,e,f,h)}finally{e.a=x}},
aE1(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.eT(w)
v=w*256
for(u=0;t=(u|0)>>>0,D.d.M(v+t,31)!==0;)++u
e.eT(t)
s=d.c
r=A.bti(d)
d.c=s
t=d.gC(0)
A.bgp(d,this.a,t,6,e,g)
e.aPb(r)}}
A.BC.prototype={
I(){return"_DeflateFlushMode."+this.b}}
A.ajD.prototype={
avi(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.h(B.bS("Invalid Deflate parameters",null))
w=r.aqz(d)
if(w==null)return!1
$.mk.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&D.d.ks(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&D.d.ks(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=D.d.ks(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=D.d.ks(1,t)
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
x.c=$.bcW()
x=r.R8
x.a=r.p2
x.c=$.bcV()
x=r.RG
x.a=r.p3
x.c=$.bcU()
r.a7=r.a9=0
r.Y=8
r.ZL()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
aoC(d){var x,w,v,u,t=this,s=t.x
s===$&&B.a()
if(s!==0)t.Kv()
s=t.a
x=s.c
s=s.d
s===$&&B.a()
w=!0
if(x>=s){s=t.k2
s===$&&B.a()
if(s===0)s=d!==C.mN&&t.c!==666
else s=w}else s=w
if(s){switch($.mk.bq().e){case 0:v=t.aoF(d)
break
case 1:v=t.aoD(d)
break
case 2:v=t.aoE(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===C.kkZ){t.fQ(2,3)
s=$.aXa()
t.uv(256,s)
t.a4h()
x=t.Y
x===$&&B.a()
w=t.a7
w===$&&B.a()
if(1+x+10-w<9){t.fQ(2,3)
t.uv(256,s)
t.a4h()}t.Y=7}else{t.a2e(0,0,!1)
if(d===C.kl_){s=t.cy
s===$&&B.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.a()
x.$flags&2&&B.u(x)
x[u]=0}}}t.Kv()}}if(d!==C.jd)return 0
return 1},
ZL(){var x=this,w=x.p1
w===$&&B.a()
D.cO.rP(w,0,572,0)
w=x.p2
w===$&&B.a()
D.cO.rP(w,0,60,0)
w=x.p3
w===$&&B.a()
D.cO.rP(w,0,38,0)
w=x.p1
w.$flags&2&&B.u(w)
w[512]=1
x.y2=x.S=x.b9=x.u=0},
M1(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.a()
if(!(t<=x))break
if(t<x&&A.b33(d,v[t+1],v[t],r))++t
if(A.b33(d,u,v[t],r))break
x=v[t]
s&2&&B.u(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.u(v)
v[e]=u},
a0I(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&B.u(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&B.a()
p=n*2
o=v[p]
v.$flags&2&&B.u(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&B.a()
p=n*2
o=v[p]
v.$flags&2&&B.u(v)
v[p]=o+1}v===$&&B.a()
p=v[32]
v.$flags&2&&B.u(v)
v[32]=p+1}else if(s<=10){v===$&&B.a()
p=v[34]
v.$flags&2&&B.u(v)
v[34]=p+1}else{v===$&&B.a()
p=v[36]
v.$flags&2&&B.u(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
amK(){var x,w,v=this,u=v.p1
u===$&&B.a()
x=v.p4.b
x===$&&B.a()
v.a0I(u,x)
x=v.p2
x===$&&B.a()
u=v.R8.b
u===$&&B.a()
v.a0I(x,u)
v.RG.Js(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.a()
if(u[$.b1_()[w]*2+1]!==0)break}u=v.b9
u===$&&B.a()
v.b9=u+(3*(w+1)+5+5+4)
return w},
aBf(d,e,f){var x,w,v,u=this
u.fQ(d-257,5)
x=e-1
u.fQ(x,5)
u.fQ(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.a()
u.fQ(v[$.b1_()[w]*2+1],3)}v=u.p1
v===$&&B.a()
u.a1b(v,d-1)
v=u.p2
v===$&&B.a()
u.a1b(v,x)},
a1b(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.fQ(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.a()
p=m*2
n.fQ(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.a()
n.fQ(q[32]&65535,q[33]&65535)
n.fQ(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.a()
n.fQ(q[34]&65535,q[35]&65535)
n.fQ(t-3,3)}else{q===$&&B.a()
n.fQ(q[36]&65535,q[37]&65535)
n.fQ(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
azz(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.a()
w=v.x
w===$&&B.a()
D.u.cF(x,w,w+f,d,e)
v.x=v.x+f},
l0(d){var x,w=this.f
w===$&&B.a()
x=this.x
x===$&&B.a()
this.x=x+1
w.$flags&2&&B.u(w)
w[x]=d},
uv(d,e){var x=d*2
this.fQ(e[x]&65535,e[x+1]&65535)},
fQ(d,e){var x,w=this,v=w.a7
v===$&&B.a()
x=w.a9
if(v>16-e){x===$&&B.a()
v=w.a9=(x|D.d.io(d,v)&65535)>>>0
w.l0(v)
w.l0(A.j5(v,8))
w.a9=A.j5(d,16-w.a7)
w.a7=w.a7+(e-16)}else{x===$&&B.a()
w.a9=(x|D.d.io(d,v)&65535)>>>0
w.a7=v+e}},
yl(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.a()
x=s.bi
x===$&&B.a()
w=s.y2
w===$&&B.a()
v=A.j5(d,8)
r.$flags&2&&B.u(r)
r[x+w*2]=v
v=s.f
w=s.bi
x=s.y2
v.$flags&2&&B.u(v)
v[w+x*2+1]=d
w=s.xr
w===$&&B.a()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&B.a()
x=e*2
w=r[x]
r.$flags&2&&B.u(r)
r[x]=w+1}else{r=s.S
r===$&&B.a()
s.S=r+1
r=s.p1
r===$&&B.a()
x=($.b11()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.u(r)
r[x]=w+1
w=s.p2
w===$&&B.a()
x=A.b7O(d-1)*2
r=w[x]
w.$flags&2&&B.u(w)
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
u+=w[t*2]*(5+$.aX8()[t])}u=A.j5(u,3)
w=s.S
w===$&&B.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.a()
return r===x-1},
X0(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.a()
if(q!==0){x=0
do{q=r.f
q===$&&B.a()
w=r.bi
w===$&&B.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.a()
u=q[w+x]&255;++x
if(v===0)r.uv(u,d)
else{t=$.b11()[u]
r.uv(t+256+1,d)
s=$.b10()[t]
if(s!==0)r.fQ(u-$.bcP()[t],s);--v
t=A.b7O(v)
r.uv(t,e)
s=$.aX8()[t]
if(s!==0)r.fQ(v-$.bcO()[t],s)}}while(x<r.y2)}r.uv(256,d)
r.Y=d[513]},
ag9(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.a()
u+=x[w*2];++w}while(w<256){x===$&&B.a()
v+=x[w*2];++w}this.y=v>A.j5(u,2)?0:1},
a4h(){var x=this,w=x.a7
w===$&&B.a()
if(w===16){w=x.a9
w===$&&B.a()
x.l0(w)
x.l0(A.j5(w,8))
x.a7=x.a9=0}else if(w>=8){w=x.a9
w===$&&B.a()
x.l0(w)
x.a9=A.j5(x.a9,8)
x.a7=x.a7-8}},
W6(){var x=this,w=x.a7
w===$&&B.a()
if(w>8){w=x.a9
w===$&&B.a()
x.l0(w)
x.l0(A.j5(w,8))}else if(w>0){w=x.a9
w===$&&B.a()
x.l0(w)}x.a7=x.a9=0},
oW(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.a()
r=w-r
w=s.k4
w===$&&B.a()
if(w>0){if(s.y===2)s.ag9()
s.p4.Js(s)
s.R8.Js(s)
v=s.amK()
w=s.b9
w===$&&B.a()
u=A.j5(w+3+7,3)
w=s.u
w===$&&B.a()
t=A.j5(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a2e(x,r,d)
else if(t===u){s.fQ(2+(d?1:0),3)
s.X0($.aXa(),$.b13())}else{s.fQ(4+(d?1:0),3)
r=s.p4.b
r===$&&B.a()
x=s.R8.b
x===$&&B.a()
s.aBf(r+1,x+1,v+1)
x=s.p1
x===$&&B.a()
r=s.p2
r===$&&B.a()
s.X0(x,r)}s.ZL()
if(d)s.W6()
s.fr=s.id
s.Kv()},
aoF(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.a()
x=r-5
x=65535>x?x:65535
for(r=d===C.mN;;){w=s.k2
w===$&&B.a()
if(w<=1){s.Km()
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
s.oW(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.a()
if(w-v>=t-262)s.oW(!1)}r=d===C.jd
s.oW(r)
return r?3:1},
a2e(d,e,f){var x,w=this
w.fQ(f?1:0,3)
w.W6()
w.Y=8
w.l0(e)
w.l0(A.j5(e,8))
x=(~e>>>0)+65536&65535
w.l0(x)
w.l0(A.j5(x,8))
x=w.ax
x===$&&B.a()
w.azz(x,d,e)},
Km(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
D.u.cF(w,0,x,w,x)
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
v&2&&B.u(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&B.a()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&B.u(x)
x[s]=v}while(--r,r!==0)
u+=t}}x=m.c
w=m.d
w===$&&B.a()
if(x>=w)return
x=n.ax
x===$&&B.a()
r=n.azL(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.a()
o=D.d.io(p,o)
v=w[v+1]
w=n.dx
w===$&&B.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
aoD(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===C.mN,w=$.mk.a,v=0;;){u=m.k2
u===$&&B.a()
if(u<262){m.Km()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.a()
t=m.dy
t===$&&B.a()
t=D.d.io(u,t)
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
q.$flags&2&&B.u(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.u(u)
u[r]=s}if(v!==0){u=m.id
u===$&&B.a()
t=m.Q
t===$&&B.a()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&B.a()
if(u!==2)m.fx=m.a_b(v)}u=m.fx
u===$&&B.a()
t=m.id
if(u>=3){t===$&&B.a()
o=m.yl(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.mk.b
if(s===$.mk)B.a3(B.uu(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.a()
r=m.dy
r===$&&B.a()
r=D.d.io(s,r)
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
p.$flags&2&&B.u(p)
p[(t&n)>>>0]=r
s.$flags&2&&B.u(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&B.a()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&B.a()
r=D.d.io(s,r)
u=t[u+1]
t=m.dx
t===$&&B.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.a()
t===$&&B.a()
o=m.yl(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.oW(!1)}x=d===C.jd
m.oW(x)
return x?3:1},
aoE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===C.mN,w=$.mk.a,v=0;;){u=l.k2
u===$&&B.a()
if(u<262){l.Km()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.a()
t=l.dy
t===$&&B.a()
t=D.d.io(u,t)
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
q.$flags&2&&B.u(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.u(u)
u[r]=s}u=l.fx
u===$&&B.a()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.mk.b
if(s===$.mk)B.a3(B.uu(w))
if(u<s.b){u=l.id
u===$&&B.a()
t=l.Q
t===$&&B.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.a()
if(u!==2){u=l.a_b(v)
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
n=l.yl(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.a()
r=l.dy
r===$&&B.a()
r=D.d.io(s,r)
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
p.$flags&2&&B.u(p)
p[(t&m)>>>0]=r
s.$flags&2&&B.u(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.oW(!1)}else{u=l.go
u===$&&B.a()
if(u!==0){u=l.ax
u===$&&B.a()
t=l.id
t===$&&B.a()
if(l.yl(0,u[t-1]&255))l.oW(!1)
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
l.yl(0,x[w-1]&255)
l.go=0}x=d===C.jd
l.oW(x)
return x?3:1},
a_b(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.mk.bq().d,g=i.id
g===$&&B.a()
x=i.k3
x===$&&B.a()
w=i.Q
w===$&&B.a()
w-=262
v=g>w?g-w:0
u=$.mk.bq().c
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
if(i.k3>=$.mk.bq().a)h=h>>>2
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
azL(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.abC(f)
u=v.gC(0)
if(u===0)return 0
t=v.wk()
s=t.length
if(u>s)u=s
D.u.f5(d,e,e+u,t)
r.e+=u
r.d=A.btk(t,r.d)
return u},
Kv(){var x,w=this,v=w.x
v===$&&B.a()
x=w.f
x===$&&B.a()
w.b.aPa(x,v)
x=w.w
x===$&&B.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aqz(d){switch(d){case 0:return new A.kP(0,0,0,0,0)
case 1:return new A.kP(4,4,8,4,1)
case 2:return new A.kP(4,5,16,8,1)
case 3:return new A.kP(4,6,32,32,1)
case 4:return new A.kP(4,4,16,16,2)
case 5:return new A.kP(8,16,32,32,2)
case 6:return new A.kP(8,16,128,128,2)
case 7:return new A.kP(8,32,128,256,2)
case 8:return new A.kP(32,128,258,1024,2)
case 9:return new A.kP(32,258,258,4096,2)}return null}}
A.kP.prototype={}
A.aLe.prototype={
aqq(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&B.a()
x=e.c
x===$&&B.a()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&B.u(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&B.a()
o=q[p]
d.$flags&2&&B.u(d)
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
s&2&&B.u(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.b9
o===$&&B.a()
a0.b9=o+h*(r+i)
if(p){o=a0.u
o===$&&B.a()
a0.u=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&B.u(x)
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
Js(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&B.a()
x=h.c
x===$&&B.a()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&B.u(u)
u[o]=q
r&2&&B.u(s)
s[q]=0
p=q}else{x&2&&B.u(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&B.u(u)
u[n]=m
n=m*2
x&2&&B.u(g)
g[n]=1
r&2&&B.u(s)
s[m]=0
l=d.b9
l===$&&B.a()
d.b9=l-1
if(o){l=d.u
l===$&&B.a()
d.u=l-w[n+1]}}h.b=p
for(q=D.d.bp(n,2);q>=1;--q)d.M1(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.u(u)
u[1]=o
d.M1(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&B.u(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&B.u(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.M1(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aqq(d)
A.bnM(g,p,d.rx)}}
A.aRh.prototype={}
A.a4G.prototype={
a6J(d,e,f){var x=d.length,w=A.bjI(C.nn,x<32768?x+64:null)
C.kmn.aHR(A.aYJ(d,C.rJ,null,null),w,e,!1,f)
return J.h8(D.u.gaF(w.c),w.c.byteOffset,w.b)},
o1(d){return this.a6J(d,null,15)}}
A.S6.prototype={
I(){return"ByteOrder."+this.b}}
A.apd.prototype={
gC(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){var x=this.b
x.toString
return x[D.d.a2(this.c,e)]},
agX(d,e){var x=this.b
if(x==null)return A.aYJ(B.b([],y.t),C.rJ,null,null)
return A.aYJ(x,this.a,d,e)},
wk(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gC(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.h(B.cN(v,0,w,"position",null))
return J.h8(D.u.gaF(s),t.b.byteOffset+t.c,x)}}
A.ape.prototype={
abC(d){var x=this,w=x.agX(d,x.c)
x.c=x.c+w.gC(0)
return w}}
A.aub.prototype={
eT(d){var x,w,v=this
if(v.b===v.c.length)v.apN()
x=v.c
w=v.b++
x.$flags&2&&B.u(x)
x[w]=d},
aPa(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.XW(w-u)
D.u.f5(v,x,w,d)
t.b+=e},
XW(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
D.u.f5(x,0,this.b,w)
this.c=x},
apN(){return this.XW(null)},
gC(d){return this.b}}
A.auc.prototype={
aPb(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===C.nn){x.eT(v)
x.eT(u)
x.eT(t)
x.eT(w)}else{x.eT(w)
x.eT(t)
x.eT(u)
x.eT(v)}}}
A.a7o.prototype={
G(d){var x,w=B.bL(d,D.cf)
w=w==null?null:w.gds()
w=B.D((w==null?D.b7:w).bo(14)/14,1,2)
B.b3A(d)
w=B.a7(8,4,w-1)
w.toString
x=B.b([this.d,new B.lc(1,D.eM,this.c,null)],y.D)
return B.b_(x,D.r,D.j,D.bA,w)}}
A.dL.prototype={
q(){var x=this.b
return++this.a<x.gC(x)},
gN(){return this.b.h(0,this.a)}}
A.mh.prototype={
I(){return"ChannelOrder."+this.b}}
A.xN.prototype={
cN(){return new A.xN(new Uint16Array(B.cn(this.a)))},
gcd(){return C.fK},
gC(d){return this.a.length},
gcw(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.fm
w=(x!=null?x:A.hC())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.fN(f)
w.$flags&2&&B.u(w)
w[e]=x}},
gbQ(){return this.ga3()},
ga3(){var x,w=this.a
if(!D.cO.gW(w)){w=w[0]
x=$.fm
w=(x!=null?x:A.hC())[w]}else w=0
return w},
gao(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.fm
x=(w!=null?w:A.hC())[x]}else if(w>1){x=x[1]
w=$.fm
x=(w!=null?w:A.hC())[x]}else x=0
return x},
gam(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.fm
x=(w!=null?w:A.hC())[x]}else if(w>2){x=x[2]
w=$.fm
x=(w!=null?w:A.hC())[x]}else x=0
return x},
gav(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.fm
x=(w!=null?w:A.hC())[x]}else if(w>3){x=x[3]
w=$.fm
x=(w!=null?w:A.hC())[x]}else x=0
return x},
geD(){return this.a.length===2?this.ga3():A.ey(this)},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1}
A.xO.prototype={
cN(){return new A.xO(new Float32Array(B.cn(this.a)))},
gcd(){return C.fH},
gC(d){return this.a.length},
gcw(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.u(x)
x[e]=f}},
gbQ(){var x=this.a
return!D.f_.gW(x)?x[0]:0},
ga3(){var x=this.a
return!D.f_.gW(x)?x[0]:0},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gam(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gav(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
geD(){var x=this.a
if(x.length===2)x=!D.f_.gW(x)?x[0]:0
else x=A.ey(this)
return x},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1}
A.xP.prototype={
cN(){return new A.xP(new Float64Array(B.cn(this.a)))},
gcd(){return C.fI},
gC(d){return this.a.length},
gcw(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.u(x)
x[e]=f}},
gbQ(){var x=this.a
return!D.h9.gW(x)?x[0]:0},
ga3(){var x=this.a
return!D.h9.gW(x)?x[0]:0},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gam(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gav(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
geD(){var x=this.a
if(x.length===2)x=!D.h9.gW(x)?x[0]:0
else x=A.ey(this)
return x},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1}
A.xQ.prototype={
cN(){return new A.xQ(new Int16Array(B.cn(this.a)))},
gcd(){return C.ij},
gC(d){return this.a.length},
gcw(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.b.R(f)
w.$flags&2&&B.u(w)
w[e]=x}},
gbQ(){var x=this.a
return!D.lK.gW(x)?x[0]:0},
ga3(){var x=this.a
return!D.lK.gW(x)?x[0]:0},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gam(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gav(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geD(){var x=this.a
if(x.length===2)x=!D.lK.gW(x)?x[0]:0
else x=A.ey(this)
return x},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1}
A.xR.prototype={
cN(){return new A.xR(new Int32Array(B.cn(this.a)))},
gcd(){return C.ik},
gC(d){return this.a.length},
gcw(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.b.R(f)
w.$flags&2&&B.u(w)
w[e]=x}},
gbQ(){var x=this.a
return!D.bU.gW(x)?x[0]:0},
ga3(){var x=this.a
return!D.bU.gW(x)?x[0]:0},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gam(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gav(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geD(){var x=this.a
if(x.length===2)x=!D.bU.gW(x)?x[0]:0
else x=A.ey(this)
return x},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1}
A.xS.prototype={
cN(){return new A.xS(new Int8Array(B.cn(this.a)))},
gcd(){return C.ii},
gC(d){return this.a.length},
gcw(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.b.R(f)
w.$flags&2&&B.u(w)
w[e]=x}},
gbQ(){var x=this.a
return!D.lL.gW(x)?x[0]:0},
ga3(){var x=this.a
return!D.lL.gW(x)?x[0]:0},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gam(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gav(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geD(){var x=this.a
if(x.length===2)x=!D.lL.gW(x)?x[0]:0
else x=A.ey(this)
return x},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1}
A.xU.prototype={
cN(){var x=this.b
x===$&&B.a()
return new A.xU(this.a,x)},
gcd(){return C.fF},
gcw(){return null},
qO(d){var x
if(d<this.a){x=this.b
x===$&&B.a()
x=D.d.nH(x,7-d)&1}else x=0
return x},
tW(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.a()
this.b=e!==0?(x|D.d.io(1,d))>>>0:(x&~(D.d.io(1,d)&255))>>>0},
h(d,e){return this.qO(e)},
m(d,e,f){return this.tW(e,f)},
gbQ(){return this.qO(0)},
ga3(){return this.qO(0)},
gao(){return this.qO(this.a===2?0:1)},
gam(){return this.qO(this.a===2?0:2)},
gav(){return this.qO(this.a===2?1:3)},
geD(){return this.a===2?this.qO(0):A.ey(this)},
wP(d,e,f,g){var x,w=this
w.tW(0,d)
x=w.a
if(x===2)w.tW(1,g)
else if(x>2){w.tW(1,e)
w.tW(2,f)
w.tW(3,g)}},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
gC(d){return this.a}}
A.xV.prototype={
cN(){return new A.xV(new Uint16Array(B.cn(this.a)))},
gcd(){return C.ig},
gC(d){return this.a.length},
gcw(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.b.R(f)
w.$flags&2&&B.u(w)
w[e]=x}},
gbQ(){var x=this.a
return!D.cO.gW(x)?x[0]:0},
ga3(){var x=this.a
return!D.cO.gW(x)?x[0]:0},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gam(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gav(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geD(){var x=this.a
if(x.length===2)x=!D.cO.gW(x)?x[0]:0
else x=A.ey(this)
return x},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1}
A.xW.prototype={
cN(){var x=this.b
x===$&&B.a()
return new A.xW(this.a,x)},
gcd(){return C.fG},
gcw(){return null},
qP(d){var x
if(d<this.a){x=this.b
x===$&&B.a()
x=D.d.nH(x,6-(d<<1>>>0))&3}else x=0
return x},
tX(d,e){var x,w,v
if(d>=this.a)return
x=C.aOW[d]
w=D.b.R(e)
v=this.b
v===$&&B.a()
this.b=(v&x|D.d.io(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.qP(e)},
m(d,e,f){return this.tX(e,f)},
gbQ(){return this.qP(0)},
ga3(){return this.qP(0)},
gao(){return this.qP(this.a===2?0:1)},
gam(){return this.qP(this.a===2?0:2)},
gav(){return this.qP(this.a===2?1:3)},
geD(){return this.a===2?this.qP(0):A.ey(this)},
wP(d,e,f,g){var x,w=this
w.tX(0,d)
x=w.a
if(x===2)w.tX(1,g)
else if(x>2){w.tX(1,e)
w.tX(2,f)
w.tX(3,g)}},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
gC(d){return this.a}}
A.xX.prototype={
cN(){return new A.xX(new Uint32Array(B.cn(this.a)))},
gcd(){return C.ih},
gC(d){return this.a.length},
gcw(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.b.R(f)
w.$flags&2&&B.u(w)
w[e]=x}},
gbQ(){var x=this.a
return!D.ha.gW(x)?x[0]:0},
ga3(){var x=this.a
return!D.ha.gW(x)?x[0]:0},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gam(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gav(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
geD(){var x=this.a
if(x.length===2)x=!D.ha.gW(x)?x[0]:0
else x=A.ey(this)
return x},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1}
A.xY.prototype={
cN(){return new A.xY(this.a,new Uint8Array(B.cn(this.b)))},
gcd(){return C.fJ},
gcw(){return null},
qQ(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?D.d.nH(x[0],4-(d<<2>>>0))&15:D.d.nH(x[1],4-((d&1)<<2))&15}return x},
tY(d,e){var x,w,v,u
if(d>=this.a)return
x=D.d.a5(D.b.R(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.u(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.u(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.qQ(e)},
m(d,e,f){return this.tY(e,f)},
gbQ(){return this.qQ(0)},
ga3(){return this.qQ(0)},
gao(){return this.qQ(this.a===2?0:1)},
gam(){return this.qQ(this.a===2?0:2)},
gav(){return this.qQ(this.a===2?1:3)},
geD(){return this.a===2?this.qQ(0):A.ey(this)},
wP(d,e,f,g){var x,w=this
w.tY(0,d)
x=w.a
if(x===2)w.tY(1,g)
else if(x>2){w.tY(1,e)
w.tY(2,f)
w.tY(3,g)}},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
gC(d){return this.a}}
A.tC.prototype={
alf(d,e,f,g){var x=this.a
x.$flags&2&&B.u(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
cN(){return new A.tC(new Uint8Array(B.cn(this.a)))},
gcd(){return C.c4},
gC(d){return this.a.length},
gcw(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=D.b.R(f)
w.$flags&2&&B.u(w)
w[e]=x}},
gbQ(){var x=this.a
return!D.u.gW(x)?x[0]:0},
ga3(){var x=this.a
return!D.u.gW(x)?x[0]:0},
gao(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gam(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gav(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:255
return x},
geD(){var x=this.a
if(x.length===2)x=!D.u.gW(x)?x[0]:0
else x=A.ey(this)
return x},
gT(d){return new A.dL(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gC(e)===this.a.length){x=e.gp(e)
w=B.Q(this,B.k(this).i("l.E"))
x=x===B.an(w)}return x},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1}
A.aiJ.prototype={}
A.SB.prototype={}
A.hD.prototype={
I(){return"Format."+this.b}}
A.FB.prototype={
I(){return"FormatType."+this.b}}
A.Fj.prototype={
B1(d){var x=$.b1B()
if(!x.al(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dv(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.q();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dv(q,q.r,q.e);q.q();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.B1(o)+"\n"):r+("\t"+j.B1(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dv(q,q.r,q.e);o.q();){m=o.d
r+=m+"\n"
if(!q.al(m))q.m(0,m,new A.nZ(B.o(v,u),new A.un(B.o(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dv(m,m.r,m.e);m.q();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.B1(k)+"\n"):r+("\t"+j.B1(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.Vy.prototype={}
A.un.prototype={
alo(d){d.a.aR(0,new A.aoK(this))},
al(d){return this.a.al(d)},
h(d,e){var x=this.a
if(!x.al(e))x.m(0,e,new A.nZ(B.o(y.S,y.r),new A.un(B.o(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.nZ.prototype={
aFX(d){d.a.aR(0,new A.aoL(this))
d.b.a.aR(0,new A.aoM(this))},
al(d){return this.a.al(d)},
h(d,e){if(typeof e=="string")e=C.FZ.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=C.FZ.h(0,e)
if(!B.ik(e))return
if(f instanceof A.yP)this.a.m(0,e,f)
else{x=$.b1B().h(0,e)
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
giQ(){var x=this.a.h(0,274)
return x==null?null:x.R(0)},
siQ(d){this.a.F(0,274)}}
A.qf.prototype={
I(){return"IfdValueType."+this.b}}
A.yP.prototype={}
A.an1.prototype={
I(){return"FrameType."+this.b}}
A.hF.prototype={
gdj(){var x=this.x
return x===$?this.x=B.b([],y.g):x},
alr(d,e,f,g){var x,w,v,u=this,t=d.gcd(),s=d.gnd(),r=d.a
u.Xi(g,e,t,s,r==null?null:r.gcw())
t=d.b
if(t!=null)u.b=B.GH(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=B.GH(t,s,s)}u.gdj().push(u)
if(!f){x=d.gdj().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.nM(A.WE((v===$?d.x=B.b([],t):v)[w],e,!1,g))}}},
alp(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.GH(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=B.GH(s,x,x)}t.gdj().push(t)
if(!e&&d.gdj().length>1){w=d.gdj().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.nM(A.li((u===$?d.x=B.b([],s):u)[v],!1,!1))}}},
alq(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdj().push(j)
if(a5>4)throw B.h(A.b40("An Image can only have 1-4 channels."))
if(a5===3)a6=C.nu
else if(a5===4)a6=C.nt
else{x=a5===1?C.tc:C.tb
a6=x}if(a5===1)a6=C.tc
else if(a5===2)a6=C.tb
else if(a5===3){if(a6!==C.nu&&a6!==C.ta)a6=C.nu}else if(a5===4)if(a6!==C.t7&&a6!==C.nt&&a6!==C.t8&&a6!==C.t9)a6=C.nt
j.ZH(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.cY(x.gaF(x))
v=J.h8(e,f,null)
if(h===C.fF)a9=D.b.dT(b1*a5/8)
else if(h===C.fG){x=D.b.dT(b1*a5/4)
a9=x}else{x=b1*a5
if(h===C.fJ)x=D.b.dT(x/2)
else{u=C.k46.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.gic()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)D.u.f5(w,r,r+s,B.KS(v,q,q+s))
if(a5===3&&a6===C.ta)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.ga3()
o.sa3(o.gam())
o.sam(n)}else{x=a5===4
if(x&&a6===C.t8)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.ga3()
m=o.gao()
l=o.gam()
o.sa3(o.gav())
o.sao(l)
o.sam(m)
o.sav(n)}else if(x&&a6===C.t9)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.ga3()
m=o.gao()
l=o.gam()
o.sa3(o.gav())
o.sao(n)
o.sam(m)
o.sav(l)}else if(x&&a6===C.t7)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.ga3()
m=o.gao()
l=o.gam()
k=o.gav()
o.sa3(l)
o.sao(m)
o.sam(n)
o.sav(k)}}},
nM(d){var x=this
d.z=x.gdj().length
if(x.gdj().length===0||D.c.gaq(x.gdj())!==d)x.gdj().push(d)
return d},
ZH(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.h(B.bS("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.Vx(f)
this.Xi(d,e,g,i,j)},
Xi(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=D.b.dT(d*g/8)
w=new A.yR($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.b.dT(d/8)
w=new A.yR($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=D.b.dT(d*(g<<1>>>0)/8)
w=new A.yT($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.b.dT(d/4)
w=new A.yT($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?D.b.dT(d*1.5):D.b.dT(d/2)
w=new A.yU($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=D.b.dT(d/2)
w=new A.yU($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.o_(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.o_(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.yS(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.yS(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=new A.G5(new Uint32Array(d*e*g),d,e,g)
break
case 6:v.a=new A.G4(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.G2(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.G3(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=new A.G_(new Uint16Array(d*e*g),d,e,g)
break
case 10:v.a=new A.G0(new Float32Array(d*e*g),d,e,g)
break
case 11:v.a=new A.G1(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gcJ()+", "+x.gbd()+", "+x.gcd().b+", "+x.gnd()+")"},
gcJ(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gbd(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gcd(){var x=this.a
x=x==null?null:x.gcd()
return x==null?C.c4:x},
gj7(){var x=this.a
x=x==null?null:x.gj7()
return x==null?C.eN:x},
gmW(){var x=this.e
return x==null?this.e=new A.Fj(B.o(y.N,y.P)):x},
gT(d){var x=this.a
return x.gT(x)},
wk(){var x=this.a
x=x==null?null:J.cY(x.gaF(x))
if(x==null){x=this.a
x=x==null?null:x.gaF(x)
if(x==null)x=D.u.gaF(new Uint8Array(0))
x=J.cY(x)}return x},
gnd(){var x=this.a
x=x==null?null:x.gcw()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gzA(){var x=this.a
return(x==null?null:x.gcw())!=null},
fZ(d,e,f,g){var x=this.a
x=x==null?null:x.fZ(d,e,f,g)
if(x==null)x=new A.tC(new Uint8Array(0))
return x},
cn(d,e,f){var x=this.a
x=x==null?null:x.cn(d,e,f)
return x==null?new A.es():x},
ju(d,e){return this.cn(d,e,null)},
eo(d,e){if(d<0||d>=this.gcJ()||e<0||e>=this.gbd())return new A.es()
return this.cn(d,e,null)},
SU(d,e,f){switch(f.a){case 0:return this.eo(D.b.R(d),D.b.R(e))
case 1:case 3:return this.afk(d,e)
case 2:return this.afj(d,e)}},
afk(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=D.b.R(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=D.b.R(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.ap4(v,u)
t=e.eo(a0,x)
s=w>=e.gbd()?t:e.eo(a0,w)
r=a1>=e.gcJ()?t:e.eo(a1,x)
q=a1>=e.gcJ()||w>=e.gbd()?t:e.eo(a1,w)
p=t.gav()
o=r.gav()
n=s.gav()
m=q.gav()
l=d.$4(p,o,n,m)
if(e.gnd()===2||e.gnd()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gav()
o=r.gav()
n=s.gav()
m=q.gav()
d=t.ga3()
j=r.ga3()
i=s.ga3()
h=q.ga3()
g=A.QH(d,j,i,h,p,o,n,m,v,u,l)
d=t.gao()
j=r.gao()
i=s.gao()
h=q.gao()
f=A.QH(d,j,i,h,p,o,n,m,v,u,l)
d=t.gam()
j=r.gam()
i=s.gam()
h=q.gam()
return e.fZ(g,f,A.QH(d,j,i,h,p,o,n,m,v,u,l),l)}return e.fZ(d.$4(t.ga3(),r.ga3(),s.ga3(),q.ga3()),d.$4(t.gao(),r.gao(),s.gao(),q.gao()),d.$4(t.gam(),r.gam(),s.gam(),q.gam()),l)},
afj(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=D.b.R(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=D.b.R(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.ap3()
r=e8.eo(f0,x)
q=r.gav()
p=f1<0
o=!p
n=!o||w<0?r:e8.eo(f1,w)
m=w<0
l=m?r:e8.eo(f0,w)
k=m||f2>=e8.gcJ()?r:e8.eo(f2,w)
j=f3>=e8.gcJ()||m?r:e8.eo(f3,w)
i=n.gav()
h=l.gav()
g=k.gav()
f=j.gav()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.eo(f1,x)
a1=f2>=e8.gcJ()?r:e8.eo(f2,x)
a2=f3>=e8.gcJ()?r:e8.eo(f3,x)
a3=a0.gav()
a4=a1.gav()
a5=a2.gav()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gbd()?r:e8.eo(f1,v)
a9=v>=e8.gbd()?r:e8.eo(f0,v)
b0=f2>=e8.gcJ()||v>=e8.gbd()?r:e8.eo(f2,v)
b1=f3>=e8.gcJ()||v>=e8.gbd()?r:e8.eo(f3,v)
b2=a8.gav()
b3=a9.gav()
b4=b0.gav()
b5=b1.gav()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gbd()?r:e8.eo(f1,u)
b9=u>=e8.gbd()?r:e8.eo(f0,u)
c0=f2>=e8.gcJ()||u>=e8.gbd()?r:e8.eo(f2,u)
c1=f3>=e8.gcJ()||u>=e8.gbd()?r:e8.eo(f3,u)
c2=b8.gav()
c3=b9.gav()
c4=c0.gav()
c5=c1.gav()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gj7()!==C.kq
p=e8.a
d0=p==null?null:p.gcI()
if(d0==null)d0=0
d1=e8.gj7()===C.kp?-d0-1:0
if(e8.gnd()===2||e8.gnd()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aDY(B.b([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
d3=e9.$5(t,n.ga3(),l.ga3(),k.ga3(),j.ga3())
d4=e9.$5(t,n.gao(),l.gao(),k.gao(),j.gao())
d5=e9.$5(t,n.gam(),l.gam(),k.gam(),j.gam())
d6=e9.$5(t,a0.ga3(),r.ga3(),a1.ga3(),a2.ga3())
d7=e9.$5(t,a0.gao(),r.gao(),a1.gao(),a2.gao())
d8=e9.$5(t,a0.gam(),r.gam(),a1.gam(),a2.gam())
d9=e9.$5(t,a8.ga3(),a9.ga3(),b0.ga3(),b1.ga3())
e0=e9.$5(t,a8.gao(),a9.gao(),b0.gao(),b1.gao())
e1=e9.$5(t,a8.gam(),a9.gam(),b0.gam(),b1.gam())
e2=e9.$5(t,b8.ga3(),b9.ga3(),c0.ga3(),c1.ga3())
e3=e9.$5(t,b8.gao(),b9.gao(),c0.gao(),c1.gao())
e4=e9.$5(t,b8.gam(),b9.gam(),c0.gam(),c1.gam())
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
return e8.fZ(e9,p,o,m)}return e8.fZ(e5,e6,e7,c8)},
aDY(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gav()
p[w]=v
if(v!==0)x=(x|D.d.ks(1,w))>>>0}u=A.bag(p,e,f)
for(w=0;w<16;++w){t=d[w].ga3()
o[w]=t}s=A.aYD(A.b_U(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gao()
o[w]=t}r=A.aYD(A.b_U(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gam()
o[w]=t}q=A.aYD(A.b_U(o,p,u,g),o,x)
if(!h)return this.fZ(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.fZ(s,r,q,t)},
wO(d,e,f){var x=this.a,w=x==null?null:x.gcw()
if(w!=null){x=this.a
if(x!=null)x.ke(d,e,A.QN(w,f))
return}x=this.a
if(x!=null)x.hE(d,e,f.ga3(),f.gao(),f.gam(),f.gav())},
a5j(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gcd()
x=C.Gm.h(0,a3)
w=!1
if(a3===a1.gcd())if(a5===a1.gnd()){v=a1.a
w=(v==null?a2:v.gcw())==null}if(w){u=A.li(a1,!1,!1)
return u}w=a1.gdj()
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
p=p==null?a2:A.Vx(p)
u=A.aYB(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.GH(q,v,v):a2
q=u.a
n=q==null?a2:q.gcw()
q=u.a
q=q==null?a2:q.gcw()
m=q==null?a2:q.gcd()
if(m==null)m=a3
if(n!=null){l=B.o(s,s)
q=r.a
k=q==null?a2:q.cn(0,0,a2)
if(k==null)k=new A.es()
for(q=u.a,q=q.gT(q),p=n.b>3,j=0;q.q();){i=q.gN()
h=D.b.bt(k.gkJ()*255)
g=D.b.bt(k.gka()*255)
f=D.b.bt(k.gkx()*255)
e=p?D.b.bt(k.gkv()*255):0
d=(D.d.a5(h,0,255)|D.d.a5(g,0,255)<<8|D.d.a5(f,0,255)<<16|D.d.a5(e,0,255)<<24)>>>0
if(l.al(d)){o=l.h(0,d)
o.toString
i.sbQ(o)}else{l.m(0,d,j)
i.sbQ(j)
a0=A.ba6(k,x,m,a5,a2)
if(p)n.aPk(j,a0.ga3(),a0.gao(),a0.gam(),a0.gav())
else n.aPj(j,a0.ga3(),a0.gao(),a0.gam());++j}k.q()}}else if(!A.bio(r,u,x))A.b43(r,u,x)
t=u
break}t.toString
return t},
aFV(d,e){return this.a5j(null,d,e)}}
A.hl.prototype={
gcw(){return null}}
A.G_.prototype={
ld(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.cn(w))
return new A.G_(w,x.a,x.b,x.c)},
gcd(){return C.fK},
gj7(){return C.kq},
gaF(d){return D.cO.gaF(this.d)},
gla(){return 16},
gic(){return this.a*this.c*2},
gT(d){return A.b5t(this)},
gC(d){return this.d.byteLength},
gcI(){return 1},
fZ(d,e,f,g){var x=new Uint16Array(4),w=new A.xN(x)
x[0]=A.fN(d)
x[1]=A.fN(e)
x[2]=A.fN(f)
x[3]=A.fN(g)
x=w
return x},
cn(d,e,f){var x,w
if(f==null||!(f instanceof A.v7)||f.d!==this)f=A.b5t(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x=this.c,w=this.d,v=A.fN(f)
w.$flags&2&&B.u(w)
w[e*this.a*x+d*x]=v},
hE(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.fN(f)
v.$flags&2&&B.u(v)
v[w]=u
if(x===2)v[w+1]=A.fN(i)
else if(x>2){v[w+1]=A.fN(g)
v[w+2]=A.fN(h)
if(x>3)v[w+3]=A.fN(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.G0.prototype={
ld(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.cn(w))
return new A.G0(w,x.a,x.b,x.c)},
gcd(){return C.fH},
gj7(){return C.kq},
gaF(d){return D.f_.gaF(this.d)},
gla(){return 32},
gT(d){return A.b5u(this)},
gC(d){return this.d.byteLength},
gcI(){return 1},
gic(){return this.a*this.c*4},
fZ(d,e,f,g){var x=A.bfH(d,e,f,g)
return x},
cn(d,e,f){var x,w
if(f==null||!(f instanceof A.v8)||f.d!==this)f=A.b5u(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.u(w)
w[e*this.a*x+d*x]=f},
hE(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.u(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.G1.prototype={
ld(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.cn(w))
return new A.G1(w,x.a,x.b,x.c)},
gcd(){return C.fI},
gj7(){return C.kq},
gaF(d){return D.h9.gaF(this.d)},
gC(d){return this.d.byteLength},
gla(){return 64},
gT(d){return A.b5v(this)},
gcI(){return 1},
gic(){return this.a*this.c*8},
fZ(d,e,f,g){var x=new Float64Array(4),w=new A.xP(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cn(d,e,f){var x,w
if(f==null||!(f instanceof A.v9)||f.d!==this)f=A.b5v(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.u(w)
w[e*this.a*x+d*x]=f},
hE(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.u(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.G2.prototype={
ld(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.cn(w))
return new A.G2(w,x.a,x.b,x.c)},
gcd(){return C.ij},
gj7(){return C.kp},
gaF(d){return D.lK.gaF(this.d)},
gT(d){return A.b5w(this)},
gC(d){return this.d.byteLength},
gcI(){return 32767},
gla(){return 16},
gic(){return this.a*this.c*2},
fZ(d,e,f,g){var x=D.b.R(d),w=D.b.R(e),v=D.b.R(f),u=D.b.R(g),t=new Int16Array(4),s=new A.xQ(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cn(d,e,f){var x,w
if(f==null||!(f instanceof A.va)||f.d!==this)f=A.b5w(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x=this.c,w=this.d,v=D.b.R(f)
w.$flags&2&&B.u(w)
w[e*this.a*x+d*x]=v},
hE(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.b.R(f)
v.$flags&2&&B.u(v)
v[w]=u
if(x===2)v[w+1]=D.b.R(i)
else if(x>2){v[w+1]=D.b.R(g)
v[w+2]=D.b.R(h)
if(x>3)v[w+3]=D.b.R(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.G3.prototype={
ld(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.cn(w))
return new A.G3(w,x.a,x.b,x.c)},
gcd(){return C.ik},
gj7(){return C.kp},
gaF(d){return D.bU.gaF(this.d)},
gla(){return 32},
gic(){return this.a*this.c*4},
gT(d){return A.b5x(this)},
gC(d){return this.d.byteLength},
gcI(){return 2147483647},
fZ(d,e,f,g){var x=D.b.R(d),w=D.b.R(e),v=D.b.R(f),u=D.b.R(g),t=new Int32Array(4),s=new A.xR(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cn(d,e,f){var x,w
if(f==null||!(f instanceof A.vb)||f.d!==this)f=A.b5x(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x=this.c,w=this.d,v=D.b.R(f)
w.$flags&2&&B.u(w)
w[e*this.a*x+d*x]=v},
hE(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.b.R(f)
v.$flags&2&&B.u(v)
v[w]=u
if(x===2)v[w+1]=D.b.R(i)
else if(x>2){v[w+1]=D.b.R(g)
v[w+2]=D.b.R(h)
if(x>3)v[w+3]=D.b.R(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.G4.prototype={
ld(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.cn(w))
return new A.G4(w,x.a,x.b,x.c)},
gcd(){return C.ii},
gj7(){return C.kp},
gaF(d){return D.lL.gaF(this.d)},
gic(){return this.a*this.c},
gT(d){return A.b5y(this)},
gC(d){return this.d.byteLength},
gcI(){return 127},
gla(){return 8},
fZ(d,e,f,g){var x=D.b.R(d),w=D.b.R(e),v=D.b.R(f),u=D.b.R(g),t=new Int8Array(4),s=new A.xS(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cn(d,e,f){var x,w
if(f==null||!(f instanceof A.vc)||f.d!==this)f=A.b5y(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x=this.c,w=this.d,v=D.b.R(f)
w.$flags&2&&B.u(w)
w[e*(this.a*x)+d*x]=v},
hE(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.b.R(f)
v.$flags&2&&B.u(v)
v[w]=u
if(x===2)v[w+1]=D.b.R(i)
else if(x>2){v[w+1]=D.b.R(g)
v[w+2]=D.b.R(h)
if(x>3)v[w+3]=D.b.R(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.yR.prototype={
aPn(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.au()
this.d=x},
ld(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.cn(v))}x=w.f
x=x==null?null:x.cN()
return new A.yR(v,w.e,x,w.a,w.b,w.c)},
gcd(){return C.fF},
gj7(){return C.eN},
gC(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gcI(){var x=this.f
x=x==null?null:x.gcI()
return x==null?1:x},
gaF(d){var x=this.d
x===$&&B.a()
return D.u.gaF(x)},
gla(){return 1},
gT(d){return A.avB(this)},
fZ(d,e,f,g){var x=new A.xU(4,0)
x.wP(D.b.R(d),D.b.R(e),D.b.R(f),D.b.R(g))
return x},
cn(d,e,f){if(f==null||!(f instanceof A.vd)||f.f!==this)f=A.avB(this)
f.lL(d,e)
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.avB(w):x).lL(d,e)
w.r.hK(0,f)},
hE(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.avB(v):x).lL(d,e)
x=v.r
w=x.f.c
if(w>0){x.hK(0,f)
if(w===2)x.hK(1,i)
else if(w>2){x.hK(1,g)
x.hK(2,h)
if(w>3)x.hK(3,i)}}},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
gic(){return this.e},
gcw(){return this.f}}
A.yS.prototype={
ld(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.cn(v))
x=w.e
x=x==null?null:x.cN()
return new A.yS(v,x,w.a,w.b,w.c)},
gcd(){return C.ig},
gj7(){return C.eN},
gaF(d){return D.cO.gaF(this.d)},
gla(){return 16},
gcI(){var x=this.e
x=x==null?null:x.gcI()
return x==null?65535:x},
gic(){return this.a*this.c*2},
gT(d){return A.b5z(this)},
gC(d){return this.d.byteLength},
fZ(d,e,f,g){var x=D.b.R(d),w=D.b.R(e),v=D.b.R(f),u=D.b.R(g),t=new Uint16Array(4),s=new A.xV(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cn(d,e,f){var x,w
if(f==null||!(f instanceof A.ve)||f.d!==this)f=A.b5z(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x=this.c,w=this.d,v=D.b.R(f)
w.$flags&2&&B.u(w)
w[e*this.a*x+d*x]=v},
hE(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.b.R(f)
v.$flags&2&&B.u(v)
v[w]=u
if(x===2)v[w+1]=D.b.R(i)
else if(x>2){v[w+1]=D.b.R(g)
v[w+2]=D.b.R(h)
if(x>3)v[w+3]=D.b.R(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gcw(){return this.e}}
A.yT.prototype={
aPo(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.au()
this.d=x},
ld(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.cn(v))}x=w.f
x=x==null?null:x.cN()
return new A.yT(v,w.e,x,w.a,w.b,w.c)},
gcd(){return C.fG},
gj7(){return C.eN},
gla(){return 2},
gaF(d){var x=this.d
x===$&&B.a()
return D.u.gaF(x)},
gT(d){return A.avC(this)},
gC(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gcI(){var x=this.f
x=x==null?null:x.gcI()
return x==null?3:x},
fZ(d,e,f,g){var x=new A.xW(4,0)
x.wP(D.b.R(d),D.b.R(e),D.b.R(f),D.b.R(g))
return x},
cn(d,e,f){if(f==null||!(f instanceof A.vf)||f.f!==this)f=A.avC(this)
f.lL(d,e)
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.avC(w):x).lL(d,e)
w.r.hL(0,f)},
hE(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.avC(v):x).lL(d,e)
x=v.r
w=x.f.c
if(w>0){x.hL(0,f)
if(w===2)x.hL(1,i)
else if(w>2){x.hL(1,g)
x.hL(2,h)
if(w>3)x.hL(3,i)}}},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
gic(){return this.e},
gcw(){return this.f}}
A.G5.prototype={
ld(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.cn(w))
return new A.G5(w,x.a,x.b,x.c)},
gcd(){return C.ih},
gj7(){return C.eN},
gaF(d){return D.ha.gaF(this.d)},
gic(){return this.a*this.c*4},
gla(){return 32},
gcI(){return 4294967295},
gT(d){return A.b5A(this)},
gC(d){return this.d.byteLength},
fZ(d,e,f,g){var x=D.b.R(d),w=D.b.R(e),v=D.b.R(f),u=D.b.R(g),t=new Uint32Array(4),s=new A.xX(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cn(d,e,f){var x,w
if(f==null||!(f instanceof A.vg)||f.d!==this)f=A.b5A(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x=this.c,w=this.d,v=D.b.R(f)
w.$flags&2&&B.u(w)
w[e*this.a*x+d*x]=v},
hE(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=D.b.R(f)
v.$flags&2&&B.u(v)
v[w]=u
if(x===2)v[w+1]=D.b.R(i)
else if(x>2){v[w+1]=D.b.R(g)
v[w+2]=D.b.R(h)
if(x>3)v[w+3]=D.b.R(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.yU.prototype={
aPp(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.au()
this.d=x},
ld(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.cn(v))}x=w.f
x=x==null?null:x.cN()
return new A.yU(v,w.e,x,w.a,w.b,w.c)},
gcd(){return C.fJ},
gj7(){return C.eN},
gaF(d){var x=this.d
x===$&&B.a()
return D.u.gaF(x)},
gT(d){return A.avD(this)},
gC(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gcI(){var x=this.f
x=x==null?null:x.gcI()
return x==null?15:x},
gla(){return 4},
fZ(d,e,f,g){var x=D.b.R(d),w=D.b.R(e),v=D.b.R(f),u=D.b.R(g),t=new A.xY(4,new Uint8Array(2))
t.wP(x,w,v,u)
x=t
return x},
cn(d,e,f){if(f==null||!(f instanceof A.vh)||f.e!==this)f=A.avD(this)
f.lL(d,e)
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.avD(w):x).lL(d,e)
w.r.hO(0,f)},
hE(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.avD(v):x).lL(d,e)
x=v.r
w=x.e.c
if(w>0){x.hO(0,f)
if(w===2)x.hO(1,i)
else if(w>2){x.hO(1,g)
x.hO(2,h)
if(w>3)x.hO(3,i)}}},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
gic(){return this.e},
gcw(){return this.f}}
A.o_.prototype={
ld(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.cn(v))
x=w.e
x=x==null?null:x.cN()
return new A.o_(v,x,w.a,w.b,w.c)},
gcd(){return C.c4},
gj7(){return C.eN},
gaF(d){return D.u.gaF(this.d)},
gic(){return this.a*this.c},
gla(){return 8},
gT(d){return A.b5B(this)},
gC(d){return this.d.byteLength},
gcI(){var x=this.e
x=x==null?null:x.gcI()
return x==null?255:x},
fZ(d,e,f,g){var x=D.b.R(D.b.a5(d,0,255)),w=D.b.R(D.b.a5(e,0,255)),v=D.b.R(D.b.a5(f,0,255)),u=D.b.R(D.b.a5(g,0,255)),t=new A.SB(new Uint8Array(4))
t.alf(x,w,v,u)
x=t
return x},
cn(d,e,f){var x,w
if(f==null||!(f instanceof A.vi)||f.d!==this)f=A.b5B(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
ju(d,e){return this.cn(d,e,null)},
ke(d,e,f){var x=this.c,w=this.d,v=D.b.R(f)
w.$flags&2&&B.u(w)
w[e*(this.a*x)+d*x]=v},
hE(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=D.b.R(f)
v.$flags&2&&B.u(v)
v[w]=u
if(x===2)v[w+1]=D.b.R(i)
else if(x>2){v[w+1]=D.b.R(g)
v[w+2]=D.b.R(h)
if(x>3)v[w+3]=D.b.R(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gcw(){return this.e}}
A.Gi.prototype={
I(){return"Interpolation."+this.b}}
A.v7.prototype={
cN(){var x=this
return new A.v7(x.a,x.b,x.c,x.d)},
gcd(){return C.fK},
gC(d){return this.d.c},
gcw(){return null},
gjs(){return this.a},
gkO(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.fm
w=(x!=null?x:A.hC())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.fN(f)
v.$flags&2&&B.u(v)
v[x+e]=w}},
gbQ(){return this.ga3()},
sbQ(d){this.sa3(d)},
ga3(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.fm
w=(x!=null?x:A.hC())[w]}else w=0
return w},
sa3(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.fN(d)
v.$flags&2&&B.u(v)
v[x]=w}},
gao(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.fm
x=(w!=null?w:A.hC())[x]}else if(w>1){x=x.d[this.c+1]
w=$.fm
x=(w!=null?w:A.hC())[x]}else x=0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.fN(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=A.fN(d)
w.$flags&2&&B.u(w)
w[v+1]=x}},
gam(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.fm
x=(w!=null?w:A.hC())[x]}else if(w>2){x=x.d[this.c+2]
w=$.fm
x=(w!=null?w:A.hC())[x]}else x=0
return x},
sam(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.fN(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=A.fN(d)
w.$flags&2&&B.u(w)
w[v+2]=x}},
gav(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.fm
x=(w!=null?w:A.hC())[x]}else if(w>3){x=x.d[this.c+3]
w=$.fm
x=(w!=null?w:A.hC())[x]}else x=1
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.fN(d)
w.$flags&2&&B.u(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.fN(d)
w.$flags&2&&B.u(w)
w[v+3]=x}},
gkJ(){return this.ga3()/1},
gka(){return this.gao()/1},
gkx(){return this.gam()/1},
gkv(){return this.gav()/1},
geD(){return this.d.c===2?this.ga3():A.ey(this)},
c1(d){var x=this
if(x.d.c>0){x.sa3(d.ga3())
x.sao(d.gao())
x.sam(d.gam())
x.sav(d.gav())}},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.v7){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=J.ba(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.v8.prototype={
cN(){var x=this
return new A.v8(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcw(){return null},
gcd(){return C.fH},
gjs(){return this.a},
gkO(){return this.b},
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
w.$flags&2&&B.u(w)
w[x+e]=f}},
gbQ(){return this.ga3()},
sbQ(d){this.sa3(d)},
ga3(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa3(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.u(w)
w[x]=d}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sao(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w+1]=d}},
gam(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sam(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w+2]=d}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
sav(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w+3]=d}},
gkJ(){return this.ga3()/1},
gka(){return this.gao()/1},
gkx(){return this.gam()/1},
gkv(){return this.gav()/1},
geD(){return this.d.c===2?this.ga3():A.ey(this)},
c1(d){var x=this
x.sa3(d.ga3())
x.sao(d.gao())
x.sam(d.gam())
x.sav(d.gav())},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.v8){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=J.ba(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.v9.prototype={
cN(){var x=this
return new A.v9(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcw(){return null},
gcd(){return C.fI},
gjs(){return this.a},
gkO(){return this.b},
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
w.$flags&2&&B.u(w)
w[x+e]=f}},
gbQ(){return this.ga3()},
sbQ(d){this.sa3(d)},
ga3(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa3(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.u(w)
w[x]=d}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sao(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w+1]=d}},
gam(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sam(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w+2]=d}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
sav(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.u(x)
x[w+3]=d}},
gkJ(){return this.ga3()/1},
gka(){return this.gao()/1},
gkx(){return this.gam()/1},
gkv(){return this.gav()/1},
geD(){return this.d.c===2?this.ga3():A.ey(this)},
c1(d){var x=this
x.sa3(d.ga3())
x.sao(d.gao())
x.sam(d.gam())
x.sav(d.gav())},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.v9){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=J.ba(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.va.prototype={
cN(){var x=this
return new A.va(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcw(){return null},
gcd(){return C.ij},
gjs(){return this.a},
gkO(){return this.b},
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
w=D.b.R(f)
v.$flags&2&&B.u(v)
v[x+e]=w}},
gbQ(){return this.ga3()},
sbQ(d){this.sa3(d)},
ga3(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa3(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.b.R(d)
v.$flags&2&&B.u(v)
v[x]=w}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}},
gam(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sam(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+2]=x}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:32767
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+3]=x}},
gkJ(){return this.ga3()/32767},
gka(){return this.gao()/32767},
gkx(){return this.gam()/32767},
gkv(){return this.gav()/32767},
geD(){return this.d.c===2?this.ga3():A.ey(this)},
c1(d){var x=this
x.sa3(d.ga3())
x.sao(d.gao())
x.sam(d.gam())
x.sav(d.gav())},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.va){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=J.ba(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.vb.prototype={
cN(){var x=this
return new A.vb(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcw(){return null},
gcd(){return C.ik},
gjs(){return this.a},
gkO(){return this.b},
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
w=D.b.R(f)
v.$flags&2&&B.u(v)
v[x+e]=w}},
gbQ(){return this.ga3()},
sbQ(d){this.sa3(d)},
ga3(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa3(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.b.R(d)
v.$flags&2&&B.u(v)
v[x]=w}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}},
gam(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sam(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+2]=x}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:2147483647
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+3]=x}},
gkJ(){return this.ga3()/2147483647},
gka(){return this.gao()/2147483647},
gkx(){return this.gam()/2147483647},
gkv(){return this.gav()/2147483647},
geD(){return this.d.c===2?this.ga3():A.ey(this)},
c1(d){var x=this
x.sa3(d.ga3())
x.sao(d.gao())
x.sam(d.gam())
x.sav(d.gav())},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vb){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=J.ba(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.vc.prototype={
cN(){var x=this
return new A.vc(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcw(){return null},
gcd(){return C.ii},
gjs(){return this.a},
gkO(){return this.b},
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
w=D.b.R(f)
v.$flags&2&&B.u(v)
v[x+e]=w}},
gbQ(){return this.ga3()},
sbQ(d){this.sa3(d)},
ga3(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa3(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.b.R(d)
v.$flags&2&&B.u(v)
v[x]=w}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}},
gam(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sam(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+2]=x}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:127
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+3]=x}},
gkJ(){return this.ga3()/127},
gka(){return this.gao()/127},
gkx(){return this.gam()/127},
gkv(){return this.gav()/127},
geD(){return this.d.c===2?this.ga3():A.ey(this)},
c1(d){var x=this
x.sa3(d.ga3())
x.sao(d.gao())
x.sam(d.gam())
x.sav(d.gav())},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vc){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=J.ba(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.vd.prototype={
cN(){var x=this
return new A.vd(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcw(){return this.f.f},
gcd(){return C.fF},
gjs(){return this.a},
gkO(){return this.b},
lL(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+D.d.bA(x,3)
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
w.c=w.e+D.d.bA(v,3)}v=w.c
u=u.d
u===$&&B.a()
return v<u.byteLength},
Df(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.a()
if(w>=x.length)return 0
return D.d.nH(x[w],v)&1},
jI(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Df(d):0
else x=w.AT(this.Df(0),d)
return x},
hK(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.a()
u=v[x]
t=D.d.a5(D.b.R(e),0,1)
s=C.d_8[w]
v=D.d.io(t,w)
r=r.d
r.$flags&2&&B.u(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.jI(e)},
m(d,e,f){return this.hK(e,f)},
gbQ(){return this.Df(0)},
sbQ(d){this.hK(0,d)},
ga3(){return this.jI(0)},
sa3(d){this.hK(0,d)},
gao(){return this.f.c===2?this.jI(0):this.jI(1)},
sao(d){this.hK(this.f.c===2?0:1,d)},
gam(){return this.f.c===2?this.jI(0):this.jI(2)},
sam(d){this.hK(this.f.c===2?0:2,d)},
gav(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.tx(x.Df(0))
else{v=w.c
if(v===2)w=x.jI(1)
else w=v<4?w.gcI():x.jI(3)}return w},
sav(d){this.hK(this.f.c===2?1:3,d)},
gkJ(){return this.jI(0)/this.f.gcI()},
gka(){return this.gao()/this.f.gcI()},
gkx(){return this.gam()/this.f.gcI()},
gkv(){return this.gav()/this.f.gcI()},
geD(){return this.f.c===2?this.jI(0):A.ey(this)},
c1(d){var x=this,w=x.f,v=w.f
if(v!=null)x.hK(0,A.QN(v,d))
else{x.hK(0,d.ga3())
v=d.gao()
w=w.c===2
x.hK(w?0:1,v)
v=d.gam()
x.hK(w?0:2,v)
v=d.gav()
x.hK(w?1:3,v)}},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vd){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ba(e)
if(x.gC(e)!==v)return!1
if(u.jI(0)!==x.h(e,0))return!1
if(v>1){if(u.jI(1)!==x.h(e,1))return!1
if(v>2){if(u.jI(2)!==x.h(e,2))return!1
if(v>3)if(u.jI(3)!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.ve.prototype={
cN(){var x=this
return new A.ve(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcw(){return this.d.e},
gcd(){return C.ig},
gjs(){return this.a},
gkO(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
e7(d){var x=this.d,w=x.e
if(w!=null)x=w.AT(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.e7(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.b.R(f)
v.$flags&2&&B.u(v)
v[x+e]=w}},
gbQ(){return this.d.d[this.c]},
sbQ(d){this.sa3(d)},
ga3(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.I9(x.d[this.c])
return x},
sa3(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.b.R(d)
v.$flags&2&&B.u(v)
v[x]=w}},
gao(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.I2(w.d[x.c])
return w},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}},
gam(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.HY(w.d[x.c])
return w},
sam(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+2]=x}},
gav(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:w.gcI()}else w=v.tx(w.d[x.c])
return w},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+3]=x}},
gkJ(){return this.ga3()/this.d.gcI()},
gka(){return this.gao()/this.d.gcI()},
gkx(){return this.gam()/this.d.gcI()},
gkv(){return this.gav()/this.d.gcI()},
geD(){return this.d.c===2?this.ga3():A.ey(this)},
c1(d){var x=this,w=x.d.e
if(w!=null)x.sa3(A.QN(w,d))
else{x.sa3(d.ga3())
x.sao(d.gao())
x.sam(d.gam())
x.sav(d.gav())}},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.ve){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ba(e)
if(x.gC(e)!==v)return!1
if(u.e7(0)!==x.h(e,0))return!1
if(v>1){if(u.e7(1)!==x.h(e,1))return!1
if(v>2){if(u.e7(2)!==x.h(e,2))return!1
if(v>3)if(u.e7(3)!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.vf.prototype={
cN(){var x=this
return new A.vf(x.a,x.b,x.c,x.d,x.e,x.f)},
gC(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcw(){return this.f.f},
gcd(){return C.fG},
ga4k(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gjs(){return this.a},
gkO(){return this.b},
lL(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.ga4k()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+D.d.bA(v,3)
u.d=v&7},
gN(){return this},
q(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.ga4k()
x.d=w&7
x.c=x.e+D.d.bA(w,3)}w=x.c
v=v.d
v===$&&B.a()
return w<v.length},
Dg(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.a()
return D.d.nH(x[w],v)&3},
jJ(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.Dg(d):0
else x=w.AT(this.Dg(0),d)
return x},
hL(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.a()
u=v[x]
t=D.d.a5(D.b.R(e),0,3)
s=C.adn[D.d.bA(w,1)]
v=D.d.io(t,w)
r=r.d
r.$flags&2&&B.u(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.jJ(e)},
m(d,e,f){return this.hL(e,f)},
gbQ(){return this.Dg(0)},
sbQ(d){this.hL(0,d)},
ga3(){return this.jJ(0)},
sa3(d){this.hL(0,d)},
gao(){return this.f.c===2?this.jJ(0):this.jJ(1)},
sao(d){this.hL(this.f.c===2?0:1,d)},
gam(){return this.f.c===2?this.jJ(0):this.jJ(2)},
sam(d){this.hL(this.f.c===2?0:2,d)},
gav(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.tx(x.Dg(0))
else{v=w.c
if(v===2)w=x.jJ(1)
else w=v<4?w.gcI():x.jJ(3)}return w},
sav(d){this.hL(this.f.c===2?1:3,d)},
gkJ(){return this.jJ(0)/this.f.gcI()},
gka(){return this.gao()/this.f.gcI()},
gkx(){return this.gam()/this.f.gcI()},
gkv(){return this.gav()/this.f.gcI()},
geD(){return this.f.c===2?this.jJ(0):A.ey(this)},
c1(d){var x=this,w=x.f,v=w.f
if(v!=null)x.hL(0,A.QN(v,d))
else{x.hL(0,d.ga3())
v=d.gao()
w=w.c===2
x.hL(w?0:1,v)
v=d.gam()
x.hL(w?0:2,v)
v=d.gav()
x.hL(w?1:3,v)}},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vf){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.ba(e)
if(x.gC(e)!==v)return!1
if(u.jJ(0)!==x.h(e,0))return!1
if(v>1){if(u.jJ(1)!==x.h(e,1))return!1
if(v>2){if(u.jJ(2)!==x.h(e,2))return!1
if(v>3)if(u.jJ(3)!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.vg.prototype={
cN(){var x=this
return new A.vg(x.a,x.b,x.c,x.d)},
gC(d){return this.d.c},
gcw(){return null},
gcd(){return C.ih},
gjs(){return this.a},
gkO(){return this.b},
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
w=D.b.R(f)
v.$flags&2&&B.u(v)
v[x+e]=w}},
gbQ(){return this.ga3()},
sbQ(d){this.sa3(d)},
ga3(){var x=this.d
return x.c>0?x.d[this.c]:0},
sa3(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.b.R(d)
v.$flags&2&&B.u(v)
v[x]=w}},
gao(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}},
gam(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sam(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+2]=x}},
gav(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:4294967295
return x},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.b.R(d)
w.$flags&2&&B.u(w)
w[v+3]=x}},
gkJ(){return this.ga3()/4294967295},
gka(){return this.gao()/4294967295},
gkx(){return this.gam()/4294967295},
gkv(){return this.gav()/4294967295},
geD(){return this.d.c===2?this.ga3():A.ey(this)},
c1(d){var x=this
x.sa3(d.ga3())
x.sao(d.gao())
x.sam(d.gam())
x.sav(d.gav())},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vg){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=J.ba(e)
w=u.d
v=w.c
if(x.gC(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.vh.prototype={
cN(){var x=this
return new A.vh(x.a,x.b,x.c,x.d,x.e)},
gC(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcw(){return this.e.f},
gcd(){return C.fJ},
gjs(){return this.a},
gkO(){return this.b},
lL(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.e
w=x.c*4
v=x.e
if(w===4)x=e*v+D.d.bA(d,1)
else if(w===8)x=e*v+d
else{x=e*v
x=w===16?x+(d<<1>>>0):x+D.d.bA(d*w,3)}u.c=x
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
Dh(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.a()
return D.d.nH(x[w],v)&15},
jG(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.Dh(d):0
else x=w.AT(this.Dh(0),d)
return x},
hO(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.a()
u=v[x]
t=D.d.a5(D.b.R(e),0,15)
s=w===4?15:240
v=D.d.io(t,w)
r=r.d
r.$flags&2&&B.u(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.jG(e)},
m(d,e,f){return this.hO(e,f)},
gbQ(){return this.Dh(0)},
sbQ(d){this.hO(0,d)},
ga3(){return this.jG(0)},
sa3(d){this.hO(0,d)},
gao(){return this.e.c===2?this.jG(0):this.jG(1)},
sao(d){this.hO(this.e.c===2?0:1,d)},
gam(){return this.e.c===2?this.jG(0):this.jG(2)},
sam(d){this.hO(this.e.c===2?0:2,d)},
gav(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.tx(x.Dh(0))
else{v=w.c
if(v===2)w=x.jG(1)
else w=v<4?w.gcI():x.jG(3)}return w},
sav(d){this.hO(this.e.c===2?1:3,d)},
gkJ(){return this.jG(0)/this.e.gcI()},
gka(){return this.gao()/this.e.gcI()},
gkx(){return this.gam()/this.e.gcI()},
gkv(){return this.gav()/this.e.gcI()},
geD(){return this.e.c===2?this.jG(0):A.ey(this)},
c1(d){var x=this,w=x.e,v=w.f
if(v!=null)x.hO(0,A.QN(v,d))
else{x.hO(0,d.ga3())
v=d.gao()
w=w.c===2
x.hO(w?0:1,v)
v=d.gam()
x.hO(w?0:2,v)
v=d.gav()
x.hO(w?1:3,v)}},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vh){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){v=u.e.c
x=J.ba(e)
if(x.gC(e)!==v)return!1
if(u.jG(0)!==x.h(e,0))return!1
if(v>1){if(u.jG(1)!==x.h(e,1))return!1
if(v>2){if(u.jG(2)!==x.h(e,2))return!1
if(v>3)if(u.jG(3)!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.vi.prototype={
cN(){var x=this
return new A.vi(x.a,x.b,x.c,x.d)},
gC(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcw(){return this.d.e},
gcd(){return C.c4},
gjs(){return this.a},
gkO(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
e7(d){var x=this.d,w=x.e
if(w!=null)x=w.AT(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.e7(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=D.b.R(D.b.a5(f,0,255))
v.$flags&2&&B.u(v)
v[x+e]=w}},
gbQ(){return this.d.d[this.c]},
sbQ(d){var x=this.d.d,w=this.c,v=D.b.R(D.b.a5(d,0,255))
x.$flags&2&&B.u(x)
x[w]=v},
ga3(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.I9(x.d[this.c])
return x},
sa3(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=D.b.R(D.b.a5(d,0,255))
v.$flags&2&&B.u(v)
v[x]=w}},
gao(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.I2(w.d[x.c])
return w},
sao(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(D.b.a5(d,0,255))
w.$flags&2&&B.u(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=D.b.R(D.b.a5(d,0,255))
w.$flags&2&&B.u(w)
w[v+1]=x}},
gam(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.HY(w.d[x.c])
return w},
sam(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(D.b.a5(d,0,255))
w.$flags&2&&B.u(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=D.b.R(D.b.a5(d,0,255))
w.$flags&2&&B.u(w)
w[v+2]=x}},
gav(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.tx(w.d[x.c])
return w},
sav(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=D.b.R(D.b.a5(d,0,255))
w.$flags&2&&B.u(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=D.b.R(D.b.a5(d,0,255))
w.$flags&2&&B.u(w)
w[v+3]=x}},
gkJ(){return this.ga3()/this.d.gcI()},
gka(){return this.gao()/this.d.gcI()},
gkx(){return this.gam()/this.d.gcI()},
gkv(){return this.gav()/this.d.gcI()},
geD(){return this.d.c===2?this.ga3():A.ey(this)},
c1(d){var x=this,w=x.d.e
if(w!=null)x.sbQ(A.QN(w,d))
else{x.sa3(d.ga3())
x.sao(d.gao())
x.sam(d.gam())
x.sav(d.gav())}},
gT(d){return new A.dL(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.vi){x=B.Q(u,B.k(u).i("l.E"))
x=B.an(x)
w=B.Q(e,B.k(e).i("l.E"))
return x===B.an(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.ba(e)
if(x.gC(e)!==v)return!1
if(u.e7(0)!==x.h(e,0))return!1
if(v>1){if(u.e7(1)!==x.h(e,1))return!1
if(v>2){if(u.e7(2)!==x.h(e,2))return!1
if(v>3)if(u.e7(3)!==x.h(e,3))return!1}}return!0}return!1},
gp(d){var x=B.Q(this,B.k(this).i("l.E"))
return B.an(x)},
$ibX:1,
$ibV:1}
A.es.prototype={
cN(){return new A.es()},
gjs(){return 0},
gkO(){return 0},
gC(d){return 0},
gcd(){return C.c4},
gcw(){return null},
h(d,e){return 0},
m(d,e,f){},
gbQ(){return 0},
sbQ(d){},
ga3(){return 0},
sa3(d){},
gao(){return 0},
sao(d){},
gam(){return 0},
sam(d){},
gav(){return 0},
sav(d){},
gkJ(){return 0},
gka(){return 0},
gkx(){return 0},
gkv(){return 0},
geD(){return 0},
c1(d){},
gN(){return this},
q(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.es},
gp(d){return 0},
gT(d){return new A.dL(this)},
$ibX:1,
$ibV:1}
A.aNj.prototype={
alL(d,e){var x=this,w=d.a.gic(),v=x.b,u=(d.gcJ()-1)*v,t=(d.gbd()-1)*w,s=x.e
switch(e){case 2:s!==$&&B.au()
x.e=u
x.f!==$&&B.au()
x.f=-v
x.r!==$&&B.au()
x.r=w
break
case 3:s!==$&&B.au()
x.e=t+u
x.f!==$&&B.au()
x.f=-v
x.r!==$&&B.au()
x.r=-w
break
case 4:s!==$&&B.au()
x.e=t
x.f!==$&&B.au()
x.f=v
x.r!==$&&B.au()
x.r=-w
break
case 5:s!==$&&B.au()
x.e=0
x.f!==$&&B.au()
x.f=w
x.r!==$&&B.au()
x.r=v
break
case 6:s!==$&&B.au()
x.e=t
x.f!==$&&B.au()
x.f=-w
x.r!==$&&B.au()
x.r=v
break
case 7:s!==$&&B.au()
x.e=t+u
x.f!==$&&B.au()
x.f=-w
x.r!==$&&B.au()
x.r=-v
break
case 8:s!==$&&B.au()
x.e=u
x.f!==$&&B.au()
x.f=w
x.r!==$&&B.au()
x.r=-v
break
default:s!==$&&B.au()
x.e=0
x.f!==$&&B.au()
x.f=v
x.r!==$&&B.au()
x.r=w
break}}}
A.agh.prototype={
agZ(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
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
A.amm.prototype={
I(){return"FlipDirection."+this.b}}
A.WI.prototype={
k(d){return"ImageException: "+this.a},
$ibF:1}
A.qN.prototype={
an(){return A.bo3()}}
A.a9r.prototype={
ur(d){return this.aAB(d)},
aAB(d){var x=0,w=B.I(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ur=B.J(function(a0,a1){if(a0===1){u.push(a1)
x=v}for(;;)switch(x){case 0:f=s.c
f.toString
f=B.bt(f,D.a0,y.J)
f.toString
r=f
q=s.c.aQ(y.cB).f
s.a6(new A.aNO(s))
x=2
return B.B(B.VY(D.ch,y.H),$async$ur)
case 2:v=4
p=B.b([],y._)
for(f=s.w,j=y.A,i=0;i<4;++i){o=f[i]
h=$.a4.ah$.x.h(0,o).ga1()
h.toString
J.da(p,j.a(h))}x=7
return B.B(A.afA(p),$async$ur)
case 7:n=a1
p=B.c4('[\\\\/:*?"<>|]',!0,!1,!1)
m=D.e.fH(B.hV(d.b,p," "))
p=J.cl(m)===0?"kundali":B.n(m)+" - kundali"
x=8
return B.B($.bbr().tD(null,n,D.NS,null,p+".pdf",null,D.Oo,"application/pdf",null,D.OR,D.OS),$async$ur)
case 8:l=a1
if(l!=null)q.IC(B.aD1(null,null,null,null,null,D.K,null,B.U(r.gab1(),null,null,null,null,null,null,null),null,D.u1,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
e=u.pop()
k=B.a9(e)
E.buk().$1("PDF: "+B.n(k))
q.IC(B.aD1(null,null,null,null,null,D.K,null,B.U(r.gab0(),null,null,null,null,null,null,null),null,D.u1,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.a6(new A.aNP(s))
x=t.pop()
break
case 6:return B.G(null,w)
case 1:return B.F(u.at(-1),w)}})
return B.H($async$ur,w)},
G(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.bt(d,D.a0,y.J)
m.toString
x=o.gos()
w=x.dH($.afS().$1(o.a.d),y.F)
v=B.jc(w)
u=B.tp(n,n,n,B.U(m.gEt(),n,n,n,n,n,n,n),n)
t=v==null
if(t)s=n
else{s=o.x?B.a1i(new B.pQ(2,n,n,B.T(d).ax.c,n,n,n,n),20):C.Ur
r=B.U(m.gP7(),n,n,n,n,n,n,n)
s=new B.Fm(!0,new A.aNQ(o,v),n,n,n,n,D.n,n,!1,n,!0,n,new A.a7o(r,s,n,n,n),n)}if(t){if(w.gj9())m=D.jF
else m=B.U(w.gjO()!=null?m.gES():m.gyK(),n,n,n,n,n,n,n)
m=B.cp(m,n,n)}else{t=B.b([],y.D)
for(m=B.aYH(A.btT(v,x,m),0,y.l),x=J.bz(m.a),m=m.b,r=new B.up(x,m),q=o.w;r.q();){p=r.c
p=p>=0?new B.N(m+p,x.gN()):B.a3(B.cr())
t.push(new B.aL(D.ob,new B.Fn(D.rG,new B.fS(p.b,q[p.a]),n),n))}m=B.w_(B.cp(new B.d3(new B.aa(0,640,0,1/0),B.aR(t,D.r,D.j,D.k),n),n,n),C.SY)}return B.mT(u,n,m,s,D.t2)}}
A.a6t.prototype={
G(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.at.a(B.T(a1).c.h(0,B.aF(y.x)))
a0.toString
x=B.bt(a1,D.a0,y.J)
x.toString
w=new B.dR(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aJ7(this)
s=this.c
s=B.aFR(s.y,s.d)
r=B.h0(s,0,B.m2(9,"count",y.S),B.a0(s).c).fd(0)
x=x.ga5M()
s=v.h(0,600)
s.toString
q=y.D
s=B.b([B.U(x,d,d,d,d,B.a5(s,13,D.i,1.4,d),d,d),D.ae],q)
for(p=0;p<r.length;p=o){x=B.b([],q)
for(o=p+3,n=p;n<o;++n){m=B.b([],q)
if(n>p)m.push(D.hn)
if(n>=r.length)l=D.Lo
else{l=w.eW(r[n].a)
l=B.b([B.U(l,d,d,d,d,B.ck().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,D.a_,15,D.q,$.bi?1.5499999999999998:1.4,d),d,d),B.aX(d,d,D.n,a0,d,d,d,1.2,d,d,d,d,d),D.bW],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.q)(k),++i){h=k[i]
g=w.eW(h.a)
g=B.U(g,d,d,d,d,B.ck().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,D.a_,13,D.i,$.bi?1.5499999999999998:1.4,d),d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.b_(B.b([g,B.U(f,d,d,d,d,B.ck().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,D.a_,13,D.i,$.bi?1.5499999999999998:1.4,d),d,d)],q),D.r,D.cm,D.k,0))}l=B.aR(l,D.aS,D.j,D.k)}m.push(new B.dj(1,D.aX,l,d))
D.c.P(x,m)}s.push(new B.dj(1,D.aX,B.b_(x,D.F,D.j,D.k,0),d))}return B.aR(s,D.r,D.j,D.k)}}
A.a_2.prototype={
R(d){return 4278190080},
k(d){return B.r(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.Y(e)!==B.r(this))return!1
return e instanceof A.a_2},
gp(d){return this.R(0)}}
A.avg.prototype={
I(){return"PdfPageMode."+this.b}}
A.ava.prototype={
alz(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bem()
r.e!==$&&B.au()
p=r.e=new A.a_9(p,new A.avc(r),!1,i)
x=B.b([],y.f)
w=y.N
v=y.K
u=A.v6(B.aq(["/Type",C.k6w],w,v),v)
t=r.b++
s=y.s
u=new A.a_8(x,r,t,0,u,p,B.b([],s),q,q,0)
t=r.c
t.E(0,u)
v=A.v6(B.aq(["/Type",C.k6B],w,v),v)
x=r.b++
p=new A.a_1(u,f,r,x,0,v,p,B.b([],s),q,q,0)
t.E(0,p)
r.d!==$&&B.au()
r.d=p},
gaHD(){var x,w,v,u=this.as
if(u==null){x=$.bc8()
u=new B.c9(new B.bE(Date.now(),0,!1).wh())
w=J.kp(32,y.S)
for(v=0;v<32;++v)w[v]=x.A3(256)
u=this.as=new Uint8Array(B.cn(D.t5.eq(u.a2(u,w)).a))}return u},
Nr(d,e){return this.aE_(d,!1)},
aE_(d,e){var x=0,w=B.I(y.H),v=this,u,t,s,r,q,p,o,n,m
var $async$Nr=B.J(function(f,g){if(f===1)return B.F(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.HQ(null,y.K)
n=B.aE(y.a)
m=B.b([],y.s)
for(u=v.c.gT(0),t=new B.iW(u,new A.avb()),s=o.a;t.q();){r=u.gN()
r.q7()
if(r instanceof A.a_7)s.m(0,"/Info",new A.e4(r.a,r.b))
n.E(0,r)}q=new A.qO(v.gaHD(),C.k6J,!1)
s.m(0,"/ID",A.a_0(B.b([q,q],y.E),y.aI))
u=v.d
u===$&&B.a()
new A.a_a(o,n,p,m,null,null,0).lz(u,d)
return B.G(null,w)}})
return B.H($async$Nr,w)},
Ig(d){return this.afA(!1)},
afA(d){var x=0,w=B.I(y.p),v,u=this
var $async$Ig=B.J(function(e,f){if(e===1)return B.F(f,w)
for(;;)switch(x){case 0:v=A.aWl(new A.avd(u,!1),y.p)
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$Ig,w)}}
A.jG.prototype={
hy(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.cV(B.aZ(f,32,!1,y.S))
f+=2}e.cV(new B.c9("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.dR(1)
s=e.a
r=e.b++
s.$flags&2&&B.u(s)
s[r]=10
if(!(t instanceof A.ce)&&!(t instanceof A.jG)){s=B.aZ(f,32,!1,v)
e.dR(f)
D.u.oG(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.dH||t instanceof A.qO||t instanceof A.jG||t instanceof A.ce)
else s=!1
if(s){e.dR(1)
s=e.a
r=e.b++
s.$flags&2&&B.u(s)
s[r]=32}}t.hy(d,e,f)}if(w)e.k_(10)}if(f!=null)e.cV(B.aZ(f-2,32,!1,y.S))
e.cV(new B.c9("]"))},
ad9(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.aq9(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.q)(u),++v)x.m(0,u[v],!0)
D.c.U(u)
D.c.P(u,new B.b6(x,B.k(x).i("b6<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.jG)return this.a===e.a
return!1},
gp(d){return B.f9(this.a)}}
A.RA.prototype={
eq(d){var x,w,v,u,t,s=d.length,r=D.d.bp(s+3,4),q=new Uint8Array(r*5+2)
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
continue}for(t=4;t>=0;--t){q[x+t]=33+D.d.M(u,85)
u=u/85|0}if(r<4){x+=r+1
break}w+=4
x+=5}v=x+1
q[x]=126
q[v]=62
return D.u.d7(q,0,v+1)}}
A.bU.prototype={
k(d){var x=null,w=new A.zM(new Uint8Array(65536))
this.hy(new A.dT(0,0,this,C.k6I,B.b([],y.s),x,x,0,y.a),w,x)
return B.oT(D.u.d7(w.a,0,w.b),0,x)}}
A.v5.prototype={
hy(d,e,f){e.cV(new B.c9("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.v5)return!0
return!1},
gp(d){return 218159}}
A.a_4.prototype={}
A.ce.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
hy(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.cV(B.aZ(f,32,!1,y.S))
e.cV(C.aOw)
w.b=0
w.c=1
if(x){e.k_(10)
w.a=f+2
x=this.a
w.b=new B.b6(x,B.k(x).i("b6<1>")).kD(0,0,new A.av8())}this.a.aR(0,new A.av9(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.cV(B.aZ(f,32,!1,y.S))}e.cV(C.aON)},
al(d){return this.a.al(d)},
bC(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dv(x,x.r,x.e),v=this.a;w.q();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.jG&&s instanceof A.jG){D.c.P(s.a,t.a)
s.ad9()}else if(t instanceof A.ce&&s instanceof A.ce)s.bC(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.ce)return this.a===e.a
return!1},
gp(d){return B.f9(this.a)}}
A.HR.prototype={
hy(d,e,f){var x,w,v=this,u="/Filter",t=A.HQ(v.a,y.K),s=t.a
if(s.al(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.cn(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,C.k6u)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.RA().eq(x)
s.m(0,u,C.k6t)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.f8(x.length))
t.hy(d,e,f)
if(f!=null)e.k_(10)
e.cV(new B.c9("stream\n"))
e.cV(x)
e.cV(new B.c9("\nendstream"))}}
A.e4.prototype={
hy(d,e,f){e.cV(new B.c9(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.e4)return this.a===e.a&&this.b===e.b
return!1},
gp(d){return D.d.gp(this.a)+D.d.gp(this.b)}}
A.dH.prototype={
hy(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.cV(new B.c9(s))
return}u=B.b([],y.t)
for(s=new B.c9(s),r=y.V,s=new B.bx(s,s.gC(0),r.i("bx<bf.E>")),r=r.i("bf.E");s.q();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
D.c.P(u,new B.c9(D.e.je(D.d.lI(v,16),2,"0")))}else u.push(v)}e.cV(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.dH)return this.a===e.a
return!1},
gp(d){return D.e.gp(this.a)}}
A.f8.prototype={
hy(d,e,f){A.b5r(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.f8)return this.a===e.a
return!1},
gp(d){return D.b.gp(this.a)}}
A.iM.prototype={
hy(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.dR(1)
v=e.a
u=e.b++
v.$flags&2&&B.u(v)
v[u]=32}A.b5r(e,x[w])}},
lz(d,e){return this.hy(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.iM)return this.a===e.a
return!1},
gp(d){return B.f9(this.a)}}
A.avl.prototype={
I(){return"PdfVersion."+this.b}}
A.a_9.prototype={}
A.dT.prototype={
aMS(d){var x=d.b
d.cV(new B.c9(""+this.a+" "+this.b+" obj\n"))
this.AR(d)
d.cV(new B.c9("endobj\n"))
return x},
AR(d){this.c.hy(this,d,null)
d.k_(10)}}
A.a9q.prototype={}
A.zM.prototype={
dR(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
D.u.oG(w,0,v)
this.a=w},
k_(d){var x,w
this.dR(1)
x=this.a
w=this.b++
x.$flags&2&&B.u(x)
x[w]=d},
cV(d){var x=this,w=J.ba(d)
x.dR(w.gC(d))
D.u.oG(x.a,x.b,d)
x.b=x.b+w.gC(d)},
aNq(d){var x,w,v,u,t,s=this
if(d.length===0)s.k_(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.c9("% "+u+"\n")
s.dR(t.gC(0))
D.u.oG(s.a,s.b,t)
s.b=s.b+t.gC(0)}}}}
A.avj.prototype={
I(){return"PdfStringFormat."+this.b}}
A.qO.prototype={
azB(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.dR(1)
u=d.a
t=d.b++
u.$flags&2&&B.u(u)
u[t]=92
d.dR(1)
t=d.a
u=d.b++
t.$flags&2&&B.u(t)
t[u]=110
break
case 13:d.dR(1)
u=d.a
t=d.b++
u.$flags&2&&B.u(u)
u[t]=92
d.dR(1)
t=d.a
u=d.b++
t.$flags&2&&B.u(t)
t[u]=114
break
case 9:d.dR(1)
u=d.a
t=d.b++
u.$flags&2&&B.u(u)
u[t]=92
d.dR(1)
t=d.a
u=d.b++
t.$flags&2&&B.u(t)
t[u]=116
break
case 8:d.dR(1)
u=d.a
t=d.b++
u.$flags&2&&B.u(u)
u[t]=92
d.dR(1)
t=d.a
u=d.b++
t.$flags&2&&B.u(t)
t[u]=98
break
case 12:d.dR(1)
u=d.a
t=d.b++
u.$flags&2&&B.u(u)
u[t]=92
d.dR(1)
t=d.a
u=d.b++
t.$flags&2&&B.u(t)
t[u]=102
break
case 40:d.dR(1)
u=d.a
t=d.b++
u.$flags&2&&B.u(u)
u[t]=92
d.dR(1)
t=d.a
u=d.b++
t.$flags&2&&B.u(t)
t[u]=40
break
case 41:d.dR(1)
u=d.a
t=d.b++
u.$flags&2&&B.u(u)
u[t]=92
d.dR(1)
t=d.a
u=d.b++
t.$flags&2&&B.u(t)
t[u]=41
break
case 92:d.dR(1)
u=d.a
t=d.b++
u.$flags&2&&B.u(u)
u[t]=92
d.dR(1)
t=d.a
u=d.b++
t.$flags&2&&B.u(t)
t[u]=92
break
default:d.dR(1)
u=d.a
t=d.b++
u.$flags&2&&B.u(u)
u[t]=v}}},
a_H(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.k_(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.dR(1)
t=d.a
s=d.b++
t.$flags&2&&B.u(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.dR(1)
t=d.a
s=d.b++
t.$flags&2&&B.u(t)
t[s]=u}d.k_(62)
break
case 1:d.k_(40)
this.azB(d,e)
d.k_(41)
break}},
hy(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a_H(e,x.a)
x.a_H(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.qO)return this.a===e.a
return!1},
gp(d){return B.f9(this.a)}}
A.a_3.prototype={
I(){return"PdfCrossRefEntryType."+this.b}}
A.ky.prototype={
anR(d,e,f){var x,w,v={}
v.a=e
x=new A.avp(v,d)
w=f[0]
x.$2(w,this.e===C.lS?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.ky)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gp(d){return this.c}}
A.a_a.prototype={
a3o(d,e,f){var x,w,v,u,t,s
d.cV(new B.c9(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.q)(f),++w){v=f[w]
u=D.e.je(D.d.k(v.c),10,"0")
t=D.e.je(D.d.k(v.b),5,"0")
s=v.e===C.lS?" n ":" f "
s=new B.c9(u+" "+t+s)
d.dR(s.gC(0))
D.u.oG(d.a,d.b,s)
d.b=d.b+s.gC(0)
d.dR(1)
s=d.a
t=d.b++
s.$flags&2&&B.u(s)
s[t]=10}},
hy(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.cV(new B.c9("%PDF-"+B.n(x)+"\n"))
e.cV(C.cen)
e.aNq("https://github.com/DavBfr/dart_pdf")
w=B.b([],y.d)
for(v=n.b,v=B.c7(v,v.r,B.k(v).c),u=v.$ti.c;v.q();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.c9(""+r+" "+q+" obj\n")
e.dR(p.gC(0))
D.u.oG(e.a,e.b,p)
e.b=e.b+p.gC(0)
t.AR(e)
t=new B.c9("endobj\n")
e.dR(t.gC(0))
D.u.oG(e.a,e.b,t)
e.b=e.b+t.gC(0)
w.push(new A.ky(s,C.lS,r,q))}n.a.a.m(0,"/Root",new A.e4(d.a,d.b))
switch(m){case 0:o=n.ayd(d,e,w)
break
case 1:o=n.ayc(d,e,w)
break
default:o=null}e.cV(new B.c9("startxref\n"+B.n(o)+"\n%%EOF\n"))},
lz(d,e){return this.hy(d,e,null)},
ayd(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
D.c.eH(f,new A.avo())
x=Math.max(o.c,D.c.gaq(f).a+1)
w=B.b([],y.d)
w.push(C.k6L)
v=e.b
e.cV(new B.c9("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.q)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a3o(e,t,w)
D.c.U(w)
t=p}w.push(q)}o.a3o(e,t,w)
e.cV(new B.c9("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.f8(x))
u.hy(d,e,null)
e.k_(10)
return v},
ayc(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
D.c.eH(f,new A.avm())
x=Math.max(this.c,D.c.gaq(f).a+1)
w=x+1
f.push(new A.ky(i,C.lS,x,0))
v=this.a.a
v.m(0,"/Type",C.k6z)
v.m(0,"/Size",new A.f8(w))
u=y.t
t=B.b([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.q)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.aZa(t))
n=B.b([1,Math.max(1,D.d.bp(D.d.gaEV(i)+7,8)),1],u)
v.m(0,"/W",A.aZa(n))
m=D.c.k0(n,new A.avn())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.q)(f),++p)k=f[p].anR(l,k,n)
j=e.b
new A.dT(x,0,A.b5o(!0,J.cY(D.aO.gaF(l)),!1,!1,v),d.d,B.b([],y.s),null,null,0,y.q).aMS(e)
return j}}
A.a9s.prototype={}
A.a_5.prototype={
q7(){var x,w,v
this.Bw()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aPU())}}
A.avk.prototype={
I(){return"PdfTextRenderingMode."+this.b}}
A.C8.prototype={}
A.a_6.prototype={
aFu(){this.e.cV(new B.c9("W n "))},
ac8(){var x=this.c
if(!x.gW(0)){this.e.cV(new B.c9("Q "))
this.b=x.k5(0)}},
Tj(){var x,w
this.e.cV(new B.c9("q "))
x=this.b
x===$&&B.a()
w=new B.bp(new Float64Array(16))
w.bT(x.a)
this.c.hn(new A.C8(w))},
aHG(d,e,f,g,h){var x=this.d,w=x.a6X$,v="/I"+d.a
if(!w.al(v))w.m(0,v,d)
w=this.e
w.cV(new B.c9("q "))
switch(d.y2.a){case 0:new A.iM(B.b([g,0,0,h,e,f],y.n)).lz(x,w)
break
case 1:new A.iM(B.b([-g,0,0,h,g+e,f],y.n)).lz(x,w)
break
case 2:new A.iM(B.b([-g,0,0,-h,g+e,h+f],y.n)).lz(x,w)
break
case 3:new A.iM(B.b([g,0,0,-h,e,h+f],y.n)).lz(x,w)
break
case 4:new A.iM(B.b([0,-h,-g,0,g+e,h+f],y.n)).lz(x,w)
break
case 5:new A.iM(B.b([0,-h,g,0,e,h+f],y.n)).lz(x,w)
break
case 6:new A.iM(B.b([0,h,g,0,e,f],y.n)).lz(x,w)
break
case 7:new A.iM(B.b([0,h,-g,0,g+e,f],y.n)).lz(x,w)
break}w.cV(new B.c9(" cm "+v+" Do Q "))
x.Pr$=!0},
aHH(d,e,f,g){var x=this.e
new A.iM(B.b([d,e,f,g],y.h)).lz(this.d,x)
x.cV(new B.c9(" re "))}}
A.a_1.prototype={
q7(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.Bw()
x=i.c.a
x.m(0,"/Version",new A.dH("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.e4(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.e4(w.a,w.b))
x.m(0,"/PageMode",new A.dH(C.jJy[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.a()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.q)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].ga3M().gaPm()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.HQ(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.m
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.f8((D.b.R((u==null?C.k6F:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a_0(null,y.K)
x.m(0,"/Fields",u)}y.j.a(u)
s=y.K
q=A.HQ(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.q)(v),++t){m=v[t]
m.ga3M()
l=m.ga3M()
k=B.aq([l.gFB().gGG(),l.gFB().aNE()],o,s)
n.P(0,k)
j=m.aNE()
if(!D.c.t(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.v6(B.aq(["/Font",q],o,w),w))}}}
A.ave.prototype={}
A.avf.prototype={
I(){return"PdfImageOrientation."+this.b}}
A.HS.prototype={
gcJ(){return this.y2.a>=4?this.y1:this.x1},
gbd(){return this.y2.a<4?this.y1:this.x1},
AR(d){this.ahX(d)
return}}
A.a_7.prototype={}
A.eP.prototype={
q7(){},
k(d){return B.r(this).k(0)+" "+this.c.k(0)}}
A.zL.prototype={
AR(d){var x=this,w=x.cx
w=A.b5o(!0,D.u.d7(w.a,0,w.b),!0,x.cy,x.c.a)
w.hy(x,d,null)
d.k_(10)}}
A.avh.prototype={
I(){return"PdfPageRotation."+this.b}}
A.HT.prototype={
q7(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.ajP()
x=q.x.d
x===$&&B.a()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.e4(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.aZa(B.b([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.q)(x),++t){s=x[t]
if(!u.h(0,s).d.Pr$)s.y=!1}v=B.a0(x).i("aQ<1>")
x=B.Q(new B.aQ(x,new A.avi(),v),v.i("l.E"))
r=A.b5n(x)
if(w.al(p)){x=w.h(0,p)
x.toString
if(x instanceof A.jG)D.c.rW(r.a,0,new B.cE(x.a,y.ci))
else if(x instanceof A.e4)D.c.i3(r.a,0,x)}r.ad9()
x=r.a
v=x.length
if(v===1)w.m(0,p,D.c.gab(x))
else if(v!==0)w.m(0,p,r)}}
A.NB.prototype={
q7(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.Bw()
x=y.K
w=A.HQ(p,x)
if(q.Pr$)w.a.m(0,"/ProcSet",A.a_0(C.hHD,y.bm))
v=q.aIe$
if(v.a!==0)w.a.m(0,"/Font",A.av6(v))
v=q.aIf$
if(v.a!==0)w.a.m(0,"/Shading",A.av6(v))
v=q.aIg$
if(v.a!==0)w.a.m(0,"/Pattern",A.av6(v))
v=q.a6X$
if(v.a!==0)w.a.m(0,"/XObject",A.av6(v))
v=q.x
if(v.y!=null&&!q.c.a.al("/Group")){q.c.a.m(0,"/Group",A.v6(B.aq(["/Type",C.k6y,"/S",C.k6E,"/CS",C.GH,"/I",new A.v5(!1),"/K",new A.v5(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.b([],y.O)
x=A.HQ(p,x)
t=v.b++
s=v.e
s===$&&B.a()
s=new A.a_5(u,v,t,0,x,s,B.b([],y.s),p,p,0)
v.c.E(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.e4(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.al(o)){r=x.h(0,o)
if(r instanceof A.ce){r.bC(w)
return}}x.m(0,o,w)}}}
A.a_8.prototype={
q7(){var x,w
this.Bw()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.b5n(x))
w.m(0,"/Count",new A.f8(x.length))}}
A.zN.prototype={
alA(d,e,f){this.c.a.m(0,"/Subtype",new A.dH(e))}}
A.HU.prototype={
k(d){var x=this
return B.r(x).k(0)+" "+B.n(x.a)+"x"+B.n(x.b)+" margins:"+B.n(x.e)+", "+B.n(x.c)+", "+B.n(x.f)+", "+B.n(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.HU))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gp(d){return D.e.gp(this.k(0))}}
A.fv.prototype={
k(d){return"PdfPoint("+B.n(this.a)+", "+B.n(this.b)+")"}}
A.aZc.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.HV.prototype={
k(d){var x=this
return"PdfRect("+B.n(x.a)+", "+B.n(x.b)+", "+B.n(x.c)+", "+B.n(x.d)+")"},
aA(d,e){var x=this
return new A.HV(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.ahk.prototype={
I(){return"BoxFit."+this.b}}
A.ak4.prototype={
kS(){var x=0,w=B.I(y.p),v,u=this
var $async$kS=B.J(function(d,e){if(d===1)return B.F(e,w)
for(;;)switch(x){case 0:x=3
return B.B(u.Dk(!1),$async$kS)
case 3:x=4
return B.B(u.a.Ig(!1),$async$kS)
case 4:v=e
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$kS,w)},
Dk(d){return this.azu(!1)},
azu(a7){var x=0,w=B.I(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$Dk=B.J(function(a8,a9){if(a8===1)return B.F(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.v,p=y.B,o=y.bv,n=y.e,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.ap($.at,m)
j.a=8
j.c=null
x=7
return B.B(j,$async$Dk)
case 7:j=k.c
i=A.bk2(j.x,!1,null)
h=i.cx
g=new A.a_6(new B.uA(B.aZ(B.b4z(null),null,!1,o),n),j,h)
g.b=new A.C8(B.dm())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.c9("0 Tr ")
h.dR(j.gC(0))
D.u.oG(h.a,h.b,j)
h.b=h.b+j.gC(0)
j=k.a
f=j.ga9B()
h=j.gGF()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.RZ(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.RZ(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.b6R(null,C.Oy,C.kcu,null,C.kcr,1,null,new A.u7(C.M4),new A.u7(C.M5),C.fWG,new A.u7(C.M6),new A.u7(C.M3),12,C.Tu,C.Tv,1,!1,0,0,C.k6K,1).aGY(null,null,null,null,null,null)
a2=a1.w
a1.a5n(5)
a1.a5n(5)
a1.nY(a2*2)
a1.nY(a2*1.5)
a1.nY(a2*1.4)
a1.nY(a2*1.3)
a1.nY(a2*1.2)
a1.nY(a2*1.1)
h=a2*0.8
a1.aGJ(h,C.fE)
a1.nY(h)
a3=new A.a2a()
e.toString
h=B.ep(null,null,null,q,p)
d=B.b([a3],s)
a4=new A.y5(e,g,h,r,new A.aNB()).aK7(d)
a5=k.b.$1(a4)
a6=k.aKX(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.HU(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gGF()}k.b5(a5,a4)
case 5:u.length===t||(0,B.q)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.G(null,w)}})
return B.H($async$Dk,w)}}
A.hu.prototype={
I(){return"Type1Fonts."+this.b}}
A.u7.prototype={
k(d){var x=C.k2j.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.RZ.prototype={
k(d){return"BoxConstraint <0, "+B.n(this.b)+"> <0, "+B.n(this.d)+">"}}
A.aku.prototype={
gh9(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+D.b.ar(u,1)+")"
return"EdgeInsets("+D.b.ar(u,1)+", "+D.b.ar(v.b,1)+", "+D.b.ar(x,1)+", "+D.b.ar(v.d,1)+")"}}
A.F6.prototype={
a2(d,e){var x=this
return new A.F6(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.agf.prototype={}
A.age.prototype={
k(d){return A.beX(0,0)}}
A.VF.prototype={}
A.FV.prototype={
H2(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.ajp(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.a()
u=new B.bp(new Float64Array(16))
u.bT(v.a)
v=x.a
t=x.b
s=new B.c_(new Float64Array(3))
s.eg(v,t,0)
r=u.jn(s)
s=t+x.d
q=new B.c_(new Float64Array(3))
q.eg(v,s,0)
p=u.jn(q)
x=v+x.c
v=new B.c_(new Float64Array(3))
v.eg(x,t,0)
o=u.jn(v)
v=new B.c_(new Float64Array(3))
v.eg(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.jn(v).a
q=y.n
n=B.b([s[0],x[0],t[0],v[0]],q)
m=B.b([s[1],x[1],t[1],v[1]],q)
D.c.k0(n,C.rK)
D.c.k0(m,C.rK)
D.c.k0(n,D.jz)
D.c.k0(m,D.jz)
q=a2.b
x=q.e
v=a3.d
B.tZ(v)
l=x.a.get(v)
if(l==null){l=B.o(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,C.Kp)
if(x==null){x=q.aF6(a3,null,null)
l.m(0,C.Kp,x)}v=a2.a
t=v.c
s=v.d
q=x.gcJ()
k=x.gbd()
j=A.b9V(a2.c,new A.fv(q/1,k/1),new A.fv(t,s))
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
w.Tj()
w.aHH(s,v,f,t)
w.aFu()
w.aHG(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gcJ()*a0,x.gbd()*a1)
w.ac8()}}
A.aoU.prototype={
gcJ(){return this.d.a>=4?this.c:this.b},
gbd(){return this.d.a<4?this.c:this.b}}
A.aoT.prototype={
aF6(d,e,f){if(f==null||f>=this.f.gcJ())return A.b5q(d.d,this.f)
return A.b5q(d.d,A.ba7(this.f,null,null,C.dc,!1,null,f))}}
A.axa.prototype={}
A.HL.prototype={
I(){return"PageOrientation."+this.b}}
A.ZK.prototype={
gol(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gRF(){var x=this.a.ga9B()
return x},
aKX(d,e,f){var x,w,v,u,t,s,r=this,q=r.gRF()
q.toString
x=f.b
w=x<1/0?x:A.b2v(d.b.gcJ(),0,x)
x=f.d
v=x<1/0?x:A.b2v(d.b.gbd(),0,x)
x=d.b
x=A.b9V(d.c,new A.fv(x.gcJ(),x.gbd()),new A.fv(w,v)).b
u=x.a
x=x.b
d.a=new A.HV(0,0,u,x)
t=r.gol().a===1/0?u+q.a+q.c:r.gol().a
s=r.gol().b===1/0?x+q.b+q.d:r.gol().b
d.a=new A.HV(q.a,s-x-q.b,u,x)
return new A.fv(t,s)},
b5(d,e){var x,w,v,u,t=this,s=t.gRF()
s.toString
t.gol()
s.gh9()
t.gol()
if(t.a.gGF()){s=t.gRF()
s.toString
x=e.b
x.Tj()
w=B.dm()
w.wa(-1.5707963267948966)
v=s.b
w.dg(-t.gol().b-s.a+v,-t.gol().b+t.gol().a+v-s.c,0,1)
u=w.a
s=x.e
new A.iM(B.b([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).lz(x.d,s)
s.cV(new B.c9(" cm "))
s=x.b
s===$&&B.a()
s.a.e4(w)
d.H2(e)
x.ac8()}else d.H2(e)}}
A.auP.prototype={
gGF(){var x,w=this.b
if(w===C.k6c){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===C.k6d){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
ga9B(){var x=this.c
if(this.gGF())return new A.F6(x.d,x.a,x.b,x.c)
else return x}}
A.VQ.prototype={
I(){return"FontWeight."+this.b}}
A.VP.prototype={
I(){return"FontStyle."+this.b}}
A.aE3.prototype={
I(){return"TextDecorationStyle."+this.b}}
A.a1W.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a1W))return!1
return this.a===e.a},
gp(d){return D.d.gp(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.b([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+D.c.bV(x,", ")+"])"}}
A.aED.prototype={
EQ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gFB(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.b6R(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aGY(d,e,f,g,h,i){var x=null
return this.EQ(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
a5n(d){var x=null
return this.EQ(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
nY(d){var x=null
return this.EQ(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aGJ(d,e){var x=null
return this.EQ(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gFB(){var x,w=this
if(w.x!==C.fE)if(w.y!==C.fD){x=w.c
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.e
if(x==null)x=w.c
if(x==null)x=w.d
return x==null?w.f:x}else if(w.y!==C.fD){x=w.d
if(x==null)x=w.c
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.f
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.c:x}},
k(d){var x=this
return"TextStyle(color:"+x.b.k(0)+" font:"+B.n(x.gFB())+" size:"+B.n(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.n(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.n(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a2a.prototype={}
A.aNB.prototype={}
A.y5.prototype={
aK7(d){var x,w,v,u=this,t=B.ep(null,null,null,y.v,y.B)
t.P(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.q)(d),++w){v=d[w]
t.m(0,B.r(v),v)}x=u.e
return new A.y5(u.a,u.b,t,u.d,x)}}
A.yZ.prototype={}
A.a2I.prototype={
H2(d){}}
var z=a.updateTypes(["w(hF)","~(m,nZ)","w(eP<bU>)","j(ky,ky)","M<j>(M<j>{level:j?,windowBits:j})","~(j,yP)","hF(hF,hF)","FV(y5)","em(em,dT<bU>)","e4(dT<bU>)","f8(aD)","bH<m,e4>(m,dT<bU>)"])
A.aoK.prototype={
$2(d,e){var x=A.b4_(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.aoL.prototype={
$2(d,e){var x=e.cN()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.aoM.prototype={
$2(d,e){var x=A.b4_(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.aWk.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.I9(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.I2(d)/t:s,n=o-v.e
p=p?u.HY(d)/t:s
x=p-v.f
u=q>=4?u.tx(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:241}
A.ap4.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:756}
A.ap3.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:757}
A.aVk.prototype={
$1(d){return A.ba3(d,this.a.a)},
$S:z+0}
A.aVG.prototype={
$1(d){var x=this.a
return d.gcJ()!==x.gcJ()||d.gbd()!==x.gbd()},
$S:z+0}
A.aVW.prototype={
$2(d,e){return e.gcJ()*e.gbd()>d.gcJ()*d.gbd()?e:d},
$S:z+6}
A.aWY.prototype={
$1(d){return d.gzA()},
$S:z+0}
A.aNO.prototype={
$0(){return this.a.x=!0},
$S:0}
A.aNP.prototype={
$0(){return this.a.x=!1},
$S:0}
A.aNQ.prototype={
$0(){var x=this.a
return x.x?null:x.ur(this.b)},
$S:0}
A.aWi.prototype={
$1(d){return new A.FV(this.a,C.ND)},
$S:z+7}
A.aVU.prototype={
$2(d,e){return B.JC(B.b4W(new B.rv(B.aXz(D.aD),new B.dS(new A.aVV(d,e),null),null)),C.kbA)},
$S:758}
A.aVV.prototype={
$1(d){var x=null,w=B.T(d).ax,v=w.p2
w=v==null?w.k2:v
return B.ft(!1,D.W,!0,x,B.iD(new B.aL(D.oc,new B.pL(this.a,this.b,x),x),!0,x),D.n,w,0,x,x,x,x,x,D.bt)},
$S:165}
A.aJ7.prototype={
$1(d){return B.iI(d.iU().E(0,B.x0(this.a.c)),$.bi)},
$S:256}
A.avc.prototype={
$2(d,e){return d},
$S:z+8}
A.avb.prototype={
$1(d){return d.y},
$S:z+2}
A.avd.prototype={
$0(){var x=0,w=B.I(y.p),v,u=this,t
var $async$$0=B.J(function(d,e){if(d===1)return B.F(e,w)
for(;;)switch(x){case 0:t=new A.zM(new Uint8Array(65536))
x=3
return B.B(u.a.Nr(t,u.b),$async$$0)
case 3:v=D.u.d7(t.a,0,t.b)
x=1
break
case 1:return B.G(v,w)}})
return B.H($async$$0,w)},
$S:759}
A.av5.prototype={
$1(d){return new A.e4(d.a,d.b)},
$S:z+9}
A.av4.prototype={
$1(d){return new A.f8(d)},
$S:z+10}
A.av7.prototype={
$2(d,e){return new B.bH(d,new A.e4(e.a,e.b),y.Z)},
$S:z+11}
A.av8.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:760}
A.av9.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.cV(B.aZ(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.cV(new B.c9(d))
if(v.a!=null)if(e instanceof A.ce||e instanceof A.jG)u.k_(10)
else u.cV(B.aZ(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.f8))if(!(e instanceof A.v5))x=e instanceof A.e4
if(x)u.k_(32)}e.hy(w.d,u,v.a)
if(v.a!=null)u.k_(10)},
$S(){return B.k(this.b).i("~(m,ce.T)")}}
A.avp.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=D.d.Bn(e,(d-u-1)*8)
v&2&&B.u(x,9)
x.setUint8(t,s&255);++w.a}},
$S:761}
A.avo.prototype={
$2(d,e){return D.d.bR(d.a,e.a)},
$S:z+3}
A.avm.prototype={
$2(d,e){return D.d.bR(d.a,e.a)},
$S:z+3}
A.avn.prototype={
$2(d,e){return d+e},
$S:762}
A.avi.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.eP.prototype
x.Bw=x.q7
x=A.zL.prototype
x.ahX=x.AR
x=A.NB.prototype
x.ajP=x.q7
x=A.a2I.prototype
x.ajp=x.H2})();(function installTearOffs(){var x=a.installInstanceTearOff
x(A.a4G.prototype,"gaHQ",0,1,null,["$3$level$windowBits","$1"],["a6J","o1"],4,0,0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.y,[A.aLP,A.aGh,A.ajD,A.kP,A.aLe,A.aRh,A.a4G,A.ape,A.auc,A.dL,A.un,A.Vy,A.nZ,A.yP,A.aNj,A.agh,A.WI,A.a_2,A.ava,A.bU,A.a_4,A.a_9,A.a9q,A.zM,A.C8,A.a_6,A.ave,A.HU,A.fv,A.aZc,A.HV,A.ak4,A.u7,A.RZ,A.aku,A.agf,A.VF,A.a2I,A.aoU,A.ZK,A.auP,A.a1W,A.aED,A.yZ,A.aNB,A.y5])
u(A.aTn,A.aGh)
v(B.BG,[A.BC,A.S6,A.mh,A.hD,A.FB,A.qf,A.an1,A.Gi,A.amm,A.avg,A.avl,A.avj,A.a_3,A.avk,A.avf,A.avh,A.ahk,A.hu,A.HL,A.VQ,A.VP,A.aE3])
u(A.apd,A.ape)
u(A.aub,A.auc)
v(B.a8,[A.a7o,A.a6t])
v(B.l,[A.xN,A.xO,A.xP,A.xQ,A.xR,A.xS,A.xU,A.xV,A.xW,A.xX,A.xY,A.tC,A.hF,A.hl,A.v7,A.v8,A.v9,A.va,A.vb,A.vc,A.vd,A.ve,A.vf,A.vg,A.vh,A.vi,A.es])
v(A.tC,[A.aiJ,A.SB])
u(A.Fj,A.un)
v(B.pT,[A.aoK,A.aoL,A.aoM,A.aVW,A.aVU,A.avc,A.av7,A.av8,A.av9,A.avp,A.avo,A.avm,A.avn])
v(B.kd,[A.aWk,A.ap4,A.ap3,A.aVk,A.aVG,A.aWY,A.aWi,A.aVV,A.aJ7,A.avb,A.av5,A.av4,A.avi])
v(A.hl,[A.G_,A.G0,A.G1,A.G2,A.G3,A.G4,A.yR,A.yS,A.yT,A.G5,A.yU,A.o_])
u(A.qN,B.Er)
u(A.a9r,B.y3)
v(B.pS,[A.aNO,A.aNP,A.aNQ,A.avd])
v(A.bU,[A.jG,A.v5,A.ce,A.e4,A.dH,A.f8,A.iM,A.qO,A.a9s])
u(A.RA,B.ca)
u(A.HR,A.ce)
u(A.dT,A.a9q)
u(A.ky,A.e4)
u(A.a_a,A.a9s)
u(A.eP,A.dT)
v(A.eP,[A.a_5,A.a_1,A.zL,A.a_7,A.NB,A.a_8])
u(A.zN,A.zL)
u(A.HS,A.zN)
u(A.HT,A.NB)
u(A.F6,A.aku)
u(A.age,A.agf)
u(A.FV,A.a2I)
u(A.aoT,A.aoU)
u(A.axa,A.aoT)
u(A.a2a,A.yZ)
x(A.a9q,A.a_4)
x(A.a9s,A.a_4)
w(A.NB,A.ave)})()
B.adF(b.typeUniverse,JSON.parse('{"a7o":{"a8":[],"e":[]},"xN":{"bX":[],"l":["aD"],"l.E":"aD"},"xO":{"bX":[],"l":["aD"],"l.E":"aD"},"xP":{"bX":[],"l":["aD"],"l.E":"aD"},"xQ":{"bX":[],"l":["aD"],"l.E":"aD"},"xR":{"bX":[],"l":["aD"],"l.E":"aD"},"xS":{"bX":[],"l":["aD"],"l.E":"aD"},"xU":{"bX":[],"l":["aD"],"l.E":"aD"},"xV":{"bX":[],"l":["aD"],"l.E":"aD"},"xW":{"bX":[],"l":["aD"],"l.E":"aD"},"xX":{"bX":[],"l":["aD"],"l.E":"aD"},"xY":{"bX":[],"l":["aD"],"l.E":"aD"},"tC":{"bX":[],"l":["aD"],"l.E":"aD"},"aiJ":{"bX":[],"l":["aD"],"l.E":"aD"},"SB":{"bX":[],"l":["aD"],"l.E":"aD"},"hF":{"l":["bV"],"l.E":"bV"},"hl":{"l":["bV"]},"G_":{"hl":[],"l":["bV"],"l.E":"bV"},"G0":{"hl":[],"l":["bV"],"l.E":"bV"},"G1":{"hl":[],"l":["bV"],"l.E":"bV"},"G2":{"hl":[],"l":["bV"],"l.E":"bV"},"G3":{"hl":[],"l":["bV"],"l.E":"bV"},"G4":{"hl":[],"l":["bV"],"l.E":"bV"},"yR":{"hl":[],"l":["bV"],"l.E":"bV"},"yS":{"hl":[],"l":["bV"],"l.E":"bV"},"yT":{"hl":[],"l":["bV"],"l.E":"bV"},"G5":{"hl":[],"l":["bV"],"l.E":"bV"},"yU":{"hl":[],"l":["bV"],"l.E":"bV"},"o_":{"hl":[],"l":["bV"],"l.E":"bV"},"v7":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"v8":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"v9":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"va":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"vb":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"vc":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"vd":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"ve":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"vf":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"vg":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"vh":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"vi":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"es":{"bV":[],"bX":[],"l":["aD"],"l.E":"aD"},"WI":{"bF":[]},"qN":{"X":[],"e":[]},"a9r":{"a2":["qN"]},"a6t":{"a8":[],"e":[]},"jG":{"bU":[]},"RA":{"ca":["em","em"],"ca.S":"em","ca.T":"em"},"v5":{"bU":[]},"ce":{"bU":[],"ce.T":"1"},"HR":{"ce":["bU"],"bU":[],"ce.T":"bU"},"e4":{"bU":[]},"dH":{"bU":[]},"f8":{"bU":[]},"iM":{"bU":[]},"qO":{"bU":[]},"ky":{"e4":[],"bU":[]},"a_a":{"bU":[]},"a_5":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"a_1":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"HS":{"zN":[],"eP":["ce<bU>"],"dT":["ce<bU>"]},"a_7":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"eP":{"dT":["1"]},"zL":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"HT":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"a_8":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"zN":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"a2a":{"yZ":[]},"bV":{"bX":[],"l":["aD"]},"bjX":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"bjZ":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"bk4":{"eP":["ce<bU>"],"dT":["ce<bU>"]},"bk6":{"eP":["ce<bU>"],"dT":["ce<bU>"]}}'))
var y=(function rtii(){var x=B.ab
return{x:x("ja"),J:x("iq"),F:x("dr<ch?>"),Q:x("f0"),V:x("c9"),G:x("bX"),U:x("bI<hD,j>"),W:x("f4<a2<X>>"),P:x("nZ"),r:x("yP"),I:x("hl"),X:x("o_"),B:x("yZ"),g:x("p<hF>"),T:x("p<yZ>"),w:x("p<ZK>"),R:x("p<bjX>"),O:x("p<bx4>"),Y:x("p<eP<bU>>"),f:x("p<HT>"),E:x("p<qO>"),d:x("p<ky>"),C:x("p<bV>"),_:x("p<oC>"),s:x("p<m>"),D:x("p<e>"),n:x("p<t>"),t:x("p<j>"),h:x("p<aD>"),c:x("br<a2<X>>"),e:x("uA<C8>"),L:x("M<j>"),Z:x("bH<m,e4>"),i:x("bb"),o:x("jE"),j:x("jG<bU>"),K:x("bU"),m:x("ce<bU>"),u:x("bjZ"),k:x("a_6"),az:x("HS"),z:x("e4"),bm:x("dH"),ac:x("f8"),a:x("dT<bU>"),q:x("dT<HR>"),M:x("eP<bU>"),cC:x("bk4"),b0:x("bk6"),aI:x("qO"),aY:x("zN"),bq:x("+(j?,j?)"),A:x("oC"),N:x("m"),v:x("hQ"),p:x("em"),ci:x("cE<e4>"),l:x("e"),d4:x("ap<~>"),cB:x("Cs"),y:x("w"),S:x("j"),at:x("ja?"),b:x("f8?"),bv:x("C8?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.ND=new A.ahk(0,"fill")
C.rJ=new A.S6(0,"littleEndian")
C.nn=new A.S6(1,"bigEndian")
C.rK=new B.iF(B.bu4(),B.ab("iF<t>"))
C.kmq=new A.age()
C.Oy=new A.a_2()
C.OT=new A.a4G()
C.nt=new A.mh(0,"rgba")
C.t7=new A.mh(1,"bgra")
C.t8=new A.mh(2,"abgr")
C.t9=new A.mh(3,"argb")
C.nu=new A.mh(4,"rgb")
C.ta=new A.mh(5,"bgr")
C.tb=new A.mh(6,"grayAlpha")
C.tc=new A.mh(7,"red")
C.SD=new A.F6(0,0,0,0)
C.SY=new B.am(16,16,16,96)
C.GJ=new A.fv(0,0)
C.Tm=new A.VF(C.GJ,C.GJ)
C.Ts=new A.amm(2,"both")
C.Tu=new A.VP(0,"normal")
C.fD=new A.VP(1,"italic")
C.Tv=new A.VQ(0,"normal")
C.fE=new A.VQ(1,"bold")
C.eN=new A.FB(0,"uint")
C.kp=new A.FB(1,"int")
C.kq=new A.FB(2,"float")
C.fF=new A.hD(0,"uint1")
C.fG=new A.hD(1,"uint2")
C.fH=new A.hD(10,"float32")
C.fI=new A.hD(11,"float64")
C.fJ=new A.hD(2,"uint4")
C.c4=new A.hD(3,"uint8")
C.ig=new A.hD(4,"uint16")
C.ih=new A.hD(5,"uint32")
C.ii=new A.hD(6,"int8")
C.ij=new A.hD(7,"int16")
C.ik=new A.hD(8,"int32")
C.fK=new A.hD(9,"float16")
C.ks=new A.an1(2,"sequence")
C.TR=new B.bO(57857,"MaterialIcons",null,!1)
C.Ur=new B.i4(C.TR,null,null,null,null)
C.A=new A.qf(0,"none")
C.aM=new A.qf(2,"ascii")
C.av=new A.qf(3,"short")
C.c5=new A.qf(4,"long")
C.cW=new A.qf(5,"rational")
C.kz=new A.qf(7,"undefined")
C.dc=new A.Gi(0,"nearest")
C.V_=new A.Gi(1,"linear")
C.V0=new A.Gi(3,"average")
C.a9f=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
C.adn=x([252,243,207,63],y.t)
C.ahP=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
C.aje=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
C.aOw=x([60,60],y.t)
C.aON=x([62,62],y.t)
C.aOW=x([63,207,243,252],y.t)
C.bge=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
C.bCQ=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
C.cen=x([37,194,165,194,177,195,171,10],y.t)
C.cmX=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
C.cxX=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
C.d_8=x([254,253,251,247,239,223,191,127],y.t)
C.d1T=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
C.d2Z=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
C.fWG=x([],B.ab("p<u7>"))
C.k6C=new A.dH("/PDF")
C.k6D=new A.dH("/Text")
C.k6v=new A.dH("/ImageB")
C.k6A=new A.dH("/ImageC")
C.hHD=x([C.k6C,C.k6D,C.k6v,C.k6A],B.ab("p<dH>"))
C.di=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
C.hYT=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
C.jJy=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
C.k4z={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
C.FZ=new B.ad(C.k4z,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.ab("ad<m,j>"))
C.khl=new A.hu(0,"courier")
C.khm=new A.hu(1,"courierBold")
C.khr=new A.hu(2,"courierBoldOblique")
C.khs=new A.hu(3,"courierOblique")
C.M3=new A.hu(4,"helvetica")
C.M4=new A.hu(5,"helveticaBold")
C.M5=new A.hu(6,"helveticaBoldOblique")
C.M6=new A.hu(7,"helveticaOblique")
C.kht=new A.hu(8,"times")
C.khu=new A.hu(9,"timesBold")
C.khn=new A.hu(10,"timesBoldItalic")
C.kho=new A.hu(11,"timesItalic")
C.khp=new A.hu(12,"symbol")
C.khq=new A.hu(13,"zapfDingbats")
C.k2j=new B.bI([C.khl,"Courier",C.khm,"Courier-Bold",C.khr,"Courier-BoldOblique",C.khs,"Courier-Oblique",C.M3,"Helvetica",C.M4,"Helvetica-Bold",C.M5,"Helvetica-BoldOblique",C.M6,"Helvetica-Oblique",C.kht,"Times-Roman",C.khu,"Times-Bold",C.khn,"Times-BoldItalic",C.kho,"Times-Italic",C.khp,"Symbol",C.khq,"ZapfDingbats"],B.ab("bI<hu,m>"))
C.Gm=new B.bI([C.fF,1,C.fG,3,C.fJ,15,C.c4,255,C.ig,65535,C.ih,4294967295,C.ii,127,C.ij,32767,C.ik,2147483647,C.fK,1,C.fH,1,C.fI,1],y.U)
C.k46=new B.bI([C.fF,1,C.fG,1,C.fJ,1,C.c4,1,C.ig,2,C.ih,4,C.ii,1,C.ij,2,C.ik,4,C.fK,2,C.fH,4,C.fI,8],y.U)
C.k6b=new A.HL(0,"natural")
C.k6c=new A.HL(1,"landscape")
C.k6d=new A.HL(2,"portrait")
C.lS=new A.a_3(1,"inUse")
C.GG=new A.avf(0,"topLeft")
C.GH=new A.dH("/DeviceRGB")
C.k6s=new A.dH("/Page")
C.k6t=new A.dH("/ASCII85Decode")
C.k6u=new A.dH("/FlateDecode")
C.k6w=new A.dH("/Pages")
C.k6x=new A.dH("/DeviceGray")
C.k6y=new A.dH("/Group")
C.k6z=new A.dH("/XRef")
C.k6B=new A.dH("/Catalog")
C.k6E=new A.dH("/Transparency")
C.k6F=new A.f8(0)
C.GI=new A.f8(8)
C.k6G=new A.HU(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
C.k6H=new A.avg(0,"none")
C.kmM=new A.avh(0,"none")
C.GK=new A.avl(1,"pdf_1_5")
C.k6I=new A.a_9(null,null,!1,C.GK)
C.k6J=new A.avj(0,"binary")
C.k6K=new A.avk(0,"fill")
C.k6r=new A.a_3(0,"free")
C.k6L=new A.ky(0,C.k6r,0,65535)
C.Kp=new B.N(null,null)
C.KU=new B.cS([C.fK,C.fH,C.fI],B.ab("cS<hD>"))
C.kbA=new B.K(640,905)
C.kcr=new A.aE3(0,"solid")
C.kcu=new A.a1W(0)
C.mN=new A.BC(0,"none")
C.kkZ=new A.BC(1,"partial")
C.kl_=new A.BC(2,"full")
C.jd=new A.BC(3,"finish")
C.kmn=new A.aTn(null)})();(function staticFields(){$.mk=B.c0()
$.b9M=null
$.fm=null
$.b3D=B.c0()
$.aZb=B.o(B.ab("t"),y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bxf","bc8",()=>{var v=new A.aLP(B.bjl(8))
v.alJ()
return v})
x($,"byp","b10",()=>B.Hn(C.a9f))
x($,"byo","aX8",()=>B.Hn(C.cxX))
x($,"byn","bcQ",()=>B.Hn(C.aje))
x($,"bym","b1_",()=>B.Hn(C.hYT))
x($,"byj","b0Z",()=>B.Hn(C.bCQ))
x($,"byq","b11",()=>B.Hn(C.cmX))
x($,"byl","bcP",()=>B.Zn(C.ahP))
x($,"byk","bcO",()=>B.Zn(C.bge))
x($,"byC","aXa",()=>B.Zn(C.d1T))
x($,"byA","b13",()=>B.Zn(C.d2Z))
x($,"byB","bcW",()=>A.b_j($.aXa(),$.b10(),257,286,15))
x($,"byz","bcV",()=>A.b_j($.b13(),$.aX8(),0,30,15))
x($,"byy","bcU",()=>A.b_j(null,$.bcQ(),0,19,7))
x($,"bB4","b1B",()=>{var v=null,u="ISOSpeed"
return B.aq([11,A.a6("ProcessingSoftware",C.aM,v),254,A.a6("SubfileType",C.c5,1),255,A.a6("OldSubfileType",C.c5,1),256,A.a6("ImageWidth",C.c5,1),257,A.a6("ImageLength",C.c5,1),258,A.a6("BitsPerSample",C.av,1),259,A.a6("Compression",C.av,1),262,A.a6("PhotometricInterpretation",C.av,1),263,A.a6("Thresholding",C.av,1),264,A.a6("CellWidth",C.av,1),265,A.a6("CellLength",C.av,1),266,A.a6("FillOrder",C.av,1),269,A.a6("DocumentName",C.aM,v),270,A.a6("ImageDescription",C.aM,v),271,A.a6("Make",C.aM,v),272,A.a6("Model",C.aM,v),273,A.a6("StripOffsets",C.c5,v),274,A.a6("Orientation",C.av,1),277,A.a6("SamplesPerPixel",C.av,1),278,A.a6("RowsPerStrip",C.c5,1),279,A.a6("StripByteCounts",C.c5,1),280,A.a6("MinSampleValue",C.av,1),281,A.a6("MaxSampleValue",C.av,1),282,A.a6("XResolution",C.cW,1),283,A.a6("YResolution",C.cW,1),284,A.a6("PlanarConfiguration",C.av,1),285,A.a6("PageName",C.aM,v),286,A.a6("XPosition",C.cW,1),287,A.a6("YPosition",C.cW,1),290,A.a6("GrayResponseUnit",C.av,1),291,A.a6("GrayResponseCurve",C.A,v),292,A.a6("T4Options",C.A,v),293,A.a6("T6Options",C.A,v),296,A.a6("ResolutionUnit",C.av,1),297,A.a6("PageNumber",C.av,2),300,A.a6("ColorResponseUnit",C.A,v),301,A.a6("TransferFunction",C.av,768),305,A.a6("Software",C.aM,v),306,A.a6("DateTime",C.aM,v),315,A.a6("Artist",C.aM,v),316,A.a6("HostComputer",C.aM,v),317,A.a6("Predictor",C.av,1),318,A.a6("WhitePoint",C.cW,2),319,A.a6("PrimaryChromaticities",C.cW,6),320,A.a6("ColorMap",C.av,v),321,A.a6("HalftoneHints",C.av,2),322,A.a6("TileWidth",C.c5,1),323,A.a6("TileLength",C.c5,1),324,A.a6("TileOffsets",C.c5,v),325,A.a6("TileByteCounts",C.c5,v),326,A.a6("BadFaxLines",C.A,v),327,A.a6("CleanFaxData",C.A,v),328,A.a6("ConsecutiveBadFaxLines",C.A,v),332,A.a6("InkSet",C.A,v),333,A.a6("InkNames",C.A,v),334,A.a6("NumberofInks",C.A,v),336,A.a6("DotRange",C.A,v),337,A.a6("TargetPrinter",C.aM,v),338,A.a6("ExtraSamples",C.av,v),339,A.a6("SampleFormat",C.av,1),340,A.a6("SMinSampleValue",C.A,v),341,A.a6("SMaxSampleValue",C.A,v),342,A.a6("TransferRange",C.A,v),343,A.a6("ClipPath",C.A,v),512,A.a6("JPEGProc",C.A,v),513,A.a6("JPEGInterchangeFormat",C.A,v),514,A.a6("JPEGInterchangeFormatLength",C.A,v),529,A.a6("YCbCrCoefficients",C.cW,3),530,A.a6("YCbCrSubSampling",C.av,1),531,A.a6("YCbCrPositioning",C.av,1),532,A.a6("ReferenceBlackWhite",C.cW,6),700,A.a6("ApplicationNotes",C.av,1),18246,A.a6("Rating",C.av,1),33421,A.a6("CFARepeatPatternDim",C.A,v),33422,A.a6("CFAPattern",C.A,v),33423,A.a6("BatteryLevel",C.A,v),33432,A.a6("Copyright",C.aM,v),33434,A.a6("ExposureTime",C.cW,1),33437,A.a6("FNumber",C.cW,v),33723,A.a6("IPTC-NAA",C.c5,1),34665,A.a6("ExifOffset",C.A,v),34675,A.a6("InterColorProfile",C.A,v),34850,A.a6("ExposureProgram",C.av,1),34852,A.a6("SpectralSensitivity",C.aM,v),34853,A.a6("GPSOffset",C.A,v),34855,A.a6(u,C.c5,1),34856,A.a6("OECF",C.A,v),34864,A.a6("SensitivityType",C.av,1),34866,A.a6("RecommendedExposureIndex",C.c5,1),34867,A.a6(u,C.c5,1),36864,A.a6("ExifVersion",C.kz,v),36867,A.a6("DateTimeOriginal",C.aM,v),36868,A.a6("DateTimeDigitized",C.aM,v),36880,A.a6("OffsetTime",C.aM,v),36881,A.a6("OffsetTimeOriginal",C.aM,v),36882,A.a6("OffsetTimeDigitized",C.aM,v),37121,A.a6("ComponentsConfiguration",C.kz,v),37122,A.a6("CompressedBitsPerPixel",C.A,v),37377,A.a6("ShutterSpeedValue",C.A,v),37378,A.a6("ApertureValue",C.A,v),37379,A.a6("BrightnessValue",C.A,v),37380,A.a6("ExposureBiasValue",C.A,v),37381,A.a6("MaxApertureValue",C.A,v),37382,A.a6("SubjectDistance",C.A,v),37383,A.a6("MeteringMode",C.A,v),37384,A.a6("LightSource",C.A,v),37385,A.a6("Flash",C.A,v),37386,A.a6("FocalLength",C.A,v),37396,A.a6("SubjectArea",C.A,v),37500,A.a6("MakerNote",C.kz,v),37510,A.a6("UserComment",C.kz,v),37520,A.a6("SubSecTime",C.A,v),37521,A.a6("SubSecTimeOriginal",C.A,v),37522,A.a6("SubSecTimeDigitized",C.A,v),40091,A.a6("XPTitle",C.A,v),40092,A.a6("XPComment",C.A,v),40093,A.a6("XPAuthor",C.A,v),40094,A.a6("XPKeywords",C.A,v),40095,A.a6("XPSubject",C.A,v),40960,A.a6("FlashPixVersion",C.A,v),40961,A.a6("ColorSpace",C.av,1),40962,A.a6("ExifImageWidth",C.av,1),40963,A.a6("ExifImageLength",C.av,1),40964,A.a6("RelatedSoundFile",C.A,v),40965,A.a6("InteroperabilityOffset",C.A,v),41483,A.a6("FlashEnergy",C.A,v),41484,A.a6("SpatialFrequencyResponse",C.A,v),41486,A.a6("FocalPlaneXResolution",C.A,v),41487,A.a6("FocalPlaneYResolution",C.A,v),41488,A.a6("FocalPlaneResolutionUnit",C.A,v),41492,A.a6("SubjectLocation",C.A,v),41493,A.a6("ExposureIndex",C.A,v),41495,A.a6("SensingMethod",C.A,v),41728,A.a6("FileSource",C.A,v),41729,A.a6("SceneType",C.A,v),41730,A.a6("CVAPattern",C.A,v),41985,A.a6("CustomRendered",C.A,v),41986,A.a6("ExposureMode",C.A,v),41987,A.a6("WhiteBalance",C.A,v),41988,A.a6("DigitalZoomRatio",C.A,v),41989,A.a6("FocalLengthIn35mmFilm",C.A,v),41990,A.a6("SceneCaptureType",C.A,v),41991,A.a6("GainControl",C.A,v),41992,A.a6("Contrast",C.A,v),41993,A.a6("Saturation",C.A,v),41994,A.a6("Sharpness",C.A,v),41995,A.a6("DeviceSettingDescription",C.A,v),41996,A.a6("SubjectDistanceRange",C.A,v),42016,A.a6("ImageUniqueID",C.A,v),42032,A.a6("CameraOwnerName",C.aM,v),42033,A.a6("BodySerialNumber",C.aM,v),42034,A.a6("LensSpecification",C.A,v),42035,A.a6("LensMake",C.aM,v),42036,A.a6("LensModel",C.aM,v),42037,A.a6("LensSerialNumber",C.aM,v),42240,A.a6("Gamma",C.cW,1),50341,A.a6("PrintIM",C.A,v),59932,A.a6("Padding",C.A,v),59933,A.a6("OffsetSchema",C.A,v),65e3,A.a6("OwnerName",C.aM,v),65001,A.a6("SerialNumber",C.aM,v)],y.S,B.ab("Vy"))})
x($,"byV","b15",()=>B.atD(1))
x($,"byW","bdb",()=>A.bmZ(D.f_.gaF($.b15())))
x($,"bx5","b0O",()=>B.aZ(4096,null,!1,B.ab("m?")))
w($,"bB0","bem",()=>C.OT.gaHQ())})()};
(a=>{a["HBxcZMfBPrAPVHVzYBbDssc9hek="]=a.current})($__dart_deferred_initializers__);