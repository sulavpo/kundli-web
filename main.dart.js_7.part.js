((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
bOk(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=a1.z,f=a1.c,e=a1.d.ev(),d=A.lj(e.geG()+90,e.gi9(),e.gi5(),0,0,0,0,0),a0=A.a([],y.R)
for(x=0;x<2;++x)a0.push(new A.cS(A.zu(new A.eo(C.hF[x],h,h))))
w=y.s
v=A.a([],w)
for(x=0;x<2;++x)v.push(A.zu(new A.eo(C.hF[x],h,h)).grD())
u=new B.bbN(a1)
t=y.N
s=A.t(t,y.K)
s.m(0,"type","init")
s.m(0,"lang",a2)
r=a1.b
s.m(0,"name",r.length===0?v:A.a([r,r],w))
v=new B.bbK(f)
s.m(0,"born",A.a([v.$1(!1),v.$1(!0)],w))
v=new B.bbL(f)
s.m(0,"label",A.a([v.$1(!1),v.$1(!0)],w))
v=new B.bbM(a1)
s.m(0,"place",A.a([v.$1(!1),v.$1(!0)],w))
s.m(0,"birth",e.gdP())
s.m(0,"end",d.a)
s.m(0,"zone",C.d.b1(A.rm(a1).a,1000))
s.m(0,"latitude",a1.w)
s.m(0,"longitude",a1.x)
s.m(0,"ayanamsa",g.c)
v=g.a
s.m(0,"lagna",v.a)
s.m(0,"lagnaSign",C.b.b9(C.u,v.b))
s.N(0,B.bqP(a1,e,g))
v=y.E
r=A.a([],v)
for(x=0;x<12;++x){q=C.u[x]
p=A.a([],w)
for(o=a0.length,n=0;n<a0.length;a0.length===o||(0,A.u)(a0),++n)p.push(a0[n].dR(0,q))
r.push(p)}p=A.a([],v)
for(x=0;x<9;++x){m=C.ah[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].cO(m))
p.push(o)}v=A.a([],v)
for(x=0;x<27;++x){k=C.cU[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].hP(k))
v.push(o)}s.m(0,"terms",A.an(["signs",r,"planets",p,"naks",v],t,y.c))
a0=A.a([],y.Q)
if(!a3){for(w=A.Or(g,e),v=w.length,x=0;x<w.length;w.length===v||(0,A.u)(w),++x){j=w[x]
if(j.b.dl(d))a0.push(u.$1(j))}a3=!1}s.m(0,"dasha",a0)
a0=y.t
w=A.a([],a0)
for(x=0;x<9;++x){v=C.cZ.h(0,C.ah[x])
w.push(v==null?-1:v)}s.m(0,"exalt",w)
w=A.a([],a0)
for(x=0;x<9;++x){v=C.fy.h(0,C.ah[x])
w.push(v==null?-1:v)}s.m(0,"debil",w)
w=A.a([],a0)
for(i=0;i<12;++i)w.push(C.T.h(0,i).a)
s.m(0,"lords",w)
w=A.a([],y.S)
for(x=0;x<9;++x){m=C.ah[x]
A:{if(C.P===m){v=A.a([3,6,7],a0)
break A}if(C.C===m){v=A.a([4,6,8],a0)
break A}if(C.O===m){v=A.a([2,6,9],a0)
break A}v=A.a([6],a0)
break A}w.push(v)}s.m(0,"aspects",w)
if(a3)s.N(0,B.bJJ(a1,e))
return C.aX.nI(s,h)},
bJJ(d,e){var x,w,v,u,t,s,r,q=e.j4(D.V4),p=new B.b6g(q),o=new B.b6f(q,d,p),n=A.a([],y.k)
for(x=0;x<2;++x)n.push(A.zu(new A.eo(C.hF[x],null,null)))
w=e.gdP()
v=p.$1(0)
u=p.$1(455)
t=y.s
s=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)s.push(n[x].gWe())
r=d.e
if(r.length===0){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gKN())
n=t}else if(r==="Kathmandu"){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gIY())
n=t}else n=A.a([r,r],t)
return A.an(["live",!0,"now",w,"birth",v,"end",u,"lagnaSign",0,"name",s,"place",n,"months",A.a([o.$1(!1),o.$1(!0)],y.P)],y.N,y.K)},
bOj(d,e){var x,w=new A.ac(A.AO(e,0,!0),0,!0),v=A.t(y.N,y.K)
v.m(0,"type","at")
v.N(0,B.bqP(d,w,B.bq2(d,w)))
x=new B.bbJ(w,d)
v.m(0,"label",A.a([x.$1(!1),x.$1(!0)],y.s))
return C.aX.nI(v,null)},
bq2(d,e){var x=d.z
return A.y9(e,new A.jt(d.w,d.x),x.d,C.eA,x.e)},
bqP(d,e,f){var x,w,v,u,t,s,r,q,p={},o=B.bq2(d,e.D(0,C.ph)),n=new B.b6H()
p.a=p.b=null
x=A.CC(n.$2(f,C.x),n.$2(f,C.M))
p.b=x.a
p.a=x.c
w=new B.b6F(e.D(0,A.rm(d)))
v=y.s
w=A.a([w.$1(!1),w.$1(!0)],v)
u=new B.b6G(p)
v=A.a([u.$1(!1),u.$1(!0)],v)
u=y.n
t=A.a([],u)
for(s=0;s<9;++s){r=C.ah[s]
t.push(C.c.q(n.$2(o,r)-n.$2(f,r)+180,360)-180)}u=A.a([],u)
for(s=0;s<9;++s)u.push(n.$2(f,C.ah[s]))
q=A.a([],y.u)
for(s=0;s<9;++s){r=C.ah[s]
q.push(D.kie.p(0,r)&&C.c.q(n.$2(o,r)-n.$2(f,r),360)>180)}return A.an(["time",w,"tithi",v,"move",t,"lon",u,"retro",q],y.N,y.K)},
bbN:function bbN(d){this.a=d},
bbO:function bbO(d,e){this.a=d
this.b=e},
bbK:function bbK(d){this.a=d},
bbL:function bbL(d){this.a=d},
bbM:function bbM(d){this.a=d},
b6g:function b6g(d){this.a=d},
b6f:function b6f(d,e,f){this.a=d
this.b=e
this.c=f},
bbJ:function bbJ(d,e){this.a=d
this.b=e},
b6H:function b6H(){},
b6F:function b6F(d){this.a=d},
b6G:function b6G(d){this.a=d},
bnB(d,e){return new B.ya(e,d,null)},
ya:function ya(d,e,f){this.e=d
this.f=e
this.a=f},
aIE:function aIE(d,e,f){this.a=d
this.b=e
this.c=f},
aII:function aII(d){this.a=d},
aIH:function aIH(){},
aIG:function aIG(d,e){this.a=d
this.b=e},
aIF:function aIF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aID:function aID(d,e,f,g){var _=this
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
B.ya.prototype={
lY(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.b0(d,C.H,y.J)
l.toString
x=this.e
w=x==null
if(!w)v=e.ex($.akX().$1(x),y.z)
else{u=this.f
t=u==null
if(t&&e.ex($.UW(),y.A).gjr())v=D.PC
else{s=A.js(e.fF($.UW(),y.A))
r=new A.ac(Date.now(),0,!1)
q=t?m:u.a
if(q==null)q=s==null?m:s.a
if(q==null)q=27.7172
p=t?m:u.b
if(p==null)p=s==null?m:s.b
if(p==null)p=85.324
o=r.ev()
u=t?m:u.c
if(u==null)u=s==null?"Kathmandu":""
t=r.ev()
n=e.fF($.zE(),y.C)
n=A.bj2(new A.ci("","",r,o,u,m,"",q,p,"",A.y9(t,new A.jt(q,p),e.fF($.zB(),y.x),C.eA,n),r),y.H)
v=n}}u=new B.aII(d)
return A.n_(m,C.t,A.kP(!0,A.Vu(v,new B.aIF(u,l,e,w,new B.aIE(d,w,x)),new B.aIG(u,l),new B.aIH(),y.H,y.l),C.au,!0),m,m,m)}}
var z=a.updateTypes([])
B.bbN.prototype={
$1(d){var x,w,v,u,t=d.b.gdP(),s=d.c.gdP(),r=new B.bbO(d,this.a)
r=A.a([r.$1(!1),r.$1(!0)],y.s)
x=A.a([],y.Q)
for(w=d.e,v=w.length,u=0;u<w.length;w.length===v||(0,A.u)(w),++u)x.push(this.$1(w[u]))
return A.a([d.a.a,t,s,r,x],y.f)},
$S:962}
B.bbO.prototype={
$1(d){return A.fz(this.a.c.ev().D(0,A.rm(this.b)),null,d)},
$S:39}
B.bbK.prototype={
$1(d){var x=this.a
return A.dN(x,d,!1,d)+" \xb7 "+A.iD(x,d)},
$S:39}
B.bbL.prototype={
$1(d){return A.dN(this.a,d,!1,d)},
$S:39}
B.bbM.prototype={
$1(d){var x=this.a
return A.v8(x.e,x.f,x.r,d)},
$S:39}
B.b6g.prototype={
$1(d){return this.a.D(0,A.cV(d,0,0,0)).gdP()},
$S:49}
B.b6f.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.a([],y.Q)
for(x=this.c,w=this.a,v=this.b,u=y.f,t=0;t<455;t=q){s=C.b.gZ(A.fz(w.D(0,new A.aB(A.rm(v).a+864e8*t)),null,d).split(" "))
r=p.length===0||!J.f(J.cR(C.b.gab(p),2),s)
q=t+1
if(r)p.push(A.a([x.$1(t),x.$1(q),s],u))
else J.nq(C.b.gab(p),1,x.$1(q))}return p},
$S:963}
B.bbJ.prototype={
$1(d){return A.dN(this.a.f0(A.rm(this.b).a),d,!1,d)},
$S:39}
B.b6H.prototype={
$2(d,e){return d.az(e).b.a},
$S:964}
B.b6F.prototype={
$1(d){return A.iD(this.a,d)},
$S:39}
B.b6G.prototype={
$1(d){var x=A.zu(new A.eo(d?"ne":"en",null,null)),w=this.a,v=w.b==="Shukla"?x.gpE():x.gpD()
return v+" "+new A.cS(x).rz(w.a)},
$S:39}
B.aIE.prototype={
$0(){var x=this.b?"/home":"/chart/"+this.c
return A.IY(this.a,x)},
$S:0}
B.aII.prototype={
$1(d){var x=null
return A.cc(A.aA(A.a([A.R(d,x,x,x,x,D.kkU,x,x,x),A.vs(C.r,A.Bq(this.a))],y.p),C.o,C.f,C.aZ,0),x,x)},
$S:66}
B.aIH.prototype={
$0(){return C.iL},
$S:132}
B.aIG.prototype={
$2(d,e){return this.a.$1(this.b.gHz())},
$S:965}
B.aIF.prototype={
$1(d){var x=this
return d==null?x.a.$1(x.b.gAy()):new E.Dt("index",new B.aID(d,x.c,x.d,x.e),null)},
$S:315}
B.aID.prototype={
$1(d){var x=this,w=y.a.a(C.aX.qT(d,null))
switch(w.h(0,"type")){case"ready":return B.bOk(x.a,x.b.fF($.zC(),y.O).ge5(),x.c)
case"at":return B.bOj(x.a,C.c.aD(A.fc(w.h(0,"t"))))
case"close":x.d.$0()
break}return null},
$S:124};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.kk,[B.bbN,B.bbO,B.bbK,B.bbL,B.bbM,B.b6g,B.b6f,B.bbJ,B.b6F,B.b6G,B.aII,B.aIF,B.aID])
x(A.rH,[B.b6H,B.aIG])
w(B.ya,A.i_)
x(A.rG,[B.aIE,B.aIH])})()
A.FR(b.typeUniverse,JSON.parse('{"ya":{"i_":[],"V":[],"c":[]}}'))
var y=(function rtii(){var x=A.ab
return{J:x("iu"),z:x("dH<ci?>"),A:x("dH<ig?>"),x:x("eE"),k:x("q<iu>"),R:x("q<cS>"),P:x("q<D<D<E>>>"),Q:x("q<D<E>>"),E:x("q<D<d>>"),S:x("q<D<j>>"),f:x("q<E>"),s:x("q<d>"),p:x("q<c>"),u:x("q<r>"),n:x("q<p>"),t:x("q<j>"),c:x("D<D<d>>"),O:x("eo"),a:x("b4<d,@>"),K:x("E"),C:x("fo"),N:x("d"),l:x("c"),H:x("ci?")}})();(function constants(){D.PC=new A.h9(!1,null,null,null,A.ab("h9<ci?>"))
D.V4=new A.aB(7776e9)
D.kie=new A.cW([C.P,C.X,C.C,C.Z,C.O],A.ab("cW<a9>"))
D.kkU=new A.J(!0,C.az,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["fxIFMgu09IPXuycbsnJ1eivVfiI="]=a.current})($__dart_deferred_initializers__);