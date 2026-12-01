const e=c=>({e:c}),E=v=>v&&typeof v.e=='string',fin=x=>isFinite(x)?x:J,NUMRE=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,TRE=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const D=e('#VALUE!'),J=e('#NUM!'),M=e('#DIV/0!'),X=e('#N/A'),Q=e('#REF!'),Nm=e('#NAME?');
function tok(s){let o=[],a=0,m;while(a<s.length){TRE.lastIndex=0;m=TRE.exec(s.slice(a));if(!m)break;a+=TRE.lastIndex;o.push(m[1]?+m[1]:m[2]?m[2]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?m[4].toUpperCase():m[5]);}return o;}
const A=s=>{let t=tok(s),i=0;const isOp=v=>t[i]===v,ex=v=>{if(!isOp(v))throw 0;i++;},b=(n,o)=>()=>{let a=n();while(o.includes(t[i])){let p=t[i++];a=['b',p,a,n()];}return a;},q=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function prim(){let x=t[i++];if(x==null)throw 0;if(typeof x=='number')return['l',x];
if(x[0]=='r'){let p=x[1].split(':'),a=q(p[0]),c=q(p[1]||p[0]);return p.length==1?['r',a[0],a[1]]:['g',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])];}
if(x[0]=='"')return['l',x.slice(1,-1).replaceAll('""','"')];if(x=='('){let z=cmp();ex(')');return z;}if(x[0]<'A'||x[0]=='^')throw 0;
if(isOp('(')){i++;let A=[];if(!isOp(')')){A.push(cmp());while(isOp(',')){i++;A.push(cmp());}}ex(')');return['f',x,A];}if(x=='TRUE'||x=='FALSE')return['l',x=='TRUE'];return['m',x];}
const un=()=>{if('+-'.includes(t[i])){let o=t[i++];return['n',o,un()];}return prim();},pc=()=>{let a=un();while(t[i]=='%'){i++;a=['p',a];}return a;},pw=b(pc,['^']),pr=b(pw,['*','/']),sm=b(pr,['+','-']),cc=b(sm,['&']),cmp=b(cc,['=','<>','<','>','<=','>=']);
let r=cmp();if(i<t.length)throw 0;return r;}
const V=(a,l,h)=>a.length<l||a.length>h?D:0;
function N(v){if(typeof v=='number'||v==null)return v||0;if(E(v))return v;if(typeof v=='boolean')return v?1:0;let m=NUMRE.exec(v);if(!m)return D;return+m[1]/(m[2]?100:1);}function T(v){if(typeof v=='string'||v==null)return v||'';if(E(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+(+v.toPrecision(15)||0);}
function B(v){if(typeof v=='boolean'||v==null)return v||false;if(E(v))return v;if(typeof v=='number')return v!==0;let u=v.toUpperCase();return u=='TRUE'||u=='FALSE'?u=='TRUE':D;}const K=s=>s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const Y=v=>typeof v=='number'?0:typeof v=='string'?1:2;function ord(a,b){if(a==null&&b==null)return 0;let z=v=>typeof v=='number'?0:typeof v=='string'?'':false;if(a==null)a=z(b);else if(b==null)b=z(a);let x=Y(a),y=Y(b);if(x!=y)return x<y?-1:1;if(x==1){let p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q;}return+a<+b?-1:+a>+b;}
function G(n,s,g){let k=n[0];if(k=='r')s.push(n);else if(k=='g')g.push(n);else for(let a of k=='f'?n[2]:n.slice(k=='p'?1:2))G(a,s,g);}const R=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
function Z(v){if(E(v))return v.e;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='string')return JSON.stringify(v);return ''+v;}
const S=t=>{
let F=[],at=[];for(let line of t.split('\n').filter(l=>l)){let p=line.indexOf('\t'),f=line.slice(0,p),x={ref:f,c:f.charCodeAt(0)-64,r:+f.slice(1),t:line.slice(p+1)};x.f=x.t[0]=='=';if(x.f)x.a=A(x.t.slice(1));else x.v=K(x.t);at[x.r*32+x.c]=x;if(x.f)F.push(x);}
for(let f of F){let sg=[],rg=[];G(f.a,sg,rg);let st=new Set();for(let s of sg){let g=at[s[2]*32+s[1]];g&&g.f&&st.add(g);}for(let q of rg)for(let g of F)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])st.add(g);f.d=st;}for(let f of F){let s=new Set,st=[...f.d];while(st.length){let w=st.pop();if(w===f){f.y=1;break;}if(s.has(w))continue;s.add(w);st.push(...w.d);}}
function cv(c,r){let x=at[r*32+c];if(!x)return null;if(x.f){if(x.y)return e('#CIRC!');x.v??=ev(x.a)??0;}return x.v;}function C(q){let[a,b,c,d]=q,o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(cv(x,r));return o;}
function U(a){let o=[];for(let g of a){let q=R(g);if(q){for(let v of C(q)){if(E(v))return v;typeof v=='number'&&o.push(v);}}else{let v=N(ev(g));if(E(v))return v;o.push(v);}}return o;}function L(v,ls,t){let f=-1;for(let k=0;k<ls.length;k++){let x=ls[k];if(x==null||E(x)||Y(x)!=Y(v))continue;let o=ord(x,v);if(t?t==1?o<=0:o>=0:o==0){if(t)f=k;else return k;}else if(t<0)break;}return f;}
const W=a=>{let x=N(ev(a));return E(x)?x:Math.trunc(x);};function H(a,l){let z=V(a,1,2);if(z)return z;let t=T(ev(a[0]));if(E(t))return t;let n=a.length==2?W(a[1]):1;if(E(n))return n;if(n<0)return D;return l?t.slice(0,n):n?t.slice(-n):'';}function P(a,k){let z=V(a,1,1);if(z)return z;let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return J;let t=new Date(864e5*(n-25569));return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
const FN={
SUM(a){let x=U(a);return E(x)?x:fin(x.reduce((s,v)=>s+v,0));},AVERAGE(a){let x=U(a);return E(x)?x:x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):M;},
MIN(a){return mm(a,0);},MAX(a){return mm(a,1);},
COUNT(a){let n=0;for(let g of a){let q=R(g);if(q){for(let v of C(q))typeof v=='number'&&n++;}else{let v=ev(g);typeof v=='number'||typeof v=='boolean'?n++:typeof v=='string'&&!E(N(v))&&n++;}}return n;},IF(a){let z=V(a,2,3);if(z)return z;let c=B(ev(a[0]));if(E(c))return c;if(c)return ev(a[1]);return a.length==3?ev(a[2]):false;},
VLOOKUP(a){let z=V(a,3,4);if(z)return z;let v=ev(a[0]);if(E(v))return v;if(v==null)return X;let q=R(a[1]);if(!q)return D;let col=W(a[2]);if(E(col))return col;let ap=a.length==4?B(ev(a[3])):true;if(E(ap))return ap;if(col<1)return D;if(col>q[2]-q[0]+1)return Q;let k=L(v,C([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return X;return cv(q[0]+col-1,q[1]+k);},
INDEX(a){let z=V(a,2,3);if(z)return z;let q=R(a[0]);if(!q)return D;let row=W(a[1]);if(E(row))return row;let col=1;if(a.length==3){col=W(a[2]);if(E(col))return col;}else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1;}if(row<1||col<1)return D;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return Q;return cv(q[0]+col-1,q[1]+row-1);},
MATCH(a){let z=V(a,2,3);if(z)return z;let v=ev(a[0]);if(E(v))return v;if(v==null)return X;let q=R(a[1]);if(!q)return D;let t=1;if(a.length==3){t=W(a[2]);if(E(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return X;let k=L(v,C(q),t);return k<0?X:k+1;},
CONCAT(a){let s='',t;for(let g of a){let q=R(g);for(let v of q?C(q):[ev(g)]){if(E(t=T(v)))return t;s+=t;}}return s;},LEFT(a){return H(a,1);},RIGHT(a){return H(a,0);},
LEN(a){let z=V(a,1,1);if(z)return z;let t=T(ev(a[0]));return E(t)?t:t.length;},DATE(a){let z=V(a,3,3);if(z)return z;let p=a.map(W);for(let x of p)if(E(x))return x;let[y,m,d]=p;if(y<1900||y>9999)return J;let mo=y*12+m-1,yy=Math.floor(mo/12),s=Date.UTC(yy,mo-yy*12,d)/864e5+25569;if(!isFinite(s)||s<61||s>2958465)return J;return s;},
YEAR(a){return P(a,0);},MONTH(a){return P(a,1);},DAY(a){return P(a,2);}
};
function mm(a,g){let x=U(a);if(E(x))return x;return x.length?x.reduce((m,v)=>g?m>v?m:v:m<v?m:v):0;}
function ev(n){let x,f;switch(n[0]){case'l':return n[1];case'r':return cv(n[1],n[2]);case'g':return D;case'm':return Nm;case'n':return n[1]=='+'?ev(n[2]):E(x=N(ev(n[2])))?x:-x||0;case'p':return E(x=N(ev(n[1])))?x:x/100;case'f':return(f=FN[n[1]])?f(n[2]):Nm;case'b':return bn(n[1],ev(n[2]),ev(n[3]));}throw 0;}
function bn(op,a,b){if(op=='&'){let s=T(a);if(E(s))return s;let t=T(b);return E(t)?t:s+t;}if('=<>'.includes(op[0])){if(E(a))return a;if(E(b))return b;let o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}let x=N(a),y;if(E(x))return x;if(E(y=N(b)))return y;
if(op=='/')return y==0?M:fin(x/y);if(op=='^'){if(x==0&&y==0)return J;if(x==0&&y<0)return M;return fin(x**y);}return fin({'+':x+y,'-':x-y,'*':x*y}[op]);}
return F.map(x=>x.ref+'\t'+Z(cv(x.c,x.r))).join('\n')+'\n';
}
let p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',O=p.MAKEFUN_OUTPUT_DIR||'/output';
import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';import{join as j}from'node:path';for(let id of b(I)){a(j(O,id),{recursive:true});d(j(O,id,'values.txt'),S(c(j(I,id,'workbook.txt'),'utf8')));}
