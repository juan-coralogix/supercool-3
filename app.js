(function(){
  'use strict';
  const unit=window.UNIT,core=window.PracticeCore;
  const questions=unit.sections.flatMap(s=>s.items),byId=new Map(questions.map(q=>[q.id,q]));
  const storageKey=`supercool3-unit-${unit.number}-v1`;
  let state={},writing='';
  const saveStatus=document.getElementById('save-status');
  try{
    const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
    if(saved&&typeof saved==='object'){
      if(saved.answers&&typeof saved.answers==='object')for(const q of questions){
        const value=saved.answers[q.id];
        if(value&&typeof value.value==='string')state[q.id]={value:value.value,checked:value.checked===true};
      }
      if(typeof saved.writing==='string')writing=saved.writing;
    }
  }catch{/* La práctica también funciona cuando no hay almacenamiento disponible. */}
  function save(){
    try{localStorage.setItem(storageKey,JSON.stringify({answers:state,writing}));saveStatus.textContent='Progreso guardado en este navegador.';}
    catch{saveStatus.textContent='Tus respuestas se conservan mientras esta página siga abierta. El navegador no permite guardarlas para después.';}
  }
  function updateScore(){
    const score=core.summarize(questions,state);
    document.getElementById('score-value').textContent=`${score.correct} / ${score.total}`;
    const meter=document.getElementById('score-meter');
    meter.setAttribute('aria-valuenow',score.correct);
    meter.setAttribute('aria-valuetext',`${score.correct} de ${score.total} respuestas correctas`);
    document.getElementById('score-fill').style.width=`${100*score.correct/score.total}%`;
    document.getElementById('completion').style.display=score.correct===score.total?'block':'none';
  }
  function renderQuestion(q){
    const el=document.getElementById(q.id),feedback=document.getElementById(`${q.id}-feedback`),s=state[q.id];
    el.classList.remove('correct','incorrect','empty');
    for(const control of el.querySelectorAll('input'))control.removeAttribute('aria-invalid');
    feedback.textContent='';
    if(!s?.checked)return;
    const g=core.grade(q,s.value);el.classList.add(g.status);
    if(g.status==='correct')feedback.textContent='✓ ¡Bien!';
    if(g.status==='empty')feedback.textContent='Falta responder. Completá y volvé a tocar CHECK.';
    if(g.status==='incorrect'){
      feedback.textContent=`Revisá: ${g.solution} — ${g.explanation} Podés cambiar tu respuesta y volver a corregir.`;
      for(const control of el.querySelectorAll('input'))control.setAttribute('aria-invalid','true');
    }
  }
  function sectionResult(si){
    const section=unit.sections[si],out=document.getElementById(`result-${si}`);
    if(!section.items.some(q=>state[q.id]?.checked)){out.textContent='';return;}
    let correct=0,empty=0;
    for(const q of section.items){const s=state[q.id];if(!s?.checked||!core.normalize(s.value)){empty++;continue;}if(core.grade(q,s.value).status==='correct')correct++;}
    out.textContent=correct===section.items.length?`¡Bloque completo! ${correct} / ${section.items.length} correctas.`:`${correct} / ${section.items.length} correctas.${empty?` Faltan ${empty} por responder o corregir.`:''} Revisá las indicaciones y probá otra vez.`;
  }
  function resetSection(si){
    const section=unit.sections[si];
    for(const q of section.items){
      delete state[q.id];
      for(const control of document.getElementById(q.id).querySelectorAll('input')){if(control.type==='radio')control.checked=false;else control.value='';}
      renderQuestion(q);
    }
    sectionResult(si);updateScore();save();
    document.getElementById(section.items[0].id).querySelector('input').focus({preventScroll:true});
  }
  for(const q of questions){
    const el=document.getElementById(q.id),s=state[q.id];
    if(s)for(const control of el.querySelectorAll('input')){if(control.type==='radio')control.checked=control.value===s.value;else control.value=s.value;}
    renderQuestion(q);
  }
  document.querySelectorAll('[data-section]').forEach(sectionEl=>{
    const si=Number(sectionEl.dataset.section),section=unit.sections[si];
    sectionEl.addEventListener('input',event=>{
      const input=event.target;if(!(input instanceof HTMLInputElement))return;
      const id=input.dataset.q;if(!byId.has(id))return;
      state[id]={value:input.value,checked:false};renderQuestion(byId.get(id));
      document.getElementById(`result-${si}`).textContent='';updateScore();save();
    });
    sectionEl.querySelector('[data-check]').addEventListener('click',()=>{
      for(const q of section.items){state[q.id]={value:state[q.id]?.value||'',checked:true};renderQuestion(q);}
      sectionResult(si);updateScore();save();
    });
    sectionEl.querySelector('[data-retry]').addEventListener('click',()=>resetSection(si));
    sectionEl.addEventListener('keydown',event=>{if(event.key==='Enter'&&event.target.matches('input.answer')){event.preventDefault();sectionEl.querySelector('[data-check]').click();}});
    sectionResult(si);
  });
  const writingEl=document.getElementById('writing-answer');writingEl.value=writing;
  writingEl.addEventListener('input',()=>{writing=writingEl.value;save();});
  const dialog=document.getElementById('reset-dialog');
  document.getElementById('reset-unit').addEventListener('click',()=>dialog.showModal());
  dialog.addEventListener('close',()=>{
    if(dialog.returnValue!=='reset')return;
    state={};writing='';writingEl.value='';
    for(const q of questions){for(const control of document.getElementById(q.id).querySelectorAll('input')){if(control.type==='radio')control.checked=false;else control.value='';}renderQuestion(q);}
    unit.sections.forEach((_,si)=>sectionResult(si));updateScore();save();
    document.getElementById('score-meter').scrollIntoView({block:'center'});
  });
  updateScore();save();
})();
