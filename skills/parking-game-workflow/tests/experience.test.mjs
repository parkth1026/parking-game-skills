import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { inspect, select } from '../scripts/experience.mjs';

const cli = resolve(dirname(fileURLToPath(import.meta.url)), '../scripts/experience.mjs');
const fence = String.fromCharCode(96).repeat(3);
const target = { direction:'test-direction', revision:'r001', experiment:null };
const revPath = 'directions/test-direction/revisions/r001.md';
const decisionPath = 'decisions/001-initial.md';
const hash = text => createHash('sha256').update(text.replaceAll('\r\n','\n')).digest('hex');
function doc(meta, text='') { return '# Fixture\n\n' + fence + 'json\n' + JSON.stringify(meta,null,2) + '\n' + fence + '\n\n' + text; }
async function put(root, path, value) { const p=join(root,'docs/experience',path); await mkdir(dirname(p),{recursive:true}); await writeFile(p,value); }
async function json(root, path, value) { await put(root,path,JSON.stringify(value,null,2)); }
async function seal(root, path) {
  const p=join(root,'docs/experience/archive.json'), data=JSON.parse(await readFile(p,'utf8'));
  data.files[path]=hash(await readFile(join(root,'docs/experience',path),'utf8'));
  await writeFile(p,JSON.stringify(data));
}
async function editMeta(root,path,change) {
  const p=join(root,'docs/experience',path), text=await readFile(p,'utf8');
  const match=text.match(/\x60{3}json\n([\s\S]*?)\n\x60{3}/);
  const meta=JSON.parse(match[1]); change(meta);
  await writeFile(p,text.replace(match[1],JSON.stringify(meta,null,2)));
}
async function fixture(t) {
  const root=await mkdtemp(join(tmpdir(),'raid-experience-test-'));
  t.after(async()=>{
    const rel=relative(tmpdir(),root);
    assert.ok(rel.startsWith('raid-experience-test-') && !rel.includes('..'));
    await rm(root,{recursive:true,force:true});
  });
  const revision={schema_version:1,kind:'revision',id:'r001',direction:'test-direction',predecessor:null,
    confirmation:'synthesis',validation:'not_tested',reason:'fixture',sources:['../README.md']};
  const decision={schema_version:1,kind:'decision',id:'001-initial',status:'selected',from:null,to:target,
    reason:'fixture',sources:['../directions/test-direction/revisions/r001.md']};
  const state={schema_version:1,...target,phase:'framing',focus:'A concrete question',decision:'001-initial',updated_at:'2026-11-28T01:00:00Z'};
  await put(root,'directions/test-direction/README.md','# Sources\n');
  await put(root,revPath,doc(revision,'## 一句话\n\nA felt goal.\n\n## 参考速记\n\nA reference relationship.\n'));
  await put(root,decisionPath,doc(decision));
  await json(root,'current.json',state); await json(root,'archive.json',{schema_version:1,files:{}});
  await seal(root,revPath); await seal(root,decisionPath);
  return root;
}
async function nextState(root) {
  const old=await inspect(root), state={...old.state,focus:'A different question',decision:'002-next',updated_at:'2026-11-28T02:00:00Z'};
  await put(root,'decisions/002-next.md',doc({schema_version:1,kind:'decision',id:'002-next',status:'selected',
    from:target,to:{experiment:null,revision:'r001',direction:'test-direction'},
    reason:'User selected next focus',sources:['../directions/test-direction/revisions/r001.md']}));
  await seal(root,'decisions/002-next.md');
  const path=join(root,'next.json'); await writeFile(path,JSON.stringify(state));
  return {old,state,path};
}

