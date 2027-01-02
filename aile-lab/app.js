const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const get=i=>sites.find(s=>s.i===i),ext=' target="_blank" rel="noopener noreferrer"',esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const go=(i,t,primary=false)=>'<a class="'+(primary?'action':'')+'" href="'+get(i).u+'"'+ext+'>'+t+'</a>';
function tabs(id,titles,action){
 const root=$(id);
 root.innerHTML=titles.map((s,i)=>'<button aria-pressed="'+(i===0)+'">'+s+'</button>').join('');
 [...root.children].forEach((b,i)=>b.onclick=()=>action(i));
}
function select(id,i){[...$(id).children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
const topics=['AI 리터러시','AI와 영어 학습','다언어교육과 EMI','교사교육과 기술'];
const stories=[
['연구실'],['영어 수업','GLOBAL COMMUNICATION','강연자의 말은 어디까지<br><em>내 주장의 근거</em>가 될까?','TED 강연에서 마음에 남는 문장과 시간을 적습니다. 강연자가 실제로 한 말과 내가 해석한 내용을 나눠 영어로 써 봅니다.',9,'AI × TED 웹북',21,'강의실'],
['글쓰기','ACADEMIC WRITING','영어 학술 글쓰기','학부생은 영어 에세이의 초안을 쓰고 퇴고하는 과정을 연습합니다. 대학원생은 연구 질문을 정하고 선행연구를 검토한 뒤 영어로 논문을 작성합니다.',12,'대학원 글쓰기',11,'학부 글쓰기'],
['AI 연구','AI LITERACY','매끄러운 문장이<br><em>더 나은 글</em>일까?','영어 글쓰기에 AI가 도움이 됐다고 느끼는 것과 혼자서 더 잘 쓰는 것은 서로 다른 질문입니다. 연구 논문과 수업 활동을 오가며 두 질문을 살펴봅니다.',65,'연구 아카이브',15,'학생용 웹북'],
['연구윤리','RESEARCH ETHICS','출처를 직접<br><em>확인해 보셨나요?</em>','AI가 제시한 논문 한 편을 골라 저자, 제목, 발행 연도를 대조합니다. 그다음 원문의 결론을 읽고 내가 쓰려는 주장을 어디까지 뒷받침하는지 확인합니다.',110,'연구윤리 실습',1,'문헌과 교재']];
const original=$('#story').innerHTML,stage=$('.stage'),home=$('#home'),mobile=matchMedia('(max-width:740px),(max-aspect-ratio:4/5)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let chapter=0,paused=reduced.matches;
function show(n){
 if(n===chapter)return;
 chapter=n;let [,tag,title,p,a,at,b,bt]=stories[n];
 $('#story').innerHTML=n?'<div class="scene"><div class="cap">'+tag+'</div><h2>'+title+'</h2><p>'+p+'</p><div class="links">'+go(a,at,true)+go(b,bt)+'</div></div>':original;
 $$('.illustration').forEach((el,i)=>el.classList.toggle('shown',i===n));select('#chapters',n);
 $('#down span').textContent=n===4?'대표 수업 보기':'다음 이야기';
}
function jump(i){
 if(i>=stories.length){$('#works').scrollIntoView();history.replaceState(null,'','#works');return}
 show(i);if(mobile.matches){window.scrollTo(0,0)}
 else window.scrollTo(0,(home.offsetHeight-stage.offsetHeight)*i/(stories.length-1));
}
tabs('#chapters',stories.map((s,i)=>'<small>0'+(i+1)+'</small>'+s[0]),jump);
$('#down').onclick=()=>jump(chapter+1);
function scroll(){
 $('header').classList.toggle('solid',scrollY>40);
 if(!mobile.matches)show(Math.min(4,Math.max(0,Math.round(4*scrollY/(home.offsetHeight-stage.offsetHeight)))));
 const section=$$('main>section').filter(x=>x.getBoundingClientRect().top<=120).pop();
 $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+section?.id));
}
function menu(open){$('#menu').classList.toggle('open',open);$('#mobile').setAttribute('aria-expanded',open)}
$('#mobile').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#mobile'))menu(false);if(e.target.closest('[href="#home"]'))jump(0)});
addEventListener('scroll',scroll,{passive:true});scroll();
const canvas=$('#stars'),ctx=canvas.getContext('2d'),dust=Array.from({length:185},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
function size(){canvas.width=stage.clientWidth;canvas.height=stage.clientHeight;scroll();draw(0)}
function draw(time){
 let w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
 for(let [x,y,r,phi] of dust){ctx.fillStyle=x>.5?'#86ccff':'#aad2ff';ctx.globalAlpha=(.25+.2*Math.sin(phi+time/1800))*(x>.43?1:.6);ctx.beginPath();ctx.arc(x*w,(y*h-time*.0016*(1+r)%h+h)%h,.25+r*1.05,0,Math.PI*2);ctx.fill()}
}
let frame,last=0;
function animate(time){if(!paused){if(scrollY<home.offsetHeight&&time-last>45){draw(time);last=time}frame=requestAnimationFrame(animate)}}
function toggle(){stage.classList.toggle('paused',paused);$('#pause').setAttribute('aria-label',paused?'움직임 재생':'움직임 멈추기');$('#pause svg').innerHTML=paused?'<path d="M7 4L19 12 7 20Z"/>':'<path d="M8 5V19M16 5V19"/>';cancelAnimationFrame(frame);if(!paused)frame=requestAnimationFrame(animate)}
$('#pause').onclick=()=>{paused=!paused;toggle()};addEventListener('resize',size);size();toggle();
const features=[
['AI × TED','globe','GLOBAL COMMUNICATION','AI × TED 글로벌 커뮤니케이션','강연을 들으며 주장을 하나 고르고 그 근거가 나오는 구간을 표시합니다. 내 요약과 AI의 요약을 비교해 강연자가 하지 않은 말이 섞였는지 확인합니다.',9,'웹북 읽기',21,'수업 참여',7,'강의 목록'],
['학술 글쓰기','quill','WRITING STUDIO','첫 질문에서 논문의 주장까지','학부에서는 내 주장을 뒷받침할 자료를 찾고, 대학원에서는 선행연구가 답하지 못한 질문을 좁혀 갑니다. 원고를 다듬을 때는 주장과 근거의 범위를 다시 맞춰 봅니다.',19,'대학원 강의실',20,'학부 강의실',111,'작성 툴킷'],
['AI 리터러시','mind','AI LITERACY','AI가 제안한 수정을 거절하는 연습','AI의 수정 제안이 글의 의미를 어떻게 바꾸는지 살펴보고, 자신의 주장에 맞는 표현을 고릅니다.',15,'학생용 웹북',20,'학부 글쓰기',110,'연구윤리 실습'],
['연구 아카이브','mind','RESEARCH ARCHIVE','한 편의 논문에서 다음 질문으로','생성형 AI를 활용하는 영어 학습자의 경험을 연구별로 비교합니다. 인용 위키에서 관련 논문을 찾고, 교육 연구 문헌과 교재에서 같은 주제를 다른 관점으로 읽어 보세요.',65,'연구 읽기',28,'인용 위키',1,'문헌과 교재']];
function feature(i){
 select('#choices',i);let [,art,tag,title,p,a,at,b,bt,c,ct]=features[i];
 $('#feature').innerHTML='<div class="showcase"><div class="art" data-art="'+art+'"></div><div class="info"><div class="cap">'+tag+'</div><h3>'+title+'</h3><p>'+p+'</p><div class="links">'+go(a,at,true)+go(b,bt)+go(c,ct)+'</div></div></div>';
}
tabs('#choices',features.map(x=>x[0]),feature);feature(0);
const books=[
[9,'#153859','#a5f9ff','21','강연의 핵심 주장을 고른 뒤, 이를 뒷받침하는 사례와 자신의 해석을 구분해 보세요.'],
[15,'#d8cbff','#201843','20','원문과 AI 수정문에서 의미가 달라진 표현을 찾고, 그 표현을 채택할지 결정해 보세요.'],
[11,'#13433f','#c1ffe5','20','글의 핵심 주장을 한 문장으로 쓰고 각 문단에 그 주장을 뒷받침할 근거를 배치해 보세요.'],
[12,'#e6dbbe','#242331','19','연구 질문의 핵심어가 연구 방법과 결과, 논의에서 같은 의미로 사용되는지 확인해 보세요.'],

[31,'#202753','#bccfff','111','연구 주제에서 출발해 논문의 각 장을 읽고, 작성 툴킷에서 초록과 연구 질문을 연습할 수 있습니다.'],
[30,'#8acbe9','#0f3140','19','영어 교재 후반부를 원문으로 읽으며 연구의 핵심 개념을 영어로 설명해 보세요.'],
[114,'#512e28','#ffdac8',null,'2025년 · 300쪽 · ISBN 9791199448810'],
[115,'#232962','#dfdcff',null,'교육 연구 설계와 학술적 글쓰기, 연구 결과 보고를 다룬 영문 교재입니다. 188쪽 · ISBN 9791165194925']];
function lines(i){let s='';for(let j=0;j<36;j++){let y=25+j*2.3;s+='<path d="M-15 '+y+' Q'+(i%3*45+10)+' '+(Math.sin(i)*50-j)+' '+(96-j)+' '+(y-5)+' T220 '+(y-15)+'"/>'}return '<svg viewBox="0 0 180 110" preserveAspectRatio="none" aria-hidden="true">'+s+'</svg>'}
const shelf=$('#shelf');
function bookInfo(j){
 let [i,,,k,txt]=books[j],s=get(i);$('#detail').innerHTML='<h3>'+s.t+'</h3><p>'+s.d+'</p><p>'+txt+'</p><div class="links">'+go(i,k?'웹북 열기':'도서 정보',true)+(k?go(+k,get(+k).t):i===115?'<a href="https://m.yes24.com/goods/detail/125384068"'+ext+'>전자책</a>':'')+'</div>';$('#bookbox').showModal();
}
function edges(){$('#prev').disabled=shelf.scrollLeft<3;$('#next').disabled=shelf.scrollLeft+shelf.clientWidth>=shelf.scrollWidth-4}
function fillBooks(n){
 select('#bookfilters',n);shelf.innerHTML=books.map(([i,b,c],j)=>{let s=get(i);if(n&&s.c!==['','웹북','저서'][n])return '';return '<button class="volume" data-j="'+j+'"><span class="cover" style="--paper:'+b+';--ink:'+c+'"><small>'+(s.c==='웹북'?'WEBBOOK':'BOOK')+'</small><b '+([30,115].includes(i)?'lang=en':'')+'>'+s.t+'</b>'+lines(j)+'</span><span>'+s.c+' · 상세 보기</span></button>'}).join('');
 $$('.volume').forEach(v=>v.onclick=()=>bookInfo(+v.dataset.j));shelf.scrollLeft=0;edges()
}
tabs('#bookfilters',['전체 '+books.length,...['웹북','저서'].map(c=>c+' '+books.filter(b=>get(b[0]).c===c).length)],fillBooks);fillBooks(0);
shelf.onscroll=edges;addEventListener('resize',edges);
for(let [b,d] of [['#prev',-1],['#next',1]])$(b).onclick=()=>shelf.scrollBy({left:d*($('.volume').offsetWidth+shelf.clientWidth*.04),behavior:reduced.matches?'instant':'smooth'});
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[\s·×–-]/g,'').replaceAll('’',String.fromCharCode(39));
function has(x,q){let t=norm([x.c,x.d,x.t,x.k,x.cite,x.y,x.g?.map(i=>topics[i]).join(' '),x.u].join(' '));return q.trim().split(/\s+/).every(z=>t.includes(norm(z)))}
const categories=['전체','연구','강의실','웹북','학생 지원','강연','저서'];
let pi=0,si=0,pc=5,sc=12;
function more(id,count,limit){$(id).hidden=count<=limit;$(id).textContent='더 보기  ('+limit+' / '+count+')'}
const empty='<div class="empty">일치하는 자료가 없습니다.<button>조건 초기화</button></div>';
const localPaper=x=>[203,209,210,211,213,216,222,223,224].includes(x.i);
const openPDF={
 209:'https://edulearn.intelektual.org/index.php/EduLearn/article/download/25169/11414',
 210:'https://ijere.iaescore.com/index.php/IJERE/article/download/35461/14928'
};
const pdfLink=x=>openPDF[x.i]?'<a href="'+openPDF[x.i]+'"'+ext+'>학술지 원문 PDF</a>':'';
function articleLink(x,search=false){
 const inside=(search?'<span>논문 '+x.y+'</span>':'')+esc(x.t);
 return localPaper(x)?'<button class="'+(search?'hit':'record')+'" data-record="'+x.i+'">'+inside+' <small>서지정보</small></button>':'<a class="'+(search?'hit':'')+'" href="'+x.u+'"'+ext+'>'+inside+'</a>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-record]');if(!b)return;
 const x=papers.find(y=>y.i===Number(b.dataset.record));
 const summary=x.i===203?'<p>국내 한 대학 학부생 109명의 설문을 바탕으로 영어 학습자가 AI 기술을 어떻게 인식하고 활용하는지 살폈습니다. 응답자들은 챗봇과 번역 도구 사용에는 자신감을 보였고, 코딩 지식의 부족을 AI 학습의 어려움으로 꼽았습니다.</p>':'';
 $('#paperinfo').innerHTML='<h3>'+esc(x.t)+'</h3><p>'+x.y+' · '+esc(x.d)+'</p>'+summary+'<div class="cite">'+esc(x.cite)+'</div><p class="hint">학술지 사정에 따라 접속이 지연되거나 추가 인증이 필요할 수 있습니다.</p><div class="paperlinks"><a href="'+x.u+'"'+ext+'>DOI로 학술지 열기</a>'+pdfLink(x)+'<a href="https://scholar.google.com/scholar?q='+encodeURIComponent('"'+x.t+'"')+'"'+ext+'>Google Scholar 검색</a><button data-copy="'+x.i+'">제목 복사</button></div>';
 $('#paperbox').showModal();
});
function alternate(x){
 const source=localPaper(x)?'<a href="'+x.u+'"'+ext+'>학술지 DOI</a>':'';
 return '<div class="paperlinks">'+source+pdfLink(x)+'<a href="https://scholar.google.com/scholar?q='+encodeURIComponent('"'+x.t+'"')+'"'+ext+'>Google Scholar 검색</a><button data-copy="'+x.i+'">제목 복사</button></div>'
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-copy]');if(!b)return;
 try{await navigator.clipboard.writeText(papers.find(x=>x.i===Number(b.dataset.copy)).t);b.textContent='복사 완료'}
 catch{const r=document.createRange();r.selectNodeContents(b.closest('#paperinfo')?.querySelector('h3')||b.closest('article').querySelector('.record,a'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='제목을 선택했습니다'}
});
function publications(){
 select('#topics',pi);
 let year=$('#year').value,results=papers.filter(x=>(!year||x.y===year)&&(!pi||x.g.includes(pi-1))&&has(x,$('#paperQ').value));
 $('#pcount').textContent=results.length+'편 / '+papers.length+'편';
 $('#plist').innerHTML=results.slice(0,pc).map(x=>'<article class="paper"><time>'+x.y+'</time><div>'+articleLink(x)+'<p>'+esc(x.d)+'</p><details><summary>인용 정보</summary><div class="cite">'+esc(x.cite)+'</div>'+alternate(x)+'</details></div></article>').join('')||empty;
 if(!results.length)$('#plist button').onclick=()=>{$('#year').value=$('#paperQ').value='';pi=0;publications()};
 more('#pmore',results.length,pc)
}
function archive(){
 select('#categories',si);const result=sites.filter(x=>(!si||categories[si]===x.c)&&has(x,$('#siteQ').value));
 $('#scount').textContent=result.length+'건 / '+sites.length+'건';
 $('#grid').innerHTML=result.slice(0,sc).map(x=>'<a href="'+x.u+'"'+ext+' class="entry"><span class="label">'+x.c+'</span><h3>'+esc(x.t)+'</h3><p>'+esc(x.d)+'</p></a>').join('')||empty;
 if(!result.length)$('#grid button').onclick=()=>{$('#siteQ').value='';si=0;archive()};
 more('#smore',result.length,sc)
}
tabs('#topics',['전체',...topics],i=>{pi=i;pc=5;publications()});tabs('#categories',categories,i=>{si=i;sc=12;archive()});
for(let y of new Set(papers.map(x=>x.y)))$('#year').add(new Option(y,y));
$('#year').onchange=$('#paperQ').oninput=()=>{pc=5;publications()};$('#siteQ').oninput=()=>{sc=12;archive()};
$('#pmore').onclick=()=>{pc+=10;publications()};$('#smore').onclick=()=>{sc+=18;archive()};archive();publications();
const all=[...sites,...papers],q=$('#universal');
function results(){let term=q.value.trim(),m=term?all.filter(x=>has(x,term)):[7,1,9,15,12,110,200].map(i=>all.find(x=>x.i===i));$('#matches').innerHTML='<p class="count">'+(term?'검색 결과 '+m.length+'건':'추천 자료')+'</p>'+m.map(x=>x.c==='논문'?articleLink(x,true):'<a class="hit" href="'+x.u+'"'+ext+'><span>'+x.c+' '+(x.y||'')+'</span>'+esc(x.t)+'</a>').join('')}
$('#find').onclick=()=>{q.value='';results();$('#searchbox').showModal();q.focus()};q.oninput=results;
$$('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('open')){menu(false);$('#mobile').focus()};if(e.key==='/'&&!$('dialog[open]')&&!e.target.matches('input,select')){e.preventDefault();$('#find').click()}});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('.email').textContent);$('#copy').textContent='복사 완료'}catch{let r=document.createRange();r.selectNodeContents($('.email'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='주소를 선택했습니다'}};