// Ряды и обозначения источников приведены в data.js.
const formatNumber=(value,places=0)=>Number(value).toLocaleString('ru-RU',{maximumFractionDigits:places,minimumFractionDigits:places}).replace('-','−');
const bar=(label,value,total,display,color='mint')=>'<div class="bar"><span>'+label+'</span><b>'+display+'</b><div class="track"><div class="'+color+'" style="width:'+(value*100/total).toFixed(4)+'%"></div></div></div>';
const chips=bar("Капитализация",708,750,"+708%","ochre")+bar("Выручка",302,750,"+302%")+'<div class="caption">Вся деятельность компаний, включая продажи вне ИИ</div>';
const survey='<div class="moodgrid"><span></span><b>II кв. 2025</b><i></i><b>III кв. 2025</b>'+
 surveyRows.map(([name,n,m],i)=>'<span>'+name+'</span><b class="'+(!i?'accent':'')+'">'+n+'%</b><i>→</i><b class="'+(!i?'accent':'')+'">'+m+'%</b>').join("")+
 '<span>Разрыв</span><em>2 п. п.</em><i></i><em>7 п. п.</em></div>';
const signed=v=>(v>0?'+':'')+formatNumber(v)+'%';
const describe=(i)=>{
 const [sector,date,n,ret,excess,dd]=episodes[i];
 return [sector+' · '+date.slice(5)+'.'+date.slice(0,4),'За два года '+signed(ret)+' · Просадка '+signed(dd)];
};
const booms='<div class="matrix" role="group" aria-label="Данные по 40 бумам. Выберите квадрат">'+
 episodes.map((row,i)=>'<button type="button" class="'+(row[5]<=-40?'hit':'')+'" data-observation="'+i+'" title="'+describe(i).join('. ')+'" aria-label="'+describe(i).join('. ')+'" aria-pressed="false"></button>').join('')+'</div><div class="legend"><span>21 с обвалом</span><span>19 без обвала</span></div>';
