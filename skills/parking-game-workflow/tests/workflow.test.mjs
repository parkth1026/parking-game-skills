import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,mkdir,writeFile,readFile} from 'node:fs/promises';
import {join,resolve,dirname,relative} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {catalog,validateKit,status,route} from '../scripts/workflow.mjs';
const cli=resolve(dirname(fileURLToPath(import.meta.url)),'../scripts/workflow.mjs');
async function blank(t){
  const root=await mkdtemp(join(tmpdir(),'parking-game-kit-test-'));
  t.after(async()=>{
    assert.ok(relative(tmpdir(),root).startsWith('parking-game-kit-test-'));
    await rm(root,{recursive:true,force:true});
  });
  return root;
}
test('shared library contains eight complete routes and nine linked skills',async()=>{
  assert.deepEqual(await validateKit(),{skills:9,routes:8});
});
test('new project status does not invent an experience or create files',async t=>{
  const root=await blank(t);
  assert.equal((await status(root)).configured,false);
  const result=spawnSync(process.execPath,[cli,'status','--project',root,'--json'],{cwd:tmpdir(),encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  assert.equal(JSON.parse(result.stdout).configured,false);
  await assert.rejects(()=>readFile(join(root,'docs/experience/current.json')),{code:'ENOENT'});
});
for(const stage of ['experience','research','map','design','prototype','implement','verify','retro']){
  test('explicit route resolves portable skill and handoff: '+stage,async t=>{
    const root=await blank(t),r=await route(stage,root);
    assert.equal(r.stage,stage);assert.equal(r.binding,null);assert.ok(r.handoff.includes('authorization'));
    assert.equal(await readFile(r.skillPath,'utf8').then(s=>s.includes('name: '+r.skill)),true);
    assert.equal(r.projectRoot.toLowerCase(),root.toLowerCase());
  });
}
test('unknown stage fails rather than silently selecting a method',async t=>{
  const root=await blank(t);
  await assert.rejects(()=>route('nonsense',root),/未知路由/);
});
test('damaged project archive is not treated as an unconfigured project',async t=>{
  const root=await blank(t);
  await mkdir(join(root,'docs/experience'),{recursive:true});
  await writeFile(join(root,'docs/experience/current.json'),'{broken');
  await assert.rejects(()=>status(root));
});
test('missing CLI project argument fails',()=>{
  const r=spawnSync(process.execPath,[cli,'status','--project'],{encoding:'utf8'});
  assert.equal(r.status,1);assert.match(r.stderr,/needs a path/);
});
test('check does not certify an unconfigured project',async t=>{
  const root=await blank(t);
  const r=spawnSync(process.execPath,[cli,'check','--project',root],{encoding:'utf8'});
  assert.equal(r.status,1);assert.match(r.stderr,/尚未接入/);
});
test('catalogue stages are unique',async()=>{
  const routes=await catalog();
  assert.equal(new Set(routes.map(r=>r.stage)).size,routes.length);
});
