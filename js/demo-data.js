/* 시연 모드에서만 불러오는 가상 데이터입니다. 운영 배포본에서는 이 파일을 삭제합니다. */
const DEMO_DB=(()=>{
const CO=[['A','제조'],['B','전자부품'],['C','식품'],['D','물류'],['E','IT서비스'],['F','유통'],['G','바이오'],['H','건설'],['I','금융'],['J','에너지']].map(([k,t])=>({k,n:`가상기업 ${k}`,t}));
const SS=[['A','lead','2027-03-19'],['B','perf','2027-04-09'],['C','comm','2027-04-23'],['D','prob','2027-05-14'],['E','ai','2027-05-28'],['F','lead','2027-06-18'],['G','perf','2027-07-02'],['H','ai','2027-07-23'],
['A','ai','2027-08-20'],['B','comm','2027-08-27'],['C','prob','2027-09-03'],['D','lead','2027-09-10'],['E','comm','2027-10-01'],['F','perf','2027-10-15'],['G','prob','2027-10-22'],['H','lead','2027-10-29'],
['I','comm','2027-11-12'],['J','perf','2027-11-19'],['I',null,'2027-06-11'],['J',null,'2027-09-17']];
const REF=CONFIG.demoToday;
let sd=20271;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
const S0=SS.map(([co,f,end],i)=>({i,co,f,start:end,end,time:'09:00~18:00',hours:8,way:i%3===2?'실시간 온라인 교육':'찾아가는 교육',place:i%3===2?'온라인 강의실':`가상기업 ${co} 교육장`,name:f?F[f].course:'단기 특강 (성과관리 미적용)',w4:plus(end,'w4'),m4:plus(end,'m4'),q:rnd()}));
const seen={},P=[];for(const s of S0)for(let j=0;j<25;j++){seen[s.co]=(seen[s.co]||0)+1;P.push({id:`${s.co}-${String(seen[s.co]).padStart(3,'0')}`,s:s.i,f:s.f,b:rnd()})}
const T=P.filter(p=>p.f),DEMO=[[0,2],[1,0],[2,1],[3,1],[4,3]].map(([s,n])=>{const p=P[s*25+6];p.fix=n;return p});
const pick=(arr,k,key,w)=>{const st=['pre','post','w4','m4'].indexOf(key),fixed=arr.filter(p=>p.fix!=null&&p.fix>st),free=arr.filter(p=>p.fix==null).map(p=>[rnd()+w(p),p]).sort((a,b)=>b[0]-a[0]).slice(0,k-fixed.length).map(x=>x[1]);return[...fixed,...free]};
const tune=(L,get,target)=>{let d=Math.round(target*5*L.length)-L.reduce((a,p)=>a+get(p).reduce((x,y)=>x+y,0),0),g=0;while(d&&g++<1e5){const c=get(L[Math.floor(rnd()*L.length)]),i=Math.floor(rnd()*5),v=c[i]+Math.sign(d);if(v>=1&&v<=5){c[i]=v;d-=Math.sign(d)}}};
const CB={};for(const f in F)CB[f]=F[f].c.map(()=>[(rnd()-.5)*.7,(rnd()-.5)*.6]);
const mk=(p,m,j)=>F[p.f].c.map((_,i)=>cl(Math.round(m+CB[p.f][i][j]+(p.b-.5)*1.1+(S0[p.s].q-.5)*.6*j+(rnd()-.5)*1.3),1,5));
pick(T,428,'pre',()=>0).forEach(p=>p.pre={c:mk(p,3.2,0)});
pick(T,414,'post',p=>p.pre?.5:0).forEach(p=>{const q=S0[p.s].q-.5;p.post={c:mk(p,4.1,1),g:cl(+(4.1+q*.7+(rnd()-.5)*1.2).toFixed(1),1,5),pr:Math.round(cl(83+q*12+(rnd()-.5)*24,50,100)),sat:cl(+(4.3+q*.8+(rnd()-.5)*1.1).toFixed(1),1,5),plan:'배운 내용을 매주 한 번 업무에 적용하고 기록한다.'}});
const pairs=T.filter(p=>p.pre&&p.post);tune(pairs,p=>p.pre.c,3.2);tune(pairs,p=>p.post.c,4.1);
const d4=T.filter(p=>S0[p.s].w4<=REF),dm=T.filter(p=>S0[p.s].m4<=REF),r4=pick(d4,350,'w4',p=>p.post?.3:0);
const ap=new Set(r4.map(p=>[rnd()+S0[p.s].q*.7+(p.fix!=null?9:0),p]).sort((a,b)=>b[0]-a[0]).slice(0,273).map(x=>x[1]));
r4.forEach(p=>{const y=ap.has(p),a=y?(rnd()<.45?2:1):0;p.w4={ap:a,plan:y?Math.round(60+rnd()*40):Math.round(rnd()*40),bar:[a===2&&rnd()<.6?5:Math.floor(rnd()**1.6*5)],k:y?F[p.f].k[Math.floor(rnd()*3)]:'',ok:1}});
const rm=pick(dm,150,'m4',p=>p.w4?.3:0);rm.forEach(p=>{const y=p.w4?.ap&&rnd()<.88||rnd()<.35;p.m4={c:(p.post?.c||mk(p,4,1)).map(v=>cl(v+(rnd()<.2?-1:rnd()<.1?1:0),1,5)),keep:y?1:0,imp:y&&rnd()<.62?1:0,k:y?F[p.f].l[Math.floor(rnd()*2)]:'',ok:1}});
/* 미래 장면과 약속: 교육 직후 작성, 4주·4개월 후 같은 장면을 다시 평가 */
const three=n=>{const a=[...Array(n).keys()];while(a.length>3)a.splice(Math.floor(rnd()*a.length),1);return a};
T.forEach(p=>{if(!p.post)return;p.post.sc=three(5).map(i=>FS[p.f][0][i]);p.post.pm=three(4).map(i=>FS[p.f][1][i]);p.post.plan='';const lv=x=>x>.78?100:x>.36?50:0;if(p.w4){p.w4.pr=[0,1,2].map(()=>lv(rnd()*.75+(p.w4.ap)*.16));p.w4.plan=Math.round(p.w4.pr.reduce((a,b)=>a+b)/3);p.w4.rs=[0,1,2].map(()=>lv(rnd()*.72+p.w4.ap*.13))}if(p.m4)p.m4.rs=[0,1,2].map(i=>{const b=p.w4?.rs?.[i]??0;return p.m4.keep?Math.min(100,b+(rnd()<.5?50:0)):Math.max(0,b-(rnd()<.35?50:0))})});
/* 출결, 강사 실습 평가, 실천계획을 단계별 기록으로 나눔 */
const CM=['핵심 내용을 실습에 잘 연결했습니다. 현업에서 한 번 더 시도해 보세요.','사례를 구체적으로 다루었습니다. 다음에는 결과까지 기록해 보세요.','적극적으로 참여했습니다. 동료의 피드백을 받아 보완하면 더 좋습니다.'];
T.forEach(p=>{const come=p.fix!=null?p.fix>=2:(p.post||rnd()<.7);if(come){p.att={in:'08:5'+Math.floor(rnd()*9),out:'18:0'+Math.floor(rnd()*9),h:8};const b=p.post?p.post.pr:70+rnd()*15;p.prac={s:[0,1,2].map(()=>cl(Math.round(b/20+(rnd()-.5)*1.4),2,5)),cm:CM[Math.floor(rnd()*3)]}}if(p.post){p.plan={sc:p.post.sc,pm:p.post.pm};p.post={c:p.post.c,g:p.post.g,sat:p.post.sat}}if(p.w4){p.w4.pi=p.w4.plan;delete p.w4.plan}});
/* 출결 예외 사례: 담당자 직접 입력, 조기 퇴실 */
{const L=T.filter(p=>p.s===1&&p.att&&p.fix==null);L[1].att={in:'08:58',out:'18:04',h:8,why:'휴대전화 방전'};L[5].att={in:'08:55',out:'14:30',h:4.5}}
const DEMO_PT=['pre','day','w4','m4'];
const LOG0=[['2027-05-06','perf','면담 시뮬레이션 시간이 부족하다는 의견','실습을 40분에서 70분으로 늘리고 이론 분량을 줄임','반영 완료'],['2027-06-30','ai','업무별 사례를 더 원한다는 의견','직무별 예시 6종을 추가하고 사전 진단에서 희망 업무를 조사','반영 완료'],['2027-08-04','lead','4주 후 측정에서 실천 시간 부족이 주요 장애요인','주 1회 10분 실천 과제로 나누고 상사 안내문을 제공','조치 중'],['2027-10-12','comm','부서 간 협업 사례 보강 필요','고객사 인터뷰로 협업 사례를 수집해 실습에 반영','조치 중'],['2027-11-24','prob','해결안 실행률의 차수별 편차','교육 종료 2주 후 실행 점검 메시지 추가 검토','검토 중']].map(([d,f,i,a,s])=>({d,f,i,a,s}));
return{companies:CO,sessions:S0,people:P,demo:DEMO.map(p=>({id:p.id,pt:DEMO_PT[p.fix]})),log:LOG0}})();
