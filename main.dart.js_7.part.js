((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
bNI(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=a1.y,f=a1.c,e=a1.d.eI(),d=A.i0(e.gdm()+90,e.gez(),e.geY(),0,0,0,0,0),a0=A.a([],y.R)
for(x=0;x<2;++x)a0.push(new A.cZ(A.zr(new A.el(C.hI[x],h,h))))
w=y.s
v=A.a([],w)
for(x=0;x<2;++x)v.push(A.zr(new A.el(C.hI[x],h,h)).grz())
u=new B.bbj(a1)
t=y.N
s=A.r(t,y.K)
s.m(0,"type","init")
s.m(0,"lang",a2)
r=a1.b
s.m(0,"name",r.length===0?v:A.a([r,r],w))
v=new B.bbh(f)
s.m(0,"born",A.a([v.$1(!1),v.$1(!0)],w))
v=new B.bbi(f)
s.m(0,"label",A.a([v.$1(!1),v.$1(!0)],w))
s.m(0,"place",a1.gCt())
s.m(0,"birth",e.gej())
s.m(0,"end",d.a)
s.m(0,"zone",C.d.b5(A.rm(a1).a,1000))
s.m(0,"latitude",a1.r)
s.m(0,"longitude",a1.w)
s.m(0,"ayanamsa",g.c)
v=g.a
s.m(0,"lagna",v.a)
s.m(0,"lagnaSign",C.c.bd(C.u,v.b))
s.N(0,B.bqc(a1,e,g))
v=y.E
r=A.a([],v)
for(x=0;x<12;++x){q=C.u[x]
p=A.a([],w)
for(o=a0.length,n=0;n<a0.length;a0.length===o||(0,A.u)(a0),++n)p.push(a0[n].dR(0,q))
r.push(p)}p=A.a([],v)
for(x=0;x<9;++x){m=C.ai[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].cR(m))
p.push(o)}v=A.a([],v)
for(x=0;x<27;++x){k=C.cY[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].hR(k))
v.push(o)}s.m(0,"terms",A.am(["signs",r,"planets",p,"naks",v],t,y.c))
a0=A.a([],y.Q)
if(!a3){for(w=A.Og(g,e),v=w.length,x=0;x<w.length;w.length===v||(0,A.u)(w),++x){j=w[x]
if(j.b.e_(d))a0.push(u.$1(j))}a3=!1}s.m(0,"dasha",a0)
a0=y.t
w=A.a([],a0)
for(x=0;x<9;++x){v=C.d2.h(0,C.ai[x])
w.push(v==null?-1:v)}s.m(0,"exalt",w)
w=A.a([],a0)
for(x=0;x<9;++x){v=C.fy.h(0,C.ai[x])
w.push(v==null?-1:v)}s.m(0,"debil",w)
w=A.a([],a0)
for(i=0;i<12;++i)w.push(C.U.h(0,i).a)
s.m(0,"lords",w)
w=A.a([],y.S)
for(x=0;x<9;++x){m=C.ai[x]
A:{if(C.P===m){v=A.a([3,6,7],a0)
break A}if(C.C===m){v=A.a([4,6,8],a0)
break A}if(C.N===m){v=A.a([2,6,9],a0)
break A}v=A.a([6],a0)
break A}w.push(v)}s.m(0,"aspects",w)
if(a3)s.N(0,B.bJ4(a1,e))
return C.b4.pe(s,h)},
bJ4(d,e){var x,w,v,u,t,s,r,q=e.io(D.UV),p=new B.b5Y(q),o=new B.b5X(q,d,p),n=A.a([],y.k)
for(x=0;x<2;++x)n.push(A.zr(new A.el(C.hI[x],null,null)))
w=e.gej()
v=p.$1(0)
u=p.$1(455)
t=y.s
s=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)s.push(n[x].gaj4())
r=d.e
if(r.length===0){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gXn())
n=t}else if(r==="Kathmandu"){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gUA())
n=t}else n=A.a([r,r],t)
return A.am(["live",!0,"now",w,"birth",v,"end",u,"lagnaSign",0,"name",s,"place",n,"months",A.a([o.$1(!1),o.$1(!0)],y.P)],y.N,y.K)},
bNH(d,e){var x,w=new A.an(A.AM(e,0,!0),0,!0),v=A.r(y.N,y.K)
v.m(0,"type","at")
v.N(0,B.bqc(d,w,B.bps(d,w)))
x=new B.bbg(w,d)
v.m(0,"label",A.a([x.$1(!1),x.$1(!0)],y.s))
return C.b4.pe(v,null)},
bps(d,e){var x=d.y
return A.y7(e,new A.l7(d.r,d.w),x.d,C.e2,x.e)},
bqc(d,e,f){var x,w,v,u,t,s,r,q,p={},o=B.bps(d,e.E(0,C.ph)),n=new B.b6l()
p.a=p.b=null
x=A.Cz(n.$2(f,C.x),n.$2(f,C.M))
p.b=x.a
p.a=x.c
w=new B.b6j(e.E(0,A.rm(d)))
v=y.s
w=A.a([w.$1(!1),w.$1(!0)],v)
u=new B.b6k(p)
v=A.a([u.$1(!1),u.$1(!0)],v)
u=y.n
t=A.a([],u)
for(s=0;s<9;++s){r=C.ai[s]
t.push(C.b.q(n.$2(o,r)-n.$2(f,r)+180,360)-180)}u=A.a([],u)
for(s=0;s<9;++s)u.push(n.$2(f,C.ai[s]))
q=A.a([],y.u)
for(s=0;s<9;++s){r=C.ai[s]
q.push(D.ki2.p(0,r)&&C.b.q(n.$2(o,r)-n.$2(f,r),360)>180)}return A.am(["time",w,"tithi",v,"move",t,"lon",u,"retro",q],y.N,y.K)},
bbj:function bbj(d){this.a=d},
bbk:function bbk(d,e){this.a=d
this.b=e},
bbh:function bbh(d){this.a=d},
bbi:function bbi(d){this.a=d},
b5Y:function b5Y(d){this.a=d},
b5X:function b5X(d,e,f){this.a=d
this.b=e
this.c=f},
bbg:function bbg(d,e){this.a=d
this.b=e},
b6l:function b6l(){},
b6j:function b6j(d){this.a=d},
b6k:function b6k(d){this.a=d},
bn3(d,e){return new B.y8(e,d,null)},
y8:function y8(d,e,f){this.e=d
this.f=e
this.a=f},
aIB:function aIB(d,e,f){this.a=d
this.b=e
this.c=f},
aIF:function aIF(d){this.a=d},
aIE:function aIE(){},
aID:function aID(d,e){this.a=d
this.b=e},
aIC:function aIC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aIA:function aIA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
J=c[1]
A=c[0]
C=c[2]
E=c[8]
B=a.updateHolder(c[4],B)
D=c[13]
B.y8.prototype={
je(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.b7(d,C.O,y.J)
l.toString
x=this.e
w=x==null
if(!w)v=e.eK($.akG().$1(x),y.z)
else{u=this.f
t=u==null
if(t&&e.eK($.akE(),y.A).gjR())v=D.PA
else{s=A.kd(e.fI($.akE(),y.A))
r=new A.an(Date.now(),0,!1)
q=t?m:u.a
if(q==null)q=s==null?m:s.a
if(q==null)q=27.7172
p=t?m:u.b
if(p==null)p=s==null?m:s.b
if(p==null)p=85.324
o=r.eI()
u=t?m:u.c
if(u==null)u=s==null?"Kathmandu":""
t=r.eI()
n=e.fI($.zB(),y.C)
n=A.biy(new A.ck("","",r,o,u,"",q,p,"",A.y7(t,new A.l7(q,p),e.fI($.zy(),y.x),C.e2,n),r),y.H)
v=n}}u=new B.aIF(d)
return A.oi(m,C.t,A.jR(!0,A.Vd(v,new B.aIC(u,l,e,w,new B.aIB(d,w,x)),new B.aID(u,l),new B.aIE(),y.H,y.l),C.aD,!0),m,m,m)}}
var z=a.updateTypes([])
B.bbj.prototype={
$1(d){var x,w,v,u,t=d.b.gej(),s=d.c.gej(),r=new B.bbk(d,this.a)
r=A.a([r.$1(!1),r.$1(!0)],y.s)
x=A.a([],y.Q)
for(w=d.e,v=w.length,u=0;u<w.length;w.length===v||(0,A.u)(w),++u)x.push(this.$1(w[u]))
return A.a([d.a.a,t,s,r,x],y.f)},
$S:948}
B.bbk.prototype={
$1(d){return A.fy(this.a.c.eI().E(0,A.rm(this.b)),d)},
$S:44}
B.bbh.prototype={
$1(d){var x=this.a
return A.em(x,d)+" \xb7 "+A.j_(x,d)},
$S:44}
B.bbi.prototype={
$1(d){return A.em(this.a,d)},
$S:44}
B.b5Y.prototype={
$1(d){return this.a.E(0,A.cS(d,0,0,0,0)).gej()},
$S:50}
B.b5X.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.a([],y.Q)
for(x=this.c,w=this.a,v=this.b,u=y.f,t=0;t<455;t=q){s=C.c.ga_(A.fy(w.E(0,new A.aC(A.rm(v).a+864e8*t)),d).split(" "))
r=p.length===0||!J.f(J.cU(C.c.gag(p),2),s)
q=t+1
if(r)p.push(A.a([x.$1(t),x.$1(q),s],u))
else J.ni(C.c.gag(p),1,x.$1(q))}return p},
$S:949}
B.bbg.prototype={
$1(d){return A.em(this.a.dT(A.rm(this.b).a),d)},
$S:44}
B.b6l.prototype={
$2(d,e){return d.aA(e).b.a},
$S:950}
B.b6j.prototype={
$1(d){return A.j_(this.a,d)},
$S:44}
B.b6k.prototype={
$1(d){var x=A.zr(new A.el(d?"ne":"en",null,null)),w=this.a,v=w.b==="Shukla"?x.gpA():x.gpz()
return v+" "+new A.cZ(x).rt(w.a)},
$S:44}
B.aIB.prototype={
$0(){var x=this.a,w=this.b?"/home":"/chart/"+this.c,v=A.fi(x).c
v===$&&A.b()
if(v.m5()){x=A.fi(x).c
x===$&&A.b()
x.kN(null)
x=null}else x=A.fi(x).oq(w,null)
return x},
$S:0}
B.aIF.prototype={
$1(d){var x=null
return A.cd(A.aD(A.a([A.S(d,x,x,x,x,D.kkJ,x,x,x),A.zU(C.r,A.IX(this.a))],y.p),C.o,C.h,C.b7),x,x)},
$S:86}
B.aIE.prototype={
$0(){return C.iK},
$S:161}
B.aID.prototype={
$2(d,e){return this.a.$1(this.b.gHQ())},
$S:951}
B.aIC.prototype={
$1(d){var x=this
return d==null?x.a.$1(x.b.gAD()):new E.Ds("index",new B.aIA(d,x.c,x.d,x.e),null)},
$S:273}
B.aIA.prototype={
$1(d){var x=this,w=y.a.a(C.b4.qP(d,null))
switch(w.h(0,"type")){case"ready":return B.bNI(x.a,x.b.fI($.zz(),y.O).ge8(),x.c)
case"at":return B.bNH(x.a,C.b.aE(A.fc(w.h(0,"t"))))
case"close":x.d.$0()
break}return null},
$S:147};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.kh,[B.bbj,B.bbk,B.bbh,B.bbi,B.b5Y,B.b5X,B.bbg,B.b6j,B.b6k,B.aIF,B.aIC,B.aIA])
x(A.rH,[B.b6l,B.aID])
w(B.y8,A.i_)
x(A.rG,[B.aIB,B.aIE])})()
A.FS(b.typeUniverse,JSON.parse('{"y8":{"i_":[],"V":[],"c":[]}}'))
var y=(function rtii(){var x=A.aa
return{J:x("it"),z:x("dO<ck?>"),A:x("dO<ie?>"),x:x("eD"),k:x("q<it>"),R:x("q<cZ>"),P:x("q<D<D<E>>>"),Q:x("q<D<E>>"),E:x("q<D<d>>"),S:x("q<D<j>>"),f:x("q<E>"),s:x("q<d>"),p:x("q<c>"),u:x("q<t>"),n:x("q<p>"),t:x("q<j>"),c:x("D<D<d>>"),O:x("el"),a:x("b0<d,@>"),K:x("E"),C:x("fo"),N:x("d"),l:x("c"),H:x("ck?")}})();(function constants(){D.PA=new A.h7(!1,null,null,null,A.aa("h7<ck?>"))
D.UV=new A.aC(7776e9)
D.ki2=new A.cT([C.P,C.W,C.C,C.Z,C.N],A.aa("cT<a9>"))
D.kkJ=new A.J(!0,C.aA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["BxmYpU+w/AEI8lQ6XcKkvheOviw="]=a.current})($__dart_deferred_initializers__);