(() => {
 const $=id=>document.getElementById(id);
 const pageNames={dashboard:"Overview",arena:"Coding arena",editor:"Coding arena",quiz:"Quiz zone",missions:"Daily missions",leaderboard:"Leaderboard",achievements:"Achievements",profile:"My profile"};
 function navigate(page){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page||(page==="editor"&&b.dataset.page==="arena")));
  $("page-breadcrumb").textContent=pageNames[page]||"Overview";$("sidebar").classList.remove("open");
  if(page==="arena")CQChallenges.render();if(page==="quiz")CQQuiz.start();render();
  window.scrollTo({top:0,behavior:"smooth"});
 }
 function toast(message){const el=document.createElement("div");el.className="toast";el.textContent=message;$("toast-region").appendChild(el);setTimeout(()=>el.remove(),3000);}
 function showModal(title,message,action){$("modal-title").textContent=title;$("modal-message").textContent=message;$("modal-action").textContent=action||"Continue";$("modal-backdrop").classList.add("show");}
 function render(){
  const s=CQProgress.get(),level=CQProgress.level(),pct=CQProgress.levelProgress(),badges=CQProgress.unlockBadges();
  $("welcome-name").textContent=s.name;$("top-username").textContent=s.name;$("stat-xp").textContent=s.xp;$("stat-level").textContent=String(level).padStart(2,"0");$("stat-level-caption").textContent=["Novice explorer","Curious coder","Code adventurer","Logic builder","Code champion"][Math.min(level-1,4)];
  $("level-progress").style.width=pct+"%";$("stat-streak").innerHTML=`${s.streak} <em>days</em>`;$("side-streak").textContent=`${s.streak} day streak`;$("stat-solved").textContent=s.solved.length;$("solved-progress").style.width=(s.solved.length/CQ_CHALLENGES.length*100)+"%";
  $("daily-progress-label").textContent=s.missionDone.includes(new Date().toISOString().slice(0,10))?"1 / 1":"0 / 1";$("daily-progress-bar").style.width=s.missionDone.includes(new Date().toISOString().slice(0,10))?"100%":"0%";
  $("profile-name").textContent=s.name;$("profile-avatar").textContent=s.name.charAt(0).toUpperCase();$("profile-level").textContent=String(level).padStart(2,"0");$("profile-xp").textContent=s.xp+" XP";$("profile-progress").style.width=pct+"%";$("profile-stat-xp").textContent=s.xp;$("profile-stat-solved").textContent=s.solved.length;$("profile-stat-streak").textContent=s.streak+" days";$("profile-stat-quiz").textContent=s.correctAnswers;$("badge-count").textContent=s.unlocked.length+" / "+CQ_BADGES.length;
  renderMissions(s);renderLeaderboard(s);renderAchievements(s);
  if(badges.length)badges.forEach(b=>toast("Achievement unlocked: "+b.name));
 }
 function renderMissions(s){
  const done=s.missionDone.includes(new Date().toISOString().slice(0,10));
  $("mission-date").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"});
  const missions=[{icon:"⌘",title:"Solve a coding challenge",desc:"Complete any challenge in the coding arena.",xp:"+10–35 XP",complete:s.solved.length>0},{icon:"▤",title:"Test your knowledge",desc:"Answer a question in the JavaScript quiz zone.",xp:"+5 XP",complete:s.correctAnswers>0},{icon:"✦",title:"Show up today",desc:"Visit the arena and keep your learning momentum.",xp:"Streak progress",complete:done}];
  $("mission-list").innerHTML=missions.map(m=>`<article class="mission-card"><div class="mission-card-head"><span class="mission-icon">${m.icon}</span><span class="mission-status">${m.complete?"✓ COMPLETE":"IN PROGRESS"}</span></div><h3>${m.title}</h3><p>${m.desc}</p><small>${m.xp}</small><div class="progress-track"><i style="width:${m.complete?100:0}%"></i></div></article>`).join("");
 }
 function renderLeaderboard(s){
  const rows=[{name:"Alex Morgan",xp:580,tag:"Logic legend",initial:"A"},{name:"Sam Rivera",xp:460,tag:"Array architect",initial:"S"},{name:"Jordan Lee",xp:350,tag:"Function finder",initial:"J"},{name:s.name,xp:s.xp,tag:"You · Quest member",initial:s.name[0].toUpperCase(),you:true},{name:"Taylor Kim",xp:120,tag:"New explorer",initial:"T"}].sort((a,b)=>b.xp-a.xp);
  $("leaderboard-list").innerHTML=rows.map((r,i)=>`<div class="leader-row ${r.you?"current":""}"><div class="leader-rank">${String(i+1).padStart(2,"0")}</div><div class="leader-person"><div class="leader-avatar">${r.initial}</div><div><b>${r.name}${r.you?" (you)":""}</b><small>${r.tag}</small></div></div><div class="leader-score">${r.xp} XP</div></div>`).join("");
 }
 function renderAchievements(s){
  $("achievement-grid").innerHTML=CQ_BADGES.map(b=>{const yes=s.unlocked.includes(b.id);return `<article class="achievement-card ${yes?"unlocked":"locked"}"><div class="achievement-icon">${b.icon}</div><h3>${b.name}</h3><p>${b.desc}</p><span class="achievement-state">${yes?"✓ UNLOCKED":"◌ LOCKED"}</span></article>`;}).join("");
 }
 document.addEventListener("DOMContentLoaded",()=>{
  CQProgress.touch();render();
  document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
  document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
  $("menu-toggle").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
  $("modal-close").addEventListener("click",()=>$("modal-backdrop").classList.remove("show"));
  $("modal-action").addEventListener("click",()=>$("modal-backdrop").classList.remove("show"));
  $("modal-backdrop").addEventListener("click",e=>{if(e.target===$("modal-backdrop"))$("modal-backdrop").classList.remove("show");});
  $("edit-name").addEventListener("click",()=>{const name=prompt("Choose your display name:",CQProgress.get().name);if(name!==null){CQProgress.updateName(name);render();toast("Profile name updated.");}});
  $("reset-progress").addEventListener("click",()=>{if(confirm("Reset all CodeQuest demo progress? This cannot be undone.")){CQProgress.reset();render();toast("Your demo progress has been reset.");}});
  $("theme-hint").addEventListener("click",()=>showModal("Quick tip","Your progress is saved in this browser using localStorage. Try a challenge, run your JavaScript and earn XP!","Got it"));
  $("mission-list").addEventListener("click",()=>{});
 });
 window.CQApp={navigate,toast,showModal,refresh:render};
})();