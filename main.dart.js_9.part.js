((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={aJV:function aJV(){},b_A:function b_A(d){this.a=d},
boW(d,e,f,g,h,i){var x=A.b6E(),w=A.b6E(),v=A.b6E(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.amq(d,h,x,w,v,u,t,s)
x.az6(g,e,f,i)
x.asd(D.jN)
return x},
baP(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
b6E(){return new A.aQu()},
bwu(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.bwv(r,s)
v&2&&B.E(d)
d[t]=r}},
bwv(d,e){var x,w=0
do{x=A.jI(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.jI(w,1)},
bfI(d){return d<256?$.b8E()[d]:$.b8E()[256+A.jI(d,7)]},
b6Q(d,e,f,g,h){return new A.aXL(d,e,f,g,h)},
jI(d,e){if(d>=0)return C.d.CM(d,e)
else return C.d.CM(d,e)+C.d.kO(2,(~e>>>0)+65536&65535)},
D3:function D3(d,e){this.a=d
this.b=e},
amq:function amq(d,e,f,g,h,i,j,k){var _=this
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
_.a7=_.aa=_.X=_.V=_.v=_.bd=_.bq=_.y2=_.y1=_.xr=$},
lg:function lg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aQu:function aQu(){this.c=this.b=this.a=$},
aXL:function aXL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6r:function a6r(){},
TR:function TR(d,e){this.a=d
this.b=e},
b5a(d,e,f,g){var x,w,v,u,t=new A.aso(e)
if(g==null)g=0
B.dV(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.D.b(d)?d:new Uint8Array(B.cv(d))
u=J.hy(C.u.gaF(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
aso:function aso(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
asp:function asp(){},
bsm(d,e){var x=e==null?32768:e
return new A.axw(new Uint8Array(x),d)},
axw:function axw(d,e){this.b=0
this.c=d
this.a=e},
axx:function axx(){},
e0:function e0(d){this.a=-1
this.b=d},
mW:function mW(d,e){this.a=d
this.b=e},
zb:function zb(d){this.a=d},
boc(d,e,f,g){var x=new Float32Array(4)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
return new A.zc(x)},
zc:function zc(d){this.a=d},
zd:function zd(d){this.a=d},
ze:function ze(d){this.a=d},
zf:function zf(d){this.a=d},
zg:function zg(d){this.a=d},
zi:function zi(d,e){this.a=d
this.b=e},
zj:function zj(d){this.a=d},
zk:function zk(d,e){this.a=d
this.b=e},
zl:function zl(d){this.a=d},
zm:function zm(d,e){this.a=d
this.b=e},
uE:function uE(d){this.a=d},
alu:function alu(d){this.a=d},
Uj:function Uj(d){this.a=d},
Ep(d,e,f){var x
if(e===f)return d
switch(e.a){case 0:if(d===0)x=0
else{x=D.Hi.h(0,f)
x.toString}return x
case 1:switch(f.a){case 0:return d===0?0:1
case 1:return d
case 2:return d*5
case 3:return d*85
case 4:return d*21845
case 5:return d*1431655765
case 6:return d*42+C.d.bK(B.bo(d),1)
case 7:return d*10922+C.d.bK(B.bo(d),1)
case 8:return d*715827882+C.d.bK(B.bo(d),1)
case 9:case 10:case 11:return d/3}break
case 2:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bK(B.bo(d),2)
case 2:return d
case 3:return d*17
case 4:return d*4369
case 5:return d*286331153
case 6:return d*8+C.d.bK(B.bo(d),1)
case 7:return d*2184+C.d.bK(B.bo(d),1)
case 8:return d*143165576+C.d.bK(B.bo(d),1)
case 9:case 10:case 11:return d/15}break
case 3:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bK(B.bo(d),6)
case 2:return C.d.bK(B.bo(d),4)
case 3:return d
case 4:return d*257
case 5:return d*16843009
case 6:return C.d.bK(B.bo(d),1)
case 7:return d*128+C.d.bK(B.bo(d),1)
case 8:return d*8421504+C.d.bK(B.bo(d),1)
case 9:case 10:case 11:return d/255}break
case 4:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bK(B.bo(d),14)
case 2:return C.d.bK(B.bo(d),12)
case 3:return C.d.bK(B.bo(d),8)
case 4:return d
case 5:return d*65537
case 6:return C.d.bK(B.bo(d),9)
case 7:return C.d.bK(B.bo(d),1)
case 8:return d*32768+C.d.bK(B.bo(d),1)
case 9:case 10:case 11:return d/65535}break
case 5:switch(f.a){case 0:return d===0?0:1
case 1:return C.d.bK(B.bo(d),30)
case 2:return C.d.bK(B.bo(d),28)
case 3:return C.d.bK(B.bo(d),24)
case 4:return C.d.bK(B.bo(d),16)
case 5:return d
case 6:return C.d.bK(B.bo(d),25)
case 7:return C.d.bK(B.bo(d),17)
case 8:return C.d.bK(B.bo(d),1)
case 9:case 10:case 11:return d/4294967295}break
case 6:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bK(B.bo(d),5)
case 2:return d<=0?0:C.d.bK(B.bo(d),3)
case 3:return d<=0?0:d*2+C.d.bK(B.bo(d),6)
case 4:return d<=0?0:d*516+C.d.bK(B.bo(d),5)
case 5:return d<=0?0:d*33818640+C.d.bK(B.bo(d),3)
case 6:return d
case 7:return d<0?d*256:d*258+C.d.bK(B.bo(d),6)
case 8:return d<0?d*16777216:d*16909320+C.d.bK(B.bo(d),4)
case 9:case 10:case 11:return d<0?d/128:d/127}break
case 7:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bK(B.bo(d),13)
case 2:return d<=0?0:C.d.bK(B.bo(d),11)
case 3:return d<=0?0:C.d.bK(B.bo(d),7)
case 4:return d<=0?0:d*2+C.d.bK(B.bo(d),14)
case 5:return d<=0?0:d*131076+C.d.bK(B.bo(d),13)
case 6:return C.d.bK(B.bo(d),8)
case 7:return d
case 8:return d<0?d*65536:d*65538+C.d.bK(B.bo(d),14)
case 9:case 10:case 11:return d<0?d/32768:d/32767}break
case 8:switch(f.a){case 0:return d<=0?0:1
case 1:return d<=0?0:C.d.bK(B.bo(d),29)
case 2:return d<=0?0:C.d.bK(B.bo(d),27)
case 3:return d<=0?0:C.d.bK(B.bo(d),23)
case 4:return d<=0?0:C.d.bK(B.bo(d),15)
case 5:return d<=0?0:d*2+C.d.bK(B.bo(d),30)
case 6:return C.d.bK(B.bo(d),24)
case 7:return C.d.bK(B.bo(d),16)
case 8:return d
case 9:case 10:case 11:return d<0?d/2147483648:d/2147483647}break
case 9:case 10:case 11:switch(f.a){case 0:return d<=0?0:1
case 1:return C.c.R(C.c.a_(d,0,1)*3)
case 2:return C.c.R(C.c.a_(d,0,1)*15)
case 3:return C.c.R(C.c.a_(d,0,1)*255)
case 4:return C.c.R(C.c.a_(d,0,1)*65535)
case 5:return C.c.R(C.c.a_(d,0,1)*4294967295)
case 6:return C.c.R(d<0?C.c.a_(d,-1,1)*128:C.c.a_(d,-1,1)*127)
case 7:return C.c.R(d<0?C.c.a_(d,-1,1)*32768:C.c.a_(d,-1,1)*32767)
case 8:return C.c.R(d<0?C.c.a_(d,-1,1)*2147483648:C.c.a_(d,-1,1)*2147483647)
case 9:case 10:case 11:return d}break}},
i6:function i6(d,e){this.a=d
this.b=e},
H1:function H1(d,e){this.a=d
this.b=e},
Xe(d){var x,w=new A.GL(B.p(y.N,y.P))
w.aoM(d)
x=d.b
if(x!=null)w.b=new Uint8Array(B.cv(x))
return w},
GL:function GL(d){this.b=null
this.a=d},
a7(d,e,f){return new A.Xf(d,e)},
Xf:function Xf(d,e){this.a=d
this.b=e},
vq:function vq(d){this.a=d},
arU:function arU(d){this.a=d},
bbP(d){var x=new A.oT(B.p(y.S,y.r),new A.vq(B.p(y.N,y.P)))
x.aKz(d)
return x},
oT:function oT(d,e){this.a=d
this.b=e},
arV:function arV(d){this.a=d},
arW:function arW(d){this.a=d},
re:function re(d,e){this.a=d
this.b=e},
Af:function Af(){},
Sv(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.gcS()
if(k==null||k===d)return e.gbZ()
x=C.c.R(e.gbZ())
w=k.gd3()
v=k.JU(x)/w
u=k.b
t=u>=3
s=t?k.JN(x)/w:v
r=t?k.JI(x)/w:v
q=u>=4?k.ul(x)/w:1
p=new A.b2H(d,d.gd3(),v,d.b,s,r,q)
u=d.a
if(x<u&&J.e(p.$1(x),0))return x
for(o=0,n=1/0,m=0;m<u;++m){l=p.$1(m)
if(l<n){if(l===0){o=m
break}n=l
o=m}}return o},
b2H:function b2H(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b53(d,e,f,g,h,i,j,k,l,m,n,o){var x=new A.ia(null,null,null,d,k,h,g,0)
x.gdE().push(x)
x.a1L(n,i,e,f,j,l,m,D.cl,!1)
return x},
Ym(d,e,f,g){var x=null,w=d.e
w=w==null?x:A.Xe(w)
w=new A.ia(x,x,w,x,d.r,d.w,d.y,d.z)
w.aoP(d,e,f,g)
return w},
lL(d,e,f){var x,w=null,v=d.a
v=v==null?w:v.lB(f)
x=d.e
x=x==null?w:A.Xe(x)
v=new A.ia(v,w,x,w,d.r,d.w,d.y,d.z)
v.aoN(d,e,f)
return v},
b55(d,e,f){var x,w,v,u,t
for(x=1/0,w=-1/0,v=0;v<16;++v)if((f&C.d.kO(1,v))>>>0!==0){u=e[v]
if(u<x)x=u
if(u>w)w=u}if(d<x)t=x
else t=d>w?w:d
return t},
bbT(d,e,f){var x,w=d.jP(0,0)
for(x=e.a,x=x.gT(x);x.q();){A.bi3(w,f,null,null,x.gN())
w.q()}},
bqY(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=a0.a,e=a1.a,d=f==null?g:f.gcS()
if(!(f instanceof A.oU)||!(e instanceof A.oU)||d==null||d.a===0)return!1
x=d.a
x=x<256?x:256
w=A.b53(g,g,D.cl,0,D.l7,1,g,0,3,d,x,!1)
v=w.a
v.toString
u=y.W
t=u.a(v).d
for(v=t.$flags|0,s=0;s<x;++s){v&2&&B.E(t)
t[s]=s}r=e.c
q=A.b53(g,g,D.cl,0,D.l7,1,g,0,r,g,x,!1)
A.bbT(w,q,a2)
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
v&2&&B.E(n)
n[l]=u
n[l+1]=p[j+1]
n[l+2]=p[j+2]
n[l+3]=p[j+3]}return!0}for(v=n.$flags|0,s=0,l=0;s<m;++s){k=o[s]
if(k>=x)return!1
j=k*r
for(i=0;i<r;++i,l=h){h=l+1
u=p[j+i]
v&2&&B.E(n)
n[l]=u}}return!0},
apY:function apY(d,e){this.a=d
this.b=e},
ia:function ia(d,e,f,g,h,i,j,k){var _=this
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
asf:function asf(d,e){this.a=d
this.b=e},
ase:function ase(){},
hM:function hM(){},
Ht:function Ht(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Hu:function Hu(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Hv:function Hv(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Hw:function Hw(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Hx:function Hx(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Hy:function Hy(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Ai:function Ai(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Aj:function Aj(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
Ak:function Ak(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
Hz:function Hz(d,e,f,g){var _=this
_.d=d
_.a=e
_.b=f
_.c=g},
Al:function Al(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.a=g
_.b=h
_.c=i},
oU:function oU(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.a=f
_.b=g
_.c=h},
HL:function HL(d,e){this.a=d
this.b=e},
bdl(d){return new A.w7(-1,0,-d.c,d)},
w7:function w7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdm(d){return new A.w8(-1,0,-d.c,d)},
w8:function w8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdn(d){return new A.w9(-1,0,-d.c,d)},
w9:function w9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdo(d){return new A.wa(-1,0,-d.c,d)},
wa:function wa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdp(d){return new A.wb(-1,0,-d.c,d)},
wb:function wb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdq(d){return new A.wc(-1,0,-d.c,d)},
wc:function wc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
az7(d){return new A.wd(-1,0,0,-1,0,d)},
wd:function wd(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bdr(d){return new A.we(-1,0,-d.c,d)},
we:function we(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
az8(d){return new A.wf(-1,0,0,-2,0,d)},
wf:function wf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bds(d){return new A.wg(-1,0,-d.c,d)},
wg:function wg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
az9(d){return new A.wh(-1,0,0,-(d.c<<2>>>0),d)},
wh:function wh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bdt(d){return new A.wi(-1,0,-d.c,d)},
wi:function wi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eL:function eL(){},
bi0(d,e){var x
if(e===D.dx)x=A.ob(d)>0
else x=d.gcr()===D.cl&&!d.gAR()
return x},
b7V(d,e){return e>=5&&e<=8?d.gb7():d.gd5()},
b7U(d,e){return e>=5&&e<=8?d.gd5():d.gb7()},
bE2(d,e,f,g,h,i,j,k,l,m,n,o){var x,w,v,u,t
if(!A.bi0(d,f))return!1
x=d.xh()
w=A.ob(d)
v=new A.aSY(x,w,A.b7V(d,o),A.b7U(d,o))
v.ap6(d,o)
u=e.xh()
t=e.a.giC()
if(f===D.dx){if(A.ob(e)!==w)return!1
A.bAu(v,u,t,g,h,i,j,m,n)
return!0}if(e.gcr()!==D.cl||e.a.c!==d.a.c)return!1
switch(f.a){case 1:A.bAs(v,u,t,g,h,i,j,k,l)
return!0
case 3:A.bAp(v,u,t,g,h,i,j,k,l)
return!0
case 2:A.bAr(v,u,t,g,h,i,j,k,l)
return!0
case 0:return!1}},
bAu(d,e,f,g,h,i,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.b,k=d.a,j=new Int32Array(i)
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
x&2&&B.E(e)
e[p]=r}}}},
bAs(d,e,f,g,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m=d.b,l=d.c-1,k=d.d-1,j=new Int32Array(a1),i=new Int32Array(a1),h=new Float64Array(a1)
for(x=0;x<a1;++x){w=x*a3
v=C.c.R(w)
h[x]=w-v
u=d.f
u===$&&B.a()
j[x]=v*u
i[x]=C.d.a_(v+1,0,l)*u}for(u=d.a,t=g*m,s=0;s<a2;++s){r=s*a4
q=C.c.R(r)
p=C.d.a_(q+1,0,k)
o=d.e
o===$&&B.a()
n=d.r
n===$&&B.a()
A.bzS(u,o+q*n,o+p*n,e,(a0+s)*f+t,m,a1,j,i,h,r-q)}},
bzS(d,e,f,g,h,i,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(x=g.$flags|0,w=(i&1)===0,v=0;v<a0;++v){u=a1[v]
t=e+u
s=a2[v]
r=e+s
q=f+u
p=f+s
o=a3[v]
if(w){A.bBz(d,t,r,q,p,o,a4,g,h,i)
h+=i
continue}for(n=0;n<i;++n,h=j){m=d[t+n]
l=d[r+n]
k=d[q+n]
j=h+1
u=C.c.R(m+o*(l-m+a4*(m+d[p+n]-k-l))+a4*(k-m))
x&2&&B.E(g)
g[h]=u}}},
b_L(d,e,f,g,h,i){return C.c.R(d+h*(e-d+i*(d+g-f-e))+i*(f-d))},
bBz(d,e,f,g,h,i,j,k,l,m){var x,w=m-1,v=d[e+w]
if((v^d[f+w]|v^d[g+w]|v^d[h+w])!==0){A.bxX(d,e,f,g,h,i,j,k,l,m)
return}x=A.b_L(d[e],d[f],d[g],d[h],i,j)
k.$flags&2&&B.E(k)
k[l]=x
if(m===4){k[l+1]=A.b_L(d[e+1],d[f+1],d[g+1],d[h+1],i,j)
k[l+2]=A.b_L(d[e+2],d[f+2],d[g+2],d[h+2],i,j)}k[l+w]=v},
bxX(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m=a5-1,l=d[e+m],k=d[f+m],j=d[g+m],i=d[a0+m],h=l+a1*(k-l+a2*(l+i-j-k))+a2*(j-l)
if(h<=0)for(x=a3.$flags|0,w=0;w<m;++w){v=A.b_L(d[e+w],d[f+w],d[g+w],d[a0+w],a1,a2)
x&2&&B.E(a3)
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
v=C.c.R(n+(t*(d[e+w]-n)+s*(d[f+w]-n)+r*(d[g+w]-n)+q*(d[a0+w]-n))/h)
x&2&&B.E(a3)
a3[a4+w]=v}}x=C.c.R(h)
a3.$flags&2&&B.E(a3)
a3[a4+m]=x},
bAp(a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=a4.b,a2=new Int32Array(a9),a3=new Int32Array(a9)
for(x=0;x<a9;x=v){w=C.c.R(x*b1)
v=x+1
u=C.c.R(v*b1)
if(u===w)++u
a2[x]=w
a3[x]=u}if((a1&1)===0){A.bAq(a4,a5,a6,a7,a8,a9,b0,b2,a2,a3)
return}t=new Int32Array(a1)
for(s=a5.$flags|0,r=a4.a,q=a7*a1,p=0;p<b0;p=n){o=C.c.R(p*b2)
n=p+1
m=C.c.R(n*b2)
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
A.bAU(r,g+h*f+w*e,i,e,a1,t)}d=k*i
for(j=0;j<a1;++j,l=a0){a0=l+1
i=C.d.dV(t[j],d)
s&2&&B.E(a5)
a5[l]=i}}}},
bAq(a0,a1,a2,a3,a4,a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0.a,d=a0.f
d===$&&B.a()
x=a0.b
w=a0.r
w===$&&B.a()
v=x===4
u=new A.aiQ()
for(t=a1.$flags|0,s=a3*x,r=0;r<a6;r=p){q=C.c.R(r*a7)
p=r+1
o=C.c.R(p*a7)
if(o===q)++o
n=(a4+r)*a2+s
for(m=o-q,l=q*w,k=0;k<a5;++k,n=f){j=a9[k]
i=a8[k]
h=j-i
j=a0.e
j===$&&B.a()
g=m*h
u.akd(e,j+l+i*d,d,w,h,m,x)
f=n+1
if(u.w){j=u.e
i=u.d
j=C.d.dV(j,i)
t&2&&B.E(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dV(u.f,i)
f=n+1
a1[n]=C.d.dV(u.r,i)
n=f}else n=f}else{j=C.d.dV(u.a,g)
t&2&&B.E(a1)
a1[n]=j
if(v){n=f+1
a1[f]=C.d.dV(u.b,g)
f=n+1
a1[n]=C.d.dV(u.c,g)
n=f}else n=f}f=n+1
j=C.d.dV(u.d,g)
t&2&&B.E(a1)
a1[n]=j}}},
bAU(d,e,f,g,h,i){var x,w,v,u,t
for(x=i.$flags|0,w=0;w<f;++w,e+=g)for(v=0;v<h;++v){u=i[v]
t=d[e+v]
x&2&&B.E(i)
i[v]=u+t}},
bAr(c7,c8,c9,d0,d1,d2,d3,d4,d5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=c7.b,c2=c7.a,c3=d2*4,c4=new Int32Array(c3),c5=new Uint8Array(c3),c6=new Float64Array(d2)
for(c3=c7.f,x=c7.c,w=0;w<d2;++w){v=w*d4
u=C.c.R(v)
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
g=C.c.R(h)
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
if(!a9){b1=A.byy(c2,n,j,a4,f,l)
a5=b1>0}else b1=a8
if(a5){for(b0=0;b0<16;++b0)if(l[b0]>0)a7|=C.d.kO(1,b0)
a6=A.bid(l,a4,f)}b2=j}else{b2=c1
b1=0}if(a5)for(b3=0;b3<b2;++b3,a0=b9){b4=c2[n[a6]+b3]
for(b5=255,b6=0,b7=0,b0=0;b0<16;++b0){b8=c2[n[b0]+b3]
b7+=l[b0]*(b8-b4)
if((a7&C.d.kO(1,b0))>>>0!==0){if(b8<b5)b5=b8
if(b8>b6)b6=b8}}b7=b4+b7/b1
b9=a0+1
if(b7<b5)q=b5
else q=b7>b6?b6:C.c.R(b7)
c3&2&&B.E(c8)
c8[a0]=q}else for(b3=0;b3<b2;++b3,a0=b9){for(a2=0;a2<4;++a2){c0=a2*4
m[a2]=A.Ei(a4,c2[n[c0]+b3],c2[n[c0+1]+b3],c2[n[c0+2]+b3],c2[n[c0+3]+b3])}b7=A.Ei(f,m[0],m[1],m[2],m[3])
b9=a0+1
if(b7<0)q=0
else q=b7>255?255:C.c.R(b7)
c3&2&&B.E(c8)
c8[a0]=q}if(k){b9=a0+1
if(b1<0)q=0
else q=b1>255?255:C.c.R(b1)
c3&2&&B.E(c8)
c8[a0]=q
a0=b9}}}},
byy(d,e,f,g,h,i){var x,w,v
for(x=i.$flags|0,w=0;w<16;++w){v=d[e[w]+f]
x&2&&B.E(i)
i[w]=v}return A.Ei(h,A.Ei(g,i[0],i[1],i[2],i[3]),A.Ei(g,i[4],i[5],i[6],i[7]),A.Ei(g,i[8],i[9],i[10],i[11]),A.Ei(g,i[12],i[13],i[14],i[15]))},
Ei(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
aSY:function aSY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=$},
aiQ:function aiQ(){var _=this
_.r=_.f=_.e=_.d=_.c=_.b=_.a=0
_.w=!1},
bxT(d){var x=d.gno().h(0,"ifd0").gjd()
if(x==null)x=1
return new B.J(A.b7V(d,x),A.b7U(d,x))},
bAt(a4,a5,a6,a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="ifd0",a0=A.bDk(a4),a1=A.bxT(a0),a2=a1.a,a3=a1.b
if(a6==null||a6<=0){b1.toString
a6=C.c.aC(b1*(a3/a2))}if(b1==null||b1<=0)b1=C.c.aC(a6*(a2/a3))
for(a0=a4.gdE(),x=a0.length,w=y.N,v=y.P,u=y.S,t=y.r,s=y.g,r=e,q=0;q<a0.length;a0.length===x||(0,B.t)(a0),++q){p=a0[q]
o=p.e
o=(o==null?p.e=new A.GL(B.p(w,v)):o).a
if(!o.am(d))o.m(0,d,new A.oT(B.p(u,t),new A.vq(B.p(w,v))))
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
j=o==null?0:o}i=Math.max(1,C.c.aC(b1*k/a2))
h=Math.max(1,C.c.aC(a6*j/a3))
g=p.x
f=A.bi4((g===$?p.x=B.b([],s):g).length>1?A.lL(p,!0,!1):p,a5,h,a7,!1,a9,i)
o=r==null
if(!o)r.op(f)
if(o)r=f}r.toString
return r},
bi4(f9,g0,g1,g2,g3,g4,g5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6=null,f7="ifd0",f8={}
f8.a=g2
x=g5==null
if(x&&g1==null)throw B.h(A.bbQ("Invalid size"))
if(A.bCR(f9))return A.bAt(f9,g0,g1,g2,!1,g4,!0,g5)
if(f9.gAR())f8.a=D.dx
w=1
if(f9.gno().h(0,f7).a.am(274)&&f9.gno().h(0,f7).gjd()!==1){v=f9.gno().h(0,f7).gjd()
v.toString
if(v>=2&&v<=8&&C.b.fb(f9.gdE(),new A.b1G(f8)))w=v
else f9=A.bhX(f9)}u=A.b7V(f9,w)
t=A.b7U(f9,w)
if(g1==null||g1<=0){g5.toString
g1=C.c.aC(g5*(t/u))}if(x||g5<=0)g5=C.c.aC(g1*(u/t))
if(g5===u&&g1===t)return w===1?A.lL(f9,!1,!1):A.bhX(f9)
s=new Int32Array(g5)
for(r=0;r<g5;++r)s[r]=C.d.dV(r*u,g5)
q=new Int32Array(g1)
for(p=0;p<g1;++p)q[p]=C.d.dV(p*t,g1)
o=f9.gdE().length
for(x=w>=5,v=y.g,n=w<=8,m=f6,l=0;l<o;++l){k=f9.x
j=(k===$?f9.x=B.b([],v):k)[l]
i=A.Ym(j,g1,!0,g5)
h=m==null
if(!h)m.op(i)
if(h)m=i
h=x&&n
g=j.a
if(h){h=g==null?f6:g.a
if(h==null)h=0}else{h=g==null?f6:g.b
if(h==null)h=0}f=h/g1
if(x&&n){h=g==null?f6:g.b
if(h==null)h=0}else{h=g==null?f6:g.a
if(h==null)h=0}e=h/g5
if(A.bE2(j,i,f8.a,0,0,g5,g1,e,f,s,q,w))continue
h=f8.a
if(h===D.Wz){d=j.eO(0,0)
a0=j.gnG()===2||j.gnG()===4
for(p=0;p<g1;p=a2){a1=C.c.R(p*f)
a2=p+1
a3=C.c.R(a2*f)
if(a3===a1)++a3
for(r=0;r<g5;r=a5){a4=C.c.R(r*e)
a5=r+1
a6=C.c.R(a5*e)
if(a6===a4)++a6
for(a7=a1,a8=0,a9=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,b7=!1,b8=!1;a7<a3;++a7)for(b9=a4;b9<a6;++b9,++b2){h=j.a
if(h!=null)h.cC(b9,a7,d)
c0=d.gad()
c1=d.gau()
c2=d.gap()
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
if(h!=null)h.hV(r,p,b3/b1,b4/b1,b5/b1,b1/b2)
continue}h=i.a
if(h!=null)h.hV(r,p,a8/b2,a9/b2,b0/b2,b1/b2)}}}else if(h===D.dx){h=j.a
if((h==null?f6:h.gcS())!=null)for(p=0;p<g1;++p){c4=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
h=g==null?f6:C.c.R(g.jP(h,c4).gbZ())
if(h==null)h=0
g=i.a
if(g!=null)g.kx(r,p,h)}}else{d=j.eO(0,0)
for(p=0;p<g1;++p){a7=q[p]
for(r=0;r<g5;++r){h=s[r]
g=j.a
if(g!=null)g.cC(h,a7,d)
h=d.gad()
g=d.gau()
c5=d.gap()
c6=d.gaA()
c7=i.a
if(c7!=null)c7.hV(r,p,h,g,c5,c6)}}}}else if(h===D.Wy){c8=j.eO(0,0)
c9=j.eO(0,0)
d0=j.eO(0,0)
d1=j.eO(0,0)
h=j.a
g=h==null
c5=g?f6:h.a
d2=(c5==null?0:c5)-1
h=g?f6:h.b
d3=(h==null?0:h)-1
for(p=0;p<g1;++p){d4=p*f
d5=C.c.R(d4)
d6=d4-d5
d7=C.d.a_(d5+1,0,d3)
for(r=0;r<g5;++r){d8=r*e
d9=C.c.R(d8)
e0=d8-d9
e1=C.d.a_(d9+1,0,d2)
h=j.a
if(h!=null)h.cC(d9,d5,c8)
h=j.a
if(h!=null)h.cC(d9,d7,c9)
h=j.a
if(h!=null)h.cC(e1,d5,d0)
h=j.a
if(h!=null)h.cC(e1,d7,d1)
e2=c8.gaA()
e3=d0.gaA()
e4=c9.gaA()
e5=d1.gaA()
e6=e2+e0*(e3-e2+d6*(e2+e5-e4-e3))+d6*(e4-e2)
if((e2!==e3||e2!==e4||e2!==e5)&&e6>0){h=A.So(c8.gad(),d0.gad(),c9.gad(),d1.gad(),e2,e3,e4,e5,e0,d6,e6)
g=A.So(c8.gau(),d0.gau(),c9.gau(),d1.gau(),e2,e3,e4,e5,e0,d6,e6)
c5=A.So(c8.gap(),d0.gap(),c9.gap(),d1.gap(),e2,e3,e4,e5,e0,d6,e6)
c6=i.a
if(c6!=null)c6.hV(r,p,h,g,c5,e6)
continue}h=c8.gad()
g=d0.gad()
c5=c9.gad()
c6=d1.gad()
c7=c8.gau()
e7=d0.gau()
e8=c9.gau()
e9=d1.gau()
f0=c8.gap()
f1=d0.gap()
f2=c9.gap()
f3=d1.gap()
f4=i.a
if(f4!=null)f4.hV(r,p,h+e0*(g-h+d6*(h+c6-c5-g))+d6*(c5-h),c7+e0*(e7-c7+d6*(c7+e9-e8-e7))+d6*(e8-c7),f0+e0*(f1-f0+d6*(f0+f3-f2-f1))+d6*(f2-f0),e6)}}}else for(p=0;p<g1;++p){f5=p*f
for(r=0;r<g5;++r)i.xN(r,p,j.Vb(r*e,f5,f8.a))}}if(w!==1)m.gno().h(0,f7).sjd(f6)
m.toString
return m},
b1G:function b1G(d){this.a=d},
bCo(d,e){switch(e.a){case 0:A.b1Y(d)
break
case 1:A.bin(d)
break
case 2:A.bCq(d)
break}return d},
bin(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a1.gdE().length
for(x=y.g,w=0;w<a0;++w){v=a1.x
u=(v===$?a1.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?d:t.a
if(r==null)r=0
q=s?d:t.b
if(q==null)q=0
p=C.d.b1(q,2)
if(!s){o=J.db(t.gaF(t))
if(o==null){t=u.a
t=t==null?d:t.gaF(t)
if(t==null)t=C.u.gaF(new Uint8Array(0))
o=J.db(t)}n=u.a.giC()
m=new Uint8Array(n)
for(l=q-1,k=0;k<p;++k,--l){j=k*n
i=l*n
C.u.d_(m,0,n,o,j)
C.u.d_(o,j,j+n,o,i)
C.u.ft(o,i,i+n,m)}continue}t=a1.a
if((t==null?d:t.gcS())!=null)for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cC(h,k,d)
if(g==null)g=new A.eL()
t=u.a
f=t==null?d:t.cC(h,l,d)
if(f==null)f=new A.eL()
e=g.gbZ()
g.sbZ(f.gbZ())
f.sbZ(e)}else for(l=q-1,k=0;k<p;++k,--l)for(h=0;h<r;++h){t=u.a
g=t==null?d:t.cC(h,k,d)
if(g==null)g=new A.eL()
t=u.a
f=t==null?d:t.cC(h,l,d)
if(f==null)f=new A.eL()
e=g.gad()
g.sad(f.gad())
f.sad(e)
e=g.gau()
g.sau(f.gau())
f.sau(e)
e=g.gap()
g.sap(f.gap())
f.sap(e)
e=g.gaA()
g.saA(f.gaA())
f.saA(e)}}return a1},
b1Y(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=a0.gdE().length
for(x=y.g,w=0;w<d;++w){v=a0.x
u=(v===$?a0.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?e:t.a
if(r==null)r=0
q=s?e:t.b
if(q==null)q=0
p=C.d.b1(r,2)
o=A.ob(u)
if(o>0){t=u.a
n=t==null?e:J.db(t.gaF(t))
if(n==null){t=u.a
t=t==null?e:t.gaF(t)
if(t==null)t=C.u.gaF(new Uint8Array(0))
n=J.db(t)}m=u.a.giC()
for(l=0;l<q;++l)A.bj7(n,l*m,r,o)
continue}t=a0.a
if((t==null?e:t.gcS())!=null)for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cC(i,l,e)
if(h==null)h=new A.eL()
t=u.a
g=t==null?e:t.cC(j,l,e)
if(g==null)g=new A.eL()
f=h.gbZ()
h.sbZ(g.gbZ())
g.sbZ(f)}else for(k=r-1,l=0;l<q;++l)for(j=k,i=0;i<p;++i,--j){t=u.a
h=t==null?e:t.cC(i,l,e)
if(h==null)h=new A.eL()
t=u.a
g=t==null?e:t.cC(j,l,e)
if(g==null)g=new A.eL()
f=h.gad()
h.sad(g.gad())
g.sad(f)
f=h.gau()
h.sau(g.gau())
g.sau(f)
f=h.gap()
h.sap(g.gap())
g.sap(f)
f=h.gaA()
h.saA(g.gaA())
g.saA(f)}}return a0},
bCq(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=d.gdE().length
for(x=y.g,w=0;w<e;++w){v=d.x
u=(v===$?d.x=B.b([],x):v)[w]
t=u.a
s=t==null
r=s?f:t.a
if(r==null)r=0
q=s?f:t.b
if(q==null)q=0
p=A.ob(u)
if(p>0){t=u.a
t=t==null?f:J.db(t.gaF(t))
if(t==null){t=u.a
t=t==null?f:t.gaF(t)
if(t==null)t=C.u.gaF(new Uint8Array(0))
t=J.db(t)}A.bj7(t,0,r*q,p)
continue}t=u.a
if((t==null?f:t.gcS())!=null)for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b1(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cC(j,m,f)
if(i==null)i=new A.eL()
t=u.a
h=t==null?f:t.cC(k,o,f)
if(h==null)h=new A.eL()
g=i.gbZ()
i.sbZ(h.gbZ())
h.sbZ(g)}}else for(o=q-1,n=r-1,m=0;m<=o;++m,--o){l=m===o?C.d.b1(r,2):r
for(k=n,j=0;j<l;++j,--k){t=u.a
i=t==null?f:t.cC(j,m,f)
if(i==null)i=new A.eL()
t=u.a
h=t==null?f:t.cC(k,o,f)
if(h==null)h=new A.eL()
g=i.gad()
i.sad(h.gad())
h.sad(g)
g=i.gau()
i.sau(h.gau())
h.sau(g)
g=i.gap()
i.sap(h.gap())
h.sap(g)
g=i.gaA()
i.saA(h.gaA())
h.saA(g)}}}return d},
aph:function aph(d,e){this.a=d
this.b=e},
bCR(d){return C.b.eu(d.gdE(),new A.b23(d))},
bDk(d){return C.b.ht(d.gdE(),new A.b2j())},
b23:function b23(d){this.a=d},
b2j:function b2j(){},
bF_(d){var x,w,v,u,t,s,r
for(x=d.gdE(),w=x.length,v=null,u=0;u<x.length;x.length===w||(0,B.t)(x),++u){t=x[u]
s=t.a
r=(s==null?null:s.gcS())!=null?t.aKx(!0,t.gnG()):A.lL(t,!0,!1)
s=v==null
if(!s)v.op(r)
if(s)v=r}v.toString
return v},
bF0(d){return C.b.eu(d.gdE(),new A.b3o())?A.bF_(d):d},
b3o:function b3o(){},
bbQ(d){return new A.Yq(d)},
Yq:function Yq(d){this.a=d},
bsK(d){return new A.rL(d,null)},
bwL(){var x,w,v=J.iF(4,y.Q)
for(x=y.c,w=0;w<4;++w)v[w]=new B.bu(null,x)
return new A.abG(v)},
ai4(d){var x=0,w=B.A(y.D),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$ai4=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:j=B.b([],y.w)
i=A.bsC(!0,null,D.k8p,!1,!1,D.HL)
u=d.length,t=y.j,s=0
case 3:if(!(s<d.length)){x=5
break}r=d[s]
q=r.ch.a
q.toString
t.a(q)
p=r.fy
if(p==null)p=B.a2(B.aA("RenderBox was not laid out: "+B.w(r).k(0)+"#"+B.bx(r)))
x=6
return B.r(q.C0(new B.v(0,0,0+p.a,0+p.b),3),$async$ai4)
case 6:o=f
x=7
return B.r(o.nS(C.pM),$async$ai4)
case 7:n=f
n.toString
p=J.db(C.b0.gaF(n))
q=o.c
m=o.d
l=new A.ia(null,null,null,null,0,D.l7,0,0)
l.aoO(null,C.u.gaF(p),p.byteOffset,null,D.cl,0,0,D.l7,m,null,0,4,null,null,D.cl,null,null,q,!1)
q=l.a
p=q==null
m=p?null:q.a
if(m==null)m=0
q=p?null:q.b
if(q==null)q=0
p=new WeakMap()
o.l()
k=new A.aya(D.k8o,D.k7U,D.TV,null,!1,null)
p=new A.a0v(k,new A.b2G(new A.aAJ(l,null,m,q,D.HH,new B.zV(p))))
q=k.a
p.c=A.bsI(i,null,q)
j.push(p)
case 4:d.length===u||(0,B.t)(d),++s
x=3
break
case 5:v=new A.amS(i,j).lh()
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$ai4,w)},
bDi(d,e,f){var x=null,w=e.ep($.aio(),y.q),v=new A.b2h(),u=y.p
return B.b([v.$2(x,new A.TE(d,x)),v.$2(f.gTX(),B.aP(B.b([B.bq(B.c4(new B.IT(d,w,!0,x),x,x),1),C.V,new B.wk(d,x)],u),C.p,C.j,C.k)),v.$2(f.gTY(),new B.Jj(d,!0,x)),v.$2(f.gagB(),new A.a8o(d,x))],u)},
rL:function rL(d,e){this.d=d
this.a=e},
abG:function abG(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
aTt:function aTt(d){this.a=d},
aTu:function aTu(d){this.a=d},
aTv:function aTv(d,e){this.a=d
this.b=e},
b2G:function b2G(d){this.a=d},
b2h:function b2h(){},
b2i:function b2i(d,e){this.a=d
this.b=e},
a8o:function a8o(d,e){this.c=d
this.a=e},
aNd:function aNd(d){this.a=d},
TF:function TF(d,e,f){this.c=d
this.d=e
this.a=f},
ak0:function ak0(d){this.a=d},
ak_:function ak_(d){this.a=d},
TE:function TE(d,e){this.e=d
this.a=e},
ajX:function ajX(d){this.a=d},
ajY:function ajY(d){this.a=d},
ajZ:function ajZ(d){this.a=d},
ajV:function ajV(d,e,f){this.a=d
this.b=e
this.c=f},
ajW:function ajW(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
Z6:function Z6(d,e,f){this.c=d
this.d=e
this.a=f},
a9E:function a9E(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a0L:function a0L(){},
bsC(d,e,f,g,h,i){var x=new A.ayw(B.aI(y.M),B.aI(y.u))
x.aoW(!0,e,f,!1,!1,i)
return x},
ayC:function ayC(d,e){this.a=d
this.b=e},
ayw:function ayw(d,e){var _=this
_.b=1
_.c=d
_.e=_.d=$
_.y=null
_.Q=e
_.as=null},
ayy:function ayy(d){this.a=d},
ayx:function ayx(){},
ayz:function ayz(d,e){this.a=d
this.b=e},
a0J(d,e){var x=B.b([],e.i("q<0>"))
if(d!=null)C.b.P(x,d)
return new A.kg(x,e.i("kg<0>"))},
bde(d){var x=B.a1(d).i("a0<1,eq>")
x=B.R(new B.a0(d,new A.ayr(),x),x.i("az.E"))
return A.a0J(x,y.z)},
b5C(d){var x=B.a1(d).i("a0<1,fv>")
x=B.R(new B.a0(d,new A.ayq(),x),x.i("az.E"))
return A.a0J(x,y.ac)},
kg:function kg(d,e){this.a=d
this.$ti=e},
ayr:function ayr(){},
ayq:function ayq(){},
Tg:function Tg(){},
bY:function bY(){},
w5:function w5(d){this.a=d},
a0N:function a0N(){},
Jm(d,e){var x=B.p(y.N,e)
if(d!=null)x.P(0,d)
return new A.cq(x,e.i("cq<0>"))},
w6(d,e){return new A.cq(d,e.i("cq<0>"))},
ays(d){var x=y.z
return A.w6(d.tU(0,new A.ayt(),y.N,x),x)},
cq:function cq(d,e){this.a=d
this.$ti=e},
ayt:function ayt(){},
ayu:function ayu(){},
ayv:function ayv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdf(d,e,f,g,h){var x,w
if(e==null)x=new Uint8Array(0)
else x=e
w=h==null?B.p(y.N,y.K):h
return new A.Jn(x,g,f,d,w)},
Jn:function Jn(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
eq:function eq(d,e){this.a=d
this.b=e},
dU:function dU(d){this.a=d},
bsG(d){var x,w,v=C.c.aw(d,5)
if(C.e.t(v,".")){x=v.length-1
while(w=v[x],w==="0")--x
v=C.e.al(v,0,(w==="."?x-1:x)+1)}return v},
bdi(d,e){var x,w,v,u
if(B.j_(e)){if(e>=0){$.b8t()
x=e<4096}else x=!1
if(x){x=$.b8t()
w=x[e]
if(w==null){w=C.d.k(e)
x[e]=w
x=w}else x=w
d.dk(new B.ck(x))}else d.dk(new B.ck(C.d.k(e)))
return}if(e===0){d.dk(new B.ck(C.c.gmy(e)?"-0":"0"))
return}v=$.b5D.h(0,e)
if(v!=null){d.dk(new B.ck(v))
return}u=A.bsG(e)
if($.b5D.a<65536)$.b5D.m(0,e,u)
d.dk(new B.ck(u))},
fv:function fv(d){this.a=d},
jq:function jq(d){this.a=d},
ayH:function ayH(d,e){this.a=d
this.b=e},
a0S:function a0S(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ee:function ee(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.qq$=h
_.qr$=i
_.qs$=j
_.qt$=k
_.$ti=l},
abF:function abF(){},
Bb:function Bb(d){this.a=d
this.b=0},
ayF:function ayF(d,e){this.a=d
this.b=e},
rM:function rM(d,e,f){this.a=d
this.b=e
this.c=f},
a0M:function a0M(d,e){this.a=d
this.b=e},
kZ:function kZ(d,e,f,g){var _=this
_.c=d
_.e=e
_.a=f
_.b=g},
ayL:function ayL(d,e){this.a=d
this.b=e},
a0T:function a0T(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.qq$=g
_.qr$=h
_.qs$=i
_.qt$=j},
ayK:function ayK(){},
ayI:function ayI(){},
ayJ:function ayJ(){},
abH:function abH(){},
a0O:function a0O(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.qq$=j
_.qr$=k
_.qs$=l
_.qt$=m},
ayG:function ayG(d,e){this.a=d
this.b=e},
DD:function DD(d){this.a=d},
a0P:function a0P(d,e,f){var _=this
_.b=$
_.c=d
_.d=e
_.e=f},
a0K:function a0K(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.db=null
_.fr=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.qq$=k
_.qr$=l
_.qs$=m
_.qt$=n},
ayA:function ayA(){},
bsE(d,e,f,g,h,i){var x,w,v,u,t=A.bdg(d,i,f,h),s=t.c.a
s.m(0,"/BitsPerComponent",D.HJ)
s.m(0,"/Name",new A.dU("/I"+t.a))
s.m(0,"/ColorSpace",D.HI)
s.m(0,"/SMask",new A.eq(A.bsF(d,g,i,f,h).a,0))
x=i*f
w=new Uint8Array(x*3)
for(v=0;v<x;++v){s=v*3
u=v*4
w[s]=g[u]
w[s+1]=g[u+1]
w[s+2]=g[u+2]}t.cx.dk(w)
return t},
bdh(d,e){var x=e.a8y(D.cl,!0,4).xh(),w=e.gd5()
return A.bsE(d,!0,e.gb7(),x,D.HH,w)},
bsF(d,e,f,g,h){var x,w,v,u=A.bdg(d,f,g,h),t=u.c.a
t.m(0,"/BitsPerComponent",D.HJ)
t.m(0,"/Name",new A.dU("/I"+u.a))
t.m(0,"/ColorSpace",D.k8f)
x=f*g
w=new Uint8Array(x)
for(v=0;v<x;++v)w[v]=e[v*4+3]
u.cx.dk(w)
return u},
bdg(d,e,f,g){var x,w=new Uint8Array(4096),v=y.K,u=B.p(y.N,v)
u.m(0,"/Type",new A.dU("/XObject"))
v=A.w6(u,v)
u=d.b++
x=d.e
x===$&&B.a()
x=new A.Jo(e,f,g,new A.Bb(w),!0,d,u,0,v,x,B.b([],y.s),null,null,0)
d.c.E(0,x)
x.aoX(d,"/Image",!0)
v=v.a
v.m(0,"/Width",new A.fv(e))
v.m(0,"/Height",new A.fv(f))
return x},
ayB:function ayB(d,e){this.a=d
this.b=e},
Jo:function Jo(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.qq$=n
_.qr$=o
_.qs$=p
_.qt$=q},
a0Q:function a0Q(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.y=!0
_.a=e
_.b=f
_.c=g
_.d=h
_.qq$=i
_.qr$=j
_.qs$=k
_.qt$=l},
f9:function f9(){},
bsH(d,e,f){var x,w=new Uint8Array(4096),v=y.K,u=B.p(y.N,v)
if(f!=null)u.m(0,"/Type",new A.dU(f))
v=A.w6(u,v)
u=d.b++
x=d.e
x===$&&B.a()
x=new A.Ba(new A.Bb(w),e,d,u,0,v,x,B.b([],y.s),null,null,0)
d.c.E(0,x)
return x},
Ba:function Ba(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.cx=d
_.cy=e
_.x=f
_.y=!0
_.a=g
_.b=h
_.c=i
_.d=j
_.qq$=k
_.qr$=l
_.qs$=m
_.qt$=n},
bsI(d,e,f){var x,w,v=B.b([],y.Y),u=B.b([],y.R),t=y.N,s=y.K
s=A.w6(B.ap(["/Type",D.k8a],t,s),s)
x=d.b++
w=d.e
w===$&&B.a()
w=new A.Jp(f,v,u,B.p(y.M,y.bS),!1,!1,B.p(t,y.u),B.p(t,y.b0),B.p(t,y.cC),B.p(t,y.aY),!1,d,x,0,s,w,B.b([],y.s),null,null,0)
d.c.E(0,w)
v=d.d
v===$&&B.a()
v.cx.cx.push(w)
return w},
ayD:function ayD(d,e){this.a=d
this.b=e},
Jp:function Jp(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
_.cx=d
_.db=e
_.dx=f
_.dy=g
_.aUQ$=h
_.aUR$=i
_.aN1$=j
_.aN2$=k
_.aN3$=l
_.aa9$=m
_.Rs$=n
_.x=o
_.y=!0
_.a=p
_.b=q
_.c=r
_.d=s
_.qq$=t
_.qr$=u
_.qs$=v
_.qt$=w},
ayE:function ayE(){},
P9:function P9(){},
a0R:function a0R(d,e,f,g,h,i,j,k,l,m){var _=this
_.cx=d
_.x=e
_.y=!0
_.a=f
_.b=g
_.c=h
_.d=i
_.qq$=j
_.qr$=k
_.qs$=l
_.qt$=m},
Bc:function Bc(){},
Jq:function Jq(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fY:function fY(d,e){this.a=d
this.b=e},
b5E:function b5E(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Jr:function Jr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ak5:function ak5(d,e){this.a=d
this.b=e},
amS:function amS(d,e){this.a=d
this.c=e
this.d=!1},
hZ:function hZ(d,e){this.a=d
this.b=e},
va:function va(d){this.a=d},
bad(d,e,f){if(d<e)return e
if(d>f)return f
if(isNaN(d))return f
return d},
bno(d,e){var x,w,v=d===-1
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
return"Alignment("+C.d.aw(d,1)+", "+C.d.aw(e,1)+")"},
bhT(d,e,f){var x,w,v,u,t,s,r=e.b
if(r<=0||e.a<=0||f.b<=0||f.a<=0)return D.UK
switch(d.a){case 0:x=f
w=e
break
case 1:v=f.a
u=f.b
t=e.a
x=v/u>t/r?new A.fY(t*u/r,u):new A.fY(v,r*v/t)
w=e
break
case 2:v=f.a
u=f.b
t=e.a
w=v/u>t/r?new A.fY(t,t*u/v):new A.fY(r*v/u,r)
x=f
break
case 3:r=e.a
v=f.a
u=r*f.b/v
w=new A.fY(r,u)
x=new A.fY(v,u*v/r)
break
case 4:v=f.b
u=r*f.a/v
w=new A.fY(u,r)
x=new A.fY(u*v/r,v)
break
case 5:w=new A.fY(Math.min(e.a,f.a),Math.min(r,f.b))
x=w
break
case 6:s=e.a/r
v=f.b
x=r>v?new A.fY(v*s,v):e
r=f.a
if(x.a>r)x=new A.fY(r,r/s)
w=e
break
default:w=null
x=null}return new A.Xm(w,x)},
TJ:function TJ(d,e){this.b=d
this.d=e},
anh:function anh(){},
Gz:function Gz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aiO:function aiO(){},
aiN:function aiN(){},
Xm:function Xm(d,e){this.a=d
this.b=e},
Hp:function Hp(d,e){this.b=d
this.c=e
this.a=null},
as4:function as4(){},
as3:function as3(){},
aAJ:function aAJ(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Jg:function Jg(d,e){this.a=d
this.b=e},
a0v:function a0v(d,e){this.a=d
this.b=e
this.c=null},
aya:function aya(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.f=g
_.r=h
_.w=i},
beK(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4){var x,w,v,u,t=null
if(o==null)x=q!==D.h3&&r!==D.h4?j:t
else x=o
if(k==null)w=q!==D.h3&&r===D.h4?j:t
else w=k
if(n==null)v=q===D.h3&&r!==D.h4?j:t
else v=n
if(l==null)u=q===D.h3&&r===D.h4?j:t
else u=l
return new A.aIb(!1,e,x,w,v,u,m,p,r,q,a1,a2,a4,s,d,f,g,h,i,a3)},
Xx:function Xx(d,e){this.a=d
this.b=e},
Xw:function Xw(d,e){this.a=d
this.b=e},
aHD:function aHD(d,e){this.a=d
this.b=e},
a3E:function a3E(d){this.a=d},
aIb:function aIb(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
a3U:function a3U(){},
aTf:function aTf(){},
zt:function zt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Aq:function Aq(){},
a4s:function a4s(){},
bvF(d){return J.b9A(d,0,null)},
bCJ(d){var x=A.bCI(d.aeK(d.gB(0)).xh(),1)
return x},
bCI(d,e){var x=A.bxJ(d,e)
return x},
bxJ(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
l+=m}m=C.d.D(m,65521)
l=C.d.D(l,65521)}return(l<<16|m)>>>0},
bCL(d,e){var x,w,v=d.length
if(v>=32)return A.byv(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.dD[(e^d[x])&255]^e>>>8
x=w+1
e=D.dD[(e^d[w])&255]^e>>>8
w=x+1
e=D.dD[(e^d[x])&255]^e>>>8
x=w+1
e=D.dD[(e^d[w])&255]^e>>>8
w=x+1
e=D.dD[(e^d[x])&255]^e>>>8
x=w+1
e=D.dD[(e^d[w])&255]^e>>>8
w=x+1
e=D.dD[(e^d[x])&255]^e>>>8
x=w+1
e=D.dD[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.dD[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
by2(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
byv(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.bhJ
if(j==null)j=$.bhJ=A.by2(D.dD)
x=d.length
w=J.ys(C.u.gaF(d),d.byteOffset,x)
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
ob(d){var x,w,v,u=d.a
if(u==null)return 0
x=u.gly()
if(x==null)x=0
w=x*u.c
if((w&7)!==0)return 0
v=w>>>3
return u.giC()===d.gd5()*v?v:0},
bEC(d,e,f,g){var x,w,v,u,t,s
for(x=d.$flags|0,w=0;w<g;++w){v=e+w
u=d[v]
t=f+w
s=d[t]
x&2&&B.E(d)
d[v]=s
d[t]=u}},
bj7(d,e,f,g){var x,w
for(x=e+(f-1)*g,w=e;w<x;w+=g,x-=g)A.bEC(d,w,x,g)},
bhX(d){var x,w="ifd0"
if(!d.gno().h(0,w).a.am(274)||d.gno().h(0,w).gjd()===1)return A.lL(d,!1,!1)
switch(d.gno().h(0,w).gjd()){case 2:x=A.b1Y(A.lL(d,!1,!1))
break
case 3:x=A.bCo(A.lL(d,!1,!1),D.US)
break
case 4:x=A.bin(A.lL(d,!1,!1))
break
case 5:x=A.b1Y(A.b1H(d,90,D.dx))
break
case 6:x=A.b1H(d,90,D.dx)
break
case 7:x=A.b1Y(A.b1H(d,-90,D.dx))
break
case 8:x=A.b1H(d,-90,D.dx)
break
default:x=A.lL(d,!1,!1)
break}x.e=A.Xe(d.gno())
x.gno().h(0,w).sjd(null)
return x},
b1H(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=C.d.D(a7,360)
a6=a6.gAR()?a6:A.bF0(a6)
if(a6.gAR())a8=D.dx
if(C.d.D(a5,90)===0)switch(C.d.b1(a5,90)){case 1:return A.bAx(a6)
case 2:return A.bAv(a6)
case 3:return A.bAw(a6)
default:return A.lL(a6,!1,!1)}x=a5*3.141592653589793/180
w=Math.cos(x)
v=Math.sin(x)
u=a6.gd5()
t=a6.gd5()
s=a6.gb7()
r=a6.gb7()
q=0.5*a6.gd5()
p=0.5*a6.gb7()
s=Math.abs(u*w)+Math.abs(s*v)
o=0.5*s
r=Math.abs(t*v)+Math.abs(r*w)
n=0.5*r
m=a6.gdE().length
for(u=y.g,l=null,k=0;k<m;++k){j=a6.x
i=(j===$?a6.x=B.b([],u):j)[k]
t=C.c.R(s)
h=A.Ym(i,C.c.R(r),!0,t)
t=l==null
if(!t)l.op(h)
if(t)l=h
for(t=h.a,t=t.gT(t);t.q();){g=t.gN()
f=g.gjN()
e=g.gld()
d=f-o
a0=e-n
a1=q+d*w+a0*v
a2=p-d*v+a0*w
d=!1
if(a1>=0)if(a2>=0){a0=i.a
a3=a0==null
a4=a3?null:a0.a
if(a1<(a4==null?0:a4)){d=a3?null:a0.b
d=a2<(d==null?0:d)}}if(d)h.xN(f,e,i.Vb(a1,a2,a8))}}l.toString
return l},
bAx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
for(x=d.gdE(),w=x.length,v=g,u=0;u<x.length;x.length===w||(0,B.t)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?g:s.b
if(q==null)q=0
s=r?g:s.a
p=A.Ym(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.op(p)
if(s)v=p
s=t.a
s=s==null?g:s.b
o=(s==null?0:s)-1
n=A.ob(t)
if(n>0&&A.ob(p)===n){s=t.a
r=s==null
q=r?g:s.a
m=-(q==null?0:q)*n
l=r?g:J.db(s.gaF(s))
if(l==null){s=t.a
s=s==null?g:s.gaF(s)
if(s==null)s=C.u.gaF(new Uint8Array(0))
l=J.db(s)}s=p.a
k=s==null?g:J.db(s.gaF(s))
if(k==null){s=p.a
s=s==null?g:s.gaF(s)
if(s==null)s=C.u.gaF(new Uint8Array(0))
k=J.db(s)}j=0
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
A.b71(l,(o*q+j)*n,m,k,j*i*n,s,n);++j}continue}j=0
for(;;){s=p.a
s=s==null?g:s.b
if(!(j<(s==null?0:s)))break
h=0
for(;;){s=p.a
s=s==null?g:s.a
if(!(h<(s==null?0:s)))break
s=t.a
s=s==null?g:s.cC(j,o-h,g)
p.xN(h,j,s==null?new A.eL():s);++h}++j}}v.toString
return v},
bAv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdE(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.t)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
s=r?h:s.b
o=(s==null?0:s)-1
n=A.lL(t,!0,!0)
s=v==null
if(!s)v.op(n)
if(s)v=n
m=A.ob(t)
if(m>0&&A.ob(n)===m){s=t.a
r=s==null
q=r?h:s.a
if(q==null)q=0
l=r?h:s.b
k=q*(l==null?0:l)
s=r?h:J.db(s.gaF(s))
if(s==null){s=t.a
s=s==null?h:s.gaF(s)
if(s==null)s=C.u.gaF(new Uint8Array(0))
s=J.db(s)}r=n.a
r=r==null?h:J.db(r.gaF(r))
if(r==null){r=n.a
r=r==null?h:r.gaF(r)
if(r==null)r=C.u.gaF(new Uint8Array(0))
r=J.db(r)}A.b71(s,(k-1)*m,-m,r,0,k,m)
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
r=r==null?h:r.cC(p-i,s,h)
n.xN(i,j,r==null?new A.eL():r);++i}++j}}v.toString
return v},
bAw(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
for(x=d.gdE(),w=x.length,v=h,u=0;u<x.length;x.length===w||(0,B.t)(x),++u){t=x[u]
s=t.a
r=s==null
q=r?h:s.a
p=(q==null?0:q)-1
q=r?h:s.b
if(q==null)q=0
s=r?h:s.a
o=A.Ym(t,s==null?0:s,!0,q)
s=v==null
if(!s)v.op(o)
if(s)v=o
n=A.ob(t)
s=!1
if(n>0)if(A.ob(o)===n){s=t.a
s=s==null?h:s.a
if(s==null)s=0
r=d.a
r=r==null?h:r.a
s=s===(r==null?0:r)}if(s){s=t.a
r=s==null
q=r?h:s.a
m=(q==null?0:q)*n
l=r?h:J.db(s.gaF(s))
if(l==null){s=t.a
s=s==null?h:s.gaF(s)
if(s==null)s=C.u.gaF(new Uint8Array(0))
l=J.db(s)}s=o.a
k=s==null?h:J.db(s.gaF(s))
if(k==null){s=o.a
s=s==null?h:s.gaF(s)
if(s==null)s=C.u.gaF(new Uint8Array(0))
k=J.db(s)}j=0
for(;;){s=o.a
r=s==null
q=r?h:s.b
if(!(j<(q==null?0:q)))break
q=r?h:s.a
if(q==null)q=0
s=r?h:s.a
if(s==null)s=0
A.b71(l,(p-j)*n,m,k,j*q*n,s,n);++j}continue}j=0
for(;;){s=o.a
s=s==null?h:s.b
if(!(j<(s==null?0:s)))break
s=p-j
i=0
for(;;){r=o.a
r=r==null?h:r.a
if(!(i<(r==null?0:r)))break
r=t.a
r=r==null?h:r.cC(s,i,h)
o.xN(i,j,r==null?new A.eL():r);++i}++j}}v.toString
return v},
b71(d,e,f,g,h,i,j){var x,w,v,u,t
for(x=g.$flags|0,w=0;w<i;++w,e+=f)for(v=0;v<j;++v,h=u){u=h+1
t=d[e+v]
x&2&&B.E(g)
g[h]=t}},
So(d,e,f,g,h,i,j,k,l,m,n){var x,w,v=l*m,u=(1-l-m+v)*h,t=(l-v)*i,s=(m-v)*j,r=v*k
if(t>u){x=t
w=e}else{x=u
w=d}if(s>x){x=s
w=f}if(r>x)w=g
return w+(u*(d-w)+t*(e-w)+s*(f-w)+r*(g-w))/n},
bid(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n=e*e,m=n*e,l=a0*a0,k=l*a0,j=0.5*(-e+2*n-m),i=3*m,h=1+0.5*(-5*n+i),g=0.5*(e+4*n-i),f=0.5*(-n+m)
for(i=d.$flags|0,x=0.5*(-l+k),w=3*k,v=0.5*(a0+4*l-w),w=1+0.5*(-5*l+w),u=0.5*(-a0+2*l-k),t=0;t<4;++t){if(t===0)s=u
else if(t===1)s=w
else{r=t===2?v:x
s=r}q=t*4
r=d[q]
i&2&&B.E(d)
d[q]=r*(s*j)
r=q+1
d[r]=d[r]*(s*h)
r=q+2
d[r]=d[r]*(s*g)
r=q+3
d[r]=d[r]*(s*f)}for(p=0,o=1;o<16;++o)if(d[o]>d[p])p=o
return p},
b7p(d,e,f,g){var x,w,v=d[f]
for(x=0,w=0;w<16;++w)x+=e[w]*(d[w]-v)
return v+x/g},
mG(d,e,f){var x,w,v,u,t,s=e.gB(e),r=e.gcr(),q=d.gcS(),p=q==null?null:q.gcr()
if(p==null)p=d.gcr()
x=d.gB(d)
if(s===1){w=d.gB(d)>2?d.gf4():d.h(0,0)
e.m(0,0,A.Ep(!D.M9.t(0,p)?C.c.bn(w):w,p,r))}else if(s===2){w=x>2?d.gf4():d.h(0,0)
e.m(0,0,A.Ep(!D.M9.t(0,p)?C.c.bn(w):w,p,r))
e.m(0,1,A.Ep(x===2?d.h(0,1):d.gaA(),p,r))}else if(s<=x)for(v=0;v<s;++v)e.m(0,v,A.Ep(d.h(0,v),p,r))
else if(x===2){u=A.Ep(d.h(0,0),p,r)
if(s===3){e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)}else{f=A.Ep(d.h(0,1),p,r)
e.m(0,0,u)
e.m(0,1,u)
e.m(0,2,u)
e.m(0,3,f)}}else{for(v=0;v<x;++v)e.m(0,v,A.Ep(d.h(0,v),p,r))
t=x===1?e.h(0,0):0
for(v=x;v<s;++v)e.m(0,v,v===3?f:t)}return e},
bi3(d,e,f,g,h){var x,w,v=d.gcS(),u=v==null?null:v.gcr()
if(u==null)u=d.gcr()
v=h==null
x=v?null:h.gcr()
f=x==null?f:x
if(f==null)f=d.gcr()
x=v?null:h.gB(h)
g=x==null?g:x
if(g==null)g=d.gB(d)
if(e==null)e=0
if(f===u&&g===d.gB(d)){if(v)return d.da()
h.cW(d)
return h}switch(f.a){case 3:if(v)w=new A.uE(new Uint8Array(g))
else w=h
return A.mG(d,w,e)
case 0:return A.mG(d,v?new A.zi(g,0):h,e)
case 1:return A.mG(d,v?new A.zk(g,0):h,e)
case 2:if(v){v=g<3?1:2
w=new A.zm(g,new Uint8Array(v))}else w=h
return A.mG(d,w,e)
case 4:if(v)w=new A.zj(new Uint16Array(g))
else w=h
return A.mG(d,w,e)
case 5:if(v)w=new A.zl(new Uint32Array(g))
else w=h
return A.mG(d,w,e)
case 6:if(v)w=new A.zg(new Int8Array(g))
else w=h
return A.mG(d,w,e)
case 7:if(v)w=new A.ze(new Int16Array(g))
else w=h
return A.mG(d,w,e)
case 8:if(v)w=new A.zf(new Int32Array(g))
else w=h
return A.mG(d,w,e)
case 9:if(v)w=new A.zb(new Uint16Array(g))
else w=h
return A.mG(d,w,e)
case 10:if(v)w=new A.zc(new Float32Array(g))
else w=h
return A.mG(d,w,e)
case 11:if(v)w=new A.zd(new Float64Array(g))
else w=h
return A.mG(d,w,e)}},
eR(d){return d.gB(d)<3?d.gad():0.299*d.gad()+0.587*d.gau()+0.114*d.gap()},
hf(d){var x,w,v,u=$.b8M()
u.$flags&2&&B.E(u)
u[0]=d
x=$.blG()[0]
if(d===0)return x>>>16
if($.fQ==null)A.i5()
w=$.bbs.by()[x>>>23&511]
if(w!==0){v=x&8388607
return w+(v+4095+(v>>>13&1)>>>13)}return A.bqa(x)},
bqa(d){var x,w,v=d>>>16&32768,u=(d>>>23&255)-112,t=d&8388607
if(u<=0){if(u<-10)return v
t|=8388608
x=14-u
return(v|C.d.CM(t+(C.d.iP(1,x-1)-1)+(C.d.oh(t,x)&1),x))>>>0}else if(u===143)if(t===0)return v|31744
else{t=t>>>13
w=t===0?1:0
return v|t|w|31744}else{t=t+4095+(t>>>13&1)
if((t&8388608)!==0){++u
t=0}if(u>30)return v|31744
return(v|u<<10|t>>>13)>>>0}},
i5(){var x,w,v,u,t=$.fQ
if(t!=null)return t
x=new Uint32Array(65536)
$.fQ=J.b9x(C.hC.gaF(x),0,null)
t=new Uint16Array(512)
$.bbs.b=t
for(w=0;w<256;++w){v=(w&255)-112
if(v<=0||v>=30){t[w]=0
t[(w|256)>>>0]=0}else{u=v<<10>>>0
t[w]=u
t[(w|256)>>>0]=(u|32768)>>>0}}for(w=0;w<65536;++w)x[w]=A.bqb(w)
t=$.fQ
t.toString
return t},
bqb(d){var x,w=d>>>15&1,v=d>>>10&31,u=d&1023
if(v===0)if(u===0)return w<<31>>>0
else{while((u&1024)===0){u=u<<1;--v}++v
u&=4294966271}else if(v===31){x=w<<31
if(u===0)return(x|2139095040)>>>0
else return(x|u<<13|2139095040)>>>0}return(w<<31|v+112<<23|u<<13)>>>0},
b2I(d,e){return A.bDG(d,e,e)},
bDG(d,e,f){var x=0,w=B.A(f),v,u
var $async$b2I=B.B(function(g,h){if(g===1)return B.x(h,w)
for(;;)switch(x){case 0:u=B.dy(null,y.i)
x=3
return B.r(u,$async$b2I)
case 3:v=d.$0()
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$b2I,w)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[5],A)
D=c[11]
A.aJV.prototype={}
A.b_A.prototype={
aME(d,e,f,g,h){var x=e.a
e.a=D.o8
try{this.aIy(d,e,f,h)}finally{e.a=x}},
aIy(d,e,f,g){var x,w,v,u,t,s,r
if(g===8)x=9
else x=g
w=(x-8<<4|8)>>>0
e.fj(w)
v=w*256
for(u=0;t=(u|0)>>>0,C.d.D(v+t,31)!==0;)++u
e.fj(t)
s=d.c
r=A.bCJ(d)
d.c=s
t=d.gB(0)
A.boW(d,this.a,t,6,e,g)
e.aUc(r)}}
A.D3.prototype={
K(){return"_DeflateFlushMode."+this.b}}
A.amq.prototype={
az6(d,e,f,g){var x,w,v,u,t,s,r=this
if(g===8)g=9
x=!0
if(g>=9)if(g<=15)x=d>9
if(x)throw B.h(B.bW("Invalid Deflate parameters",null))
w=r.auh(d)
if(w==null)return!1
$.n0.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(f!=null&&f>=0){x=f+262
v=9
for(;;){if(!(v<g&&C.d.kO(1,v)<=x))break;++v}x=f+2
u=10
for(;;){if(!(u<14&&C.d.kO(1,u)<x))break;++u}t=u
g=v}else t=14
r.as=g
x=r.Q=C.d.kO(1,g)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.d.kO(1,t)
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
x.c=$.blq()
x=r.R8
x.a=r.p2
x.c=$.blp()
x=r.RG
x.a=r.p3
x.c=$.blo()
r.a7=r.aa=0
r.X=8
r.a1P()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
asd(d){var x,w,v,u,t=this,s=t.x
s===$&&B.a()
if(s!==0)t.Mf()
s=t.a
x=s.c
s=s.d
s===$&&B.a()
w=!0
if(x>=s){s=t.k2
s===$&&B.a()
if(s===0)s=d!==D.nv&&t.c!==666
else s=w}else s=w
if(s){switch($.n0.by().e){case 0:v=t.asg(d)
break
case 1:v=t.ase(d)
break
case 2:v=t.asf(d)
break
default:v=-1
break}s=v===2
if(s||v===3)t.c=666
if(v===0||s)return 0
if(v===1){if(d===D.kmQ){t.h6(2,3)
s=$.b3C()
t.vn(256,s)
t.a7D()
x=t.X
x===$&&B.a()
w=t.a7
w===$&&B.a()
if(1+x+10-w<9){t.h6(2,3)
t.vn(256,s)
t.a7D()}t.X=7}else{t.a5A(0,0,!1)
if(d===D.kmR){s=t.cy
s===$&&B.a()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.a()
x.$flags&2&&B.E(x)
x[u]=0}}}t.Mf()}}if(d!==D.jN)return 0
return 1},
a1P(){var x=this,w=x.p1
w===$&&B.a()
C.d6.tG(w,0,572,0)
w=x.p2
w===$&&B.a()
C.d6.tG(w,0,60,0)
w=x.p3
w===$&&B.a()
C.d6.tG(w,0,38,0)
w=x.p1
w.$flags&2&&B.E(w)
w[512]=1
x.y2=x.V=x.bd=x.v=0},
NQ(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.a()
if(!(t<=x))break
if(t<x&&A.baP(d,v[t+1],v[t],r))++t
if(A.baP(d,u,v[t],r))break
x=v[t]
s&2&&B.E(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.E(v)
v[e]=u},
a3X(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&B.E(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&B.a()
p=n*2
o=v[p]
v.$flags&2&&B.E(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&B.a()
p=n*2
o=v[p]
v.$flags&2&&B.E(v)
v[p]=o+1}v===$&&B.a()
p=v[32]
v.$flags&2&&B.E(v)
v[32]=p+1}else if(s<=10){v===$&&B.a()
p=v[34]
v.$flags&2&&B.E(v)
v[34]=p+1}else{v===$&&B.a()
p=v[36]
v.$flags&2&&B.E(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
aqb(){var x,w,v=this,u=v.p1
u===$&&B.a()
x=v.p4.b
x===$&&B.a()
v.a3X(u,x)
x=v.p2
x===$&&B.a()
u=v.R8.b
u===$&&B.a()
v.a3X(x,u)
v.RG.L6(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.a()
if(u[$.b8F()[w]*2+1]!==0)break}u=v.bd
u===$&&B.a()
v.bd=u+(3*(w+1)+5+5+4)
return w},
aFu(d,e,f){var x,w,v,u=this
u.h6(d-257,5)
x=e-1
u.h6(x,5)
u.h6(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.a()
u.h6(v[$.b8F()[w]*2+1],3)}v=u.p1
v===$&&B.a()
u.a4r(v,d-1)
v=u.p2
v===$&&B.a()
u.a4r(v,x)},
a4r(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.h6(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.a()
p=m*2
n.h6(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.a()
n.h6(q[32]&65535,q[33]&65535)
n.h6(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.a()
n.h6(q[34]&65535,q[35]&65535)
n.h6(t-3,3)}else{q===$&&B.a()
n.h6(q[36]&65535,q[37]&65535)
n.h6(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aDL(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.a()
w=v.x
w===$&&B.a()
C.u.d_(x,w,w+f,d,e)
v.x=v.x+f},
ln(d){var x,w=this.f
w===$&&B.a()
x=this.x
x===$&&B.a()
this.x=x+1
w.$flags&2&&B.E(w)
w[x]=d},
vn(d,e){var x=d*2
this.h6(e[x]&65535,e[x+1]&65535)},
h6(d,e){var x,w=this,v=w.a7
v===$&&B.a()
x=w.aa
if(v>16-e){x===$&&B.a()
v=w.aa=(x|C.d.iP(d,v)&65535)>>>0
w.ln(v)
w.ln(A.jI(v,8))
w.aa=A.jI(d,16-w.a7)
w.a7=w.a7+(e-16)}else{x===$&&B.a()
w.aa=(x|C.d.iP(d,v)&65535)>>>0
w.a7=v+e}},
zt(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.a()
x=s.bq
x===$&&B.a()
w=s.y2
w===$&&B.a()
v=A.jI(d,8)
r.$flags&2&&B.E(r)
r[x+w*2]=v
v=s.f
w=s.bq
x=s.y2
v.$flags&2&&B.E(v)
v[w+x*2+1]=d
w=s.xr
w===$&&B.a()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&B.a()
x=e*2
w=r[x]
r.$flags&2&&B.E(r)
r[x]=w+1}else{r=s.V
r===$&&B.a()
s.V=r+1
r=s.p1
r===$&&B.a()
x=($.b8H()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.E(r)
r[x]=w+1
w=s.p2
w===$&&B.a()
x=A.bfI(d-1)*2
r=w[x]
w.$flags&2&&B.E(w)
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
u+=w[t*2]*(5+$.b3A()[t])}u=A.jI(u,3)
w=s.V
w===$&&B.a()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.a()
return r===x-1},
a_0(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.a()
if(q!==0){x=0
do{q=r.f
q===$&&B.a()
w=r.bq
w===$&&B.a()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.a()
u=q[w+x]&255;++x
if(v===0)r.vn(u,d)
else{t=$.b8H()[u]
r.vn(t+256+1,d)
s=$.b8G()[t]
if(s!==0)r.h6(u-$.bli()[t],s);--v
t=A.bfI(v)
r.vn(t,e)
s=$.b3A()[t]
if(s!==0)r.h6(v-$.blh()[t],s)}}while(x<r.y2)}r.vn(256,d)
r.X=d[513]},
ajh(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.a()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.a()
u+=x[w*2];++w}while(w<256){x===$&&B.a()
v+=x[w*2];++w}this.y=v>A.jI(u,2)?0:1},
a7D(){var x=this,w=x.a7
w===$&&B.a()
if(w===16){w=x.aa
w===$&&B.a()
x.ln(w)
x.ln(A.jI(w,8))
x.a7=x.aa=0}else if(w>=8){w=x.aa
w===$&&B.a()
x.ln(w)
x.aa=A.jI(x.aa,8)
x.a7=x.a7-8}},
Z5(){var x=this,w=x.a7
w===$&&B.a()
if(w>8){w=x.aa
w===$&&B.a()
x.ln(w)
x.ln(A.jI(w,8))}else if(w>0){w=x.aa
w===$&&B.a()
x.ln(w)}x.a7=x.aa=0},
pD(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.a()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.a()
r=w-r
w=s.k4
w===$&&B.a()
if(w>0){if(s.y===2)s.ajh()
s.p4.L6(s)
s.R8.L6(s)
v=s.aqb()
w=s.bd
w===$&&B.a()
u=A.jI(w+3+7,3)
w=s.v
w===$&&B.a()
t=A.jI(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.a5A(x,r,d)
else if(t===u){s.h6(2+(d?1:0),3)
s.a_0($.b3C(),$.b8J())}else{s.h6(4+(d?1:0),3)
r=s.p4.b
r===$&&B.a()
x=s.R8.b
x===$&&B.a()
s.aFu(r+1,x+1,v+1)
x=s.p1
x===$&&B.a()
r=s.p2
r===$&&B.a()
s.a_0(x,r)}s.a1P()
if(d)s.Z5()
s.fr=s.id
s.Mf()},
asg(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.a()
x=r-5
x=65535>x?x:65535
for(r=d===D.nv;;){w=s.k2
w===$&&B.a()
if(w<=1){s.M6()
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
s.pD(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.a()
if(w-v>=t-262)s.pD(!1)}r=d===D.jN
s.pD(r)
return r?3:1},
a5A(d,e,f){var x,w=this
w.h6(f?1:0,3)
w.Z5()
w.X=8
w.ln(e)
w.ln(A.jI(e,8))
x=(~e>>>0)+65536&65535
w.ln(x)
w.ln(A.jI(x,8))
x=w.ax
x===$&&B.a()
w.aDL(x,d,e)},
M6(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
C.u.d_(w,0,x,w,x)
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
v&2&&B.E(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&B.a()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&B.E(x)
x[s]=v}while(--r,r!==0)
u+=t}}x=m.c
w=m.d
w===$&&B.a()
if(x>=w)return
x=n.ax
x===$&&B.a()
r=n.aDT(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.a()
o=C.d.iP(p,o)
v=w[v+1]
w=n.dx
w===$&&B.a()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!(m.c>=m.d))},
ase(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.nv,w=$.n0.a,v=0;;){u=m.k2
u===$&&B.a()
if(u<262){m.M6()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.a()
t=m.dy
t===$&&B.a()
t=C.d.iP(u,t)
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
q.$flags&2&&B.E(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.E(u)
u[r]=s}if(v!==0){u=m.id
u===$&&B.a()
t=m.Q
t===$&&B.a()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&B.a()
if(u!==2)m.fx=m.a2k(v)}u=m.fx
u===$&&B.a()
t=m.id
if(u>=3){t===$&&B.a()
o=m.zt(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.n0.b
if(s===$.n0)B.a2(B.vw(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.a()
r=m.dy
r===$&&B.a()
r=C.d.iP(s,r)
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
p.$flags&2&&B.E(p)
p[(t&n)>>>0]=r
s.$flags&2&&B.E(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&B.a()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&B.a()
r=C.d.iP(s,r)
u=t[u+1]
t=m.dx
t===$&&B.a()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.a()
t===$&&B.a()
o=m.zt(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.pD(!1)}x=d===D.jN
m.pD(x)
return x?3:1},
asf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.nv,w=$.n0.a,v=0;;){u=l.k2
u===$&&B.a()
if(u<262){l.M6()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.a()
t=l.dy
t===$&&B.a()
t=C.d.iP(u,t)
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
q.$flags&2&&B.E(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.E(u)
u[r]=s}u=l.fx
u===$&&B.a()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.n0.b
if(s===$.n0)B.a2(B.vw(w))
if(u<s.b){u=l.id
u===$&&B.a()
t=l.Q
t===$&&B.a()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.a()
if(u!==2){u=l.a2k(v)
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
n=l.zt(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.a()
r=l.dy
r===$&&B.a()
r=C.d.iP(s,r)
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
p.$flags&2&&B.E(p)
p[(t&m)>>>0]=r
s.$flags&2&&B.E(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.pD(!1)}else{u=l.go
u===$&&B.a()
if(u!==0){u=l.ax
u===$&&B.a()
t=l.id
t===$&&B.a()
if(l.zt(0,u[t-1]&255))l.pD(!1)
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
l.zt(0,x[w-1]&255)
l.go=0}x=d===D.jN
l.pD(x)
return x?3:1},
a2k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.n0.by().d,g=i.id
g===$&&B.a()
x=i.k3
x===$&&B.a()
w=i.Q
w===$&&B.a()
w-=262
v=g>w?g-w:0
u=$.n0.by().c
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
if(i.k3>=$.n0.by().a)h=h>>>2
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
aDT(d,e,f){var x,w,v,u,t,s,r=this
if(f!==0){x=r.a
w=x.c
x=x.d
x===$&&B.a()
x=w>=x}else x=!0
if(x)return 0
v=r.a.aeK(f)
u=v.gB(0)
if(u===0)return 0
t=v.xh()
s=t.length
if(u>s)u=s
C.u.ft(d,e,e+u,t)
r.e+=u
r.d=A.bCL(t,r.d)
return u},
Mf(){var x,w=this,v=w.x
v===$&&B.a()
x=w.f
x===$&&B.a()
w.b.aUb(x,v)
x=w.w
x===$&&B.a()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
auh(d){switch(d){case 0:return new A.lg(0,0,0,0,0)
case 1:return new A.lg(4,4,8,4,1)
case 2:return new A.lg(4,5,16,8,1)
case 3:return new A.lg(4,6,32,32,1)
case 4:return new A.lg(4,4,16,16,2)
case 5:return new A.lg(8,16,32,32,2)
case 6:return new A.lg(8,16,128,128,2)
case 7:return new A.lg(8,32,128,256,2)
case 8:return new A.lg(32,128,258,1024,2)
case 9:return new A.lg(32,258,258,4096,2)}return null}}
A.lg.prototype={}
A.aQu.prototype={
au6(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&B.a()
x=e.c
x===$&&B.a()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&B.E(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&B.a()
o=q[p]
d.$flags&2&&B.E(d)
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
s&2&&B.E(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.bd
o===$&&B.a()
a0.bd=o+h*(r+i)
if(p){o=a0.v
o===$&&B.a()
a0.v=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&B.E(x)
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
if(o!==r){k=a0.bd
k===$&&B.a()
a0.bd=k+(r-o)*d[s]
d[p]=r}--l}}},
L6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&B.a()
x=h.c
x===$&&B.a()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&B.E(u)
u[o]=q
r&2&&B.E(s)
s[q]=0
p=q}else{x&2&&B.E(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&B.E(u)
u[n]=m
n=m*2
x&2&&B.E(g)
g[n]=1
r&2&&B.E(s)
s[m]=0
l=d.bd
l===$&&B.a()
d.bd=l-1
if(o){l=d.v
l===$&&B.a()
d.v=l-w[n+1]}}h.b=p
for(q=C.d.b1(n,2);q>=1;--q)d.NQ(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.E(u)
u[1]=o
d.NQ(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&B.E(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&B.E(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.NQ(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.au6(d)
A.bwu(g,p,d.rx)}}
A.aXL.prototype={}
A.a6r.prototype={
a9Y(d,e,f){var x=d.length,w=A.bsm(D.o8,x<32768?x+64:null)
D.koh.aME(A.b5a(d,D.tv,null,null),w,e,!1,f)
return J.hy(C.u.gaF(w.c),w.c.byteOffset,w.b)},
oD(d){return this.a9Y(d,null,15)}}
A.TR.prototype={
K(){return"ByteOrder."+this.b}}
A.aso.prototype={
gB(d){var x=this.b
return x==null?0:x.length-this.c},
h(d,e){var x=this.b
x.toString
return x[C.d.Y(this.c,e)]},
akb(d,e){var x=this.b
if(x==null)return A.b5a(B.b([],y.t),D.tv,null,null)
return A.b5a(x,this.a,d,e)},
xh(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gB(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.h(B.cY(v,0,w,"position",null))
return J.hy(C.u.gaF(s),t.b.byteOffset+t.c,x)}}
A.asp.prototype={
aeK(d){var x=this,w=x.akb(d,x.c)
x.c=x.c+w.gB(0)
return w}}
A.axw.prototype={
fj(d){var x,w,v=this
if(v.b===v.c.length)v.ats()
x=v.c
w=v.b++
x.$flags&2&&B.E(x)
x[w]=d},
aUb(d,e){var x,w,v,u,t=this
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.a_X(w-u)
C.u.ft(v,x,w,d)
t.b+=e},
a_X(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.u.ft(x,0,this.b,w)
this.c=x},
ats(){return this.a_X(null)},
gB(d){return this.b}}
A.axx.prototype={
aUc(d){var x=this,w=d&255,v=d>>>24&255,u=d>>>16&255,t=d>>>8&255
if(x.a===D.o8){x.fj(v)
x.fj(u)
x.fj(t)
x.fj(w)}else{x.fj(w)
x.fj(t)
x.fj(u)
x.fj(v)}}}
A.e0.prototype={
q(){var x=this.b
return++this.a<x.gB(x)},
gN(){return this.b.h(0,this.a)}}
A.mW.prototype={
K(){return"ChannelOrder."+this.b}}
A.zb.prototype={
da(){return new A.zb(new Uint16Array(B.cv(this.a)))},
gcr(){return D.ha},
gB(d){return this.a.length},
gcS(){return null},
h(d,e){var x,w=this.a
if(e<w.length){w=w[e]
x=$.fQ
w=(x!=null?x:A.i5())[w]}else w=0
return w},
m(d,e,f){var x,w=this.a
if(e<w.length){x=A.hf(f)
w.$flags&2&&B.E(w)
w[e]=x}},
gbZ(){return this.gad()},
gad(){var x,w=this.a
if(!C.d6.ga0(w)){w=w[0]
x=$.fQ
w=(x!=null?x:A.i5())[w]}else w=0
return w},
gau(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else if(w>1){x=x[1]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else x=0
return x},
gap(){var x=this.a,w=x.length
if(w===2){x=x[0]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else if(w>2){x=x[2]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else x=0
return x},
gaA(){var x=this.a,w=x.length
if(w===2){x=x[1]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else if(w>3){x=x[3]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else x=0
return x},
gf4(){return this.a.length===2?this.gad():A.eR(this)},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1}
A.zc.prototype={
da(){return new A.zc(new Float32Array(B.cv(this.a)))},
gcr(){return D.h7},
gB(d){return this.a.length},
gcS(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.E(x)
x[e]=f}},
gbZ(){var x=this.a
return!C.fg.ga0(x)?x[0]:0},
gad(){var x=this.a
return!C.fg.ga0(x)?x[0]:0},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gap(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gf4(){var x=this.a
if(x.length===2)x=!C.fg.ga0(x)?x[0]:0
else x=A.eR(this)
return x},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1}
A.zd.prototype={
da(){return new A.zd(new Float64Array(B.cv(this.a)))},
gcr(){return D.h8},
gB(d){return this.a.length},
gcS(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x=this.a
if(e<x.length){x.$flags&2&&B.E(x)
x[e]=f}},
gbZ(){var x=this.a
return!C.hB.ga0(x)?x[0]:0},
gad(){var x=this.a
return!C.hB.ga0(x)?x[0]:0},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gap(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:1
return x},
gf4(){var x=this.a
if(x.length===2)x=!C.hB.ga0(x)?x[0]:0
else x=A.eR(this)
return x},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1}
A.ze.prototype={
da(){return new A.ze(new Int16Array(B.cv(this.a)))},
gcr(){return D.iS},
gB(d){return this.a.length},
gcS(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.R(f)
w.$flags&2&&B.E(w)
w[e]=x}},
gbZ(){var x=this.a
return!C.ms.ga0(x)?x[0]:0},
gad(){var x=this.a
return!C.ms.ga0(x)?x[0]:0},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gap(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf4(){var x=this.a
if(x.length===2)x=!C.ms.ga0(x)?x[0]:0
else x=A.eR(this)
return x},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1}
A.zf.prototype={
da(){return new A.zf(new Int32Array(B.cv(this.a)))},
gcr(){return D.iT},
gB(d){return this.a.length},
gcS(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.R(f)
w.$flags&2&&B.E(w)
w[e]=x}},
gbZ(){var x=this.a
return!C.c8.ga0(x)?x[0]:0},
gad(){var x=this.a
return!C.c8.ga0(x)?x[0]:0},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gap(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf4(){var x=this.a
if(x.length===2)x=!C.c8.ga0(x)?x[0]:0
else x=A.eR(this)
return x},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1}
A.zg.prototype={
da(){return new A.zg(new Int8Array(B.cv(this.a)))},
gcr(){return D.iR},
gB(d){return this.a.length},
gcS(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.R(f)
w.$flags&2&&B.E(w)
w[e]=x}},
gbZ(){var x=this.a
return!C.mt.ga0(x)?x[0]:0},
gad(){var x=this.a
return!C.mt.ga0(x)?x[0]:0},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gap(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf4(){var x=this.a
if(x.length===2)x=!C.mt.ga0(x)?x[0]:0
else x=A.eR(this)
return x},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1}
A.zi.prototype={
da(){var x=this.b
x===$&&B.a()
return new A.zi(this.a,x)},
gcr(){return D.h5},
gcS(){return null},
rv(d){var x
if(d<this.a){x=this.b
x===$&&B.a()
x=C.d.oh(x,7-d)&1}else x=0
return x},
uO(d,e){var x
if(d>=this.a)return
d=7-d
x=this.b
x===$&&B.a()
this.b=e!==0?(x|C.d.iP(1,d))>>>0:(x&~(C.d.iP(1,d)&255))>>>0},
h(d,e){return this.rv(e)},
m(d,e,f){return this.uO(e,f)},
gbZ(){return this.rv(0)},
gad(){return this.rv(0)},
gau(){return this.rv(this.a===2?0:1)},
gap(){return this.rv(this.a===2?0:2)},
gaA(){return this.rv(this.a===2?1:3)},
gf4(){return this.a===2?this.rv(0):A.eR(this)},
xO(d,e,f,g){var x,w=this
w.uO(0,d)
x=w.a
if(x===2)w.uO(1,g)
else if(x>2){w.uO(1,e)
w.uO(2,f)
w.uO(3,g)}},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
gB(d){return this.a}}
A.zj.prototype={
da(){return new A.zj(new Uint16Array(B.cv(this.a)))},
gcr(){return D.iP},
gB(d){return this.a.length},
gcS(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.R(f)
w.$flags&2&&B.E(w)
w[e]=x}},
gbZ(){var x=this.a
return!C.d6.ga0(x)?x[0]:0},
gad(){var x=this.a
return!C.d6.ga0(x)?x[0]:0},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gap(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf4(){var x=this.a
if(x.length===2)x=!C.d6.ga0(x)?x[0]:0
else x=A.eR(this)
return x},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1}
A.zk.prototype={
da(){var x=this.b
x===$&&B.a()
return new A.zk(this.a,x)},
gcr(){return D.h6},
gcS(){return null},
rw(d){var x
if(d<this.a){x=this.b
x===$&&B.a()
x=C.d.oh(x,6-(d<<1>>>0))&3}else x=0
return x},
uP(d,e){var x,w,v
if(d>=this.a)return
x=D.aQr[d]
w=C.c.R(e)
v=this.b
v===$&&B.a()
this.b=(v&x|C.d.iP(w&3,6-(d<<1>>>0)))>>>0},
h(d,e){return this.rw(e)},
m(d,e,f){return this.uP(e,f)},
gbZ(){return this.rw(0)},
gad(){return this.rw(0)},
gau(){return this.rw(this.a===2?0:1)},
gap(){return this.rw(this.a===2?0:2)},
gaA(){return this.rw(this.a===2?1:3)},
gf4(){return this.a===2?this.rw(0):A.eR(this)},
xO(d,e,f,g){var x,w=this
w.uP(0,d)
x=w.a
if(x===2)w.uP(1,g)
else if(x>2){w.uP(1,e)
w.uP(2,f)
w.uP(3,g)}},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
gB(d){return this.a}}
A.zl.prototype={
da(){return new A.zl(new Uint32Array(B.cv(this.a)))},
gcr(){return D.iQ},
gB(d){return this.a.length},
gcS(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.R(f)
w.$flags&2&&B.E(w)
w[e]=x}},
gbZ(){var x=this.a
return!C.hC.ga0(x)?x[0]:0},
gad(){var x=this.a
return!C.hC.ga0(x)?x[0]:0},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gap(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:0
return x},
gf4(){var x=this.a
if(x.length===2)x=!C.hC.ga0(x)?x[0]:0
else x=A.eR(this)
return x},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1}
A.zm.prototype={
da(){return new A.zm(this.a,new Uint8Array(B.cv(this.b)))},
gcr(){return D.h9},
gcS(){return null},
rz(d){var x
if(d<0||d>=this.a)x=0
else{x=this.b
x=d<2?C.d.oh(x[0],4-(d<<2>>>0))&15:C.d.oh(x[1],4-((d&1)<<2))&15}return x},
uQ(d,e){var x,w,v,u
if(d>=this.a)return
x=C.d.a_(C.c.R(e),0,15)
if(d>1){d&=1
w=1}else w=0
if(d===0){v=this.b
u=v[w]
v.$flags&2&&B.E(v)
v[w]=(u&15|x<<4)>>>0}else if(d===1){v=this.b
u=v[w]
v.$flags&2&&B.E(v)
v[w]=(u&240|x)>>>0}},
h(d,e){return this.rz(e)},
m(d,e,f){return this.uQ(e,f)},
gbZ(){return this.rz(0)},
gad(){return this.rz(0)},
gau(){return this.rz(this.a===2?0:1)},
gap(){return this.rz(this.a===2?0:2)},
gaA(){return this.rz(this.a===2?1:3)},
gf4(){return this.a===2?this.rz(0):A.eR(this)},
xO(d,e,f,g){var x,w=this
w.uQ(0,d)
x=w.a
if(x===2)w.uQ(1,g)
else if(x>2){w.uQ(1,e)
w.uQ(2,f)
w.uQ(3,g)}},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
gB(d){return this.a}}
A.uE.prototype={
aoD(d,e,f,g){var x=this.a
x.$flags&2&&B.E(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g},
da(){return new A.uE(new Uint8Array(B.cv(this.a)))},
gcr(){return D.cl},
gB(d){return this.a.length},
gcS(){return null},
h(d,e){var x=this.a
return e<x.length?x[e]:0},
m(d,e,f){var x,w=this.a
if(e<w.length){x=C.c.R(f)
w.$flags&2&&B.E(w)
w[e]=x}},
gbZ(){var x=this.a
return!C.u.ga0(x)?x[0]:0},
gad(){var x=this.a
return!C.u.ga0(x)?x[0]:0},
gau(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>1?x[1]:0
return x},
gap(){var x=this.a,w=x.length
if(w===2)x=x[0]
else x=w>2?x[2]:0
return x},
gaA(){var x=this.a,w=x.length
if(w===2)x=x[1]
else x=w>3?x[3]:255
return x},
gf4(){var x=this.a
if(x.length===2)x=!C.u.ga0(x)?x[0]:0
else x=A.eR(this)
return x},
gT(d){return new A.e0(this)},
j(d,e){var x,w
if(e==null)return!1
x=!1
if(y.G.b(e))if(e.gB(e)===this.a.length){x=e.gu(e)
w=B.R(this,B.l(this).i("n.E"))
x=x===B.as(w)}return x},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1}
A.alu.prototype={}
A.Uj.prototype={}
A.i6.prototype={
K(){return"Format."+this.b}}
A.H1.prototype={
K(){return"FormatType."+this.b}}
A.GL.prototype={
Cp(d){var x=$.b9f()
if(!x.am(d))return"<unknown>"
return x.h(0,d).a},
k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
for(x=j.a,w=new B.dJ(x,x.r,x.e),v=y.S,u=y.r,t=y.N,s=y.P,r="";w.q();){q=w.d
r+=q+"\n"
p=x.h(0,q)
for(q=p.a,q=new B.dJ(q,q.r,q.e);q.q();){o=q.d
n=p.h(0,o)
r=n==null?r+("\t"+j.Cp(o)+"\n"):r+("\t"+j.Cp(o)+": "+n.k(0)+"\n")}for(q=p.b.a,o=new B.dJ(q,q.r,q.e);o.q();){m=o.d
r+=m+"\n"
if(!q.am(m))q.m(0,m,new A.oT(B.p(v,u),new A.vq(B.p(t,s))))
l=q.h(0,m)
for(m=l.a,m=new B.dJ(m,m.r,m.e);m.q();){k=m.d
n=l.h(0,k)
r=n==null?r+("\t"+j.Cp(k)+"\n"):r+("\t"+j.Cp(k)+": "+n.k(0)+"\n")}}}return r.charCodeAt(0)==0?r:r}}
A.Xf.prototype={}
A.vq.prototype={
aoM(d){d.a.aK(0,new A.arU(this))},
am(d){return this.a.am(d)},
h(d,e){var x=this.a
if(!x.am(e))x.m(0,e,new A.oT(B.p(y.S,y.r),new A.vq(B.p(y.N,y.P))))
x=x.h(0,e)
x.toString
return x},
m(d,e,f){this.a.m(0,e,f)}}
A.oT.prototype={
aKz(d){d.a.aK(0,new A.arV(this))
d.b.a.aK(0,new A.arW(this))},
am(d){return this.a.am(d)},
h(d,e){if(typeof e=="string")e=D.GU.h(0,e)
if(typeof e=="number")return this.a.h(0,e)
return null},
m(d,e,f){var x
if(typeof e=="string")e=D.GU.h(0,e)
if(!B.j_(e))return
if(f instanceof A.Af)this.a.m(0,e,f)
else{x=$.b9f().h(0,e)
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
gjd(){var x=this.a.h(0,274)
return x==null?null:x.R(0)},
sjd(d){this.a.H(0,274)}}
A.re.prototype={
K(){return"IfdValueType."+this.b}}
A.Af.prototype={}
A.apY.prototype={
K(){return"FrameType."+this.b}}
A.ia.prototype={
gdE(){var x=this.x
return x===$?this.x=B.b([],y.g):x},
aoP(d,e,f,g){var x,w,v,u=this,t=d.gcr(),s=d.gnG(),r=d.a
u.a_h(g,e,t,s,r==null?null:r.gcS())
t=d.b
if(t!=null)u.b=B.Ia(t,y.N,y.I)
t=d.d
if(t!=null){s=y.N
u.d=B.Ia(t,s,s)}u.gdE().push(u)
if(!f){x=d.gdE().length
for(t=y.g,w=1;w<x;++w){v=d.x
u.op(A.Ym((v===$?d.x=B.b([],t):v)[w],e,!1,g))}}},
aoN(d,e,f){var x,w,v,u,t=this,s=d.b
if(s!=null)t.b=B.Ia(s,y.N,y.I)
s=d.d
if(s!=null){x=y.N
t.d=B.Ia(s,x,x)}t.gdE().push(t)
if(!e&&d.gdE().length>1){w=d.gdE().length
for(s=y.g,v=1;v<w;++v){u=d.x
t.op(A.lL((u===$?d.x=B.b([],s):u)[v],!1,!1))}}},
aoO(d,e,f,g,h,i,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
j.gdE().push(j)
if(a5>4)throw B.h(A.bbQ("An Image can only have 1-4 channels."))
if(a5===3)a6=D.of
else if(a5===4)a6=D.oe
else{x=a5===1?D.u_:D.tZ
a6=x}if(a5===1)a6=D.u_
else if(a5===2)a6=D.tZ
else if(a5===3){if(a6!==D.of&&a6!==D.tY)a6=D.of}else if(a5===4)if(a6!==D.tV&&a6!==D.oe&&a6!==D.tW&&a6!==D.tX)a6=D.oe
j.a1L(b1,a2,g,h,a3,a5,a7,a8,!1)
x=j.a
if(x==null)return
w=J.db(x.gaF(x))
v=J.hy(e,f,null)
if(h===D.h5)a9=C.c.dN(b1*a5/8)
else if(h===D.h6){x=C.c.dN(b1*a5/4)
a9=x}else{x=b1*a5
if(h===D.h9)x=C.c.dN(x/2)
else{u=D.k5X.h(0,h)
u.toString
u=x*u
x=u}a9=x}t=j.a.giC()
s=Math.min(a9,t)
for(r=0,q=0,p=0;p<a2;++p,q+=a9,r+=t)C.u.ft(w,r,r+s,B.Mk(v,q,q+s))
if(a5===3&&a6===D.tY)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.gad()
o.sad(o.gap())
o.sap(n)}else{x=a5===4
if(x&&a6===D.tW)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.gad()
m=o.gau()
l=o.gap()
o.sad(o.gaA())
o.sau(l)
o.sap(m)
o.saA(n)}else if(x&&a6===D.tX)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.gad()
m=o.gau()
l=o.gap()
o.sad(o.gaA())
o.sau(n)
o.sap(m)
o.saA(l)}else if(x&&a6===D.tV)for(x=j.a,x=x.gT(x);x.q();){o=x.gN()
n=o.gad()
m=o.gau()
l=o.gap()
k=o.gaA()
o.sad(l)
o.sau(m)
o.sap(n)
o.saA(k)}}},
op(d){var x=this
d.z=x.gdE().length
if(x.gdE().length===0||C.b.gak(x.gdE())!==d)x.gdE().push(d)
return d},
a1L(d,e,f,g,h,i,j,k,l){if(d<0||e<0)throw B.h(B.bW("Invalid image dimensions "+d+"x"+e,null))
this.c=h
if(f!=null)this.e=A.Xe(f)
this.a_h(d,e,g,i,j)},
a_h(d,e,f,g,h){var x,w,v=this,u=null
switch(f.a){case 0:if(h==null){x=C.c.dN(d*g/8)
w=new A.Ai($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.dN(d/8)
w=new A.Ai($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 1:if(h==null){x=C.c.dN(d*(g<<1>>>0)/8)
w=new A.Ak($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.dN(d/4)
w=new A.Ak($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 2:if(h==null){if(g===2)x=d
else if(g===4)x=d*2
else x=g===3?C.c.dN(d*1.5):C.c.dN(d/2)
w=new A.Al($,x,u,d,e,g)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}else{x=C.c.dN(d/2)
w=new A.Al($,x,h,d,e,1)
x=Math.max(x*e,1)
w.d=new Uint8Array(x)
v.a=w}break
case 3:x=d*e
if(h==null)v.a=new A.oU(new Uint8Array(x*g),u,d,e,g)
else v.a=new A.oU(new Uint8Array(x),h,d,e,1)
break
case 4:x=d*e
if(h==null)v.a=new A.Aj(new Uint16Array(x*g),u,d,e,g)
else v.a=new A.Aj(new Uint16Array(x),h,d,e,1)
break
case 5:v.a=new A.Hz(new Uint32Array(d*e*g),d,e,g)
break
case 6:v.a=new A.Hy(new Int8Array(d*e*g),d,e,g)
break
case 7:v.a=new A.Hw(new Int16Array(d*e*g),d,e,g)
break
case 8:v.a=new A.Hx(new Int32Array(d*e*g),d,e,g)
break
case 9:v.a=new A.Ht(new Uint16Array(d*e*g),d,e,g)
break
case 10:v.a=new A.Hu(new Float32Array(d*e*g),d,e,g)
break
case 11:v.a=new A.Hv(new Float64Array(d*e*4*g),d,e,g)
break}},
k(d){var x=this
return"Image("+x.gd5()+", "+x.gb7()+", "+x.gcr().b+", "+x.gnG()+")"},
gd5(){var x=this.a
x=x==null?null:x.a
return x==null?0:x},
gb7(){var x=this.a
x=x==null?null:x.b
return x==null?0:x},
gcr(){var x=this.a
x=x==null?null:x.gcr()
return x==null?D.cl:x},
gjt(){var x=this.a
x=x==null?null:x.gjt()
return x==null?D.f0:x},
gno(){var x=this.e
return x==null?this.e=new A.GL(B.p(y.N,y.P)):x},
gT(d){var x=this.a
return x.gT(x)},
xh(){var x=this.a
x=x==null?null:J.db(x.gaF(x))
if(x==null){x=this.a
x=x==null?null:x.gaF(x)
if(x==null)x=C.u.gaF(new Uint8Array(0))
x=J.db(x)}return x},
gnG(){var x=this.a
x=x==null?null:x.gcS()
x=x==null?null:x.b
if(x==null){x=this.a
x=x==null?null:x.c}return x==null?0:x},
gAR(){var x=this.a
return(x==null?null:x.gcS())!=null},
hh(d,e,f,g){var x=this.a
x=x==null?null:x.hh(d,e,f,g)
if(x==null)x=new A.uE(new Uint8Array(0))
return x},
cC(d,e,f){var x=this.a
x=x==null?null:x.cC(d,e,f)
return x==null?new A.eL():x},
jP(d,e){return this.cC(d,e,null)},
eO(d,e){if(d<0||d>=this.gd5()||e<0||e>=this.gb7())return new A.eL()
return this.cC(d,e,null)},
Vb(d,e,f){switch(f.a){case 0:return this.eO(C.c.R(d),C.c.R(e))
case 1:case 3:return this.ait(d,e)
case 2:return this.ais(d,e)}},
ait(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=C.c.R(a2),a0=d-(a2>=0?0:1),a1=a0+1
d=C.c.R(a3)
x=d-(a3>=0?0:1)
w=x+1
v=a2-a0
u=a3-x
d=new A.asf(v,u)
t=e.eO(a0,x)
s=w>=e.gb7()?t:e.eO(a0,w)
r=a1>=e.gd5()?t:e.eO(a1,x)
q=a1>=e.gd5()||w>=e.gb7()?t:e.eO(a1,w)
p=t.gaA()
o=r.gaA()
n=s.gaA()
m=q.gaA()
l=d.$4(p,o,n,m)
if(e.gnG()===2||e.gnG()===4)k=p===o&&p===n&&p===m
else k=!0
if(!k&&l>0){p=t.gaA()
o=r.gaA()
n=s.gaA()
m=q.gaA()
d=t.gad()
j=r.gad()
i=s.gad()
h=q.gad()
g=A.So(d,j,i,h,p,o,n,m,v,u,l)
d=t.gau()
j=r.gau()
i=s.gau()
h=q.gau()
f=A.So(d,j,i,h,p,o,n,m,v,u,l)
d=t.gap()
j=r.gap()
i=s.gap()
h=q.gap()
return e.hh(g,f,A.So(d,j,i,h,p,o,n,m,v,u,l),l)}return e.hh(d.$4(t.gad(),r.gad(),s.gad(),q.gad()),d.$4(t.gau(),r.gau(),s.gau(),q.gau()),d.$4(t.gap(),r.gap(),s.gap(),q.gap()),l)},
ais(f4,f5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8=this,e9=C.c.R(f4),f0=e9-(f4>=0?0:1),f1=f0-1,f2=f0+1,f3=f0+2
e9=C.c.R(f5)
x=e9-(f5>=0?0:1)
w=x-1
v=x+1
u=x+2
t=f4-f0
s=f5-x
e9=new A.ase()
r=e8.eO(f0,x)
q=r.gaA()
p=f1<0
o=!p
n=!o||w<0?r:e8.eO(f1,w)
m=w<0
l=m?r:e8.eO(f0,w)
k=m||f2>=e8.gd5()?r:e8.eO(f2,w)
j=f3>=e8.gd5()||m?r:e8.eO(f3,w)
i=n.gaA()
h=l.gaA()
g=k.gaA()
f=j.gaA()
e=e9.$5(t,i,h,g,f)
d=i===q&&h===q&&g===q&&f===q
a0=p?r:e8.eO(f1,x)
a1=f2>=e8.gd5()?r:e8.eO(f2,x)
a2=f3>=e8.gd5()?r:e8.eO(f3,x)
a3=a0.gaA()
a4=a1.gaA()
a5=a2.gaA()
a6=e9.$5(t,a3,q,a4,a5)
a7=a3===q&&a4===q&&a5===q
a8=!o||v>=e8.gb7()?r:e8.eO(f1,v)
a9=v>=e8.gb7()?r:e8.eO(f0,v)
b0=f2>=e8.gd5()||v>=e8.gb7()?r:e8.eO(f2,v)
b1=f3>=e8.gd5()||v>=e8.gb7()?r:e8.eO(f3,v)
b2=a8.gaA()
b3=a9.gaA()
b4=b0.gaA()
b5=b1.gaA()
b6=e9.$5(t,b2,b3,b4,b5)
b7=b2===q&&b3===q&&b4===q&&b5===q
b8=!o||u>=e8.gb7()?r:e8.eO(f1,u)
b9=u>=e8.gb7()?r:e8.eO(f0,u)
c0=f2>=e8.gd5()||u>=e8.gb7()?r:e8.eO(f2,u)
c1=f3>=e8.gd5()||u>=e8.gb7()?r:e8.eO(f3,u)
c2=b8.gaA()
c3=b9.gaA()
c4=c0.gaA()
c5=c1.gaA()
c6=e9.$5(t,c2,c3,c4,c5)
c7=c2===q&&c3===q&&c4===q&&c5===q
c8=e9.$5(s,e,a6,b6,c6)
c9=e8.gjt()!==D.l5
p=e8.a
d0=p==null?null:p.gd3()
if(d0==null)d0=0
d1=e8.gjt()===D.l4?-d0-1:0
if(e8.gnG()===2||e8.gnG()===4)d2=d&&a7&&b7&&c7
else d2=!0
if(!d2&&c8>0)return e8.aIr(B.b([n,l,k,j,a0,r,a1,a2,a8,a9,b0,b1,b8,b9,c0,c1],y.C),t,s,c8,c9,d1,d0)
d3=e9.$5(t,n.gad(),l.gad(),k.gad(),j.gad())
d4=e9.$5(t,n.gau(),l.gau(),k.gau(),j.gau())
d5=e9.$5(t,n.gap(),l.gap(),k.gap(),j.gap())
d6=e9.$5(t,a0.gad(),r.gad(),a1.gad(),a2.gad())
d7=e9.$5(t,a0.gau(),r.gau(),a1.gau(),a2.gau())
d8=e9.$5(t,a0.gap(),r.gap(),a1.gap(),a2.gap())
d9=e9.$5(t,a8.gad(),a9.gad(),b0.gad(),b1.gad())
e0=e9.$5(t,a8.gau(),a9.gau(),b0.gau(),b1.gau())
e1=e9.$5(t,a8.gap(),a9.gap(),b0.gap(),b1.gap())
e2=e9.$5(t,b8.gad(),b9.gad(),c0.gad(),c1.gad())
e3=e9.$5(t,b8.gau(),b9.gau(),c0.gau(),c1.gau())
e4=e9.$5(t,b8.gap(),b9.gap(),c0.gap(),c1.gap())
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
return e8.hh(e9,p,o,m)}return e8.hh(e5,e6,e7,c8)},
aIr(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p=new Float64Array(16),o=new Float64Array(16)
for(x=0,w=0;w<16;++w){v=d[w].gaA()
p[w]=v
if(v!==0)x=(x|C.d.kO(1,w))>>>0}u=A.bid(p,e,f)
for(w=0;w<16;++w){t=d[w].gad()
o[w]=t}s=A.b55(A.b7p(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gau()
o[w]=t}r=A.b55(A.b7p(o,p,u,g),o,x)
for(w=0;w<16;++w){t=d[w].gap()
o[w]=t}q=A.b55(A.b7p(o,p,u,g),o,x)
if(!h)return this.hh(s,r,q,g)
if(g<i)t=i
else t=g>j?j:g
return this.hh(s,r,q,t)},
xN(d,e,f){var x=this.a,w=x==null?null:x.gcS()
if(w!=null){x=this.a
if(x!=null)x.kx(d,e,A.Sv(w,f))
return}x=this.a
if(x!=null)x.hV(d,e,f.gad(),f.gau(),f.gap(),f.gaA())},
a8y(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
if(a3==null)a3=a1.gcr()
x=D.Hi.h(0,a3)
w=!1
if(a3===a1.gcr())if(a5===a1.gnG()){v=a1.a
w=(v==null?a2:v.gcS())==null}if(w){u=A.lL(a1,!1,!1)
return u}w=a1.gdE()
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
p=p==null?a2:A.Xe(p)
u=A.b53(a2,p,a3,r.y,r.w,q,a2,r.r,a5,a2,o,!1)
q=r.d
u.d=q!=null?B.Ia(q,v,v):a2
q=u.a
n=q==null?a2:q.gcS()
q=u.a
q=q==null?a2:q.gcS()
m=q==null?a2:q.gcr()
if(m==null)m=a3
if(n!=null){l=B.p(s,s)
q=r.a
k=q==null?a2:q.cC(0,0,a2)
if(k==null)k=new A.eL()
for(q=u.a,q=q.gT(q),p=n.b>3,j=0;q.q();){i=q.gN()
h=C.c.bn(k.gl7()*255)
g=C.c.bn(k.gkt()*255)
f=C.c.bn(k.gkU()*255)
e=p?C.c.bn(k.gkR()*255):0
d=(C.d.a_(h,0,255)|C.d.a_(g,0,255)<<8|C.d.a_(f,0,255)<<16|C.d.a_(e,0,255)<<24)>>>0
if(l.am(d)){o=l.h(0,d)
o.toString
i.sbZ(o)}else{l.m(0,d,j)
i.sbZ(j)
a0=A.bi3(k,x,m,a5,a2)
if(p)n.aUl(j,a0.gad(),a0.gau(),a0.gap(),a0.gaA())
else n.aUk(j,a0.gad(),a0.gau(),a0.gap());++j}k.q()}}else if(!A.bqY(r,u,x))A.bbT(r,u,x)
t=u
break}t.toString
return t},
aKx(d,e){return this.a8y(null,d,e)}}
A.hM.prototype={
gcS(){return null}}
A.Ht.prototype={
lB(d){var x=this,w=x.d
if(d)w=new Uint16Array(w.length)
else w=new Uint16Array(B.cv(w))
return new A.Ht(w,x.a,x.b,x.c)},
gcr(){return D.ha},
gjt(){return D.l5},
gaF(d){return C.d6.gaF(this.d)},
gly(){return 16},
giC(){return this.a*this.c*2},
gT(d){return A.bdl(this)},
gB(d){return this.d.byteLength},
gd3(){return 1},
hh(d,e,f,g){var x=new Uint16Array(4),w=new A.zb(x)
x[0]=A.hf(d)
x[1]=A.hf(e)
x[2]=A.hf(f)
x[3]=A.hf(g)
x=w
return x},
cC(d,e,f){var x,w
if(f==null||!(f instanceof A.w7)||f.d!==this)f=A.bdl(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x=this.c,w=this.d,v=A.hf(f)
w.$flags&2&&B.E(w)
w[e*this.a*x+d*x]=v},
hV(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=A.hf(f)
v.$flags&2&&B.E(v)
v[w]=u
if(x===2)v[w+1]=A.hf(i)
else if(x>2){v[w+1]=A.hf(g)
v[w+2]=A.hf(h)
if(x>3)v[w+3]=A.hf(i)}},
k(d){return"ImageDataFloat16("+this.a+", "+this.b+", "+this.c+")"}}
A.Hu.prototype={
lB(d){var x=this,w=x.d
if(d)w=new Float32Array(w.length)
else w=new Float32Array(B.cv(w))
return new A.Hu(w,x.a,x.b,x.c)},
gcr(){return D.h7},
gjt(){return D.l5},
gaF(d){return C.fg.gaF(this.d)},
gly(){return 32},
gT(d){return A.bdm(this)},
gB(d){return this.d.byteLength},
gd3(){return 1},
giC(){return this.a*this.c*4},
hh(d,e,f,g){var x=A.boc(d,e,f,g)
return x},
cC(d,e,f){var x,w
if(f==null||!(f instanceof A.w8)||f.d!==this)f=A.bdm(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.E(w)
w[e*this.a*x+d*x]=f},
hV(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.E(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat32("+this.a+", "+this.b+", "+this.c+")"}}
A.Hv.prototype={
lB(d){var x=this,w=x.d
if(d)w=new Float64Array(w.length)
else w=new Float64Array(B.cv(w))
return new A.Hv(w,x.a,x.b,x.c)},
gcr(){return D.h8},
gjt(){return D.l5},
gaF(d){return C.hB.gaF(this.d)},
gB(d){return this.d.byteLength},
gly(){return 64},
gT(d){return A.bdn(this)},
gd3(){return 1},
giC(){return this.a*this.c*8},
hh(d,e,f,g){var x=new Float64Array(4),w=new A.zd(x)
x[0]=d
x[1]=e
x[2]=f
x[3]=g
x=w
return x},
cC(d,e,f){var x,w
if(f==null||!(f instanceof A.w9)||f.d!==this)f=A.bdn(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x=this.c,w=this.d
w.$flags&2&&B.E(w)
w[e*this.a*x+d*x]=f},
hV(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d
v.$flags&2&&B.E(v)
v[w]=f
if(x===2)v[w+1]=i
else if(x>2){v[w+1]=g
v[w+2]=h
if(x>3)v[w+3]=i}},
k(d){return"ImageDataFloat64("+this.a+", "+this.b+", "+this.c+")"}}
A.Hw.prototype={
lB(d){var x=this,w=x.d
if(d)w=new Int16Array(w.length)
else w=new Int16Array(B.cv(w))
return new A.Hw(w,x.a,x.b,x.c)},
gcr(){return D.iS},
gjt(){return D.l4},
gaF(d){return C.ms.gaF(this.d)},
gT(d){return A.bdo(this)},
gB(d){return this.d.byteLength},
gd3(){return 32767},
gly(){return 16},
giC(){return this.a*this.c*2},
hh(d,e,f,g){var x=C.c.R(d),w=C.c.R(e),v=C.c.R(f),u=C.c.R(g),t=new Int16Array(4),s=new A.ze(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cC(d,e,f){var x,w
if(f==null||!(f instanceof A.wa)||f.d!==this)f=A.bdo(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x=this.c,w=this.d,v=C.c.R(f)
w.$flags&2&&B.E(w)
w[e*this.a*x+d*x]=v},
hV(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.R(f)
v.$flags&2&&B.E(v)
v[w]=u
if(x===2)v[w+1]=C.c.R(i)
else if(x>2){v[w+1]=C.c.R(g)
v[w+2]=C.c.R(h)
if(x>3)v[w+3]=C.c.R(i)}},
k(d){return"ImageDataInt16("+this.a+", "+this.b+", "+this.c+")"}}
A.Hx.prototype={
lB(d){var x=this,w=x.d
if(d)w=new Int32Array(w.length)
else w=new Int32Array(B.cv(w))
return new A.Hx(w,x.a,x.b,x.c)},
gcr(){return D.iT},
gjt(){return D.l4},
gaF(d){return C.c8.gaF(this.d)},
gly(){return 32},
giC(){return this.a*this.c*4},
gT(d){return A.bdp(this)},
gB(d){return this.d.byteLength},
gd3(){return 2147483647},
hh(d,e,f,g){var x=C.c.R(d),w=C.c.R(e),v=C.c.R(f),u=C.c.R(g),t=new Int32Array(4),s=new A.zf(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cC(d,e,f){var x,w
if(f==null||!(f instanceof A.wb)||f.d!==this)f=A.bdp(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x=this.c,w=this.d,v=C.c.R(f)
w.$flags&2&&B.E(w)
w[e*this.a*x+d*x]=v},
hV(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.R(f)
v.$flags&2&&B.E(v)
v[w]=u
if(x===2)v[w+1]=C.c.R(i)
else if(x>2){v[w+1]=C.c.R(g)
v[w+2]=C.c.R(h)
if(x>3)v[w+3]=C.c.R(i)}},
k(d){return"ImageDataInt32("+this.a+", "+this.b+", "+this.c+")"}}
A.Hy.prototype={
lB(d){var x=this,w=x.d
if(d)w=new Int8Array(w.length)
else w=new Int8Array(B.cv(w))
return new A.Hy(w,x.a,x.b,x.c)},
gcr(){return D.iR},
gjt(){return D.l4},
gaF(d){return C.mt.gaF(this.d)},
giC(){return this.a*this.c},
gT(d){return A.bdq(this)},
gB(d){return this.d.byteLength},
gd3(){return 127},
gly(){return 8},
hh(d,e,f,g){var x=C.c.R(d),w=C.c.R(e),v=C.c.R(f),u=C.c.R(g),t=new Int8Array(4),s=new A.zg(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cC(d,e,f){var x,w
if(f==null||!(f instanceof A.wc)||f.d!==this)f=A.bdq(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x=this.c,w=this.d,v=C.c.R(f)
w.$flags&2&&B.E(w)
w[e*(this.a*x)+d*x]=v},
hV(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.R(f)
v.$flags&2&&B.E(v)
v[w]=u
if(x===2)v[w+1]=C.c.R(i)
else if(x>2){v[w+1]=C.c.R(g)
v[w+2]=C.c.R(h)
if(x>3)v[w+3]=C.c.R(i)}},
k(d){return"ImageDataInt8("+this.a+", "+this.b+", "+this.c+")"}}
A.Ai.prototype={
aUp(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.ax()
this.d=x},
lB(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.cv(v))}x=w.f
x=x==null?null:x.da()
return new A.Ai(v,w.e,x,w.a,w.b,w.c)},
gcr(){return D.h5},
gjt(){return D.f0},
gB(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gd3(){var x=this.f
x=x==null?null:x.gd3()
return x==null?1:x},
gaF(d){var x=this.d
x===$&&B.a()
return C.u.gaF(x)},
gly(){return 1},
gT(d){return A.az7(this)},
hh(d,e,f,g){var x=new A.zi(4,0)
x.xO(C.c.R(d),C.c.R(e),C.c.R(f),C.c.R(g))
return x},
cC(d,e,f){if(f==null||!(f instanceof A.wd)||f.f!==this)f=A.az7(this)
f.m9(d,e)
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.az7(w):x).m9(d,e)
w.r.i0(0,f)},
hV(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.az7(v):x).m9(d,e)
x=v.r
w=x.f.c
if(w>0){x.i0(0,f)
if(w===2)x.i0(1,i)
else if(w>2){x.i0(1,g)
x.i0(2,h)
if(w>3)x.i0(3,i)}}},
k(d){return"ImageDataUint1("+this.a+", "+this.b+", "+this.c+")"},
giC(){return this.e},
gcS(){return this.f}}
A.Aj.prototype={
lB(d){var x,w=this,v=w.d
if(d)v=new Uint16Array(v.length)
else v=new Uint16Array(B.cv(v))
x=w.e
x=x==null?null:x.da()
return new A.Aj(v,x,w.a,w.b,w.c)},
gcr(){return D.iP},
gjt(){return D.f0},
gaF(d){return C.d6.gaF(this.d)},
gly(){return 16},
gd3(){var x=this.e
x=x==null?null:x.gd3()
return x==null?65535:x},
giC(){return this.a*this.c*2},
gT(d){return A.bdr(this)},
gB(d){return this.d.byteLength},
hh(d,e,f,g){var x=C.c.R(d),w=C.c.R(e),v=C.c.R(f),u=C.c.R(g),t=new Uint16Array(4),s=new A.zj(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cC(d,e,f){var x,w
if(f==null||!(f instanceof A.we)||f.d!==this)f=A.bdr(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x=this.c,w=this.d,v=C.c.R(f)
w.$flags&2&&B.E(w)
w[e*this.a*x+d*x]=v},
hV(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.R(f)
v.$flags&2&&B.E(v)
v[w]=u
if(x===2)v[w+1]=C.c.R(i)
else if(x>2){v[w+1]=C.c.R(g)
v[w+2]=C.c.R(h)
if(x>3)v[w+3]=C.c.R(i)}},
k(d){return"ImageDataUint16("+this.a+", "+this.b+", "+this.c+")"},
gcS(){return this.e}}
A.Ak.prototype={
aUq(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.ax()
this.d=x},
lB(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.cv(v))}x=w.f
x=x==null?null:x.da()
return new A.Ak(v,w.e,x,w.a,w.b,w.c)},
gcr(){return D.h6},
gjt(){return D.f0},
gly(){return 2},
gaF(d){var x=this.d
x===$&&B.a()
return C.u.gaF(x)},
gT(d){return A.az8(this)},
gB(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gd3(){var x=this.f
x=x==null?null:x.gd3()
return x==null?3:x},
hh(d,e,f,g){var x=new A.zk(4,0)
x.xO(C.c.R(d),C.c.R(e),C.c.R(f),C.c.R(g))
return x},
cC(d,e,f){if(f==null||!(f instanceof A.wf)||f.f!==this)f=A.az8(this)
f.m9(d,e)
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.az8(w):x).m9(d,e)
w.r.i1(0,f)},
hV(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.az8(v):x).m9(d,e)
x=v.r
w=x.f.c
if(w>0){x.i1(0,f)
if(w===2)x.i1(1,i)
else if(w>2){x.i1(1,g)
x.i1(2,h)
if(w>3)x.i1(3,i)}}},
k(d){return"ImageDataUint2("+this.a+", "+this.b+", "+this.c+")"},
giC(){return this.e},
gcS(){return this.f}}
A.Hz.prototype={
lB(d){var x=this,w=x.d
if(d)w=new Uint32Array(w.length)
else w=new Uint32Array(B.cv(w))
return new A.Hz(w,x.a,x.b,x.c)},
gcr(){return D.iQ},
gjt(){return D.f0},
gaF(d){return C.hC.gaF(this.d)},
giC(){return this.a*this.c*4},
gly(){return 32},
gd3(){return 4294967295},
gT(d){return A.bds(this)},
gB(d){return this.d.byteLength},
hh(d,e,f,g){var x=C.c.R(d),w=C.c.R(e),v=C.c.R(f),u=C.c.R(g),t=new Uint32Array(4),s=new A.zl(t)
t[0]=x
t[1]=w
t[2]=v
t[3]=u
x=s
return x},
cC(d,e,f){var x,w
if(f==null||!(f instanceof A.wg)||f.d!==this)f=A.bds(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x=this.c,w=this.d,v=C.c.R(f)
w.$flags&2&&B.E(w)
w[e*this.a*x+d*x]=v},
hV(d,e,f,g,h,i){var x=this.c,w=e*this.a*x+d*x,v=this.d,u=C.c.R(f)
v.$flags&2&&B.E(v)
v[w]=u
if(x===2)v[w+1]=C.c.R(i)
else if(x>2){v[w+1]=C.c.R(g)
v[w+2]=C.c.R(h)
if(x>3)v[w+3]=C.c.R(i)}},
k(d){return"ImageDataUint32("+this.a+", "+this.b+", "+this.c+")"}}
A.Al.prototype={
aUr(d,e,f){var x=Math.max(this.e*e,1)
x=new Uint8Array(x)
this.d!==$&&B.ax()
this.d=x},
lB(d){var x,w=this,v=w.d
if(d){v===$&&B.a()
v=new Uint8Array(v.length)}else{v===$&&B.a()
v=new Uint8Array(B.cv(v))}x=w.f
x=x==null?null:x.da()
return new A.Al(v,w.e,x,w.a,w.b,w.c)},
gcr(){return D.h9},
gjt(){return D.f0},
gaF(d){var x=this.d
x===$&&B.a()
return C.u.gaF(x)},
gT(d){return A.az9(this)},
gB(d){var x=this.d
x===$&&B.a()
return x.byteLength},
gd3(){var x=this.f
x=x==null?null:x.gd3()
return x==null?15:x},
gly(){return 4},
hh(d,e,f,g){var x=C.c.R(d),w=C.c.R(e),v=C.c.R(f),u=C.c.R(g),t=new A.zm(4,new Uint8Array(2))
t.xO(x,w,v,u)
x=t
return x},
cC(d,e,f){if(f==null||!(f instanceof A.wh)||f.e!==this)f=A.az9(this)
f.m9(d,e)
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x,w=this
if(w.c<1)return
x=w.r;(x==null?w.r=A.az9(w):x).m9(d,e)
w.r.i4(0,f)},
hV(d,e,f,g,h,i){var x,w,v=this
if(v.c<1)return
x=v.r;(x==null?v.r=A.az9(v):x).m9(d,e)
x=v.r
w=x.e.c
if(w>0){x.i4(0,f)
if(w===2)x.i4(1,i)
else if(w>2){x.i4(1,g)
x.i4(2,h)
if(w>3)x.i4(3,i)}}},
k(d){return"ImageDataUint4("+this.a+", "+this.b+", "+this.c+")"},
giC(){return this.e},
gcS(){return this.f}}
A.oU.prototype={
lB(d){var x,w=this,v=w.d
if(d)v=new Uint8Array(v.length)
else v=new Uint8Array(B.cv(v))
x=w.e
x=x==null?null:x.da()
return new A.oU(v,x,w.a,w.b,w.c)},
gcr(){return D.cl},
gjt(){return D.f0},
gaF(d){return C.u.gaF(this.d)},
giC(){return this.a*this.c},
gly(){return 8},
gT(d){return A.bdt(this)},
gB(d){return this.d.byteLength},
gd3(){var x=this.e
x=x==null?null:x.gd3()
return x==null?255:x},
hh(d,e,f,g){var x=C.c.R(C.c.a_(d,0,255)),w=C.c.R(C.c.a_(e,0,255)),v=C.c.R(C.c.a_(f,0,255)),u=C.c.R(C.c.a_(g,0,255)),t=new A.Uj(new Uint8Array(4))
t.aoD(x,w,v,u)
x=t
return x},
cC(d,e,f){var x,w
if(f==null||!(f instanceof A.wi)||f.d!==this)f=A.bdt(this)
f.a=d
f.b=e
x=f.d
w=x.c
f.c=e*x.a*w+d*w
return f},
jP(d,e){return this.cC(d,e,null)},
kx(d,e,f){var x=this.c,w=this.d,v=C.c.R(f)
w.$flags&2&&B.E(w)
w[e*(this.a*x)+d*x]=v},
hV(d,e,f,g,h,i){var x=this.c,w=e*(this.a*x)+d*x,v=this.d,u=C.c.R(f)
v.$flags&2&&B.E(v)
v[w]=u
if(x===2)v[w+1]=C.c.R(i)
else if(x>2){v[w+1]=C.c.R(g)
v[w+2]=C.c.R(h)
if(x>3)v[w+3]=C.c.R(i)}},
k(d){return"ImageDataUint8("+this.a+", "+this.b+", "+this.c+")"},
gcS(){return this.e}}
A.HL.prototype={
K(){return"Interpolation."+this.b}}
A.w7.prototype={
da(){var x=this
return new A.w7(x.a,x.b,x.c,x.d)},
gcr(){return D.ha},
gB(d){return this.d.c},
gcS(){return null},
gjN(){return this.a},
gld(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c+v.c
w.c=x
return x<v.d.length},
h(d,e){var x,w=this.d
if(e<w.c){w=w.d[this.c+e]
x=$.fQ
w=(x!=null?x:A.i5())[w]}else w=0
return w},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=A.hf(f)
v.$flags&2&&B.E(v)
v[x+e]=w}},
gbZ(){return this.gad()},
sbZ(d){this.sad(d)},
gad(){var x,w=this.d
if(w.c>0){w=w.d[this.c]
x=$.fQ
w=(x!=null?x:A.i5())[w]}else w=0
return w},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=A.hf(d)
v.$flags&2&&B.E(v)
v[x]=w}},
gau(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else if(w>1){x=x.d[this.c+1]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else x=0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hf(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=A.hf(d)
w.$flags&2&&B.E(w)
w[v+1]=x}},
gap(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else if(w>2){x=x.d[this.c+2]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else x=0
return x},
sap(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hf(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=A.hf(d)
w.$flags&2&&B.E(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2){x=x.d[this.c+1]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else if(w>3){x=x.d[this.c+3]
w=$.fQ
x=(w!=null?w:A.i5())[x]}else x=1
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=A.hf(d)
w.$flags&2&&B.E(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=A.hf(d)
w.$flags&2&&B.E(w)
w[v+3]=x}},
gl7(){return this.gad()/1},
gkt(){return this.gau()/1},
gkU(){return this.gap()/1},
gkR(){return this.gaA()/1},
gf4(){return this.d.c===2?this.gad():A.eR(this)},
cW(d){var x=this
if(x.d.c>0){x.sad(d.gad())
x.sau(d.gau())
x.sap(d.gap())
x.saA(d.gaA())}},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.w7){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.w8.prototype={
da(){var x=this
return new A.w8(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
gcS(){return null},
gcr(){return D.h7},
gjN(){return this.a},
gld(){return this.b},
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
w.$flags&2&&B.E(w)
w[x+e]=f}},
gbZ(){return this.gad()},
sbZ(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.E(w)
w[x]=d}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sau(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w+1]=d}},
gap(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sap(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w+2]=d}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saA(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w+3]=d}},
gl7(){return this.gad()/1},
gkt(){return this.gau()/1},
gkU(){return this.gap()/1},
gkR(){return this.gaA()/1},
gf4(){return this.d.c===2?this.gad():A.eR(this)},
cW(d){var x=this
x.sad(d.gad())
x.sau(d.gau())
x.sap(d.gap())
x.saA(d.gaA())},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.w8){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.w9.prototype={
da(){var x=this
return new A.w9(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
gcS(){return null},
gcr(){return D.h8},
gjN(){return this.a},
gld(){return this.b},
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
w.$flags&2&&B.E(w)
w[x+e]=f}},
gbZ(){return this.gad()},
sbZ(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w=this.d
if(w.c>0){w=w.d
x=this.c
w.$flags&2&&B.E(w)
w[x]=d}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sau(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w]=d}else if(w>1){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w+1]=d}},
gap(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sap(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w]=d}else if(w>2){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w+2]=d}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:1
return x},
saA(d){var x=this.d,w=x.c
if(w===2){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w+1]=d}else if(w>3){x=x.d
w=this.c
x.$flags&2&&B.E(x)
x[w+3]=d}},
gl7(){return this.gad()/1},
gkt(){return this.gau()/1},
gkU(){return this.gap()/1},
gkR(){return this.gaA()/1},
gf4(){return this.d.c===2?this.gad():A.eR(this)},
cW(d){var x=this
x.sad(d.gad())
x.sau(d.gau())
x.sap(d.gap())
x.saA(d.gaA())},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.w9){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.wa.prototype={
da(){var x=this
return new A.wa(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
gcS(){return null},
gcr(){return D.iS},
gjN(){return this.a},
gld(){return this.b},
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
w=C.c.R(f)
v.$flags&2&&B.E(v)
v[x+e]=w}},
gbZ(){return this.gad()},
sbZ(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.R(d)
v.$flags&2&&B.E(v)
v[x]=w}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}},
gap(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sap(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:32767
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+3]=x}},
gl7(){return this.gad()/32767},
gkt(){return this.gau()/32767},
gkU(){return this.gap()/32767},
gkR(){return this.gaA()/32767},
gf4(){return this.d.c===2?this.gad():A.eR(this)},
cW(d){var x=this
x.sad(d.gad())
x.sau(d.gau())
x.sap(d.gap())
x.saA(d.gaA())},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wa){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.wb.prototype={
da(){var x=this
return new A.wb(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
gcS(){return null},
gcr(){return D.iT},
gjN(){return this.a},
gld(){return this.b},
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
w=C.c.R(f)
v.$flags&2&&B.E(v)
v[x+e]=w}},
gbZ(){return this.gad()},
sbZ(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.R(d)
v.$flags&2&&B.E(v)
v[x]=w}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}},
gap(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sap(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:2147483647
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+3]=x}},
gl7(){return this.gad()/2147483647},
gkt(){return this.gau()/2147483647},
gkU(){return this.gap()/2147483647},
gkR(){return this.gaA()/2147483647},
gf4(){return this.d.c===2?this.gad():A.eR(this)},
cW(d){var x=this
x.sad(d.gad())
x.sau(d.gau())
x.sap(d.gap())
x.saA(d.gaA())},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wb){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.wc.prototype={
da(){var x=this
return new A.wc(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
gcS(){return null},
gcr(){return D.iR},
gjN(){return this.a},
gld(){return this.b},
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
w=C.c.R(f)
v.$flags&2&&B.E(v)
v[x+e]=w}},
gbZ(){return this.gad()},
sbZ(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.R(d)
v.$flags&2&&B.E(v)
v[x]=w}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}},
gap(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sap(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:127
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+3]=x}},
gl7(){return this.gad()/127},
gkt(){return this.gau()/127},
gkU(){return this.gap()/127},
gkR(){return this.gaA()/127},
gf4(){return this.d.c===2?this.gad():A.eR(this)},
cW(d){var x=this
x.sad(d.gad())
x.sau(d.gau())
x.sap(d.gap())
x.saA(d.gaA())},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wc){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.wd.prototype={
da(){var x=this
return new A.wd(x.a,x.b,x.c,x.d,x.e,x.f)},
gB(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcS(){return this.f.f},
gcr(){return D.h5},
gjN(){return this.a},
gld(){return this.b},
m9(d,e){var x,w,v=this
v.a=d
v.b=e
x=v.f
w=e*x.e
v.e=w
x=d*x.c
v.c=w+C.d.bK(x,3)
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
w.c=w.e+C.d.bK(v,3)}v=w.c
u=u.d
u===$&&B.a()
return v<u.byteLength},
EP(d){var x,w=this.c,v=7-(this.d+d)
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.a()
if(w>=x.length)return 0
return C.d.oh(x[w],v)&1},
k0(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.EP(d):0
else x=w.Cd(this.EP(0),d)
return x},
i0(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=7-(this.d+d)
if(w<0){++x
w+=8}v=r.d
v===$&&B.a()
u=v[x]
t=C.d.a_(C.c.R(e),0,1)
s=D.d0J[w]
v=C.d.iP(t,w)
r=r.d
r.$flags&2&&B.E(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.k0(e)},
m(d,e,f){return this.i0(e,f)},
gbZ(){return this.EP(0)},
sbZ(d){this.i0(0,d)},
gad(){return this.k0(0)},
sad(d){this.i0(0,d)},
gau(){return this.f.c===2?this.k0(0):this.k0(1)},
sau(d){this.i0(this.f.c===2?0:1,d)},
gap(){return this.f.c===2?this.k0(0):this.k0(2)},
sap(d){this.i0(this.f.c===2?0:2,d)},
gaA(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.ul(x.EP(0))
else{v=w.c
if(v===2)w=x.k0(1)
else w=v<4?w.gd3():x.k0(3)}return w},
saA(d){this.i0(this.f.c===2?1:3,d)},
gl7(){return this.k0(0)/this.f.gd3()},
gkt(){return this.gau()/this.f.gd3()},
gkU(){return this.gap()/this.f.gd3()},
gkR(){return this.gaA()/this.f.gd3()},
gf4(){return this.f.c===2?this.k0(0):A.eR(this)},
cW(d){var x=this,w=x.f,v=w.f
if(v!=null)x.i0(0,A.Sv(v,d))
else{x.i0(0,d.gad())
v=d.gau()
w=w.c===2
x.i0(w?0:1,v)
v=d.gap()
x.i0(w?0:2,v)
v=d.gaA()
x.i0(w?1:3,v)}},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wd){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bd(e)
if(x.gB(e)!==v)return!1
if(u.k0(0)!==x.h(e,0))return!1
if(v>1){if(u.k0(1)!==x.h(e,1))return!1
if(v>2){if(u.k0(2)!==x.h(e,2))return!1
if(v>3)if(u.k0(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.we.prototype={
da(){var x=this
return new A.we(x.a,x.b,x.c,x.d)},
gB(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcS(){return this.d.e},
gcr(){return D.iP},
gjN(){return this.a},
gld(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eq(d){var x=this.d,w=x.e
if(w!=null)x=w.Cd(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eq(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.R(f)
v.$flags&2&&B.E(v)
v[x+e]=w}},
gbZ(){return this.d.d[this.c]},
sbZ(d){this.sad(d)},
gad(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.JU(x.d[this.c])
return x},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.R(d)
v.$flags&2&&B.E(v)
v[x]=w}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.JN(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}},
gap(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.JI(w.d[x.c])
return w},
sap(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+2]=x}},
gaA(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:w.gd3()}else w=v.ul(w.d[x.c])
return w},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+3]=x}},
gl7(){return this.gad()/this.d.gd3()},
gkt(){return this.gau()/this.d.gd3()},
gkU(){return this.gap()/this.d.gd3()},
gkR(){return this.gaA()/this.d.gd3()},
gf4(){return this.d.c===2?this.gad():A.eR(this)},
cW(d){var x=this,w=x.d.e
if(w!=null)x.sad(A.Sv(w,d))
else{x.sad(d.gad())
x.sau(d.gau())
x.sap(d.gap())
x.saA(d.gaA())}},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.we){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bd(e)
if(x.gB(e)!==v)return!1
if(u.eq(0)!==x.h(e,0))return!1
if(v>1){if(u.eq(1)!==x.h(e,1))return!1
if(v>2){if(u.eq(2)!==x.h(e,2))return!1
if(v>3)if(u.eq(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.wf.prototype={
da(){var x=this
return new A.wf(x.a,x.b,x.c,x.d,x.e,x.f)},
gB(d){var x=this.f,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcS(){return this.f.f},
gcr(){return D.h6},
ga7H(){var x=this.f
return x.f!=null?2:x.c<<1>>>0},
gjN(){return this.a},
gld(){return this.b},
m9(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.ga7H()
w=e*u.f.e
u.e=w
v=d*x
u.c=w+C.d.bK(v,3)
u.d=v&7},
gN(){return this},
q(){var x=this,w=++x.a,v=x.f
if(w===v.a){x.a=0
w=++x.b
x.d=0
x.c=x.e=x.e+v.e
return w<v.b}if(v.f!=null||v.c===1){if((x.d+=2)>7){x.d=0;++x.c}}else{w*=x.ga7H()
x.d=w&7
x.c=x.e+C.d.bK(w,3)}w=x.c
v=v.d
v===$&&B.a()
return w<v.length},
EQ(d){var x,w=this.c,v=6-(this.d+(d<<1>>>0))
if(v<0){v+=8;++w}x=this.f.d
x===$&&B.a()
return C.d.oh(x[w],v)&3},
k5(d){var x=this.f,w=x.f
if(w==null)x=x.c>d?this.EQ(d):0
else x=w.Cd(this.EQ(0),d)
return x},
i1(d,e){var x,w,v,u,t,s,r=this.f
if(d>=r.c)return
x=this.c
w=6-(this.d+(d<<1>>>0))
if(w<0){++x
w+=8}v=r.d
v===$&&B.a()
u=v[x]
t=C.d.a_(C.c.R(e),0,3)
s=D.aeS[C.d.bK(w,1)]
v=C.d.iP(t,w)
r=r.d
r.$flags&2&&B.E(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.k5(e)},
m(d,e,f){return this.i1(e,f)},
gbZ(){return this.EQ(0)},
sbZ(d){this.i1(0,d)},
gad(){return this.k5(0)},
sad(d){this.i1(0,d)},
gau(){return this.f.c===2?this.k5(0):this.k5(1)},
sau(d){this.i1(this.f.c===2?0:1,d)},
gap(){return this.f.c===2?this.k5(0):this.k5(2)},
sap(d){this.i1(this.f.c===2?0:2,d)},
gaA(){var x=this,w=x.f,v=w.f
if(v!=null)w=v.ul(x.EQ(0))
else{v=w.c
if(v===2)w=x.k5(1)
else w=v<4?w.gd3():x.k5(3)}return w},
saA(d){this.i1(this.f.c===2?1:3,d)},
gl7(){return this.k5(0)/this.f.gd3()},
gkt(){return this.gau()/this.f.gd3()},
gkU(){return this.gap()/this.f.gd3()},
gkR(){return this.gaA()/this.f.gd3()},
gf4(){return this.f.c===2?this.k5(0):A.eR(this)},
cW(d){var x=this,w=x.f,v=w.f
if(v!=null)x.i1(0,A.Sv(v,d))
else{x.i1(0,d.gad())
v=d.gau()
w=w.c===2
x.i1(w?0:1,v)
v=d.gap()
x.i1(w?0:2,v)
v=d.gaA()
x.i1(w?1:3,v)}},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wf){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=u.f
w=x.f
v=w!=null?w.b:x.c
x=J.bd(e)
if(x.gB(e)!==v)return!1
if(u.k5(0)!==x.h(e,0))return!1
if(v>1){if(u.k5(1)!==x.h(e,1))return!1
if(v>2){if(u.k5(2)!==x.h(e,2))return!1
if(v>3)if(u.k5(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.wg.prototype={
da(){var x=this
return new A.wg(x.a,x.b,x.c,x.d)},
gB(d){return this.d.c},
gcS(){return null},
gcr(){return D.iQ},
gjN(){return this.a},
gld(){return this.b},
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
w=C.c.R(f)
v.$flags&2&&B.E(v)
v[x+e]=w}},
gbZ(){return this.gad()},
sbZ(d){this.sad(d)},
gad(){var x=this.d
return x.c>0?x.d[this.c]:0},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.R(d)
v.$flags&2&&B.E(v)
v[x]=w}},
gau(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>1?x.d[this.c+1]:0
return x},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}},
gap(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c]
else x=w>2?x.d[this.c+2]:0
return x},
sap(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+2]=x}},
gaA(){var x=this.d,w=x.c
if(w===2)x=x.d[this.c+1]
else x=w>3?x.d[this.c+3]:4294967295
return x},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.R(d)
w.$flags&2&&B.E(w)
w[v+3]=x}},
gl7(){return this.gad()/4294967295},
gkt(){return this.gau()/4294967295},
gkU(){return this.gap()/4294967295},
gkR(){return this.gaA()/4294967295},
gf4(){return this.d.c===2?this.gad():A.eR(this)},
cW(d){var x=this
x.sad(d.gad())
x.sau(d.gau())
x.sap(d.gap())
x.saA(d.gaA())},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wg){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=J.bd(e)
w=u.d
v=w.c
if(x.gB(e)!==v)return!1
w=w.d
if(w[u.c]!==x.h(e,0))return!1
if(v>1){if(w[u.c+1]!==x.h(e,1))return!1
if(v>2){if(w[u.c+2]!==x.h(e,2))return!1
if(v>3)if(w[u.c+3]!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.wh.prototype={
da(){var x=this
return new A.wh(x.a,x.b,x.c,x.d,x.e)},
gB(d){var x=this.e,w=x.f
w=w==null?null:w.b
return w==null?x.c:w},
gcS(){return this.e.f},
gcr(){return D.h9},
gjN(){return this.a},
gld(){return this.b},
m9(d,e){var x,w,v,u=this
u.a=d
u.b=e
x=u.e
w=x.c*4
v=x.e
if(w===4)x=e*v+C.d.bK(d,1)
else if(w===8)x=e*v+d
else{x=e*v
x=w===16?x+(d<<1>>>0):x+C.d.bK(d*w,3)}u.c=x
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
ER(d){var x,w=this.c,v=4-(this.d+(d<<2>>>0))
if(v<0){v+=8;++w}x=this.e.d
x===$&&B.a()
return C.d.oh(x[w],v)&15},
jZ(d){var x=this.e,w=x.f
if(w==null)x=x.c>d?this.ER(d):0
else x=w.Cd(this.ER(0),d)
return x},
i4(d,e){var x,w,v,u,t,s,r=this.e
if(d>=r.c)return
x=this.c
w=4-(this.d+(d<<2>>>0))
if(w<0){w+=8;++x}v=r.d
v===$&&B.a()
u=v[x]
t=C.d.a_(C.c.R(e),0,15)
s=w===4?15:240
v=C.d.iP(t,w)
r=r.d
r.$flags&2&&B.E(r)
r[x]=(u&s|v)>>>0},
h(d,e){return this.jZ(e)},
m(d,e,f){return this.i4(e,f)},
gbZ(){return this.ER(0)},
sbZ(d){this.i4(0,d)},
gad(){return this.jZ(0)},
sad(d){this.i4(0,d)},
gau(){return this.e.c===2?this.jZ(0):this.jZ(1)},
sau(d){this.i4(this.e.c===2?0:1,d)},
gap(){return this.e.c===2?this.jZ(0):this.jZ(2)},
sap(d){this.i4(this.e.c===2?0:2,d)},
gaA(){var x=this,w=x.e,v=w.f
if(v!=null)w=v.ul(x.ER(0))
else{v=w.c
if(v===2)w=x.jZ(1)
else w=v<4?w.gd3():x.jZ(3)}return w},
saA(d){this.i4(this.e.c===2?1:3,d)},
gl7(){return this.jZ(0)/this.e.gd3()},
gkt(){return this.gau()/this.e.gd3()},
gkU(){return this.gap()/this.e.gd3()},
gkR(){return this.gaA()/this.e.gd3()},
gf4(){return this.e.c===2?this.jZ(0):A.eR(this)},
cW(d){var x=this,w=x.e,v=w.f
if(v!=null)x.i4(0,A.Sv(v,d))
else{x.i4(0,d.gad())
v=d.gau()
w=w.c===2
x.i4(w?0:1,v)
v=d.gap()
x.i4(w?0:2,v)
v=d.gaA()
x.i4(w?1:3,v)}},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wh){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){v=u.e.c
x=J.bd(e)
if(x.gB(e)!==v)return!1
if(u.jZ(0)!==x.h(e,0))return!1
if(v>1){if(u.jZ(1)!==x.h(e,1))return!1
if(v>2){if(u.jZ(2)!==x.h(e,2))return!1
if(v>3)if(u.jZ(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.wi.prototype={
da(){var x=this
return new A.wi(x.a,x.b,x.c,x.d)},
gB(d){var x=this.d,w=x.e
w=w==null?null:w.b
return w==null?x.c:w},
gcS(){return this.d.e},
gcr(){return D.cl},
gjN(){return this.a},
gld(){return this.b},
gN(){return this},
q(){var x,w=this,v=w.d
if(++w.a===v.a){w.a=0
if(++w.b===v.b)return!1}x=w.c
x+=v.e==null?v.c:1
w.c=x
return x<v.d.length},
eq(d){var x=this.d,w=x.e
if(w!=null)x=w.Cd(x.d[this.c],d)
else x=d<x.c?x.d[this.c+d]:0
return x},
h(d,e){return this.eq(e)},
m(d,e,f){var x,w,v=this.d
if(e<v.c){v=v.d
x=this.c
w=C.c.R(C.c.a_(f,0,255))
v.$flags&2&&B.E(v)
v[x+e]=w}},
gbZ(){return this.d.d[this.c]},
sbZ(d){var x=this.d.d,w=this.c,v=C.c.R(C.c.a_(d,0,255))
x.$flags&2&&B.E(x)
x[w]=v},
gad(){var x=this.d,w=x.e
if(w==null)x=x.c>0?x.d[this.c]:0
else x=w.JU(x.d[this.c])
return x},
sad(d){var x,w,v=this.d
if(v.c>0){v=v.d
x=this.c
w=C.c.R(C.c.a_(d,0,255))
v.$flags&2&&B.E(v)
v[x]=w}},
gau(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>1?w.d[x.c+1]:0}else w=v.JN(w.d[x.c])
return w},
sau(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(C.c.a_(d,0,255))
w.$flags&2&&B.E(w)
w[v]=x}else if(v>1){w=w.d
v=this.c
x=C.c.R(C.c.a_(d,0,255))
w.$flags&2&&B.E(w)
w[v+1]=x}},
gap(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c]
else w=v>2?w.d[x.c+2]:0}else w=v.JI(w.d[x.c])
return w},
sap(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(C.c.a_(d,0,255))
w.$flags&2&&B.E(w)
w[v]=x}else if(v>2){w=w.d
v=this.c
x=C.c.R(C.c.a_(d,0,255))
w.$flags&2&&B.E(w)
w[v+2]=x}},
gaA(){var x=this,w=x.d,v=w.e
if(v==null){v=w.c
if(v===2)w=w.d[x.c+1]
else w=v>3?w.d[x.c+3]:255}else w=v.ul(w.d[x.c])
return w},
saA(d){var x,w=this.d,v=w.c
if(v===2){w=w.d
v=this.c
x=C.c.R(C.c.a_(d,0,255))
w.$flags&2&&B.E(w)
w[v+1]=x}else if(v>3){w=w.d
v=this.c
x=C.c.R(C.c.a_(d,0,255))
w.$flags&2&&B.E(w)
w[v+3]=x}},
gl7(){return this.gad()/this.d.gd3()},
gkt(){return this.gau()/this.d.gd3()},
gkU(){return this.gap()/this.d.gd3()},
gkR(){return this.gaA()/this.d.gd3()},
gf4(){return this.d.c===2?this.gad():A.eR(this)},
cW(d){var x=this,w=x.d.e
if(w!=null)x.sbZ(A.Sv(w,d))
else{x.sad(d.gad())
x.sau(d.gau())
x.sap(d.gap())
x.saA(d.gaA())}},
gT(d){return new A.e0(this)},
j(d,e){var x,w,v,u=this
if(e==null)return!1
if(e instanceof A.wi){x=B.R(u,B.l(u).i("n.E"))
x=B.as(x)
w=B.R(e,B.l(e).i("n.E"))
return x===B.as(w)}if(y.L.b(e)){x=u.d
w=x.e
v=w!=null?w.b:x.c
x=J.bd(e)
if(x.gB(e)!==v)return!1
if(u.eq(0)!==x.h(e,0))return!1
if(v>1){if(u.eq(1)!==x.h(e,1))return!1
if(v>2){if(u.eq(2)!==x.h(e,2))return!1
if(v>3)if(u.eq(3)!==x.h(e,3))return!1}}return!0}return!1},
gu(d){var x=B.R(this,B.l(this).i("n.E"))
return B.as(x)},
$ic0:1,
$ibZ:1}
A.eL.prototype={
da(){return new A.eL()},
gjN(){return 0},
gld(){return 0},
gB(d){return 0},
gcr(){return D.cl},
gcS(){return null},
h(d,e){return 0},
m(d,e,f){},
gbZ(){return 0},
sbZ(d){},
gad(){return 0},
sad(d){},
gau(){return 0},
sau(d){},
gap(){return 0},
sap(d){},
gaA(){return 0},
saA(d){},
gl7(){return 0},
gkt(){return 0},
gkU(){return 0},
gkR(){return 0},
gf4(){return 0},
cW(d){},
gN(){return this},
q(){return!1},
j(d,e){if(e==null)return!1
return e instanceof A.eL},
gu(d){return 0},
gT(d){return new A.e0(this)},
$ic0:1,
$ibZ:1}
A.aSY.prototype={
ap6(d,e){var x=this,w=d.a.giC(),v=x.b,u=(d.gd5()-1)*v,t=(d.gb7()-1)*w,s=x.e
switch(e){case 2:s!==$&&B.ax()
x.e=u
x.f!==$&&B.ax()
x.f=-v
x.r!==$&&B.ax()
x.r=w
break
case 3:s!==$&&B.ax()
x.e=t+u
x.f!==$&&B.ax()
x.f=-v
x.r!==$&&B.ax()
x.r=-w
break
case 4:s!==$&&B.ax()
x.e=t
x.f!==$&&B.ax()
x.f=v
x.r!==$&&B.ax()
x.r=-w
break
case 5:s!==$&&B.ax()
x.e=0
x.f!==$&&B.ax()
x.f=w
x.r!==$&&B.ax()
x.r=v
break
case 6:s!==$&&B.ax()
x.e=t
x.f!==$&&B.ax()
x.f=-w
x.r!==$&&B.ax()
x.r=v
break
case 7:s!==$&&B.ax()
x.e=t+u
x.f!==$&&B.ax()
x.f=-w
x.r!==$&&B.ax()
x.r=-v
break
case 8:s!==$&&B.ax()
x.e=u
x.f!==$&&B.ax()
x.f=w
x.r!==$&&B.ax()
x.r=-v
break
default:s!==$&&B.ax()
x.e=0
x.f!==$&&B.ax()
x.f=v
x.r!==$&&B.ax()
x.r=w
break}}}
A.aiQ.prototype={
akd(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a6-1,d=a6===4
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
A.aph.prototype={
K(){return"FlipDirection."+this.b}}
A.Yq.prototype={
k(d){return"ImageException: "+this.a},
$ibD:1}
A.rL.prototype={
af(){return A.bwL()}}
A.abG.prototype={
vj(d){return this.aEP(d)},
aEP(d){var x=0,w=B.A(y.o),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$vj=B.B(function(a0,a1){if(a0===1){u.push(a1)
x=v}for(;;)switch(x){case 0:f=s.c
f.toString
f=B.ba(f,C.M,y.J)
f.toString
r=f
q=s.c.aJ(y.cB).f
s.U(new A.aTt(s))
x=2
return B.r(B.vg(C.cy,y.o),$async$vj)
case 2:v=4
p=B.b([],y._)
for(f=s.w,j=y.A,i=0;i<4;++i){o=f[i]
h=$.a4.ah$.x.h(0,o).ga3()
h.toString
J.d0(p,j.a(h))}x=7
return B.r(A.ai4(p),$async$vj)
case 7:n=a1
p=B.c2('[\\\\/:*?"<>|]',!0,!1,!1)
m=C.e.fG(B.ir(d.b,p," "))
p=J.cr(m)===0?"kundali":B.m(m)+" - kundali"
x=8
return B.r($.bjE().uv(null,n,C.Pi,null,p+".pdf",null,C.PP,"application/pdf",null,C.Qh,C.Qi),$async$vj)
case 8:l=a1
if(l!=null)q.Kl(B.aGu(null,null,null,null,null,C.E,null,B.U(r.gaea(),null,null,null,null,null,null,null,null),null,C.oS,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 4:v=3
e=u.pop()
k=B.a9(e)
B.bj3().$1("PDF: "+B.m(k))
q.Kl(B.aGu(null,null,null,null,null,C.E,null,B.U(r.gae9(),null,null,null,null,null,null,null,null),null,C.oS,null,null,null,null,null,null,null,null,null,null))
t.push(6)
x=5
break
case 3:t=[1]
case 5:v=1
if(s.c!=null)s.U(new A.aTu(s))
x=t.pop()
break
case 6:return B.y(null,w)
case 1:return B.x(u.at(-1),w)}})
return B.z($async$vj,w)},
G(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.ba(d,C.M,y.J)
m.toString
x=o.ghQ()
w=x.ep($.air().$1(o.a.d),y.F)
v=B.jP(w)
u=B.uq(n,n,B.U(m.gGb(),n,n,n,n,n,n,n,n),n)
t=v==null
if(t)s=n
else{s=o.x?B.L6(new B.qN(2,n,n,B.P(d).ax.c,n,n,n,n),20):D.VW
s=B.bbm(s,B.U(m.gR6(),n,n,n,n,n,n,n,n),new A.aTv(o,v))}if(t){if(w.gjx())m=C.kh
else m=B.U(w.gkb()!=null?m.gGD():m.gzU(),n,n,n,n,n,n,n,n)
m=B.c4(m,n,n)}else{t=B.b([],y.p)
for(m=B.nj(A.bDi(v,x,m),0,y.l),x=J.bi(m.a),m=m.b,r=new B.iC(x,m),q=o.w;r.q();){p=r.c
p=p>=0?new B.J(m+p,x.gN()):B.a2(B.ca())
t.push(new B.aV(C.oV,new B.r3(C.o6,C.K,new B.fx(p.b,q[p.a]),n),n))}m=B.th(B.c4(new B.cM(new B.a6(0,640,0,1/0),B.aP(t,C.p,C.j,C.k),n),n,n),D.Uj,!1)}return B.nG(u,n,m,s,C.tQ,n)}}
A.a8o.prototype={
G(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=y.H.a(B.P(a1).c.h(0,B.ao(y.x)))
a0.toString
x=B.ba(a1,C.M,y.J)
x.toString
w=new B.cX(x)
v=a0.b
u=v.h(0,950)
u.toString
a0=a0.d.h(0,500)
a0.toString
t=new A.aNd(this)
s=this.c
s=B.a4n(s.y,s.d)
r=B.fB(s,0,B.lt(9,"count",y.S),B.a1(s).c).fF(0)
x=x.ga90()
s=v.h(0,600)
s.toString
q=y.p
s=B.b([B.U(x,d,d,d,d,B.al(s,13,C.i,1.4,d),d,d,d),C.ax],q)
for(p=0;p<r.length;p=o){x=B.b([],q)
for(o=p+3,n=p;n<o;++n){m=B.b([],q)
if(n>p)m.push(C.jE)
if(n>=r.length)l=C.rp
else{l=w.dI(r[n].a)
l=B.b([B.U(l,d,d,d,d,B.cf().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(a0,C.S,15,C.B,$.ar?1.5499999999999998:1.4,d),d,d,d),B.bC(d,d,C.q,a0,d,d,d,1.2,d,d,d,d,d),C.d9],q)
for(k=r[n].e,j=k.length,i=0;i<k.length;k.length===j||(0,B.t)(k),++i){h=k[i]
g=w.dI(h.a)
g=B.U(g,d,d,d,d,B.cf().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(u,C.S,13,C.i,$.ar?1.5499999999999998:1.4,d),d,d,d)
f=t.$1(h.c)
e=v.h(0,700)
e.toString
l.push(B.b8(B.b([g,B.U(f,d,d,d,d,B.cf().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.S,13,C.i,$.ar?1.5499999999999998:1.4,d),d,d,d)],q),C.p,C.dG,C.k,0))}l=B.aP(l,C.aY,C.j,C.k)}m.push(new B.dC(1,C.bc,l,d))
C.b.P(x,m)}s.push(new B.dC(1,C.bc,B.b8(x,C.J,C.j,C.k,0),d))}return B.aP(s,C.p,C.j,C.k)}}
A.TF.prototype={
G(d){var x,w,v,u,t,s=null,r=y.H.a(B.P(d).c.h(0,B.ao(y.x))),q=r.c.h(0,500)
q.toString
q=new A.ak0(q)
x=y.p
w=B.b([],x)
v=this.c
if(v!=null){u=q.$0()
t=r.d.h(0,500)
t.toString
C.b.P(w,B.b([B.b8(B.b([u,new B.aV(C.kQ,B.U(v,s,s,s,s,B.cw(17,1.35,t),s,s,s),s),q.$0()],x),C.p,C.j,C.k,0),C.ax],x))}w.push(B.bq(B.eY(new A.ak_(this)),1))
return new B.aV(D.Ua,new A.Z6(B.aP(w,C.aY,C.j,C.k),D.Ub,s),s)}}
A.TE.prototype={
iX(a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=y.H.a(B.P(a8).c.h(0,B.ao(y.x)))
a7.toString
x=B.ba(a8,C.M,y.J)
x.toString
w=new B.cX(x)
v=$.ar
u=a7.d.h(0,500)
u.toString
t=a7.b.h(0,950)
t.toString
s=this.e
r=s.y
q=s.c
p=new A.ajY(r)
o=p.$1(C.Q)
n=B.B8(o.a,p.$1(C.a1).a)
p=r.a.b
m=C.b.bo(C.G,p)
l=v?x.gqb()+" (\u0935\u093f.\u0938\u0902.)":x.gqb()+" (BS)"
k=B.fW(q,!0)
j=v?x.gqb()+" (\u0908.\u0938\u0902.)":x.gqb()+" (AD)"
i=B.fW(q,!1)
h=x.gC_()
g=B.p7(q,v)
f=x.gIY()
s=s.gwS()
e=x.gzM()
p=w.e2(0,p)
d=x.gwD()
a0=w.e2(0,o.b)
a1=x.gmC()
a2=w.iw(o.d)
a3=x.gwM()
a4=B.m(new A.ajX(v).$1(o.e))
a5=x.gxc()
a6=n.a==="Shukla"?x.gnI():x.gnH()
return B.eY(new A.ajW(this,B.b([new B.J(l,k),new B.J(j,i),new B.J(h,g),new B.J(f,s),new B.J(e,p),new B.J(d,a0),new B.J(a1,a2+" \xb7 "+a3+" "+a4),new B.J(a5,a6+" "+w.p6(n.c))],y.X),new A.ajV(u,a7,t),a9,m,r,u,x,t))}}
A.Z6.prototype={
G(d){var x,w,v=this,u=null,t=y.H.a(B.P(d).c.h(0,B.ao(y.x)))
t.toString
if(B.P(d).ax.a===C.aj)return B.bC(u,v.c,C.q,u,u,B.od(t),u,u,u,v.d,u,u,u)
x=t.d.h(0,500)
x.toString
w=t.c.h(0,500)
w.toString
t=t.a.h(0,100).ba(0.7)
return B.ez(new B.aV(v.d,v.c,u),u,u,new A.a9E(x,w,t,u),C.I)}}
A.a9E.prototype={
aY(d,e){var x,w,v,u,t=this,s=0+e.a,r=0+e.b,q=new B.v(0,0,s,r),p=t.d
if(p!=null){$.Y()
x=B.ay()
x.r=p.gp()
d.eH(q,x)}$.Y()
w=B.ay()
w.b=C.aS
w.c=1.8
p=t.b
w.r=p.gp()
v=B.ay()
v.b=C.aS
v.c=0.7
v.r=p.gp()
d.eH(q.dj(-0.9),w)
d.eH(q.dj(-4.5),v)
p=q.dj(-6.5)
x=B.ay()
x.b=C.aS
x.c=0.5
x.r=t.c.ba(0.7).gp()
d.eH(p,x)
for(s=[new B.f(0,0).Y(0,D.k75),new B.f(s,0).Y(0,D.k6V),new B.f(0,r).Y(0,D.k6O),new B.f(s,r).Y(0,D.k6Y)],u=0;u<4;++u)t.aDo(d,s[u])},
aDo(d,e){var x,w,v,u,t,s,r
$.Y()
x=B.ay()
x.r=this.b.gp()
for(w=d.a,v=e.a,u=e.b,t=0;t<4;++t){J.aF(w.save())
w.translate(v,u)
w.rotate((t*3.141592653589793/2+0.7853981633974483)*180/3.141592653589793,0,0)
s=B.t0(D.k6H,7,3.6)
r=x.cJ()
w.drawOval(B.cP(s),r)
r.delete()
w.restore()}$.Y()
w=B.ay()
v=this.d
w.r=(v==null?C.dR:v).gp()
d.j1(e,2.6,w)
w=B.ay()
w.r=this.c.gp()
d.j1(e,1.6,w)},
e1(d){return!d.b.j(0,this.b)||!d.c.j(0,this.c)||!J.e(d.d,this.d)}}
A.a0L.prototype={
R(d){return 4278190080},
k(d){return B.w(this).k(0)+"(0, 0, 0, 1)"},
j(d,e){if(e==null)return!1
if(this===e)return!0
if(J.Z(e)!==B.w(this))return!1
return e instanceof A.a0L},
gu(d){return this.R(0)}}
A.ayC.prototype={
K(){return"PdfPageMode."+this.b}}
A.ayw.prototype={
aoW(d,e,f,g,h,i){var x,w,v,u,t,s,r=this,q=null,p=$.bmP()
r.e!==$&&B.ax()
p=r.e=new A.a0S(p,new A.ayy(r),!1,i)
x=B.b([],y.f)
w=y.N
v=y.K
u=A.w6(B.ap(["/Type",D.k8e],w,v),v)
t=r.b++
s=y.s
u=new A.a0R(x,r,t,0,u,p,B.b([],s),q,q,0)
t=r.c
t.E(0,u)
v=A.w6(B.ap(["/Type",D.k8j],w,v),v)
x=r.b++
p=new A.a0K(u,f,r,x,0,v,p,B.b([],s),q,q,0)
t.E(0,p)
r.d!==$&&B.ax()
r.d=p},
gaMp(){var x,w,v,u=this.as
if(u==null){x=$.b8u()
u=new B.ck(new B.aG(Date.now(),0,!1).xd())
w=J.iF(32,y.S)
for(v=0;v<32;++v)w[v]=x.wE(256)
u=this.as=new Uint8Array(B.cv(C.tT.eS(u.Y(u,w)).a))}return u},
Pl(d,e){return this.aIv(d,!1)},
aIv(d,e){var x=0,w=B.A(y.o),v=this,u,t,s,r,q,p,o,n,m
var $async$Pl=B.B(function(f,g){if(f===1)return B.x(g,w)
for(;;)switch(x){case 0:p=v.b
o=A.Jm(null,y.K)
n=B.aI(y.a)
m=B.b([],y.s)
for(u=v.c.gT(0),t=new B.im(u,new A.ayx()),s=o.a;t.q();){r=u.gN()
r.qN()
if(r instanceof A.a0Q)s.m(0,"/Info",new A.eq(r.a,r.b))
n.E(0,r)}q=new A.rM(v.gaMp(),D.k8r,!1)
s.m(0,"/ID",A.a0J(B.b([q,q],y.E),y.aI))
u=v.d
u===$&&B.a()
new A.a0T(o,n,p,m,null,null,0).lY(u,d)
return B.y(null,w)}})
return B.z($async$Pl,w)},
K1(d){return this.aiJ(!1)},
aiJ(d){var x=0,w=B.A(y.D),v,u=this
var $async$K1=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:v=A.b2I(new A.ayz(u,!1),y.D)
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$K1,w)}}
A.kg.prototype={
hN(d,e,f){var x,w,v,u,t,s,r
if(f!=null){e.dk(B.b_(f,32,!1,y.S))
f+=2}e.dk(new B.ck("["))
x=this.a
if(x.length!==0){for(w=f!=null,v=y.S,u=0;u<x.length;++u){t=x[u]
if(w){e.eb(1)
s=e.a
r=e.b++
s.$flags&2&&B.E(s)
s[r]=10
if(!(t instanceof A.cq)&&!(t instanceof A.kg)){s=B.b_(f,32,!1,v)
e.eb(f)
C.u.pk(e.a,e.b,s)
e.b+=f}}else{if(u>0)s=!(t instanceof A.dU||t instanceof A.rM||t instanceof A.kg||t instanceof A.cq)
else s=!1
if(s){e.eb(1)
s=e.a
r=e.b++
s.$flags&2&&B.E(s)
s[r]=32}}t.hN(d,e,f)}if(w)e.ko(10)}if(f!=null)e.dk(B.b_(f-2,32,!1,y.S))
e.dk(new B.ck("]"))},
agf(){var x,w,v,u=this.a
if(u.length<=1)return
x=B.atl(null,null,this.$ti.c,y.y)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.t)(u),++v)x.m(0,u[v],!0)
C.b.W(u)
C.b.P(u,new B.b6(x,B.l(x).i("b6<1>")))},
j(d,e){if(e==null)return!1
if(e instanceof A.kg)return this.a===e.a
return!1},
gu(d){return B.fw(this.a)}}
A.Tg.prototype={
eS(d){var x,w,v,u,t,s=d.length,r=C.d.b1(s+3,4),q=new Uint8Array(r*5+2)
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
continue}for(t=4;t>=0;--t){q[x+t]=33+C.d.D(u,85)
u=u/85|0}if(r<4){x+=r+1
break}w+=4
x+=5}v=x+1
q[x]=126
q[v]=62
return C.u.dz(q,0,v+1)}}
A.bY.prototype={
k(d){var x=null,w=new A.Bb(new Uint8Array(65536))
this.hN(new A.ee(0,0,this,D.k8q,B.b([],y.s),x,x,0,y.a),w,x)
return B.pS(C.u.dz(w.a,0,w.b),0,x)}}
A.w5.prototype={
hN(d,e,f){e.dk(new B.ck("false"))},
j(d,e){if(e==null)return!1
if(e instanceof A.w5)return!0
return!1},
gu(d){return 218159}}
A.a0N.prototype={}
A.cq.prototype={
m(d,e,f){this.a.m(0,e,f)},
h(d,e){return this.a.h(0,e)},
hN(d,e,f){var x,w={}
w.a=f
x=f!=null
if(x)e.dk(B.b_(f,32,!1,y.S))
e.dk(D.aQ1)
w.b=0
w.c=1
if(x){e.ko(10)
w.a=f+2
x=this.a
w.b=new B.b6(x,B.l(x).i("b6<1>")).lP(0,0,new A.ayu())}this.a.aK(0,new A.ayv(w,this,e,d))
x=w.a
if(x!=null){f=x-2
w.a=f
e.dk(B.b_(f,32,!1,y.S))}e.dk(D.aQi)},
am(d){return this.a.am(d)},
bN(d){var x,w,v,u,t,s
for(x=d.a,w=new B.dJ(x,x.r,x.e),v=this.a;w.q();){u=w.d
t=x.h(0,u)
t.toString
s=v.h(0,u)
if(s==null)v.m(0,u,t)
else if(t instanceof A.kg&&s instanceof A.kg){C.b.P(s.a,t.a)
s.agf()}else if(t instanceof A.cq&&s instanceof A.cq)s.bN(t)
else v.m(0,u,t)}},
j(d,e){if(e==null)return!1
if(e instanceof A.cq)return this.a===e.a
return!1},
gu(d){return B.fw(this.a)}}
A.Jn.prototype={
hN(d,e,f){var x,w,v=this,u="/Filter",t=A.Jm(v.a,y.K),s=t.a
if(s.am(u))x=v.b
else{x=null
if(v.e&&d.d.a!=null){w=new Uint8Array(B.cv(d.d.a.$1(v.b)))
if(w.byteLength<v.b.byteLength){s.m(0,u,D.k8c)
x=w}}}if(x==null){x=v.b
if(v.c){x=new A.Tg().eS(x)
s.m(0,u,D.k8b)}}if(v.d&&d.d.b!=null)x=d.d.b.$2(x,d)
s.m(0,"/Length",new A.fv(x.length))
t.hN(d,e,f)
if(f!=null)e.ko(10)
e.dk(new B.ck("stream\n"))
e.dk(x)
e.dk(new B.ck("\nendstream"))}}
A.eq.prototype={
hN(d,e,f){e.dk(new B.ck(""+this.a+" "+this.b+" R"))},
j(d,e){if(e==null)return!1
if(e instanceof A.eq)return this.a===e.a&&this.b===e.b
return!1},
gu(d){return C.d.gu(this.a)+C.d.gu(this.b)}}
A.dU.prototype={
hN(d,e,f){var x,w,v,u,t,s=this.a,r=s.length,q=0
for(;;){if(!(q<r)){x=!0
break}w=s.charCodeAt(q)
v=!0
if(w>=33)if(w<=126)if(w!==35)v=w===47&&q>0||w===91||w===93||w===40||w===60||w===62
if(v){x=!1
break}++q}if(x){e.dk(new B.ck(s))
return}u=B.b([],y.t)
for(s=new B.ck(s),r=y.V,s=new B.bE(s,s.gB(0),r.i("bE<bn.E>")),r=r.i("bn.E");s.q();){v=s.d
if(v==null)v=r.a(v)
t=!0
if(!(v<33))if(!(v>126))if(v!==35)t=v===47&&u.length!==0||v===91||v===93||v===40||v===60||v===62
if(t){u.push(35)
C.b.P(u,new B.ck(C.e.je(C.d.lb(v,16),2,"0")))}else u.push(v)}e.dk(u)},
j(d,e){if(e==null)return!1
if(e instanceof A.dU)return this.a===e.a
return!1},
gu(d){return C.e.gu(this.a)}}
A.fv.prototype={
hN(d,e,f){A.bdi(e,this.a)},
j(d,e){if(e==null)return!1
if(e instanceof A.fv)return this.a===e.a
return!1},
gu(d){return C.c.gu(this.a)}}
A.jq.prototype={
hN(d,e,f){var x,w,v,u
for(x=this.a,w=0;w<x.length;++w){if(w>0){e.eb(1)
v=e.a
u=e.b++
v.$flags&2&&B.E(v)
v[u]=32}A.bdi(e,x[w])}},
lY(d,e){return this.hN(d,e,null)},
j(d,e){if(e==null)return!1
if(e instanceof A.jq)return this.a===e.a
return!1},
gu(d){return B.fw(this.a)}}
A.ayH.prototype={
K(){return"PdfVersion."+this.b}}
A.a0S.prototype={}
A.ee.prototype={
aRL(d){var x=d.b
d.dk(new B.ck(""+this.a+" "+this.b+" obj\n"))
this.Cb(d)
d.dk(new B.ck("endobj\n"))
return x},
Cb(d){this.c.hN(this,d,null)
d.ko(10)}}
A.abF.prototype={}
A.Bb.prototype={
eb(d){var x,w,v=this.a,u=v.length,t=this.b
if(u-t>=d)return
x=u*2
u=t+d
if(x<u)x=u+65536
w=new Uint8Array(x)
C.u.pk(w,0,v)
this.a=w},
ko(d){var x,w
this.eb(1)
x=this.a
w=this.b++
x.$flags&2&&B.E(x)
x[w]=d},
dk(d){var x=this,w=J.bd(d)
x.eb(w.gB(d))
C.u.pk(x.a,x.b,d)
x.b=x.b+w.gB(d)},
aSl(d){var x,w,v,u,t,s=this
if(d.length===0)s.ko(10)
else for(x=d.split("\n"),w=x.length,v=0;v<w;++v){u=x[v]
if(u.length!==0){t=new B.ck("% "+u+"\n")
s.eb(t.gB(0))
C.u.pk(s.a,s.b,t)
s.b=s.b+t.gB(0)}}}}
A.ayF.prototype={
K(){return"PdfStringFormat."+this.b}}
A.rM.prototype={
aDN(d,e){var x,w,v,u,t
for(x=e.length,w=0;w<x;++w){v=e[w]
switch(v){case 10:d.eb(1)
u=d.a
t=d.b++
u.$flags&2&&B.E(u)
u[t]=92
d.eb(1)
t=d.a
u=d.b++
t.$flags&2&&B.E(t)
t[u]=110
break
case 13:d.eb(1)
u=d.a
t=d.b++
u.$flags&2&&B.E(u)
u[t]=92
d.eb(1)
t=d.a
u=d.b++
t.$flags&2&&B.E(t)
t[u]=114
break
case 9:d.eb(1)
u=d.a
t=d.b++
u.$flags&2&&B.E(u)
u[t]=92
d.eb(1)
t=d.a
u=d.b++
t.$flags&2&&B.E(t)
t[u]=116
break
case 8:d.eb(1)
u=d.a
t=d.b++
u.$flags&2&&B.E(u)
u[t]=92
d.eb(1)
t=d.a
u=d.b++
t.$flags&2&&B.E(t)
t[u]=98
break
case 12:d.eb(1)
u=d.a
t=d.b++
u.$flags&2&&B.E(u)
u[t]=92
d.eb(1)
t=d.a
u=d.b++
t.$flags&2&&B.E(t)
t[u]=102
break
case 40:d.eb(1)
u=d.a
t=d.b++
u.$flags&2&&B.E(u)
u[t]=92
d.eb(1)
t=d.a
u=d.b++
t.$flags&2&&B.E(t)
t[u]=40
break
case 41:d.eb(1)
u=d.a
t=d.b++
u.$flags&2&&B.E(u)
u[t]=92
d.eb(1)
t=d.a
u=d.b++
t.$flags&2&&B.E(t)
t[u]=41
break
case 92:d.eb(1)
u=d.a
t=d.b++
u.$flags&2&&B.E(u)
u[t]=92
d.eb(1)
t=d.a
u=d.b++
t.$flags&2&&B.E(t)
t[u]=92
break
default:d.eb(1)
u=d.a
t=d.b++
u.$flags&2&&B.E(u)
u[t]=v}}},
a2U(d,e){var x,w,v,u,t,s
switch(this.b.a){case 0:d.ko(60)
for(x=e.length,w=0;w<x;++w){v=e[w]
u=v>>>4&15
u=u<10?u+48:u+97-10
d.eb(1)
t=d.a
s=d.b++
t.$flags&2&&B.E(t)
t[s]=u
u=v&15
u=u<10?u+48:u+97-10
d.eb(1)
t=d.a
s=d.b++
t.$flags&2&&B.E(t)
t[s]=u}d.ko(62)
break
case 1:d.ko(40)
this.aDN(d,e)
d.ko(41)
break}},
hN(d,e,f){var x=this
if(!x.c||d.d.b==null)return x.a2U(e,x.a)
x.a2U(e,d.d.b.$2(x.a,d))},
j(d,e){if(e==null)return!1
if(e instanceof A.rM)return this.a===e.a
return!1},
gu(d){return B.fw(this.a)}}
A.a0M.prototype={
K(){return"PdfCrossRefEntryType."+this.b}}
A.kZ.prototype={
arr(d,e,f){var x,w,v={}
v.a=e
x=new A.ayL(v,d)
w=f[0]
x.$2(w,this.e===D.mE?1:0)
x.$2(f[1],this.c)
x.$2(f[2],this.b)
return v.a},
j(d,e){if(e==null)return!1
if(e instanceof A.kZ)return this.c===e.c
return!1},
k(d){var x=this
return""+x.a+" "+x.b+" obj "+x.e.b+" "+x.c},
gu(d){return this.c}}
A.a0T.prototype={
a6K(d,e,f){var x,w,v,u,t,s
d.dk(new B.ck(""+e+" "+f.length+"\n"))
for(x=f.length,w=0;w<f.length;f.length===x||(0,B.t)(f),++w){v=f[w]
u=C.e.je(C.d.k(v.c),10,"0")
t=C.e.je(C.d.k(v.b),5,"0")
s=v.e===D.mE?" n ":" f "
s=new B.ck(u+" "+t+s)
d.eb(s.gB(0))
C.u.pk(d.a,d.b,s)
d.b=d.b+s.gB(0)
d.eb(1)
s=d.a
t=d.b++
s.$flags&2&&B.E(s)
s[t]=10}},
hN(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=d.d.d.a
switch(m){case 0:x="1.4"
break
case 1:x="1.5"
break
default:x=null}e.dk(new B.ck("%PDF-"+B.m(x)+"\n"))
e.dk(D.cfY)
e.aSl("https://github.com/DavBfr/dart_pdf")
w=B.b([],y.d)
for(v=n.b,v=B.cb(v,v.r,B.l(v).c),u=v.$ti.c;v.q();){t=v.d
if(t==null)t=u.a(t)
s=e.b
r=t.a
q=t.b
p=new B.ck(""+r+" "+q+" obj\n")
e.eb(p.gB(0))
C.u.pk(e.a,e.b,p)
e.b=e.b+p.gB(0)
t.Cb(e)
t=new B.ck("endobj\n")
e.eb(t.gB(0))
C.u.pk(e.a,e.b,t)
e.b=e.b+t.gB(0)
w.push(new A.kZ(s,D.mE,r,q))}n.a.a.m(0,"/Root",new A.eq(d.a,d.b))
switch(m){case 0:o=n.aCj(d,e,w)
break
case 1:o=n.aCi(d,e,w)
break
default:o=null}e.dk(new B.ck("startxref\n"+B.m(o)+"\n%%EOF\n"))},
lY(d,e){return this.hN(d,e,null)},
aCj(d,e,f){var x,w,v,u,t,s,r,q,p,o=this
C.b.eB(f,new A.ayK())
x=Math.max(o.c,C.b.gak(f).a+1)
w=B.b([],y.d)
w.push(D.k8t)
v=e.b
e.dk(new B.ck("xref\n"))
for(u=f.length,t=0,s=0,r=0;r<f.length;f.length===u||(0,B.t)(f),++r,s=p){q=f[r]
p=q.a
if(p!==s+1){o.a6K(e,t,w)
C.b.W(w)
t=p}w.push(q)}o.a6K(e,t,w)
e.dk(new B.ck("trailer\n"))
u=o.a
u.a.m(0,"/Size",new A.fv(x))
u.hN(d,e,null)
e.ko(10)
return v},
aCi(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.b
C.b.eB(f,new A.ayI())
x=Math.max(this.c,C.b.gak(f).a+1)
w=x+1
f.push(new A.kZ(i,D.mE,x,0))
v=this.a.a
v.m(0,"/Type",D.k8h)
v.m(0,"/Size",new A.fv(w))
u=y.t
t=B.b([],u)
t.push(0)
for(s=f.length,r=0,q=0,p=0;p<f.length;f.length===s||(0,B.t)(f),++p,q=o){o=f[p].a
if(o!==q+1){t.push(q-r+1)
t.push(o)
r=o}}t.push(q-r+1)
if(!(t.length===2&&t[0]===0&&t[1]===w))v.m(0,"/Index",A.b5C(t))
n=B.b([1,Math.max(1,C.d.b1(C.d.gaJv(i)+7,8)),1],u)
v.m(0,"/W",A.b5C(n))
m=C.b.ht(n,new A.ayJ())
u=f.length
l=new DataView(new ArrayBuffer((u+1)*m))
for(k=m,p=0;p<f.length;f.length===u||(0,B.t)(f),++p)k=f[p].arr(l,k,n)
j=e.b
new A.ee(x,0,A.bdf(!0,J.db(C.b0.gaF(l)),!1,!1,v),d.d,B.b([],y.s),null,null,0,y.cK).aRL(e)
return j}}
A.abH.prototype={}
A.a0O.prototype={
qN(){var x,w,v
this.CZ()
for(x=this.cx,w=this.c.a,v=0;!1;++v)w.m(0,"/a"+v,x[v].aUY())}}
A.ayG.prototype={
K(){return"PdfTextRenderingMode."+this.b}}
A.DD.prototype={}
A.a0P.prototype={
aK5(){this.e.dk(new B.ck("W n "))},
afg(){var x=this.c
if(!x.ga0(0)){this.e.dk(new B.ck("Q "))
this.b=x.kp(0)}},
W9(){var x,w
this.e.dk(new B.ck("q "))
x=this.b
x===$&&B.a()
w=new B.bv(new Float64Array(16))
w.c1(x.a)
this.c.hD(new A.DD(w))},
aMt(d,e,f,g,h){var x=this.d,w=x.aa9$,v="/I"+d.a
if(!w.am(v))w.m(0,v,d)
w=this.e
w.dk(new B.ck("q "))
switch(d.y2.a){case 0:new A.jq(B.b([g,0,0,h,e,f],y.n)).lY(x,w)
break
case 1:new A.jq(B.b([-g,0,0,h,g+e,f],y.n)).lY(x,w)
break
case 2:new A.jq(B.b([-g,0,0,-h,g+e,h+f],y.n)).lY(x,w)
break
case 3:new A.jq(B.b([g,0,0,-h,e,h+f],y.n)).lY(x,w)
break
case 4:new A.jq(B.b([0,-h,-g,0,g+e,h+f],y.n)).lY(x,w)
break
case 5:new A.jq(B.b([0,-h,g,0,e,h+f],y.n)).lY(x,w)
break
case 6:new A.jq(B.b([0,h,g,0,e,f],y.n)).lY(x,w)
break
case 7:new A.jq(B.b([0,h,-g,0,g+e,f],y.n)).lY(x,w)
break}w.dk(new B.ck(" cm "+v+" Do Q "))
x.Rs$=!0},
aMu(d,e,f,g){var x=this.e
new A.jq(B.b([d,e,f,g],y.h)).lY(this.d,x)
x.dk(new B.ck(" re "))}}
A.a0K.prototype={
qN(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="/AcroForm",g="/SigFlags"
i.CZ()
x=i.c.a
x.m(0,"/Version",new A.dU("/1.7"))
w=i.cx
x.m(0,"/Pages",new A.eq(w.a,w.b))
w=i.db
if(w!=null)x.m(0,"/Metadata",new A.eq(w.a,w.b))
x.m(0,"/PageMode",new A.dU(D.jLk[i.fr.a]))
v=[]
w=i.x.d
w===$&&B.a()
w=w.cx.cx
u=w.length
t=0
for(;t<w.length;w.length===u||(0,B.t)(w),++t)for(s=w[t].dx,r=0;!1;++r)s[r].ga71().gaUm()
if(v.length!==0){w=x.h(0,h)
if(w==null){w=A.Jm(null,y.K)
x.m(0,h,w)
x=w}else x=w
w=y.cu
w.a(x)
x=x.a
u=y.b.a(x.h(0,g))
x.m(0,g,new A.fv((C.c.R((u==null?D.k8n:u).a)|0)>>>0))
u=x.h(0,"/Fields")
if(u==null){u=A.a0J(null,y.K)
x.m(0,"/Fields",u)}y.k.a(u)
s=y.K
q=A.Jm(null,s)
for(p=v.length,u=u.a,o=y.N,n=q.a,t=0;t<v.length;v.length===p||(0,B.t)(v),++t){m=v[t]
m.ga71()
l=m.ga71()
k=B.ap([l.gHo().gIq(),l.gHo().aSA()],o,s)
n.P(0,k)
j=m.aSA()
if(!C.b.t(u,j))u.push(j)}if(n.a!==0)x.m(0,"/DR",A.w6(B.ap(["/Font",q],o,w),w))}}}
A.ayA.prototype={}
A.ayB.prototype={
K(){return"PdfImageOrientation."+this.b}}
A.Jo.prototype={
gd5(){return this.y2.a>=4?this.y1:this.x1},
gb7(){return this.y2.a<4?this.y1:this.x1},
Cb(d){this.alf(d)
return}}
A.a0Q.prototype={}
A.f9.prototype={
qN(){},
k(d){return B.w(this).k(0)+" "+this.c.k(0)}}
A.Ba.prototype={
Cb(d){var x=this,w=x.cx
w=A.bdf(!0,C.u.dz(w.a,0,w.b),!0,x.cy,x.c.a)
w.hN(x,d,null)
d.ko(10)}}
A.ayD.prototype={
K(){return"PdfPageRotation."+this.b}}
A.Jp.prototype={
qN(){var x,w,v,u,t,s,r,q=this,p="/Contents"
q.an4()
x=q.x.d
x===$&&B.a()
x=x.cx
w=q.c.a
w.m(0,"/Parent",new A.eq(x.a,x.b))
x=q.cx
w.m(0,"/MediaBox",A.b5C(B.b([0,0,x.a,x.b],y.n)))
for(x=q.db,v=x.length,u=q.dy,t=0;t<x.length;x.length===v||(0,B.t)(x),++t){s=x[t]
if(!u.h(0,s).d.Rs$)s.y=!1}v=B.a1(x).i("aU<1>")
x=B.R(new B.aU(x,new A.ayE(),v),v.i("n.E"))
r=A.bde(x)
if(w.am(p)){x=w.h(0,p)
x.toString
if(x instanceof A.kg)C.b.tM(r.a,0,new B.cO(x.a,y.ci))
else if(x instanceof A.eq)C.b.ip(r.a,0,x)}r.agf()
x=r.a
v=x.length
if(v===1)w.m(0,p,C.b.ga9(x))
else if(v!==0)w.m(0,p,r)}}
A.P9.prototype={
qN(){var x,w,v,u,t,s,r,q=this,p=null,o="/Resources"
q.CZ()
x=y.K
w=A.Jm(p,x)
if(q.Rs$)w.a.m(0,"/ProcSet",A.a0J(D.hJp,y.bm))
v=q.aN1$
if(v.a!==0)w.a.m(0,"/Font",A.ays(v))
v=q.aN2$
if(v.a!==0)w.a.m(0,"/Shading",A.ays(v))
v=q.aN3$
if(v.a!==0)w.a.m(0,"/Pattern",A.ays(v))
v=q.aa9$
if(v.a!==0)w.a.m(0,"/XObject",A.ays(v))
v=q.x
if(v.y!=null&&!q.c.a.am("/Group")){q.c.a.m(0,"/Group",A.w6(B.ap(["/Type",D.k8g,"/S",D.k8m,"/CS",D.HI,"/I",new A.w5(!1),"/K",new A.w5(!1)],y.N,x),x))
u=v.y
if(u==null){u=B.b([],y.O)
x=A.Jm(p,x)
t=v.b++
s=v.e
s===$&&B.a()
s=new A.a0O(u,v,t,0,x,s,B.b([],y.s),p,p,0)
v.c.E(0,s)
v.y=s
x=s}else x=u
w.a.m(0,"/ExtGState",new A.eq(x.a,x.b))}if(w.a.a!==0){x=q.c.a
if(x.am(o)){r=x.h(0,o)
if(r instanceof A.cq){r.bN(w)
return}}x.m(0,o,w)}}}
A.a0R.prototype={
qN(){var x,w
this.CZ()
x=this.cx
w=this.c.a
w.m(0,"/Kids",A.bde(x))
w.m(0,"/Count",new A.fv(x.length))}}
A.Bc.prototype={
aoX(d,e,f){this.c.a.m(0,"/Subtype",new A.dU(e))}}
A.Jq.prototype={
k(d){var x=this
return B.w(x).k(0)+" "+B.m(x.a)+"x"+B.m(x.b)+" margins:"+B.m(x.e)+", "+B.m(x.c)+", "+B.m(x.f)+", "+B.m(x.d)},
j(d,e){var x=this
if(e==null)return!1
if(!(e instanceof A.Jq))return!1
return e.a===x.a&&e.b===x.b&&e.e===x.e&&e.c===x.c&&e.f===x.f&&e.d===x.d},
gu(d){return C.e.gu(this.k(0))}}
A.fY.prototype={
k(d){return"PdfPoint("+B.m(this.a)+", "+B.m(this.b)+")"}}
A.b5E.prototype={
k(d){var x=this.a,w=this.b
return"Image "+x+"x"+w+" "+x*w*4+" bytes"}}
A.Jr.prototype={
k(d){var x=this
return"PdfRect("+B.m(x.a)+", "+B.m(x.b)+", "+B.m(x.c)+", "+B.m(x.d)+")"},
ar(d,e){var x=this
return new A.Jr(x.a*e,x.b*e,x.c*e,x.d*e)}}
A.ak5.prototype={
K(){return"BoxFit."+this.b}}
A.amS.prototype={
lh(){var x=0,w=B.A(y.D),v,u=this
var $async$lh=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:x=3
return B.r(u.EU(!1),$async$lh)
case 3:x=4
return B.r(u.a.K1(!1),$async$lh)
case 4:v=e
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$lh,w)},
EU(d){return this.aDG(!1)},
aDG(a7){var x=0,w=B.A(y.o),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$EU=B.B(function(a8,a9){if(a8===1)return B.x(a9,w)
for(;;)switch(x){case 0:x=!v.d?2:3
break
case 2:u=v.c,t=u.length,s=y.T,r=v.a,q=y.v,p=y.B,o=y.bv,n=y.e,m=y.d4,l=0
case 4:if(!(l<u.length)){x=6
break}k=u[l]
j=new B.ag($.aq,m)
j.a=8
j.c=null
x=7
return B.r(j,$async$EU)
case 7:j=k.c
i=A.bsH(j.x,!1,null)
h=i.cx
g=new A.a0P(new B.vB(B.b_(B.bcq(null),null,!1,o),n),j,h)
g.b=new A.DD(B.dv())
j.dy.m(0,i,g)
j.db.push(i)
j=new B.ck("0 Tr ")
h.eb(j.gB(0))
C.u.pk(h.a,h.b,j)
h.b=h.b+j.gB(0)
j=k.a
f=j.gacJ()
h=j.gIp()
e=k.c
if(h){h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.TJ(d.b-(f.b+f.d),h.a-(f.a+f.c+0+0))}else{h=e==null
d=h?null:e.cx
if(d==null)d=j.a
h=h?null:e.cx
if(h==null)h=j.a
a0=new A.TJ(d.a-(f.a+f.c+0+0),h.b-(f.b+f.d))}a1=A.beK(null,D.PZ,D.kel,null,D.kei,1,null,new A.va(D.Nl),new A.va(D.Nm),D.fYo,new A.va(D.Nn),new A.va(D.Nk),12,D.UU,D.UW,1,!1,0,0,D.k8s,1).aLC(null,null,null,null,null,null)
a2=a1.w
a1.a8C(5)
a1.a8C(5)
a1.t9(a2*2)
a1.t9(a2*1.5)
a1.t9(a2*1.4)
a1.t9(a2*1.3)
a1.t9(a2*1.2)
a1.t9(a2*1.1)
h=a2*0.8
a1.aLn(h,D.h4)
a1.t9(h)
a3=new A.a3U()
e.toString
h=B.eI(null,null,null,q,p)
d=B.b([a3],s)
a4=new A.zt(e,g,h,r,new A.aTf()).aOT(d)
a5=k.b.$1(a4)
a6=k.aPH(a5,a4,a0)
h=k.c
e=h.cx
if(e.b===1/0){h.cx=new A.Jq(a6.a,a6.b,e.c,e.d,e.e,e.f)
j.gIp()}k.aY(a5,a4)
case 5:u.length===t||(0,B.t)(u),++l
x=4
break
case 6:v.d=!0
case 3:return B.y(null,w)}})
return B.z($async$EU,w)}}
A.hZ.prototype={
K(){return"Type1Fonts."+this.b}}
A.va.prototype={
k(d){var x=D.k46.h(0,this.a)
x.toString
return'<Type1 Font "'+x+'">'}}
A.TJ.prototype={
k(d){return"BoxConstraint <0, "+B.m(this.b)+"> <0, "+B.m(this.d)+">"}}
A.anh.prototype={
gee(){return this.a+this.c+0+0},
k(d){var x,w,v=this,u=v.a
if(u===0&&v.c===0&&v.b===0&&v.d===0)return"EdgeInsets.zero"
x=v.c
if(u===x){w=v.b
w=x===w&&w===v.d}else w=!1
if(w)return"EdgeInsets.all("+C.c.aw(u,1)+")"
return"EdgeInsets("+C.c.aw(u,1)+", "+C.c.aw(v.b,1)+", "+C.c.aw(x,1)+", "+C.c.aw(v.d,1)+")"}}
A.Gz.prototype={
Y(d,e){var x=this
return new A.Gz(x.a+e.a,x.b+e.b,x.c+e.c,x.d+e.d)}}
A.aiO.prototype={}
A.aiN.prototype={
k(d){return A.bno(0,0)}}
A.Xm.prototype={}
A.Hp.prototype={
IO(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this
a2.amD(a3)
x=a2.a
x.toString
w=a3.b
v=w.b
v===$&&B.a()
u=new B.bv(new Float64Array(16))
u.c1(v.a)
v=x.a
t=x.b
s=new B.c6(new Float64Array(3))
s.eA(v,t,0)
r=u.jJ(s)
s=t+x.d
q=new B.c6(new Float64Array(3))
q.eA(v,s,0)
p=u.jJ(q)
x=v+x.c
v=new B.c6(new Float64Array(3))
v.eA(x,t,0)
o=u.jJ(v)
v=new B.c6(new Float64Array(3))
v.eA(x,s,0)
s=r.a
x=p.a
t=o.a
v=u.jJ(v).a
q=y.n
n=B.b([s[0],x[0],t[0],v[0]],q)
m=B.b([s[1],x[1],t[1],v[1]],q)
C.b.ht(n,D.tw)
C.b.ht(m,D.tw)
C.b.ht(n,C.fC)
C.b.ht(m,C.fC)
q=a2.b
x=q.e
v=a3.d
B.v1(v)
l=x.a.get(v)
if(l==null){l=B.p(y.bq,y.az)
x.m(0,v,l)}x=l.h(0,D.LE)
if(x==null){x=q.aJH(a3,null,null)
l.m(0,D.LE,x)}v=a2.a
t=v.c
s=v.d
q=x.gd5()
k=x.gb7()
j=A.bhT(a2.c,new A.fY(q/1,k/1),new A.fY(t,s))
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
w.W9()
w.aMu(s,v,f,t)
w.aK5()
w.aMt(x,s-(0+e+0*e)*a0,v-(0+d+0*d)*a1,x.gd5()*a0,x.gb7()*a1)
w.afg()}}
A.as4.prototype={
gd5(){return this.d.a>=4?this.c:this.b},
gb7(){return this.d.a<4?this.c:this.b}}
A.as3.prototype={
aJH(d,e,f){if(f==null||f>=this.f.gd5())return A.bdh(d.d,this.f)
return A.bdh(d.d,A.bi4(this.f,null,null,D.dx,!1,null,f))}}
A.aAJ.prototype={}
A.Jg.prototype={
K(){return"PageOrientation."+this.b}}
A.a0v.prototype={
goU(){var x=this.c
x=x==null?null:x.cx
return x==null?this.a.a:x},
gTR(){var x=this.a.gacJ()
return x},
aPH(d,e,f){var x,w,v,u,t,s,r=this,q=r.gTR()
q.toString
x=f.b
w=x<1/0?x:A.bad(d.b.gd5(),0,x)
x=f.d
v=x<1/0?x:A.bad(d.b.gb7(),0,x)
x=d.b
x=A.bhT(d.c,new A.fY(x.gd5(),x.gb7()),new A.fY(w,v)).b
u=x.a
x=x.b
d.a=new A.Jr(0,0,u,x)
t=r.goU().a===1/0?u+q.a+q.c:r.goU().a
s=r.goU().b===1/0?x+q.b+q.d:r.goU().b
d.a=new A.Jr(q.a,s-x-q.b,u,x)
return new A.fY(t,s)},
aY(d,e){var x,w,v,u,t=this,s=t.gTR()
s.toString
t.goU()
s.gee()
t.goU()
if(t.a.gIp()){s=t.gTR()
s.toString
x=e.b
x.W9()
w=B.dv()
w.x8(-1.5707963267948966)
v=s.b
w.dC(-t.goU().b-s.a+v,-t.goU().b+t.goU().a+v-s.c,0,1)
u=w.a
s=x.e
new A.jq(B.b([u[0],u[1],u[4],u[5],u[12],u[13]],y.n)).lY(x.d,s)
s.dk(new B.ck(" cm "))
s=x.b
s===$&&B.a()
s.a.em(w)
d.IO(e)
x.afg()}else d.IO(e)}}
A.aya.prototype={
gIp(){var x,w=this.b
if(w===D.k7V){x=this.a
x=x.b>x.a}else x=!1
if(!x)if(w===D.k7W){w=this.a
w=w.a>w.b}else w=!1
else w=!0
return w},
gacJ(){var x=this.c
if(this.gIp())return new A.Gz(x.d,x.a,x.b,x.c)
else return x}}
A.Xx.prototype={
K(){return"FontWeight."+this.b}}
A.Xw.prototype={
K(){return"FontStyle."+this.b}}
A.aHD.prototype={
K(){return"TextDecorationStyle."+this.b}}
A.a3E.prototype={
j(d,e){if(e==null)return!1
if(!(e instanceof A.a3E))return!1
return this.a===e.a},
gu(d){return C.d.gu(this.a)},
k(d){var x,w=this.a
if(w===0)return"TextDecoration.none"
x=B.b([],y.s)
if((w&1)!==0)x.push("underline")
if((w&2)!==0)x.push("overline")
if((w&4)!==0)x.push("lineThrough")
if(x.length===1)return"TextDecoration."+x[0]
return"TextDecoration.combine(["+C.b.bX(x,", ")+"])"}}
A.aIb.prototype={
GA(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2,a3,a4,a5){var x=this,w=x.gHo(),v=m==null?x.r:m,u=p==null?x.w:p,t=a0==null?x.x:a0,s=a3==null?x.Q:a3,r=f==null?x.ay:f
return A.beK(x.ax,x.b,r,x.ch,x.CW,x.cx,w,x.d,x.f,v,x.e,x.c,u,x.y,t,x.at,!1,x.z,s,x.cy,x.as)},
aLC(d,e,f,g,h,i){var x=null
return this.GA(x,x,x,x,x,x,d,e,f,g,h,i,x,x,x,x,x,x,x,x)},
a8C(d){var x=null
return this.GA(x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,d,x,x)},
t9(d){var x=null
return this.GA(x,x,x,x,x,x,x,x,x,x,x,x,d,x,x,x,x,x,x,x)},
aLn(d,e){var x=null
return this.GA(x,x,x,x,x,x,x,x,x,x,x,x,d,x,e,x,x,x,x,x)},
gHo(){var x,w=this
if(w.x!==D.h4)if(w.y!==D.h3){x=w.c
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.e
if(x==null)x=w.c
if(x==null)x=w.d
return x==null?w.f:x}else if(w.y!==D.h3){x=w.d
if(x==null)x=w.c
if(x==null)x=w.e
return x==null?w.f:x}else{x=w.f
if(x==null)x=w.d
if(x==null)x=w.e
return x==null?w.c:x}},
k(d){var x=this
return"TextStyle(color:"+x.b.k(0)+" font:"+B.m(x.gHo())+" size:"+B.m(x.w)+" weight:"+x.x.k(0)+" style:"+x.y.k(0)+" letterSpacing:"+x.z+" wordSpacing:"+x.as+" lineSpacing:"+x.Q+" height:"+x.at+" background:"+B.m(x.ax)+" decoration:"+x.ay.k(0)+" decorationColor:"+B.m(x.ch)+" decorationStyle:"+x.CW.k(0)+" decorationThickness:"+x.cx+", renderingMode:"+x.cy.k(0)+")"}}
A.a3U.prototype={}
A.aTf.prototype={}
A.zt.prototype={
aOT(d){var x,w,v,u=this,t=B.eI(null,null,null,y.v,y.B)
t.P(0,u.c)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.t)(d),++w){v=d[w]
t.m(0,B.w(v),v)}x=u.e
return new A.zt(u.a,u.b,t,u.d,x)}}
A.Aq.prototype={}
A.a4s.prototype={
IO(d){}}
var z=a.updateTypes(["u(ia)","~(i,oT)","u(f9<bY>)","j(kZ,kZ)","L<j>(L<j>{level:j?,windowBits:j})","~(j,Af)","ia(ia,ia)","Hp(zt)","eD(eD,ee<bY>)","eq(ee<bY>)","fv(aJ)","bJ<i,eq>(i,ee<bY>)"])
A.arU.prototype={
$2(d,e){var x=A.bbP(e)
this.a.a.m(0,d,x)
return x},
$S:z+1}
A.arV.prototype={
$2(d,e){var x=e.da()
this.a.a.m(0,d,x)
return x},
$S:z+5}
A.arW.prototype={
$2(d,e){var x=A.bbP(e)
this.a.b.a.m(0,d,x)
return x},
$S:z+1}
A.b2H.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=u.JU(d)/t,r=s-v.c,q=v.d,p=q>=3,o=p?u.JN(d)/t:s,n=o-v.e
p=p?u.JI(d)/t:s
x=p-v.f
u=q>=4?u.ul(d)/t:1
w=u-v.r
return r*r+n*n+x*x+w*w},
$S:264}
A.asf.prototype={
$4(d,e,f,g){var x=this.b
return d+this.a*(e-d+x*(d+g-f-e))+x*(f-d)},
$S:851}
A.ase.prototype={
$5(d,e,f,g,h){var x=-e,w=d*d
return f+0.5*(d*(x+g)+w*(2*e-5*f+4*g-h)+w*d*(x+3*f-3*g+h))},
$S:852}
A.b1G.prototype={
$1(d){return A.bi0(d,this.a.a)},
$S:z+0}
A.b23.prototype={
$1(d){var x=this.a
return d.gd5()!==x.gd5()||d.gb7()!==x.gb7()},
$S:z+0}
A.b2j.prototype={
$2(d,e){return e.gd5()*e.gb7()>d.gd5()*d.gb7()?e:d},
$S:z+6}
A.b3o.prototype={
$1(d){return d.gAR()},
$S:z+0}
A.aTt.prototype={
$0(){return this.a.x=!0},
$S:0}
A.aTu.prototype={
$0(){return this.a.x=!1},
$S:0}
A.aTv.prototype={
$0(){var x=this.a
return x.x?null:x.vj(this.b)},
$S:0}
A.b2G.prototype={
$1(d){return new A.Hp(this.a,D.P2)},
$S:z+7}
A.b2h.prototype={
$2(d,e){return B.L5(B.brP(new B.tr(B.b9U(C.aW),new B.e_(new A.b2i(d,e),null),null)),D.kdm)},
$S:853}
A.b2i.prototype={
$1(d){var x=null,w=B.P(d).ax,v=w.p2
w=v==null?w.k2:v
return B.id(!1,C.a9,!0,x,B.hg(new B.aV(C.kP,new A.TF(this.a,this.b,x),x),!0,x),C.q,w,0,x,x,x,x,x,C.c7)},
$S:854}
A.aNd.prototype={
$1(d){return B.fW(d.eW().E(0,B.ye(this.a.c)),$.ar)},
$S:137}
A.ak0.prototype={
$0(){var x=null
return B.bq(B.bC(x,x,C.q,this.a,x,x,x,0.8,x,x,x,x,x),1)},
$S:295}
A.ak_.prototype={
$2(d,e){return B.pe(this.a.d,B.b1(d,null,y.m).w.vS(new B.M(e.b,e.d)))},
$S:282}
A.ajX.prototype={
$1(d){var x=""+d
return this.a?B.bS(x):x},
$S:296}
A.ajY.prototype={
$1(d){return C.b.ns(this.a.b,new A.ajZ(d)).b},
$S:855}
A.ajZ.prototype={
$1(d){return d.a===this.a},
$S:41}
A.ajV.prototype={
$1(d){var x=null,w=this.a.ba(0.3),v=this.b.b.h(0,600)
v.toString
return B.bC(x,B.b8(B.b([B.bq(B.U(d.a,x,x,x,x,B.al(v,13,C.i,1.4,x),x,x,x),4),B.bq(B.U(d.b,x,x,x,x,B.al(this.c,15,C.B,1.4,x),x,x,x),5)],y.p),C.J,C.j,C.k,0),C.q,x,x,new B.bR(x,x,new B.cF(C.n,C.n,new B.aO(w,0.8,C.x,-1),C.n),x,x,x,C.W),x,x,x,C.dv,x,x,x)},
$S:856}
A.ajW.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e.b>=560,j=C.d.dN(4),i=y.p
if(k){x=B.b([],i)
for(w=m.b,v=B.a1(w).c,u=B.fB(w,0,B.lt(j,"count",y.S),v),t=u.$ti,u=new B.bE(u,u.gB(0),t.i("bE<az.E>")),s=m.c,t=t.i("az.E");u.q();){r=u.d
x.push(s.$1(r==null?t.a(r):r))}x=B.bq(B.aP(x,C.p,C.j,C.k),1)
u=B.b([],i)
for(w=B.fB(w,j,l,v),v=w.$ti,w=new B.bE(w,w.gB(0),v.i("bE<az.E>")),v=v.i("az.E");w.q();){r=w.d
u.push(s.$1(r==null?v.a(r):r))}q=B.b8(B.b([x,C.rl,B.bq(B.aP(u,C.p,C.j,C.k),1)],i),C.J,C.j,C.k,0)}else{x=B.b([],i)
for(w=m.b,v=m.c,p=0;p<8;++p)x.push(v.$1(w[p]))
q=B.aP(x,C.p,C.j,C.k)}x=k?360:300
w=k?360:300
v=m.e
u=m.f.b
v=m.d.ep($.aio(),y.q)===C.eT?new B.Lf(v,u,!1,l):new B.J_(v,u,!1,l)
u=m.r
t=B.U("\u0965 \u0936\u094d\u0930\u0940 \u0917\u0923\u0947\u0936\u093e\u092f \u0928\u092e\u0903 \u0965",l,l,l,l,B.cw(17,1.35,u),C.bh,l,l)
s=m.w
o=B.U(s.gGb(),l,l,l,l,B.cw(21,1.3,u),C.bh,l,l)
n=m.a.e.b
s=n.length===0?s.gqX():n
return B.th(new B.cM(new B.a6(0,1/0,e.d,1/0),B.aP(B.b([B.aP(B.b([t,C.ax,o,B.U(s,l,l,l,l,B.cw(30,1.25,m.x),C.bh,l,l)],i),C.p,C.j,C.k),new B.aV(D.U0,B.c4(new B.cM(new B.a6(0,x,0,w),v,l),l,l),l),B.aP(B.b([B.bC(l,l,C.q,u,l,l,l,1.2,l,l,l,l,l),q,C.V,B.U("\u0965 \u0936\u0941\u092d\u092e\u094d \u0965",l,l,l,l,B.al(u,15,C.B,1.4,l),C.bh,l,l)],i),C.aY,C.j,C.k)],i),C.aY,C.dG,C.k),l),l,!1)},
$S:280}
A.ayy.prototype={
$2(d,e){return d},
$S:z+8}
A.ayx.prototype={
$1(d){return d.y},
$S:z+2}
A.ayz.prototype={
$0(){var x=0,w=B.A(y.D),v,u=this,t
var $async$$0=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:t=new A.Bb(new Uint8Array(65536))
x=3
return B.r(u.a.Pl(t,u.b),$async$$0)
case 3:v=C.u.dz(t.a,0,t.b)
x=1
break
case 1:return B.y(v,w)}})
return B.z($async$$0,w)},
$S:857}
A.ayr.prototype={
$1(d){return new A.eq(d.a,d.b)},
$S:z+9}
A.ayq.prototype={
$1(d){return new A.fv(d)},
$S:z+10}
A.ayt.prototype={
$2(d,e){return new B.bJ(d,new A.eq(e.a,e.b),y.Z)},
$S:z+11}
A.ayu.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:858}
A.ayv.prototype={
$2(d,e){var x,w=this,v=w.a,u=v.a
if(u!=null){w.c.dk(B.b_(u,32,!1,y.S))
v.c=v.b-d.length+1}u=w.c
u.dk(new B.ck(d))
if(v.a!=null)if(e instanceof A.cq||e instanceof A.kg)u.ko(10)
else u.dk(B.b_(v.c,32,!1,y.S))
else{x=!0
if(!(e instanceof A.fv))if(!(e instanceof A.w5))x=e instanceof A.eq
if(x)u.ko(32)}e.hN(w.d,u,v.a)
if(v.a!=null)u.ko(10)},
$S(){return B.l(this.b).i("~(i,cq.T)")}}
A.ayL.prototype={
$2(d,e){var x,w,v,u,t,s
for(x=this.b,w=this.a,v=x.$flags|0,u=0;u<d;++u){t=w.a
s=C.d.CM(e,(d-u-1)*8)
v&2&&B.E(x,9)
x.setUint8(t,s&255);++w.a}},
$S:859}
A.ayK.prototype={
$2(d,e){return C.d.bV(d.a,e.a)},
$S:z+3}
A.ayI.prototype={
$2(d,e){return C.d.bV(d.a,e.a)},
$S:z+3}
A.ayJ.prototype={
$2(d,e){return d+e},
$S:274}
A.ayE.prototype={
$1(d){return d.y},
$S:z+2};(function aliases(){var x=A.f9.prototype
x.CZ=x.qN
x=A.Ba.prototype
x.alf=x.Cb
x=A.P9.prototype
x.an4=x.qN
x=A.a4s.prototype
x.amD=x.IO})();(function installTearOffs(){var x=a.installInstanceTearOff
x(A.a6r.prototype,"gaMD",0,1,null,["$3$level$windowBits","$1"],["a9Y","oD"],4,0,0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.C,[A.aJV,A.amq,A.lg,A.aQu,A.aXL,A.a6r,A.asp,A.axx,A.e0,A.vq,A.Xf,A.oT,A.Af,A.aSY,A.aiQ,A.Yq,A.a0L,A.ayw,A.bY,A.a0N,A.a0S,A.abF,A.Bb,A.DD,A.a0P,A.ayA,A.Jq,A.fY,A.b5E,A.Jr,A.amS,A.va,A.TJ,A.anh,A.aiO,A.Xm,A.a4s,A.as4,A.a0v,A.aya,A.a3E,A.aIb,A.Aq,A.aTf,A.zt])
u(A.b_A,A.aJV)
v(B.NT,[A.D3,A.TR,A.mW,A.i6,A.H1,A.re,A.apY,A.HL,A.aph,A.ayC,A.ayH,A.ayF,A.a0M,A.ayG,A.ayB,A.ayD,A.ak5,A.hZ,A.Jg,A.Xx,A.Xw,A.aHD])
u(A.aso,A.asp)
u(A.axw,A.axx)
v(B.n,[A.zb,A.zc,A.zd,A.ze,A.zf,A.zg,A.zi,A.zj,A.zk,A.zl,A.zm,A.uE,A.ia,A.hM,A.w7,A.w8,A.w9,A.wa,A.wb,A.wc,A.wd,A.we,A.wf,A.wg,A.wh,A.wi,A.eL])
v(A.uE,[A.alu,A.Uj])
u(A.GL,A.vq)
v(B.qQ,[A.arU,A.arV,A.arW,A.b2j,A.b2h,A.ak_,A.ajW,A.ayy,A.ayt,A.ayu,A.ayv,A.ayL,A.ayK,A.ayI,A.ayJ])
v(B.jR,[A.b2H,A.asf,A.ase,A.b1G,A.b23,A.b3o,A.b2G,A.b2i,A.aNd,A.ajX,A.ajY,A.ajZ,A.ajV,A.ayx,A.ayr,A.ayq,A.ayE])
v(A.hM,[A.Ht,A.Hu,A.Hv,A.Hw,A.Hx,A.Hy,A.Ai,A.Aj,A.Ak,A.Hz,A.Al,A.oU])
u(A.rL,B.zs)
u(A.abG,B.uJ)
v(B.qP,[A.aTt,A.aTu,A.aTv,A.ak0,A.ayz])
v(B.ab,[A.a8o,A.TF,A.Z6])
u(A.TE,B.hG)
u(A.a9E,B.zz)
v(A.bY,[A.kg,A.w5,A.cq,A.eq,A.dU,A.fv,A.jq,A.rM,A.abH])
u(A.Tg,B.cl)
u(A.Jn,A.cq)
u(A.ee,A.abF)
u(A.kZ,A.eq)
u(A.a0T,A.abH)
u(A.f9,A.ee)
v(A.f9,[A.a0O,A.a0K,A.Ba,A.a0Q,A.P9,A.a0R])
u(A.Bc,A.Ba)
u(A.Jo,A.Bc)
u(A.Jp,A.P9)
u(A.Gz,A.anh)
u(A.aiN,A.aiO)
u(A.Hp,A.a4s)
u(A.as3,A.as4)
u(A.aAJ,A.as3)
u(A.a3U,A.Aq)
x(A.abF,A.a0N)
x(A.abH,A.a0N)
w(A.P9,A.ayA)})()
B.Ea(b.typeUniverse,JSON.parse('{"zb":{"c0":[],"n":["aJ"],"n.E":"aJ"},"zc":{"c0":[],"n":["aJ"],"n.E":"aJ"},"zd":{"c0":[],"n":["aJ"],"n.E":"aJ"},"ze":{"c0":[],"n":["aJ"],"n.E":"aJ"},"zf":{"c0":[],"n":["aJ"],"n.E":"aJ"},"zg":{"c0":[],"n":["aJ"],"n.E":"aJ"},"zi":{"c0":[],"n":["aJ"],"n.E":"aJ"},"zj":{"c0":[],"n":["aJ"],"n.E":"aJ"},"zk":{"c0":[],"n":["aJ"],"n.E":"aJ"},"zl":{"c0":[],"n":["aJ"],"n.E":"aJ"},"zm":{"c0":[],"n":["aJ"],"n.E":"aJ"},"uE":{"c0":[],"n":["aJ"],"n.E":"aJ"},"alu":{"c0":[],"n":["aJ"],"n.E":"aJ"},"Uj":{"c0":[],"n":["aJ"],"n.E":"aJ"},"ia":{"n":["bZ"],"n.E":"bZ"},"hM":{"n":["bZ"]},"Ht":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Hu":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Hv":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Hw":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Hx":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Hy":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Ai":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Aj":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Ak":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Hz":{"hM":[],"n":["bZ"],"n.E":"bZ"},"Al":{"hM":[],"n":["bZ"],"n.E":"bZ"},"oU":{"hM":[],"n":["bZ"],"n.E":"bZ"},"w7":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"w8":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"w9":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"wa":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"wb":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"wc":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"wd":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"we":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"wf":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"wg":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"wh":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"wi":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"eL":{"bZ":[],"c0":[],"n":["aJ"],"n.E":"aJ"},"Yq":{"bD":[]},"rL":{"V":[],"c":[]},"abG":{"a_":["rL"]},"a8o":{"ab":[],"c":[]},"TF":{"ab":[],"c":[]},"TE":{"hG":[],"V":[],"c":[]},"Z6":{"ab":[],"c":[]},"a9E":{"ad":[]},"kg":{"bY":[]},"Tg":{"cl":["eD","eD"],"cl.S":"eD","cl.T":"eD"},"w5":{"bY":[]},"cq":{"bY":[],"cq.T":"1"},"Jn":{"cq":["bY"],"bY":[],"cq.T":"bY"},"eq":{"bY":[]},"dU":{"bY":[]},"fv":{"bY":[]},"jq":{"bY":[]},"rM":{"bY":[]},"kZ":{"eq":[],"bY":[]},"a0T":{"bY":[]},"a0O":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"a0K":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"Jo":{"Bc":[],"f9":["cq<bY>"],"ee":["cq<bY>"]},"a0Q":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"f9":{"ee":["1"]},"Ba":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"Jp":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"a0R":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"Bc":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"a3U":{"Aq":[]},"bZ":{"c0":[],"n":["aJ"]},"bsB":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"bsD":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"bsJ":{"f9":["cq<bY>"],"ee":["cq<bY>"]},"bsL":{"f9":["cq<bY>"],"ee":["cq<bY>"]}}'))
var y=(function rtii(){var x=B.a8
return{x:x("hB"),J:x("i1"),F:x("dA<c8?>"),q:x("eV"),V:x("ck"),G:x("c0"),U:x("by<i6,j>"),Q:x("fo<a_<V>>"),P:x("oT"),r:x("Af"),I:x("hM"),W:x("oU"),B:x("Aq"),g:x("q<ia>"),T:x("q<Aq>"),w:x("q<a0v>"),R:x("q<bsB>"),O:x("q<bH5>"),Y:x("q<f9<bY>>"),f:x("q<Jp>"),E:x("q<rM>"),d:x("q<kZ>"),C:x("q<bZ>"),X:x("q<+(i,i)>"),_:x("q<pC>"),s:x("q<i>"),p:x("q<c>"),n:x("q<o>"),t:x("q<j>"),h:x("q<aJ>"),c:x("bu<a_<V>>"),e:x("vB<DD>"),L:x("L<j>"),Z:x("bJ<i,eq>"),m:x("iG"),i:x("bc"),j:x("ke"),k:x("kg<bY>"),K:x("bY"),cu:x("cq<bY>"),u:x("bsD"),bS:x("a0P"),az:x("Jo"),z:x("eq"),bm:x("dU"),ac:x("fv"),a:x("ee<bY>"),cK:x("ee<Jn>"),M:x("f9<bY>"),cC:x("bsJ"),b0:x("bsL"),aI:x("rM"),aY:x("Bc"),bq:x("+(j?,j?)"),A:x("pC"),N:x("i"),v:x("il"),D:x("eD"),ci:x("cO<eq>"),l:x("c"),d4:x("ag<~>"),cB:x("DW"),y:x("u"),S:x("j"),H:x("hB?"),b:x("fv?"),bv:x("DD?"),o:x("~")}})();(function constants(){var x=a.makeConstList
D.P2=new A.ak5(0,"fill")
D.tv=new A.TR(0,"littleEndian")
D.o8=new A.TR(1,"bigEndian")
D.tw=new B.iE(B.biM(),B.a8("iE<o>"))
D.kok=new A.aiN()
D.PZ=new A.a0L()
D.Qj=new A.a6r()
D.oe=new A.mW(0,"rgba")
D.tV=new A.mW(1,"bgra")
D.tW=new A.mW(2,"abgr")
D.tX=new A.mW(3,"argb")
D.of=new A.mW(4,"rgb")
D.tY=new A.mW(5,"bgr")
D.tZ=new A.mW(6,"grayAlpha")
D.u_=new A.mW(7,"red")
D.TV=new A.Gz(0,0,0,0)
D.U0=new B.ai(0,16,0,16)
D.Ua=new B.ai(12,8,12,0)
D.Ub=new B.ai(14,14,14,10)
D.Uj=new B.ai(16,16,16,96)
D.HK=new A.fY(0,0)
D.UK=new A.Xm(D.HK,D.HK)
D.US=new A.aph(2,"both")
D.UU=new A.Xw(0,"normal")
D.h3=new A.Xw(1,"italic")
D.UW=new A.Xx(0,"normal")
D.h4=new A.Xx(1,"bold")
D.f0=new A.H1(0,"uint")
D.l4=new A.H1(1,"int")
D.l5=new A.H1(2,"float")
D.h5=new A.i6(0,"uint1")
D.h6=new A.i6(1,"uint2")
D.h7=new A.i6(10,"float32")
D.h8=new A.i6(11,"float64")
D.h9=new A.i6(2,"uint4")
D.cl=new A.i6(3,"uint8")
D.iP=new A.i6(4,"uint16")
D.iQ=new A.i6(5,"uint32")
D.iR=new A.i6(6,"int8")
D.iS=new A.i6(7,"int16")
D.iT=new A.i6(8,"int32")
D.ha=new A.i6(9,"float16")
D.l7=new A.apY(2,"sequence")
D.Vd=new B.bI(57857,"MaterialIcons",null,!1)
D.VW=new B.fp(D.Vd,null,null,null,null)
D.z=new A.re(0,"none")
D.aZ=new A.re(2,"ascii")
D.az=new A.re(3,"short")
D.cm=new A.re(4,"long")
D.de=new A.re(5,"rational")
D.le=new A.re(7,"undefined")
D.dx=new A.HL(0,"nearest")
D.Wy=new A.HL(1,"linear")
D.Wz=new A.HL(3,"average")
D.aaK=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.aeS=x([252,243,207,63],y.t)
D.ajj=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.akJ=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.aQ1=x([60,60],y.t)
D.aQi=x([62,62],y.t)
D.aQr=x([63,207,243,252],y.t)
D.bhK=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.bEn=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.cfY=x([37,194,165,194,177,195,171,10],y.t)
D.coy=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.czy=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.d0J=x([254,253,251,247,239,223,191,127],y.t)
D.d3t=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.d4z=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.fYo=x([],B.a8("q<va>"))
D.k8k=new A.dU("/PDF")
D.k8l=new A.dU("/Text")
D.k8d=new A.dU("/ImageB")
D.k8i=new A.dU("/ImageC")
D.hJp=x([D.k8k,D.k8l,D.k8d,D.k8i],B.a8("q<dU>"))
D.dD=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.i_E=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.jLk=x(["/UseNone","/UseOutlines","/UseThumbs","/FullScreen"],y.s)
D.k6s={ProcessingSoftware:0,SubfileType:1,OldSubfileType:2,ImageWidth:3,ImageLength:4,ImageHeight:5,BitsPerSample:6,Compression:7,PhotometricInterpretation:8,Thresholding:9,CellWidth:10,CellLength:11,FillOrder:12,DocumentName:13,ImageDescription:14,Make:15,Model:16,StripOffsets:17,Orientation:18,SamplesPerPixel:19,RowsPerStrip:20,StripByteCounts:21,MinSampleValue:22,MaxSampleValue:23,XResolution:24,YResolution:25,PlanarConfiguration:26,PageName:27,XPosition:28,YPosition:29,GrayResponseUnit:30,GrayResponseCurve:31,T4Options:32,T6Options:33,ResolutionUnit:34,PageNumber:35,ColorResponseUnit:36,TransferFunction:37,Software:38,DateTime:39,Artist:40,HostComputer:41,Predictor:42,WhitePoint:43,PrimaryChromaticities:44,ColorMap:45,HalftoneHints:46,TileWidth:47,TileLength:48,TileOffsets:49,TileByteCounts:50,BadFaxLines:51,CleanFaxData:52,ConsecutiveBadFaxLines:53,InkSet:54,InkNames:55,NumberofInks:56,DotRange:57,TargetPrinter:58,ExtraSamples:59,SampleFormat:60,SMinSampleValue:61,SMaxSampleValue:62,TransferRange:63,ClipPath:64,JPEGProc:65,JPEGInterchangeFormat:66,JPEGInterchangeFormatLength:67,YCbCrCoefficients:68,YCbCrSubSampling:69,YCbCrPositioning:70,ReferenceBlackWhite:71,ApplicationNotes:72,Rating:73,CFARepeatPatternDim:74,CFAPattern:75,BatteryLevel:76,Copyright:77,ExposureTime:78,FNumber:79,"IPTC-NAA":80,ExifOffset:81,InterColorProfile:82,ExposureProgram:83,SpectralSensitivity:84,GPSOffset:85,ISOSpeed:86,OECF:87,SensitivityType:88,RecommendedExposureIndex:89,ExifVersion:90,DateTimeOriginal:91,DateTimeDigitized:92,OffsetTime:93,OffsetTimeOriginal:94,OffsetTimeDigitized:95,ComponentsConfiguration:96,CompressedBitsPerPixel:97,ShutterSpeedValue:98,ApertureValue:99,BrightnessValue:100,ExposureBiasValue:101,MaxApertureValue:102,SubjectDistance:103,MeteringMode:104,LightSource:105,Flash:106,FocalLength:107,SubjectArea:108,MakerNote:109,UserComment:110,SubSecTime:111,SubSecTimeOriginal:112,SubSecTimeDigitized:113,XPTitle:114,XPComment:115,XPAuthor:116,XPKeywords:117,XPSubject:118,FlashPixVersion:119,ColorSpace:120,ExifImageWidth:121,ExifImageLength:122,RelatedSoundFile:123,InteroperabilityOffset:124,FlashEnergy:125,SpatialFrequencyResponse:126,FocalPlaneXResolution:127,FocalPlaneYResolution:128,FocalPlaneResolutionUnit:129,SubjectLocation:130,ExposureIndex:131,SensingMethod:132,FileSource:133,SceneType:134,CVAPattern:135,CustomRendered:136,ExposureMode:137,WhiteBalance:138,DigitalZoomRatio:139,FocalLengthIn35mmFilm:140,SceneCaptureType:141,GainControl:142,Contrast:143,Saturation:144,Sharpness:145,DeviceSettingDescription:146,SubjectDistanceRange:147,ImageUniqueID:148,CameraOwnerName:149,BodySerialNumber:150,LensSpecification:151,LensMake:152,LensModel:153,LensSerialNumber:154,Gamma:155,PrintIM:156,Padding:157,OffsetSchema:158,OwnerName:159,SerialNumber:160,InteropIndex:161,InteropVersion:162,RelatedImageFileFormat:163,RelatedImageWidth:164,RelatedImageLength:165,GPSVersionID:166,GPSLatitudeRef:167,GPSLatitude:168,GPSLongitudeRef:169,GPSLongitude:170,GPSAltitudeRef:171,GPSAltitude:172,GPSTimeStamp:173,GPSSatellites:174,GPSStatus:175,GPSMeasureMode:176,GPSDOP:177,GPSSpeedRef:178,GPSSpeed:179,GPSTrackRef:180,GPSTrack:181,GPSImgDirectionRef:182,GPSImgDirection:183,GPSMapDatum:184,GPSDestLatitudeRef:185,GPSDestLatitude:186,GPSDestLongitudeRef:187,GPSDestLongitude:188,GPSDestBearingRef:189,GPSDestBearing:190,GPSDestDistanceRef:191,GPSDestDistance:192,GPSProcessingMethod:193,GPSAreaInformation:194,GPSDate:195,GPSDifferential:196}
D.GU=new B.ac(D.k6s,[11,254,255,256,257,257,258,259,262,263,264,265,266,269,270,271,272,273,274,277,278,279,280,281,282,283,284,285,286,287,290,291,292,293,296,297,300,301,305,306,315,316,317,318,319,320,321,322,323,324,325,326,327,328,332,333,334,336,337,338,339,340,341,342,343,512,513,514,529,530,531,532,700,18246,33421,33422,33423,33432,33434,33437,33723,34665,34675,34850,34852,34853,34855,34856,34864,34866,36864,36867,36868,36880,36881,36882,37121,37122,37377,37378,37379,37380,37381,37382,37383,37384,37385,37386,37396,37500,37510,37520,37521,37522,40091,40092,40093,40094,40095,40960,40961,40962,40963,40964,40965,41483,41484,41486,41487,41488,41492,41493,41495,41728,41729,41730,41985,41986,41987,41988,41989,41990,41991,41992,41993,41994,41995,41996,42016,42032,42033,42034,42035,42036,42037,42240,50341,59932,59933,65e3,65001,1,2,4096,4097,4098,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],B.a8("ac<i,j>"))
D.kja=new A.hZ(0,"courier")
D.kjb=new A.hZ(1,"courierBold")
D.kjg=new A.hZ(2,"courierBoldOblique")
D.kjh=new A.hZ(3,"courierOblique")
D.Nk=new A.hZ(4,"helvetica")
D.Nl=new A.hZ(5,"helveticaBold")
D.Nm=new A.hZ(6,"helveticaBoldOblique")
D.Nn=new A.hZ(7,"helveticaOblique")
D.kji=new A.hZ(8,"times")
D.kjj=new A.hZ(9,"timesBold")
D.kjc=new A.hZ(10,"timesBoldItalic")
D.kjd=new A.hZ(11,"timesItalic")
D.kje=new A.hZ(12,"symbol")
D.kjf=new A.hZ(13,"zapfDingbats")
D.k46=new B.by([D.kja,"Courier",D.kjb,"Courier-Bold",D.kjg,"Courier-BoldOblique",D.kjh,"Courier-Oblique",D.Nk,"Helvetica",D.Nl,"Helvetica-Bold",D.Nm,"Helvetica-BoldOblique",D.Nn,"Helvetica-Oblique",D.kji,"Times-Roman",D.kjj,"Times-Bold",D.kjc,"Times-BoldItalic",D.kjd,"Times-Italic",D.kje,"Symbol",D.kjf,"ZapfDingbats"],B.a8("by<hZ,i>"))
D.Hi=new B.by([D.h5,1,D.h6,3,D.h9,15,D.cl,255,D.iP,65535,D.iQ,4294967295,D.iR,127,D.iS,32767,D.iT,2147483647,D.ha,1,D.h7,1,D.h8,1],y.U)
D.k5X=new B.by([D.h5,1,D.h6,1,D.h9,1,D.cl,1,D.iP,2,D.iQ,4,D.iR,1,D.iS,2,D.iT,4,D.ha,2,D.h7,4,D.h8,8],y.U)
D.k6H=new B.f(0,-4)
D.k6O=new B.f(4.5,-4.5)
D.k6V=new B.f(-4.5,4.5)
D.k6Y=new B.f(-4.5,-4.5)
D.k75=new B.f(4.5,4.5)
D.k7U=new A.Jg(0,"natural")
D.k7V=new A.Jg(1,"landscape")
D.k7W=new A.Jg(2,"portrait")
D.mE=new A.a0M(1,"inUse")
D.HH=new A.ayB(0,"topLeft")
D.HI=new A.dU("/DeviceRGB")
D.k8a=new A.dU("/Page")
D.k8b=new A.dU("/ASCII85Decode")
D.k8c=new A.dU("/FlateDecode")
D.k8e=new A.dU("/Pages")
D.k8f=new A.dU("/DeviceGray")
D.k8g=new A.dU("/Group")
D.k8h=new A.dU("/XRef")
D.k8j=new A.dU("/Catalog")
D.k8m=new A.dU("/Transparency")
D.k8n=new A.fv(0)
D.HJ=new A.fv(8)
D.k8o=new A.Jq(595.275590551181,841.8897637795275,56.69291338582677,56.69291338582677,56.69291338582677,56.69291338582677)
D.k8p=new A.ayC(0,"none")
D.koH=new A.ayD(0,"none")
D.HL=new A.ayH(1,"pdf_1_5")
D.k8q=new A.a0S(null,null,!1,D.HL)
D.k8r=new A.ayF(0,"binary")
D.k8s=new A.ayG(0,"fill")
D.k89=new A.a0M(0,"free")
D.k8t=new A.kZ(0,D.k89,0,65535)
D.LE=new B.J(null,null)
D.M9=new B.d4([D.ha,D.h7,D.h8],B.a8("d4<i6>"))
D.kdm=new B.M(640,905)
D.kei=new A.aHD(0,"solid")
D.kel=new A.a3E(0)
D.nv=new A.D3(0,"none")
D.kmQ=new A.D3(1,"partial")
D.kmR=new A.D3(2,"full")
D.jN=new A.D3(3,"finish")
D.koh=new A.b_A(null)})();(function staticFields(){$.n0=B.c3()
$.bhJ=null
$.fQ=null
$.bbs=B.c3()
$.b5D=B.p(B.a8("o"),y.N)})();(function lazyInitializers(){var x=a.lazyFinal,w=a.lazy
x($,"bIs","b8G",()=>B.IS(D.aaK))
x($,"bIr","b3A",()=>B.IS(D.czy))
x($,"bIq","blj",()=>B.IS(D.akJ))
x($,"bIp","b8F",()=>B.IS(D.i_E))
x($,"bIm","b8E",()=>B.IS(D.bEn))
x($,"bIt","b8H",()=>B.IS(D.coy))
x($,"bIo","bli",()=>B.a08(D.ajj))
x($,"bIn","blh",()=>B.a08(D.bhK))
x($,"bIG","b3C",()=>B.a08(D.d3t))
x($,"bIE","b8J",()=>B.a08(D.d4z))
x($,"bIF","blq",()=>A.b6Q($.b3C(),$.b8G(),257,286,15))
x($,"bID","blp",()=>A.b6Q($.b8J(),$.b3A(),0,30,15))
x($,"bIC","blo",()=>A.b6Q(null,$.blj(),0,19,7))
x($,"bL5","b9f",()=>{var v=null,u="ISOSpeed"
return B.ap([11,A.a7("ProcessingSoftware",D.aZ,v),254,A.a7("SubfileType",D.cm,1),255,A.a7("OldSubfileType",D.cm,1),256,A.a7("ImageWidth",D.cm,1),257,A.a7("ImageLength",D.cm,1),258,A.a7("BitsPerSample",D.az,1),259,A.a7("Compression",D.az,1),262,A.a7("PhotometricInterpretation",D.az,1),263,A.a7("Thresholding",D.az,1),264,A.a7("CellWidth",D.az,1),265,A.a7("CellLength",D.az,1),266,A.a7("FillOrder",D.az,1),269,A.a7("DocumentName",D.aZ,v),270,A.a7("ImageDescription",D.aZ,v),271,A.a7("Make",D.aZ,v),272,A.a7("Model",D.aZ,v),273,A.a7("StripOffsets",D.cm,v),274,A.a7("Orientation",D.az,1),277,A.a7("SamplesPerPixel",D.az,1),278,A.a7("RowsPerStrip",D.cm,1),279,A.a7("StripByteCounts",D.cm,1),280,A.a7("MinSampleValue",D.az,1),281,A.a7("MaxSampleValue",D.az,1),282,A.a7("XResolution",D.de,1),283,A.a7("YResolution",D.de,1),284,A.a7("PlanarConfiguration",D.az,1),285,A.a7("PageName",D.aZ,v),286,A.a7("XPosition",D.de,1),287,A.a7("YPosition",D.de,1),290,A.a7("GrayResponseUnit",D.az,1),291,A.a7("GrayResponseCurve",D.z,v),292,A.a7("T4Options",D.z,v),293,A.a7("T6Options",D.z,v),296,A.a7("ResolutionUnit",D.az,1),297,A.a7("PageNumber",D.az,2),300,A.a7("ColorResponseUnit",D.z,v),301,A.a7("TransferFunction",D.az,768),305,A.a7("Software",D.aZ,v),306,A.a7("DateTime",D.aZ,v),315,A.a7("Artist",D.aZ,v),316,A.a7("HostComputer",D.aZ,v),317,A.a7("Predictor",D.az,1),318,A.a7("WhitePoint",D.de,2),319,A.a7("PrimaryChromaticities",D.de,6),320,A.a7("ColorMap",D.az,v),321,A.a7("HalftoneHints",D.az,2),322,A.a7("TileWidth",D.cm,1),323,A.a7("TileLength",D.cm,1),324,A.a7("TileOffsets",D.cm,v),325,A.a7("TileByteCounts",D.cm,v),326,A.a7("BadFaxLines",D.z,v),327,A.a7("CleanFaxData",D.z,v),328,A.a7("ConsecutiveBadFaxLines",D.z,v),332,A.a7("InkSet",D.z,v),333,A.a7("InkNames",D.z,v),334,A.a7("NumberofInks",D.z,v),336,A.a7("DotRange",D.z,v),337,A.a7("TargetPrinter",D.aZ,v),338,A.a7("ExtraSamples",D.az,v),339,A.a7("SampleFormat",D.az,1),340,A.a7("SMinSampleValue",D.z,v),341,A.a7("SMaxSampleValue",D.z,v),342,A.a7("TransferRange",D.z,v),343,A.a7("ClipPath",D.z,v),512,A.a7("JPEGProc",D.z,v),513,A.a7("JPEGInterchangeFormat",D.z,v),514,A.a7("JPEGInterchangeFormatLength",D.z,v),529,A.a7("YCbCrCoefficients",D.de,3),530,A.a7("YCbCrSubSampling",D.az,1),531,A.a7("YCbCrPositioning",D.az,1),532,A.a7("ReferenceBlackWhite",D.de,6),700,A.a7("ApplicationNotes",D.az,1),18246,A.a7("Rating",D.az,1),33421,A.a7("CFARepeatPatternDim",D.z,v),33422,A.a7("CFAPattern",D.z,v),33423,A.a7("BatteryLevel",D.z,v),33432,A.a7("Copyright",D.aZ,v),33434,A.a7("ExposureTime",D.de,1),33437,A.a7("FNumber",D.de,v),33723,A.a7("IPTC-NAA",D.cm,1),34665,A.a7("ExifOffset",D.z,v),34675,A.a7("InterColorProfile",D.z,v),34850,A.a7("ExposureProgram",D.az,1),34852,A.a7("SpectralSensitivity",D.aZ,v),34853,A.a7("GPSOffset",D.z,v),34855,A.a7(u,D.cm,1),34856,A.a7("OECF",D.z,v),34864,A.a7("SensitivityType",D.az,1),34866,A.a7("RecommendedExposureIndex",D.cm,1),34867,A.a7(u,D.cm,1),36864,A.a7("ExifVersion",D.le,v),36867,A.a7("DateTimeOriginal",D.aZ,v),36868,A.a7("DateTimeDigitized",D.aZ,v),36880,A.a7("OffsetTime",D.aZ,v),36881,A.a7("OffsetTimeOriginal",D.aZ,v),36882,A.a7("OffsetTimeDigitized",D.aZ,v),37121,A.a7("ComponentsConfiguration",D.le,v),37122,A.a7("CompressedBitsPerPixel",D.z,v),37377,A.a7("ShutterSpeedValue",D.z,v),37378,A.a7("ApertureValue",D.z,v),37379,A.a7("BrightnessValue",D.z,v),37380,A.a7("ExposureBiasValue",D.z,v),37381,A.a7("MaxApertureValue",D.z,v),37382,A.a7("SubjectDistance",D.z,v),37383,A.a7("MeteringMode",D.z,v),37384,A.a7("LightSource",D.z,v),37385,A.a7("Flash",D.z,v),37386,A.a7("FocalLength",D.z,v),37396,A.a7("SubjectArea",D.z,v),37500,A.a7("MakerNote",D.le,v),37510,A.a7("UserComment",D.le,v),37520,A.a7("SubSecTime",D.z,v),37521,A.a7("SubSecTimeOriginal",D.z,v),37522,A.a7("SubSecTimeDigitized",D.z,v),40091,A.a7("XPTitle",D.z,v),40092,A.a7("XPComment",D.z,v),40093,A.a7("XPAuthor",D.z,v),40094,A.a7("XPKeywords",D.z,v),40095,A.a7("XPSubject",D.z,v),40960,A.a7("FlashPixVersion",D.z,v),40961,A.a7("ColorSpace",D.az,1),40962,A.a7("ExifImageWidth",D.az,1),40963,A.a7("ExifImageLength",D.az,1),40964,A.a7("RelatedSoundFile",D.z,v),40965,A.a7("InteroperabilityOffset",D.z,v),41483,A.a7("FlashEnergy",D.z,v),41484,A.a7("SpatialFrequencyResponse",D.z,v),41486,A.a7("FocalPlaneXResolution",D.z,v),41487,A.a7("FocalPlaneYResolution",D.z,v),41488,A.a7("FocalPlaneResolutionUnit",D.z,v),41492,A.a7("SubjectLocation",D.z,v),41493,A.a7("ExposureIndex",D.z,v),41495,A.a7("SensingMethod",D.z,v),41728,A.a7("FileSource",D.z,v),41729,A.a7("SceneType",D.z,v),41730,A.a7("CVAPattern",D.z,v),41985,A.a7("CustomRendered",D.z,v),41986,A.a7("ExposureMode",D.z,v),41987,A.a7("WhiteBalance",D.z,v),41988,A.a7("DigitalZoomRatio",D.z,v),41989,A.a7("FocalLengthIn35mmFilm",D.z,v),41990,A.a7("SceneCaptureType",D.z,v),41991,A.a7("GainControl",D.z,v),41992,A.a7("Contrast",D.z,v),41993,A.a7("Saturation",D.z,v),41994,A.a7("Sharpness",D.z,v),41995,A.a7("DeviceSettingDescription",D.z,v),41996,A.a7("SubjectDistanceRange",D.z,v),42016,A.a7("ImageUniqueID",D.z,v),42032,A.a7("CameraOwnerName",D.aZ,v),42033,A.a7("BodySerialNumber",D.aZ,v),42034,A.a7("LensSpecification",D.z,v),42035,A.a7("LensMake",D.aZ,v),42036,A.a7("LensModel",D.aZ,v),42037,A.a7("LensSerialNumber",D.aZ,v),42240,A.a7("Gamma",D.de,1),50341,A.a7("PrintIM",D.z,v),59932,A.a7("Padding",D.z,v),59933,A.a7("OffsetSchema",D.z,v),65e3,A.a7("OwnerName",D.aZ,v),65001,A.a7("SerialNumber",D.aZ,v)],y.S,B.a8("Xf"))})
x($,"bJ_","b8M",()=>B.awX(1))
x($,"bJ0","blG",()=>A.bvF(C.fg.gaF($.b8M())))
x($,"bH6","b8t",()=>B.b_(4096,null,!1,B.a8("i?")))
w($,"bL1","bmP",()=>D.Qj.gaMD())})()};
(a=>{a["z4X3kEdeO3xFRmkPS//JRDoWUq8="]=a.current})($__dart_deferred_initializers__);