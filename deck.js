const $=id=>document.getElementById(id);
const stage=$("stage"), panel=$("panel");
const number=i=>String(i+1).padStart(2,"0");
let current=-1;
function getIndex(){return Math.max(0,Math.min(slides.length-1,(parseInt(location.hash.slice(1),10)||1)-1))}
function go(i){
  if(i<0||i>=slides.length)return;
  if(panel.open)panel.close();
  if(current===i)return;
  current=i;
  const s=slides[i];
  document.body.className=s.layout.includes("dark")?"dark":"light";
  const core=s.layout.includes("cover")?s.html:
    `<header><div class="kicker">${s.section}</div><h2>${s.title}</h2></header><div class="body">${s.html}</div>`;
  stage.innerHTML=`<section class="${s.layout}" aria-label="Слайд ${i+1} из ${slides.length}">${core}</section>`;
  stage.scrollTop=0;
  $("sources").querySelector("span").textContent="Источники · "+sourceLines[i];
  $("page").textContent=number(i)+" / "+slides.length;
  $("back").disabled=i===0;
  $("next").disabled=i===slides.length-1;
  $("fill").style.width=(i+1)*100/slides.length+"%";
  document.title=s.title+" · Михаил Швайков";
  if(getIndex()!==i || !location.hash) {
    try{history.replaceState(null,"","#"+(i+1))}catch{location.hash=i+1}
  }
  const observations=stage.querySelector(".matrix");
  if(observations){
    chooseEpisode(15);
    observations.addEventListener("click",event=>{
      const b=event.target.closest("[data-observation]");
      if(b)chooseEpisode(Number(b.dataset.observation));
    });
  }
  if(stage.querySelector(".choice")){
    refreshModel();
    for(const group of stage.querySelectorAll(".choice")){
      group.addEventListener("click",event=>{
        const btn=event.target.closest("[data-pick]");
        if(!btn)return;
        prefs[btn.dataset.pick]=Number(btn.dataset.value);
        refreshModel();
      });
    }
  }
}
function modal(mode){
  const menu=mode==="menu";
  $("modalTitle").textContent=menu?"Содержание":"Источники · "+number(current);
  const s=slides[current];
  $("inside").innerHTML=menu?
    slides.map((slide,i)=>`<button class="item" data-slide="${i}" ${i===current?'aria-current="page"':''}><b>${number(i)}</b>${slide.title}</button>`).join(""):
    (s.method?s.method.split(/(?<=[.!?]) (?=[А-ЯЁA-Z])/).reduce((a,v)=>{if(!a.length||a.at(-1).length>210)a.push(v);else a[a.length-1]+=" "+v;return a},[]).map(t=>"<p>"+t+"</p>").join(""):"")+s.sources.map(key=>{
      const [name,url]=bibliography[key];
      return `<a href="${url}" rel="noopener noreferrer" target="_blank">${name}</a>`;
    }).join("");
  panel.showModal();panel.scrollTop=0;
  if(menu)panel.querySelector("[aria-current]").scrollIntoView({block:"center"});
}
$("inside").onclick=e=>{
  const btn=e.target.closest("button.item");
  if(btn)go(Number(btn.dataset.slide));
};
$("menu").onclick=()=>modal("menu");
$("sources").onclick=()=>modal("refs");
$("close").onclick=()=>panel.close();
panel.onclick=e=>{
  const rect=panel.getBoundingClientRect();
  if(e.target===panel&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))panel.close();
};
$("back").onclick=()=>go(current-1);
$("next").onclick=()=>go(current+1);
async function full(){
  try{
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{ $("full").hidden=true; }
}
$("full").onclick=full;
if(!document.fullscreenEnabled)$("full").style.display="none";
document.addEventListener("fullscreenchange",()=>{
  $("full").title=document.fullscreenElement?"Выйти из полноэкранного режима (F)":"На весь экран (F)";
  $("full").setAttribute("aria-label",$("full").title);
});
window.addEventListener("hashchange",()=>go(getIndex()));
document.addEventListener("keydown",e=>{
  if(panel.open||e.altKey||e.ctrlKey||e.metaKey)return;
  const key=e.key;
  if(e.target.matches("input,textarea"))return;
  if(key===" "&&e.target.matches("button")&&e.target.matches(":focus-visible"))return;
  if(["ArrowRight","PageDown"," "].includes(key))go(current+1);
  else if(["ArrowLeft","PageUp"].includes(key))go(current-1);
  else if(key==="Home")go(0);
  else if(key==="End")go(slides.length-1);
  else if(e.code==="KeyM")modal("menu");
  else if(e.code==="KeyS")modal("refs");
  else if(e.code==="KeyF")full();
  else return;
  e.preventDefault();
});
let touch=null;
stage.addEventListener("touchstart",e=>{touch=e.touches.length===1&&!e.target.closest(".choice,.matrix")?e.touches[0]:null},{passive:true});
stage.addEventListener("touchend",e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.clientX, dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.8)go(current+(dx<0?1:-1));
  touch=null;
},{passive:true});
go(getIndex());