test('current and check read selected state from any cwd without modifying it',async t=>{
  const root=await fixture(t), before=await readFile(join(root,'docs/experience/current.json'),'utf8');
  for (const command of ['current','check']) {
    const result=spawnSync(process.execPath,[cli,command,'--root',root,'--json'],{cwd:tmpdir(),encoding:'utf8'});
    assert.equal(result.status,0,result.stderr);
    assert.equal(JSON.parse(result.stdout).summary,'A felt goal.');
  }
  assert.equal(await readFile(join(root,'docs/experience/current.json'),'utf8'),before);
  assert.equal((await inspect(root)).validation,'not_tested');
});
test('reject dangling current revision',async t=>{
  const root=await fixture(t), state=(await inspect(root)).state;
  await assert.rejects(()=>inspect(root,JSON.stringify({...state,revision:'r999'})),/不存在/);
});
test('reject identifier path traversal',async t=>{
  const root=await fixture(t), state=(await inspect(root)).state;
  await assert.rejects(()=>inspect(root,JSON.stringify({...state,direction:'../../outside'})),/非法标识/);
});
test('reject missing local source independently of seal',async t=>{
  const root=await fixture(t);
  await editMeta(root,revPath,m=>m.sources=['absent.md']); await seal(root,revPath);
  await assert.rejects(()=>inspect(root),/ENOENT/);
});
test('detect archived content edits',async t=>{
  const root=await fixture(t), p=join(root,'docs/experience',revPath);
  await writeFile(p,(await readFile(p,'utf8')).replace('A felt goal.','Another goal.'));
  await assert.rejects(()=>inspect(root),/归档缺失或内容已改变/);
});
test('archive hashes tolerate CRLF checkout',async t=>{
  const root=await fixture(t), p=join(root,'docs/experience',revPath);
  await writeFile(p,(await readFile(p,'utf8')).replaceAll('\n','\r\n'));
  assert.equal((await inspect(root)).summary,'A felt goal.');
});
test('reject missing predecessor',async t=>{
  const root=await fixture(t);
  await editMeta(root,revPath,m=>m.predecessor='r099'); await seal(root,revPath);
  await assert.rejects(()=>inspect(root),/前版不存在/);
});
test('reject cyclic version chain even with consistent seals',async t=>{
  const root=await fixture(t), old=await readFile(join(root,'docs/experience',revPath),'utf8');
  await put(root,'directions/test-direction/revisions/r002.md',old);
  await editMeta(root,'directions/test-direction/revisions/r002.md',m=>{m.id='r002';m.predecessor='r001';});
  await editMeta(root,revPath,m=>m.predecessor='r002');
  await seal(root,revPath); await seal(root,'directions/test-direction/revisions/r002.md');
  await assert.rejects(()=>inspect(root),/版本链循环/);
});
test('reject unsealed revision',async t=>{
  const root=await fixture(t), p='directions/test-direction/revisions/r002.md';
  await put(root,p,await readFile(join(root,'docs/experience',revPath),'utf8'));
  await editMeta(root,p,m=>{m.id='r002';m.predecessor='r001';});
  await assert.rejects(()=>inspect(root),/归档缺失或内容已改变/);
});
test('reject experiment bound to missing revision',async t=>{
  const root=await fixture(t);
  await put(root,'directions/test-direction/experiments/e001.md',doc({schema_version:1,kind:'experiment',id:'e001',
    direction:'test-direction',revision:'r999',status:'planned',result:'not_tested',reason:'fixture',sources:['../README.md']}));
  await assert.rejects(()=>inspect(root),/实验绑定版本不存在/);
});
test('planned experiment cannot claim a supported outcome',async t=>{
  const root=await fixture(t);
  await put(root,'directions/test-direction/experiments/e001.md',doc({schema_version:1,kind:'experiment',id:'e001',
    direction:'test-direction',revision:'r001',status:'planned',result:'supported',reason:'fixture',sources:['../README.md']}));
  await assert.rejects(()=>inspect(root),/计划实验不能声称/);
});
test('completed experiments must be sealed',async t=>{
  const root=await fixture(t);
  await put(root,'directions/test-direction/experiments/e001.md',doc({schema_version:1,kind:'experiment',id:'e001',
    direction:'test-direction',revision:'r001',status:'completed',result:'inconclusive',evidence:[],
    reason:'fixture',sources:['../README.md']}));
  await assert.rejects(()=>inspect(root),/归档缺失或内容已改变/);
});
test('select accepts semantic target equality and changes focus atomically',async t=>{
  const root=await fixture(t), {old,state,path}=await nextState(root);
  await select(root,path,old.token);
  assert.equal((await inspect(root)).state.focus,state.focus);
  assert.ok(!(await readdir(join(root,'docs/experience'))).some(p=>p.startsWith('.current')));
});
test('stale token preserves current and releases lock',async t=>{
  const root=await fixture(t), {old,path}=await nextState(root);
  await select(root,path,old.token);
  const before=await readFile(join(root,'docs/experience/current.json'),'utf8');
  await assert.rejects(()=>select(root,path,old.token),/当前指针已变化/);
  assert.equal(await readFile(join(root,'docs/experience/current.json'),'utf8'),before);
  assert.ok(!(await readdir(join(root,'docs/experience'))).includes('.current.lock'));
});
test('decision from mismatch prevents select',async t=>{
  const root=await fixture(t), {old,path}=await nextState(root);
  await editMeta(root,'decisions/002-next.md',m=>m.from=null); await seal(root,'decisions/002-next.md');
  await assert.rejects(()=>select(root,path,old.token),/from不匹配/);
  assert.equal((await inspect(root)).token,old.token);
});
test('candidate decision cannot become current',async t=>{
  const root=await fixture(t), {old,path}=await nextState(root);
  await editMeta(root,'decisions/002-next.md',m=>m.status='candidate'); await seal(root,'decisions/002-next.md');
  await assert.rejects(()=>select(root,path,old.token),/current与选择决议不一致/);
  assert.equal((await inspect(root)).token,old.token);
});
test('simultaneous switches allow only one writer',async t=>{
  const root=await fixture(t), {old,path}=await nextState(root);
  const results=await Promise.allSettled([select(root,path,old.token),select(root,path,old.token)]);
  assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
  assert.equal(results.filter(r=>r.status==='rejected').length,1);
  assert.equal((await inspect(root)).state.decision,'002-next');
});
test('CLI fails closed on malformed pointer',async t=>{
  const root=await fixture(t);
  await put(root,'current.json','{broken');
  const result=spawnSync(process.execPath,[cli,'check','--root',root],{encoding:'utf8'});
  assert.equal(result.status,1); assert.match(result.stderr,/FAIL/);
});
for (const [result,evidence,message] of [['supported',[],/明确实验结论须有证据/],['not_tested',[],/结束实验须声明结论/]]) {
  test('completed experiment refuses invalid result/evidence: '+result,async t=>{
    const root=await fixture(t);
    await put(root,'directions/test-direction/experiments/e001.md',doc({schema_version:1,kind:'experiment',id:'e001',
      direction:'test-direction',revision:'r001',status:'completed',result,evidence,reason:'fixture',sources:['../README.md']}));
    await assert.rejects(()=>inspect(root),message);
  });
}
