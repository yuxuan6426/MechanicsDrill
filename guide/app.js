"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?[x.source.section,x.source.page].filter(Boolean).join(" · "):pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
let mChoice="",animation=0,ratio=.5;
function product(){
 const set=(id,attr,v)=>$(id).setAttribute(attr,String(v));
 const length=$("length");
 const running=()=>msg("play",animation?t("暂停","Pause"):t("松手试试","Release"));
 function stop(){cancelAnimationFrame(animation);animation=0;running()}
 function frame(x){
   ratio=Math.min(1,Math.max(.5,x));
   const q=ratio,dx=250*(1-q),dy=250*q;
   const tail=262-dx,tip=58+dy;
   const whole=.5*q*q,part=.5*q;
   const wx=262-125*(1-q)**2,wy=58+whole*250;
   length.value=String(Math.round(q*100));
   msg("position","x = "+q.toFixed(2)+" ℓ");
   for(const id of ["bodyChain","bodyWire"])set(id,"d","M"+tail+" 58H262V"+tip);
   set("horizontal","d","M"+tail+" 29H262M"+tail+" 23v12M262 23v12");
   set("onTable","x",tail-14);set("vertical","d","M334 58V"+tip+"M327 58h14M327 "+tip+"h14");
   set("vertX","y",64+dy/2);set("tail","cx",tail); set("endPoint","cy",tip);
   set("segment","y",51+125*q);set("mass","cx",wx);set("mass","cy",wy);
   set("guideCm","d","M"+wx+" 58V"+wy+"H"+(wx-52));
   msg("allCm",whole.toFixed(3)+" ℓ");msg("hangingCm",part.toFixed(3)+" ℓ");
   const dyn=mChoice==="dynamics";
   if(mChoice)msg("answer","x = "+q.toFixed(2)+" ℓ　"+(dyn?"a = "+q.toFixed(2)+" g":"K = "+(.5*(q*q-.25)).toFixed(4)+" Mgℓ"));
 }
 function compare(){
   const dyn=mChoice==="dynamics";
   $("result").hidden=!mChoice;
   toggle($("dyn"),dyn);toggle($("eng"),mChoice==="energy");
   if(!mChoice)return;
   msg("methodText",dyn?
      t("沿链的切线方向，把小段的方程加起来。两端张力为零，只有下垂段的重力提供切向驱动，整条链一起加速。速率可用 a = v dv/dx 积分求得。","Sum the tangential equations along the chain. Both free ends have zero tension. Gravity on the hanging part drives the entire mass. Integrate with a = v dv/dx for speed."):
      t("下垂段质量是 Mx/ℓ，质心在桌面下方 x/2。桌面和光滑桌边的约束力不做功，减少的势能转化为整条链的动能。","The hanging mass is Mx/ℓ and its centre lies x/2 below the table. The smooth support does no work. The potential energy lost becomes kinetic energy of the whole chain."));
   msg("formula",dyn?"M a = Mg · x/ℓ":"K = Mg(x² − ℓ²/4) / (2ℓ)");
   msg("seeMethod",dyn?t("只取动力学推导 ↓","Get just the dynamics derivation ↓"):t("只取能量法推导 ↓","Get just the energy derivation ↓"));
 }
 const setPos=x=>{stop();frame(x)};
 length.oninput=()=>setPos(Number(length.value)/100);
 $("start").onclick=()=>setPos(.5);
 $("end").onclick=()=>setPos(1);
 $("play").onclick=()=>{
   if(animation){stop();return}
   if(ratio>=1)frame(.5);
   const time0=performance.now(),tau0=Math.acosh(2*ratio);
   function tick(now){
     const tau=tau0+Math.max(0,now-time0)*Math.acosh(2)/3600;
     frame(.5*Math.cosh(tau));
     if(ratio>=1)stop();else animation=requestAnimationFrame(tick);
   }
   animation=requestAnimationFrame(tick);running();
 };
 for(const [id,key]of [["dyn","dynamics"],["eng","energy"]])$(id).onclick=()=>{
    stop();mChoice=mChoice===key?"":key;compare();frame(ratio);
 };
 $("seeMethod").onclick=()=>{chooseTask("2.13");mode=mChoice;pick();$("instructions").open=true};
 stop();compare();frame(ratio);
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
