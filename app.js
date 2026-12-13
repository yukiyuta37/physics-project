const ELEMENTS = [{"z":1,"symbol":"H","name":"الهيدروجين","period":1,"group":1,"shells":[1],"valence":1,"about":"أخف العناصر، ويوجد في الماء وفي كثير من المركبات.","history":"معروف منذ العصور القديمة في صورة مركبات؛ عُزل غاز الهيدروجين ووُصف في القرن الثامن عشر.","source":"https://periodic-table.rsc.org/element/1/hydrogen"},{"z":2,"symbol":"He","name":"الهيليوم","period":1,"group":8,"shells":[2],"valence":2,"about":"غاز خفيف جدًا، ويُستخدم في ملء بعض البالونات.","history":"اكتُشف أولًا من خلال دراسة ضوء الشمس سنة 1868، ثم عُزل على الأرض لاحقًا.","source":"https://periodic-table.rsc.org/element/2/helium"},{"z":3,"symbol":"Li","name":"الليثيوم","period":2,"group":1,"shells":[2,1],"valence":1,"about":"فلز خفيف، وتُستخدم مركباته في صناعة البطاريات.","history":"تعرّف عليه يوهان أوغست أرفيدسون سنة 1817.","source":"https://periodic-table.rsc.org/element/3/lithium"},{"z":4,"symbol":"Be","name":"البيريليوم","period":2,"group":2,"shells":[2,2],"valence":2,"about":"فلز خفيف، وتُستخدم بعض سبائكه في تطبيقات متخصصة.","history":"اكتُشف في معدن البيريل، ووصفه لويس نيكولا فوكلان سنة 1798.","source":"https://periodic-table.rsc.org/element/4/beryllium"},{"z":5,"symbol":"B","name":"البورون","period":2,"group":3,"shells":[2,3],"valence":3,"about":"شبه فلز، وتدخل مركباته في صناعة الزجاج المقاوم للحرارة.","history":"عُزل بصورة مستقلة سنة 1808 على يد عدة باحثين.","source":"https://periodic-table.rsc.org/element/5/boron"},{"z":6,"symbol":"C","name":"الكربون","period":2,"group":4,"shells":[2,4],"valence":4,"about":"عنصر أساسي في الكائنات الحية، ويوجد في الفحم والماس والغرافيت.","history":"معروف منذ العصور القديمة.","source":"https://periodic-table.rsc.org/element/6/carbon"},{"z":7,"symbol":"N","name":"النيتروجين","period":2,"group":5,"shells":[2,5],"valence":5,"about":"يشكل معظم الهواء الجوي، وهو مهم لنمو النباتات.","history":"عُرف بوصفه غازًا مستقلًا في القرن الثامن عشر، ويرتبط اكتشافه بدانيال رذرفورد سنة 1772.","source":"https://periodic-table.rsc.org/element/7/nitrogen"},{"z":8,"symbol":"O","name":"الأكسجين","period":2,"group":6,"shells":[2,6],"valence":6,"about":"غاز ضروري للتنفس، ويدخل في تركيب الماء.","history":"اكتُشف في القرن الثامن عشر، ومن أبرز من حضّروا الغاز جوزيف بريستلي وكارل شيله.","source":"https://periodic-table.rsc.org/element/8/oxygen"},{"z":9,"symbol":"F","name":"الفلور","period":2,"group":7,"shells":[2,7],"valence":7,"about":"عنصر شديد التفاعل؛ لذلك لا يوجد حرًا في الطبيعة عادةً.","history":"عُزل لأول مرة سنة 1886 على يد هنري مواسان.","source":"https://periodic-table.rsc.org/element/9/fluorine"},{"z":10,"symbol":"Ne","name":"النيون","period":2,"group":8,"shells":[2,8],"valence":8,"about":"غاز نبيل يُستخدم في بعض لافتات الإضاءة.","history":"اكتشفه ويليام رامزي وموريس ترافرز سنة 1898.","source":"https://periodic-table.rsc.org/element/10/neon"},{"z":11,"symbol":"Na","name":"الصوديوم","period":3,"group":1,"shells":[2,8,1],"valence":1,"about":"فلز لين يتفاعل مع الماء؛ ويوجد في ملح الطعام ضمن مركباته.","history":"عُزل سنة 1807 على يد همفري ديفي.","source":"https://periodic-table.rsc.org/element/11/sodium"},{"z":12,"symbol":"Mg","name":"المغنيسيوم","period":3,"group":2,"shells":[2,8,2],"valence":2,"about":"فلز خفيف، وتوجد مركباته في بعض المعادن ومياه البحر.","history":"عُزل الفلز سنة 1808 على يد همفري ديفي.","source":"https://periodic-table.rsc.org/element/12/magnesium"},{"z":13,"symbol":"Al","name":"الألومنيوم","period":3,"group":3,"shells":[2,8,3],"valence":3,"about":"فلز خفيف يُستخدم في علب المشروبات ووسائل النقل.","history":"حُضّر لأول مرة بصورة غير نقية سنة 1825 على يد هانس كريستيان أورستد.","source":"https://periodic-table.rsc.org/element/13/aluminium"},{"z":14,"symbol":"Si","name":"السيليكون","period":3,"group":4,"shells":[2,8,4],"valence":4,"about":"شبه فلز مهم في صناعة الشرائح الإلكترونية والزجاج.","history":"عُزل سنة 1824 على يد يونس ياكوب برزيليوس.","source":"https://periodic-table.rsc.org/element/14/silicon"},{"z":15,"symbol":"P","name":"الفوسفور","period":3,"group":5,"shells":[2,8,5],"valence":5,"about":"يدخل في تركيب العظام والأسنان، وله دور مهم في الكائنات الحية.","history":"اكتشفه هينينغ براند سنة 1669.","source":"https://periodic-table.rsc.org/element/15/phosphorus"},{"z":16,"symbol":"S","name":"الكبريت","period":3,"group":6,"shells":[2,8,6],"valence":6,"about":"عنصر أصفر اللون معروف منذ القدم، وتوجد مركباته في الطبيعة.","history":"معروف منذ العصور القديمة.","source":"https://periodic-table.rsc.org/element/16/sulfur"},{"z":17,"symbol":"Cl","name":"الكلور","period":3,"group":7,"shells":[2,8,7],"valence":7,"about":"غاز أصفر مخضر، وتُستخدم بعض مركباته في تعقيم المياه.","history":"حضّره كارل فيلهلم شيله سنة 1774، ثم عُرف أنه عنصر لاحقًا.","source":"https://periodic-table.rsc.org/element/17/chlorine"},{"z":18,"symbol":"Ar","name":"الأرجون","period":3,"group":8,"shells":[2,8,8],"valence":8,"about":"غاز نبيل يوجد بنسبة صغيرة في الهواء، ويُستخدم في بعض المصابيح واللحام.","history":"اكتشفه اللورد رايلي وويليام رامزي سنة 1894.","source":"https://periodic-table.rsc.org/element/18/argon"}];
const $ = (s,root=document)=>root.querySelector(s);
const periodic = $("#periodic"), details = $("#details"), searchInput=$("#searchInput");
let selected = null, matches = [];
const byPos = new Map(ELEMENTS.map(e=>[`${e.period}-${e.group}`,e]));
const arabicDigits = n => String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[+d]);
function renderTable(){
  periodic.innerHTML="";
  for(let p=1;p<=3;p++){
    const label=document.createElement("div");label.className="period-label";label.textContent=`الدورة ${["الأولى","الثانية","الثالثة"][p-1]}`;periodic.append(label);
    for(let g=1;g<=8;g++){
      const e=byPos.get(`${p}-${g}`);
      if(!e){const blank=document.createElement("div");blank.className="element hidden";blank.setAttribute("aria-hidden","true");periodic.append(blank);continue;}
      const b=document.createElement("button");b.type="button";b.className="element";b.dataset.z=e.z;
      b.setAttribute("aria-label",`${e.name}، الرمز ${e.symbol}، العدد الذري ${e.z}، الدورة ${p}، العمود ${g}`);
      b.title=`${e.name} · ${e.symbol} · العدد الذري ${e.z}`;
      b.innerHTML=`<span class="z">${e.z}</span><span class="symbol" dir="ltr">${e.symbol}</span><span class="name">${e.name}</span>`;
      b.addEventListener("click",()=>selectElement(e.z));periodic.append(b);
    }
  }
}
function selectElement(z){
  selected=ELEMENTS.find(e=>e.z===z);
  document.querySelectorAll(".element").forEach(b=>b.classList.toggle("selected",Number(b.dataset.z)===z));
  renderDetails(selected);
  if(window.innerWidth<700) details.scrollIntoView({behavior:"smooth",block:"start"});
}
function renderDetails(e){
  const names=["K","L","M"];
  const chips=e.shells.map((n,i)=>`<span class="shell-chip">${names[i]} <b>${n}</b></span>`).join("");
  details.innerHTML=`
  <div class="detail-head"><div class="identity"><div class="big-symbol">${e.symbol}</div><div><h2>${e.name}</h2><p dir="ltr">${e.symbol} · Z = ${e.z}</p></div></div><button class="close" id="closeDetails" type="button">إغلاق ×</button></div>
  <div class="detail-grid">
    <div><div class="facts">
      <div class="fact"><span>العدد الذري</span><b>${e.z}</b></div>
      <div class="fact"><span>عدد الإلكترونات (ذرة متعادلة)</span><b>${e.z}</b></div>
      <div class="fact"><span>الدورة</span><b>${["الأولى","الثانية","الثالثة"][e.period-1]}</b></div>
      <div class="fact"><span>العمود</span><b>${["I","II","III","IV","V","VI","VII","VIII"][e.group-1]}</b></div>
      <div class="fact"><span>إلكترونات الطبقة الخارجية</span><b>${e.valence}</b></div>
      <div class="fact"><span>التوزيع الإلكتروني</span><b dir="ltr">${e.shells.map((n,i)=>`${names[i]}${toSup(n)}`).join(" ")}</b></div>
    </div><div class="distribution">${chips}</div>
    <div class="about"><strong>نبذة عن العنصر</strong><p>${e.about}</p></div>
    <p class="history"><strong>لمحة تاريخية:</strong> ${e.history}</p>
    <a class="source-link" href="${e.source}" target="_blank" rel="noopener">المصدر العلمي ↗</a></div>
    <div class="atom-wrap"><h3>نموذج مبسط للذرة</h3>${atomSVG(e)}<p class="atom-note">رسم تخطيطي للطبقات الإلكترونية، وليس مقياسًا حقيقيًا.</p></div>
  </div>`;
  $("#closeDetails").addEventListener("click",clearSelection);
}
function toSup(n){return ["⁰","¹","²","³","⁴","⁵","⁶","⁷","⁸"][n]||String(n)}
function atomSVG(e){
  const colors=["#67d4c0","#8ab8ff","#f1c879"],cx=160,cy=150;
  let circles="", electrons="";
  e.shells.forEach((count,i)=>{
    const r=35+i*34;circles+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colors[i]}" stroke-width="1.8" opacity=".75"/>`;
    for(let k=0;k<count;k++){
      const a=(-Math.PI/2)+(2*Math.PI*k/count)+(i*.13),x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);
      electrons+=`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="5.2" fill="${colors[i]}" stroke="#102033" stroke-width="1.4"><title>إلكترون في الطبقة ${["K","L","M"][i]}</title></circle>`;
    }
  });
  return `<svg class="atom-svg" viewBox="0 0 320 300" role="img" aria-label="نموذج تخطيطي لذرة ${e.name}: نواة فيها ${e.z} بروتون، وتوزيع إلكتروني ${e.shells.join("، ")}"><g>${circles}</g><circle cx="${cx}" cy="${cy}" r="22" fill="#b7c7d9" stroke="#edf4ff" stroke-width="1.5"/><text x="${cx}" y="${cy-1}" fill="#102033" text-anchor="middle" font-size="10" font-weight="bold">نواة</text><text x="${cx}" y="${cy+11}" fill="#102033" text-anchor="middle" font-size="9">${e.z} p⁺</text>${electrons}</svg><div class="distribution" style="justify-content:center">${e.shells.map((n,i)=>`<span class="shell-chip">${["K","L","M"][i]}: <b>${n}</b></span>`).join("")}</div>`;
}
function clearSelection(){selected=null;document.querySelectorAll(".element").forEach(b=>b.classList.remove("selected"));details.innerHTML=`<div class="empty-state"><div class="empty-icon">⚛</div><h2>اختر عنصرًا من الجدول</h2><p>ستظهر هنا بياناته وتوزيعه الإلكتروني ورسم مبسط لذرته.</p></div>`;}
function search(){
 const q=searchInput.value.trim().toLocaleLowerCase("ar");
 document.querySelectorAll(".element").forEach(b=>b.classList.remove("match"));
 if(!q){matches=[];return}
 matches=ELEMENTS.filter(e=>e.name.toLocaleLowerCase("ar").includes(q)||e.symbol.toLowerCase()===q||String(e.z)===q);
 if(matches.length===1){selectElement(matches[0].z);document.querySelector(`.element[data-z="${matches[0].z}"]`)?.classList.add("match")}
 else if(matches.length>1){matches.forEach(e=>document.querySelector(`.element[data-z="${e.z}"]`)?.classList.add("match"))}
}
searchInput.addEventListener("input",search);
$("#resetSearch").addEventListener("click",()=>{searchInput.value="";searchInput.focus();document.querySelectorAll(".element").forEach(b=>b.classList.remove("match"))});
$("#clearBtn").addEventListener("click",()=>{searchInput.value="";document.querySelectorAll(".element").forEach(b=>b.classList.remove("match"));clearSelection()});

