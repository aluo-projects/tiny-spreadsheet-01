import*as A from'node:fs'
const e=c=>({e:c})
const E=v=>v?.e!==undefined
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!']
const C=s=>({c:s.charCodeAt()-64,r:+s.slice(1)})
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g
const X=[x=>+x,x=>x.slice(1,-1).replace(/""/g,'"'),x=>x.replace(/\$/g,''),x=>x.toUpperCase(),x=>x]
function K(s){const o=[];let t;for(;t=R.exec(s);){let j=1;while(t[j]===undefined)j++;o.push({t:j,v:X[j-1](t[j])});}return o;}
function P(s){
 const ts=K(s);let i=0
 const io=v=>ts[i]&&ts[i].t==5&&ts[i].v==v
 const ex=v=>{if(!io(v))throw 0;i++;}
 const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i].v))a={k:'b',o:ts[i++].v,a,b:n()};return a;}
 const pr=()=>{
  const t=ts[i++]
  if(!t)throw 0
  if(t.t<3)return{k:'l',v:t.v}
  if(t.t==3){const p=t.v.split(':'),A=C(p[0]),B=C(p[1]||p[0]);return{k:'g',c1:Math.min(A.c,B.c),r1:Math.min(A.r,B.r),c2:Math.max(A.c,B.c),r2:Math.max(A.r,B.r)};}
  if(t.t==4){
   if(io('(')){i++;const a=[];for(;!io(')');i++){a.push(cp());if(!io(','))break;}ex(')');return{k:'f',n:t.v,g:a};}
   if(t.v=='TRUE'||t.v=='FALSE')return{k:'l',v:t.v=='TRUE'}
   return{k:'n',v:t.v}
  }
  if(t.v=='('){const x=cp();ex(')');return x;}
  throw 0
 }
 const un=()=>{let a,o;if(io('-')||io('+')){o=ts[i++].v;a=un();}else a=pr();while(io('%')){i++;a={k:'p',a};}return o?{k:'u',o,a}:a;}
 const pw=bin(un,['^']),pd=bin(pw,['*','/']),su=bin(pd,['+','-']),cn=bin(su,['&']),cp=bin(cn,['=','<>','<','>','<=','>='])
 const t=cp()
 if(ts[i])throw 0
 return t
}
function S(t){
 const at=[]
 for(const l of t.split('\n')){
  if(!l)continue;const[d,s]=l.split('\t'),f=s[0]=='='
  const c=d.charCodeAt(0)-64,r=+d.slice(1)
  at[r*32+c]=f?{d,c,r,a:P(s.slice(1))}:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
 }
 const fs=at.filter(x=>x&&x.a)
 for(const x of fs){
  const o=new Set(),st=[x.a]
  while(st.length){const n=st.pop()
   if(n.k=='g'){for(const y of fs)if(y.c>=n.c1&&y.c<=n.c2&&y.r>=n.r1&&y.r<=n.r2)o.add(y);}
   else if(n.k=='b')st.push(n.a,n.b)
   else if(n.k=='u'||n.k=='p')st.push(n.a)
   else if(n.k=='f')for(const a of n.g)st.push(a);}
  x.dp=o
 }
 const cc=new Set()
 for(const x of fs){
  const seen=[x],st=[...x.dp]
  while(st.length){const y=st.pop();if(y===x){cc.add(x);break;}if(seen.includes(y))continue;seen.push(y);st.push(...y.dp);}
 }
 const f=x=>isFinite(x)?x:e(5)
 const V=(c,r)=>{
  const x=at[r*32+c]
  if(x==null)return null
  if(typeof x!='object')return x
  if(cc.has(x))return e(6)
  if(x.v===undefined)x.v=ev(x.a)??0
  return x.v
 }
 const N=v=>typeof v=='number'?v:v===null?0:E(v)?v:typeof v=='boolean'?v?1:0:(m=>m?+m[1]/(m[2]=='%'?100:1):e(1))(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))
 const T=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)
 const B=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:e(1))(v.toUpperCase())
 const k=v=>typeof v=='number'?0:typeof v=='string'?1:2
 const O=(a,b)=>{
  if(a===null)a=[0,'',false][k(b)]
  if(b===null)b=[0,'',false][k(a)]
  const x=k(a),y=k(b)
  if(x!==y)return x<y?-1:1
  if(x==1){a=a.toLowerCase();b=b.toLowerCase();}
  return a<b?-1:a>b?1:0
 }
 const G=n=>n.k=='g'?n:null
 const H=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(V(c,r));return o;}
 const J=args=>{
  const o=[]
  for(const a of args){const q=G(a);for(const v of q?H(q):[N(ev(a))]){if(E(v))return v;typeof v=='number'&&o.push(v);}}
  return o
 }
 const U=(v,l,t)=>{
  let g=-1
  for(let i=0;i<l.length;i++){
   const x=l[i]
   if(x===null||E(x)||k(x)!=k(v))continue
   const o=O(x,v)
   if(t==0){if(o==0)return i;}
   else if(t==1?o<=0:o>=0)g=i
   else break
  }
  return g
 }
 const W=v=>E(v)?v:Math.trunc(v)
 const WI=(a,i)=>W(N(ev(a[i])))
 const ct=(a,l,h)=>a.length>=l&&a.length<=h
 const F={__proto__:null,
  SUM(a){const x=J(a);return E(x)?x:f(x.reduce((s,v)=>s+v,0));},
  AVERAGE(a){const x=J(a);return E(x)?x:x.length?f(x.reduce((s,v)=>s+v,0)/x.length):e(0);},
  MIN(a){const x=J(a);return E(x)?x:x.length?Math.min(...x):0;},
  MAX(a){const x=J(a);return E(x)?x:x.length?Math.max(...x):0;},
  COUNT(a){let n=0;for(const g of a){const q=G(g);if(q){for(const v of H(q))n+=typeof v=='number';continue;}const v=ev(g);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!E(N(v));}return n;},
  IF(a){if(!ct(a,2,3))return e(1);const c=B(ev(a[0]));return E(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false;},
  VLOOKUP(a){
   if(!ct(a,3,4))return e(1)
   const v=ev(a[0]);if(E(v))return v;if(v===null)return e(4)
   const q=G(a[1]);if(!q)return e(1)
   const c=WI(a,2);if(E(c))return c
   const p=a.length==4?B(ev(a[3])):true;if(E(p))return p
   if(c<1)return e(1)
   if(c>q.c2-q.c1+1)return e(2)
   const i=U(v,H({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0)
   return i<0?e(4):V(q.c1+c-1,q.r1+i)
  },
  INDEX(a){
   if(!ct(a,2,3))return e(1)
   const q=G(a[0]);if(!q)return e(1)
   let r=WI(a,1);if(E(r))return r
   let c=1
   if(a.length==3){c=WI(a,2);if(E(c))return c;}
   else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1;}
   if(r<1||c<1)return e(1)
   if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return e(2)
   return V(q.c1+c-1,q.r1+r-1)
  },
  MATCH(a){
   if(!ct(a,2,3))return e(1)
   const v=ev(a[0]);if(E(v))return v;if(v===null)return e(4)
   const q=G(a[1]);if(!q)return e(1)
   let t=1
   if(a.length==3){t=WI(a,2);if(E(t))return t;t=Math.sign(t);}
   if(q.r1!=q.r2&&q.c1!=q.c2)return e(4)
   const i=U(v,H(q),t)
   return i<0?e(4):i+1
  },
  CONCAT(a){let s='';for(const g of a){const q=G(g);for(const v of q?H(q):[ev(g)]){const x=T(v);if(E(x))return x;s+=x;}}return s;},
  LEFT:a=>sd(a,1),
  RIGHT:a=>sd(a,0),
  LEN(a){if(!ct(a,1,1))return e(1);const x=T(ev(a[0]));return E(x)?x:x.length;},
  DATE(a){
   if(!ct(a,3,3))return e(1)
   const p=a.map(g=>W(N(ev(g))));for(const x of p)if(E(x))return x
   const[y,m,d]=p
   if(y<1900||y>9999)return e(5)
   const s=Math.floor(Date.UTC(y,m-1,d)/864e5)+25569
   if(!isFinite(s)||s<61||s>2958465)return e(5)
   return s
  },
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 }
 function sd(a,l){
  if(!ct(a,1,2))return e(1)
  const t=T(ev(a[0]));if(E(t))return t
  const n=a.length==2?WI(a,1):1;if(E(n))return n
  if(n<0)return e(1)
  return l?t.slice(0,n):n==0?'':t.slice(-n)
 }
 function pt(a,k){
  if(!ct(a,1,1))return e(1)
  let n=N(ev(a[0]));if(E(n))return n
  n=Math.floor(n)
  if(n<61||n>2958465)return e(5)
  const d=new Date((n-25569)*864e5)
  return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]
 }
 function ev(n){
  switch(n.k){
   case 'l':return n.v
   case 'g':return n.c1==n.c2&&n.r1==n.r2?V(n.c1,n.r1):e(1)
   case 'n':return e(3)
   case 'u':{const v=ev(n.a);if(n.o=='+')return v;const x=N(v);return E(x)?x:-x||0;}
   case 'p':{const x=N(ev(n.a));return E(x)?x:x/100;}
   case 'f':return F[n.n]?F[n.n](n.g):e(3)
   case 'b':{
    const o=n.o,a=ev(n.a),b=ev(n.b)
    if(o=='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t;}
    if(o[0]=='='||o[0]=='<'||o[0]=='>'){
     if(E(a))return a;if(E(b))return b
     const x=O(a,b)
     return x?x<0?o[0]=='<'||o=='<>':o[0]=='>'||o=='<>':o=='='||o[1]=='='
    }
    const x=N(a);if(E(x))return x
    const y=N(b);if(E(y))return y
    if(o=='/')return y==0?e(0):f(x/y)
    if(o=='^'){
     if(x==0&&y==0)return e(5)
     if(x==0&&y<0)return e(0)
     const p=Math.pow(x,y)
     return p!=p?e(5):f(p)
    }
    return f({'+':x+y,'-':x-y,'*':x*y}[o])
   }
  }
 }
 const y=v=>E(v)?EC[v.e]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0)
 return fs.map(x=>x.d+'\t'+y(V(x.c,x.r))).join('\n')+'\n'
}
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(const i of A.readdirSync(I)){A.mkdirSync(O+'/'+i,{recursive:true});A.writeFileSync(O+'/'+i+'/values.txt',S(A.readFileSync(I+'/'+i+'/workbook.txt')+''));}
