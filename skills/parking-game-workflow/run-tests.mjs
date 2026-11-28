import {spawnSync} from 'node:child_process';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=dirname(fileURLToPath(import.meta.url));
const r=spawnSync(process.execPath,['--test',join(root,'tests/experience.test.mjs'),join(root,'tests/workflow.test.mjs')],{cwd:root,stdio:'inherit'});
if(r.error)throw r.error;process.exitCode=r.status??1;
