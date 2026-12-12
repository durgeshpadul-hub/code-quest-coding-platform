(() => {
 const KEY="codequest_progress_v1";
 const fresh=()=>({name:"Developer",xp:0,solved:[],correctAnswers:0,answered:[],streak:0,lastActive:null,unlocked:[],missionDone:[]});
 let state;
 try { state={...fresh(),...JSON.parse(localStorage.getItem(KEY)||"{}")}; } catch { state=fresh(); }
 const today=()=>new Date().toISOString().slice(0,10);
 function save(){localStorage.setItem(KEY,JSON.stringify(state));}
 function touch(){const t=today();if(state.lastActive!==t){if(state.lastActive){const diff=(new Date(t)-new Date(state.lastActive))/86400000;state.streak=diff===1?state.streak+1:1;}else state.streak=1;state.lastActive=t;save();}}
 function addXP(n){state.xp+=n;save();touch();return state.xp;}
 function solve(id,xp){if(state.solved.includes(id))return false;state.solved.push(id);state.missionDone=[...new Set([...state.missionDone,today()])];addXP(xp);save();return true;}
 function addCorrect(id){if(!state.answered.includes(id)){state.answered.push(id);state.correctAnswers++;state.missionDone=[...new Set([...state.missionDone,today()])];addXP(5);save();return true;}return false;}
 function unlockBadges(){const newly=[];CQ_BADGES.forEach(b=>{if(!state.unlocked.includes(b.id)&&b.test(state)){state.unlocked.push(b.id);newly.push(b);}});if(newly.length)save();return newly;}
 function level(){return Math.floor(state.xp/100)+1;}
 function levelProgress(){return state.xp%100;}
 function updateName(name){state.name=name.trim().slice(0,24)||"Developer";save();}
 function reset(){state=fresh();save();}
 window.CQProgress={get:()=>state,save,addXP,solve,addCorrect,unlockBadges,level,levelProgress,updateName,reset,touch};
})();