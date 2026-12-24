/* 데이터 접근 계층. 화면(app.js)은 여기의 함수만 부릅니다.
   - DemoApi: 가상 데이터. 권한 차이를 체험하기 위한 흉내이며 보안 기능이 아닙니다.
   - RemoteApi: 운영 서버. 권한은 서버(DB 행 단위 정책)가 판단하고, 화면은 받은 것만 보여 줍니다. */
class Denied extends Error {}

/* 차수 하나의 집계 리포트. 이 객체에는 개인 식별 정보가 들어가지 않습니다. */
const buildReport=(x,L)=>{
  const av=(X,k)=>mean(X.map(p=>mean(p[k].c))),pa=L.filter(p=>p.pre&&p.post),po=L.filter(p=>p.post),W=L.filter(p=>p.w4),M=L.filter(p=>p.m4),f=x.f;
  const rs=(k)=>{const Y=L.filter(p=>p.plan?.sc&&p[k]?.rs),a=Y.flatMap(p=>p[k].rs);return{n:Y.length,avg:mean(Y.map(p=>mean(p[k].rs))),dist:[100,50,0].map(v=>a.filter(z=>z===v).length)}};
  const cases=(A,k)=>[...new Set(A.filter(p=>p[k].k&&p[k].ok).sort((a,b)=>(b[k].me||0)-(a[k].me||0)).map(p=>p[k].k))].slice(0,3);
  const r4=rs('w4'),rm=rs('m4'),key=rm.n?'m4':'w4';
  const top=FS[f][0].map(n=>{const v=L.flatMap(p=>p.plan?.sc&&p[key]?.rs?p.plan.sc.map((t,i)=>t===n?p[key].rs[i]:null):[]).filter(z=>z!=null);return{n,v:mean(v),c:v.length}}).filter(t=>t.c>=CONFIG.minGroup).sort((a,b)=>b.v-a.v);
  const bar=BAR.slice(0,5).map((b,i)=>[b,W.filter(p=>p.w4.bar.includes(i)).length]).sort((a,b)=>b[1]-a[1])[0];
  return{sid:x.i,small:pa.length<CONFIG.minGroup,n:L.length,pre:L.filter(p=>p.pre).length,post:po.length,att:L.filter(p=>p.att).length,pa:pa.length,v0:av(pa,'pre'),v1:av(pa,'post'),v2:M.length?av(M,'m4'):null,
    comps:F[f].c.map((c,i)=>({n:c[0],nx:c[2],a:mean(pa.map(p=>p.pre.c[i])),b:mean(pa.map(p=>p.post.c[i])),c:M.length>=CONFIG.minGroup?mean(M.map(p=>p.m4.c[i])):null})),
    g:mean(po.map(p=>p.post.g)),sat:mean(po.map(p=>p.post.sat)),prac:mean(L.filter(p=>p.prac).map(p=>mean(p.prac.s))),
    w:W.length,ap:W.filter(p=>p.w4.ap).length,seg:[2,1,0].map(a=>W.filter(p=>p.w4.ap===a).length),cw:cases(W,'w4'),bar:bar?.[1]?bar[0]:null,
    m:M.length,keep:M.filter(p=>p.m4.keep).length,imp:M.filter(p=>p.m4.imp).length,cm:cases(M,'m4'),r4,rm,top};
};

