const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),sh=a=>[...a].sort(()=>Math.random()-.5),pk=a=>a[R(0,a.length-1)],f=x=>Math.round(x*100)/100;
const TY=['مطابقة المصطلحات','صح أم خطأ','ترتيب الخطوات','تحليل حالة','مسألة حسابية'];
function gen(u,i,t){const k=u.k;
if(t==0){const c=pk(k),o=sh([c,...sh(k.filter(x=>x!=c)).slice(0,2)]);return{q:`ما المصطلح الذي يطابق التعريف الآتي: «${c[1]}»؟ الخيارات: ${o.map(x=>x[0]).join(' ، ')}`,s:[`اقرأ التعريف وحدد فكرته الرئيسية: ${c[1]}.`,'قارن كل خيار بالتعريف واستبعد ما لا يناسبه.','الخيار المتبقي هو الإجابة.'],a:c[0]}}
if(t==1){const c=pk(k),w=pk(k.filter(x=>x!=c)),ok=Math.random()<.5,d=ok?c[1]:w[1];return{q:`حدد صحة العبارة: «${c[0]} هو ${d}».`,s:[`ارجع إلى تعريف ${c[0]} في قسم المصطلحات: ${c[1]}.`,`قارنه بما ورد في العبارة: ${d}.`,ok?'التعريفان متطابقان.':'التعريفان مختلفان.'],a:ok?'العبارة صحيحة':`العبارة خاطئة، والتعريف الصحيح: ${c[1]}`}}
if(t==2){const d=u.d.i,s=sh(d);return{q:`رتب العناصر الآتية بحسب تسلسلها في رسم «${u.d.t}»: ${s.join(' ، ')}`,s:[`حدد نقطة البداية في الرسم: ${d[0]}.`,'تتبع الانتقال من كل عنصر إلى التالي له.',`تحقق من أن آخر عنصر هو ${d[d.length-1]}.`],a:d.join(' ← ')}}
if(t==3){const m=[...new Set(u.x.match(/[A-Za-z][A-Za-z0-9\-\/\.]*(?:\s[A-Z][A-Za-z0-9\-]*)*/g)||[])].slice(0,5);return{q:`اقرأ الحالة الآتية ثم استخرج المصطلحات التقنية الواردة فيها: «${u.x}»`,s:['ابحث عن المصطلحات الإنجليزية في النص.','استبعد الكلمات العامة وأبق المصطلحات التقنية.','اربط كل مصطلح بوظيفته داخل الحالة.'],a:m.join(' ، ')}}
return NUM[i]()}
function PBR(u,i){const h=$('#pbs'),st=TY.map((_,t)=>gen(u,i,t));
const cd=t=>{const p=st[t];return `<div class="ph2"><span class="bd">${t+1}</span><b>${TY[t]}</b></div><p>${en(p.q)}</p><div class="pa" hidden><ol>${p.s.map(x=>`<li>${en(x)}</li>`).join('')}</ol><div class="an">الإجابة: ${en(p.a)}</div></div><div class="pbt"><button data-s="${t}">اعرض الحل</button><button data-n="${t}">مسألة جديدة</button></div>`};
h.innerHTML=TY.map((_,t)=>`<div class="pr" id="pr${t}">${cd(t)}</div>`).join('');
h.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s!=null){const a=$('#pr'+b.dataset.s+' .pa');a.hidden=!a.hidden;b.textContent=a.hidden?'اعرض الحل':'أخف الحل'}else{const t=+b.dataset.n;st[t]=gen(u,i,t);$('#pr'+t).innerHTML=cd(t)}}}
const NUM=[()=>{const n=R(4,10),l=n*(n-1)/2;return{q:`شبكة Mesh كاملة تضم ${n} أجهزة. كم وصلة مطلوبة؟`,s:['عدد الوصلات = n(n-1)/2.',`n×(n-1) = ${n}×${n-1} = ${n*(n-1)}.`,`القسمة على 2 تعطي ${l}.`],a:`${l} وصلة`}},
()=>{const p=R(5,15)*100,t=p+58;return{q:`رسالة حجمها ${p} Byte تمر بترويسات TCP (20) و IP (20) و Ethernet (18) Byte. ما الحجم الكلي ونسبة الكفاءة؟`,s:['الحجم الكلي = البيانات + مجموع الترويسات.',`20+20+18 = 58 ثم ${p}+58 = ${t}.`,`الكفاءة = ${p}/${t} × 100.`],a:`${t} Byte والكفاءة ${f(p/t*100)}%`}},
()=>null,
()=>null,
()=>null,
()=>null,
()=>null,
()=>null];
