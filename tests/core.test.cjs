const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const enginePath=path.join(__dirname,'../core.cjs');
const core=fs.existsSync(enginePath)?require(enginePath):{};
test('acepta una oración equivalente con contracción y apóstrofe curvo',()=>{
  assert.equal(typeof core.grade,'function','Falta implementar la corrección');
  assert.equal(core.grade({answers:['She is not going to swim.']},'  SHE isn’t going to swim!  ').status,'correct');
});
test('no acepta errores de concordancia ni cambia la forma del verbo',()=>{
  assert.equal(typeof core.grade,'function','Falta implementar la corrección');
  const q={answers:['She is reading.']};
  assert.equal(core.grade(q,'She are reading').status,'incorrect');
  assert.equal(core.grade(q,'She is read').status,'incorrect');
});
test('distingue vacíos, respuestas válidas alternativas y errores',()=>{
  assert.equal(typeof core.grade,'function','Falta implementar la corrección');
  const q={answers:['They are not going to play.','They are going to not play.']};
  assert.equal(core.grade(q,'   ').status,'empty');
  assert.equal(core.grade(q,"They aren't going to play").status,'correct');
  assert.equal(core.grade(q,"They isn't going to play").status,'incorrect');
});
test('recalcula XP sin duplicar puntos al corregir otra vez',()=>{
  assert.equal(typeof core.summarize,'function','Falta implementar el puntaje');
  const qs=[{id:'a',answers:['many']},{id:'b',answers:['much']}];
  const state={a:{value:'many',checked:true},b:{value:'many',checked:true}};
  assert.deepEqual(core.summarize(qs,state),{correct:1,total:2,answered:2});
  assert.deepEqual(core.summarize(qs,state),{correct:1,total:2,answered:2});
  state.a={value:'much',checked:false};
  assert.deepEqual(core.summarize(qs,state),{correct:0,total:2,answered:1});
});