function chooseEpisode(i){
 const shown=describe(i);
 document.getElementById('episode').innerHTML='<b>'+shown[0]+'</b><span>'+shown[1]+'</span>';
 document.querySelectorAll('[data-observation]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.observation)===i)));
}

const choices=(name,list,suffix="")=>list.map(x=>'<button type="button" data-pick="'+name+'" data-value="'+x+'" aria-pressed="false">'+x+suffix+'</button>').join('');
const weights=bar("30 сентября",53.2,100,"53,2%","ochre")+bar("6 ноября",48,100,"≈ 48%");
const quartiles=[["Низкий CAPE",10.22],["Вторая четверть",7.14],["Третья четверть",5.54],["Высокий CAPE",4.03]].map(([label,v],i)=>bar(label,v,11,formatNumber(v,1)+"%",i===3?"ochre":"mint")).join("");
const lossbars=bar("Потери вложенного капитала",1.2,9,"$1,2 млрд")+bar("Сокращение кредитов",9,9,"$9 млрд","ochre");
const funding='<div class="stack" role="img" aria-label="29,4% держат страховщики жизни, ещё 9% у других страховщиков США, у остальных владельцев примерно 61,6%"><i></i><i></i><i></i></div><div class="miniLedger amounts"><div><span>Страхование жизни</span><b>≈ $15 млрд</b></div><div><span>Прочее страхование США</span><b>≈ $4,6 млрд</b></div><div><span>Без разбивки</span><b>≈ $31,4 млрд</b></div></div>';
const capeyears=choices("cape",[1929,1996,1999]);
const capecases={
 1929:["Сентябрь 1929",32.56,-58.27,"Крах 1929 года и банковские паники"],
 1996:["Декабрь 1996",27.72,89.43,"После предупреждения Кэмпбелла и Шиллера акции продолжили расти."],
 1999:["Декабрь 1999",44.20,-38.99,"Через три месяца начался обвал акций доткомов."]
};
function lineCAPE(){
 const x=i=>49+523*i/(capePoints.length-1),y=d=>278-(d-25)*12;
 const xy=(d,i)=>x(i).toFixed(2)+','+y(d).toFixed(2);
 const path=capePoints.map(xy).join(' ');
 const grid=[25,30,35,40,45].map(d=>'<line x1="49" x2="582" y1="'+y(d)+'" y2="'+y(d)+'" stroke="var(--line)"/><text x="34" y="'+(y(d)+6)+'" text-anchor="end">'+d+'</text>').join('');
 const labels=[0,12,24,36,48].map((i,n)=>'<text x="'+x(i)+'" y="310" text-anchor="middle">'+(2022+n)+'</text>').join('');
 const tags=[0,12,24,36,49].map(i=>'<circle cx="'+x(i)+'" cy="'+y(capePoints[i])+'" r="5.6" fill="var(--orange)" stroke="var(--bg)" stroke-width="2"/><text class="mark" x="'+(x(i)+(i===0?25:i===12?-18:0))+'" y="'+(y(capePoints[i])+(i===49?32:i===0?-23:i===12?-31:-16))+'" text-anchor="middle">'+formatNumber(capePoints[i],1)+'</text>').join('');
 return '<svg class="capeline" viewBox="0 0 606 325" role="img" aria-label="CAPE вырос с 28,38 в ноябре 2022 года до 41,09 в августе 2026 года. Предварительная точка декабря 2026 года 38,33.">'+grid+'<path d="M49 278 L'+path+' L572 278Z" fill="var(--mint)" opacity=".085"/><polyline fill="none" stroke="var(--mint)" stroke-width="4" stroke-linejoin="round" points="'+path+'"/>'+labels+tags+'</svg>';
}
const cycle='<svg class="rings" viewBox="0 -61 600 427" role="img" aria-label="Клиенты оплачивают услуги Anthropic. Google и NVIDIA вкладывают деньги в акции Anthropic. Anthropic покупает облачные вычисления у Google. NVIDIA поставляет оборудование в Google Cloud.">'+
'<defs><marker id="invCap" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--mint)"/></marker><marker id="dirCash" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--orange)"/></marker></defs>'+
'<g fill="none" stroke-linecap="round" stroke-width="4"><path d="M70 239 Q65 64 204 50" stroke="var(--mint)" marker-end="url(#invCap)"/><path d="M238 88 Q230 201 131 240" stroke="var(--orange)" marker-end="url(#dirCash)"/><path d="M526 238 Q529 62 397 50" stroke="var(--mint)" marker-end="url(#invCap)"/><path d="M448 279 H158" stroke="var(--soft)" stroke-dasharray="6 9"/><path d="M170 271 L154 279 L170 287" stroke="var(--soft)"/></g>'+
'<text class="cash" x="300" y="-35">Платежи клиентов</text><path d="M300 -22 V15" fill="none" stroke="var(--orange)" stroke-linecap="round" stroke-width="4" marker-end="url(#dirCash)"/><g><text x="300" y="56" class="company">Anthropic</text><text x="81" y="284" class="company">Google</text><text x="521" y="284" class="company">NVIDIA</text><text x="81" y="46" class="invest">Инвестиции</text><text x="513" y="46" class="invest">Инвестиции</text><text x="326" y="165" class="cash">Оплата</text><text x="326" y="194" class="cash">облака</text><text x="305" y="318" class="shipment">Чипы NVIDIA</text><text x="305" y="344" class="shipment">для Google Cloud</text></g></svg>';
const pictures={chips,survey,booms,weights,quartiles,capeyears,capeline:lineCAPE(),cycle,lossbars,funding,
 years:choices("wait",[3,5,8]),growth:choices("grow",[2,3,4],"%"),
 margins:choices("margin",[15,25,40],"%"),payout:choices("pay",[50,65,80],"%")};
const visualize=markup=>markup.replace(/{{(\w+)}}/g,(_,name)=>pictures[name]);
const prefs={cape:1996,wait:5,grow:3,margin:25,pay:80};
const firstDividend=(rate,n=prefs.wait,g=prefs.grow)=>ipo.price*(1+rate/100)**n*(rate-g)/100;
function refreshModel(){
 const id=s=>document.getElementById(s);
 document.querySelectorAll("main [data-pick]").forEach(b=>b.setAttribute("aria-pressed",String(prefs[b.dataset.pick]===Number(b.dataset.value))));
 if(id("capeExample")){
   const [date,cap,r,note]=capecases[prefs.cape];
   id("capeExample").innerHTML='<b>'+date+' · CAPE '+formatNumber(cap,2)+'</b><div class="answer">'+(r>0?'+':'')+formatNumber(r,1)+'<span>%</span></div><small>Реальная доходность с дивидендами за три года</small><p>'+note+'</p>';
 }
 const {wait:n,grow:g,margin:m,pay:b}=prefs;
 const d8=firstDividend(8),d10=firstDividend(10);
 const f=(v,p=1)=>formatNumber(v,p);
 if(id("firstYear")){
   id("untilYear").textContent="Годы 1–"+n;
   id("firstYear").textContent="Конец "+(n+1)+"-го года";
   id("gForever").textContent="Рост на "+g+"% в год";
   id("amount8").textContent="$"+f(d8,2);
   id("amount10").textContent="$"+f(d10,2);
   id("divformula").innerHTML="D<sub>"+(n+1)+"</sub> = 83 × (1 + r)<sup>"+n+"</sup> × (r − "+f(g/100,2)+")";
   id("whyGrowth").textContent="Anthropic пока не планирует дивидендов. Выбрано "+n+" "+(n===3?"года":"лет")+" на развитие. При инфляции 2% рост выплат на "+g+"% даёт "+(g===2?"нулевой реальный рост.":"около "+(g-2)+"% реального роста в год.");
 }
 if(id("scenarioFig")){
   const first=ipo.countBillions*d8/(b/100),last=ipo.countBillions*d10/(b/100);
   const v1=first/(m/100),v2=last/(m/100),max=Math.max(700,Math.ceil(v2/250)*250);
   id("shareExplanation").innerHTML='Из $100 выручки остаётся <b>$'+m+' чистой прибыли</b>. На дивиденды идёт <b>$'+f(m*b/100,(m*b)%100===0?0:2)+'</b>.';
   id("plotPeriod").textContent="Первая выплата в конце "+(n+1)+"-го года, затем рост на "+g+"%";
   id("scenarioFig").innerHTML=bar("За 12 месяцев к IPO",ipo.salesBillions,max,f(ipo.salesBillions),"cream")+bar("При ставке 8%",v1,max,f(v1))+bar("При ставке 10%",v2,max,f(v2),"ochre");
   id("scenarioText").textContent="Чтобы выплатить $"+f(d8*ipo.countBillions)+"–"+f(d10*ipo.countBillions)+" млрд дивидендов, нужна чистая прибыль $"+f(first)+"–"+f(last)+" млрд. Выплаты возможны при достаточном денежном потоке.";
 }
}
