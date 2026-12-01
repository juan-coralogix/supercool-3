(function(root){
  const contractions={"i'm":"i am","you're":"you are","he's":"he is","she's":"she is","it's":"it is","we're":"we are","they're":"they are","there's":"there is","isn't":"is not","aren't":"are not","don't":"do not","doesn't":"does not","can't":"cannot","mustn't":"must not","wouldn't":"would not"};
  function normalize(value){
    return String(value??'').toLowerCase().replace(/[’‘`]/g,"'")
      .replace(/\b[a-z]+'[a-z]+\b/g,word=>contractions[word]||word)
      .replace(/[.,!?;:“”"]/g,'').replace(/\s+/g,' ').trim();
  }
  function grade(question,value){
    const normalized=normalize(value);
    return {status:!normalized?'empty':question.answers.some(answer=>normalize(answer)===normalized)?'correct':'incorrect',solution:question.answers[0],explanation:question.why||''};
  }
  function summarize(questions,state){
    let correct=0,answered=0;
    for(const q of questions){const s=state[q.id];if(s?.checked){const g=grade(q,s.value);if(g.status!=='empty')answered++;if(g.status==='correct')correct++;}}
    return {correct,total:questions.length,answered};
  }
  const api={normalize,grade,summarize};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.PracticeCore=api;
})(typeof globalThis==='undefined'?this:globalThis);
