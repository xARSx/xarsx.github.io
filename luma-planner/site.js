(()=>{"use strict";
const params=new URLSearchParams(location.search);
const requested=params.get("lang");
const selected=requested==="en"||requested==="ru"?requested:location.hash==="#english"?"en":"ru";
function setLanguage(lang,keepScroll=false){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-copy]").forEach(el=>{el.hidden=el.dataset.copy!==lang;});
  document.querySelectorAll("[data-language-choice]").forEach(el=>{
    if(el.dataset.languageChoice===lang)el.setAttribute("aria-current","true");else el.removeAttribute("aria-current");
  });
  const title=document.querySelector('[data-copy="'+lang+'"] main h1');
  if(title)document.title=lang==="en"?"Luma — "+title.innerText.replace(/\s+/g," ").trim():"Luma — "+title.innerText.replace(/\s+/g," ").trim();
  if(!keepScroll)window.scrollTo({top:0,behavior:"instant"});
}
setLanguage(selected,true);
document.addEventListener("click",event=>{
 const choice=event.target.closest("[data-language-choice]");
 if(choice){
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  const lang=choice.dataset.languageChoice;
  const url=new URL(location.href);url.searchParams.set("lang",lang);url.hash="";
  history.replaceState(null,"",url);setLanguage(lang);
  document.querySelector('[data-copy="'+lang+'"] [data-language-choice="'+lang+'"]')?.focus({preventScroll:true});
  return;
 }
 const button=event.target.closest("[data-tab]");if(button)selectTab(button);
});
function selectTab(button){
 const demo=button.closest(".demo");
 demo.querySelectorAll("[data-tab]").forEach(el=>{const active=el===button;el.setAttribute("aria-selected",String(active));el.tabIndex=active?0:-1;});
 demo.querySelectorAll("[data-panel]").forEach(el=>el.hidden=el.dataset.panel!==button.dataset.tab);
}
document.addEventListener("keydown",event=>{
 const button=event.target.closest("[data-tab]");if(!button)return;
 const tabs=[...button.closest("[role=tablist]").querySelectorAll("[data-tab]")];
 let i=tabs.indexOf(button);
 if(event.key==="ArrowRight")i=(i+1)%tabs.length;else if(event.key==="ArrowLeft")i=(i+tabs.length-1)%tabs.length;else if(event.key==="Home")i=0;else if(event.key==="End")i=tabs.length-1;else return;
 event.preventDefault();selectTab(tabs[i]);tabs[i].focus();
});
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});},{threshold:.6});
 document.querySelectorAll(".statement").forEach(section=>{
  section.classList.add("has-reveal");
  section.querySelectorAll("p>span").forEach(line=>{
   const words=line.textContent.split(/\s+/);line.textContent="";
   words.forEach((word,index)=>{if(index)line.append(" ");const el=document.createElement("span");el.textContent=word;el.className="word";el.style.transitionDelay=Math.min(index*65,390)+"ms";line.append(el);observer.observe(el);});
  });
 });
}
})();