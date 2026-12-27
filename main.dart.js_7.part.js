((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
bMs(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=a1.y,f=a1.c,e=a1.d.f9(),d=A.hW(e.gdi()+90,e.gey(),e.geW(),0,0,0,0,0),a0=A.a([],y.R)
for(x=0;x<2;++x)a0.push(new A.da(A.zk(new A.el(C.hC[x],h,h))))
w=y.s
v=A.a([],w)
for(x=0;x<2;++x)v.push(A.zk(new A.el(C.hC[x],h,h)).grp())
u=new B.ba7(a1)
t=y.N
s=A.q(t,y.K)
s.m(0,"type","init")
s.m(0,"lang",a2)
r=a1.b
s.m(0,"name",r.length===0?v:A.a([r,r],w))
v=new B.ba5(f)
s.m(0,"born",A.a([v.$1(!1),v.$1(!0)],w))
v=new B.ba6(f)
s.m(0,"label",A.a([v.$1(!1),v.$1(!0)],w))
s.m(0,"place",a1.gCj())
s.m(0,"birth",e.geg())
s.m(0,"end",d.a)
s.m(0,"zone",C.d.b5(A.zg(a1).a,1000))
s.m(0,"latitude",a1.r)
s.m(0,"longitude",a1.w)
s.m(0,"ayanamsa",g.c)
v=g.a
s.m(0,"lagna",v.a)
s.m(0,"lagnaSign",C.c.br(C.w,v.b))
s.O(0,B.boZ(a1,e,g))
v=y.E
r=A.a([],v)
for(x=0;x<12;++x){q=C.w[x]
p=A.a([],w)
for(o=a0.length,n=0;n<a0.length;a0.length===o||(0,A.u)(a0),++n)p.push(a0[n].eA(0,q))
r.push(p)}p=A.a([],v)
for(x=0;x<9;++x){m=C.au[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].dW(m))
p.push(o)}v=A.a([],v)
for(x=0;x<27;++x){k=C.e5[x]
o=A.a([],w)
for(l=a0.length,n=0;n<a0.length;a0.length===l||(0,A.u)(a0),++n)o.push(a0[n].iP(k))
v.push(o)}s.m(0,"terms",A.al(["signs",r,"planets",p,"naks",v],t,y.c))
a0=A.a([],y.Q)
if(!a3){for(w=A.a6d(g,e),v=w.length,x=0;x<w.length;w.length===v||(0,A.u)(w),++x){j=w[x]
if(j.b.ed(d))a0.push(u.$1(j))}a3=!1}s.m(0,"dasha",a0)
a0=y.t
w=A.a([],a0)
for(x=0;x<9;++x){v=C.dc.h(0,C.au[x])
w.push(v==null?-1:v)}s.m(0,"exalt",w)
w=A.a([],a0)
for(x=0;x<9;++x){v=C.hK.h(0,C.au[x])
w.push(v==null?-1:v)}s.m(0,"debil",w)
w=A.a([],a0)
for(i=0;i<12;++i)w.push(C.a2.h(0,i).a)
s.m(0,"lords",w)
w=A.a([],y.S)
for(x=0;x<9;++x){m=C.au[x]
A:{if(C.Q===m){v=A.a([3,6,7],a0)
break A}if(C.E===m){v=A.a([4,6,8],a0)
break A}if(C.N===m){v=A.a([2,6,9],a0)
break A}v=A.a([6],a0)
break A}w.push(v)}s.m(0,"aspects",w)
if(a3)s.O(0,B.bHQ(a1,e))
return C.b2.p5(s,h)},
bHQ(d,e){var x,w,v,u,t,s,r,q=e.ik(D.UF),p=new B.b4N(q),o=new B.b4M(q,d,p),n=A.a([],y.k)
for(x=0;x<2;++x)n.push(A.zk(new A.el(C.hC[x],null,null)))
w=e.geg()
v=p.$1(0)
u=p.$1(455)
t=y.s
s=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)s.push(n[x].gair())
r=d.e
if(r.length===0){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gWF())
n=t}else if(r==="Kathmandu"){t=A.a([],t)
for(r=n.length,x=0;x<n.length;n.length===r||(0,A.u)(n),++x)t.push(n[x].gTY())
n=t}else n=A.a([r,r],t)
return A.al(["live",!0,"now",w,"birth",v,"end",u,"lagnaSign",0,"name",s,"place",n,"months",A.a([o.$1(!1),o.$1(!0)],y.P)],y.N,y.K)},
bMr(d,e){var x,w=new A.ay(A.AE(e,0,!0),0,!0),v=A.q(y.N,y.K)
v.m(0,"type","at")
v.O(0,B.boZ(d,w,B.boe(d,w)))
x=new B.ba4(w,d)
v.m(0,"label",A.a([x.$1(!1),x.$1(!0)],y.s))
return C.b2.p5(v,null)},
boe(d,e){var x=d.y
return A.y0(e,new A.l0(d.r,d.w),x.d,C.e1,x.e)},
boZ(d,e,f){var x,w,v,u,t,s,r,q,p={},o=B.boe(d,e.E(0,C.pa)),n=new B.b5a()
p.a=p.b=null
x=A.Cp(n.$2(f,C.z),n.$2(f,C.O))
p.b=x.a
p.a=x.c
w=new B.b58(e.E(0,A.zg(d)))
v=y.s
w=A.a([w.$1(!1),w.$1(!0)],v)
u=new B.b59(p)
v=A.a([u.$1(!1),u.$1(!0)],v)
u=y.n
t=A.a([],u)
for(s=0;s<9;++s){r=C.au[s]
t.push(C.b.u(n.$2(o,r)-n.$2(f,r)+180,360)-180)}u=A.a([],u)
for(s=0;s<9;++s)u.push(n.$2(f,C.au[s]))
q=A.a([],y.u)
for(s=0;s<9;++s){r=C.au[s]
q.push(D.kfI.p(0,r)&&C.b.u(n.$2(o,r)-n.$2(f,r),360)>180)}return A.al(["time",w,"tithi",v,"move",t,"lon",u,"retro",q],y.N,y.K)},
ba7:function ba7(d){this.a=d},
ba8:function ba8(d,e){this.a=d
this.b=e},
ba5:function ba5(d){this.a=d},
ba6:function ba6(d){this.a=d},
b4N:function b4N(d){this.a=d},
b4M:function b4M(d,e,f){this.a=d
this.b=e
this.c=f},
ba4:function ba4(d,e){this.a=d
this.b=e},
b5a:function b5a(){},
b58:function b58(d){this.a=d},
b59:function b59(d){this.a=d},
blO(d,e){return new B.y1(e,d,null)},
y1:function y1(d,e,f){this.e=d
this.f=e
this.a=f},
aI_:function aI_(d,e,f){this.a=d
this.b=e
this.c=f},
aI3:function aI3(d){this.a=d},
aI4:function aI4(d){this.a=d},
aI2:function aI2(){},
aI1:function aI1(d,e){this.a=d
this.b=e},
aI0:function aI0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aHZ:function aHZ(d,e,f,g){var _=this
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
B.y1.prototype={
jb(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.b3(d,C.M,y.J)
l.toString
x=this.e
w=x==null
if(!w)v=e.eJ($.akr().$1(x),y.z)
else{u=this.f
t=u==null
if(t&&e.eJ($.akp(),y.A).gjN())v=D.Pl
else{s=A.k9(e.fF($.akp(),y.A))
r=new A.ay(Date.now(),0,!1)
q=t?m:u.a
if(q==null)q=s==null?m:s.a
if(q==null)q=27.7172
p=t?m:u.b
if(p==null)p=s==null?m:s.b
if(p==null)p=85.324
o=r.f9()
u=t?m:u.c
if(u==null)u=s==null?"Kathmandu":""
t=r.f9()
n=e.fF($.zu(),y.C)
n=A.bhf(new A.cj("","",r,o,u,"",q,p,"",A.y0(t,new A.l0(q,p),e.fF($.zr(),y.x),C.e1,n),r),y.H)
v=n}}u=new B.aI3(d)
return A.oc(m,C.t,A.jP(!0,A.V2(v,new B.aI0(u,l,e,w,new B.aI_(d,w,x)),new B.aI1(u,l),new B.aI2(),y.H,y.l),C.aE,!0),m,m,m)}}
var z=a.updateTypes([])
B.ba7.prototype={
$1(d){var x,w,v,u,t=d.b.geg(),s=d.c.geg(),r=new B.ba8(d,this.a)
r=A.a([r.$1(!1),r.$1(!0)],y.s)
x=A.a([],y.Q)
for(w=d.e,v=w.length,u=0;u<w.length;w.length===v||(0,A.u)(w),++u)x.push(this.$1(w[u]))
return A.a([d.a.a,t,s,r,x],y.f)},
$S:928}
B.ba8.prototype={
$1(d){return A.i9(this.a.c.f9().E(0,A.zg(this.b)),d)},
$S:47}
B.ba5.prototype={
$1(d){var x=this.a
return A.es(x,d)+" \xb7 "+A.iY(x,d)},
$S:47}
B.ba6.prototype={
$1(d){return A.es(this.a,d)},
$S:47}
B.b4N.prototype={
$1(d){return this.a.E(0,A.cS(d,0,0,0,0)).geg()},
$S:52}
B.b4M.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.a([],y.Q)
for(x=this.c,w=this.a,v=this.b,u=y.f,t=0;t<455;t=q){s=C.c.ga2(A.i9(w.E(0,new A.aC(A.zg(v).a+864e8*t)),d).split(" "))
r=p.length===0||!J.e(J.d9(C.c.gag(p),2),s)
q=t+1
if(r)p.push(A.a([x.$1(t),x.$1(q),s],u))
else J.nd(C.c.gag(p),1,x.$1(q))}return p},
$S:929}
B.ba4.prototype={
$1(d){return A.es(this.a.dQ(A.zg(this.b).a),d)},
$S:47}
B.b5a.prototype={
$2(d,e){return d.aG(e).b.a},
$S:930}
B.b58.prototype={
$1(d){return A.iY(this.a,d)},
$S:47}
B.b59.prototype={
$1(d){var x=A.zk(new A.el(d?"ne":"en",null,null)),w=this.a,v=w.b==="Shukla"?x.gpr():x.gpq()
return v+" "+new A.da(x).rl(w.a)},
$S:47}
B.aI_.prototype={
$0(){var x=this.a,w=A.jA(x).c
w===$&&A.b()
if(w.oT()){x=A.jA(x).c
x===$&&A.b()
x.mn(null)
x=null}else{w=this.b?"/home":"/chart/"+this.c
w=A.jA(x).uY(w,null)
x=w}return x},
$S:0}
B.aI3.prototype={
$1(d){var x=null
return A.cc(A.aO(A.a([A.S(d,x,x,x,x,D.kio,x,x,x),new A.GI(C.rX,x,x,x,C.tV,C.r,new B.aI4(this.a),x,x,x,x,x,x,C.ir,x)],y.p),C.o,C.h,C.b5),x,x)},
$S:86}
B.aI4.prototype={
$0(){var x=this.a,w=A.jA(x).c
w===$&&A.b()
if(w.oT()){x=A.jA(x).c
x===$&&A.b()
x.mn(null)
x=null}else x=A.jA(x).uY("/home",null)
return x},
$S:0}
B.aI2.prototype={
$0(){return C.kx},
$S:141}
B.aI1.prototype={
$2(d,e){return this.a.$1(this.b.gHC())},
$S:931}
B.aI0.prototype={
$1(d){var x=this
return d==null?x.a.$1(x.b.gAt()):new E.Di("index",new B.aHZ(d,x.c,x.d,x.e),null)},
$S:270}
B.aHZ.prototype={
$1(d){var x=this,w=y.a.a(C.b2.qI(d,null))
switch(w.h(0,"type")){case"ready":return B.bMs(x.a,x.b.fF($.zs(),y.O).ge6(),x.c)
case"at":return B.bMr(x.a,C.b.aD(A.f8(w.h(0,"t"))))
case"close":x.d.$0()
break}return null},
$S:162};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.kc,[B.ba7,B.ba8,B.ba5,B.ba6,B.b4N,B.b4M,B.ba4,B.b58,B.b59,B.aI3,B.aI0,B.aHZ])
x(A.rz,[B.b5a,B.aI1])
w(B.y1,A.hV)
x(A.ry,[B.aI_,B.aI4,B.aI2])})()
A.FH(b.typeUniverse,JSON.parse('{"y1":{"hV":[],"V":[],"c":[]}}'))
var y=(function rtii(){var x=A.a9
return{J:x("ip"),z:x("dN<cj?>"),A:x("dN<ib?>"),x:x("eA"),k:x("t<ip>"),R:x("t<da>"),P:x("t<H<H<D>>>"),Q:x("t<H<D>>"),E:x("t<H<f>>"),S:x("t<H<j>>"),f:x("t<D>"),s:x("t<f>"),p:x("t<c>"),u:x("t<r>"),n:x("t<p>"),t:x("t<j>"),c:x("H<H<f>>"),O:x("el"),a:x("ba<f,@>"),K:x("D"),C:x("fj"),N:x("f"),l:x("c"),H:x("cj?")}})();(function constants(){D.Pl=new A.h2(!1,null,null,null,A.a9("h2<cj?>"))
D.UF=new A.aC(7776e9)
D.kfI=new A.d0([C.Q,C.V,C.E,C.a0,C.N],A.a9("d0<ab>"))
D.kio=new A.J(!0,C.aA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["lbc8fjGdaKetJvcut1gtdnoi3Do="]=a.current})($__dart_deferred_initializers__);