(() => {
 let index=0,selected=null,locked=false,sessionCorrect=0;
 const $=id=>document.getElementById(id);
 function start(){index=0;selected=null;locked=false;sessionCorrect=0;render();}
 function render(){
  const q=CQ_QUIZ[index],pct=(index/CQ_QUIZ.length)*100;
  $("quiz-count").textContent=`QUESTION ${Math.min(index+1,CQ_QUIZ.length)} / ${CQ_QUIZ.length}`;$("quiz-progress").style.width=pct+"%";
  if(!q){$("quiz-content").innerHTML=`<div class="quiz-question">Quest complete! ✦</div><p class="muted">You answered ${sessionCorrect} out of ${CQ_QUIZ.length} correctly and earned ${sessionCorrect*5} XP.</p><button class="primary-button quiz-next" id="quiz-restart">Play again →</button>`;$("quiz-restart").addEventListener("click",start);$("quiz-count").textContent="COMPLETED";$("quiz-progress").style.width="100%";return;}
  $("quiz-content").innerHTML=`<h2 class="quiz-question">${q.q}</h2><div class="quiz-options">${q.options.map((o,i)=>`<button class="quiz-option" data-option="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span>${o}</button>`).join("")}</div><div class="quiz-feedback" id="quiz-feedback">Choose the best answer to continue.</div><button class="primary-button quiz-next" id="quiz-next" disabled style="opacity:.45">Next question →</button>`;
  $("quiz-content").querySelectorAll("[data-option]").forEach(btn=>btn.addEventListener("click",()=>answer(Number(btn.dataset.option))));
  $("quiz-next").addEventListener("click",()=>{index++;selected=null;locked=false;render();});
 }
 function answer(choice){
  if(locked)return;locked=true;selected=choice;const q=CQ_QUIZ[index],correct=choice===q.answer;
  if(correct){sessionCorrect++;if(CQProgress.addCorrect("quiz-"+index)){} }
  $("quiz-content").querySelectorAll("[data-option]").forEach(btn=>{const n=Number(btn.dataset.option);if(n===q.answer)btn.classList.add("correct");else if(n===choice)btn.classList.add("wrong");btn.disabled=true;});
  $("quiz-feedback").textContent=(correct?"Correct! +5 XP. ":"Not quite. ")+q.why;
  $("quiz-feedback").style.color=correct?"#63dbb5":"#ff9caf";
  const next=$("quiz-next");next.disabled=false;next.style.opacity="1";next.textContent=index===CQ_QUIZ.length-1?"See results →":"Next question →";
  window.CQApp.refresh();
 }
 document.addEventListener("DOMContentLoaded",start);
 window.CQQuiz={start};
})();