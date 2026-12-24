/* 날짜, 계산, 문자열 공통 함수 */
const D=s=>new Date(s+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10),fd=s=>s.replaceAll('-','.'),addD=(s,n)=>{const d=D(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)},wd=s=>'일월화수목금토'[D(s).getUTCDay()],md=s=>`${+s.slice(5,7)}월 ${+s.slice(8)}일(${wd(s)})`,days=(a,b)=>Math.round((D(b)-D(a))/864e5);
const plus=(s,k)=>{if(k==='w4')return addD(s,28);const d=D(s),day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+4);d.setUTCDate(Math.min(day,new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()));return iso(d)};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null,f1=v=>v==null?'-':v.toFixed(1),pc=(a,b)=>b?(a/b*100).toFixed(1)+'%':'-',p0=v=>v==null?'-':v.toFixed(1)+'%';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),jo=(w,a,b)=>(w.charCodeAt(w.length-1)-44032)%28?a:b;
/* 출결 인정 시간: 교육 시간 안에서 머문 시간. 점심 1시간 제외 */
const mins=t=>+t.slice(0,2)*60+ +t.slice(3),attH=(x,a)=>{if(!a?.in||!a?.out)return 0;const[s,e]=x.time.split('~').map(mins),i=Math.max(s,mins(a.in)),o=Math.min(e,mins(a.out)),l=Math.max(0,Math.min(o,780)-Math.max(i,720));return Math.max(0,Math.min(x.hours,Math.round((o-i-l)/6)/10))};
/* 단계별 참여 기간과 상태 */
const win=(x,k)=>{const w=CONFIG.windows[k];return w?[addD(x[w.base],w.from),addD(x[w.base],w.to)]:null};
const isDone=(p,k)=>k==='att'?!!p.att?.out:!!p[k];
const stateOf=(p,x,k,today)=>{if(k==='rep')return p.pre&&p.post?'view':'wait';if(isDone(p,k))return'done';const[a,b]=win(x,k);if(today<a)return'wait';if(k==='prac')return'pending';return today<=b?'open':'closed'};
