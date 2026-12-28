((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
aiy(){throw B.k(B.bU("Cannot change an unmodifiable set"))},
aix:function aix(){},
Ep:function Ep(d,e){this.a=d
this.$ti=e},
Td:function Td(){},
a2J:function a2J(d,e){this.a=d
this.b=e},
bKA(d){var x,w,v=B.a([],y.s)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.u)(d),++w)v.push(d[w].k(0))
return v},
a5F(d){var x=0,w=B.A(y.H)
var $async$a5F=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:x=2
return B.v(C.bP.e6("SystemChrome.setPreferredOrientations",A.bKA(d),y.H),$async$a5F)
case 2:return B.y(null,w)}})
return B.z($async$a5F,w)},
rT:function rT(d,e){this.a=d
this.b=e},
bl8(d,e,f,g){return new A.JI(d,e,f,g,null)},
av8(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.a4(0,e)
w=f.a4(0,e)
return e.Z(0,w.nj(B.N(x.Be(w)/t,0,1)))},
bAV(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.a4(0,q),o=e.b,n=o.a4(0,q),m=e.d,l=m.a4(0,q),k=p.Be(n),j=n.Be(n),i=p.Be(l),h=l.Be(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[A.av8(d,q,o),A.av8(d,o,x),A.av8(d,x,m),A.av8(d,m,q)]
v=B.ce()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bN()},
boa(){var x=B.dO()
return new A.a6c(x,$.aK())},
bqj(d,e,f){return Math.log(f/d)/Math.log(e/100)},
br3(d,e){var x,w,v,u,t,s,r=new B.bM(new Float64Array(16))
r.cd(d)
r.iG(r)
x=e.a
w=e.b
v=new B.cg(new Float64Array(3))
v.eV(x,w,0)
v=r.k9(v)
u=e.c
t=new B.cg(new Float64Array(3))
t.eV(u,w,0)
t=r.k9(t)
w=e.d
s=new B.cg(new Float64Array(3))
s.eV(u,w,0)
s=r.k9(s)
u=new B.cg(new Float64Array(3))
u.eV(x,w,0)
u=r.k9(u)
x=new B.cg(new Float64Array(3))
x.cd(v)
w=new B.cg(new Float64Array(3))
w.cd(t)
v=new B.cg(new Float64Array(3))
v.cd(s)
t=new B.cg(new Float64Array(3))
t.cd(u)
return new A.LS(x,w,v,t)},
bqb(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.k,w=0;w<4;++w){v=r[w]
u=A.bAV(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new B.i(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new B.i(x.a,t)}return A.bgh(x)},
bgh(d){return new B.i(B.Gg(C.c.ar(d.a,9)),B.Gg(C.c.ar(d.b,9)))},
bJ3(d,e){if(d.j(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.aT:C.a4},
JI:function JI(d,e,f,g,h){var _=this
_.w=d
_.at=e
_.ax=f
_.cy=g
_.a=h},
Qs:function Qs(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.em$=f
_.bR$=g
_.c=_.a=null},
aUc:function aUc(){},
acI:function acI(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
a6c:function a6c(d,e){var _=this
_.a=d
_.S$=0
_.ao$=e
_.bS$=_.c1$=0},
F0:function F0(d,e){this.a=d
this.b=e},
a2G:function a2G(d,e){this.a=d
this.b=e},
TX:function TX(){},
bCl(){return new A.tE(null)},
br6(d,e){var x,w,v
if(d){x=B.a([],y.p)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.u)(e),++v)x.push(new B.dd(1,C.aS,e[v],null))
x=B.b1(x,C.o,C.h,C.i,8)}else x=B.aB(e,C.aq,C.h,C.i,8)
return x},
l2:function l2(d,e){this.a=d
this.b=e},
m4:function m4(d,e){this.a=d
this.b=e},
tE:function tE(d){this.a=d},
R6:function R6(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=0
_.w=!1
_.c=_.a=null},
aWu:function aWu(d,e){this.a=d
this.b=e},
aWs:function aWs(d,e){this.a=d
this.b=e},
aWt:function aWt(d,e){this.a=d
this.b=e},
aWB:function aWB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aWy:function aWy(d){this.a=d},
aWv:function aWv(d,e){this.a=d
this.b=e},
aWw:function aWw(){},
aWx:function aWx(d){this.a=d},
aWz:function aWz(d){this.a=d},
aWA:function aWA(d,e){this.a=d
this.b=e},
QS:function QS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agp:function agp(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b1j:function b1j(d,e){this.a=d
this.b=e},
b1i:function b1i(d,e){this.a=d
this.b=e},
aiG:function aiG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b53:function b53(d){this.a=d},
b52:function b52(d,e){this.a=d
this.b=e},
OT:function OT(d,e,f){this.c=d
this.d=e
this.a=f},
OU:function OU(d){this.d=d
this.c=this.a=null},
TA:function TA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
TB:function TB(d){this.d=d
this.c=this.a=null},
EE:function EE(d,e){this.c=d
this.a=e},
a9t:function a9t(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bO8(d,e,f,g){var x=isFinite(f)?f:0,w=d?-x:x
if(w>300)return!0
if(w<-300)return!1
return e>g},
lv:function lv(d,e){this.a=d
this.b=e},
a2C:function a2C(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.Q=$
_.at=_.as=0
_.ax=o
_.ay=!0
_.ch=!1
_.CW=p
_.cy=_.cx=!1
_.db=1
_.dx=null
_.fx=_.fr=_.dy=0
_.fy=null
_.k2=_.k1=_.id=_.go=!1
_.k3=0
_.k4=!1},
aAH:function aAH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAG:function aAG(d,e){this.a=d
this.b=e},
abc:function abc(d){this.a=d},
CB:function CB(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
Ld:function Ld(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
bCh(b2,b3,b4,b5,b6,b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=C.c.a0(b5,0,1),f=b6.a,e=b6.b,d=e>0?e:1,a0=b2?f/2:0,a1=b2?f/2:f,a2=!b3,a3=a2?a1*(1-g):f-a1*g,a4=a2?a1*(1-g):a1*g,a5=Math.sin(Math.pow(g,0.82)*3.141592653589793),a6=((e<=0||!isFinite(b7.b)?0.5:C.c.a0(b7.b/e,0,1))-0.5)*0.24*a5,a7=A.bLG(a4,d,a1,b3?C.c.a0(a3-a0,0,1/0):C.c.a0(a1-a3,0,1/0)),a8=a2?-a6:a6,a9=g<=0||g>=1?0:C.c.a0(a8,-a7,a7),b0=B.dO(),b1=e/2
b0.eI(B.lq(a3,b1,0))
b0.xY(-a9)
x=-e
b0.eI(B.lq(-a3,x/2,0))
w=B.bQ(b0,new B.i(a3,b1))
v=B.bQ(b0,new B.i(a3+1,b1)).a4(0,w)
u=v.gdi()
v=!isFinite(u)||u<=1e-9?C.dg:v.eU(0,u)
t=B.bQ(b0,new B.i(a3,x))
s=e*2
r=B.bQ(b0,new B.i(a3,s))
q=g*3.141592653589793
p=Math.sin(q)
o=a4*(1-0.3*Math.sin(q))
if(a2){n=a3+o
m=a3}else{m=a3-o
n=m}l=B.bQ(b0,new B.i(n,x))
k=B.bQ(b0,new B.i(n,s))
j=Math.sin(q)
i=a2?-1:1
h=j*a1*0.04*i
return new A.a2z(g,!0,b7,b6,b2,b3,a0,a3,a9,v,b0,t,r,p,o,a2,m,n,l,k,j,h,B.bQ(b0,new B.i(a3-h,b1)),B.bQ(b0,new B.i(n-h,b1)))},
bLG(d,e,f,g){var x,w,v=(e>0?e:1)/2
if(v<=0)return 0
x=new A.bae(Math.max(36,14)+3+Math.abs(f)*0.04,v)
w=x.$1(d)
x=x.$1(g)
return Math.min(0.12,Math.max(0,Math.min(B.iR(w),B.iR(x))))},
a2z:function a2z(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2){var _=this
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
_.cy=w
_.db=x
_.dx=a0
_.dy=a1
_.fr=a2},
bae:function bae(d,e){this.a=d
this.b=e},
a2A:function a2A(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=o
_.at=p
_.ax=q
_.ay=r
_.ch=s
_.CW=t
_.cx=u
_.dy=v
_.fr=w
_.fx=x
_.fy=a0
_.go=a1
_.id=a2
_.k1=a3
_.a=a4},
aAF:function aAF(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
oV(d,e,f){return new B.i(C.c.aE((d.a+e.a*f)*2)/2,C.c.aE((d.b+e.b*f)*2)/2)},
bgn(d,e,f){var x,w,v,u=e.y,t=A.oV(e.Q,u,f)
d.aj(new B.c_(t.a,t.b))
x=e.as
if(e.db>0.001){w=A.oV(e.dy,u,f)
v=A.oV(x,u,f)
d.aj(new B.mN(w.a,w.b,v.a,v.b))}else{v=A.oV(x,u,f)
d.aj(new B.c_(v.a,v.b))}},
brk(d,e){var x=new B.bA($.a0().r,C.K,null,null,B.a([],y.v))
x.aj(new B.e1(0,0))
A.bgn(x,e,1.5)
x.aj(new B.c_(0,d.b))
x.aj(new B.iv())
return x},
brj(d,e){var x=new B.bA($.a0().r,C.K,null,null,B.a([],y.v)),w=d.a
x.aj(new B.e1(w,0))
A.bgn(x,e,-1.5)
x.aj(new B.c_(w,d.b))
x.aj(new B.iv())
return x},
bgF(d,e){var x
if(e<=0)return 0
x=C.c.a0((d+e)/(e*3),0,1)
return 2*(1-x)*x},
brJ(d,e){var x
if(d.db<=0.001)return d.w
x=d.d.b
if(x<=0)return d.w
return d.w-d.dx*A.bgF(e,x)},
bM8(d,e){var x
if(d.db<=0.001)return d.CW
x=d.d.b
if(x<=0)return d.CW
return d.CW-d.dx*A.bgF(e,x)},
bgp(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=C.c.a0(f,0,1/0),g=d.d.b
if(h<=0||g<=0)return new B.bA($.a0().r,C.K,i,i,B.a([],y.v))
x=-g
w=g*2
v=e?d.w:d.CW
if(e)u=d.ay?1:-1
else u=d.ay?-1:1
t=u*h
s=new A.ba2(e,d)
r=new A.ba1(v,d,g/2)
q=s.$2(0,x)
p=new B.bA($.a0().r,C.K,i,i,B.a([],y.v))
p.aj(new B.e1(q.a,q.b))
o=d.db>0.001
if(o){n=r.$1(0)
m=s.$2(0,w)
p.aj(new B.mN(n.a,n.b,m.a,m.b))}else{m=s.$2(0,w)
p.aj(new B.c_(m.a,m.b))}l=s.$2(t,w)
p.aj(new B.c_(l.a,l.b))
if(o){k=r.$1(t)
j=s.$2(t,x)
p.aj(new B.mN(k.a,k.b,j.a,j.b))}else{j=s.$2(t,x)
p.aj(new B.c_(j.a,j.b))}p.aj(new B.iv())
return p},
bpZ(d,e,f,g){var x=e.ay?1:-1,w=x*d,v=-x*g
v=B.a([new B.r8(0,w),new B.r8(f*0.32,w*0.35),new B.r8(f,0),new B.r8(f*0.45,v*0.18),new B.r8(f*0.12,v*0.55),new B.r8(0,v)],y.C)
C.b.eb(v,new A.b5V())
return v},
bLp(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=Math.max(g,0),l=C.c.a0(e,0,1/0),k=C.c.a0(f,0,1/0),j=d.d.b
if(m===0||j<=0||l+k<=0)return new Float32Array(0)
x=A.bpZ(l,d,1,k)
w=m+1
v=new Float32Array(w*6*2)
u=-j
t=j*3
for(s=0;s<w;++s){r=u+t*(s/m)
q=A.brJ(d,r)
p=s*6
for(o=0;o<6;++o){n=(p+o)*2
v[n]=q+x[o].b
v[n+1]=r}}return v},
bLo(d,e,f,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=Math.max(a2,0),j=C.c.a0(f,0,1/0),i=C.c.a0(a1,0,1/0),h=C.c.a0(a0,0,1),g=A.bLp(d,j,i,k)
if(g.length===0||h<=0){x=new Float32Array(0)
w=new Int32Array(0)
$.a0()
return B.We(C.kc,x,w,null,null)}v=A.bpZ(j,d,h,i)
u=k+1
t=new Int32Array(u*6)
for(s=0;s<u;++s){r=s*6
for(q=0;q<6;++q)t[r+q]=e.bf(v[q].a).M()}p=new Uint16Array(k*5*6)
for(o=0,s=0;s<k;){n=s*6;++s
m=s*6
for(q=0;q<5;++q){l=o+1
x=n+q
p[o]=x
o=l+1
w=m+q
p[l]=w
l=o+1;++x
p[o]=x
o=l+1
p[l]=x
l=o+1
p[o]=w
o=l+1
p[l]=w+1}}$.a0()
return B.We(C.kc,g,t,p,null)},
bLq(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=d.d.b
if(h<=0||e<=0)return new B.bA($.a0().r,C.K,i,i,B.a([],y.v))
x=-h
w=h*2
v=d.ay?1:-1
u=-v*1.5
t=v*e
s=new A.ba4(d)
r=new A.ba3(d,h/2)
q=s.$2(t,x)
p=new B.bA($.a0().r,C.K,i,i,B.a([],y.v))
p.aj(new B.e1(q.a,q.b))
o=d.db>0.001
if(o){n=r.$1(t)
m=s.$2(t,w)
p.aj(new B.mN(n.a,n.b,m.a,m.b))}else{m=s.$2(t,w)
p.aj(new B.c_(m.a,m.b))}l=s.$2(u,w)
p.aj(new B.c_(l.a,l.b))
if(o){k=r.$1(u)
j=s.$2(u,x)
p.aj(new B.mN(k.a,k.b,j.a,j.b))}else{j=s.$2(u,x)
p.aj(new B.c_(j.a,j.b))}p.aj(new B.iv())
return p},
bri(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=d.ay
if(k?d.ax<=0.5:d.ch>=d.w-0.5)return new B.bA($.a0().r,C.K,l,l,B.a([],y.v))
x=A.oV(d.cx,C.dg,0)
w=A.oV(d.cy,C.dg,0)
v=new B.bA($.a0().r,C.K,l,l,B.a([],y.v))
u=x.a
t=x.b
if(!k){v.aj(new B.e1(u,t))
A.bgn(v,d,1.5)
v.aj(new B.c_(w.a,w.b))
if(d.db>0.001){s=A.oV(d.fr,C.dg,0)
v.aj(new B.mN(s.a,s.b,u,t))}}else{k=d.y
r=A.oV(d.Q,k,-1.5)
q=A.oV(d.as,k,-1.5)
p=r.a
o=r.b
v.aj(new B.e1(p,o))
v.aj(new B.c_(u,t))
u=d.db>0.001
t=w.a
n=w.b
if(u){m=A.oV(d.fr,C.dg,0)
v.aj(new B.mN(m.a,m.b,t,n))}else v.aj(new B.c_(t,n))
v.aj(new B.c_(q.a,q.b))
if(u){s=A.oV(d.dy,k,-1.5)
v.aj(new B.mN(s.a,s.b,p,o))}}v.aj(new B.iv())
return v},
bOf(d){var x,w,v
if(!d.e)return 0
x=d.d.a/2*0.18
if(x<=0)return 0
w=Math.abs(d.w-d.r)
if(w>=x)return 0
v=C.c.a0(w/x,0,1)
return 1-v*v*(3-2*v)},
bLn(d){var x,w=new B.bA($.a0().r,C.K,null,null,B.a([],y.v)),v=d.d
w.aj(new B.fM(new B.w(0,0,0+v.a,0+v.b)))
x=A.bri(d)
if(B.oS(x.geW().a.getBounds()).gY(0))return w
return A.bzO(D.kb4,w,x)},
ba2:function ba2(d,e){this.a=d
this.b=e},
ba1:function ba1(d,e,f){this.a=d
this.b=e
this.c=f},
b5V:function b5V(){},
ba4:function ba4(d){this.a=d},
ba3:function ba3(d,e){this.a=d
this.b=e},
bmR(d,e){var x,w=new A.aCN()
if(!w.$1(e))return!1
if(!w.$1(d))return!0
x=e.a/e.b/(d.a/d.b)
return(x>=1?x:1/x)-1>0.1},
aCx:function aCx(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=_.r=0
_.x=null
_.y=!1
_.z=j
_.Q=0
_.as=k
_.at=l
_.ax=!1
_.ay=0
_.cx=_.CW=_.ch=null
_.cy=0
_.db=!1
_.dx=!0
_.dy=1
_.fr=m},
aCG:function aCG(d,e){this.a=d
this.b=e},
aCH:function aCH(d,e){this.a=d
this.b=e},
aCI:function aCI(d,e,f){this.a=d
this.b=e
this.c=f},
aCJ:function aCJ(d){this.a=d},
aCK:function aCK(d){this.a=d},
aCL:function aCL(d){this.a=d},
aCM:function aCM(d){this.a=d},
aCN:function aCN(){},
aCE:function aCE(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCF:function aCF(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aCD:function aCD(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCy:function aCy(d){this.a=d},
aCC:function aCC(d,e){this.a=d
this.b=e},
aCB:function aCB(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCA:function aCA(d,e){this.a=d
this.b=e},
aCz:function aCz(d,e){this.a=d
this.b=e},
arC:function arC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ws:function ws(d,e){this.a=d
this.b=e},
Jg:function Jg(d,e){this.b=d
this.c=e},
a__:function a__(d,e,f){this.c=d
this.a=e
this.b=f},
bmf(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9){return new A.Lb(b8,!1,a7,b4,b5,a5,a6,b9,u,w,a0,x,v,g,b2,!0,!0,!0,a3,a1,a2,n,b6,h,e,f,d,!1,s,b1,m,!0,!0,!0,p,!1,b0,l,j,k,i)},
bCf(d){var x=d.a
if(x<=0)return C.lf
if(x>1e7)return D.UP
return d},
bCg(d){return null},
lu(d,e,f,g){return C.c.a0(isFinite(d)?d:g,e,f)},
Lf:function Lf(d,e){this.a=d
this.b=e},
a2B:function a2B(d,e){this.a=d
this.b=e},
AY:function AY(d,e){this.a=d
this.b=e},
Le:function Le(d,e){this.a=d
this.b=e},
Lb:function Lb(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9){var _=this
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
_.cy=w
_.db=x
_.dx=a0
_.dy=a1
_.fr=a2
_.fx=a3
_.fy=a4
_.go=a5
_.id=a6
_.k1=a7
_.k2=a8
_.k3=a9
_.k4=b0
_.ok=b1
_.p1=b2
_.p2=b3
_.p3=b4
_.p4=b5
_.R8=b6
_.RG=b7
_.rx=b8
_.ry=b9},
bes(d){var x
switch(d.a){case 4:x=0
break
case 0:x=1
break
case 1:x=2
break
case 2:x=3
break
case 3:x=4
break
default:x=null}return x},
bmo(d){var x
switch(d.a){case 4:x=D.kaU
break
case 0:x=D.kaY
break
case 1:x=D.kaW
break
case 2:x=D.kaX
break
case 3:x=D.kaV
break
default:x=null}return x},
Ln:function Ln(d,e){this.a=d
this.b=e},
xf:function xf(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=g},
bLx(d,e){var x,w,v=e.a
v=isFinite(v)&&v>0?v:0
x=e.b
x=isFinite(x)&&x>0?x:0
w=new A.ba8()
return new B.i(w.$2(d.a,v),w.$2(d.b,x))},
ba8:function ba8(){},
CC:function CC(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q
_.ch=r
_.CW=s
_.cx=t
_.cy=u
_.db=v
_.dx=w
_.dy=x
_.fr=a0
_.fx=a1
_.fy=a2
_.go=a3
_.id=a4
_.k2=a5
_.a=a6},
pZ:function pZ(d,e,f){this.c=d
this.d=e
this.a=f},
aAE:function aAE(){this.a=null},
Lg:function Lg(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.e=e
_.f=f
_.r=g
_.w=h
_.y=i
_.ax=j
_.a=k},
Lh:function Lh(d,e,f,g){var _=this
_.e=_.d=$
_.f=d
_.r=null
_.Q=_.z=_.y=_.x=_.w=!1
_.as=null
_.at=e
_.ax=null
_.ch=_.ay=!1
_.CW=$
_.db=_.cy=_.cx=null
_.dx=0
_.dy=!1
_.em$=f
_.bR$=g
_.c=_.a=null},
aB2:function aB2(d){this.a=d},
aB1:function aB1(){},
aB3:function aB3(d){this.a=d},
aAS:function aAS(d){this.a=d},
aAP:function aAP(d){this.a=d},
aAQ:function aAQ(d){this.a=d},
aAJ:function aAJ(){},
aAK:function aAK(d){this.a=d},
aAI:function aAI(){},
aAL:function aAL(){},
aAR:function aAR(d){this.a=d},
aAM:function aAM(){},
aAN:function aAN(d,e){this.a=d
this.b=e},
aAO:function aAO(d,e){this.a=d
this.b=e},
aB0:function aB0(d,e){this.a=d
this.b=e},
aAZ:function aAZ(d){this.a=d},
aB_:function aB_(d){this.a=d},
aAT:function aAT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAW:function aAW(d){this.a=d},
aAV:function aAV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAU:function aAU(){},
aAX:function aAX(d){this.a=d},
aAY:function aAY(d){this.a=d},
ad1:function ad1(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aV4:function aV4(d){this.a=d},
SO:function SO(d,e){this.a=d
this.b=e},
R4:function R4(){},
ao3:function ao3(d){var _=this
_.a=0
_.b=0.45
_.c=d
_.d=!1
_.f=_.e=0},
tH:function tH(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=0},
bmn(d){var x
switch(d.a){case 0:x=D.kb1
break
case 1:x=D.kaZ
break
case 2:x=D.kb2
break
case 3:x=D.kb0
break
case 4:x=D.kb_
break
default:x=null}return x},
tG:function tG(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.r=h
_.w=i
_.x=j
_.z=k
_.Q=l
_.ax=m
_.ay=n
_.ch=o
_.CW=p},
bCo(d){var x,w,v,u=new B.aeL()
u.a04(d)
x=y.S
w=J.jH(256,x)
for(v=0;v<256;++v)w[v]=v
C.b.ana(w,u)
x=B.S(w,x)
C.b.N(x,w)
return x},
aBd:function aBd(d){this.a=d},
DN:function DN(d,e){this.a=d
this.b=e},
aJw:function aJw(d,e,f){var _=this
_.b=d
_.c=e
_.d=f
_.e=!1
_.r=_.f=0
_.w=!0
_.y=_.x=0},
bO6(d,e,f,g,h){var x,w,v,u=A.bmo(e)
if(e===D.i1)return new B.Rv(0,0,0)
x=C.c.a0(h,0,1)
w=u.b
v=u.c
return new B.Rv(A.a3_(C.c.a0((w+(v-w)*(x*x*(3-2*x)))*(0.9+C.c.a0(f,0,1)*0.1),0,v),d),u.e,C.c.a0(u.d*0.8+C.c.a0(g,0,1)*0.2,0,1))},
bNv(d,e,f){if(f===D.i1)return 0
return A.a3_(C.c.a0(0.16+A.bes(f)/4*0.18+C.c.a0(d/120,0,1)*0.1,0.14,0.44),e)},
bNu(d,e){var x,w
if(d===D.i1)return new B.Fz(0,0,0)
x=A.bmo(d)
w=A.a3_(0.16+A.bes(d)*0.075,e)
return new B.Fz(6+A.bes(d)*3,w,x.d)},
bjU(d,e,f){var x,w,v,u=B.a([],y.n)
B.bf()
x=$.bjV
$.bjV=x+1
x=new A.aoB(!0,x)
w=B.bf()
v=d===D.jj?D.fm:d
u=new A.aox(x,!0,f,d,e,w,v,A.bmn(f),new A.ao3(u),B.q(y.S,y.L))
u.PM()
u.A8()
return u},
aox:function aox(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=1
_.x=k
_.y=400
_.z=l
_.Q=0
_.as=m},
aoA:function aoA(d){this.a=d},
aoy:function aoy(d,e){this.a=d
this.b=e},
aoz:function aoz(){},
AT(d,e,f){return A.byI(d,e,f,f.i("0?"))},
byI(d,e,f,g){var x=0,w=B.A(g),v,u=2,t=[],s,r,q
var $async$AT=B.B(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.v(D.k8K.fO(d,e,!1,f),$async$AT)
case 7:s=i
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.y(v,w)
case 2:return B.x(t.at(-1),w)}})
return B.z($async$AT,w)},
aoB:function aoB(d,e){var _=this
_.b=d
_.c=e
_.d=null
_.f=_.e=!1},
B2:function B2(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
PI:function PI(d,e){var _=this
_.e=_.d=$
_.en$=d
_.c6$=e
_.c=_.a=null},
aRd:function aRd(d,e){this.a=d
this.b=e},
TP:function TP(){},
Lc:function Lc(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
R3:function R3(){var _=this
_.d=null
_.f=_.e=0
_.r=!1
_.c=_.a=_.w=null},
aWo:function aWo(d,e){this.a=d
this.b=e},
LS:function LS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bzO(d,e,f){var x=B.Zb(e),w=B.Zb(f)
return new B.bA(x.a,x.b,new B.bN(d,x,w),null,B.a([],y.v))},
aop(){return new B.ai(Date.now(),0,!1)},
ZZ(){var x=0,w=B.A(y.H)
var $async$ZZ=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:x=2
return B.v(C.bP.e6("HapticFeedback.vibrate","HapticFeedbackType.lightImpact",y.H),$async$ZZ)
case 2:return B.y(null,w)}})
return B.z($async$ZZ,w)},
bo7(d,e){return new B.lO(B.tw(-1,1,1),C.I,!0,null,d,null)},
bdG(d,e){return new B.bD(d,e.i("bD<0>"))},
bss(d,e){var x,w=d.AS()
if(e===1)x=1
else x=C.c.a0(w<0.2?e*1.1:e,0,1)
return d.bf(x)},
brH(d){var x
switch(d.a){case 2:x=new B.Fw(1,8)
break
case 1:x=new B.Fw(2,12)
break
case 0:x=new B.Fw(4,16)
break
default:x=null}return x},
bLr(b8,b9,c0,c1,c2,c3,c4,c5,c6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=Math.max(c3,0),b7=Math.max(b8,0)
if(b6===0||c4.b<=0||c5.gY(0)){x=new Float32Array(0)
w=new Float32Array(0)
$.a0()
return B.We(C.kc,x,null,null,w)}v=c4.b
u=isFinite(c6)?Math.max(c6,0):0
t=v+u*2
s=Math.max(b6,C.c.e3(b6*t/v))
r=b7+2
q=s+1
p=q*r
if(p>65536)throw B.k(B.eD(p,"segments/columns","Flap mesh exceeds Uint16 index capacity"))
x=p*2
o=new Float32Array(x)
n=new Float32Array(x)
x=r-1
m=1/x
for(w=c5.b,l=c5.d-w,k=c5.c,j=c5.a,i=k-j,h=b7>0,g=-u,f=0;f<q;++f){e=g+t*(f/s)
d=A.bgF(e,v)
a0=f*r
for(a1=w+e/v*l,a2=0;a2<r;++a2){a3=a2*m
a4=b9*(1+0.3*(h?Math.sin(a3*3.141592653589793):0))*d
a5=c2-a4
a6=(a0+a2)*2
o[a6]=a5+(c0-a4-a5)*a3
a4=a6+1
o[a4]=e
a7=a3*i
n[a6]=c1?j+a7:k-a7
n[a4]=a1}}a8=new Uint16Array(s*x*6)
for(a9=0,f=0;f<s;){b0=f*r;++f
b1=f*r
for(a2=0;a2<x;++a2){b2=b0+a2
b3=b2+1
b4=b1+a2
b5=a9+1
a8[a9]=b2
a9=b5+1
a8[b5]=b4
b5=a9+1
a8[a9]=b3
a9=b5+1
a8[b5]=b3
b5=a9+1
a8[a9]=b4
a9=b5+1
a8[b5]=b4+1}}$.a0()
return B.We(C.kc,o,null,a8,n)},
ba5(d,e){var x=null,w=e.a
if(w<=0||e.b<=0)return B.beF(C.I,x,x,x,x,C.cH,C.kC,x,d,!1,!1,!1,x,C.fn,1,x)
return new B.aU(w,e.b,B.beF(C.I,x,x,x,x,C.cH,C.kC,x,d,!1,!1,!1,x,C.fn,1,x),x)},
bmg(d,e,f){var x=Math.abs(f)
return x>18-17*d&&x>Math.abs(e)*1.2},
bCi(d,e,f){var x
if(A.bmg(d,e,f))return!1
x=Math.abs(e)
if(x>18-17*d)if(x*2.5>Math.abs(f))return!0
return!1},
bM7(d,e){if(d)return e?0.1:0.17
return e?0.06:0.1},
bM6(d){if(d<0||d>1)return 0
return C.c.a0(0.55*Math.exp(-Math.pow(d/0.34,2))+0.95*Math.pow(d,1.6),0,1)},
bLg(d){var x,w,v=B.a([],y.n)
for(x=d-1,w=0;w<d;++w)v.push(w/x)
return v},
bMu(d,e){if(!d)return 0
return e===D.pd?1.3:0.55},
bM9(d,e,f,g,h,i,j,k){if(h)return 1
return 1},
bNk(d,e,f,g){var x,w
if(!e)return 1
if(d>=f)return 0
if(d<g)return 1
x=f-g
if(x<=0.001)return 0
w=(d-g)/x
return 1-w*w*(3-2*w)},
bOc(d,e,f,g){var x,w
if(e>=1)return 1
if(d>=f)return 1
if(d<=g)return e
x=f-g
if(x<=0.001)return 1
w=C.c.a0((d-g)/x,0,1)
return e+(1-e)*(w*w*(3-2*w))},
bMb(d,e,f,g){var x,w,v=!f?1-d:d
if(v<=0||v>=1)return 1
if(g<=0&&e<=0)return 1
x=Math.sin(v*3.141592653589793)
w=C.c.a0((v-0.85)/0.15000000000000002,0,1)
return C.c.a0(1-x*g-w*w*(3-2*w)*e,0.05,1)},
brG(d,e,f,g){var x,w,v,u
if(f){x=e.a
w=C.c.a0(d,0,1)
v=g?w:1-w
u=x/2*v
if(g)return new B.w(0,0,0+u,0+e.b)
x-=u
return new B.w(x,0,x+u,0+e.b)}x=A.bsB(e,d)
return x},
bsB(d,e){var x=d.a,w=x*C.c.a0(e,0,1)
x-=w
return new B.w(x,0,x+w,0+d.b)},
bMa(d,e,f,g){var x
if(f)return A.brG(d,e,!0,g)
x=A.bsB(e,d)
return x},
ale(){var x=0,w=B.A(y.A),v,u=2,t=[],s,r,q,p,o
var $async$ale=B.B(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.v(D.mY.Uw("getHapticCapabilities",y.N,y.z),$async$ale)
case 7:s=e
if(s==null){v=D.q9
x=1
break}J.f(s.h(0,"hasVibrator"),!0)
r=J.f(s.h(0,"hasAmplitudeControl"),!0)
q=J.f(s.h(0,"hasAdvancedHaptics"),!0)
v=new A.Jg(r,q)
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
r=B.ae(o)
if(r instanceof B.pW){v=D.q9
x=1
break}else if(r instanceof B.iE){v=D.q9
x=1
break}else throw o
x=6
break
case 3:x=2
break
case 6:case 1:return B.y(v,w)
case 2:return B.x(t.at(-1),w)}})
return B.z($async$ale,w)},
GE(d,e,f){return A.bxd(d,e,f)},
bxd(d,e,f){var x=0,w=B.A(y.H),v=1,u=[],t,s,r
var $async$GE=B.B(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.v(D.mY.fO("playTransient",B.am(["intensity",C.c.a0(e,0,1),"sharpness",C.c.a0(f,0,1),"durationMs",C.d.T(C.d.a0(d,1,500))],y.N,y.h),!1,y.z),$async$GE)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
s=B.ae(r)
if(s instanceof B.pW)A.biU(e)
else if(s instanceof B.iE)A.biU(e)
else throw r
x=5
break
case 2:x=1
break
case 5:return B.y(null,w)
case 1:return B.x(u.at(-1),w)}})
return B.z($async$GE,w)},
biU(d){if(d>0.6)B.Bz()
else A.ZZ()},
alf(d,e,f){return A.bxc(d,e,f)},
bxc(d,e,f){var x=0,w=B.A(y.H),v,u=2,t=[],s,r,q
var $async$alf=B.B(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:if(d.length===0){x=1
break}u=4
x=7
return B.v(D.mY.fO("playContinuousWaveform",B.am(["intensities",d,"totalDurationMs",f,"sharpness",C.c.a0(e,0,1)],y.N,y.K),!1,y.z),$async$alf)
case 7:u=2
x=6
break
case 4:u=3
q=t.pop()
r=B.ae(q)
if(r instanceof B.pW)A.biT(d)
else if(r instanceof B.iE)A.biT(d)
else throw q
x=6
break
case 3:x=2
break
case 6:case 1:return B.y(v,w)
case 2:return B.x(t.at(-1),w)}})
return B.z($async$alf,w)},
biT(d){var x=B.kC(d,!0,y.i)
C.b.mI(x)
if(x[x.length>>>1]>0.6)B.Bz()
else A.ZZ()},
V4(){var x=0,w=B.A(y.H),v=1,u=[],t,s,r
var $async$V4=B.B(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.v(D.mY.fO("stopContinuous",null,!1,y.z),$async$V4)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
s=B.ae(r)
if(!(s instanceof B.pW))if(!(s instanceof B.iE))throw r
x=5
break
case 2:x=1
break
case 5:return B.y(null,w)
case 1:return B.x(u.at(-1),w)}})
return B.z($async$V4,w)},
bCA(d,e){var x,w=d===C.aa||d===C.by
switch(e.a){case 3:x=w?1.35:1.1
break
case 2:x=w?1.28:1.3
break
case 1:x=w?0.95:0.92
break
case 0:x=w?1.35:1.1
break
default:x=null}return x},
a3_(d,e){if(d<=0)return 0
return C.c.a0(d*e,0,0.95)},
bCm(d,e,f,g){var x
if(f<=0)return e
x=d+(e-d)*Math.exp(-g/f)
return isFinite(x)?x:e},
bCn(d,e,f,g){var x=f+g*(e-f)+d*20
if(!isFinite(x))return f
return C.d.a0(C.c.aE(x),f,e)}},D,E
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[6],A)
D=c[12]
E=c[9]
A.aix.prototype={
D(d,e){return A.aiy()},
N(d,e){return A.aiy()},
ol(d){return A.aiy()},
ep(d,e){return A.aiy()},
H(d,e){return A.aiy()}}
A.Ep.prototype={
p(d,e){return this.a.p(0,e)},
gC(d){return this.a.a},
gR(d){var x=this.a
return B.cj(x,x.r,B.l(x).c)},
j2(d){return this.a.j2(0)}}
A.Td.prototype={}
A.a2J.prototype={
L(){return"PathOperation."+this.b}}
A.rT.prototype={
L(){return"DeviceOrientation."+this.b}}
A.JI.prototype={
a8(){var x=null,w=y.D
return new A.Qs(new B.bD(x,w),new B.bD(x,w),x,x)}}
A.Qs.prototype={
gd5(){var x=this.d
if(x===$){x=this.a.cy
this.d=x}return x},
gEs(){var x,w=$.a6.ai$.x.h(0,this.e).ga6()
w.toString
x=y.q.a(w).gB()
this.a.toString
return C.aw.J7(new B.w(0,0,0+x.a,0+x.b))},
gGU(){var x=$.a6.ai$.x.h(0,this.f).ga6()
x.toString
x=y.q.a(x).gB()
return new B.w(0,0,0+x.a,0+x.b)},
w1(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.j(0,C.k)){x=new B.bM(new Float64Array(16))
x.cd(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new B.bM(new Float64Array(16))
w.cd(a0)
w.dT(a1.a,a1.b,0,1)
v=A.br3(w,d.gGU())
if(d.gEs().gaeV(0))return w
x=d.gEs()
u=d.ay
t=B.dO()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dT(q/2,o/2,0,1)
t.xY(u)
t.dT(-q/2,-o/2,0,1)
u=new B.cg(new Float64Array(3))
u.eV(r,x,0)
u=t.k9(u)
q=new B.cg(new Float64Array(3))
q.eV(s,x,0)
q=t.k9(q)
x=new B.cg(new Float64Array(3))
x.eV(s,p,0)
x=t.k9(x)
s=new B.cg(new Float64Array(3))
s.eV(r,p,0)
s=t.k9(s)
r=new Float64Array(3)
new B.cg(r).cd(u)
u=new Float64Array(3)
new B.cg(u).cd(q)
q=new Float64Array(3)
new B.cg(q).cd(x)
x=new Float64Array(3)
new B.cg(x).cd(s)
s=r[0]
p=u[0]
o=q[0]
n=x[0]
m=Math.min(s,Math.min(p,Math.min(o,n)))
r=r[1]
u=u[1]
q=q[1]
x=x[1]
l=Math.min(r,Math.min(u,Math.min(q,x)))
k=Math.max(s,Math.max(p,Math.max(o,n)))
j=Math.max(r,Math.max(u,Math.max(q,x)))
x=new B.cg(new Float64Array(3))
x.eV(m,l,0)
u=new B.cg(new Float64Array(3))
u.eV(k,l,0)
s=new B.cg(new Float64Array(3))
s.eV(k,j,0)
r=new B.cg(new Float64Array(3))
r.eV(m,j,0)
q=new B.cg(new Float64Array(3))
q.cd(x)
x=new B.cg(new Float64Array(3))
x.cd(u)
u=new B.cg(new Float64Array(3))
u.cd(s)
s=new B.cg(new Float64Array(3))
s.cd(r)
i=new A.LS(q,x,u,s)
h=A.bqb(i,v)
if(h.j(0,C.k))return w
x=w.Lk().a
u=x[0]
x=x[1]
g=a0.pX()
u-=h.a*g
x-=h.b*g
f=new B.bM(new Float64Array(16))
f.cd(a0)
s=new B.cg(new Float64Array(3))
s.eV(u,x,0)
f.Zj(s)
e=A.bqb(i,A.br3(f,d.gGU()))
if(e.j(0,C.k))return f
s=e.a===0
if(!s&&e.b!==0){x=new B.bM(new Float64Array(16))
x.cd(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new B.bM(new Float64Array(16))
s.cd(a0)
r=new B.cg(new Float64Array(3))
r.eV(u,x,0)
s.Zj(r)
return s},
Pa(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new B.bM(new Float64Array(16))
x.cd(d)
return x}w=q.gd5().a.pX()
x=q.gGU()
v=q.gEs()
u=q.gGU()
t=q.gEs()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=B.N(s,t.ax,t.at)/w
x=new B.bM(new Float64Array(16))
x.cd(d)
x.ni(r,r,r,1)
return x},
aDM(d,e,f){var x,w,v,u
if(e===0){x=new B.bM(new Float64Array(16))
x.cd(d)
return x}w=this.gd5().kS(f)
x=new B.bM(new Float64Array(16))
x.cd(d)
v=w.a
u=w.b
x.dT(v,u,0,1)
x.xY(-e)
x.dT(-v,-u,0,1)
return x},
F0(d){var x
A:{x=!0
if(D.ktr===d){x=!1
break A}if(D.o1===d){this.a.toString
break A}if(D.kk===d||d==null){this.a.toString
break A}x=null}return x},
a3a(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.o1
else return D.kk},
aFo(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&B.b()
w=x.r
if(w!=null&&w.a!=null){x.cF()
x=v.y
x.st(x.a)
x=v.r
if(x!=null)x.a.P(v.gFi())
v.r=null}x=v.z
x===$&&B.b()
w=x.r
if(w!=null&&w.a!=null){x.cF()
x=v.z
x.st(x.a)
x=v.w
if(x!=null)x.a.P(v.gFm())
v.w=null}v.Q=v.ch=null
v.at=v.gd5().a.pX()
v.as=v.gd5().kS(d.b)
v.ax=v.ay},
aFq(d){var x,w,v,u,t,s,r=this,q=r.gd5().a.pX(),p=r.x=d.c,o=r.gd5().kS(p),n=r.ch
if(n===D.kk)n=r.ch=r.a3a(d)
else if(n==null){n=r.a3a(d)
r.ch=n}if(!r.F0(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gd5().st(r.Pa(r.gd5().a,n*d.d/q))
x=r.gd5().kS(p)
n=r.gd5()
w=r.gd5().a
v=r.as
v.toString
n.st(r.w1(w,x.a4(0,v)))
u=r.gd5().kS(p)
p=r.as
p.toString
if(!A.bgh(p).j(0,A.bgh(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gd5().st(r.aDM(r.gd5().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=A.bJ3(n,o)}n=r.as
n.toString
s=o.a4(0,n)
r.gd5().st(r.w1(r.gd5().a,s))
r.as=r.gd5().kS(p)
break}r.a.toString},
aFm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.P(l.gFi())
x=l.w
if(x!=null)x.a.P(l.gFm())
x=l.y
x===$&&B.b()
x.st(x.a)
x=l.z
x===$&&B.b()
x.st(x.a)
x=l.ch
if(!l.F0(x)){l.Q=null
return}A:{if(D.kk===x){x=d.a.a
if(x.gdi()<50){l.Q=null
return}w=l.gd5().a.Lk().a
v=w[0]
w=w[1]
l.a.toString
u=B.t4(0.0000135,v,x.a,0,C.bY)
l.a.toString
t=B.t4(0.0000135,w,x.b,0,C.bY)
x=x.gdi()
l.a.toString
s=A.bqj(x,0.0000135,10)
x=u.gx8()
r=t.gx8()
q=y.Z
p=q.i("e3<aH.T>")
o=l.y
l.r=new B.aP(o,new B.e3(new B.hx(C.fc),new B.aY(new B.i(v,w),new B.i(x,r),q),p),p.i("aP<aH.T>"))
o.e=B.cT(0,0,C.c.aE(s*1000),0,0)
o.ab(l.gFi())
l.y.d0()
break A}if(D.o1===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gd5().a.pX()
l.a.toString
m=B.t4(0.0026999999999999997,n,x/10,0,C.bY)
l.a.toString
s=A.bqj(w,0.0000135,0.1)
x=m.fK(s)
w=y.b
v=w.i("e3<aH.T>")
r=l.z
l.w=new B.aP(r,new B.e3(new B.hx(C.fc),new B.aY(n,x,w),v),v.i("aP<aH.T>"))
r.e=B.cT(0,0,C.c.aE(s*1000),0,0)
r.ab(l.gFm())
l.z.d0()
break A}break A}},
aCY(d){var x,w,v,u,t,s,r,q=this,p=d.gex(),o=d.gcj()
if(y.W.b(d)){x=d.gdA()===C.c7
if(x)q.a.toString
if(x){q.a.toString
x=o.Z(0,d.gox())
w=d.gox()
v=B.xx(d.gd3(),null,w,x)
if(!q.F0(D.kk)){q.a.toString
return}u=q.gd5().kS(p)
t=q.gd5().kS(p.a4(0,v))
q.gd5().st(q.w1(q.gd5().a,t.a4(0,u)))
q.a.toString
return}if(d.gox().b===0)return
x=d.gox()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.Q.b(d))s=d.gkU()
else return
q.a.toString
if(!q.F0(D.o1))return
u=q.gd5().kS(p)
q.gd5().st(q.Pa(q.gd5().a,s))
r=q.gd5().kS(p)
q.gd5().st(q.w1(q.gd5().a,r.a4(0,u)))
q.a.toString},
aA9(){var x,w,v,u,t,s=this,r=s.y
r===$&&B.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.r
if(r!=null)r.a.P(s.gFi())
s.r=null
r=s.y
r.st(r.a)
return}r=s.gd5().a.Lk().a
x=r[0]
r=r[1]
w=s.gd5()
v=s.gd5().a
u=s.gd5()
t=s.r
w.st(s.w1(v,u.kS(t.b.aB(t.a.gt())).a4(0,s.gd5().kS(new B.i(x,r)))))},
aBc(){var x,w,v,u,t,s=this,r=s.z
r===$&&B.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.P(s.gFm())
s.w=null
r=s.z
r.st(r.a)
return}r=s.w
x=r.b.aB(r.a.gt())
r=s.gd5().a.pX()
w=s.gd5()
v=s.x
v===$&&B.b()
u=w.kS(v)
s.gd5().st(s.Pa(s.gd5().a,x/r))
t=s.gd5().kS(s.x)
s.gd5().st(s.w1(s.gd5().a,t.a4(0,u)))},
aCl(){this.V(new A.aUc())},
aM(){var x=this,w=null
x.bb()
x.y=B.cq(C.a7,w,w,w,w,x)
x.z=B.cq(C.a7,w,w,w,w,x)
x.gd5().ab(x.gOF())},
bl(d){var x,w,v=this
v.bK(d)
x=v.a.cy
if(x===d.cy)return
w=v.gOF()
v.gd5().P(w)
v.d=x
v.gd5().ab(w)},
l(){var x=this,w=x.y
w===$&&B.b()
w.l()
w=x.z
w===$&&B.b()
w.l()
x.gd5().P(x.gOF())
x.a.toString
x.arw()},
F(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gd5().a
w=u.a.w
v=new A.acI(w,u.e,C.G,!0,x,t,t)
return B.pN(C.cJ,B.hd(C.au,v,C.ai,!1,t,t,t,t,t,t,t,t,t,t,u.gaFl(),u.gaFn(),u.gaFp(),t,t,t,t,t,t,t,t,t,t,t,!1,new B.i(0,-0.005)),u.f,t,t,t,t,u.gaCX(),t)}}
A.acI.prototype={
F(d){var x=this,w=B.O9(x.w,new B.mx(x.c,x.d),null,x.r,!0)
return B.kj(w,x.e,null)}}
A.a6c.prototype={
kS(d){var x=this.a,w=new B.bM(new Float64Array(16))
if(w.iG(x)===0)B.a2(B.eD(x,"other","Matrix cannot be inverted"))
x=new B.cg(new Float64Array(3))
x.eV(d.a,d.b,0)
x=w.k9(x).a
return new B.i(x[0],x[1])}}
A.F0.prototype={
L(){return"_GestureType."+this.b}}
A.a2G.prototype={
L(){return"PanAxis."+this.b}}
A.TX.prototype={
cz(){this.dt()
this.df()
this.fD()},
l(){var x=this,w=x.bR$
if(w!=null)w.P(x.gfm())
x.bR$=null
x.aK()}}
A.l2.prototype={
L(){return"_PanchangSection."+this.b}}
A.m4.prototype={
L(){return"_ViewMode."+this.b}}
A.tE.prototype={
a8(){return new A.R6(D.Ph,D.on,new A.aAE())}}
A.R6.prototype={
aJx(d){if(d!==this.w)this.V(new A.aWu(this,d))},
gPx(){switch(this.d.a){case 0:var x=25
break
case 1:x=26
break
case 2:x=3
break
default:x=null}return x},
gOT(){return 1+(this.e===D.on?this.gPx():C.c.e3(this.gPx()/2))},
MH(d){var x,w=C.e.hv(C.d.k(d+1),2,"0")
switch(this.d.a){case 0:x="assets/panchang/pages/bs2082_"+w+".jpg"
break
case 1:x="assets/panchang/pages/bs2083_"+w+".jpg"
break
case 2:x="assets/panchang/pages/muhurat_"+w+".jpg"
break
default:x=null}return x},
gavl(){var x="\u0968\u0966\u096e\u0969"
switch(this.d.a){case 0:x="\u0968\u0966\u096e\u0968"
break
case 1:break
case 2:break
default:x=null}return x},
aM(){this.bb()
A.a5F(B.a([D.vB,D.vC],y.P))},
l(){A.a5F(D.eGe)
this.aK()},
aJp(d){if(this.d===d)return
this.V(new A.aWs(this,d))},
aJw(d){if(this.e===d)return
this.V(new A.aWt(this,d))},
atI(d,e){var x,w,v,u,t,s=this,r=null,q=B.b5(d,C.N,y.J)
q.toString
if(e===0){x=s.d===D.Pi?q.gVe():r
return new A.a9t(s.gavl(),x,q,r)}w=e-1
if(s.e===D.on)return new A.OT(s.MH(w),s.ga7x(),r)
v=w*2
u=v+1
q=s.MH(v)
t=u<s.gPx()?s.MH(u):r
return new A.TA(q,t,s.ga7x(),r)},
F(d){var x,w,v,u=null,t=y.e.a(B.L(d).c.h(0,B.al(y.r)))
t.toString
x=B.b5(d,C.N,y.J)
x.toString
w=this.r
v=this.gOT()
return B.mT(u,t.a.h(0,200),B.j7(!0,B.ev(new A.aWB(this,x,t,""+(w+1)+" / "+v)),C.aw,!0),u,u,u)}}
A.QS.prototype={
F(d){var x,w=null,v=this.e
if(v==null)return C.b3
x=C.dX.bf(0.5)
return B.ew(!1,C.Y,!0,w,B.j0(w,w,w,B.eb(this.c,C.dX,w,w,24),w,w,w,v,w,w,w,w,this.d),C.q,C.dY,0,w,w,new B.f2(0,new B.aX(x,1,C.y,-1)),w,w,C.bB)}}
A.agp.prototype={
PD(d){var x,w
switch(d.a){case 0:x=$.af
w=C.d.k(2082)
x=x?B.b_(w):w
break
case 1:x=$.af
w=C.d.k(2083)
x=x?B.b_(w):w
break
case 2:x=this.r.gVe()
break
default:x=null}return x},
F(d){var x=y.V
x=B.S(new B.Y(D.icM,new A.b1j(this,d),x),x.i("az.E"))
return A.br6(this.c,x)}}
A.aiG.prototype={
PD(d){var x
switch(d.a){case 0:x=this.f.gZG()
break
case 1:x=this.f.gajq()
break
default:x=null}return x},
F(d){var x=null,w=this.e.a.h(0,200),v=B.cF(12),u=y.E
u=B.S(new B.Y(D.fiA,new A.b53(this),u),u.i("az.E"))
return B.bH(x,B.b1(u,C.o,C.h,C.i,0),C.q,x,x,new B.bX(w,x,x,v,x,x,C.Z),x,x,x,C.vU,x,x,x)}}
A.OT.prototype={
a8(){return new A.OU(A.boa())},
Vx(d){return this.d.$1(d)}}
A.OU.prototype={
aM(){this.bb()
this.d.ab(this.gzX())},
l(){var x=this.d
x.P(this.gzX())
x.ao$=$.aK()
x.S$=0
this.aK()},
Pt(){var x=this.a
x.toString
x.Vx(this.d.a.pX()>1.01)},
F(d){return B.vP(A.bl8(new A.EE(this.a.c,null),4,1,this.d),C.r,!0)}}
A.TA.prototype={
a8(){return new A.TB(A.boa())},
Vx(d){return this.e.$1(d)}}
A.TB.prototype={
aM(){this.bb()
this.d.ab(this.gzX())},
l(){var x=this.d
x.P(this.gzX())
x.ao$=$.aK()
x.S$=0
this.aK()},
Pt(){var x=this.a
x.toString
x.Vx(this.d.a.pX()>1.01)},
F(d){var x=null,w=B.a([B.bg(new A.EE(this.a.c,x),1,x)],y.p),v=this.a.d
if(v!=null)w.push(B.bg(new A.EE(v,x),1,x))
return B.vP(A.bl8(B.b1(w,C.o,C.h,C.i,0),4,1,this.d),C.r,!0)}}
A.EE.prototype={
F(d){return B.auD(this.c,null,!1,C.cH,C.kD,!1,1/0,1/0)}}
A.a9t.prototype={
F(d){var x=null,w=B.cF(12),v=B.rD(C.dX.bf(0.5),1),u=y.p,t=B.a([D.YD,C.a6,B.R("\u0930\u093e\u0937\u094d\u091f\u094d\u0930\u093f\u092f \u092a\u091e\u094d\u091a\u093e\u0919\u094d\u0917",x,x,x,x,B.cn(30,1.25,C.hb),C.bh,x,x),C.av,B.R("\u0935\u093f.\u0938\u0902. "+this.c,x,x,x,x,B.cn(21,1.3,C.dX),x,x,x)],u),s=this.d
if(s!=null)C.b.N(t,B.a([C.an,B.R(s,x,x,x,x,B.aj(C.dX,13,C.A,1.3,x),x,x,x)],u))
t.push(C.a6)
t.push(B.R(this.e.gahd(),x,x,x,x,B.aj(C.ha,13,C.j,1.4,x),C.bh,x,x))
return B.bH(x,B.nB(B.cc(B.kT(B.aB(t,C.o,C.h,C.b1,0),x,D.VV,C.a4),x,x),new B.bX(x,x,v,w,x,x,C.Z),C.dk),C.q,C.dY,x,x,x,x,x,C.hk,x,x,x)}}
A.lv.prototype={
L(){return"PageFlipEvent."+this.b}}
A.a2C.prototype={
aYo(d,e,f){var x,w,v=this
if(v.k4)return
v.b=d
v.e=e
v.f=f
x=v.Q
x===$&&B.b()
w=x.r
if(!(w!=null&&w.a!=null))x.e=d},
aNo(){if(this.k4)return
this.CW.st(!0)},
r2(){if(this.k4)return
this.CW.st(!1)},
LS(d,e){if(e===0)this.as=0
else this.as=C.d.a0(d,0,e-1)},
aEv(){var x=this.Q
x===$&&B.b()
x=x.x
x===$&&B.b()
this.at=x
this.y.st(x)},
aYg(d){if(!isFinite(d)||d<=0)return
this.db=d},
aYf(d){if(!isFinite(d)||d<=0)return
this.dx=d},
aWB(d){var x=this.db
if(!isFinite(x)||x<=0)return 0
return C.c.a0(Math.abs(d)/x,0,1)},
a59(){var x,w=this
if(w.cy)return
x=w.ay?w.e:w.f
if(w.at<x)return
w.cy=!0
w.r.$1(D.rm)},
aVh(d,e,f){var x,w,v=this
if(v.k4||v.go||v.id)return!1
v.k1=!0
v.k2=!1
v.w.$0()
v.ax=d.b
v.ch=!1
v.at=0
v.cy=v.cx=!1
v.fx=v.fr=0
v.fy=d.c
x=Math.abs(f)
if(x>0.5){w=v.ay=f<0
if(!(w&&v.as>=e-1))w=!w&&v.as<=0
else w=!0
if(w){v.c.$0()
return!0}v.ch=!0
v.at=v.aWB(f)
v.r.$2$intensity(D.n8,C.c.T(C.c.a0(x*1.5,8,24)))
v.a59()}v.y.st(v.at)
v.z.st(v.ax)
v.c.$0()
return!0},
aVi(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(!k.k4)x=k.go||k.id||k.k2
else x=!0
if(x)return
k.ax=d.b
w=d.e
if(w==null)w=d.d.a
if(!k.ch&&Math.abs(w)>0.1){x=k.ch=!0
v=k.ay=w<0
if(!(v&&k.as>=e-1))x=!v&&k.as<=0
if(x){k.ch=!1
return}k.r.$2$intensity(D.n8,C.c.T(C.c.a0(Math.abs(w)*1.5,8,24)))}if(k.ch){u=k.db
x=k.ay?-w:w
t=k.at
x=k.at=C.c.a0(t+x/u,0,1)
if(x!==t){s=Math.abs(x-t)*u
r=d.c
q=k.fy
p=s*60
x=r!=null
if(x&&q!=null){o=r.a-q.a
if(o>0)p=s*1e6/o}if(x)k.fy=r
x=k.fr
x=x<=0?p:x*0.72+p*0.28
k.fr=x
v=k.fx+=s
if(v>=6){k.fx=C.c.q(v,6)
n=C.c.a0(x/Math.max(u,1)/2.2,0,1)
m=n*n*(3-2*n)
l=Math.sin(k.at*3.141592653589793)
k.r.$4$intensity$resistance$texture(D.rl,C.d.a0(C.c.aE(8+m*68+l*m*8),8,84),m,l)}}k.a59()}k.y.st(k.at)
k.z.st(k.ax)},
aVa(d,e){var x,w,v,u,t,s,r,q,p=this
if(p.k4)return
if(p.a2w())return
if(p.go||p.id)return
if(!p.ch){p.r2()
p.x.$0()
return}x=d.d
if(x==null)x=d.c.a.a
w=isFinite(x)?x:0
p.dy=Math.abs(w)
v=p.ay
u=p.at
t=A.bO8(v,u,w,v?p.e:p.f)
v=p.r
v.$1(D.jL)
if(t&&!p.cx){u=p.dy
s=p.db
s=isFinite(s)&&s>0?s:400
r=C.c.a0((isFinite(u)?Math.abs(u):0)/s/2.5,0,1)
v.$2$volume(D.jM,0.18+0.37000000000000005*(r*r*(3-2*r)))
p.cx=!0}q=p.ay?-w:w
v=C.c.a0(p.dy/1000,0.5,3)
p.a7y(v,t,e,t?q:-q)},
agT(d){var x=this
if(x.k4)return
if(x.a2w())return
if(x.go||x.id)return
if(!x.ch){x.r2()
x.x.$0()
return}x.r.$1(D.jL)
x.aJy(!1,d)},
a7y(d,e,f,g){var x,w=this,v=e?1:0,u=Math.abs(v-w.at),t=w.b.a,s=C.c.aE(C.c.a0(t*u/d,Math.min((e?120:180)*1000,t),t)),r=w.db,q=u>0&&g>0?C.c.a0(g/r*(s/1e6)/u,0,2):0,p=w.k3
w.go=!0
r=w.Q
r===$&&B.b()
r.st(w.at)
x=B.cT(0,s,0,0,0)
r.z=C.bu
r.jH(v,new A.abc(q),x).cf(new A.aAH(w,p,e,f),y.H)},
aJy(d,e){return this.a7y(1,d,e,0)},
a2w(){this.k1=!1
if(!this.k2)return!1
this.k2=!1
return!0},
aaU(){var x,w=this
if(!w.k4)x=!(w.k1||w.ch||w.go||w.id)
else x=!0
if(x)return;++w.k3
if(w.k1){w.k1=!1
w.k2=!0}w.id=w.go=!1
x=w.Q
x===$&&B.b()
x.cF()
w.at=w.dy=0
x.st(0)
w.y.st(0)
w.cy=w.cx=w.ch=!1
w.fx=w.fr=0
w.fy=null
w.r2()
w.r.$1(D.jL)
w.c.$0()
w.x.$0()},
ax7(d,e,f){var x=this
if(x.k4||d!==x.k3)return
x.go=!1
x.ax8(e,f)},
ax8(d,e){var x,w,v,u,t=this
if(t.k4)return
x=t.k3
if(d){w=t.dy
t.id=!0
t.r2()
v=w>0?C.c.T(C.c.a0(w/4,15,120)):60
t.r.$2$intensity(D.rk,v)
$.a6.y2$.push(new A.aAG(t,x))
$.a6.kV()}else{t.at=t.dy=0
u=t.Q
u===$&&B.b()
u.st(0)
t.cy=t.cx=t.ch=!1
t.fx=t.fr=0
t.fy=null
t.r2()
t.c.$0()
t.x.$0()}},
l(){var x,w,v=this
if(v.k4)return
v.k4=!0
v.id=v.go=!1
x=v.Q
x===$&&B.b()
x.P(v.ga5r())
x.l()
x=v.y
w=x.ao$=$.aK()
x.S$=0
x=v.z
x.ao$=w
x.S$=0
x=v.CW
x.ao$=w
x.S$=0}}
A.abc.prototype={
os(d){var x=1-d
return d*(d*(3-2*d)+this.a*x*x)}}
A.CB.prototype={
rQ(d){var x=null,w=this.r,v=w.a
if(v<=0.001){v=new B.bA($.a0().r,C.K,x,x,B.a([],y.v))
v.aj(new B.fM(new B.w(0,0,0+d.a,0+d.b)))
return v}if(v>=0.999)return new B.bA($.a0().r,C.K,x,x,B.a([],y.v))
return A.brk(d,w)},
vn(d){var x=this
return d.b!==x.b||!d.d.j(0,x.d)||d.e!==x.e||d.f!==x.f}}
A.Ld.prototype={
rQ(d){var x,w=null,v=this.r
if(!v.f&&v.a<=0.001)return new B.bA($.a0().r,C.K,w,w,B.a([],y.v))
x=v.a
if(x<=0.001||x>=0.999){x=new B.bA($.a0().r,C.K,w,w,B.a([],y.v))
x.aj(new B.fM(new B.w(0,0,0+d.a,0+d.b)))
return x}return A.brj(d,v)},
vn(d){var x=this
return d.b!==x.b||!d.d.j(0,x.d)||d.e!==x.e||d.f!==x.f}}
A.a2z.prototype={
j(d,e){var x,w=this
if(e==null)return!1
if(w!==e)x=e instanceof A.a2z&&B.C(w)===B.C(e)&&w.a===e.a&&w.c.j(0,e.c)&&w.d.j(0,e.d)&&w.e===e.e&&w.f===e.f
else x=!0
return x},
gv(d){var x=this
return B.X(x.a,!0,x.c,x.d,x.e,x.f,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.a2A.prototype={
b4(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=a8.b
if(b0<=0.001||b0>=0.999)return
x=a8.fy
w=a8.e
v=w.AS()<0.2
u=Math.abs(x.x)>0.0001&&b2.b>0?b2.b:0
t=C.c.a0(b0,0,1)
s=Math.min(C.c.a0(t/0.14,0,1),C.c.a0((1-t)/0.14,0,1))
r=s*s*(3-2*s)
q=b1.a
J.aR(q.save())
if(u>0)q.clipRect(B.d_(new B.w(0,0,0+b2.a,0+b2.b)),$.la()[1],!0)
p=(x.db>0.001?Math.abs(x.dx)*0.5:0)+1.5
o=x.ch
n=new B.w(o-p,-u,o+x.ax+p,x.d.b+u)
m=A.bri(x)
b1.AN(m)
l=a8.go===D.fg||!a8.w
o=l?0:a8.f
k=l?0:a8.r
j=A.bMb(b0,k,a8.y,o)
i=j<0.995
if(i){h=new B.w(0,0,0+b2.a,0+b2.b)
g=B.oS(m.geW().a.getBounds()).fh(h)
f=g.gY(0)?h:g.dC(2)
$.a0()
b0=B.aI()
b0.r=C.r.bf(j).gt()
b1.hE(f,b0)}b1.aB(x.z.a)
$.a0()
b0=B.aI()
b0.r=A.bss(w,a8.Q).gt()
b1.eY(n,b0)
a8.awp(b1,x,n,b2,u)
e=v?0.7:1
b0=v?5:8
o=a8.z>=2
k=o?1.25:1
d=x.ay
a0=d?C.bD:C.bm
a1=d?C.bm:C.bD
a2=A.bgp(x,!1,b0*k)
a3=B.oS(a2.geW().a.getBounds())
if(!a3.gY(0)){b0=B.aI()
b0.sim(new B.id(a0,a1,C.bi,B.a([w.bf(e),w.bf(0)],y.O),a9,a9).me(a3))
b1.f6(a2,b0)}b0=v?4:6
o=o?1.25:1
a4=d?C.bm:C.bD
a5=d?C.bD:C.bm
a6=A.bgp(x,!0,b0*o)
a7=B.oS(a6.geW().a.getBounds())
if(!a7.gY(0)){b0=B.aI()
b0.sim(new B.id(a4,a5,C.bi,B.a([w.bf(e),w.bf(0)],y.O),a9,a9).me(a7))
b1.f6(a6,b0)}a8.awl(b1,x,n,v)
a8.awq(b1,x,v)
if(i)q.restore()
q.restore()
a8.awo(b1,x,b2,v,r)
a8.awn(b1,x,b2,v,r)
a8.awm(b1,x,b2,v,r)
a8.awr(b1,x,b2)},
awr(d,e,f){return},
awm(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o
if(!this.w||this.b<=0)return
x=g?D.hd:C.t
w=g?D.iF:D.kw
v=g?0.06:0.12
u=v*e.at*h
if(u<=0.003)return
t=g?1.6:1
s=18*t
r=13*t
q=A.bLn(e)
v=d.a
J.aR(v.save())
d.AN(q)
p=new A.aAF(e,f,d,w,this.go===D.fg,x,u)
o=e.f
p.$1(o?s:-s)
p.$1(o?-r:r)
v.restore()},
awn(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=e.at
if(l<=0.02||m.go===D.fg||e.ax<=4)return
x=m.go
w=m.w
v=10*(1+A.bMu(w,x)*l)*l
u=g?0.05:0.1
if(w)x=x===D.pd?1.25:1.08
else x=1
t=u*x*l*h
if(t>0.008&&v>0.5){s=A.bLq(e,v)
r=B.oS(s.geW().a.getBounds())
if(!r.gY(0)){l=d.a
J.aR(l.save())
d.AN(m.x?A.brk(f,e):A.brj(f,e))
d.aB(e.z.a)
x=e.ay
q=x?C.bm:C.bD
p=x?C.bD:C.bm
o=g?D.hd:C.t
n=g?D.iF:D.kw
$.a0()
x=B.aI()
x.a=n
u=y.O
u=w?B.a([o.bf(t),o.bf(t*0.4),o.bf(0)],u):B.a([o.bf(t),o.bf(0)],u)
x.sim(new B.id(q,p,C.bi,u,w?D.fSB:null,null).me(r))
d.f6(s,x)
l.restore()}}},
awl(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=e.at
if(i<=0.005||this.go===D.fg)return
x=e.ay
w=x?C.bm:C.bD
v=x?C.bD:C.bm
x=this.w
u=x&&this.go===D.pd?1.35:1
t=g?D.hd:D.vk
s=g?0.07:0.1
r=g?0.04:0.06
$.a0()
q=B.aI()
p=q.a=D.iF
o=y.O
q.sim(new B.id(v,w,C.bi,B.a([t.bf(0),t.bf(s*u*i),t.bf(r*u*i),t.bf(0)],o),D.dqQ,null).me(f))
d.eY(f,q)
n=g?D.hd:C.t
m=A.bM7(x,g)*i
if(m>0.004){l=A.bLg(12)
x=B.aI()
x.a=g?p:D.kw
s=B.a([],o)
for(r=l.length,k=0;k<l.length;l.length===r||(0,B.u)(l),++k){j=l[k]
s.push(n.bf(m*A.bM6(j)*(1-j)))}x.sim(new B.id(v,w,C.bi,s,l,null).me(f))
d.eY(f,x)}},
awo(d,e,f,g,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=d.a
J.aR(h.save())
w=f.b
h.clipRect(B.d_(new B.w(0,-w,f.a,w+w)),$.la()[1],!0)
d.aB(e.z.a)
v=i.w
u=v?g?1.6:1:1
t=v?u:1.8
s=e.at
r=22*t*s
if(v)q=i.go===D.fg?14*u*s:e.ax
else{t=g?4:6
q=Math.max(t*(i.z>=2?1.25:1),8)*s}p=Math.min(e.ax,q)
if(g)o=0.055
else o=v?0.15:0.13
n=v&&i.go===D.fg?0.42:1
if(v){m=1-A.bOf(e)
l=m*m
v=l*l}else v=1
k=o*s*a0*n*v
if(k>0.008&&r>1&&p>0.5){j=A.brH(i.go)
v=g?D.hd:C.t
x=A.bLo(e,v,p,k,r,j.b)
try{$.a0()
v=B.aI()
v.a=g?D.iF:D.kw
d.To(x,D.PO,v)}finally{x.l()}}h.restore()},
awp(d,e,f,g,a0){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.b,l=n.y,k=l?m:1-m,j=n.at,i=(l?m:1-m)>=j,h=n.ay
if(!(h!=null&&n.ch!=null))return
v=n.ax
u=n.w
t=A.bM9(m,n.dy,!0,n.as,u,l,v,j)
if(t<=0.001)return
s=i&&n.CW!=null&&n.cx!=null
if(s){l=n.CW
l.toString
h=l}x=h
if(s){l=n.cx
l.toString
r=l}else{l=n.ch
l.toString
r=l}if(e.ax<12)return
q=A.brH(n.go)
l=!u||!n.x
w=A.bLr(q.a,e.dx,e.CW,l,e.w,q.b,g,r,a0)
try{$.a0()
l=B.aI()
l.sim(B.bjr(x,C.bi,C.bi,$.bwH(),null))
l.Q=C.cH
d.To(w,C.bE,l)}finally{w.l()}if(!u&&n.fr<1)p=A.bOc(k,C.c.a0(n.fr,0,1),v,j)
else p=1
o=C.c.a0(1-t*p,0,1)
if(o>0.005){$.a0()
l=B.aI()
l.a=C.bE
l.r=n.e.bf(o).gt()
d.eY(f,l)}},
awq(d,e,f){var x,w,v,u,t,s,r,q=e.at
if(q<=0.02||this.go===D.fg)return
x=e.ay
w=x?C.bD:C.bm
v=x?C.bm:C.bD
x=f?2:2.5
u=this.z>=2?1.25:1
t=A.bgp(e,!1,Math.min(e.ax,x*u))
s=B.oS(t.geW().a.getBounds())
if(!s.gY(0)){r=f?D.hd:D.vk
x=f?0.06:0.16
$.a0()
u=B.aI()
u.a=D.iF
u.sim(new B.id(w,v,C.bi,B.a([r.bf(x*q),r.bf(0)],y.O),null,null).me(s))
d.f6(t,u)}},
er(d){var x=this,w=!0
if(d.b===x.b)if(d.d.j(0,x.d))if(d.e.j(0,x.e))if(d.w===x.w)if(d.x===x.x)if(d.y===x.y)if(d.z===x.z)if(d.Q===x.Q)if(d.as===x.as)if(d.f===x.f)if(d.r===x.r)if(d.at===x.at)if(d.ax===x.ax)if(d.ay==x.ay)if(J.f(d.ch,x.ch))if(d.CW==x.CW)if(J.f(d.cx,x.cx))if(d.fr===x.fr)w=d.go!==x.go
return w}}
A.aCx.prototype={
vc(d,e,f){var x
if(e<=0)return C.hJ
x=B.a([],y.t)
if(d>0)x.push(d-1)
if(f)x.push(d)
if(d<e-1)x.push(d+1)
return x},
XO(d,e,f){var x
if(e<=0)return C.hJ
if(!f)return C.hJ
x=B.a([],y.t)
if(d>0)x.push(d-1)
x.push(d)
if(d<e-1)x.push(d+1)
return x},
abf(d,e){var x,w,v,u,t=this,s=t.vc(d,e,!0),r=B.aQ(y.I)
t.c.ep(0,new A.aCG(s,r))
t.d.ep(0,new A.aCH(s,r))
t.EQ(r)
x=B.a([],y.u)
t.a.ep(0,new A.aCI(s,d,x))
for(w=x.length,v=t.b,u=0;u<x.length;x.length===w||(0,B.u)(x),++u)v.H(0,x[u])
t.e.ti(new A.aCJ(s),!0)
t.f.ep(0,new A.aCK(s))
t.at.ti(new A.aCL(s),!0)
t.fr.ep(0,new A.aCM(s))},
EQ(d){var x,w,v
for(x=B.cj(d,d.r,B.l(d).c),w=x.$ti.c;x.n();){v=x.d;(v==null?w.a(v):v).l()}},
uQ(d,e){var x,w,v,u=this.a
u.c7(d,D.ur)
x=this.vc(d,e,!0)
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.u)(x),++v)u.c7(x[v],D.ur)},
afM(d){var x,w
this.e.D(0,d)
x=this.f
w=x.h(0,d)
x.m(0,d,(w==null?0:w)+1)},
Jw(d,e){var x,w,v
for(x=this.vc(d,e,!0),w=x.length,v=0;v<x.length;x.length===w||(0,B.u)(x),++v)this.afM(x[v])},
Tq(d,e){var x,w,v=isFinite(e)&&e>0?e:1,u=d.a
if(isFinite(u)){x=d.b
x=!isFinite(x)||u<=0||x<=0}else x=!0
if(x)return v
w=u*d.b
if(w<=0)return v
return Math.max(0.25,Math.min(v,Math.sqrt(8e6/w)))},
aSC(d,e,f){var x,w,v,u,t,s=this,r=s.vc(d,e,!0),q=s.XO(d,e,!0)
for(x=r.length,w=s.c,v=s.d,u=0;u<r.length;r.length===x||(0,B.u)(r),++u){t=r[u]
if(C.b.p(q,t)){if(!v.an(t))return!1}else if(!w.an(t))return!1}return!0},
HA(d,e,f,g,h,i,j){return this.aNQ(d,e,f,g,h,!0,j)},
aNQ(d,e,f,g,h,i,j){var x=0,w=B.A(y.H),v=this,u
var $async$HA=B.B(function(k,l){if(k===1)return B.x(l,w)
for(;;)switch(x){case 0:u=v.x
if(u!=null)u.bj()
x=h?2:4
break
case 2:x=5
return B.v(v.NL(new A.aCE(v,d,e,f,v.a7S(),!0,g,j)),$async$HA)
case 5:x=3
break
case 4:v.x=B.cD(C.cc,new A.aCF(v,d,e,f,!0,g,j))
case 3:return B.y(null,w)}})
return B.z($async$HA,w)},
a7S(){var x=this;++x.Q
x.at.W(0)
x.fr.W(0)
return x.Q},
aT4(d,e,f){var x,w,v,u,t,s,r,q=B.a([],y.t)
for(x=this.vc(d,e,!0),w=x.length,v=this.d,u=this.c,t=0;t<x.length;x.length===w||(0,B.u)(x),++t){s=x[t]
r=v.h(0,s)
if(r==null)r=u.h(0,s)
if(r==null)continue
if(A.bmR(new B.P(r.c,r.d),f))q.push(s)}return q},
NL(d){return this.z=this.z.cf(new A.aCy(d),y.H)},
vO(d,e,f,g,h,i,j){return this.awd(d,e,f,g,h,i,j)},
awd(b7,b8,b9,c0,c1,c2,c3){var x=0,w=B.A(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6
var $async$vO=B.B(function(c4,c5){if(c4===1){t.push(c5)
x=u}for(;;)switch(x){case 0:if(s.y||c0!==s.Q){x=1
break}g=s.vc(b7,b8,c2)
f=s.XO(b7,b8,c2)
r=B.aQ(y.I)
e=g.length,d=s.as,a0=s.c,a1=s.fr,a2=s.at,a3=y.o,a4=s.a,a5=s.e,a6=s.f,a7=s.d,a8=0
case 3:if(!(a8<g.length)){x=5
break}q=g[a8]
if(s.y||c0!==s.Q){x=1
break}p=C.b.p(f,q)
a9=a5.p(0,q)
b0=a6.h(0,q)
o=b0==null?0:b0
if(p){if(a7.an(q)&&!a9){x=4
break}}else if(a0.an(q))if(!a9){x=4
break}if(d.p(0,q)){x=4
break}d.D(0,q)
n=a4.h(0,q)
if(n==null){d.H(0,q)
s.Q5(q,b7,b8,b9,c0,c1,c2,c3)
x=4
break}u=7
m=s.a2M(n)
if(m==null){d.H(0,q)
s.Q5(q,b7,b8,b9,c0,c1,c2,c3)
x=4
break}b1=m
b2=b1.fy
l=s.Tq(b2==null?B.a2(B.aN("RenderBox was not laid out: "+B.C(b1).k(0)+"#"+B.bL(b1))):b2,c3)
b1=m
b2=b1.ch.a
b2.toString
a3.a(b2)
b3=b1.fy
b1=b3==null?B.a2(B.aN("RenderBox was not laid out: "+B.C(b1).k(0)+"#"+B.bL(b1))):b3
x=10
return B.v(b2.D5(new B.w(0,0,0+b1.a,0+b1.b),l),$async$vO)
case 10:k=c5
d.H(0,q)
a1.H(0,q)
a2.H(0,q)
if(s.y||c0!==s.Q){k.l()
d.H(0,q)
x=1
break}if(p){j=a7.h(0,q)
a7.m(0,q,k)
if(j!=null)J.di(r,j)
if(c1)b1=!J.f(q,b7)||a0.an(q)
else b1=!1
if(b1){i=a0.h(0,q)
b1=k
b2=b1.b
b2===$&&B.b()
b3=b1.c
b4=b1.d
b1=b1.e;++b2.c
if(b1!=null)++b1.a
a0.m(0,q,new B.nJ(b2,b3,b4,b1))
if(i!=null)J.di(r,i)}}else{h=a0.h(0,q)
a0.m(0,q,k)
if(h!=null)J.di(r,h)}s.a1p(q,o);++s.r
if(r.a!==0){s.EQ(r)
J.bwU(r)}b9.$0()
u=2
x=9
break
case 7:u=6
b6=t.pop()
d.H(0,q)
s.Q5(q,b7,b8,b9,c0,c1,c2,c3)
x=9
break
case 6:x=2
break
case 9:case 4:g.length===e||(0,B.u)(g),++a8
x=3
break
case 5:case 1:return B.y(v,w)
case 2:return B.x(t.at(-1),w)}})
return B.z($async$vO,w)},
Q5(d,e,f,g,h,i,j,k){var x,w,v,u=this
if(u.y||h!==u.Q)return
x=u.fr
w=x.h(0,d)
v=(w==null?0:w)+1
if(v>12){x.H(0,d)
u.at.H(0,d)
return}x.m(0,d,v)
u.at.D(0,d)
u.ch=e
u.CW=f
u.cx=g
u.cy=h
u.db=j
u.dx=i
u.dy=k
if(!u.ax){u.ax=!0
x=++u.ay
$.a6.y2$.push(new A.aCC(u,x))}},
a2M(d){var x,w,v,u,t=this.b
if(t.an(d)){x=t.h(0,d)
if(x!=null&&x.y!=null&&$.a6.ai$.x.h(0,d)!=null)return x
t.H(0,d)}w=$.a6.ai$.x.h(0,d)
v=w==null?null:w.ga6()
if(v instanceof B.ql){t.m(0,d,v)
return v}if(v instanceof B.H){w={}
w.a=null
v.cc(new A.aCA(w,this))
u=w.a
if(u!=null)t.m(0,d,u)
return w.a}return null},
a2N(d){var x={}
if(d instanceof B.ql)return d
x.a=null
d.cc(new A.aCz(x,this))
return x.a},
ai4(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(k.y)return
x=k.a.h(0,d)
if(x==null)return
try{w=k.a2M(x)
if(w==null||w.y==null)return
o=k.f.h(0,d)
v=o==null?0:o
n=k.x
if(n!=null)n.bj();++k.Q;++k.ay
k.ax=!1
k.at.W(0)
k.fr.W(0)
u=null
t=k.Tq(w.gB(),e)
n=w
m=n.ch.a
m.toString
y.o.a(m)
n=n.gB()
u=m.aj8(new B.w(0,0,0+n.a,0+n.b),t)
s=B.aQ(y.I)
n=k.d
if(n.an(d)){r=n.h(0,d)
n.m(0,d,u)
if(r!=null)J.di(s,r)
n=k.c
if(n.an(d)){q=n.h(0,d)
n.m(0,d,u.du())
if(q!=null)J.di(s,q)}}else{n=k.c
p=n.h(0,d)
n.m(0,d,u)
if(p!=null)J.di(s,p)}k.EQ(s)
k.a1p(d,v);++k.w}catch(l){B.aG(l)
return}},
adA(){var x,w=B.aQ(y.I),v=this.c
w.N(0,new B.b7(v,B.l(v).i("b7<2>")))
x=this.d
w.N(0,new B.b7(x,B.l(x).i("b7<2>")))
v.W(0)
x.W(0)
this.EQ(w)},
a1p(d,e){var x=this.f,w=x.h(0,d)
if((w==null?0:w)!==e)return
this.e.H(0,d)
x.H(0,d)},
aaV(){var x=this.x
if(x!=null)x.bj()}}
A.arC.prototype={
gaNz(){var x,w=this
if(!w.a)return null
if(w.b){x=w.c
if(x<w.d-1)return new B.Rt(C.bD,x+1)
return null}x=w.c
if(x>0)return new B.Rt(C.bm,x-1)
return null},
gaNx(){var x,w=this
if(w.a)return null
if(w.b){x=w.c
return x<w.d-1?x+1:null}return w.c},
gaUD(){var x,w=this
if(w.a)return null
if(w.b)return w.c
x=w.c
return x>0?x-1:null},
gadq(){var x=this,w=!x.a
if(w&&!x.b){w=x.c
return w>0?w-1:null}if(w)return x.c
if(x.b){w=x.c
return w<x.d-1?w+1:null}w=x.c
return w>0?w-1:null}}
A.ws.prototype={
L(){return"HapticQuality."+this.b}}
A.Jg.prototype={
ap(d){var x
if(d===D.fm)return D.fm
x=d!==D.qa
if((!x||d===D.jj)&&this.c&&this.b)return D.qa
if((d===D.ww||!x||d===D.jj)&&this.b)return D.ww
return D.fm}}
A.a__.prototype={
L(){return"HapticStrength."+this.b},
gaYs(){switch(this.a){case 0:var x=0.55
break
case 1:x=1
break
case 2:x=1.45
break
default:x=null}return x}}
A.Lf.prototype={
L(){return"PageFlipSpreadMode."+this.b}}
A.a2B.prototype={
L(){return"PageFlipReadingDirection."+this.b}}
A.AY.prototype={
L(){return"DevicePerformanceProfile."+this.b}}
A.Le.prototype={
L(){return"PageFlipSnapshotRefreshPolicy."+this.b}}
A.Lb.prototype={
gagN(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=A.lu(l.y,0,1,0.2),j=A.lu(l.z,0,1,0.85),i=A.lu(l.Q,0,1,0.95)
k=C.c.a0(k,0,j)
if(i<j)i=j
x=A.bCf(l.fr)
w=A.lu(l.fx,0,1,0.4)
v=A.lu(l.fy,0,1,0.4)
u=A.lu(l.k2,0,1,0.5)
t=A.lu(l.k3,0,0.5,0.1)
s=A.lu(l.r,0,1,1)
r=A.lu(l.w,0,1,0.15)
q=A.lu(l.x,0,1,0)
p=A.lu(l.as,0,1,0)
o=A.lu(l.at,0,1,0.15)
n=A.lu(l.ax,0,1,0.35)
m=A.bmf(l.go,w,v,o,x,l.ry,l.RG,l.rx,l.R8,t,l.dx,!0,l.p2,!0,!0,l.k1,!1,q,p,k,i,j,l.cy,l.db,l.cx,!1,A.bCg(l.f),s,l.c,!0,!0,l.p4,u,n,!0,l.d,l.e,l.dy,!1,l.a,r)
return m.j(0,l)?l:m},
j(d,e){var x,w,v=this
if(e==null)return!1
if(v!==e){x=!1
if(e instanceof A.Lb)if(B.C(v)===B.C(e)){w=e.fr
if(v.fr.a===w.a)if(v.fx===e.fx)if(v.fy===e.fy)if(v.k1===e.k1)if(v.k2===e.k2)if(v.k3===e.k3)if(v.p2===e.p2)if(J.f(v.p4,e.p4))if(v.cx===e.cx)if(v.cy===e.cy)if(v.db===e.db)if(v.r===e.r)if(v.w===e.w)if(v.x===e.x)if(v.y===e.y)if(v.z===e.z)if(v.Q===e.Q)if(v.as===e.as)if(v.at===e.at)if(v.ax===e.ax)if(v.c===e.c)if(v.e===e.e)if(v.R8==e.R8)x=v.RG==e.RG}}else x=!0
return x},
gv(d){var x=this
return B.aD([x.fr,x.fx,x.fy,x.go,!1,x.k1,x.k2,x.k3,!0,!0,!0,x.p2,!1,x.p4,!0,!0,x.cx,x.cy,x.db,x.dx,x.dy,x.r,x.w,x.x,x.y,x.z,x.Q,x.as,x.at,x.ax,!0,x.c,x.d,x.e,x.f,x.R8,x.RG,x.rx,x.ry,x.a,!1])}}
A.Ln.prototype={
L(){return"PaperTexturePreset."+this.b}}
A.xf.prototype={}
A.CC.prototype={
GX(d){var x=this.fy
return new B.aU(x.a,x.b,d,null)},
F(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d
if(j===0)return C.b3
x=l.f>0&&l.r
w=l.k2
if(w!=null){if(x)return l.a0K(d,w,C.mk)
return l.a9F(w)}v=l.Q
u=l.e
t=v.h(0,u)
s=l.c
r=new A.pZ(new B.fD(l.GX(s.$2(d,u)),t),x,k)
q=B.a([],y.p)
p=B.aQ(y.S)
if(u>0)p.D(0,u-1)
if(u<j-1)p.D(0,u+1)
for(j=B.cj(p,p.r,p.$ti.c),u=l.fy,p=u.a,u=u.b,o=j.$ti.c;j.n();){n=j.d
if(n==null)n=o.a(n)
m=v.h(0,n)
if(m==null)continue
q.push(new A.pZ(new B.fD(new B.aU(p,u,s.$2(d,n),k),m),!0,k))}if(x)return l.a0K(d,r,q)
j=B.S(q,y.l)
j.push(r)
return l.a9F(B.d7(C.aL,j,C.G,C.el,k))},
a9F(d){return d},
a0K(a5,a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=a1.w,a4=a1.f
a4=a3?a4:1-a4
x=a1.fy
w=A.bLx(a1.x,x)
v=a1.go
u=!v||a3
t=a1.e
s=new A.arC(v,a3,t,a1.d)
r=s.gaNz()
if(r!=null){q=r.b
p=a1.atV(a5,r.a,q)}else{o=s.gaNx()
p=o!=null?a1.MN(a5,o):a1.Eu(a5)}t=v?t:a2
if(t!=null)n=a1.MN(a5,t)
else{m=s.gaUD()
n=m!=null?a1.MN(a5,m):a1.Eu(a5)}l=s.gadq()
k=l!=null?a1.z.h(0,l):a2
j=k!=null?A.brG(a4,new B.P(k.c,k.d),v,u):a2
i=s.gadq()
h=i!=null?a1.z.h(0,i):a2
g=h!=null?A.bMa(a4,new B.P(h.c,h.d),v,u):a2
f=A.bCh(v,u,!0,a4,x,w)
e=v&&!a3?new A.CB(a4,!0,w,v,u,f,a2):new A.Ld(a4,!0,w,v,u,f,a2)
q=B.S(a7,y.l)
q.push(a6)
q.push(B.vK(p,C.aF,e))
q.push(a1.atL(a5,a4,f,n,u,w))
d=B.L(a5)
a0=B.bE(a5,C.cq)
a0=a0==null?a2:a0.b
if(a0==null)a0=1
q.push(B.hC(B.f5(a2,a2,a2,new A.a2A(a4,!0,w,d.fx,a1.ax,a1.ay,v,u,a3,a0,a1.at,a1.ch,a1.CW,a1.cx,k,j,h,g,a1.db,a1.fr,!0,f,a1.id,a1.dx,!1,a2),x),!0,a2))
return B.d7(C.aL,q,C.G,C.el,a2)},
atV(d,e,f){var x=null,w=this.z.h(0,f)
if(w!=null)return B.kj(new B.dI(e,0.5,x,A.ba5(w,this.fy),x),C.G,x)
return B.kj(new B.dI(e,0.5,x,this.Eu(d),x),C.G,x)},
Eu(d){var x=B.L(d)
return B.vP(null,A.bss(x.fx,this.at),!0)},
MN(d,e){var x,w,v,u=this,t=u.go
if(t){x=u.z.h(0,e)
if(x!=null)return u.GX(A.ba5(x,u.fy))}w=u.y.h(0,e)
if(w!=null)return u.GX(A.ba5(w,u.fy))
if(!t){v=u.z.h(0,e)
if(v!=null)return u.GX(A.ba5(v,u.fy))}return u.Eu(d)},
atL(d,e,f,g,h,i){var x,w,v=this,u=null
if(!v.go){x=A.bNk(e,v.w,v.cx,v.CW)
w=B.vK(g,C.aF,new A.CB(e,!0,i,!1,h,f,u))
return x<0.999?new B.dV(new B.vl(x,y.X),!1,w,u):w}if(v.w)return B.vK(g,C.aF,new A.CB(e,!0,i,!0,!0,f,u))
return B.vK(g,C.aF,new A.Ld(e,!0,i,!0,!1,f,u))}}
A.pZ.prototype={
F(d){var x=this.d,w=x?D.kag:C.k
return B.aLn(B.hC(B.aKZ(new B.Zi(x,new B.fP(x,this.c,null),null),!x),x,null),w)}}
A.aAE.prototype={}
A.Lg.prototype={
a8(){var x=y.S,w=y.U,v=y.I
return new A.Lh(new A.aCx(B.q(x,w),B.q(w,y.M),B.q(x,v),B.q(x,v),B.aQ(x),B.q(x,x),B.dB(null,y.H),B.aQ(x),B.aQ(x),B.q(x,x)),D.kaN,null,null)},
aTM(d,e){return this.f.$2(d,e)}}
A.Lh.prototype={
gec(){var x=this.a.r
return x<0?0:x},
gis(){var x=this,w=x.a.e
if(w!==x.as){x.as=w
x.at=w.gagN()}return x.at},
aM(){var x,w,v,u,t,s=this
s.bb()
s.a.c.a=s
x=s.gis()
w=x.fr
v=$.aK()
u=new B.cs(0,v)
t=new B.cs(C.k,v)
v=new A.a2C(s,w,new A.aB2(s),s.gaF6(),x.fx,x.fy,s.gazC(),s.gaEU(),s.gaET(),u,t,C.k,new B.cs(!1,v))
w=v.Q=B.cq(C.u0,null,w,null,null,s)
w.cv()
w.dK$.D(0,v.ga5r())
s.d!==$&&B.aJ()
s.d=v
t=B.a([u,t],y.g)
s.e!==$&&B.aJ()
s.e=new B.oI(t)
v.LS(s.a.w,s.gec())
s.f.uQ(v.as,s.gec())
s.w=!0
w=A.bjU(x.cy,x.db,x.cx)
s.CW=w
$.a6.y2$.push(new A.aB3(s))},
gasH(){this.gis()
var x=this.CW
x===$&&B.b()
return x.a},
a9E(){var x,w,v,u,t,s=this
s.gis()
s.a.toString
x=s.gasH()
if(x==null)return
try{w=x.ajS()
if(y.x.b(w))w.hH(new A.aAS(s))}catch(t){v=B.ae(t)
u=B.aG(t)
s.w8(D.jM,v,u,"soundPlayer.warmUp")}},
aEV(){var x,w,v,u,t,s,r,q=this
q.a.toString
if(q.gis().e!==D.rn){x=q.d
x===$&&B.b()
w=q.f.e.p(0,x.as)}else w=!0
if(q.c!=null&&w){x=q.d
x===$&&B.b()
q.f.ai4(x.as,q.zb(q.gis()))}v=q.r
if(q.c!=null&&v!=null){x=q.f
u=q.d
u===$&&B.b()
u=x.aT4(u.as,q.gec(),v)
t=u.length
s=0
for(;s<u.length;u.length===t||(0,B.u)(u),++s)x.ai4(u[s],q.zb(q.gis()))}x=q.d
x===$&&B.b()
r=x.as
u=q.f
if(new A.Ep(B.e0(u.e,y.S),y.a).cX(0,new A.aAP(r)))q.y=!0
if(!u.aSC(x.as,q.gec(),!0))$.a6.y2$.push(new A.aAQ(q))},
a5x(){var x,w=this
w.a.toString
w.aEs(null)
x=w.cy
if(x!=null&&w.c!=null&&!w.gvX()){w.cy=null
w.MF(x)}if(w.y)w.tv(!0)},
aBL(d){var x,w=this,v=w.r
if(v==null){w.r=d
return}if(v.j(0,d))return
w.r=d
x=w.d
x===$&&B.b()
w.f.Jw(x.as,w.gec())
w.tv(A.bmR(v,d))},
aKl(){var x,w=this
w.gis()
x=w.ay
if(x===w.ch)return
w.ch=x
w.a0w()},
a0w(){var x,w=this,v=w.gis(),u=w.d
u===$&&B.b()
if(w.ch)w.gis()
x=w.gis()
u.aYo(x.fr,v.fx,v.fy)},
cb(){var x,w,v,u,t,s=this
s.dP()
x=s.c
x.toString
x=B.bE(x,C.cq)
w=x==null?null:x.b
v=s.ax
s.ax=w
if(v!=null&&w!==v){x=s.d
x===$&&B.b()
s.f.Jw(x.as,s.gec())
s.tv(!0)}u=s.Q0()
x=s.cx
if(x!=null&&u!==x){s.cx=u
if(s.gvX()){x=s.d
x===$&&B.b()
x.aaU()}t=s.cy
s.cy=null
x=t==null?null:t.V9(D.Ps)
s.MF(x==null?D.Ps:x)}s.cx=u
x=s.c
x.toString
x=B.bE(x,C.c_)
x=x==null?null:x.ax
s.ay=x===!0
s.aKl()},
Q0(){this.a.toString
switch(0){case 0:break}return!1},
bl(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this
a1.bK(a2)
x=a2.c
w=a1.a.c
if(x!==w){v=x.a
if(v===a1)x.a=null}w.a=a1
x=a2.e
u=x===a1.as?a1.at:x.gagN()
t=a1.gis()
s=a1.ch
x=a1.ay
a1.ch=x
if(t.fr.a!==u.fr.a||t.fx!==u.fx||t.fy!==u.fy||x!==s)a1.a0w()
x=t.c===u.c
w=a1.zb(t)
v=a1.zb(u)
r=t.cx
q=r===u.cx
p=t.cy
o=p===u.cy
n=t.db
m=n!==u.db
l=!x||!q||!o||m
if(l){l=a1.w
k=!1
if(l)if(x){x=!q||!o||m
if(x)a1.CW===$&&B.b()}else x=k
else x=k
if(x){q=a1.CW
q===$&&B.b()
q.aYh(p,n,r)}else{if(l){q=a1.CW
q===$&&B.b()
q.l()}a1.w=!0
r=A.bjU(p,n,r)
a1.CW=r}j=!x}else j=!1
if(!j)a1.a.toString
if(j)a1.a9E()
x=a1.a
r=x.w
if(r!==a2.w){q=a1.d
q===$&&B.b()
i=r!==q.as}else i=!1
x=x.r
h=a1.Q0()
r=a1.cx
g=r!=null&&h!==r
a1.cx=h
r=a1.a
f=r.y!==a2.y||g
if(x!==a2.r||f||i){e=new A.SO(i?r.w:null,f)
x=!1
if(a1.gvX())if(!f){x=a1.d
x===$&&B.b()
d=x.as
a0=x.ay?d+1:d-1
x=d<a1.gec()&&a0>=0&&a0<a1.gec()}w=a1.cy
if(x){x=w==null?null:w.V9(e)
a1.cy=x==null?e:x
x=a1.d
x===$&&B.b()
a1.f.uQ(x.as,a1.gec())}else{a1.cy=null
if(a1.gvX()){x=a1.d
x===$&&B.b()
x.aaU()}x=w==null?null:w.V9(e)
a1.MF(x==null?e:x)}}else{x=a1.f
r=a1.d
r===$&&B.b()
x.uQ(r.as,a1.gec())
if(w!==v){x.Jw(r.as,a1.gec())
a1.tv(!0)}}},
MF(d){var x,w,v=this,u=v.d
u===$&&B.b()
x=u.as
w=d.a
if(w==null)w=x
u.LS(w,v.gec())
if(!(d.b||u.as!==x)){w=v.f
w.abf(u.as,v.gec())
w.uQ(u.as,v.gec())
w.Jw(u.as,v.gec())
v.tv(!0)
v.V(new A.aAJ())
return}w=v.f;++w.Q;++w.ay
w.ax=!1
w.cx=w.CW=w.ch=null
w.dy=1
w.dx=!0
w.as.W(0)
w.at.W(0)
w.fr.W(0)
w.e.W(0)
w.f.W(0)
w.b.W(0)
w.aaV()
w.adA()
w.a.W(0)
w.uQ(u.as,v.gec())
$.a6.y2$.push(new A.aAK(v))
v.V(new A.aAL())},
l(){var x=this,w=x.a.c,v=w.a
if(v===x)w.a=null
v=x.d
v===$&&B.b()
v.l()
v=x.f
v.y=!0;++v.Q;++v.ay
v.ax=!1
v.cx=v.CW=v.ch=null
v.dy=1
v.dx=!0
v.as.W(0)
v.at.W(0)
v.fr.W(0)
v.e.W(0)
v.f.W(0)
v.b.W(0)
v.aaV()
v.adA()
v.a.W(0)
if(x.w){v=x.CW
v===$&&B.b()
v.l()}x.aqm()},
a5C(d){var x,w=this
w.a.ax.$1(d)
w.a.toString
x=w.f
x.abf(d,w.gec())
x.uQ(d,w.gec())
w.tv(!0)},
zb(d){var x,w,v=this.c
v.toString
v=B.bE(v,C.cq)
x=v==null?null:v.b
if(x==null)x=1
switch(d.c.a){case 2:v=C.c.a0(x,1,1.25)
break
case 1:v=C.c.a0(x,1,2)
break
case 0:v=x
break
default:v=null}w=this.r
if(w==null)return v
return this.f.Tq(w,v)},
gvX(){var x,w=this.d
w===$&&B.b()
if(!w.ch){x=w.Q
x===$&&B.b()
x=x.r
w=x!=null&&x.a!=null||w.id}else w=!0
return w},
aEE(d){var x,w=this
if(w.gis().e!==D.kaO)return!1
x=w.d
x===$&&B.b()
w.f.afM(x.as)
if(d instanceof B.kR)w.tv(!0)
return!1},
tv(d){var x=this
x.y=!0
x.Q=x.Q||d
if(x.z||x.gvX())return
x.z=!0
$.a6.y2$.push(new A.aAR(x))
$.a6.kV()},
Ev(d){var x,w,v=this
if(v.c==null)return
x=v.zb(v.gis())
w=v.d
w===$&&B.b()
v.f.HA(w.as,v.gec(),new A.aAM(),v.a.y!==D.n9,d,!0,x)},
zB(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.gis()
n.a.toString
A:{q=D.n8===d||D.jL===d||D.IT===d||D.rl===d||D.rk===d||D.rm===d
break A}if(q)q=m.cx===D.i1
else q=!1
if(q)return
x=m.dy
if(d===D.jM&&x!=null){try{q=h==null?1:h
w=x.ahy(q)
if(y.x.b(w))w.hH(new A.aAN(n,d))}catch(p){v=B.ae(p)
u=B.aG(p)
n.w8(d,v,u,"soundPlayer")}return}try{q=n.CW
q===$&&B.b()
o=n.d
o===$&&B.b()
t=q.aVs(d,e,o.as,f,g,h)
if(y._.b(t))t.hH(new A.aAO(n,d))}catch(p){s=B.ae(p)
r=B.aG(p)
n.w8(d,s,r,"effectHandler")}},
azD(d){var x=null
return this.zB(d,x,x,x,x)},
azF(d,e){return this.zB(d,null,null,null,e)},
azE(d,e){return this.zB(d,e,null,null,null)},
azG(d,e,f,g){return this.zB(d,e,f,g,null)},
w8(d,e,f,g){this.a.toString},
Fx(d){var x=this
if(!x.a0W(d))return
x.a.toString
x.Lm(d)
x.a5x()},
a0W(d){var x,w=!1
if(d>=0)if(d<this.gec()){x=this.d
x===$&&B.b()
if(d!==x.as)w=!(x.k1||x.ch||x.go||x.id)}return w},
aEs(d){return},
aF3(d,e){var x,w,v,u,t,s,r,q,p=this
if(e instanceof B.tl)return C.e6
x=$.eA.k3$
x===$&&B.b()
x=x.a
w=B.l(x).i("b7<2>")
if(!(new B.b7(x,w).p(0,C.hP)||new B.b7(x,w).p(0,C.jB)))v=new B.b7(x,w).p(0,C.hQ)||new B.b7(x,w).p(0,C.jC)||new B.b7(x,w).p(0,C.hR)||new B.b7(x,w).p(0,C.jD)
else v=!0
if(v)return C.e6
u=e.b
t=new B.b7(x,w).p(0,C.ea)||new B.b7(x,w).p(0,C.eS)
x=p.cx
s=x===!0
r=s?C.d_:C.d0
q=s?C.d0:C.d_
x=!0
if(!u.j(0,r))if(!u.j(0,C.hN))x=u.j(0,C.mK)&&!t
if(x)p.JG()
else{x=!0
if(!u.j(0,q))if(!u.j(0,C.hO))x=u.j(0,C.mK)&&t
if(x)p.Ki()
else if(u.j(0,C.eR))p.Fx(0)
else if(u.j(0,C.eQ))p.Fx(p.gec()-1)
else return C.e6}return C.fo},
JG(){this.gis()
var x=this.d
x===$&&B.b()
this.Fx(x.as+1)},
Ki(){this.gis()
var x=this.d
x===$&&B.b()
this.Fx(x.as-1)},
Lm(d){return this.alT(d)},
alT(d){var x=0,w=B.A(y.H),v,u=this
var $async$Lm=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:if(!u.a0W(d)){x=1
break}u.V(new A.aB0(u,d))
u.a5C(d)
case 1:return B.y(v,w)}})
return B.z($async$Lm,w)},
F(d){return B.ev(new A.aAZ(this))}}
A.ad1.prototype={
avb(d){var x=this.r
return new B.aU(x.a,x.b,d,null)},
F(d){var x,w,v,u,t=this,s=null,r=t.f,q=t.e,p=r.h(0,q),o=t.c,n=t.avb(o.$2(d,q)),m=B.a([],y.p),l=B.aQ(y.S)
if(q>0)l.D(0,q-1)
if(q<t.d-1)l.D(0,q+1)
q=B.cj(l,l.r,l.$ti.c)
l=t.r
x=l.a
l=l.b
w=q.$ti.c
while(q.n()){v=q.d
if(v==null)v=w.a(v)
u=r.h(0,v)
if(u==null)continue
m.push(new A.pZ(new B.fD(new B.aU(x,l,o.$2(d,v),s),u),!0,s))}r=B.S(m,y.l)
r.push(new B.n4(t.w,new A.aV4(t),new B.fD(new B.dv(t.y,n,s,y.T),p),s,y.d))
return B.d7(C.aL,r,C.G,C.el,s)}}
A.SO.prototype={
V9(d){var x=d.a
if(x==null)x=this.a
return new A.SO(x,this.b||d.b)}}
A.R4.prototype={
cz(){this.dt()
this.df()
this.fD()},
l(){var x=this,w=x.bR$
if(w!=null)w.P(x.gfm())
x.bR$=null
x.aK()}}
A.ao3.prototype={
aMM(d,e){var x=this
if(!x.d)return
x.a=C.c.a0(d,0,1)
x.b=C.c.a0(e,0,1)
x.c.push(x.a)},
BF(d){return this.aRo(d)},
aRo(d){var x=0,w=B.A(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$BF=B.B(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!s.d||s.c.length===0){x=1
break}p=s.f
o=s.c
r=B.kC(o,!0,y.i)
q=J.cz(r)*5
C.b.W(o)
s.e=d
if(!s.d||p!==s.f){x=1
break}u=4
x=7
return B.v(A.alf(r,s.b,q),$async$BF)
case 7:u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:x=!s.d||p!==s.f?8:9
break
case 8:u=11
x=14
return B.v(A.V4(),$async$BF)
case 14:u=2
x=13
break
case 11:u=10
l=t.pop()
x=13
break
case 10:x=2
break
case 13:case 9:case 1:return B.y(v,w)
case 2:return B.x(t.at(-1),w)}})
return B.z($async$BF,w)},
cF(){var x=0,w=B.A(y.H),v,u=2,t=[],s=this,r,q
var $async$cF=B.B(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(!s.d){x=1
break}s.d=!1;++s.f
C.b.W(s.c)
s.a=0
s.b=0.45
u=4
x=7
return B.v(A.V4(),$async$cF)
case 7:u=2
x=6
break
case 4:u=3
q=t.pop()
x=6
break
case 3:x=2
break
case 6:case 1:return B.y(v,w)
case 2:return B.x(t.at(-1),w)}})
return B.z($async$cF,w)}}
A.tH.prototype={}
A.tG.prototype={
j(d,e){var x,w=this
if(e==null)return!1
if(w!==e)x=e instanceof A.tG&&B.C(w)===B.C(e)&&w.a===e.a&&w.c===e.c&&w.d===e.d&&w.e===e.e&&w.r===e.r&&w.w===e.w&&w.x===e.x&&w.z===e.z&&w.Q===e.Q&&w.ax===e.ax&&w.ay===e.ay&&w.ch===e.ch&&w.CW===e.CW
else x=!0
return x},
gv(d){var x=this
return C.c.gv(x.a)^C.c.gv(0.5)^C.c.gv(x.c)^C.c.gv(x.d)^C.c.gv(x.e)^C.c.gv(0.08)^C.c.gv(x.r)^C.d.gv(x.w)^C.c.gv(x.x)^C.d.gv(18)^C.d.gv(x.z)^C.d.gv(x.Q)^C.d.gv(100)^C.c.gv(0.05)^C.c.gv(x.ax)^C.c.gv(x.ay)^C.c.gv(x.ch)^C.c.gv(x.CW)}}
A.aBd.prototype={
aWc(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.a,w=d,v=0,u=1,t=0,s=0;s<e;++s){r=g*w
q=C.c.af(r)&255
p=r-C.c.af(r)
o=(x[q]&1)===0?p:-p
n=p-1
n=(x[q+1]&1)===0?n:-n
v+=(o+p*p*p*(p*(p*6-15)+10)*(n-o))*u
t+=u
u*=f
w*=2}return(v/t+1)/2}}
A.DN.prototype={}
A.aJw.prototype={
da(d){var x,w,v,u,t,s,r,q=this,p=A.aop(),o=p.cC(q.d).a,n=C.d.b5(o,1000)
if(!q.e){q.e=!0
q.d=p
q.x=d
o=d<q.c
q.w=o
q.y=o?q.b:0
return D.kk8}x=q.c
if(d<x){if(q.w)q.f=C.c.a0(q.f+n*0.0015,0,1)
else{o=q.y+=n
if(o>q.b){q.w=!0
q.f=C.c.a0(o*0.0015,0,1)}}q.x=d
q.d=p
o=q.f
return new A.DN(o*0.12,o*-0.15)}q.y=0
if(q.w&&d>x){q.w=!1
w=q.f
q.f=0
q.r=w*0.5
q.x=d
q.d=p
return new A.DN(w*0.35,w*0.25)}q.w=!1
q.f=0
v=Math.abs(d-q.x)
q.x=d
q.d=p
if(q.r>0.001){u=C.c.a0(o/16666.666666666668,0,60)
o=q.r=q.r*Math.pow(0.85,u)
t=0+o*0.3
s=0+o*0.15}else{q.r=0
t=0
s=0}if(v>0.22){r=C.c.a0(v*1.4,0,0.45)
t+=r*0.15
s+=r*0.2}return new A.DN(C.c.a0(t,0,0.5),C.c.a0(s,-0.3,0.3))}}
A.aox.prototype={
aYh(d,e,f){var x=this
if(x.c===f&&x.d===d&&x.e===e)return
x.c=f
x.d=d
x.e=e
x.x=A.bmn(f)
x.as.W(0)
if(f===D.i1)x.z.cF()
x.PM()
x.A8()},
PM(){var x=this,w=x.r,v=x.e
x.w=A.bCA(x.f,w)*v.gaYs()},
A8(){var x=0,w=B.A(y.H),v=this,u
var $async$A8=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:x=2
return B.v(A.ale(),$async$A8)
case 2:u=e.ap(v.d)
v.r=u
v.PM()
if(u===D.fm)v.z.cF()
return B.y(null,w)}})
return B.z($async$A8,w)},
aVs(d,e,f,g,h,i){var x,w,v,u,t=this
A:{if(D.n8===d||D.jL===d||D.rk===d||D.IT===d||D.rl===d||D.rm===d){x=!0
break A}if(D.jM===d){x=!1
break A}x=null}if(x&&t.c===D.i1){x=t.z
if(x.d)x.cF()
return B.dB(null,y.H)}switch(d.a){case 0:break
case 1:t.z.cF()
t.Q=0
x=t.as
w=x.h(0,f)
if(w!=null){w.d=0
w=w.c
w.e=!1
w.r=w.f=0
w.w=!0
w.y=w.x=0
w.d=A.aop()}x.ep(0,new A.aoA(f))
break
case 2:if(t.r===D.fm)v=A.a3_(0.4,t.w)
else{x=t.c
w=e==null?90:e
v=A.bNv(w,t.w,x)}A.GE(8,v,0.22)
break
case 3:case 4:if(h!=null){x=e==null?60:e
t.aAD(f,g==null?0.5:g,h,x)}break
case 5:x=t.r
w=t.w
u=x===D.fm?new B.Fz(8,A.a3_(0.34,w),0.5):A.bNu(t.c,w)
A.GE(u.a,u.b,u.c)
break
case 6:t.aHb(i==null?1:i)
break}},
aAD(a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.as.c7(a0,new A.aoy(j,a0)),h=C.c.a0(a2,0,1),g=j.y,f=i.a,e=Math.abs(a3*0.1)/g,d=C.c.a0(e*10,0,1)
a2=i.b.aWc(f.x,f.w,f.r,i.d+=e)
g=Math.exp(-f.a*(h-0.5))
x=Math.sin(h*3.141592653589793)
w=h>0.75?(h-0.75)*0.4:0
v=C.c.a0(1/(1+g)*0.3+x*f.c*0.3+w,0,1)
u=A.bCm(f.e,f.d,0.08,d)
g=i.c
g.b=100
g.c=0.05
t=g.da(d)
s=v>0.75?(v-0.75)*0.4:0
r=C.c.a0(Math.pow(C.c.a0(d*0.35+u*0.32+a2*0.25+s,0,1),0.7),0.05,1)
g=t.a
if(g>0.001)r=C.c.a0(r+g*(1-r),0,1)
A.bCn(u,f.Q,f.z,v)
q=C.c.a0(d*0.5+a2*0.4+0.1,0,1)
g=t.b
if(g!==0)q=C.c.a0(q+g,0,1)
p=C.c.a0(a1,0,1)
g=j.c
o=A.bO6(j.w,g,r,q,p)
g=o.a
if(g<=0||o.b<=0)return
if(j.r!==D.qa){j.awM(g,o.c,p)
return}n=Date.now()
x=j.z
if(!x.d){++x.f
x.d=!0
C.b.W(x.c)
x.e=x.a=0}for(m=o.b,l=o.c,k=0;k<m;++k)x.aMM(g*(1-k*0.08),l)
if(x.d&&x.c.length!==0&&n-x.e>=30)x.BF(n)},
awM(d,e,f){var x=Date.now(),w=this.Q,v=C.c.a0(f,0,1)
if(x-w<C.c.aE(84-48*(v*v*(3-2*v))))return
this.Q=x
A.GE(10,C.c.a0(d,0.05,0.95),C.c.a0(e,0.2,0.95))},
aHb(d){var x,w
try{x=this.a.ahy(d)
if(y.x.b(x))x.hH(new A.aoz())}catch(w){}},
l(){var x=this
if(x.b)x.a.l()
x.as.W(0)
x.z.cF()}}
A.aoB.prototype={
ajS(){var x=this.d
return x==null?this.d=this.zk():x},
zk(){var x=0,w=B.A(y.H),v,u=this,t,s,r,q,p,o,n
var $async$zk=B.B(function(d,e){if(d===1)return B.x(e,w)
for(;;)switch(x){case 0:if(!u.b){x=1
break}t=u.c,s=y.N,r=y.K,q=y.y,p=0
case 3:if(!(p<2)){x=5
break}o=D.dmR[p]
if(u.f){x=1
break}x=6
return B.v(A.AT("load",B.am(["id",t,"asset",o],s,r),q),$async$zk)
case 6:n=e
x=n===!0?7:8
break
case 7:x=u.f?9:10
break
case 9:x=11
return B.v(A.AT("unload",B.am(["id",t],s,r),y.H),$async$zk)
case 11:x=1
break
case 10:u.e=!0
x=1
break
case 8:case 4:++p
x=3
break
case 5:case 1:return B.y(v,w)}})
return B.z($async$zk,w)},
ahy(d){var x=this
if(x.f||!x.b)return
if(!x.e){x.ajS()
return}A.AT("play",B.am(["id",x.c,"volume",C.c.a0(C.c.a0(isFinite(d)?d:0,0,1)*0.4,0.04,0.22)],y.N,y.K),y.y)},
l(){var x,w=this
if(w.f)return
w.f=!0
x=w.e=!1
if(w.d!=null?w.b:x)A.AT("unload",B.am(["id",w.c],y.N,y.K),y.H)}}
A.B2.prototype={
a8(){return new A.PI(null,null)},
aVR(){return this.c.$0()}}
A.PI.prototype={
aM(){var x,w=this
w.bb()
x=B.cq(C.a7,null,C.dA,C.pm,null,w)
w.d!==$&&B.aJ()
w.d=x
x=B.d4(C.e_,x,null)
w.e!==$&&B.aJ()
w.e=x},
l(){var x=this.d
x===$&&B.b()
x.l()
this.arn()},
awx(d){var x=this.d
x===$&&B.b()
x.f=C.pm
x.d0()},
awz(d){var x
this.a.aVR()
x=this.d
x===$&&B.b()
x.e=C.dA
x.eS()},
awv(){var x=this.d
x===$&&B.b()
x.e=C.dA
x.eS()},
F(d){var x,w,v,u=this,t=null,s=B.L(d).ax.a===C.ah?C.r:C.t,r=u.a,q=r.d,p=q?0:t
q=q?t:0
x=r.e
w=r.f
r=r.r
v=u.e
v===$&&B.b()
return B.iF(0,B.bl(t,!0,t,B.hd(C.cV,B.hu(v,new A.aRd(u,s),t),C.ai,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gawu(),u.gaww(),u.gawy(),t,t,t,!1,C.bJ),!1,t,t,t,!1,t,!1,t,t,t,r,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t,p,q,0,x)}}
A.TP.prototype={
l(){var x=this,w=x.c6$
if(w!=null)w.P(x.ghF())
x.c6$=null
x.aK()},
cz(){this.dt()
this.df()
this.hG()}}
A.Lc.prototype={
a8(){return new A.R3()}}
A.R3.prototype={
l(){var x,w,v
if(this.r){x=this.a
w=x.c
v=x.e
$.a6.y2$.push(new A.aWo(w,v))
$.a6.kV()}this.aK()},
F(d){var x=this
return B.pN(C.cV,C.t8,null,x.gaF9(),x.gaFb(),x.gaFd(),null,null,x.gaFf())},
aDy(d){var x,w,v=this.c
if(v==null)return d
try{x=y.B.a(v.ga6())
if(x==null||x.y==null)return d
v=x.f3(d)
return v}catch(w){return d}},
aFc(d){var x,w=this
if(w.c==null)return
if(w.d!=null)return
w.d=d.gbO()
w.f=w.e=0
w.r=!1
x=new B.h2(d.gdA(),B.bd(20,null,!1,y.F))
w.w=x
x.nE(d.gfz(),d.gex())},
aFe(d){var x,w,v,u,t,s=this
if(s.c==null)return
if(d.gbO()!==s.d)return
s.e=s.e+d.gn3().a
s.f=s.f+d.gn3().b
x=s.w
if(x!=null)x.nE(d.gfz(),d.gex())
w=s.aDy(d.gcj())
if(!s.r){x=s.e
v=s.f
u=s.a
if(!A.bCi(u.d,x,v))return
x=u.c
if(x.go||x.id){s.PY()
return}s.r=!0
x.aNo()
x=s.a.c
v=d.gfz()
u=d.gcj()
if(!x.aVh(new B.jC(u,w,v,null),s.a.e,s.e)){s.a.c.r2()
s.PY()}return}x=s.e
v=s.f
u=s.a
if(A.bmg(u.d,x,v)){s.NY(d.gbO(),!0)
return}x=u.c
v=d.gfz()
u=d.gn3()
t=d.gn3()
t=t.b===0?t.a:null
x.aVi(B.rW(u,d.gcj(),null,w,t,v),s.a.e)},
aFg(d){if(this.c==null)return
this.NY(d.gbO(),!1)},
aFa(d){if(this.c==null)return
this.NY(d.gbO(),!0)},
NY(d,e){var x,w,v,u,t=this
if(t.c==null)return
if(d!==t.d)return
if(t.r){if(e){x=t.a
x.c.agT(x.e)}else{x=t.w
w=x==null?null:x.yr()
if(w==null)w=C.dh
x=t.a
v=x.c
u=w.a
u=u.b===0?u.a:null
v.aVa(new B.hy(C.k,C.k,w,u),x.e)}t.a.c.r2()}t.PY()},
PY(){var x=this
x.d=null
x.r=!1
x.f=x.e=0
x.w=null}}
A.LS.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
j(d,e){var x=this
if(e==null)return!1
return e instanceof A.LS&&x.d.j(0,e.d)&&x.c.j(0,e.c)&&x.b.j(0,e.b)&&x.a.j(0,e.a)},
gv(d){var x=this
return B.X(x.a,x.b,x.c,x.d,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
var z=a.updateTypes(["~()","t(F?)","~(MH)","~(MI)","~(De)","~(hH)","~(t)","~(l2)","~(m4)","c(K,j)","fm(l2)","dd(m4)","~(j)","t(hM)","~(lv{intensity:j?,resistance:p?,texture:p?,volume:p?})","kA(dW,jJ)","CC(K,c?)","pZ(K,p,c?)","t(j,tH)","tH()","~(uo)","~(up)","~(mI)","~(q7)","~(mJ)","~(mH)","ai()","fQ<0^>({debugLabel:d?})<a1<V>>"])
A.aUc.prototype={
$0(){},
$S:0}
A.aWu.prototype={
$0(){return this.a.w=this.b},
$S:0}
A.aWs.prototype={
$0(){var x=this.a
x.d=this.b
x.r=0
x.w=!1},
$S:0}
A.aWt.prototype={
$0(){var x=this.a,w=x.r
if(w>0){--w
x.r=this.b===D.tZ?1+C.d.b5(w,2):1+w*2}x.e=this.b
x.w=!1},
$S:0}
A.aWB.prototype={
$2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=a4.b,a2=a1<560&&a4.d>a1
a1=a2?C.a4:C.aT
x=B.cF(12)
w=d.a
v=w.d
u=w.e
t=w.gOT()
s=w.r
r=w.e===D.tZ?D.n9:D.kaP
q=w.w
p=d.b
o=p.guR()
q=A.bmf(a0,0.4,0.4,0.15,C.lf,a0,p.guJ(),a0,o,0.1,a0,!0,!0,!0,!0,!q,!1,0,0,0.2,0.95,0.85,D.jj,D.wx,D.IU,!1,a0,1,D.vD,!0,!0,new A.aWw(),0.5,0.35,!0,a0,D.rn,a0,!1,a0,0.15)
o=p.guR()
o=B.iF(0,B.cc(new A.QS(D.WJ,o,w.r>0?new A.aWx(w):a0,a0),a0,a0),a0,a0,8,a0,0,a0)
n=p.guJ()
m=y.p
n=B.bg(new B.aL(C.hk,B.bjw(x,B.d7(C.aL,B.a([new A.Lg(w.f,q,w.gatH(),t,s,r,new A.aWy(w),new B.ci(new B.h(v,u),y.R)),o,B.iF(0,B.cc(new A.QS(C.qb,n,w.r<w.gOT()-1?new A.aWz(w):a0,a0),a0,a0),a0,a0,a0,8,0,a0)],m),C.G,C.aW,a0)),a0),1,a0)
x=a2?a0:192
v=a2?276:a0
u=d.c
t=u.a
s=t.h(0,100)
if(a2){r=t.h(0,200)
r.toString
r=new B.cA(new B.aX(r,1,C.y,-1),C.l,C.l,C.l)}else{r=t.h(0,200)
r.toString
r=new B.cA(C.l,C.l,C.l,new B.aX(r,1,C.y,-1))}q=p.gVD()
o=u.b
l=o.h(0,950)
l.toString
l=B.bg(B.R(q,a0,a0,a0,a0,B.cn(17,1.35,l),a0,a0,a0),1,a0)
q=B.b5(a3,C.b6,y.G)
q.toString
q=q.gbn()
q=B.b1(B.a([l,B.j0(a0,a0,a0,B.eb(C.wA,o.h(0,700),a0,a0,a0),a0,a0,a0,B.Bu(a3),a0,a0,a0,a0,q)],m),C.o,C.h,C.i,0)
l=B.a([],m)
for(k=[new B.bN("today",C.qd,p.gKG()),new B.bN("sky",C.qe,p.gWB())],j=u.d,i=0;i<2;++i){h={}
g=k[i]
h.a=null
h.a=g.a
f=t.h(0,200)
e=j.h(0,500)
e.toString
f=B.yp(a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,C.fh,a0,a0,a0,a0,a0,B.c5().$6$color$fontFeatures$fontSize$fontWeight$height$letterSpacing(e,C.R,13,C.A,$.af?1.45:1.3,a0),a0)
l.push(B.bf3(B.eb(g.b,a0,a0,a0,18),B.R(g.c,a0,a0,a0,a0,a0,a0,a0,a0),new A.aWA(h,a3),f))}t=B.a([q,C.av,A.br6(a2,l),C.an,new A.agp(a2,w.d,w.gaJo(),u,p,a0)],m)
if(!a2){q=p.gajM()
l=o.h(0,500)
l.toString
C.b.N(t,B.a([C.av,B.R(q,a0,a0,a0,a0,B.aj(l,13,C.A,1.3,a0),a0,a0,a0)],m))}t.push(C.av)
t.push(new A.aiG(w.e,w.gaJv(),u,p,a0))
t.push(C.an)
w=d.d
if($.af)w=B.b_(w)
o=o.h(0,600)
o.toString
t.push(B.bl(a0,a0,a0,B.R(w,a0,a0,a0,a0,B.aj(o,13,C.j,1.4,a0),C.bh,a0,a0),!1,a0,a0,a0,!1,a0,!1,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0))
return B.bkw(B.a([n,B.bH(a0,B.wS(t,C.aw,C.a4),C.q,a0,a0,new B.bX(s,a0,r,a0,a0,a0,C.Z),a0,v,a0,D.Vz,a0,a0,x)],m),C.aq,a1,a0,C.h,C.i,0,a0,a0,C.eZ)},
$S:218}
A.aWy.prototype={
$1(d){var x=this.a
return x.V(new A.aWv(x,d))},
$S:8}
A.aWv.prototype={
$0(){var x=this.a
x.r=this.b
x.w=!1},
$S:0}
A.aWw.prototype={
$2(d,e){var x,w=$.af,v=C.d.k(d+1)
w=w?B.b_(v):v
x=$.af
v=C.d.k(e)
x=x?B.b_(v):v
return w+" / "+x},
$S:930}
A.aWx.prototype={
$0(){var x=this.a.f.a
if(x!=null)x.Ki()
return null},
$S:0}
A.aWz.prototype={
$0(){var x=this.a.f.a
if(x!=null)x.JG()
return null},
$S:0}
A.aWA.prototype={
$0(){return B.iZ(this.b,"/panchang/"+this.a.a,y.f)},
$S:0}
A.b1j.prototype={
$1(d){var x,w=null,v=this.a,u=d===v.d,t=B.cF(12),s=u?v.f.d.h(0,500):C.J,r=B.cF(12),q=v.f,p=q.d.h(0,500)
p.toString
p=B.rD(p,1)
x=v.PD(d)
if(u)q=B.aj(B.L(this.b).ax.a===C.ah?C.hc:C.dZ,15,C.A,1.4,w)
else{q=q.b.h(0,800)
q.toString
q=B.aj(q,15,C.j,1.5,w)}return B.bl(w,!0,w,B.dM(!1,t,!0,B.bH(C.I,B.R(x,w,w,w,w,q,w,w,w),C.q,w,w,new B.bX(s,w,p,r,w,w,C.Z),w,w,w,C.dB,w,w,w),w,!0,w,w,w,w,w,w,w,w,new A.b1i(v,d),w,w,w,w,w,w,w),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w)},
$S:z+10}
A.b1i.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
A.b53.prototype={
$1(d){var x=null,w=this.a,v=d===w.c,u=v?w.e.a.h(0,50):C.J,t=B.cF(12),s=B.cF(12),r=w.PD(d),q=w.e.b
if(v){q=q.h(0,950)
q.toString
q=B.aj(q,13,C.j,1.4,x)}else{q=q.h(0,500)
q.toString
q=B.aj(q,13,C.j,1.4,x)}return B.bg(B.bl(x,!0,x,B.ew(!1,C.Y,!0,t,B.dM(!1,s,!0,B.bH(C.I,B.R(r,x,x,x,x,q,x,x,x),C.q,x,D.Q5,x,x,x,x,x,x,x,x),x,!0,x,x,x,x,x,x,x,x,new A.b52(w,d),x,x,x,x,x,x,x),C.q,u,0,x,x,x,x,x,C.bB),!1,x,x,x,!1,x,!1,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,v,x,x,x,x,x,x,x),1,x)},
$S:z+11}
A.b52.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
A.aAH.prototype={
$1(d){var x=this
return x.a.ax7(x.b,x.c,x.d)},
$S:179}
A.aAG.prototype={
$1(d){var x,w,v=this.a
if(v.k4||this.b!==v.k3)return
v.id=!1
x=v.ay
w=v.as
if(x)v.as=w+1
else v.as=w-1
v.at=0
v.ch=!1
x=v.Q
x===$&&B.b()
x.st(0)
v.cy=v.cx=!1
v.fx=v.fr=v.dy=0
v.fy=null
v.d.$1(v.as)
v.c.$0()
v.x.$0()},
$S:5}
A.bae.prototype={
$1(d){return Math.asin(C.c.a0(C.c.a0(d-this.a,0,1/0)/this.b,0,1))},
$S:1}
A.aAF.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
if(d===0)return
x=m.a.r
w=x+d
v=Math.min(x,w)
u=Math.max(x,w)
if(u-v<0.5)return
t=new B.w(v,0,u,m.b.b)
x=m.c
s=x.a
J.aR(s.save())
s.clipRect(B.d_(t),$.la()[1],!0)
$.a0()
r=B.aI()
r.a=m.d
if(m.e)r.r=m.f.bf(m.r*0.5).gt()
else{q=d>0
p=q?C.bm:C.bD
o=q?C.bD:C.bm
n=m.f
r.sim(new B.id(p,o,C.bi,B.a([n.bf(m.r),n.bf(0)],y.O),null,null).me(t))}x.eY(t,r)
s.restore()},
$S:98}
A.ba2.prototype={
$2(d,e){var x=this.b
return new B.i((this.a?A.brJ(x,e):A.bM8(x,e))+d,e)},
$S:86}
A.ba1.prototype={
$1(d){return new B.i(this.a-this.b.dx+d,this.c)},
$S:124}
A.b5V.prototype={
$2(d,e){return C.c.bY(d.b,e.b)},
$S:931}
A.ba4.prototype={
$2(d,e){return new B.i(this.a.CW+d,e)},
$S:86}
A.ba3.prototype={
$1(d){var x=this.a
return new B.i(x.CW-x.dx+d,this.b)},
$S:124}
A.aCG.prototype={
$2(d,e){if(!C.b.p(this.a,d)){this.b.D(0,e)
return!0}return!1},
$S:327}
A.aCH.prototype={
$2(d,e){if(!C.b.p(this.a,d)){this.b.D(0,e)
return!0}return!1},
$S:327}
A.aCI.prototype={
$2(d,e){var x=!C.b.p(this.a,d)&&d!==this.b
if(x)this.c.push(e)
return x},
$S:933}
A.aCJ.prototype={
$1(d){return!C.b.p(this.a,d)},
$S:19}
A.aCK.prototype={
$2(d,e){return!C.b.p(this.a,d)},
$S:165}
A.aCL.prototype={
$1(d){return!C.b.p(this.a,d)},
$S:19}
A.aCM.prototype={
$2(d,e){return!C.b.p(this.a,d)},
$S:165}
A.aCN.prototype={
$1(d){var x,w=d.a
if(isFinite(w)){x=d.b
w=isFinite(x)&&w>0&&x>0}else w=!1
return w},
$S:934}
A.aCE.prototype={
$0(){var x=this
return x.a.vO(x.b,x.c,x.d,x.e,x.r,x.f,x.w)},
$S:23}
A.aCF.prototype={
$0(){var x=this,w=x.a
w.NL(new A.aCD(w,x.b,x.c,x.d,w.a7S(),x.e,x.f,x.r))},
$S:0}
A.aCD.prototype={
$0(){var x=this
return x.a.vO(x.b,x.c,x.d,x.e,x.r,x.f,x.w)},
$S:23}
A.aCy.prototype={
$1(d){return this.a.$0()},
$S:123}
A.aCC.prototype={
$1(d){return this.al7(d)},
al7(d){var x=0,w=B.A(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$$1=B.B(function(e,f){if(e===1)return B.x(f,w)
for(;;)switch(x){case 0:m=u.a
if(u.b!==m.ay){x=1
break}m.ax=!1
t=m.ch
s=m.CW
r=m.cx
q=m.cy
p=m.db
o=m.dx
n=m.dy
if(m.y||q!==m.Q||m.at.a===0||t==null||s==null||r==null){x=1
break}x=3
return B.v(m.NL(new A.aCB(m,t,s,r,q,p,o,n)),$async$$1)
case 3:case 1:return B.y(v,w)}})
return B.z($async$$1,w)},
$S:935}
A.aCB.prototype={
$0(){var x=this
return x.a.vO(x.b,x.c,x.d,x.e,x.r,x.f,x.w)},
$S:23}
A.aCA.prototype={
$1(d){var x=this.a
if(x.a==null)x.a=this.b.a2N(d)},
$S:26}
A.aCz.prototype={
$1(d){var x=this.a
if(x.a==null)x.a=this.b.a2N(d)},
$S:26}
A.ba8.prototype={
$2(d,e){if(!isFinite(d))return e/2
return C.c.a0(d,0,e)},
$S:66}
A.aB2.prototype={
$0(){var x=this.a
if(x.c!=null)x.V(new A.aB1())},
$S:0}
A.aB1.prototype={
$0(){},
$S:0}
A.aB3.prototype={
$1(d){var x=this.a
if(x.c!=null){x.Ev(!0)
x.a9E()}},
$S:5}
A.aAS.prototype={
$2(d,e){this.a.w8(D.jM,d,e,"soundPlayer.warmUp")},
$S:17}
A.aAP.prototype={
$1(d){return Math.abs(d-this.a)<=1},
$S:19}
A.aAQ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Ev(!0)},
$S:5}
A.aAJ.prototype={
$0(){},
$S:0}
A.aAK.prototype={
$1(d){var x,w=this.a
if(w.c!=null){x=w.d
x===$&&B.b()
w.f.uQ(x.as,w.gec())
w.V(new A.aAI())
w.Ev(!0)}},
$S:5}
A.aAI.prototype={
$0(){},
$S:0}
A.aAL.prototype={
$0(){},
$S:0}
A.aAR.prototype={
$1(d){var x,w=this.a
w.z=!1
if(w.c==null)return
if(w.gvX())return
w.y=!1
x=w.Q
w.Q=!1
w.Ev(x)},
$S:5}
A.aAM.prototype={
$0(){},
$S:0}
A.aAN.prototype={
$2(d,e){this.a.w8(this.b,d,e,"soundPlayer")},
$S:17}
A.aAO.prototype={
$2(d,e){this.a.w8(this.b,d,e,"effectHandler")},
$S:17}
A.aB0.prototype={
$0(){var x=this.a,w=x.d
w===$&&B.b()
w.LS(this.b,x.gec())},
$S:0}
A.aAZ.prototype={
$2(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=this.a,e=f.gis(),d=f.cx=f.Q0(),a0=new A.aB_(f)
a0=d?a0:f.a.f
x=a2.d
w=isFinite(x)
v=!w||!isFinite(a2.b)
u=a2.b
t=isFinite(u)
s=t?u:B.aZ(a1,C.aX,y.w).w.a.a
r=f.a.y===D.n9?s/2:s
x=w?x:B.aZ(a1,C.aX,y.w).w.a.b
u=t?u:s
q=new B.P(s,x)
if(!f.x){f.x=!0
$.a6.y2$.push(new A.aAT(f,r,x,q))}w=f.gec()
t=f.d
t===$&&B.b()
p=t.as
o=f.e
o===$&&B.b()
p=B.a([new B.n4(t.CW,new A.aAU(),B.hu(o,new A.aAV(f,a0,e,q),new A.ad1(a0,w,p,f.f.a,q,t.y,new A.aAW(f),f.gaED(),g)),g,y.c)],y.p)
w=e.k3
o=w>0
if(o&&e.k1){n=e.R8
if(n==null)n="Previous page"
p.push(new A.B2(new A.aAX(f),!0,u*w,n,"Tap to go to previous page",g))}if(o&&e.k1){o=e.RG
if(o==null)o="Next page"
p.push(new A.B2(new A.aAY(f),!1,u*w,o,"Tap to go to next page",g))}if(e.k1)p.push(new A.Lc(t,e.k2,f.gec(),g))
m=B.d7(C.aL,p,C.G,C.el,g)
w=e.p4
w=w==null?g:w.$2(t.as+1,f.gec())
if(w==null)w="Page "+(t.as+1)+" of "+f.gec()
t=t.as
p=t<f.gec()-1?""+(t+2):g
o=t>0
n=o?""+t:g
l=t<f.gec()-1?f.guJ():g
k=o?f.guR():g
if(d)j=o?f.guR():g
else j=t<f.gec()-1?f.guJ():g
if(d)o=t<f.gec()-1?f.guJ():g
else o=o?f.guR():g
i=f.cx
i=i===!0?A.bo7(m,!0):m
f=e.p2?B.ll(!0,g,i,g,g,g,g,!0,g,g,g,f.gaF2(),g,g):i
h=B.bl(g,g,g,f,!1,g,n,g,!1,g,!1,g,g,g,g,g,g,g,g,p,g,w,g,g,g,g,g,g,g,g,k,g,g,g,g,l,g,g,j,o,g,g,g,g,g,g,g,g,g,g,g,""+(t+1))
if(v)return new B.aU(s,x,h,g)
return h},
$S:222}
A.aB_.prototype={
$2(d,e){return A.bo7(this.a.a.aTM(d,e),!0)},
$S:936}
A.aAT.prototype={
$1(d){var x,w,v=this,u=v.a,t=u.x=!1
if(u.c!=null){x=u.d
x===$&&B.b()
w=v.b
x.aYg(w)
x.aYf(v.c)
x=u.CW
x===$&&B.b()
if(isFinite(w)?w>0:t)x.y=w
u.aBL(v.d)}},
$S:5}
A.aAW.prototype={
$0(){var x=this.a.d
x===$&&B.b()
return x.ch},
$S:41}
A.aAV.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=this,p=q.a,o=p.gec(),n=p.d
n===$&&B.b()
x=n.as
w=n.y.a
v=n.ch
u=n.ay
t=n.ax
s=p.f
r=q.c
p=p.a.y
n.Q===$&&B.b()
return new A.CC(q.b,o,x,w,v,u,t,s.c,s.d,s.a,r.go,r.r,r.w,r.x,r.y,r.z,r.Q,r.as,r.at,r.a,!1,r.ax,!0,q.d,p===D.n9,r.c,e,null)},
$S:z+16}
A.aAU.prototype={
$3(d,e,f){return B.hC(f,e,null)},
$S:937}
A.aAX.prototype={
$0(){var x=this.a,w=x.d
w===$&&B.b()
if(w.as>0)x.Ki()},
$S:0}
A.aAY.prototype={
$0(){var x=this.a,w=x.d
w===$&&B.b()
if(w.as<x.gec()-1)x.JG()},
$S:0}
A.aV4.prototype={
$3(d,e,f){var x=e>0&&this.a.x.$0()
f.toString
return new A.pZ(f,x,null)},
$S:z+17}
A.aoA.prototype={
$2(d,e){return Math.abs(d-this.a)>2},
$S:z+18}
A.aoy.prototype={
$0(){return new A.tH(this.a.x,new A.aBd(A.bCo(this.b)),new A.aJw(100,0.05,A.aop()))},
$S:z+19}
A.aoz.prototype={
$1(d){},
$S:68}
A.aRd.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.e
t===$&&B.b()
x=this.b
w=B.a([x.bf(t.gt()*0.18+0.02),x.bf(0)],y.O)
u=u.a.d
t=u?C.bm:C.bD
return B.bH(v,v,C.q,v,v,new B.bX(v,v,v,v,v,new B.id(t,u?C.bD:C.bm,C.bi,w,v,v),C.Z),v,v,v,v,v,v,v)},
$S:938}
A.aWo.prototype={
$1(d){var x=this.a
x.agT(this.b)
x.r2()},
$S:5};(function aliases(){var x=A.TX.prototype
x.arw=x.l
x=A.R4.prototype
x.aqm=x.l
x=A.TP.prototype
x.arn=x.l})();(function installTearOffs(){var x=a._instance_1i,w=a._instance_1u,v=a._instance_0u,u=a._instance_2u,t=a.installInstanceTearOff,s=a._static_0,r=a.installStaticTearOff
x(A.Ep.prototype,"ghJ","p",1)
var q
w(q=A.Qs.prototype,"gaFn","aFo",2)
w(q,"gaFp","aFq",3)
w(q,"gaFl","aFm",4)
w(q,"gaCX","aCY",5)
v(q,"gFi","aA9",0)
v(q,"gFm","aBc",0)
v(q,"gOF","aCl",0)
w(q=A.R6.prototype,"ga7x","aJx",6)
w(q,"gaJo","aJp",7)
w(q,"gaJv","aJw",8)
u(q,"gatH","atI",9)
v(A.OU.prototype,"gzX","Pt",0)
v(A.TB.prototype,"gzX","Pt",0)
v(A.a2C.prototype,"ga5r","aEv",0)
v(q=A.Lh.prototype,"gaEU","aEV",0)
v(q,"gaET","a5x",0)
w(q,"gaF6","a5C",12)
w(q,"gaED","aEE",13)
t(q,"gazC",0,1,null,["$5$intensity$resistance$texture$volume","$1","$2$volume","$2$intensity","$4$intensity$resistance$texture"],["zB","azD","azF","azE","azG"],14,0,0)
u(q,"gaF2","aF3",15)
v(q,"guJ","JG",0)
v(q,"guR","Ki",0)
w(q=A.PI.prototype,"gaww","awx",20)
w(q,"gawy","awz",21)
v(q,"gawu","awv",0)
w(q=A.R3.prototype,"gaFb","aFc",22)
w(q,"gaFd","aFe",23)
w(q,"gaFf","aFg",24)
w(q,"gaF9","aFa",25)
s(A,"bVw","aop",26)
r(A,"bMr",0,null,["$1$1$debugLabel","$0","$1$0"],["bdG",function(){return A.bdG(null,y.Y)},function(d){return A.bdG(null,d)}],27,0)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.F,[A.aix,A.a2C,A.a2z,A.aCx,A.arC,A.Jg,A.Lb,A.xf,A.aAE,A.SO,A.ao3,A.tH,A.tG,A.aBd,A.DN,A.aJw,A.aox,A.aoB,A.LS])
u(A.Td,B.jX)
u(A.Ep,A.Td)
v(B.ET,[A.a2J,A.rT,A.F0,A.a2G,A.l2,A.m4,A.lv,A.ws,A.a__,A.Lf,A.a2B,A.AY,A.Le,A.Ln])
v(B.V,[A.JI,A.tE,A.OT,A.TA,A.Lg,A.B2,A.Lc])
v(B.a1,[A.TX,A.R6,A.OU,A.TB,A.R4,A.TP,A.R3])
u(A.Qs,A.TX)
v(B.rJ,[A.aUc,A.aWu,A.aWs,A.aWt,A.aWv,A.aWx,A.aWz,A.aWA,A.b1i,A.b52,A.aCE,A.aCF,A.aCD,A.aCB,A.aB2,A.aB1,A.aAJ,A.aAI,A.aAL,A.aAM,A.aB0,A.aAW,A.aAX,A.aAY,A.aoy])
v(B.ab,[A.acI,A.QS,A.agp,A.aiG,A.EE,A.a9t,A.CC,A.pZ,A.ad1])
u(A.a6c,B.cs)
v(B.rK,[A.aWB,A.aWw,A.ba2,A.b5V,A.ba4,A.aCG,A.aCH,A.aCI,A.aCK,A.aCM,A.ba8,A.aAS,A.aAN,A.aAO,A.aAZ,A.aB_,A.aAV,A.aoA,A.aRd])
v(B.kk,[A.aWy,A.b1j,A.b53,A.aAH,A.aAG,A.bae,A.aAF,A.ba1,A.ba3,A.aCJ,A.aCL,A.aCN,A.aCy,A.aCC,A.aCA,A.aCz,A.aB3,A.aAP,A.aAQ,A.aAK,A.aAR,A.aAT,A.aAU,A.aV4,A.aoz,A.aWo])
u(A.abc,B.fO)
v(B.AO,[A.CB,A.Ld])
u(A.a2A,B.AP)
u(A.Lh,A.R4)
u(A.PI,A.TP)
x(A.Td,A.aix)
w(A.TX,B.eo)
w(A.R4,B.eo)
w(A.TP,B.fE)})()
B.FZ(b.typeUniverse,JSON.parse('{"Ep":{"jX":["1"],"bt":["1"],"bb":["1"],"o":["1"],"o.E":"1"},"a2J":{"Q":[]},"rT":{"Q":[]},"JI":{"V":[],"c":[]},"Qs":{"a1":["JI"]},"acI":{"ab":[],"c":[]},"a6c":{"cs":["bM"],"an":[]},"F0":{"Q":[]},"a2G":{"Q":[]},"l2":{"Q":[]},"m4":{"Q":[]},"OT":{"V":[],"c":[]},"TA":{"V":[],"c":[]},"tE":{"V":[],"c":[]},"R6":{"a1":["tE"]},"QS":{"ab":[],"c":[]},"agp":{"ab":[],"c":[]},"aiG":{"ab":[],"c":[]},"OU":{"a1":["OT"]},"TB":{"a1":["TA"]},"EE":{"ab":[],"c":[]},"a9t":{"ab":[],"c":[]},"lv":{"Q":[]},"abc":{"fO":[]},"CB":{"an":[]},"Ld":{"an":[]},"a2A":{"an":[]},"ws":{"Q":[]},"a__":{"Q":[]},"Lf":{"Q":[]},"a2B":{"Q":[]},"AY":{"Q":[]},"Le":{"Q":[]},"Ln":{"Q":[]},"CC":{"ab":[],"c":[]},"pZ":{"ab":[],"c":[]},"Lg":{"V":[],"c":[]},"Lh":{"a1":["Lg"]},"ad1":{"ab":[],"c":[]},"B2":{"V":[],"c":[]},"PI":{"a1":["B2"]},"Lc":{"V":[],"c":[]},"R3":{"a1":["Lc"]}}'))
B.bfO(b.typeUniverse,JSON.parse('{"aix":1,"Td":1}'))
var y=(function rtii(){var x=B.aa
return{X:x("vl<p>"),r:x("hX"),J:x("it"),_:x("a7<@>"),x:x("a7<~>"),U:x("fQ<a1<V>>"),A:x("Jg"),I:x("a_w"),O:x("r<E>"),P:x("r<rT>"),u:x("r<fQ<a1<V>>>"),g:x("r<an>"),v:x("r<dx>"),C:x("r<+opacity,shift(p,p)>"),s:x("r<d>"),p:x("r<c>"),n:x("r<p>"),t:x("r<j>"),D:x("bD<a1<V>>"),V:x("Y<l2,fm>"),E:x("Y<m4,dd>"),G:x("aq"),w:x("iD"),T:x("dv<hM>"),K:x("F"),o:x("kK"),L:x("tH"),Q:x("xB"),W:x("tR"),q:x("I"),M:x("ql"),Y:x("a1<V>"),N:x("d"),Z:x("aY<i>"),b:x("aY<p>"),a:x("Ep<j>"),R:x("ci<+(l2,m4)>"),c:x("n4<t>"),d:x("n4<p>"),l:x("c"),y:x("t"),i:x("p"),z:x("@"),S:x("j"),e:x("hX?"),f:x("F?"),B:x("I?"),F:x("Fr?"),h:x("aV"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.iF=new B.mc(14,"screen")
D.PO=new B.mc(2,"dst")
D.kw=new B.mc(24,"multiply")
D.Q5=new B.a5(0,1/0,40,1/0)
D.ur=new B.j3(A.bMr(),B.aa("j3<a1<V>>"))
D.vk=new B.E(1,1,0.9568627450980393,0.8784313725490196,C.f)
D.hd=new B.E(1,0.9098039215686274,0.9098039215686274,0.9411764705882353,C.f)
D.vB=new A.rT(1,"landscapeLeft")
D.vC=new A.rT(3,"landscapeRight")
D.pd=new A.AY(0,"high")
D.vD=new A.AY(1,"medium")
D.fg=new A.AY(2,"low")
D.UP=new B.aC(1e7)
D.Vz=new B.ak(12,16,12,16)
D.VV=new B.ak(24,24,24,24)
D.q9=new A.Jg(!1,!1)
D.jj=new A.ws(0,"adaptive")
D.fm=new A.ws(1,"basic")
D.ww=new A.ws(2,"standard")
D.qa=new A.ws(3,"premium")
D.wx=new A.a__("medium",1,"medium")
D.WJ=new B.bB(57694,"MaterialIcons",null,!0)
D.YD=new E.JX(72,C.dX,null)
D.dmR=x(["packages/real_page_flip/assets/sounds/page_flip.mp3","packages/real_page_flip/assets/sounds/page_flip.opus"],y.s)
D.dqQ=x([0,0.38,0.6,0.78],y.n)
D.Uy=new A.rT(0,"portraitUp")
D.Uz=new A.rT(2,"portraitDown")
D.eGe=x([D.Uy,D.vB,D.Uz,D.vC],y.P)
D.on=new A.m4(0,"single")
D.tZ=new A.m4(1,"spread")
D.fiA=x([D.on,D.tZ],B.aa("r<m4>"))
D.fSB=x([0,0.45,1],y.n)
D.kug=new A.l2(0,"bs2082")
D.Ph=new A.l2(1,"bs2083")
D.Pi=new A.l2(2,"muhurat")
D.icM=x([D.kug,D.Ph,D.Pi],B.aa("r<l2>"))
D.k8K=new B.jN("com.chapdcha.real_page_flip/sound",C.c1,null)
D.mY=new B.jN("com.chapdcha.real_page_flip/haptics",C.c1,null)
D.kag=new B.i(-2e4,-2e4)
D.rn=new A.Le(0,"always")
D.IU=new A.Ln(1,"standard")
D.kaN=new A.Lb(null,!1,D.vD,null,D.rn,null,1,0.15,0,0.2,0.85,0.95,0,0.15,0.35,!0,!0,!0,D.IU,D.jj,D.wx,null,null,C.lf,0.4,0.4,null,!1,!0,0.5,0.1,!0,!0,!0,!1,!1,null,null,null,null,null)
D.n8=new A.lv(0,"startHaptic")
D.jL=new A.lv(1,"stopHaptic")
D.rk=new A.lv(2,"impulseHaptic")
D.IT=new A.lv(3,"continuousHaptic")
D.rl=new A.lv(4,"texturedHaptic")
D.rm=new A.lv(5,"detentHaptic")
D.jM=new A.lv(6,"sound")
D.kuX=new A.a2B(0,"ltr")
D.kaO=new A.Le(1,"whenDirty")
D.kaP=new A.Lf(0,"single")
D.n9=new A.Lf(1,"doubleSpread")
D.kuY=new A.a2G(3,"free")
D.kaU=new A.xf(0,0,0,0)
D.kaV=new A.xf(0.24,0.6,0.24,4)
D.kaW=new A.xf(0.16,0.41,0.68,2)
D.kaX=new A.xf(0.2,0.5,0.48,3)
D.kaY=new A.xf(0.11,0.28,0.92,1)
D.kaZ=new A.tG(6,0.5,0.6,0.25,0.45,4,0.08,8,120,0.2,0.4,0.3,0.5)
D.kb_=new A.tG(6,0.5,0.6,0.25,0.45,4,0.08,8,120,0,0,0,0)
D.kb0=new A.tG(6,0.5,0.85,0.5,0.7,4,0.04,12,180,0.7,0.9,1.2,0.4)
D.kb1=new A.tG(7.5,0.7,0.55,0.2,0.42,5,0.12,4,16,0.1,0.2,0.1,0.8)
D.kb2=new A.tG(5,0.3,0.8,0.4,0.6,4,0.05,8,180,0.5,0.6,0.8,0.6)
D.i1=new A.Ln(4,"none")
D.kb4=new A.a2J(0,"difference")
D.kk8=new A.DN(0,0)
D.kk=new A.F0(0,"pan")
D.o1=new A.F0(1,"scale")
D.ktr=new A.F0(2,"rotate")
D.Ps=new A.SO(null,!0)})();(function staticFields(){$.bjV=1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"bVL","bwH",()=>B.bBV(B.dO().a))})()};
(a=>{a["yUCkcP4V1rc09DmwtrGRecreJsI="]=a.current})($__dart_deferred_initializers__);