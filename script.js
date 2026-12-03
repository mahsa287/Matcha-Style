const state={occasion:"مجلسی / مهمانی",model:"لباس بلند",color:"سبز ماچا",detail:"بدون تزئین"};
const mainModel=document.querySelector("#mainModel"), overlay=document.querySelector("#detailOverlay");
const setText=(id,v)=>document.querySelector(id).textContent=v;
function summary(){setText("#sumOccasion",state.occasion);setText("#sumModel",state.model);setText("#sumColor",state.color);setText("#sumDetail",state.detail)}
function activate(list,current){document.querySelectorAll(list).forEach(x=>x.classList.remove("active"));current.classList.add("active")}
document.querySelectorAll(".fashion").forEach(btn=>btn.addEventListener("click",()=>{activate(".fashion",btn);state.model=btn.dataset.model;mainModel.style.opacity=0;setTimeout(()=>{mainModel.src=btn.dataset.img;mainModel.style.opacity=1},180);setText("#lookTitle",btn.dataset.model+" MATCHA LOOK");setText("#lookDescription","مدل انتخابی شما با طراحی اختصاصی MATCHA STYLE");summary()}));
document.querySelectorAll(".occasion").forEach(btn=>btn.addEventListener("click",()=>{activate(".occasion",btn);state.occasion=btn.dataset.name;setText("#lookDescription",state.occasion+" با طراحی اختصاصی و حرفه‌ای");summary()}));
document.querySelectorAll(".color").forEach(btn=>btn.addEventListener("click",()=>{activate(".color",btn);state.color=btn.dataset.name;mainModel.style.filter=btn.dataset.filter;summary()}));
document.querySelector("#customColor").addEventListener("input",e=>{const hex=e.target.value;setText("#colorHex",hex.toUpperCase());state.color=hex.toUpperCase();mainModel.style.filter="sepia(.35) saturate(1.2) hue-rotate(20deg)";summary()});
document.querySelectorAll(".detail").forEach(btn=>btn.addEventListener("click",()=>{activate(".detail",btn);state.detail=btn.dataset.detail;overlay.className="detail-overlay "+({کمربند:"belt",پاپیون:"bow",جواهر:"jewelry"}[state.detail]||"");summary()}));
let zoom=1;function zoomUpdate(){mainModel.style.transform=`scale(${zoom})`}
document.querySelector("#zoomIn").onclick=()=>{zoom=Math.min(1.35,zoom+.08);zoomUpdate()};
document.querySelector("#zoomOut").onclick=()=>{zoom=Math.max(.85,zoom-.08);zoomUpdate()};
document.querySelector("#resetZoom").onclick=()=>{zoom=1;zoomUpdate()};
document.querySelector("#saveBtn").onclick=()=>{localStorage.setItem("matchaDesign",JSON.stringify(state));alert("طراحی شما ذخیره شد 🍃✨")};
document.querySelector("#restartBtn").onclick=()=>location.reload();
document.querySelector("#finishBtn").onclick=()=>alert("✨ طرح نهایی شما آماده است! ✨\n"+state.model+" | "+state.color);
document.querySelectorAll(".thumb").forEach((t,i)=>t.addEventListener("click",()=>{activate(".thumb",t);const items=document.querySelectorAll(".fashion");if(items[i])items[i].click()}));
summary();