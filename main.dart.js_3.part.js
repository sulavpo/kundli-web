((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bpB(d){return new B.aTM(d)},
aTM:function aTM(d){this.a=d},
buK(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=a1.y,f=a1.c,e=a1.d.iU(),d=A.tL(e.gfe()+90,e.gf1(),e.gfw(),0,0,0,0,0),a0=A.b([],y.R)
for(x=0;x<2;++x)a0.push(new A.dR(A.afx(new A.eF(D.pm[x],h,h))))
w=y.s
v=A.b([],w)
for(x=0;x<2;++x)v.push(A.afx(new A.eF(D.pm[x],h,h)).gtu())
u=new B.aWO(a1)
t=y.N
s=A.o(t,y.K)
s.m(0,"type","init")
s.m(0,"lang",a2)
r=a1.b
s.m(0,"name",r.length===0?v:A.b([r,r],w))
v=new B.aWM(f)
s.m(0,"born",A.b([v.$1(!1),v.$1(!0)],w))
v=new B.aWN(f)
s.m(0,"label",A.b([v.$1(!1),v.$1(!0)],w))
s.m(0,"place",a1.gAi())
s.m(0,"birth",e.gf0())
s.m(0,"end",d.a)
s.m(0,"zone",C.d.bp(A.x0(a1).a,1000))
s.m(0,"latitude",a1.r)
s.m(0,"longitude",a1.w)
s.m(0,"ayanamsa",g.c)
v=g.a
s.m(0,"lagna",v.a)
s.m(0,"lagnaSign",C.c.bJ(C.O,v.b))
s.P(0,B.b9r(a1,e,g))
v=y.E
r=A.b([],v)
for(x=0;x<12;++x){q=C.O[x]
p=A.b([],w)
for(o=a0.length,n=0;n<a0.length;a0.length===o||(0,A.q)(a0),++n)p.push(a0[n].fg(0,q))
r.push(p)}p=A.b([],v)
for(x=0;x<9;++x){m=C.cK[x]
o=A.b([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.q)(a0),++n)o.push(a0[n].eW(m))
p.push(o)}v=A.b([],v)
for(x=0;x<27;++x){k=C.iu[x]
o=A.b([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.q)(a0),++n)o.push(a0[n].lx(k))
v.push(o)}s.m(0,"terms",A.aq(["signs",r,"planets",p,"naks",v],t,y.c))
a0=A.b([],y.Q)
if(!a3){for(w=A.aFR(g,e),v=w.length,x=0;x<w.length;w.length===v||(0,A.q)(w),++x){j=w[x]
if(j.b.jW(d))a0.push(u.$1(j))}a3=!1}s.m(0,"dasha",a0)
a0=y.t
w=A.b([],a0)
for(x=0;x<9;++x){v=C.dH.h(0,C.cK[x])
w.push(v==null?-1:v)}s.m(0,"exalt",w)
w=A.b([],a0)
for(x=0;x<9;++x){v=C.pJ.h(0,C.cK[x])
w.push(v==null?-1:v)}s.m(0,"debil",w)
w=A.b([],a0)
for(i=0;i<12;++i)w.push(C.bT.h(0,i).a)
s.m(0,"lords",w)
w=A.b([],y.S)
for(x=0;x<9;++x){m=C.cK[x]
A:{if(C.aa===m){v=A.b([3,6,7],a0)
break A}if(C.a9===m){v=A.b([4,6,8],a0)
break A}if(C.ad===m){v=A.b([2,6,9],a0)
break A}v=A.b([6],a0)
break A}w.push(v)}s.m(0,"aspects",w)
if(a3)s.P(0,B.bqO(a1,e))
return C.bF.Fi(s,h)},
bqO(d,e){var x,w,v,u,t,s,r,q=e.kW(D.Sp),p=new B.aUf(q),o=new B.aUe(q,d,p),n=A.b([],y.k)
for(x=0;x<2;++x)n.push(A.afx(new A.eF(D.pm[x],null,null)))
w=e.gf0()
v=p.$1(0)
u=p.$1(455)
t=y.s
s=A.b([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.q)(n),++x)s.push(n[x].gad_())
if(d.e.length===0){t=A.b([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.q)(n),++x)t.push(n[x].gaeG())
n=t}else{t=A.b([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.q)(n),++x)t.push(n[x].ga94())
n=t}return A.aq(["live",!0,"now",w,"birth",v,"end",u,"lagnaSign",0,"name",s,"place",n,"months",A.b([o.$1(!1),o.$1(!0)],y.P)],y.N,y.K)},
buJ(d,e){var x,w=new A.bE(A.EN(e,0,!0),0,!0),v=A.o(y.N,y.K)
v.m(0,"type","at")
v.P(0,B.b9r(d,w,B.b8N(d,w)))
x=new B.aWL(w,d)
v.m(0,"label",A.b([x.$1(!1),x.$1(!0)],y.s))
return C.bF.Fi(v,null)},
b8N(d,e){var x=d.y
return A.a1c(e,new A.mb(d.r,d.w),x.d,C.fM,x.e)},
b9r(d,e,f){var x,w,v,u,t,s,r,q,p={},o=B.b8N(d,e.E(0,C.Sq)),n=new B.aUB()
p.a=p.b=null
x=A.ZV(n.$2(f,C.a2),n.$2(f,C.ag))
p.b=x.a
p.a=x.c
w=new B.aUz(e.E(0,A.x0(d)))
v=y.s
w=A.b([w.$1(!1),w.$1(!0)],v)
u=new B.aUA(p)
v=A.b([u.$1(!1),u.$1(!0)],v)
u=y.n
t=A.b([],u)
for(s=0;s<9;++s){r=C.cK[s]
t.push(C.b.M(n.$2(o,r)-n.$2(f,r)+180,360)-180)}u=A.b([],u)
for(s=0;s<9;++s)u.push(n.$2(f,C.cK[s]))
q=A.b([],y.u)
for(s=0;s<9;++s){r=C.cK[s]
q.push(D.kai.t(0,r)&&C.b.M(n.$2(o,r)-n.$2(f,r),360)>180)}return A.aq(["time",w,"tithi",v,"move",t,"lon",u,"retro",q],y.N,y.K)},
aWO:function aWO(d){this.a=d},
aWP:function aWP(d,e){this.a=d
this.b=e},
aWM:function aWM(d){this.a=d},
aWN:function aWN(d){this.a=d},
aUf:function aUf(d){this.a=d},
aUe:function aUe(d,e,f){this.a=d
this.b=e
this.c=f},
aWL:function aWL(d,e){this.a=d
this.b=e},
aUB:function aUB(){},
aUz:function aUz(d){this.a=d},
aUA:function aUA(d){this.a=d},
b6t(d){return new B.w0(d,null)},
w0:function w0(d,e){this.e=d
this.a=e},
aCH:function aCH(d,e,f){this.a=d
this.b=e
this.c=f},
aCL:function aCL(d){this.a=d},
aCM:function aCM(d){this.a=d},
aCK:function aCK(){},
aCJ:function aCJ(d,e){this.a=d
this.b=e},
aCI:function aCI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aCG:function aCG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
JE:function JE(d,e){this.c=d
this.a=e},
OU:function OU(){var _=this
_.d=null
_.e=$
_.c=_.a=null},
aR1:function aR1(d){this.a=d}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[12]
E=c[8]
F=c[13]
B.w0.prototype={
hV(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.bt(d,C.a0,y.J)
l.toString
x=this.e
w=x==null
if(!w)v=e.dH($.afS().$1(x),y.z)
else{u=$.aXl()
t=y.A
if(e.dH(u,t).gj9())v=D.N6
else{s=A.jc(e.eE(u,t))
r=new A.bE(Date.now(),0,!1)
u=s==null
t=u?m:s.a
if(t==null)t=27.7172
q=u?m:s.b
if(q==null)q=85.324
p=r.iU()
u=u?"Kathmandu":""
o=r.iU()
n=e.eE($.tg(),y.C)
n=A.b2f(new A.ch("","",r,p,u,"",t,q,"",A.a1c(o,new A.mb(t,q),e.eE($.te(),y.x),C.fM,n),r),y.H)
v=n}}u=new B.aCL(d)
return A.mT(m,C.w,A.hJ(!0,A.RF(v,new B.aCI(u,l,e,w,new B.aCH(d,w,x)),new B.aCJ(u,l),new B.aCK(),y.H,y.l),C.ap,!0),m,m)}}
B.JE.prototype={
an(){return new B.OU()},
aMk(d){return this.c.$1(d)}}
B.OU.prototype={
ga_8(){var x,w=this,v=w.e
if(v===$){x=A.k0(w.gazP())
w.e!==$&&A.aH()
w.e=x
v=x}return v},
aY(){this.bg()
b.G.window.addEventListener("message",this.ga_8())},
l(){b.G.window.removeEventListener("message",this.ga_8())
this.b_()},
azQ(d){var x,w=this.d,v=w==null?null:w.contentWindow,u=b.G.window.location.origin
if(v==null||!J.d(d.origin,u)||!(d.source===v))return
w=this.a
w.toString
x=w.aMk(A.bM(d.data))
if(x!=null)v.postMessage(x,u)},
G(d){var x=y.B
return new E.Wh("_default_document_create_element_visible",B.bpB(new B.aR1(this)),A.aq(["tagName","iframe"],x,x),F.Ki,null)}}
var z=a.updateTypes(["~(be)"])
B.aTM.prototype={
$1(d){var x
$.bdh()
x=$.x6().b.h(0,d).firstElementChild
x.toString
this.a.$1(x)},
$S:8}
B.aWO.prototype={
$1(d){var x,w,v,u,t=d.b.gf0(),s=d.c.gf0(),r=new B.aWP(d,this.a)
r=A.b([r.$1(!1),r.$1(!0)],y.s)
x=A.b([],y.Q)
for(w=d.e,v=w.length,u=0;u<w.length;w.length===v||(0,A.q)(w),++u)x.push(this.$1(w[u]))
return A.b([d.a.a,t,s,r,x],y.f)},
$S:764}
B.aWP.prototype={
$1(d){return A.uF(this.a.c.iU().E(0,A.x0(this.b)),d)},
$S:62}
B.aWM.prototype={
$1(d){var x=this.a
return A.iI(x,d)+" \xb7 "+A.zg(x,d)},
$S:62}
B.aWN.prototype={
$1(d){return A.iI(this.a,d)},
$S:62}
B.aUf.prototype={
$1(d){return this.a.E(0,A.ds(d,0,0,0)).gf0()},
$S:52}
B.aUe.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.b([],y.Q)
for(x=this.c,w=this.a,v=this.b,u=y.f,t=0;t<455;t=q){s=C.c.gab(A.uF(w.E(0,new A.aM(A.x0(v).a+864e8*t)),d).split(" "))
r=p.length===0||!J.d(J.k6(C.c.gaq(p),2),s)
q=t+1
if(r)p.push(A.b([x.$1(t),x.$1(q),s],u))
else J.m6(C.c.gaq(p),1,x.$1(q))}return p},
$S:766}
B.aWL.prototype={
$1(d){return A.iI(this.a.h_(A.x0(this.b).a),d)},
$S:62}
B.aUB.prototype={
$2(d,e){return d.cE(e).b.a},
$S:767}
B.aUz.prototype={
$1(d){return A.zg(this.a,d)},
$S:62}
B.aUA.prototype={
$1(d){var x=A.afx(new A.eF(d?"ne":"en",null,null)),w=this.a,v=w.b==="Shukla"?x.gtd():x.gtc()
return v+" "+new A.dR(x).wg(w.a)},
$S:62}
B.aCH.prototype={
$0(){var x=this.a,w=A.i2(x).c
w===$&&A.a()
if(w.nU()){x=A.i2(x).c
x===$&&A.a()
x.mh(null)
x=null}else{w=this.b?"/home":"/chart/"+this.c
w=A.i2(x).qu(w,null)
x=w}return x},
$S:0}
B.aCL.prototype={
$1(d){var x=null
return A.cp(A.aR(A.b([A.U(d,x,x,x,x,D.kcW,x,x),new A.DK(C.qG,x,x,x,C.ru,C.t,new B.aCM(this.a),x,x,x,x,x)],y.p),C.r,C.j,C.bA),x,x)},
$S:768}
B.aCM.prototype={
$0(){var x=this.a,w=A.i2(x).c
w===$&&A.a()
if(w.nU()){x=A.i2(x).c
x===$&&A.a()
x.mh(null)
x=null}else x=A.i2(x).qu("/home",null)
return x},
$S:0}
B.aCK.prototype={
$0(){return C.jE},
$S:124}
B.aCJ.prototype={
$2(d,e){return this.a.$1(this.b.gES())},
$S:769}
B.aCI.prototype={
$1(d){var x=this
return d==null?x.a.$1(x.b.gyK()):new B.JE(new B.aCG(d,x.c,x.d,x.e),null)},
$S:254}
B.aCG.prototype={
$1(d){var x=this,w=y.a.a(C.bF.z0(d,null))
switch(w.h(0,"type")){case"ready":return B.buK(x.a,x.b.eE($.Rb(),y.O).gdN(),x.c)
case"at":return B.buJ(x.a,C.b.aM(A.fJ(w.h(0,"t"))))
case"close":x.d.$0()
break}return null},
$S:133}
B.aR1.prototype={
$1(d){d.style.border="0"
d.style.width="100%"
d.style.height="100%"
d.src="assets/assets/sky3d/index.html"
this.a.d=d},
$S:75};(function installTearOffs(){var x=a._instance_1u
x(B.OU.prototype,"gazP","azQ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.kd,[B.aTM,B.aWO,B.aWP,B.aWM,B.aWN,B.aUf,B.aUe,B.aWL,B.aUz,B.aUA,B.aCL,B.aCI,B.aCG,B.aR1])
x(A.pT,[B.aUB,B.aCJ])
w(B.w0,A.hA)
x(A.pS,[B.aCH,B.aCM,B.aCK])
w(B.JE,A.X)
w(B.OU,A.a2)})()
A.adF(b.typeUniverse,JSON.parse('{"w0":{"hA":[],"X":[],"e":[]},"JE":{"X":[],"e":[]},"OU":{"a2":["JE"]}}'))
var y=(function rtii(){var x=A.ab
return{J:x("iq"),z:x("dr<ch?>"),A:x("dr<iO?>"),x:x("eA"),k:x("p<iq>"),R:x("p<dR>"),P:x("p<M<M<y>>>"),Q:x("p<M<y>>"),E:x("p<M<m>>"),S:x("p<M<j>>"),f:x("p<y>"),s:x("p<m>"),p:x("p<e>"),u:x("p<w>"),n:x("p<t>"),t:x("p<j>"),c:x("M<M<m>>"),O:x("eF"),a:x("bg<m,@>"),K:x("y"),C:x("fa"),N:x("m"),l:x("e"),B:x("@"),H:x("ch?")}})();(function constants(){var x=a.makeConstList
D.N6=new A.fi(!1,null,null,null,A.ab("fi<ch?>"))
D.Sp=new A.aM(7776e9)
D.pm=x(["en","ne"],y.s)
D.kai=new A.cS([C.aa,C.ai,C.a9,C.at,C.ad],A.ab("cS<bQ>"))
D.kcW=new A.A(!0,C.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["SyjbNrIy7BCp6xTAamwFAP1+U2s="]=a.current})($__dart_deferred_initializers__);