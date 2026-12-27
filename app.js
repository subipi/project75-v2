(() => {
"use strict";
const KEY="project75-local-v1";
const defaults={profile:{startWeight:85,targetWeight:75,height:175,calorieTarget:2200},weights:[],runs:[],foodLogs:[],wellbeing:[],water:{},habits:{},tasks:{},exercise:{},mealDone:{},trainingDone:{}};
let state=load();
function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return structuredClone(defaults)}}
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
const $=s=>document.querySelector(s);
const today=()=>new Date().toLocaleDateString("en-CA");
const d=new Date();const day=(d.getDay()+6)%7;
const names=["Dilluns","Dimarts","Dimecres","Dijous","Divendres","Dissabte","Diumenge"];
const short=["Dl","Dt","Dc","Dj","Dv","Ds","Dg"];
const workouts=[
{name:"Força A",type:"FORÇA",duration:"60–70 MIN",desc:"Cos complet: cames, pit, esquena i abdomen.",items:[["Esquat amb manuelles","3 × 12–15"],["Flexions (adaptades si cal)","3 × 8–12"],["Rem unilateral","3 × 12/costat"],["Pes mort romanès","3 × 12–15"],["Press d'espatlles","3 × 10–12"],["Planxa","3 × 30–40 s"],["Dead bug","2 × 10/costat"]]},
{name:"Recuperació activa",type:"RECUPERACIÓ",duration:"20–30 MIN",desc:"Passeig tranquil i mobilitat. No cal forçar.",items:[["Passeig","20–30 min"],["Mobilitat suau","5–10 min"]]},
{name:"Cursa suau",type:"CARDIO",duration:"45–60 MIN",desc:"Ritme conversacional: has de poder parlar mentre corres.",items:[["Escalfament caminant","10 min"],["Cursa suau","30–40 min"],["Tornada a la calma","5–10 min"]]},
{name:"Descans",type:"DESCANS",duration:"LLIURE",desc:"La recuperació forma part del progrés.",items:[["Passeig opcional","15–20 min"],["Mobilitat opcional","5 min"]]},
{name:"Força B",type:"FORÇA",duration:"60–70 MIN",desc:"Cos complet: cames, pit, esquena, espatlles i braços.",items:[["Gambada enrere","3 × 10–12/cama"],["Press de pit a terra","3 × 12–15"],["Rem amb manuelles","3 × 12–15"],["Pont de glutis","3 × 15–20"],["Elevacions laterals","2 × 12–15"],["Curl de bíceps","2 × 12"],["Extensió de tríceps","2 × 12"],["Planxa lateral","2 × 20–30 s/costat"]]},
{name:"Activitat lliure",type:"OPCIONAL",duration:"30–60 MIN",desc:"Bicicleta, passeig o activitat agradable a l'aire lliure.",items:[["Activitat a elecció","30–60 min"]]},
{name:"Cardio complementari",type:"OPCIONAL",duration:"40–60 MIN",desc:"Caminada ràpida o bicicleta. Si estàs cansat, descansa.",items:[["Caminada ràpida o bicicleta","35–45 min"],["Core suau","5–10 min"]]}
];
const menus=[
[["Esmorzar","Pa integral 80 g, 2 ous i una taronja",420,23],["Dinar","Pollastre 150 g, arròs 75 g (cru), amanida i oli 10 g",650,45],["Berenar","Iogurt grec natural 200 g i plàtan",240,19],["Sopar","Lluç 180 g, patata 250 g, verdures 200 g i oli 10 g",590,41],["Complement","Formatge fresc batut 150 g i fruita",180,17]],
[["Esmorzar","Iogurt grec 200 g, civada 50 g, plàtan i nous 10 g",440,24],["Dinar","Llenties cuites 200 g, tonyina 100 g, verdures i pa 40 g",610,42],["Berenar","Entrepà integral 60 g amb gall dindi 60 g",260,19],["Sopar","Truita de 2 ous + clares 100 g, patata 200 g i amanida",610,38],["Complement","Llet o iogurt i fruita",180,10]],
[["Esmorzar","Pa integral 80 g, formatge fresc 80 g i fruita",390,21],["Dinar","Salmó 150 g, patata 250 g i verdures",650,37],["Berenar","Iogurt alt en proteïna i una poma",190,20],["Sopar","Pollastre 160 g, cuscús 60 g (cru) i verdures",620,47],["Complement","Llet i ametlles 15 g",190,10]],
[["Esmorzar","2 ous, pa integral 70 g i fruita",400,22],["Dinar","Pasta 80 g (crua), tonyina 120 g, tomàquet i verdures",650,42],["Berenar","Iogurt grec 200 g i fruita",220,19],["Sopar","Gall dindi 160 g, moniato 220 g i amanida",620,44],["Complement","Formatge fresc batut 150 g i civada 20 g",200,18]],
[["Esmorzar","Civada 50 g, llet 200 ml, iogurt i fruita",420,23],["Dinar","Vedella magra 150 g, arròs 70 g (cru) i verdures",660,40],["Berenar","Entrepà integral 60 g amb tonyina",250,21],["Sopar","Peix blanc 180 g, patata 250 g i verdures",570,39],["Complement","Iogurt i fruita",180,10]],
[["Esmorzar","Pa integral 80 g, truita de 2 ous i fruita",420,23],["Dinar","Pollastre 150 g, pasta 75 g (crua) i amanida",650,45],["Berenar","Iogurt grec i nous 10 g",220,17],["Sopar","Cigrons cuits 180 g, tonyina 100 g i verdures",590,38],["Complement","Fruita i formatge fresc",180,12]],
[["Esmorzar","Iogurt natural 200 g, civada 50 g i fruita",400,22],["Dinar","Arròs 75 g (cru), lluç 180 g, verdures i oli",620,40],["Berenar","Entrepà petit de gall dindi",240,19],["Sopar","Truita de 2 ous, patata 200 g i amanida",590,32],["Complement","Formatge fresc batut i fruita",200,16]]
];
const habitNames=["He fet l'activitat prevista o descans planificat","He menjat amb racions conscients","He inclòs una font de proteïna als àpats","He fet pauses de moviment","He cuidat el descans i l'hora d'anar a dormir"];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function currentWeight(){return state.weights.length?Number(state.weights[state.weights.length-1].weight):Number(state.profile.startWeight)}
function waterToday(){return Number(state.water[today()]||0)}
function switchTab(name){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.open)));
function getTaskState(){return state.tasks[today()]||(state.tasks[today()]={})}
function renderToday(){
 const w=currentWeight(),target=Number(state.profile.targetWeight);$("#heroWeight").textContent=w.toFixed(1).replace(".",",");
 $("#todayWaterStat").textContent=(waterToday()/1000).toFixed(1).replace(".",",")+" L";
 const monday=new Date();monday.setHours(0,0,0,0);monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
 const completed=Object.keys(state.trainingDone).filter(k=>new Date(k+"T12:00:00")>=monday&&state.trainingDone[k]).length;
 $("#weekTrainingStat").textContent=Math.min(completed,3)+"/3";
 const plan=workouts[day];$("#todayType").textContent=names[day].toUpperCase();$("#todayDescription").textContent=plan.name+" · "+plan.desc;
 const tasks=[["training",plan.name+" · "+plan.duration],["breakfast","Esmorzar"],["lunch","Dinar"],["snack","Berenar"],["dinner","Sopar"],["water","Hidratació"],["sleep","Descans"]];
 const t=getTaskState();$("#todayChecklist").innerHTML=tasks.map(([id,label])=>`<label class="check-row ${t[id]?"checked":""}"><input type="checkbox" data-today-task="${id}" ${t[id]?"checked":""}><span>${esc(label)}</span></label>`).join("");
 document.querySelectorAll("[data-today-task]").forEach(c=>c.addEventListener("change",()=>{t[c.dataset.todayTask]=c.checked;save();renderToday()}));
 const n=tasks.filter(x=>t[x[0]]).length,p=Math.round(n/tasks.length*100);$("#todayPercent").textContent=p+"%";$("#todayProgress").style.width=p+"%";
 const meals=menus[day];$("#todayMenu").innerHTML=meals.slice(0,4).map(m=>`<div class="preview-row"><span><b>${esc(m[0])}</b><br>${esc(m[1])}</span><strong>${m[2]} kcal</strong></div>`).join("");
}
let selectedWorkout=day;
function renderTraining(){
 $("#trainingDays").innerHTML=names.map((n,i)=>`<button class="day-button ${i===selectedWorkout?"selected":""}" data-workout-day="${i}">${short[i]}</button>`).join("");
 document.querySelectorAll("[data-workout-day]").forEach(b=>b.addEventListener("click",()=>{selectedWorkout=Number(b.dataset.workoutDay);renderTraining()}));
 const w=workouts[selectedWorkout],key=today()+"_"+selectedWorkout;state.exercise[key]=state.exercise[key]||{};
 $("#trainingTitle").textContent=w.name;$("#trainingDuration").textContent=w.duration;$("#trainingDescription").textContent=w.desc;$("#trainingType").textContent=w.type;
 $("#exerciseList").innerHTML=w.items.map((it,i)=>`<label class="exercise-row"><input type="checkbox" data-exercise="${i}" ${state.exercise[key][i]?"checked":""}><div><b>${esc(it[0])}</b><small>${esc(it[1])}</small></div></label>`).join("");
 document.querySelectorAll("[data-exercise]").forEach(c=>c.addEventListener("change",()=>{state.exercise[key][c.dataset.exercise]=c.checked;save();renderTraining()}));
 const count=Object.values(state.exercise[key]).filter(Boolean).length;$("#exerciseProgressLabel").textContent=count+"/"+w.items.length;$("#exerciseProgress").style.width=count/w.items.length*100+"%";
 $("#completeTraining").textContent=state.trainingDone[today()]?"Sessió completada ✓":"Marcar sessió com a completada";
 $("#runHistory").innerHTML=state.runs.slice(-6).reverse().map(r=>`<div class="history-item"><span>${esc(r.date)} · ${r.km} km</span><b>${r.minutes} min</b></div>`).join("")||'<p class="muted">Encara no hi ha curses registrades.</p>';
}
$("#completeTraining").addEventListener("click",()=>{state.trainingDone[today()]=!state.trainingDone[today()];getTaskState().training=state.trainingDone[today()];save();renderAll();toast(state.trainingDone[today()]?"Sessió registrada!":"Sessió desmarcada")});
$("#runForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);state.runs.push({km:Number(f.get("km")),minutes:Number(f.get("minutes")),date:today()});save();e.target.reset();renderTraining();toast("Cursa guardada")});
let selectedFood=day;
function renderFood(){
 $("#foodDays").innerHTML=names.map((n,i)=>`<button class="day-button ${i===selectedFood?"selected":""}" data-food-day="${i}">${n}</button>`).join("");
 document.querySelectorAll("[data-food-day]").forEach(b=>b.addEventListener("click",()=>{selectedFood=Number(b.dataset.foodDay);renderFood()}));
 const m=menus[selectedFood],total=m.reduce((a,x)=>a+x[2],0),prot=m.reduce((a,x)=>a+x[3],0);
 $("#foodDayTitle").textContent=names[selectedFood];$("#foodTotal").textContent=total+" kcal · "+prot+" g prot.";
 $("#foodMeals").innerHTML=m.map((x,i)=>{const key=today()+"_"+selectedFood+"_"+i;return `<div class="meal-card"><div class="meal-top"><b>${esc(x[0])}</b><span class="calorie-tag">${x[2]} kcal</span></div><p>${esc(x[1])}</p><div class="meal-bottom"><span>Proteïna estimada: ${x[3]} g</span><label><input type="checkbox" data-meal="${i}" ${state.mealDone[key]?"checked":""}> Menjat</label></div></div>`}).join("");
 document.querySelectorAll("[data-meal]").forEach(c=>c.addEventListener("change",()=>{state.mealDone[today()+"_"+selectedFood+"_"+c.dataset.meal]=c.checked;save()}));
 $("#foodLogList").innerHTML=state.foodLogs.filter(x=>x.date===today()).map(x=>`<div class="history-item"><span>${esc(x.name)}</span><b>${x.calories} kcal</b></div>`).join("")||'<p class="muted">Cap aliment extra registrat avui.</p>';
}
$("#foodLogForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);state.foodLogs.push({name:f.get("name"),calories:Number(f.get("calories")),date:today()});save();e.target.reset();renderFood();toast("Aliment afegit")});
$("#weightForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target),weight=Number(f.get("weight")),waist=f.get("waist");state.weights.push({weight,waist:waist?Number(waist):null,date:today()});save();e.target.reset();renderAll();toast("Mesura guardada")});
function renderProgress(){
 const entries=state.weights.slice(-12),latest=currentWeight();$("#latestWeight").textContent=latest.toFixed(1)+" kg";
 const first=state.weights.length?Number(state.weights[0].weight):Number(state.profile.startWeight),diff=latest-first;$("#weightChange").textContent=(diff>0?"+":"")+diff.toFixed(1)+" kg";
 if(!entries.length){$("#weightChart").innerHTML='<p class="muted">Afegeix la primera mesura per veure la gràfica.</p>'}else{
 const vals=entries.map(x=>Number(x.weight)),min=Math.min(...vals)-1,max=Math.max(...vals)+1,range=max-min||1;
 $("#weightChart").innerHTML=entries.map(x=>`<div class="chart-col"><b>${x.weight}</b><div class="chart-bar" style="height:${Math.max(5,(Number(x.weight)-min)/range*100)}%"></div><small>${esc(x.date.slice(5))}</small></div>`).join("");
 }
 $("#weightHistory").innerHTML=entries.slice().reverse().map(x=>`<div class="history-item"><span>${esc(x.date)}${x.waist?" · cintura "+x.waist+" cm":""}</span><b>${x.weight} kg</b></div>`).join("");
 $("#wellbeingHistory").innerHTML=state.wellbeing.slice(-5).reverse().map(x=>`<div class="history-item"><span>${esc(x.date)} · ${x.sleep||"—"} h son · ${x.steps||"—"} passos</span><b>${x.energy?x.energy+"/5":""}</b></div>`).join("")||'<p class="muted">Encara no hi ha registres.</p>';
}
$("#wellbeingForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);state.wellbeing.push({sleep:f.get("sleep"),steps:f.get("steps"),energy:f.get("energy"),notes:f.get("notes"),date:today()});save();e.target.reset();renderProgress();toast("Registre guardat")});
function renderHabits(){
 const h=state.habits[today()]||(state.habits[today()]={});
 $("#habitChecklist").innerHTML=habitNames.map((x,i)=>`<label class="check-row ${h[i]?"checked":""}"><input type="checkbox" data-habit="${i}" ${h[i]?"checked":""}><span>${esc(x)}</span></label>`).join("");
 document.querySelectorAll("[data-habit]").forEach(c=>c.addEventListener("change",()=>{h[c.dataset.habit]=c.checked;save();renderHabits();renderToday()}));
 $("#habitScore").textContent=Object.values(h).filter(Boolean).length+"/5";
 const water=waterToday();$("#waterAmount").textContent=(water/1000).toFixed(2).replace(".",",")+" L";$("#waterProgress").style.width=Math.min(100,water/2500*100)+"%";
 $("#weeklySummary").innerHTML=Array.from({length:7},(_,i)=>{const dt=new Date();dt.setDate(dt.getDate()-6+i);const key=dt.toLocaleDateString("en-CA");const vals=state.habits[key]||{};return `<div class="weekly-row"><span>${dt.toLocaleDateString("ca-ES",{weekday:"short",day:"numeric"})}</span><div class="weekly-dots">${habitNames.map((_,j)=>`<i class="${vals[j]?"on":""}"></i>`).join("")}</div><b>${Object.values(vals).filter(Boolean).length}/5</b></div>`}).join("");
}
document.querySelectorAll("[data-water]").forEach(b=>b.addEventListener("click",()=>{state.water[today()]=waterToday()+Number(b.dataset.water);save();renderHabits();renderToday()}));
$("#resetWater").addEventListener("click",()=>{if(confirm("Vols reiniciar l'aigua registrada avui?")){state.water[today()]=0;save();renderHabits();renderToday()}});
function renderSettings(){
 const f=$("#profileForm");f.elements.startWeight.value=state.profile.startWeight;f.elements.targetWeight.value=state.profile.targetWeight;f.elements.height.value=state.profile.height;f.elements.calorieTarget.value=state.profile.calorieTarget;
}
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);state.profile={startWeight:Number(f.get("startWeight")),targetWeight:Number(f.get("targetWeight")),height:Number(f.get("height")),calorieTarget:Number(f.get("calorieTarget"))};save();renderAll();toast("Configuració guardada")});
$("#exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="project75-backup-"+today()+".json";a.click();URL.revokeObjectURL(url);toast("Còpia de seguretat descarregada")});
$("#importData").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const obj=JSON.parse(await file.text());if(!obj.profile||!Array.isArray(obj.weights))throw Error();if(!confirm("La importació substituirà les dades actuals. Continuar?"))return;state={...defaults,...obj};save();renderAll();toast("Còpia importada")}catch{alert("El fitxer no sembla una còpia vàlida de PROJECT 75")}e.target.value=""});
$("#clearData").addEventListener("click",()=>{if(confirm("Això esborrarà tots els registres d'aquest navegador. Vols continuar?")){localStorage.removeItem(KEY);state=structuredClone(defaults);save();renderAll();toast("Dades reiniciades")}});
function renderAll(){renderToday();renderTraining();renderFood();renderProgress();renderHabits();renderSettings()}
$("#headerDate").textContent=new Date().toLocaleDateString("ca-ES",{weekday:"long",day:"numeric",month:"long"});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}
renderAll();
})();