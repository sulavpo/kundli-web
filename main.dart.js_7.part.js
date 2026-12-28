((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
bOe(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=a1.z,f=a1.c,e=a1.d.ey(),d=A.i3(e.gdB()+90,e.geR(),e.gff(),0,0,0,0,0),a0=A.a([],y.R)
for(x=0;x<2;++x)a0.push(new A.cR(A.zy(new A.en(C.hK[x],h,h))))
w=y.s
v=A.a([],w)
for(x=0;x<2;++x)v.push(A.zy(new A.en(C.hK[x],h,h)).grG())
u=new B.bbT(a1)
t=y.N
s=A.q(t,y.K)
s.m(0,"type","init")
s.m(0,"lang",a2)
r=a1.b
s.m(0,"name",r.length===0?v:A.a([r,r],w))
v=new B.bbQ(f)
s.m(0,"born",A.a([v.$1(!1),v.$1(!0)],w))
v=new B.bbR(f)
s.m(0,"label",A.a([v.$1(!1),v.$1(!0)],w))
v=new B.bbS(a1)
s.m(0,"place",A.a([v.$1(!1),v.$1(!0)],w))
s.m(0,"birth",e.gej())
s.m(0,"end",d.a)
s.m(0,"zone",C.d.b5(A.ro(a1).a,1000))
s.m(0,"latitude",a1.w)
s.m(0,"longitude",a1.x)
s.m(0,"ayanamsa",g.c)
v=g.a
s.m(0,"lagna",v.a)
s.m(0,"lagnaSign",C.b.be(C.u,v.b))
s.N(0,B.bqH(a1,e,g))
v=y.E
r=A.a([],v)
for(x=0;x<12;++x){q=C.u[x]
p=A.a([],w)
for(o=a0.length,n=0;n<a0.length;a0.length===o||(0,A.u)(a0),++n)p.push(a0[n].dV(0,q))
r.push(p)}p=A.a([],v)
for(x=0;x<9;++x){m=C.aj[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].cS(m))
p.push(o)}v=A.a([],v)
for(x=0;x<27;++x){k=C.cX[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].hS(k))
v.push(o)}s.m(0,"terms",A.am(["signs",r,"planets",p,"naks",v],t,y.c))
a0=A.a([],y.Q)
if(!a3){for(w=A.Os(g,e),v=w.length,x=0;x<w.length;w.length===v||(0,A.u)(w),++x){j=w[x]
if(j.b.dL(d))a0.push(u.$1(j))}a3=!1}s.m(0,"dasha",a0)
a0=y.t
w=A.a([],a0)
for(x=0;x<9;++x){v=C.d1.h(0,C.aj[x])
w.push(v==null?-1:v)}s.m(0,"exalt",w)
w=A.a([],a0)
for(x=0;x<9;++x){v=C.fB.h(0,C.aj[x])
w.push(v==null?-1:v)}s.m(0,"debil",w)
w=A.a([],a0)
for(i=0;i<12;++i)w.push(C.U.h(0,i).a)
s.m(0,"lords",w)
w=A.a([],y.S)
for(x=0;x<9;++x){m=C.aj[x]
A:{if(C.P===m){v=A.a([3,6,7],a0)
break A}if(C.C===m){v=A.a([4,6,8],a0)
break A}if(C.O===m){v=A.a([2,6,9],a0)
break A}v=A.a([6],a0)
break A}w.push(v)}s.m(0,"aspects",w)
if(a3)s.N(0,B.bJC(a1,e))
return C.aZ.nS(s,h)},
bJC(d,e){var x,w,v,u,t,s,r,q=e.ip(D.V9),p=new B.b6s(q),o=new B.b6r(q,d,p),n=A.a([],y.k)
for(x=0;x<2;++x)n.push(A.zy(new A.en(C.hK[x],null,null)))
w=e.gej()
v=p.$1(0)
u=p.$1(455)
t=y.s
s=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)s.push(n[x].gWB())
r=d.e
if(r.length===0){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gL4())
n=t}else if(r==="Kathmandu"){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gJg())
n=t}else n=A.a([r,r],t)
return A.am(["live",!0,"now",w,"birth",v,"end",u,"lagnaSign",0,"name",s,"place",n,"months",A.a([o.$1(!1),o.$1(!0)],y.P)],y.N,y.K)},
bOd(d,e){var x,w=new A.ai(A.AS(e,0,!0),0,!0),v=A.q(y.N,y.K)
v.m(0,"type","at")
v.N(0,B.bqH(d,w,B.bpX(d,w)))
x=new B.bbP(w,d)
v.m(0,"label",A.a([x.$1(!1),x.$1(!0)],y.s))
return C.aZ.nS(v,null)},
bpX(d,e){var x=d.z
return A.ye(e,new A.jv(d.w,d.x),x.d,C.eF,x.e)},
bqH(d,e,f){var x,w,v,u,t,s,r,q,p={},o=B.bpX(d,e.D(0,C.pn)),n=new B.b6Q()
p.a=p.b=null
x=A.CG(n.$2(f,C.x),n.$2(f,C.M))
p.b=x.a
p.a=x.c
w=new B.b6O(e.D(0,A.ro(d)))
v=y.s
w=A.a([w.$1(!1),w.$1(!0)],v)
u=new B.b6P(p)
v=A.a([u.$1(!1),u.$1(!0)],v)
u=y.n
t=A.a([],u)
for(s=0;s<9;++s){r=C.aj[s]
t.push(C.c.q(n.$2(o,r)-n.$2(f,r)+180,360)-180)}u=A.a([],u)
for(s=0;s<9;++s)u.push(n.$2(f,C.aj[s]))
q=A.a([],y.u)
for(s=0;s<9;++s){r=C.aj[s]
q.push(D.kik.p(0,r)&&C.c.q(n.$2(o,r)-n.$2(f,r),360)>180)}return A.am(["time",w,"tithi",v,"move",t,"lon",u,"retro",q],y.N,y.K)},
bbT:function bbT(d){this.a=d},
bbU:function bbU(d,e){this.a=d
this.b=e},
bbQ:function bbQ(d){this.a=d},
bbR:function bbR(d){this.a=d},
bbS:function bbS(d){this.a=d},
b6s:function b6s(d){this.a=d},
b6r:function b6r(d,e,f){this.a=d
this.b=e
this.c=f},
bbP:function bbP(d,e){this.a=d
this.b=e},
b6Q:function b6Q(){},
b6O:function b6O(d){this.a=d},
b6P:function b6P(d){this.a=d},
bnz(d,e){return new B.yf(e,d,null)},
yf:function yf(d,e,f){this.e=d
this.f=e
this.a=f},
aIV:function aIV(d,e,f){this.a=d
this.b=e
this.c=f},
aIZ:function aIZ(d){this.a=d},
aIY:function aIY(){},
aIX:function aIX(d,e){this.a=d
this.b=e},
aIW:function aIW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aIU:function aIU(d,e,f,g){var _=this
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
B.yf.prototype={
jf(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.b5(d,C.N,y.J)
l.toString
x=this.e
w=x==null
if(!w)v=e.eA($.akX().$1(x),y.z)
else{u=this.f
t=u==null
if(t&&e.eA($.UT(),y.A).gjx())v=D.PH
else{s=A.ju(e.fH($.UT(),y.A))
r=new A.ai(Date.now(),0,!1)
q=t?m:u.a
if(q==null)q=s==null?m:s.a
if(q==null)q=27.7172
p=t?m:u.b
if(p==null)p=s==null?m:s.b
if(p==null)p=85.324
o=r.ey()
u=t?m:u.c
if(u==null)u=s==null?"Kathmandu":""
t=r.ey()
n=e.fH($.zI(),y.C)
n=A.bj3(new A.ck("","",r,o,u,m,"",q,p,"",A.ye(t,new A.jv(q,p),e.fH($.zF(),y.x),C.eF,n),r),y.H)
v=n}}u=new B.aIZ(d)
return A.mT(m,C.t,A.j7(!0,A.Vq(v,new B.aIW(u,l,e,w,new B.aIV(d,w,x)),new B.aIX(u,l),new B.aIY(),y.H,y.l),C.aw,!0),m,m,m)}}
var z=a.updateTypes([])
B.bbT.prototype={
$1(d){var x,w,v,u,t=d.b.gej(),s=d.c.gej(),r=new B.bbU(d,this.a)
r=A.a([r.$1(!1),r.$1(!0)],y.s)
x=A.a([],y.Q)
for(w=d.e,v=w.length,u=0;u<w.length;w.length===v||(0,A.u)(w),++u)x.push(this.$1(w[u]))
return A.a([d.a.a,t,s,r,x],y.f)},
$S:958}
B.bbU.prototype={
$1(d){return A.fA(this.a.c.ey().D(0,A.ro(this.b)),null,d)},
$S:43}
B.bbQ.prototype={
$1(d){var x=this.a
return A.dD(x,d,!1,d)+" \xb7 "+A.iC(x,d)},
$S:43}
B.bbR.prototype={
$1(d){return A.dD(this.a,d,!1,d)},
$S:43}
B.bbS.prototype={
$1(d){var x=this.a
return A.va(x.e,x.f,x.r,d)},
$S:43}
B.b6s.prototype={
$1(d){return this.a.D(0,A.cT(d,0,0,0,0)).gej()},
$S:51}
B.b6r.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.a([],y.Q)
for(x=this.c,w=this.a,v=this.b,u=y.f,t=0;t<455;t=q){s=C.b.ga_(A.fA(w.D(0,new A.aC(A.ro(v).a+864e8*t)),null,d).split(" "))
r=p.length===0||!J.f(J.cV(C.b.gag(p),2),s)
q=t+1
if(r)p.push(A.a([x.$1(t),x.$1(q),s],u))
else J.nn(C.b.gag(p),1,x.$1(q))}return p},
$S:959}
B.bbP.prototype={
$1(d){return A.dD(this.a.eO(A.ro(this.b).a),d,!1,d)},
$S:43}
B.b6Q.prototype={
$2(d,e){return d.aA(e).b.a},
$S:960}
B.b6O.prototype={
$1(d){return A.iC(this.a,d)},
$S:43}
B.b6P.prototype={
$1(d){var x=A.zy(new A.en(d?"ne":"en",null,null)),w=this.a,v=w.b==="Shukla"?x.gpG():x.gpF()
return v+" "+new A.cR(x).rC(w.a)},
$S:43}
B.aIV.prototype={
$0(){var x=this.a,w=this.b?"/home":"/chart/"+this.c,v=A.fj(x).c
v===$&&A.b()
if(v.m7()){x=A.fj(x).c
x===$&&A.b()
x.kP(null)
x=null}else x=A.fj(x).ow(w,null)
return x},
$S:0}
B.aIZ.prototype={
$1(d){var x=null
return A.cc(A.aB(A.a([A.R(d,x,x,x,x,D.kl0,x,x,x),A.vu(C.r,A.Bu(this.a))],y.p),C.o,C.h,C.b1,0),x,x)},
$S:85}
B.aIY.prototype={
$0(){return C.iM},
$S:163}
B.aIX.prototype={
$2(d,e){return this.a.$1(this.b.gHS())},
$S:961}
B.aIW.prototype={
$1(d){var x=this
return d==null?x.a.$1(x.b.gAM()):new E.Dz("index",new B.aIU(d,x.c,x.d,x.e),null)},
$S:182}
B.aIU.prototype={
$1(d){var x=this,w=y.a.a(C.aZ.qX(d,null))
switch(w.h(0,"type")){case"ready":return B.bOe(x.a,x.b.fH($.zG(),y.O).ge7(),x.c)
case"at":return B.bOd(x.a,C.c.aE(A.fd(w.h(0,"t"))))
case"close":x.d.$0()
break}return null},
$S:169};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.kk,[B.bbT,B.bbU,B.bbQ,B.bbR,B.bbS,B.b6s,B.b6r,B.bbP,B.b6O,B.b6P,B.aIZ,B.aIW,B.aIU])
x(A.rK,[B.b6Q,B.aIX])
w(B.yf,A.i2)
x(A.rJ,[B.aIV,B.aIY])})()
A.FZ(b.typeUniverse,JSON.parse('{"yf":{"i2":[],"V":[],"c":[]}}'))
var y=(function rtii(){var x=A.aa
return{J:x("it"),z:x("dJ<ck?>"),A:x("dJ<ig?>"),x:x("eE"),k:x("r<it>"),R:x("r<cR>"),P:x("r<D<D<F>>>"),Q:x("r<D<F>>"),E:x("r<D<d>>"),S:x("r<D<j>>"),f:x("r<F>"),s:x("r<d>"),p:x("r<c>"),u:x("r<t>"),n:x("r<p>"),t:x("r<j>"),c:x("D<D<d>>"),O:x("en"),a:x("b3<d,@>"),K:x("F"),C:x("fp"),N:x("d"),l:x("c"),H:x("ck?")}})();(function constants(){D.PH=new A.h8(!1,null,null,null,A.aa("h8<ck?>"))
D.V9=new A.aC(7776e9)
D.kik=new A.cU([C.P,C.W,C.C,C.a_,C.O],A.aa("cU<a9>"))
D.kl0=new A.J(!0,C.aB,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["XCjHqvg2PR1CYyUyEgxvLLwjYL0="]=a.current})($__dart_deferred_initializers__);