const QUESTIONS=[
 {q:"ما العدد الذري لعنصر الصوديوم Na؟",a:["10","11","12","18"],c:1,why:"العدد الذري للصوديوم هو 11، لذلك تحتوي ذرته المتعادلة على 11 إلكترونًا."},
 {q:"ما توزيع إلكترونات ذرة الكلور على الطبقات؟",a:["2، 7","2، 8، 6","2، 8، 7","2، 8، 8"],c:2,why:"الكلور عدده الذري 17، وتوزيعه المدرسي هو 2، 8، 7."},
 {q:"في أي دورة يوجد المغنيسيوم Mg؟",a:["الأولى","الثانية","الثالثة","الثامنة"],c:2,why:"المغنيسيوم يقع في الدورة الثالثة."},
 {q:"أي عنصر يقع في الدورة الثانية والعمود السادس؟",a:["الكربون C","الأكسجين O","النيتروجين N","الفلور F"],c:1,why:"الأكسجين O يقع في الدورة الثانية والعمود السادس."},
 {q:"كم إلكترونًا في الطبقة الخارجية لذرة الأرجون؟",a:["2","6","7","8"],c:3,why:"توزيع الأرجون 2، 8، 8؛ لذلك في طبقته الخارجية 8 إلكترونات."},
 {q:"ما العدد الذري للنيون Ne؟",a:["8","9","10","11"],c:2,why:"العدد الذري للنيون هو 10."},
 {q:"أي عنصر يقع في الدورة الأولى والعمود الثامن؟",a:["الهيدروجين H","الهيليوم He","الليثيوم Li","النيون Ne"],c:1,why:"الهيليوم He في الدورة الأولى والعمود الثامن."},
 {q:"كم عدد الإلكترونات في ذرة متعادلة عددها الذري 6؟",a:["4","5","6","8"],c:2,why:"في الذرة المتعادلة يساوي عدد الإلكترونات العدد الذري؛ إذن العدد 6."}
];
let qi=0,score=0,answered=false;
function renderQuestion(){
 const area=$("#quizArea"),q=QUESTIONS[qi];answered=false;
 area.innerHTML=`<div class="question"><div class="q-title">السؤال ${qi+1} من ${QUESTIONS.length}: ${q.q}</div><div class="answers">${q.a.map((a,i)=>`<button type="button" class="answer" data-i="${i}">${a}</button>`).join("")}</div><div class="feedback" id="feedback" aria-live="polite"></div></div><div class="quiz-bottom"><span class="muted">أجب عن الأسئلة لمعرفة نتيجتك.</span><button class="primary" id="nextQ" type="button" disabled>${qi===QUESTIONS.length-1?"عرض النتيجة":"السؤال التالي"}</button></div>`;
 area.querySelectorAll(".answer").forEach(b=>b.addEventListener("click",()=>answer(Number(b.dataset.i))));
 $("#nextQ").addEventListener("click",nextQuestion);
}
function answer(i){
 if(answered)return;answered=true;const q=QUESTIONS[qi],buttons=$$(".answer");
 buttons.forEach((b,j)=>{b.disabled=true;if(j===q.c)b.classList.add("correct");if(j===i&&i!==q.c)b.classList.add("wrong")});
 const ok=i===q.c;if(ok)score++;
 $("#feedback").textContent=(ok?"إجابة صحيحة! ":"ليست الإجابة الصحيحة. ")+q.why;
 $("#nextQ").disabled=false;
}
function nextQuestion(){
 if(qi<QUESTIONS.length-1){qi++;renderQuestion()}else{
 $("#quizArea").innerHTML=`<div class="empty-state"><div class="empty-icon">✦</div><h2>انتهى الاختبار!</h2><p>نتيجتك: <strong class="score">${score} من ${QUESTIONS.length}</strong></p><p>${score>=7?"ممتاز! فهمك للعناصر ومواقعها قوي.":score>=5?"عمل جيد، راجع البطاقات وحاول مرة أخرى.":"لا بأس، استكشف العناصر ثم أعد المحاولة."}</p><button class="primary" id="restartQuiz" type="button">إعادة الاختبار</button></div>`;
 $("#restartQuiz").addEventListener("click",()=>{qi=0;score=0;renderQuestion()});
 }}
function $$(s){return [...document.querySelectorAll(s)]}
renderTable();renderQuestion();
