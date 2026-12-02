import{Fc as I,Gc as j,Hc as Rt,Ic as Ue,Jc as W,Nc as ot,Sc as Ut,Zf as K,a as Le,cd as le,l as ae,ld as Vt,m as Ce,n as Re,rc as et}from"./chunk-VYI5T3QC.js";import{a as ct,b as Ct}from"./chunk-3XL23ZAW.js";var Ve=Math.pow(2,-24),zt=Symbol("SKIP_GENERATION");function Ln(n){return n.index?n.index.count:n.attributes.position.count}function Q(n){return Ln(n)/3}function Cn(n,t=ArrayBuffer){return n>65535?new Uint32Array(new t(4*n)):new Uint16Array(new t(2*n))}function ze(n,t){if(!n.index){let e=n.attributes.position.count,i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Cn(e,i);n.setIndex(new Ut(s,1));for(let c=0;c<e;c++)s[c]=c}}function ue(n,t){let e=Q(n),i=t||n.drawRange,s=i.start/3,c=(i.start+i.count)/3,r=Math.max(0,s),a=Math.min(e,c)-r;return[{offset:Math.floor(r),count:Math.floor(a)}]}function fe(n,t){if(!n.groups||!n.groups.length)return ue(n,t);let e=[],i=new Set,s=t||n.drawRange,c=s.start/3,r=(s.start+s.count)/3;for(let o of n.groups){let p=o.start/3,u=(o.start+o.count)/3;i.add(Math.max(c,p)),i.add(Math.min(r,u))}let a=Array.from(i.values()).sort((o,p)=>o-p);for(let o=0;o<a.length-1;o++){let p=a[o],u=a[o+1];e.push({offset:Math.floor(p),count:Math.floor(u-p)})}return e}function Oe(n,t){let e=Q(n),i=fe(n,t).sort((r,a)=>r.offset-a.offset),s=i[i.length-1];s.count=Math.min(e-s.offset,s.count);let c=0;return i.forEach(({count:r})=>c+=r),e!==c}function Ot(n,t,e,i,s){let c=1/0,r=1/0,a=1/0,o=-1/0,p=-1/0,u=-1/0,f=1/0,l=1/0,m=1/0,A=-1/0,B=-1/0,x=-1/0;for(let d=t*6,h=(t+e)*6;d<h;d+=6){let T=n[d+0],g=n[d+1],y=T-g,w=T+g;y<c&&(c=y),w>o&&(o=w),T<f&&(f=T),T>A&&(A=T);let b=n[d+2],_=n[d+3],v=b-_,S=b+_;v<r&&(r=v),S>p&&(p=S),b<l&&(l=b),b>B&&(B=b);let E=n[d+4],P=n[d+5],M=E-P,D=E+P;M<a&&(a=M),D>u&&(u=D),E<m&&(m=E),E>x&&(x=E)}i[0]=c,i[1]=r,i[2]=a,i[3]=o,i[4]=p,i[5]=u,s[0]=f,s[1]=l,s[2]=m,s[3]=A,s[4]=B,s[5]=x}function He(n,t=null,e=null,i=null){let s=n.attributes.position,c=n.index?n.index.array:null,r=Q(n),a=s.normalized,o;t===null?(o=new Float32Array(r*6*4),e=0,i=r):(o=t,e=e||0,i=i||r);let p=s.array,u=s.offset||0,f=3;s.isInterleavedBufferAttribute&&(f=s.data.stride);let l=["getX","getY","getZ"];for(let m=e;m<e+i;m++){let A=m*3,B=m*6,x=A+0,d=A+1,h=A+2;c&&(x=c[x],d=c[d],h=c[h]),a||(x=x*f+u,d=d*f+u,h=h*f+u);for(let T=0;T<3;T++){let g,y,w;a?(g=s[l[T]](x),y=s[l[T]](d),w=s[l[T]](h)):(g=p[x+T],y=p[d+T],w=p[h+T]);let b=g;y<b&&(b=y),w<b&&(b=w);let _=g;y>_&&(_=y),w>_&&(_=w);let v=(_-b)/2,S=T*2;o[B+S+0]=b+v,o[B+S+1]=v+(Math.abs(b)+v)*Ve}}return o}function C(n,t,e){return e.min.x=t[n],e.min.y=t[n+1],e.min.z=t[n+2],e.max.x=t[n+3],e.max.y=t[n+4],e.max.z=t[n+5],e}function pe(n){let t=-1,e=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>e&&(e=s,t=i)}return t}function me(n,t){t.set(n)}function de(n,t,e){let i,s;for(let c=0;c<3;c++){let r=c+3;i=n[c],s=t[c],e[c]=i<s?i:s,i=n[r],s=t[r],e[r]=i>s?i:s}}function _t(n,t,e){for(let i=0;i<3;i++){let s=t[n+2*i],c=t[n+2*i+1],r=s-c,a=s+c;r<e[i]&&(e[i]=r),a>e[i+3]&&(e[i+3]=a)}}function at(n){let t=n[3]-n[0],e=n[4]-n[1],i=n[5]-n[2];return 2*(t*e+e*i+i*t)}var tt=32,Un=(n,t)=>n.candidate-t.candidate,nt=new Array(tt).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Ht=new Float32Array(6);function qe(n,t,e,i,s,c){let r=-1,a=0;if(c===0)r=pe(t),r!==-1&&(a=(t[r]+t[r+3])/2);else if(c===1)r=pe(n),r!==-1&&(a=Vn(e,i,s,r));else if(c===2){let o=at(n),p=1.25*s,u=i*6,f=(i+s)*6;for(let l=0;l<3;l++){let m=t[l],x=(t[l+3]-m)/tt;if(s<tt/4){let d=[...nt];d.length=s;let h=0;for(let g=u;g<f;g+=6,h++){let y=d[h];y.candidate=e[g+2*l],y.count=0;let{bounds:w,leftCacheBounds:b,rightCacheBounds:_}=y;for(let v=0;v<3;v++)_[v]=1/0,_[v+3]=-1/0,b[v]=1/0,b[v+3]=-1/0,w[v]=1/0,w[v+3]=-1/0;_t(g,e,w)}d.sort(Un);let T=s;for(let g=0;g<T;g++){let y=d[g];for(;g+1<T&&d[g+1].candidate===y.candidate;)d.splice(g+1,1),T--}for(let g=u;g<f;g+=6){let y=e[g+2*l];for(let w=0;w<T;w++){let b=d[w];y>=b.candidate?_t(g,e,b.rightCacheBounds):(_t(g,e,b.leftCacheBounds),b.count++)}}for(let g=0;g<T;g++){let y=d[g],w=y.count,b=s-y.count,_=y.leftCacheBounds,v=y.rightCacheBounds,S=0;w!==0&&(S=at(_)/o);let E=0;b!==0&&(E=at(v)/o);let P=1+1.25*(S*w+E*b);P<p&&(r=l,p=P,a=y.candidate)}}else{for(let T=0;T<tt;T++){let g=nt[T];g.count=0,g.candidate=m+x+T*x;let y=g.bounds;for(let w=0;w<3;w++)y[w]=1/0,y[w+3]=-1/0}for(let T=u;T<f;T+=6){let w=~~((e[T+2*l]-m)/x);w>=tt&&(w=tt-1);let b=nt[w];b.count++,_t(T,e,b.bounds)}let d=nt[tt-1];me(d.bounds,d.rightCacheBounds);for(let T=tt-2;T>=0;T--){let g=nt[T],y=nt[T+1];de(g.bounds,y.rightCacheBounds,g.rightCacheBounds)}let h=0;for(let T=0;T<tt-1;T++){let g=nt[T],y=g.count,w=g.bounds,_=nt[T+1].rightCacheBounds;y!==0&&(h===0?me(w,Ht):de(w,Ht,Ht)),h+=y;let v=0,S=0;h!==0&&(v=at(Ht)/o);let E=s-h;E!==0&&(S=at(_)/o);let P=1+1.25*(v*h+S*E);P<p&&(r=l,p=P,a=g.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${c} used.`);return{axis:r,pos:a}}function Vn(n,t,e,i){let s=0;for(let c=t,r=t+e;c<r;c++)s+=n[c*6+i*2];return s/e}var lt=class{constructor(){this.boundingData=new Float32Array(6)}};function Ge(n,t,e,i,s,c){let r=i,a=i+s-1,o=c.pos,p=c.axis*2;for(;;){for(;r<=a&&e[r*6+p]<o;)r++;for(;r<=a&&e[a*6+p]>=o;)a--;if(r<a){for(let u=0;u<3;u++){let f=t[r*3+u];t[r*3+u]=t[a*3+u],t[a*3+u]=f}for(let u=0;u<6;u++){let f=e[r*6+u];e[r*6+u]=e[a*6+u],e[a*6+u]=f}r++,a--}else return r}}function Xe(n,t,e,i,s,c){let r=i,a=i+s-1,o=c.pos,p=c.axis*2;for(;;){for(;r<=a&&e[r*6+p]<o;)r++;for(;r<=a&&e[a*6+p]>=o;)a--;if(r<a){let u=n[r];n[r]=n[a],n[a]=u;for(let f=0;f<6;f++){let l=e[r*6+f];e[r*6+f]=e[a*6+f],e[a*6+f]=l}r++,a--}else return r}}function U(n,t){return t[n+15]===65535}function z(n,t){return t[n+6]}function O(n,t){return t[n+14]}function H(n){return n+8}function k(n,t){return t[n+6]}function qt(n,t){return t[n+7]}var je,vt,Gt,We,zn=Math.pow(2,32);function Xt(n){return"count"in n?1:1+Xt(n.left)+Xt(n.right)}function Ye(n,t,e){return je=new Float32Array(e),vt=new Uint32Array(e),Gt=new Uint16Array(e),We=new Uint8Array(e),he(n,t)}function he(n,t){let e=n/4,i=n/2,s="count"in t,c=t.boundingData;for(let r=0;r<6;r++)je[e+r]=c[r];if(s)if(t.buffer){let r=t.buffer;We.set(new Uint8Array(r),n);for(let a=n,o=n+r.byteLength;a<o;a+=32){let p=a/2;U(p,Gt)||(vt[a/4+6]+=e)}return n+r.byteLength}else{let r=t.offset,a=t.count;return vt[e+6]=r,Gt[i+14]=a,Gt[i+15]=65535,n+32}else{let r=t.left,a=t.right,o=t.splitAxis,p;if(p=he(n+32,r),p/4>zn)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return vt[e+6]=p/4,p=he(p,a),vt[e+7]=o,p}}function On(n,t){let e=(n.index?n.index.count:n.attributes.position.count)/3,i=e>2**16,s=i?4:2,c=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),r=i?new Uint32Array(c):new Uint16Array(c);for(let a=0,o=r.length;a<o;a++)r[a]=a;return r}function Hn(n,t,e,i,s){let{maxDepth:c,verbose:r,maxLeafTris:a,strategy:o,onProgress:p,indirect:u}=s,f=n._indirectBuffer,l=n.geometry,m=l.index?l.index.array:null,A=u?Xe:Ge,B=Q(l),x=new Float32Array(6),d=!1,h=new lt;return Ot(t,e,i,h.boundingData,x),g(h,e,i,x),h;function T(y){p&&p(y/B)}function g(y,w,b,_=null,v=0){if(!d&&v>=c&&(d=!0,r&&(console.warn(`MeshBVH: Max depth of ${c} reached when generating BVH. Consider increasing maxDepth.`),console.warn(l))),b<=a||v>=c)return T(w+b),y.offset=w,y.count=b,y;let S=qe(y.boundingData,_,t,w,b,o);if(S.axis===-1)return T(w+b),y.offset=w,y.count=b,y;let E=A(f,m,t,w,b,S);if(E===w||E===w+b)T(w+b),y.offset=w,y.count=b;else{y.splitAxis=S.axis;let P=new lt,M=w,D=E-w;y.left=P,Ot(t,M,D,P.boundingData,x),g(P,M,D,x,v+1);let N=new lt,L=E,X=b-D;y.right=N,Ot(t,L,X,N.boundingData,x),g(N,L,X,x,v+1)}return y}}function Ze(n,t){let e=n.geometry;t.indirect&&(n._indirectBuffer=On(e,t.useSharedArrayBuffer),Oe(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),n._indirectBuffer||ze(e,t);let i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=He(e),c=t.indirect?ue(e,t.range):fe(e,t.range);n._roots=c.map(r=>{let a=Hn(n,s,r.offset,r.count,t),o=Xt(a),p=new i(32*o);return Ye(0,a,p),p})}var Z=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let i=1/0,s=-1/0;for(let c=0,r=t.length;c<r;c++){let o=t[c][e];i=o<i?o:i,s=o>s?o:s}this.min=i,this.max=s}setFromPoints(t,e){let i=1/0,s=-1/0;for(let c=0,r=e.length;c<r;c++){let a=e[c],o=t.dot(a);i=o<i?o:i,s=o>s?o:s}this.min=i,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};Z.prototype.setFromBox=function(){let n=new I;return function(e,i){let s=i.min,c=i.max,r=1/0,a=-1/0;for(let o=0;o<=1;o++)for(let p=0;p<=1;p++)for(let u=0;u<=1;u++){n.x=s.x*o+c.x*(1-o),n.y=s.y*p+c.y*(1-p),n.z=s.z*u+c.z*(1-u);let f=e.dot(n);r=Math.min(f,r),a=Math.max(f,a)}this.min=r,this.max=a}}();var Hi=function(){let n=new Z;return function(e,i){let s=e.points,c=e.satAxes,r=e.satBounds,a=i.points,o=i.satAxes,p=i.satBounds;for(let u=0;u<3;u++){let f=r[u],l=c[u];if(n.setFromPoints(l,a),f.isSeparated(n))return!1}for(let u=0;u<3;u++){let f=p[u],l=o[u];if(n.setFromPoints(l,s),f.isSeparated(n))return!1}}}();var kn=function(){let n=new I,t=new I,e=new I;return function(s,c,r){let a=s.start,o=n,p=c.start,u=t;e.subVectors(a,p),n.subVectors(s.end,s.start),t.subVectors(c.end,c.start);let f=e.dot(u),l=u.dot(o),m=u.dot(u),A=e.dot(o),x=o.dot(o)*m-l*l,d,h;x!==0?d=(f*l-A*m)/x:d=0,h=(f+d*l)/m,r.x=d,r.y=h}}(),Pt=function(){let n=new et,t=new I,e=new I;return function(s,c,r,a){kn(s,c,n);let o=n.x,p=n.y;if(o>=0&&o<=1&&p>=0&&p<=1){s.at(o,r),c.at(p,a);return}else if(o>=0&&o<=1){p<0?c.at(0,a):c.at(1,a),s.closestPointToPoint(a,!0,r);return}else if(p>=0&&p<=1){o<0?s.at(0,r):s.at(1,r),c.closestPointToPoint(r,!0,a);return}else{let u;o<0?u=s.start:u=s.end;let f;p<0?f=c.start:f=c.end;let l=t,m=e;if(s.closestPointToPoint(f,!0,t),c.closestPointToPoint(u,!0,e),l.distanceToSquared(f)<=m.distanceToSquared(u)){r.copy(l),a.copy(f);return}else{r.copy(u),a.copy(m);return}}}}(),Ke=function(){let n=new I,t=new I,e=new Vt,i=new K;return function(c,r){let{radius:a,center:o}=c,{a:p,b:u,c:f}=r;if(i.start=p,i.end=u,i.closestPointToPoint(o,!0,n).distanceTo(o)<=a||(i.start=p,i.end=f,i.closestPointToPoint(o,!0,n).distanceTo(o)<=a)||(i.start=u,i.end=f,i.closestPointToPoint(o,!0,n).distanceTo(o)<=a))return!0;let B=r.getPlane(e);if(Math.abs(B.distanceToPoint(o))<=a){let d=B.projectPoint(o,t);if(r.containsPoint(d))return!0}return!1}}();var qn=1e-15;function xe(n){return Math.abs(n)<qn}var q=class extends ot{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new I),this.satBounds=new Array(4).fill().map(()=>new Z),this.points=[this.a,this.b,this.c],this.sphere=new Rt,this.plane=new Vt,this.needsUpdate=!0}intersectsSphere(t){return Ke(t,this)}update(){let t=this.a,e=this.b,i=this.c,s=this.points,c=this.satAxes,r=this.satBounds,a=c[0],o=r[0];this.getNormal(a),o.setFromPoints(a,s);let p=c[1],u=r[1];p.subVectors(t,e),u.setFromPoints(p,s);let f=c[2],l=r[2];f.subVectors(e,i),l.setFromPoints(f,s);let m=c[3],A=r[3];m.subVectors(i,t),A.setFromPoints(m,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};q.prototype.closestPointToSegment=function(){let n=new I,t=new I,e=new K;return function(s,c=null,r=null){let{start:a,end:o}=s,p=this.points,u,f=1/0;for(let l=0;l<3;l++){let m=(l+1)%3;e.start.copy(p[l]),e.end.copy(p[m]),Pt(e,s,n,t),u=n.distanceToSquared(t),u<f&&(f=u,c&&c.copy(n),r&&r.copy(t))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<f&&(f=u,c&&c.copy(n),r&&r.copy(a)),this.closestPointToPoint(o,n),u=o.distanceToSquared(n),u<f&&(f=u,c&&c.copy(n),r&&r.copy(o)),Math.sqrt(f)}}();q.prototype.intersectsTriangle=function(){let n=new q,t=new Array(3),e=new Array(3),i=new Z,s=new Z,c=new I,r=new I,a=new I,o=new I,p=new I,u=new K,f=new K,l=new K,m=new I;function A(B,x,d){let h=B.points,T=0,g=-1;for(let y=0;y<3;y++){let{start:w,end:b}=u;w.copy(h[y]),b.copy(h[(y+1)%3]),u.delta(r);let _=xe(x.distanceToPoint(w));if(xe(x.normal.dot(r))&&_){d.copy(u),T=2;break}let v=x.intersectLine(u,m);if(!v&&_&&m.copy(w),(v||_)&&!xe(m.distanceTo(b))){if(T<=1)(T===1?d.start:d.end).copy(m),_&&(g=T);else if(T>=2){(g===1?d.start:d.end).copy(m),T=2;break}if(T++,T===2&&g===-1)break}}return T}return function(x,d=null,h=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(n.copy(x),n.update(),x=n);let T=this.plane,g=x.plane;if(Math.abs(T.normal.dot(g.normal))>1-1e-10){let y=this.satBounds,w=this.satAxes;e[0]=x.a,e[1]=x.b,e[2]=x.c;for(let v=0;v<4;v++){let S=y[v],E=w[v];if(i.setFromPoints(E,e),S.isSeparated(i))return!1}let b=x.satBounds,_=x.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let v=0;v<4;v++){let S=b[v],E=_[v];if(i.setFromPoints(E,t),S.isSeparated(i))return!1}for(let v=0;v<4;v++){let S=w[v];for(let E=0;E<4;E++){let P=_[E];if(c.crossVectors(S,P),i.setFromPoints(c,t),s.setFromPoints(c,e),i.isSeparated(s))return!1}}return d&&(h||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),d.start.set(0,0,0),d.end.set(0,0,0)),!0}else{let y=A(this,g,f);if(y===1&&x.containsPoint(f.end))return d&&(d.start.copy(f.end),d.end.copy(f.end)),!0;if(y!==2)return!1;let w=A(x,T,l);if(w===1&&this.containsPoint(l.end))return d&&(d.start.copy(l.end),d.end.copy(l.end)),!0;if(w!==2)return!1;if(f.delta(a),l.delta(o),a.dot(o)<0){let M=l.start;l.start=l.end,l.end=M}let b=f.start.dot(a),_=f.end.dot(a),v=l.start.dot(a),S=l.end.dot(a),E=_<v,P=b<S;return b!==S&&v!==_&&E===P?!1:(d&&(p.subVectors(f.start,l.start),p.dot(a)>0?d.start.copy(f.start):d.start.copy(l.start),p.subVectors(f.end,l.end),p.dot(a)<0?d.end.copy(f.end):d.end.copy(l.end)),!0)}}}();q.prototype.distanceToPoint=function(){let n=new I;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}}();q.prototype.distanceToTriangle=function(){let n=new I,t=new I,e=["a","b","c"],i=new K,s=new K;return function(r,a=null,o=null){let p=a||o?i:null;if(this.intersectsTriangle(r,p))return(a||o)&&(a&&p.getCenter(a),o&&p.getCenter(o)),0;let u=1/0;for(let f=0;f<3;f++){let l,m=e[f],A=r[m];this.closestPointToPoint(A,n),l=A.distanceToSquared(n),l<u&&(u=l,a&&a.copy(n),o&&o.copy(A));let B=this[m];r.closestPointToPoint(B,n),l=B.distanceToSquared(n),l<u&&(u=l,a&&a.copy(B),o&&o.copy(n))}for(let f=0;f<3;f++){let l=e[f],m=e[(f+1)%3];i.set(this[l],this[m]);for(let A=0;A<3;A++){let B=e[A],x=e[(A+1)%3];s.set(r[B],r[x]),Pt(i,s,n,t);let d=n.distanceToSquared(t);d<u&&(u=d,a&&a.copy(n),o&&o.copy(t))}}return Math.sqrt(u)}}();var V=class{constructor(t,e,i){this.isOrientedBox=!0,this.min=new I,this.max=new I,this.matrix=new W,this.invMatrix=new W,this.points=new Array(8).fill().map(()=>new I),this.satAxes=new Array(3).fill().map(()=>new I),this.satBounds=new Array(3).fill().map(()=>new Z),this.alignedSatBounds=new Array(3).fill().map(()=>new Z),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),i&&this.matrix.copy(i)}set(t,e,i){this.min.copy(t),this.max.copy(e),this.matrix.copy(i),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};V.prototype.update=function(){return function(){let t=this.matrix,e=this.min,i=this.max,s=this.points;for(let p=0;p<=1;p++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let l=1*p|2*u|4*f,m=s[l];m.x=p?i.x:e.x,m.y=u?i.y:e.y,m.z=f?i.z:e.z,m.applyMatrix4(t)}let c=this.satBounds,r=this.satAxes,a=s[0];for(let p=0;p<3;p++){let u=r[p],f=c[p],l=1<<p,m=s[l];u.subVectors(a,m),f.setFromPoints(u,s)}let o=this.alignedSatBounds;o[0].setFromPointsField(s,"x"),o[1].setFromPointsField(s,"y"),o[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}}();V.prototype.intersectsBox=function(){let n=new Z;return function(e){this.needsUpdate&&this.update();let i=e.min,s=e.max,c=this.satBounds,r=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let o=0;o<3;o++){let p=r[o],u=c[o];if(n.setFromBox(p,e),u.isSeparated(n))return!1}return!0}}();V.prototype.intersectsTriangle=function(){let n=new q,t=new Array(3),e=new Z,i=new Z,s=new I;return function(r){this.needsUpdate&&this.update(),r.isExtendedTriangle?r.needsUpdate&&r.update():(n.copy(r),n.update(),r=n);let a=this.satBounds,o=this.satAxes;t[0]=r.a,t[1]=r.b,t[2]=r.c;for(let l=0;l<3;l++){let m=a[l],A=o[l];if(e.setFromPoints(A,t),m.isSeparated(e))return!1}let p=r.satBounds,u=r.satAxes,f=this.points;for(let l=0;l<3;l++){let m=p[l],A=u[l];if(e.setFromPoints(A,f),m.isSeparated(e))return!1}for(let l=0;l<3;l++){let m=o[l];for(let A=0;A<4;A++){let B=u[A];if(s.crossVectors(m,B),e.setFromPoints(s,t),i.setFromPoints(s,f),e.isSeparated(i))return!1}}return!0}}();V.prototype.closestPointToPoint=function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}}();V.prototype.distanceToPoint=function(){let n=new I;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}}();V.prototype.distanceToBox=function(){let n=["x","y","z"],t=new Array(12).fill().map(()=>new K),e=new Array(12).fill().map(()=>new K),i=new I,s=new I;return function(r,a=0,o=null,p=null){if(this.needsUpdate&&this.update(),this.intersectsBox(r))return(o||p)&&(r.getCenter(s),this.closestPointToPoint(s,i),r.closestPointToPoint(i,s),o&&o.copy(i),p&&p.copy(s)),0;let u=a*a,f=r.min,l=r.max,m=this.points,A=1/0;for(let x=0;x<8;x++){let d=m[x];s.copy(d).clamp(f,l);let h=d.distanceToSquared(s);if(h<A&&(A=h,o&&o.copy(d),p&&p.copy(s),h<u))return Math.sqrt(h)}let B=0;for(let x=0;x<3;x++)for(let d=0;d<=1;d++)for(let h=0;h<=1;h++){let T=(x+1)%3,g=(x+2)%3,y=d<<T|h<<g,w=1<<x|d<<T|h<<g,b=m[y],_=m[w];t[B].set(b,_);let S=n[x],E=n[T],P=n[g],M=e[B],D=M.start,N=M.end;D[S]=f[S],D[E]=d?f[E]:l[E],D[P]=h?f[P]:l[E],N[S]=l[S],N[E]=d?f[E]:l[E],N[P]=h?f[P]:l[E],B++}for(let x=0;x<=1;x++)for(let d=0;d<=1;d++)for(let h=0;h<=1;h++){s.x=x?l.x:f.x,s.y=d?l.y:f.y,s.z=h?l.z:f.z,this.closestPointToPoint(s,i);let T=s.distanceToSquared(i);if(T<A&&(A=T,o&&o.copy(i),p&&p.copy(s),T<u))return Math.sqrt(T)}for(let x=0;x<12;x++){let d=t[x];for(let h=0;h<12;h++){let T=e[h];Pt(d,T,i,s);let g=i.distanceToSquared(s);if(g<A&&(A=g,o&&o.copy(i),p&&p.copy(s),g<u))return Math.sqrt(g)}}return Math.sqrt(A)}}();var it=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var ye=class extends it{constructor(){super(()=>new q)}},Y=new ye;var Te=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=i=>{e&&t.push(e),e=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},F=new Te;var st,ft,ut=[],Wt=new it(()=>new j);function $e(n,t,e,i,s,c){st=Wt.getPrimitive(),ft=Wt.getPrimitive(),ut.push(st,ft),F.setBuffer(n._roots[t]);let r=ge(0,n.geometry,e,i,s,c);F.clearBuffer(),Wt.releasePrimitive(st),Wt.releasePrimitive(ft),ut.pop(),ut.pop();let a=ut.length;return a>0&&(ft=ut[a-1],st=ut[a-2]),r}function ge(n,t,e,i,s=null,c=0,r=0){let{float32Array:a,uint16Array:o,uint32Array:p}=F,u=n*2;if(U(u,o)){let A=z(n,p),B=O(u,o);return C(n,a,st),i(A,B,!1,r,c+n,st)}else{let P=function(D){let{uint16Array:N,uint32Array:L}=F,X=D*2;for(;!U(X,N);)D=H(D),X=D*2;return z(D,L)},M=function(D){let{uint16Array:N,uint32Array:L}=F,X=D*2;for(;!U(X,N);)D=k(D,L),X=D*2;return z(D,L)+O(X,N)};var l=P,m=M;let A=H(n),B=k(n,p),x=A,d=B,h,T,g,y;if(s&&(g=st,y=ft,C(x,a,g),C(d,a,y),h=s(g),T=s(y),T<h)){x=B,d=A;let D=h;h=T,T=D,g=y}g||(g=st,C(x,a,g));let w=U(x*2,o),b=e(g,w,h,r+1,c+x),_;if(b===2){let D=P(x),L=M(x)-D;_=i(D,L,!0,r+1,c+x,g)}else _=b&&ge(x,t,e,i,s,c,r+1);if(_)return!0;y=ft,C(d,a,y);let v=U(d*2,o),S=e(y,v,T,r+1,c+d),E;if(S===2){let D=P(d),L=M(d)-D;E=i(D,L,!0,r+1,c+d,y)}else E=S&&ge(d,t,e,i,s,c,r+1);return!!E}}var Et=new I,be=new I;function Je(n,t,e={},i=0,s=1/0){let c=i*i,r=s*s,a=1/0,o=null;if(n.shapecast({boundsTraverseOrder:u=>(Et.copy(t).clamp(u.min,u.max),Et.distanceToSquared(t)),intersectsBounds:(u,f,l)=>l<a&&l<r,intersectsTriangle:(u,f)=>{u.closestPointToPoint(t,Et);let l=t.distanceToSquared(Et);return l<a&&(be.copy(Et),a=l,o=f),l<c}}),a===1/0)return null;let p=Math.sqrt(a);return e.point?e.point.copy(be):e.point=be.clone(),e.distance=p,e.faceIndex=o,e}var pt=new I,mt=new I,dt=new I,Yt=new et,Zt=new et,Kt=new et,Qe=new I,tn=new I,en=new I,$t=new I;function Xn(n,t,e,i,s,c,r,a){let o;if(c===Ce?o=n.intersectTriangle(i,e,t,!0,s):o=n.intersectTriangle(t,e,i,c!==Re,s),o===null)return null;let p=n.origin.distanceTo(s);return p<r||p>a?null:{distance:p,point:s.clone()}}function jn(n,t,e,i,s,c,r,a,o,p,u){pt.fromBufferAttribute(t,c),mt.fromBufferAttribute(t,r),dt.fromBufferAttribute(t,a);let f=Xn(n,pt,mt,dt,$t,o,p,u);if(f){i&&(Yt.fromBufferAttribute(i,c),Zt.fromBufferAttribute(i,r),Kt.fromBufferAttribute(i,a),f.uv=ot.getInterpolation($t,pt,mt,dt,Yt,Zt,Kt,new et)),s&&(Yt.fromBufferAttribute(s,c),Zt.fromBufferAttribute(s,r),Kt.fromBufferAttribute(s,a),f.uv1=ot.getInterpolation($t,pt,mt,dt,Yt,Zt,Kt,new et)),e&&(Qe.fromBufferAttribute(e,c),tn.fromBufferAttribute(e,r),en.fromBufferAttribute(e,a),f.normal=ot.getInterpolation($t,pt,mt,dt,Qe,tn,en,new I),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let l={a:c,b:r,c:a,normal:new I,materialIndex:0};ot.getNormal(pt,mt,dt,l.normal),f.face=l,f.faceIndex=c}return f}function ht(n,t,e,i,s,c,r){let a=i*3,o=a+0,p=a+1,u=a+2,f=n.index;n.index&&(o=f.getX(o),p=f.getX(p),u=f.getX(u));let{position:l,normal:m,uv:A,uv1:B}=n.attributes,x=jn(e,l,m,A,B,o,p,u,t,c,r);return x?(x.faceIndex=i,s&&s.push(x),x):null}function R(n,t,e,i){let s=n.a,c=n.b,r=n.c,a=t,o=t+1,p=t+2;e&&(a=e.getX(a),o=e.getX(o),p=e.getX(p)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),c.x=i.getX(o),c.y=i.getY(o),c.z=i.getZ(o),r.x=i.getX(p),r.y=i.getY(p),r.z=i.getZ(p)}function nn(n,t,e,i,s,c,r,a){let{geometry:o,_indirectBuffer:p}=n;for(let u=i,f=i+s;u<f;u++)ht(o,t,e,u,c,r,a)}function sn(n,t,e,i,s,c,r){let{geometry:a,_indirectBuffer:o}=n,p=1/0,u=null;for(let f=i,l=i+s;f<l;f++){let m;m=ht(a,t,e,f,null,c,r),m&&m.distance<p&&(u=m,p=m.distance)}return u}function rn(n,t,e,i,s,c,r){let{geometry:a}=e,{index:o}=a,p=a.attributes.position;for(let u=n,f=t+n;u<f;u++){let l;if(l=u,R(r,l*3,o,p),r.needsUpdate=!0,i(r,l,s,c))return!0}return!1}function on(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position,c,r,a,o,p=0,u=n._roots;for(let l=0,m=u.length;l<m;l++)c=u[l],r=new Uint32Array(c),a=new Uint16Array(c),o=new Float32Array(c),f(0,p),p+=c.byteLength;function f(l,m,A=!1){let B=l*2;if(a[B+15]===65535){let d=r[l+6],h=a[B+14],T=1/0,g=1/0,y=1/0,w=-1/0,b=-1/0,_=-1/0;for(let v=3*d,S=3*(d+h);v<S;v++){let E=i[v],P=s.getX(E),M=s.getY(E),D=s.getZ(E);P<T&&(T=P),P>w&&(w=P),M<g&&(g=M),M>b&&(b=M),D<y&&(y=D),D>_&&(_=D)}return o[l+0]!==T||o[l+1]!==g||o[l+2]!==y||o[l+3]!==w||o[l+4]!==b||o[l+5]!==_?(o[l+0]=T,o[l+1]=g,o[l+2]=y,o[l+3]=w,o[l+4]=b,o[l+5]=_,!0):!1}else{let d=l+8,h=r[l+6],T=d+m,g=h+m,y=A,w=!1,b=!1;t?y||(w=t.has(T),b=t.has(g),y=!w&&!b):(w=!0,b=!0);let _=y||w,v=y||b,S=!1;_&&(S=f(d,m,y));let E=!1;v&&(E=f(h,m,y));let P=S||E;if(P)for(let M=0;M<3;M++){let D=d+M,N=h+M,L=o[D],X=o[D+3],wt=o[N],Bt=o[N+3];o[l+M]=L<wt?L:wt,o[l+M+3]=X>Bt?X:Bt}return P}}}function $(n,t,e,i,s){let c,r,a,o,p,u,f=1/e.direction.x,l=1/e.direction.y,m=1/e.direction.z,A=e.origin.x,B=e.origin.y,x=e.origin.z,d=t[n],h=t[n+3],T=t[n+1],g=t[n+3+1],y=t[n+2],w=t[n+3+2];return f>=0?(c=(d-A)*f,r=(h-A)*f):(c=(h-A)*f,r=(d-A)*f),l>=0?(a=(T-B)*l,o=(g-B)*l):(a=(g-B)*l,o=(T-B)*l),c>o||a>r||((a>c||isNaN(c))&&(c=a),(o<r||isNaN(r))&&(r=o),m>=0?(p=(y-x)*m,u=(w-x)*m):(p=(w-x)*m,u=(y-x)*m),c>u||p>r)?!1:((p>c||c!==c)&&(c=p),(u<r||r!==r)&&(r=u),c<=s&&r>=i)}function cn(n,t,e,i,s,c,r,a){let{geometry:o,_indirectBuffer:p}=n;for(let u=i,f=i+s;u<f;u++){let l=p?p[u]:u;ht(o,t,e,l,c,r,a)}}function an(n,t,e,i,s,c,r){let{geometry:a,_indirectBuffer:o}=n,p=1/0,u=null;for(let f=i,l=i+s;f<l;f++){let m;m=ht(a,t,e,o?o[f]:f,null,c,r),m&&m.distance<p&&(u=m,p=m.distance)}return u}function ln(n,t,e,i,s,c,r){let{geometry:a}=e,{index:o}=a,p=a.attributes.position;for(let u=n,f=t+n;u<f;u++){let l;if(l=e.resolveTriangleIndex(u),R(r,l*3,o,p),r.needsUpdate=!0,i(r,l,s,c))return!0}return!1}function un(n,t,e,i,s,c,r){F.setBuffer(n._roots[t]),we(0,n,e,i,s,c,r),F.clearBuffer()}function we(n,t,e,i,s,c,r){let{float32Array:a,uint16Array:o,uint32Array:p}=F,u=n*2;if(U(u,o)){let l=z(n,p),m=O(u,o);nn(t,e,i,l,m,s,c,r)}else{let l=H(n);$(l,a,i,c,r)&&we(l,t,e,i,s,c,r);let m=k(n,p);$(m,a,i,c,r)&&we(m,t,e,i,s,c,r)}}var Wn=["x","y","z"];function fn(n,t,e,i,s,c){F.setBuffer(n._roots[t]);let r=Be(0,n,e,i,s,c);return F.clearBuffer(),r}function Be(n,t,e,i,s,c){let{float32Array:r,uint16Array:a,uint32Array:o}=F,p=n*2;if(U(p,a)){let f=z(n,o),l=O(p,a);return sn(t,e,i,f,l,s,c)}else{let f=qt(n,o),l=Wn[f],A=i.direction[l]>=0,B,x;A?(B=H(n),x=k(n,o)):(B=k(n,o),x=H(n));let h=$(B,r,i,s,c)?Be(B,t,e,i,s,c):null;if(h){let y=h.point[l];if(A?y<=r[x+f]:y>=r[x+f+3])return h}let g=$(x,r,i,s,c)?Be(x,t,e,i,s,c):null;return h&&g?h.distance<=g.distance?h:g:h||g||null}}var Jt=new j,xt=new q,yt=new q,Dt=new W,pn=new V,Qt=new V;function mn(n,t,e,i){F.setBuffer(n._roots[t]);let s=_e(0,n,e,i);return F.clearBuffer(),s}function _e(n,t,e,i,s=null){let{float32Array:c,uint16Array:r,uint32Array:a}=F,o=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),pn.set(e.boundingBox.min,e.boundingBox.max,i),s=pn),U(o,r)){let u=t.geometry,f=u.index,l=u.attributes.position,m=e.index,A=e.attributes.position,B=z(n,a),x=O(o,r);if(Dt.copy(i).invert(),e.boundsTree)return C(n,c,Qt),Qt.matrix.copy(Dt),Qt.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:h=>Qt.intersectsBox(h),intersectsTriangle:h=>{h.a.applyMatrix4(i),h.b.applyMatrix4(i),h.c.applyMatrix4(i),h.needsUpdate=!0;for(let T=B*3,g=(x+B)*3;T<g;T+=3)if(R(yt,T,f,l),yt.needsUpdate=!0,h.intersectsTriangle(yt))return!0;return!1}});for(let d=B*3,h=(x+B)*3;d<h;d+=3){R(xt,d,f,l),xt.a.applyMatrix4(Dt),xt.b.applyMatrix4(Dt),xt.c.applyMatrix4(Dt),xt.needsUpdate=!0;for(let T=0,g=m.count;T<g;T+=3)if(R(yt,T,m,A),yt.needsUpdate=!0,xt.intersectsTriangle(yt))return!0}}else{let u=n+8,f=a[n+6];return C(u,c,Jt),!!(s.intersectsBox(Jt)&&_e(u,t,e,i,s)||(C(f,c,Jt),s.intersectsBox(Jt)&&_e(f,t,e,i,s)))}}var te=new W,ve=new V,It=new V,Yn=new I,Zn=new I,Kn=new I,$n=new I;function dn(n,t,e,i={},s={},c=0,r=1/0){t.boundingBox||t.computeBoundingBox(),ve.set(t.boundingBox.min,t.boundingBox.max,e),ve.needsUpdate=!0;let a=n.geometry,o=a.attributes.position,p=a.index,u=t.attributes.position,f=t.index,l=Y.getPrimitive(),m=Y.getPrimitive(),A=Yn,B=Zn,x=null,d=null;s&&(x=Kn,d=$n);let h=1/0,T=null,g=null;return te.copy(e).invert(),It.matrix.copy(te),n.shapecast({boundsTraverseOrder:y=>ve.distanceToBox(y),intersectsBounds:(y,w,b)=>b<h&&b<r?(w&&(It.min.copy(y.min),It.max.copy(y.max),It.needsUpdate=!0),!0):!1,intersectsRange:(y,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:_=>It.distanceToBox(_),intersectsBounds:(_,v,S)=>S<h&&S<r,intersectsRange:(_,v)=>{for(let S=_,E=_+v;S<E;S++){R(m,3*S,f,u),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let P=y,M=y+w;P<M;P++){R(l,3*P,p,o),l.needsUpdate=!0;let D=l.distanceToTriangle(m,A,x);if(D<h&&(B.copy(A),d&&d.copy(x),h=D,T=P,g=S),D<c)return!0}}}});{let b=Q(t);for(let _=0,v=b;_<v;_++){R(m,3*_,f,u),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let S=y,E=y+w;S<E;S++){R(l,3*S,p,o),l.needsUpdate=!0;let P=l.distanceToTriangle(m,A,x);if(P<h&&(B.copy(A),d&&d.copy(x),h=P,T=S,g=_),P<c)return!0}}}}}),Y.releasePrimitive(l),Y.releasePrimitive(m),h===1/0?null:(i.point?i.point.copy(B):i.point=B.clone(),i.distance=h,i.faceIndex=T,s&&(s.point?s.point.copy(d):s.point=d.clone(),s.point.applyMatrix4(te),B.applyMatrix4(te),s.distance=B.sub(s.point).length(),s.faceIndex=g),i)}function hn(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=n.geometry,i=e.index?e.index.array:null,s=e.attributes.position,c,r,a,o,p=0,u=n._roots;for(let l=0,m=u.length;l<m;l++)c=u[l],r=new Uint32Array(c),a=new Uint16Array(c),o=new Float32Array(c),f(0,p),p+=c.byteLength;function f(l,m,A=!1){let B=l*2;if(a[B+15]===65535){let d=r[l+6],h=a[B+14],T=1/0,g=1/0,y=1/0,w=-1/0,b=-1/0,_=-1/0;for(let v=d,S=d+h;v<S;v++){let E=3*n.resolveTriangleIndex(v);for(let P=0;P<3;P++){let M=E+P;M=i?i[M]:M;let D=s.getX(M),N=s.getY(M),L=s.getZ(M);D<T&&(T=D),D>w&&(w=D),N<g&&(g=N),N>b&&(b=N),L<y&&(y=L),L>_&&(_=L)}}return o[l+0]!==T||o[l+1]!==g||o[l+2]!==y||o[l+3]!==w||o[l+4]!==b||o[l+5]!==_?(o[l+0]=T,o[l+1]=g,o[l+2]=y,o[l+3]=w,o[l+4]=b,o[l+5]=_,!0):!1}else{let d=l+8,h=r[l+6],T=d+m,g=h+m,y=A,w=!1,b=!1;t?y||(w=t.has(T),b=t.has(g),y=!w&&!b):(w=!0,b=!0);let _=y||w,v=y||b,S=!1;_&&(S=f(d,m,y));let E=!1;v&&(E=f(h,m,y));let P=S||E;if(P)for(let M=0;M<3;M++){let D=d+M,N=h+M,L=o[D],X=o[D+3],wt=o[N],Bt=o[N+3];o[l+M]=L<wt?L:wt,o[l+M+3]=X>Bt?X:Bt}return P}}}function xn(n,t,e,i,s,c,r){F.setBuffer(n._roots[t]),Se(0,n,e,i,s,c,r),F.clearBuffer()}function Se(n,t,e,i,s,c,r){let{float32Array:a,uint16Array:o,uint32Array:p}=F,u=n*2;if(U(u,o)){let l=z(n,p),m=O(u,o);cn(t,e,i,l,m,s,c,r)}else{let l=H(n);$(l,a,i,c,r)&&Se(l,t,e,i,s,c,r);let m=k(n,p);$(m,a,i,c,r)&&Se(m,t,e,i,s,c,r)}}var Jn=["x","y","z"];function yn(n,t,e,i,s,c){F.setBuffer(n._roots[t]);let r=Pe(0,n,e,i,s,c);return F.clearBuffer(),r}function Pe(n,t,e,i,s,c){let{float32Array:r,uint16Array:a,uint32Array:o}=F,p=n*2;if(U(p,a)){let f=z(n,o),l=O(p,a);return an(t,e,i,f,l,s,c)}else{let f=qt(n,o),l=Jn[f],A=i.direction[l]>=0,B,x;A?(B=H(n),x=k(n,o)):(B=k(n,o),x=H(n));let h=$(B,r,i,s,c)?Pe(B,t,e,i,s,c):null;if(h){let y=h.point[l];if(A?y<=r[x+f]:y>=r[x+f+3])return h}let g=$(x,r,i,s,c)?Pe(x,t,e,i,s,c):null;return h&&g?h.distance<=g.distance?h:g:h||g||null}}var ee=new j,Tt=new q,gt=new q,Mt=new W,Tn=new V,ne=new V;function gn(n,t,e,i){F.setBuffer(n._roots[t]);let s=Ee(0,n,e,i);return F.clearBuffer(),s}function Ee(n,t,e,i,s=null){let{float32Array:c,uint16Array:r,uint32Array:a}=F,o=n*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Tn.set(e.boundingBox.min,e.boundingBox.max,i),s=Tn),U(o,r)){let u=t.geometry,f=u.index,l=u.attributes.position,m=e.index,A=e.attributes.position,B=z(n,a),x=O(o,r);if(Mt.copy(i).invert(),e.boundsTree)return C(n,c,ne),ne.matrix.copy(Mt),ne.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:h=>ne.intersectsBox(h),intersectsTriangle:h=>{h.a.applyMatrix4(i),h.b.applyMatrix4(i),h.c.applyMatrix4(i),h.needsUpdate=!0;for(let T=B,g=x+B;T<g;T++)if(R(gt,3*t.resolveTriangleIndex(T),f,l),gt.needsUpdate=!0,h.intersectsTriangle(gt))return!0;return!1}});for(let d=B,h=x+B;d<h;d++){let T=t.resolveTriangleIndex(d);R(Tt,3*T,f,l),Tt.a.applyMatrix4(Mt),Tt.b.applyMatrix4(Mt),Tt.c.applyMatrix4(Mt),Tt.needsUpdate=!0;for(let g=0,y=m.count;g<y;g+=3)if(R(gt,g,m,A),gt.needsUpdate=!0,Tt.intersectsTriangle(gt))return!0}}else{let u=n+8,f=a[n+6];return C(u,c,ee),!!(s.intersectsBox(ee)&&Ee(u,t,e,i,s)||(C(f,c,ee),s.intersectsBox(ee)&&Ee(f,t,e,i,s)))}}var ie=new W,De=new V,Ft=new V,Qn=new I,ti=new I,ei=new I,ni=new I;function An(n,t,e,i={},s={},c=0,r=1/0){t.boundingBox||t.computeBoundingBox(),De.set(t.boundingBox.min,t.boundingBox.max,e),De.needsUpdate=!0;let a=n.geometry,o=a.attributes.position,p=a.index,u=t.attributes.position,f=t.index,l=Y.getPrimitive(),m=Y.getPrimitive(),A=Qn,B=ti,x=null,d=null;s&&(x=ei,d=ni);let h=1/0,T=null,g=null;return ie.copy(e).invert(),Ft.matrix.copy(ie),n.shapecast({boundsTraverseOrder:y=>De.distanceToBox(y),intersectsBounds:(y,w,b)=>b<h&&b<r?(w&&(Ft.min.copy(y.min),Ft.max.copy(y.max),Ft.needsUpdate=!0),!0):!1,intersectsRange:(y,w)=>{if(t.boundsTree){let b=t.boundsTree;return b.shapecast({boundsTraverseOrder:_=>Ft.distanceToBox(_),intersectsBounds:(_,v,S)=>S<h&&S<r,intersectsRange:(_,v)=>{for(let S=_,E=_+v;S<E;S++){let P=b.resolveTriangleIndex(S);R(m,3*P,f,u),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let M=y,D=y+w;M<D;M++){let N=n.resolveTriangleIndex(M);R(l,3*N,p,o),l.needsUpdate=!0;let L=l.distanceToTriangle(m,A,x);if(L<h&&(B.copy(A),d&&d.copy(x),h=L,T=M,g=S),L<c)return!0}}}})}else{let b=Q(t);for(let _=0,v=b;_<v;_++){R(m,3*_,f,u),m.a.applyMatrix4(e),m.b.applyMatrix4(e),m.c.applyMatrix4(e),m.needsUpdate=!0;for(let S=y,E=y+w;S<E;S++){let P=n.resolveTriangleIndex(S);R(l,3*P,p,o),l.needsUpdate=!0;let M=l.distanceToTriangle(m,A,x);if(M<h&&(B.copy(A),d&&d.copy(x),h=M,T=S,g=_),M<c)return!0}}}}}),Y.releasePrimitive(l),Y.releasePrimitive(m),h===1/0?null:(i.point?i.point.copy(B):i.point=B.clone(),i.distance=h,i.faceIndex=T,s&&(s.point?s.point.copy(d):s.point=d.clone(),s.point.applyMatrix4(ie),B.applyMatrix4(ie),s.distance=B.sub(s.point).length(),s.faceIndex=g),i)}function bn(){return typeof SharedArrayBuffer<"u"}var Nt=new F.constructor,se=new F.constructor,rt=new it(()=>new j),At=new j,bt=new j,Ie=new j,Me=new j,Fe=!1;function wn(n,t,e,i){if(Fe)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Fe=!0;let s=n._roots,c=t._roots,r,a=0,o=0,p=new W().copy(e).invert();for(let u=0,f=s.length;u<f;u++){Nt.setBuffer(s[u]),o=0;let l=rt.getPrimitive();C(0,Nt.float32Array,l),l.applyMatrix4(p);for(let m=0,A=c.length;m<A&&(se.setBuffer(c[m]),r=J(0,0,e,p,i,a,o,0,0,l),se.clearBuffer(),o+=c[m].length,!r);m++);if(rt.releasePrimitive(l),Nt.clearBuffer(),a+=s[u].length,r)break}return Fe=!1,r}function J(n,t,e,i,s,c=0,r=0,a=0,o=0,p=null,u=!1){let f,l;u?(f=se,l=Nt):(f=Nt,l=se);let m=f.float32Array,A=f.uint32Array,B=f.uint16Array,x=l.float32Array,d=l.uint32Array,h=l.uint16Array,T=n*2,g=t*2,y=U(T,B),w=U(g,h),b=!1;if(w&&y)u?b=s(z(t,d),O(t*2,h),z(n,A),O(n*2,B),o,r+t,a,c+n):b=s(z(n,A),O(n*2,B),z(t,d),O(t*2,h),a,c+n,o,r+t);else if(w){let _=rt.getPrimitive();C(t,x,_),_.applyMatrix4(e);let v=H(n),S=k(n,A);C(v,m,At),C(S,m,bt);let E=_.intersectsBox(At),P=_.intersectsBox(bt);b=E&&J(t,v,i,e,s,r,c,o,a+1,_,!u)||P&&J(t,S,i,e,s,r,c,o,a+1,_,!u),rt.releasePrimitive(_)}else{let _=H(t),v=k(t,d);C(_,x,Ie),C(v,x,Me);let S=p.intersectsBox(Ie),E=p.intersectsBox(Me);if(S&&E)b=J(n,_,e,i,s,c,r,a,o+1,p,u)||J(n,v,e,i,s,c,r,a,o+1,p,u);else if(S)if(y)b=J(n,_,e,i,s,c,r,a,o+1,p,u);else{let P=rt.getPrimitive();P.copy(Ie).applyMatrix4(e);let M=H(n),D=k(n,A);C(M,m,At),C(D,m,bt);let N=P.intersectsBox(At),L=P.intersectsBox(bt);b=N&&J(_,M,i,e,s,r,c,o,a+1,P,!u)||L&&J(_,D,i,e,s,r,c,o,a+1,P,!u),rt.releasePrimitive(P)}else if(E)if(y)b=J(n,v,e,i,s,c,r,a,o+1,p,u);else{let P=rt.getPrimitive();P.copy(Me).applyMatrix4(e);let M=H(n),D=k(n,A);C(M,m,At),C(D,m,bt);let N=P.intersectsBox(At),L=P.intersectsBox(bt);b=N&&J(v,M,i,e,s,r,c,o,a+1,P,!u)||L&&J(v,D,i,e,s,r,c,o,a+1,P,!u),rt.releasePrimitive(P)}}return b}var re=new V,Bn=new j,ii={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Lt=class n{static serialize(t,e={}){e=ct({cloneBuffers:!0},e);let i=t.geometry,s=t._roots,c=t._indirectBuffer,r=i.getIndex(),a;return e.cloneBuffers?a={roots:s.map(o=>o.slice()),index:r?r.array.slice():null,indirectBuffer:c?c.slice():null}:a={roots:s,index:r?r.array:null,indirectBuffer:c},a}static deserialize(t,e,i={}){i=ct({setIndex:!0,indirect:!!t.indirectBuffer},i);let{index:s,roots:c,indirectBuffer:r}=t,a=new n(e,Ct(ct({},i),{[zt]:!0}));if(a._roots=c,a._indirectBuffer=r||null,i.setIndex){let o=e.getIndex();if(o===null){let p=new Ut(t.index,1,!1);e.setIndex(p)}else o.array!==s&&(o.array.set(s),o.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign(Ct(ct({},ii),{[zt]:!1}),e),e.useSharedArrayBuffer&&!bn())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[zt]||(Ze(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new j))),this.resolveTriangleIndex=e.indirect?i=>this._indirectBuffer[i]:i=>i}refit(t=null){return(this.indirect?hn:on)(this,t)}traverse(t,e=0){let i=this._roots[e],s=new Uint32Array(i),c=new Uint16Array(i);r(0);function r(a,o=0){let p=a*2,u=c[p+15]===65535;if(u){let f=s[a+6],l=c[p+14];t(o,u,new Float32Array(i,a*4,6),f,l)}else{let f=a+32/4,l=s[a+6],m=s[a+7];t(o,u,new Float32Array(i,a*4,6),m)||(r(f,o+1),r(l,o+1))}}}raycast(t,e=ae,i=0,s=1/0){let c=this._roots,r=this.geometry,a=[],o=e.isMaterial,p=Array.isArray(e),u=r.groups,f=o?e.side:e,l=this.indirect?xn:un;for(let m=0,A=c.length;m<A;m++){let B=p?e[u[m].materialIndex].side:f,x=a.length;if(l(this,m,B,t,a,i,s),p){let d=u[m].materialIndex;for(let h=x,T=a.length;h<T;h++)a[h].face.materialIndex=d}}return a}raycastFirst(t,e=ae,i=0,s=1/0){let c=this._roots,r=this.geometry,a=e.isMaterial,o=Array.isArray(e),p=null,u=r.groups,f=a?e.side:e,l=this.indirect?yn:fn;for(let m=0,A=c.length;m<A;m++){let B=o?e[u[m].materialIndex].side:f,x=l(this,m,B,t,i,s);x!=null&&(p==null||x.distance<p.distance)&&(p=x,o&&(x.face.materialIndex=u[m].materialIndex))}return p}intersectsGeometry(t,e){let i=!1,s=this._roots,c=this.indirect?gn:mn;for(let r=0,a=s.length;r<a&&(i=c(this,r,t,e),!i);r++);return i}shapecast(t){let e=Y.getPrimitive(),i=this.indirect?ln:rn,{boundsTraverseOrder:s,intersectsBounds:c,intersectsRange:r,intersectsTriangle:a}=t;if(r&&a){let f=r;r=(l,m,A,B,x)=>f(l,m,A,B,x)?!0:i(l,m,this,a,A,B,e)}else r||(a?r=(f,l,m,A)=>i(f,l,this,a,m,A,e):r=(f,l,m)=>m);let o=!1,p=0,u=this._roots;for(let f=0,l=u.length;f<l;f++){let m=u[f];if(o=$e(this,f,c,r,s,p),o)break;p+=m.byteLength}return Y.releasePrimitive(e),o}bvhcast(t,e,i){let{intersectsRanges:s,intersectsTriangles:c}=i,r=Y.getPrimitive(),a=this.geometry.index,o=this.geometry.attributes.position,p=this.indirect?A=>{let B=this.resolveTriangleIndex(A);R(r,B*3,a,o)}:A=>{R(r,A*3,a,o)},u=Y.getPrimitive(),f=t.geometry.index,l=t.geometry.attributes.position,m=t.indirect?A=>{let B=t.resolveTriangleIndex(A);R(u,B*3,f,l)}:A=>{R(u,A*3,f,l)};if(c){let A=(B,x,d,h,T,g,y,w)=>{for(let b=d,_=d+h;b<_;b++){m(b),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let v=B,S=B+x;v<S;v++)if(p(v),r.needsUpdate=!0,c(r,u,v,b,T,g,y,w))return!0}return!1};if(s){let B=s;s=function(x,d,h,T,g,y,w,b){return B(x,d,h,T,g,y,w,b)?!0:A(x,d,h,T,g,y,w,b)}}else s=A}return wn(this,t,e,s)}intersectsBox(t,e){return re.set(t.min,t.max,e),re.needsUpdate=!0,this.shapecast({intersectsBounds:i=>re.intersectsBox(i),intersectsTriangle:i=>re.intersectsTriangle(i)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,i={},s={},c=0,r=1/0){return(this.indirect?An:dn)(this,t,e,i,s,c,r)}closestPointToPoint(t,e={},i=0,s=1/0){return Je(this,t,e,i,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(i=>{C(0,new Float32Array(i),Bn),t.union(Bn)}),t}};function Ne(n,t,e){return n===null?null:(n.point.applyMatrix4(t.matrixWorld),n.distance=n.point.distanceTo(e.ray.origin),n.object=t,n)}var _n=void 0||null,to=parseInt(Le)>=166,oe=new Ue,vn=new I,Sn=new W,si=le.prototype.raycast,ri=_n!==null?_n.prototype.raycast:null,Pn=new I,G=new le,ce=[];function Dn(n,t){this.isBatchedMesh?oi.call(this,n,t):ci.call(this,n,t)}function oi(n,t){if(this.boundsTrees){let e=this.boundsTrees,i=this._drawInfo,s=this._drawRanges,c=this.matrixWorld;G.material=this.material,G.geometry=this.geometry;let r=G.geometry.boundsTree,a=G.geometry.drawRange;G.geometry.boundingSphere===null&&(G.geometry.boundingSphere=new Rt);for(let o=0,p=i.length;o<p;o++){if(!this.getVisibleAt(o))continue;let u=i[o].geometryIndex;if(G.geometry.boundsTree=e[u],this.getMatrixAt(o,G.matrixWorld).premultiply(c),!G.geometry.boundsTree){this.getBoundingBoxAt(u,G.geometry.boundingBox),this.getBoundingSphereAt(u,G.geometry.boundingSphere);let f=s[u];G.geometry.setDrawRange(f.start,f.count)}G.raycast(n,ce);for(let f=0,l=ce.length;f<l;f++){let m=ce[f];m.object=this,m.batchId=o,t.push(m)}ce.length=0}G.geometry.boundsTree=r,G.geometry.drawRange=a,G.material=null,G.geometry=null}else ri.call(this,n,t)}function ci(n,t){if(this.geometry.boundsTree){if(this.material===void 0)return;Sn.copy(this.matrixWorld).invert(),oe.copy(n.ray).applyMatrix4(Sn),Pn.setFromMatrixScale(this.matrixWorld),vn.copy(oe.direction).multiply(Pn);let e=vn.length(),i=n.near/e,s=n.far/e,c=this.geometry.boundsTree;if(n.firstHitOnly===!0){let r=Ne(c.raycastFirst(oe,this.material,i,s),this,n);r&&t.push(r)}else{let r=c.raycast(oe,this.material,i,s);for(let a=0,o=r.length;a<o;a++){let p=Ne(r[a],this,n);p&&t.push(p)}}}else si.call(this,n,t)}var In=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Mn=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var co=`
	${In}
	${Mn}
`;var li=8,To=6,go=24;function ui(n){let t=n&&n.geometry;return t?t.index?t.index.count/3:t.attributes&&t.attributes.position?t.attributes.position.count/3:0:0}function fi(n){return n.map((t,e)=>({m:t,i:e,n:ui(t)})).sort((t,e)=>e.n-t.n||t.i-e.i).map(t=>t.m)}var Nn=10,pi=["_solsRaycast","_floorMeshes","_obstaclesRaycast","_obstaclesCameraRaycast"];function mi(n){if(!n||!n.isMesh||n.isInstancedMesh||n.isSkinnedMesh||n.isBatchedMesh)return!1;let t=n.geometry,e=t&&t.attributes&&t.attributes.position;if(!e)return!1;let i=e.isInterleavedBufferAttribute?e.data&&e.data.array:e.array;return!(!i||!i.length||t.index&&!t.index.array||t.morphAttributes&&t.morphAttributes.position&&t.morphAttributes.position.length)}var Fn=class{constructor(){this.vus=new WeakSet,this.faits=new WeakSet,this.file=[],this.empreintes=new Map,this.suivi=null,this.libere=!1,this.cumul={maillages:0,geometries:0,triangles:0,msConstruction:0,plusLongueTrancheMs:0,octets:0}}suivre(t,e=0){if(!(this.libere||!t)){for(let i of pi){let s=t[i];if(!Array.isArray(s))continue;let c=this.empreintes.get(i);c&&c.liste===s&&c.n===s.length||(this.empreintes.set(i,{liste:s,n:s.length}),this.ajouter(s))}e>0&&this.file.length&&this.tranche(e)}}ajouter(t){let e=0;for(let s of t)if(!(!s||this.vus.has(s))){if(this.vus.add(s),!mi(s)){this.faits.add(s);continue}this.file.push(s),e++}if(!e)return;let i=fi(this.file);this.file.length=0;for(let s of i)this.file.push(s);this.planifier()}planifier(){this.suivi!==null||this.libere||(this.suivi=setTimeout(()=>{this.suivi=null,this.tranche()},0))}tranche(t=li){if(this.libere)return;let e=performance.now(),i=0;for(;this.file.length&&(i===0||performance.now()-e<t);){let s=this.file.shift();i++,this.faits.add(s);let c=s.geometry;if(c){if(!c.boundsTree)try{let r=performance.now();c.boundsTree=new Lt(c,{strategy:0,maxLeafTris:Nn,indirect:!0}),this.cumul.msConstruction+=performance.now()-r,this.cumul.geometries++;let a=c.index?c.index.count/3:c.attributes.position.count/3;this.cumul.triangles+=a,this.cumul.octets+=di(c.boundsTree,a)}catch{continue}s.raycast=Dn,this.cumul.maillages++}}this.cumul.plusLongueTrancheMs=Math.max(this.cumul.plusLongueTrancheMs,performance.now()-e),this.file.length&&this.planifier()}enAttente(t){if(this.libere)return 0;let e=0;for(let i of t)i&&this.vus.has(i)&&!this.faits.has(i)&&e++;return e}bilan(){return{maillages:this.cumul.maillages,geometries:this.cumul.geometries,triangles:Math.round(this.cumul.triangles),enFile:this.file.length,msConstruction:Math.round(this.cumul.msConstruction),plusLongueTrancheMs:+this.cumul.plusLongueTrancheMs.toFixed(1),octets:Math.round(this.cumul.octets)}}dispose(){this.libere=!0,this.suivi!==null&&(clearTimeout(this.suivi),this.suivi=null),this.file.length=0}};function di(n,t){let e=0,i=n&&n._roots;if(Array.isArray(i))for(let s of i)e+=s&&s.byteLength?s.byteLength:0;return n&&n._indirectBuffer&&n._indirectBuffer.byteLength&&(e+=n._indirectBuffer.byteLength),e||Math.round(t/Nn*2*32)}export{To as BUDGET_INDEX_EN_JEU_MS,go as BUDGET_INDEX_HORS_JEU_MS,li as BUDGET_INDEX_MS,Fn as IndexRayons,pi as LISTES_SUIVIES,Nn as TRIANGLES_PAR_FEUILLE,mi as indexable,fi as plusGrosDAbord,ui as trianglesDe};