const DemoApi=()=>{
  const KEY='rli-demo-v2',base=JSON.parse(JSON.stringify(DEMO_DB.people)),X=DEMO_DB.sessions;
  const fresh=()=>({role:null,me:DEMO_DB.demo[0].id,co:'B',r:{},pt:{},q:{},x:[],log:DEMO_DB.log.map(o=>({...o})),d:{}});
  let S=fresh();try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.r)S={...S,...o}}catch{}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
  const need=(...r)=>{if(!r.includes(S.role))throw new Denied(S.role)};
  /* 원본 + 이 기기에서 입력한 응답. null은 시연 시점을 되돌려 지운 단계 */
  const row=b=>{const p={...b},o=S.r[b.id]||{};for(const k in o){if(o[k])p[k]=o[k];else delete p[k]}return p};
  const all=()=>base.map(row),find=id=>{const b=base.find(p=>p.id===id);return b&&row(b)};
  return{
    demo:true,state:()=>S,save,load(o){if(o?.r)S={...fresh(),...o}},reset(){const role=S.role;S=fresh();S.role=role;save()},
    async session(){return S.role?{role:S.role,id:S.me,co:S.co}:null},
    enter(role,v){S.role=role;if(role==='trainee'&&v)S.me=v;if(role==='hrd'&&v)S.co=v;save()},
    async me(){need('trainee');const p=find(S.me);return{p,x:X[p.s]}},
    async submit(k,rec){need('trainee');(S.r[S.me]??={})[k]=rec;delete S.d[S.me+k];save()},
    async all(){need('admin');return{people:all(),sessions:X,companies:DEMO_DB.companies}},
    async setPractice(id,rec){need('admin');(S.r[id]??={}).prac=rec;save()},
    async setAttendance(id,rec){need('admin');(S.r[id]??={}).att=rec;save()},
    /* 교육장 QR을 찍었을 때. 운영에서는 서버가 QR 코드와 시간을 확인해 기록합니다. */
    async scan(kind,rec){need('trainee');const a={...find(S.me).att};if(kind==='out'&&!a.in)return{r:'noin',a};if(a[kind])return{r:'dup',a};Object.assign(a,rec);(S.r[S.me]??={}).att=a;save();return{r:'ok',a}},
    async sessions(){need('admin','hrd');return X.filter(x=>x.f&&(S.role==='admin'||x.co===S.co))},
    async report(i){need('admin','hrd');const x=X[i];if(!x?.f||S.role==='hrd'&&x.co!==S.co)throw new Denied(S.role);return{x,r:buildReport(x,all().filter(p=>p.s===x.i))}},
    async company(){need('hrd');const A=all();return{co:DEMO_DB.companies.find(c=>c.k===S.co),rows:X.filter(x=>x.f&&x.co===S.co).map(x=>({x,r:buildReport(x,A.filter(p=>p.s===x.i))}))}},
    /* 시연 시점 이동에만 쓰는 함수 */
    point(){return S.pt[S.me]||DEMO_DB.demo.find(d=>d.id===S.me)?.pt||'m4'},
    patch(o,pt){Object.assign(S.r[S.me]??={},o);S.pt[S.me]=pt;save()}
  };
};

/* 운영 서버 연결부. 서버를 개발할 때 이 함수들의 주소와 형식에 맞춥니다. */
const RemoteApi=()=>{
  const call=async(path,opt={})=>{if(!CONFIG.apiBase)throw new Error('NOT_READY');const r=await fetch(CONFIG.apiBase+path,{credentials:'include',...opt,headers:{'Content-Type':'application/json'}});if(r.status===401||r.status===403)throw new Denied();if(!r.ok)throw new Error('SERVER');return r.status===204?null:r.json()};
  const S={q:{},x:[],log:[],d:{}},put=(p,b)=>call(p,{method:'PUT',body:JSON.stringify(b)});
  return{demo:false,state:()=>S,save(){},load(){},
    async session(){try{const s=await call('/session');Object.assign(S,await call('/questions'));if(s.role==='admin')S.log=await call('/improvements');return s}catch{return null}},
    requestCode:b=>call('/auth/code',{method:'POST',body:JSON.stringify(b)}),verify:b=>call('/auth/verify',{method:'POST',body:JSON.stringify(b)}),signOut:()=>call('/auth/logout',{method:'POST'}),
    me:()=>call('/me'),submit:(k,rec)=>put('/me/responses/'+k,rec),all:()=>call('/admin/all'),setPractice:(id,rec)=>put(`/admin/trainees/${encodeURIComponent(id)}/practice`,rec),
    setAttendance:(id,rec)=>put(`/admin/trainees/${encodeURIComponent(id)}/attendance`,rec),scan:(kind,rec,code)=>call('/me/attendance',{method:'POST',body:JSON.stringify({kind,code})}),
    sessions:()=>call('/sessions'),report:i=>call('/reports/'+encodeURIComponent(i)),company:()=>call('/company')};
};
