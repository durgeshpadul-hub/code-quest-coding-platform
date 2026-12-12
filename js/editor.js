(() => {
 const $=id=>document.getElementById(id);
 let current=null,lastRun=false;
 function open(challenge){
  current=challenge;lastRun=false;
  $("editor-title").textContent=challenge.title;$("editor-subtitle").textContent=`${challenge.topic} · Earn ${challenge.xp} XP by solving this challenge.`;
  $("editor-reward").textContent=`+${challenge.xp} XP`;$("editor-difficulty").textContent=challenge.level.toUpperCase();
  $("editor-difficulty").className=`difficulty ${challenge.level.toLowerCase()==="beginner"?"easy":challenge.level.toLowerCase()==="intermediate"?"medium":"hard"}`;
  $("editor-description").innerHTML=challenge.description;$("editor-example").textContent=challenge.example;$("editor-hint").textContent=challenge.hint;
  $("code-input").value=challenge.starter;$("console-output").innerHTML='<span class="console-placeholder">Your output will appear here...</span>';
  $("console-status").textContent="Waiting for execution";$("editor-feedback").textContent="Run your code and check the result.";
  updateLines();window.CQApp.navigate("editor");
 }
 function updateLines(){const count=$("code-input").value.split("\n").length;$("line-numbers").innerHTML=Array.from({length:Math.max(8,count)},(_,i)=>i+1).join("<br>");}
 function safeText(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 function run(){
  if(!current)return;
  const source=$("code-input").value;
  $("console-output").textContent="Running…";$("console-status").textContent="Executing";
  const test=current.test;
  const html=`<!doctype html><html><body><script>
  const send=(type,value)=>parent.postMessage({source:"codequest-sandbox",type,value},"*");
  const original={log:console.log,error:console.error,warn:console.warn,info:console.info};
  ["log","error","warn","info"].forEach(k=>console[k]=(...args)=>send(k,args.map(v=>{try{return typeof v==="object"?JSON.stringify(v):String(v)}catch(e){return String(v)}}).join(" ")));
  window.onerror=(m)=>{send("error",m);};
  try {
    ${source}
    const passed = (function(){ try { return !!(${test}); } catch(e) { return false; } })();
    send("result",passed);
  } catch(error) { send("error",error.name+": "+error.message); send("result",false); }
  <\/script></body></html>`;
  const frame=document.createElement("iframe");frame.sandbox="allow-scripts";frame.style.display="none";document.body.appendChild(frame);
  let finished=false;
  const cleanup=()=>{window.removeEventListener("message",listener);frame.remove();};
  const timer=setTimeout(()=>{if(!finished){finished=true;$("console-output").innerHTML='<span class="console-error">Execution timed out. Check your code for an infinite loop.</span>';$("console-status").textContent="Timed out";lastRun=false;cleanup();}},2500);
  function listener(event){
   if(event.source!==frame.contentWindow||event.data?.source!=="codequest-sandbox")return;
   const {type,value}=event.data;
   if(type==="log"||type==="info"||type==="warn"||type==="error"){
    const line=document.createElement("div");line.textContent=value;line.className=type==="error"?"console-error":"";$("console-output").appendChild(line);
   }
   if(type==="result"&&!finished){
    finished=true;clearTimeout(timer);lastRun=!!value;
    if(lastRun){const line=document.createElement("div");line.className="console-success";line.textContent="✓ Challenge tests passed!";$("console-output").appendChild(line);$("console-status").textContent="Tests passed";$("editor-feedback").textContent="Great work! Your solution passed the challenge tests.";}
    else{$("console-status").textContent="Tests not passed";$("editor-feedback").textContent="Output ran, but the challenge tests did not pass yet.";}
    cleanup();
   }
  }
  window.addEventListener("message",listener);frame.srcdoc=html;
 }
 function complete(){
  if(!current)return;
  if(!lastRun){window.CQApp.toast("Run your code and pass the tests before completing this challenge.");return;}
  const fresh=CQProgress.solve(current.id,current.xp);
  if(fresh){window.CQApp.showModal("Quest completed!",`You earned ${current.xp} XP for solving ${current.title}. Keep the momentum going!`,"Back to arena");window.CQApp.refresh();}else{window.CQApp.toast("You've already completed this challenge.");}
 }
 document.addEventListener("DOMContentLoaded",()=>{
  $("code-input").addEventListener("input",updateLines);
  $("code-input").addEventListener("keydown",e=>{if(e.key==="Tab"){e.preventDefault();const s=e.target.selectionStart,end=e.target.selectionEnd;e.target.setRangeText("  ",s,end,"end");updateLines();}});
  $("run-code").addEventListener("click",run);
  $("complete-challenge").addEventListener("click",complete);
  $("reset-code").addEventListener("click",()=>{if(current){$("code-input").value=current.starter;updateLines();lastRun=false;window.CQApp.toast("Starter code restored.");}});
  $("clear-output").addEventListener("click",()=>{$("console-output").innerHTML='<span class="console-placeholder">Console cleared.</span>';$("console-status").textContent="Cleared";});
 });
 window.CQEditor={open};
})();