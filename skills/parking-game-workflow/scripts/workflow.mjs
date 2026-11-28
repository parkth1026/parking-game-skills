#!/usr/bin/env node
import {readFile,access,realpath} from 'node:fs/promises';
import {dirname,resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {inspect} from './experience.mjs';
const home=resolve(dirname(fileURLToPath(import.meta.url)),'..');
export async function catalog(){
  const value=JSON.parse(await readFile(join(home,'catalog.json'),'utf8'));
  if(value.schema_version!==1||!Array.isArray(value.routes))throw new Error('Invalid route catalogue');
  return value.routes;
}
export async function validateKit(){
  const routes=await catalog(), keys=new Set();
  const entryText=await readFile(join(home,'SKILL.md'),'utf8');
  const files=[join(home,'SKILL.md'),...routes.map(r=>join(home,'..',r.skill,'SKILL.md'))];
  for(const route of routes){
    if(!/^[a-z]+$/.test(route.stage)||!/^[a-z0-9-]+$/.test(route.skill)||keys.has(route.stage))throw new Error('Invalid or duplicate route');
    if(!entryText.includes('../'+route.skill+'/SKILL.md'))throw new Error('Entry table missing route: '+route.skill);
    keys.add(route.stage);
  }
  for(const file of files){
    const text=await readFile(file,'utf8');
    if(!/^---\r?\nname: [a-z0-9-]+\r?\ndescription: .+\r?\n---/m.test(text)||text.includes('[TODO'))throw new Error('Incomplete skill: '+file);
    for(const match of text.matchAll(/\]\(([^)]+)\)/g)){
      if(/^(https?:\/\/|#)/.test(match[1]))continue;
      await access(resolve(dirname(file),match[1].split('#')[0]));
    }
  }
  return {skills:files.length,routes:routes.length};
}
export async function status(project){
  const projectRoot=await realpath(resolve(project));
  try{await access(join(projectRoot,'docs/experience'));}catch(e){
    if(e.code!=='ENOENT')throw e;
    return {projectRoot,configured:false,next:'按references/project-contract.md接入；纯工程任务可直接推进，不虚构体验方向'};
  }
  return {projectRoot,configured:true,experience:await inspect(projectRoot)};
}
export async function route(stage,project){
  const entry=(await catalog()).find(r=>r.stage===stage);
  if(!entry)throw new Error('未知路由: '+stage);
  const context=await status(project);
  return {...entry,skillPath:join(home,'..',entry.skill,'SKILL.md'),projectRoot:context.projectRoot,
    binding:context.configured?{...context.experience.state,token:context.experience.token}:null,
    handoff:['userTask','authorization','projectRoot','binding','question','artifacts','evidence','unresolved','next']};
}
async function main(){
  const args=process.argv.slice(2),command=args.shift();
  let project=process.cwd(),stage,json=false;
  while(args.length){
    const arg=args.shift();
    if(arg==='--project'){project=args.shift();if(!project)throw new Error('--project needs a path');}
    else if(arg==='--json')json=true;
    else if(!arg.startsWith('-')&&!stage)stage=arg;
    else throw new Error('未知参数: '+arg);
  }
  if(!['status','check','route'].includes(command))throw new Error('用法: workflow.mjs status|check [--project ROOT] [--json]；route STAGE --project ROOT');
  let result;
  if(command==='route')result=await route(stage,project);
  else{
    if(stage)throw new Error('此命令不接受阶段参数');
    result=await status(project);
    if(command==='check'){
      result.kit=await validateKit();
      if(!result.configured)throw new Error('技能体系完整，但项目体验档案尚未接入');
    }
  }
  if(json||command==='route')console.log(JSON.stringify(result,null,2));
  else if(command==='check')console.log('PASS：'+result.kit.skills+'个技能、'+result.kit.routes+'条显式路由与项目档案一致。');
  else if(!result.configured)console.log('项目尚未接入：'+result.projectRoot+'\n'+result.next);
  else{
    const x=result.experience;
    console.log('项目：'+result.projectRoot+'\n当前：'+x.state.direction+' / '+x.state.revision+'\n目标感受：'+x.summary+
      '\n本轮问题：'+x.state.focus+'\n阶段：'+x.state.phase+'\n实验：'+(x.state.experiment??'未启动')+
      '\n确认：'+x.confirmation+'；验证：'+x.validation+'\n读取令牌：'+x.token);
  }
}
if(process.argv[1]&&await realpath(process.argv[1])===fileURLToPath(import.meta.url)){
  main().catch(error=>{console.error('FAIL：'+error.message);process.exitCode=1;});
}
