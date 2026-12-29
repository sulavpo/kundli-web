((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
bRs(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=a1.z,f=a1.c,e=a1.d.eA(),d=A.kA(e.geE()+90,e.gip(),e.gig(),0,0,0,0,0),a0=A.a([],y.R)
for(x=0;x<2;++x)a0.push(new A.d_(A.A6(new A.ey(C.hT[x],h,h))))
w=y.s
v=A.a([],w)
for(x=0;x<2;++x)v.push(A.A6(new A.ey(C.hT[x],h,h)).grN())
u=new B.beB(a1)
t=y.N
s=A.q(t,y.K)
s.m(0,"type","init")
s.m(0,"lang",a2)
r=a1.b
s.m(0,"name",r.length===0?v:A.a([r,r],w))
v=new B.bey(f)
s.m(0,"born",A.a([v.$1(!1),v.$1(!0)],w))
v=new B.bez(f)
s.m(0,"label",A.a([v.$1(!1),v.$1(!0)],w))
v=new B.beA(a1)
s.m(0,"place",A.a([v.$1(!1),v.$1(!0)],w))
s.m(0,"birth",e.gel())
s.m(0,"end",d.a)
s.m(0,"zone",C.d.aD(A.nC(a1).a,1000))
s.m(0,"latitude",a1.w)
s.m(0,"longitude",a1.x)
s.m(0,"ayanamsa",g.c)
v=g.a
s.m(0,"lagna",v.a)
s.m(0,"lagnaSign",C.c.bd(C.v,v.b))
s.M(0,B.btB(a1,e,g))
v=y.E
r=A.a([],v)
for(x=0;x<12;++x){q=C.v[x]
p=A.a([],w)
for(o=a0.length,n=0;n<a0.length;a0.length===o||(0,A.u)(a0),++n)p.push(a0[n].dL(0,q))
r.push(p)}p=A.a([],v)
for(x=0;x<9;++x){m=C.af[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].cX(m))
p.push(o)}v=A.a([],v)
for(x=0;x<27;++x){k=C.d_[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].hF(k))
v.push(o)}s.m(0,"terms",A.al(["signs",r,"planets",p,"naks",v],t,y.c))
a0=A.a([],y.Q)
if(!a3){for(w=A.a7p(g,e),v=w.length,x=0;x<w.length;w.length===v||(0,A.u)(w),++x){j=w[x]
if(j.b.dh(d))a0.push(u.$1(j))}a3=!1}s.m(0,"dasha",a0)
a0=y.t
w=A.a([],a0)
for(x=0;x<9;++x){v=C.cR.h(0,C.af[x])
w.push(v==null?-1:v)}s.m(0,"exalt",w)
w=A.a([],a0)
for(x=0;x<9;++x){v=C.fM.h(0,C.af[x])
w.push(v==null?-1:v)}s.m(0,"debil",w)
w=A.a([],a0)
for(i=0;i<12;++i)w.push(C.V.h(0,i).a)
s.m(0,"lords",w)
w=A.a([],y.S)
for(x=0;x<9;++x){m=C.af[x]
A:{if(C.R===m){v=A.a([3,6,7],a0)
break A}if(C.F===m){v=A.a([4,6,8],a0)
break A}if(C.P===m){v=A.a([2,6,9],a0)
break A}v=A.a([6],a0)
break A}w.push(v)}s.m(0,"aspects",w)
if(a3)s.M(0,B.bMM(a1,e))
return C.b4.nX(s,h)},
bMM(d,e){var x,w,v,u,t,s,r,q=e.iC(D.VL),p=new B.b96(q),o=new B.b95(q,d,p),n=A.a([],y.k)
for(x=0;x<2;++x)n.push(A.A6(new A.ey(C.hT[x],null,null)))
w=e.gel()
v=p.$1(0)
u=p.$1(455)
t=y.s
s=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)s.push(n[x].gX9())
r=d.e
if(r.length===0){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gLm())
n=t}else if(r==="Kathmandu"){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gJv())
n=t}else n=A.a([r,r],t)
return A.al(["live",!0,"now",w,"birth",v,"end",u,"lagnaSign",0,"name",s,"place",n,"months",A.a([o.$1(!1),o.$1(!0)],y.P)],y.N,y.K)},
bRr(d,e){var x,w=new A.a9(A.Bm(e,0,!0),0,!0),v=A.q(y.N,y.K)
v.m(0,"type","at")
v.M(0,B.btB(d,w,B.bsR(d,w)))
x=new B.bex(w,d)
v.m(0,"label",A.a([x.$1(!1),x.$1(!0)],y.s))
return C.b4.nX(v,null)},
bsR(d,e){var x=d.z
return A.yO(e,new A.iC(d.w,d.x),x.d,C.eQ,x.e)},
btB(d,e,f){var x,w,v,u,t,s,r,q,p={},o=B.bsR(d,e.D(0,C.pV)),n=new B.b9v()
p.a=p.b=null
x=A.xO(n.$2(f,C.x),n.$2(f,C.N))
p.b=x.a
p.a=x.c
w=new B.b9t(e.D(0,A.nC(d)))
v=y.s
w=A.a([w.$1(!1),w.$1(!0)],v)
u=new B.b9u(p)
v=A.a([u.$1(!1),u.$1(!0)],v)
u=y.n
t=A.a([],u)
for(s=0;s<9;++s){r=C.af[s]
t.push(C.b.n(n.$2(o,r)-n.$2(f,r)+180,360)-180)}u=A.a([],u)
for(s=0;s<9;++s)u.push(n.$2(f,C.af[s]))
q=A.a([],y.u)
for(s=0;s<9;++s){r=C.af[s]
q.push(D.kkg.p(0,r)&&C.b.n(n.$2(o,r)-n.$2(f,r),360)>180)}return A.al(["time",w,"tithi",v,"move",t,"lon",u,"retro",q],y.N,y.K)},
beB:function beB(d){this.a=d},
beC:function beC(d,e){this.a=d
this.b=e},
bey:function bey(d){this.a=d},
bez:function bez(d){this.a=d},
beA:function beA(d){this.a=d},
b96:function b96(d){this.a=d},
b95:function b95(d,e,f){this.a=d
this.b=e
this.c=f},
bex:function bex(d,e){this.a=d
this.b=e},
b9v:function b9v(){},
b9t:function b9t(d){this.a=d},
b9u:function b9u(d){this.a=d},
bqp(d,e){return new B.yP(e,d,null)},
yP:function yP(d,e,f){this.e=d
this.f=e
this.a=f},
aK6:function aK6(d,e,f){this.a=d
this.b=e
this.c=f},
aKa:function aKa(d){this.a=d},
aK9:function aK9(){},
aK8:function aK8(d,e){this.a=d
this.b=e},
aK7:function aK7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aK5:function aK5(d,e,f,g){var _=this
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
B.yP.prototype={
mb(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.b6(d,C.M,y.J)
l.toString
x=this.e
w=x==null
if(!w)v=e.eD($.am2().$1(x),y.z)
else{u=this.f
t=u==null
if(t&&e.eD($.Vy(),y.A).gjA())v=D.QM
else{s=A.jI(e.fC($.Vy(),y.A))
r=new A.a9(Date.now(),0,!1)
q=t?m:u.a
if(q==null)q=s==null?m:s.a
if(q==null)q=27.7172
p=t?m:u.b
if(p==null)p=s==null?m:s.b
if(p==null)p=85.324
o=r.eA()
u=t?m:u.c
if(u==null)u=s==null?"Kathmandu":""
t=r.eA()
n=e.fC($.Af(),y.C)
o=A.blO(A.bfA(A.yO(t,new A.iC(q,p),e.fC($.Ac(),y.x),C.eQ,n),r,m,"",q,r,p,"","",u,m,"",o),y.H)
v=o}}u=new B.aKa(d)
return A.ne(m,C.q,A.l5(!0,A.W7(v,new B.aK7(u,l,e,w,new B.aK6(d,w,x)),new B.aK8(u,l),new B.aK9(),y.H,y.l),C.an,!0),m,m,m)}}
var z=a.updateTypes([])
B.beB.prototype={
$1(d){var x,w,v,u,t=d.b.gel(),s=d.c.gel(),r=new B.beC(d,this.a)
r=A.a([r.$1(!1),r.$1(!0)],y.s)
x=A.a([],y.Q)
for(w=d.e,v=w.length,u=0;u<w.length;w.length===v||(0,A.u)(w),++u)x.push(this.$1(w[u]))
return A.a([d.a.a,t,s,r,x],y.f)},
$S:995}
B.beC.prototype={
$1(d){return A.fG(this.a.c.eA().D(0,A.nC(this.b)),null,d)},
$S:42}
B.bey.prototype={
$1(d){var x=this.a
return A.dV(x,d,!1,d)+" \xb7 "+A.iN(x,d)},
$S:42}
B.bez.prototype={
$1(d){return A.dV(this.a,d,!1,d)},
$S:42}
B.beA.prototype={
$1(d){var x=this.a
return A.nH(x.e,x.f,x.r,d)},
$S:42}
B.b96.prototype={
$1(d){return this.a.D(0,A.cB(d,0,0,0,0,0)).gel()},
$S:35}
B.b95.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.a([],y.Q)
for(x=this.c,w=this.a,v=this.b,u=y.f,t=0;t<455;t=q){s=C.c.ga_(A.fG(w.D(0,new A.aE(A.nC(v).a+864e8*t)),null,d).split(" "))
r=p.length===0||!J.f(J.cW(C.c.ga4(p),2),s)
q=t+1
if(r)p.push(A.a([x.$1(t),x.$1(q),s],u))
else J.nJ(C.c.ga4(p),1,x.$1(q))}return p},
$S:996}
B.bex.prototype={
$1(d){return A.dV(this.a.ef(A.nC(this.b).a),d,!1,d)},
$S:42}
B.b9v.prototype={
$2(d,e){return d.am(e).b.a},
$S:997}
B.b9t.prototype={
$1(d){return A.iN(this.a,d)},
$S:42}
B.b9u.prototype={
$1(d){var x=A.A6(new A.ey(d?"ne":"en",null,null)),w=this.a,v=w.b==="Shukla"?x.gom():x.gol()
return v+" "+new A.d_(x).pZ(w.a)},
$S:42}
B.aK6.prototype={
$0(){var x=this.b?"/home":"/chart/"+this.c
return A.JA(this.a,x)},
$S:0}
B.aKa.prototype={
$1(d){var x=null
return A.cb(A.aB(A.a([A.J(d,x,x,x,x,D.kn4,x,x,x),A.vX(C.t,A.BV(this.a))],y.p),C.n,C.f,C.aP,0),x,x)},
$S:66}
B.aK9.prototype={
$0(){return C.iZ},
$S:123}
B.aK8.prototype={
$2(d,e){return this.a.$1(this.b.gIb())},
$S:998}
B.aK7.prototype={
$1(d){var x=this
return d==null?x.a.$1(x.b.gAX()):new E.E_("index",new B.aK5(d,x.c,x.d,x.e),null)},
$S:326}
B.aK5.prototype={
$1(d){var x=this,w=y.a.a(C.b4.r6(d,null))
switch(w.h(0,"type")){case"ready":return B.bRs(x.a,x.b.fC($.Ad(),y.O).gec(),x.c)
case"at":return B.bRr(x.a,C.b.aC(A.fl(w.h(0,"t"))))
case"close":x.d.$0()
break}return null},
$S:126};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.kx,[B.beB,B.beC,B.bey,B.bez,B.beA,B.b96,B.b95,B.bex,B.b9t,B.b9u,B.aKa,B.aK7,B.aK5])
x(A.t2,[B.b9v,B.aK8])
w(B.yP,A.i7)
x(A.t1,[B.aK6,B.aK9])})()
A.Gq(b.typeUniverse,JSON.parse('{"yP":{"i7":[],"U":[],"c":[]}}'))
var y=(function rtii(){var x=A.a8
return{J:x("iA"),z:x("dO<cq?>"),A:x("dO<io?>"),x:x("eN"),k:x("r<iA>"),R:x("r<d_>"),P:x("r<x<x<y>>>"),Q:x("r<x<y>>"),E:x("r<x<e>>"),S:x("r<x<j>>"),f:x("r<y>"),s:x("r<e>"),p:x("r<c>"),u:x("r<t>"),n:x("r<m>"),t:x("r<j>"),c:x("x<x<e>>"),O:x("ey"),a:x("b1<e,@>"),K:x("y"),C:x("ft"),N:x("e"),l:x("c"),H:x("cq?")}})();(function constants(){D.QM=new A.hd(!1,null,null,null,A.a8("hd<cq?>"))
D.VL=new A.aE(7776e9)
D.kkg=new A.cP([C.R,C.Y,C.F,C.a3,C.P],A.a8("cP<a7>"))
D.kn4=new A.L(!0,C.aE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["tSOMYPJwCQdNszMVswoSN00SeHg="]=a.current})($__dart_deferred_initializers__);