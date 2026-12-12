(() => {
 let filter="all",query="";
 const $=id=>document.getElementById(id);
 function render(){
  const state=CQProgress.get();
  const list=CQ_CHALLENGES.filter(c=>(filter==="all"||c.level===filter)&&(`${c.title} ${c.topic} ${c.level}`).toLowerCase().includes(query));
  $("challenge-list").innerHTML=list.map(c=>{
   const done=state.solved.includes(c.id),cls=c.level.toLowerCase()==="beginner"?"easy":c.level.toLowerCase()==="intermediate"?"medium":"hard";
   return `<article class="challenge-item"><div class="challenge-symbol">${c.symbol}</div><div class="challenge-main"><span class="difficulty ${cls}">${c.level.toUpperCase()}</span><h3>${c.title}</h3><p>${c.topic} · ${c.time}</p><div class="challenge-meta"><span>◷ ${c.time}</span><span>⌘ JavaScript</span></div></div><div class="challenge-reward">${done?"✓ DONE":`✧ ${c.xp} XP`}</div>${done?'<span class="completed-mark">✓</span>':`<button class="challenge-open" data-challenge="${c.id}">Solve →</button>`}</article>`;
  }).join("")||'<div class="stat-card">No challenges match your search. Try another keyword.</div>';
  $("challenge-list").querySelectorAll("[data-challenge]").forEach(btn=>btn.addEventListener("click",()=>CQEditor.open(CQ_CHALLENGES.find(c=>c.id===btn.dataset.challenge))));
  const solved=state.solved.length,total=CQ_CHALLENGES.length,pct=Math.round(solved/total*100);
  $("arena-percent").textContent=pct+"%";$("arena-completed").textContent=`${solved} / ${total}`;$("arena-progress-bar").style.width=pct+"%";
  $("arena-xp").textContent=state.xp+" XP";
 }
 document.addEventListener("DOMContentLoaded",()=>{
  $("challenge-filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;$("challenge-filters").querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();});
  $("challenge-search").addEventListener("input",e=>{query=e.target.value.toLowerCase();render();});
 });
 window.CQChallenges={render};
})();