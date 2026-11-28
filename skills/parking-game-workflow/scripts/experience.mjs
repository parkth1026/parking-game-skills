#!/usr/bin/env node
import { readFile, writeFile, readdir, open, rename, unlink, realpath } from 'node:fs/promises';
import { resolve, relative, dirname, join, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash, randomUUID } from 'node:crypto';

const defaultRoot = process.cwd();
const digest = value => createHash('sha256').update(value).digest('hex');
const same = (a, b) => a && b && ['direction','revision','experiment'].every(key => a[key] === b[key]);
const target = s => ({ direction: s.direction, revision: s.revision, experiment: s.experiment });
function assert(ok, message) { if (!ok) throw new Error(message); }
function id(value, label) {
  assert(typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value), '非法标识: ' + label);
}
async function local(root, from, ref) {
  assert(typeof ref === 'string' && ref.length > 0 && !isAbsolute(ref) && !ref.includes('\\'), '非法相对路径: ' + ref);
  const path = resolve(from, ref.split('#')[0]);
  const within = p => { const r = relative(root, p); return r !== '..' && !r.startsWith('..' + (process.platform === 'win32' ? '\\' : '/')) && !isAbsolute(r); };
  assert(within(path) && within(await realpath(path)), '路径越界: ' + ref);
  return path;
}
async function record(root, path, kind) {
  const text = await readFile(path, 'utf8');
  const found = text.match(/^# .+\r?\n\r?\n\x60{3}json\r?\n([\s\S]*?)\r?\n\x60{3}\r?\n/);
  assert(found, '记录缺少首个JSON元数据块: ' + path);
  const meta = JSON.parse(found[1]);
  assert(meta.schema_version === 1 && meta.kind === kind, '记录类型或schema错误: ' + path);
  assert(typeof meta.reason === 'string' && meta.reason.trim(), '记录缺少原因: ' + path);
  assert(Array.isArray(meta.sources) && meta.sources.length > 0, '记录缺少来源: ' + path);
  for (const ref of meta.sources) {
    if (/^https?:\/\//.test(ref)) continue;
    await local(root, dirname(path), ref);
  }
  for (const match of text.matchAll(/\]\(([^)]+)\)/g)) {
    if (/^(https?:\/\/|#)/.test(match[1])) continue;
    await local(root, dirname(path), match[1]);
  }
  return { meta, text, path };
}
function section(text, heading) {
  return text.replaceAll('\r\n','\n').split('## ' + heading + '\n')[1]?.split(/\n## /)[0].trim().replace(/\*\*/g, '') || '';
}
export async function inspect(root = defaultRoot, pointer) {
  root = resolve(root);
  const home = join(root, 'docs/experience');
  const raw = pointer ?? await readFile(join(home, 'current.json'), 'utf8');
  const state = JSON.parse(raw);
  assert(state.schema_version === 1, 'current schema错误');
  id(state.direction, 'direction'); id(state.revision, 'revision'); id(state.decision, 'decision');
  assert(/^r\d{3,}$/.test(state.revision), '版本必须为r编号');
  assert(state.experiment === null || /^e\d{3,}$/.test(state.experiment), '实验必须为e编号或null');
  assert(['framing', 'prototype', 'playtest', 'review', 'implementation'].includes(state.phase), '未知探索阶段');
  assert(typeof state.focus === 'string' && state.focus.trim(), '缺少本轮问题');
  assert(typeof state.updated_at === 'string' && !Number.isNaN(Date.parse(state.updated_at)), '缺少有效更新时间');
  const directions = new Map(), revisions = new Map(), experiments = new Map(), decisions = new Map(), records = [];
  for (const dir of await readdir(join(home, 'directions'), { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    id(dir.name, 'direction目录');
    const folder = join(home, 'directions', dir.name);
    await local(root, folder, 'README.md'); directions.set(dir.name, folder);
    for (const [sub, kind, map] of [['revisions','revision',revisions], ['experiments','experiment',experiments]]) {
      let entries;
      try { entries = await readdir(join(folder, sub)); } catch (e) { if (e.code === 'ENOENT') continue; throw e; }
      for (const name of entries.filter(n => n.endsWith('.md'))) {
        const item = await record(root, join(folder, sub, name), kind);
        assert(item.meta.direction === dir.name && name === item.meta.id + '.md', '记录身份与路径不一致');
        assert((kind === 'revision' ? /^r\d{3,}$/ : /^e\d{3,}$/).test(item.meta.id), '记录编号错误');
        assert(!map.has(dir.name + '/' + item.meta.id), '重复记录身份');
        map.set(dir.name + '/' + item.meta.id, item); records.push(item);
      }
    }
  }
  for (const name of (await readdir(join(home, 'decisions'))).filter(n => n.endsWith('.md'))) {
    const item = await record(root, join(home, 'decisions', name), 'decision');
    id(item.meta.id, 'decision.id');
    assert(name === item.meta.id + '.md' && !decisions.has(item.meta.id), '决议身份错误');
    assert(['selected', 'candidate'].includes(item.meta.status), '决议状态错误');
    decisions.set(item.meta.id, item); records.push(item);
  }
  for (const [key, item] of revisions) {
    assert(['proposed','synthesis','confirmed'].includes(item.meta.confirmation), '体验确认状态错误: ' + key);
    assert(['not_tested','partial','supported','refuted'].includes(item.meta.validation), '体验验证状态错误: ' + key);
    assert(section(item.text, '一句话') && section(item.text, '参考速记'), '体验缺少一句话或参考速记: ' + key);
    const visited = new Set([key]);
    let parent = item.meta.predecessor;
    while (parent !== null) {
      const pk = item.meta.direction + '/' + parent;
      assert(revisions.has(pk), '前版不存在: ' + pk);
      assert(!visited.has(pk), '版本链循环: ' + pk);
      visited.add(pk); parent = revisions.get(pk).meta.predecessor;
    }
  }
  for (const [key, item] of experiments) {
    assert(revisions.has(item.meta.direction + '/' + item.meta.revision), '实验绑定版本不存在: ' + key);
    assert(['planned','running','completed','abandoned'].includes(item.meta.status), '实验执行状态错误');
    assert(['not_tested','inconclusive','supported','refuted'].includes(item.meta.result), '实验结论错误');
    assert(item.meta.status !== 'planned' || item.meta.result === 'not_tested', '计划实验不能声称已有结论');
    assert(!['running','completed'].includes(item.meta.status) || Array.isArray(item.meta.evidence), '实际实验须声明证据列表');
    assert(!['supported','refuted'].includes(item.meta.result) || item.meta.evidence?.length > 0, '明确实验结论须有证据');
    assert(item.meta.status !== 'completed' || item.meta.result !== 'not_tested', '结束实验须声明结论或证据不足');
    for (const ref of item.meta.evidence ?? []) if (!/^https?:\/\//.test(ref)) await local(root, dirname(item.path), ref);
  }
  function validateTarget(value) {
    assert(value && directions.has(value.direction), '目标方向不存在');
    assert(revisions.has(value.direction + '/' + value.revision), '目标体验版本不存在');
    if (value.experiment !== null) {
      const exp = experiments.get(value.direction + '/' + value.experiment);
      assert(exp && exp.meta.revision === value.revision, '目标实验不存在或版本不匹配');
    }
  }
  for (const item of decisions.values()) {
    validateTarget(item.meta.to);
    if (item.meta.from !== null) validateTarget(item.meta.from);
    assert(item.meta.from !== undefined, '决议缺少from');
  }
  validateTarget(target(state));
  const selected = decisions.get(state.decision);
  assert(selected && selected.meta.status === 'selected' && same(selected.meta.to, target(state)), 'current与选择决议不一致');
  const seals = JSON.parse(await readFile(join(home, 'archive.json'), 'utf8'));
  assert(seals.schema_version === 1 && seals.files && typeof seals.files === 'object', '归档清单错误');
  const archived = records.filter(item => item.meta.kind !== 'experiment' || ['completed','abandoned'].includes(item.meta.status));
  for (const item of archived) {
    const key = relative(home, item.path).replaceAll('\\', '/');
    assert(seals.files[key] === digest((await readFile(item.path, 'utf8')).replaceAll('\r\n','\n')), '归档缺失或内容已改变: ' + key);
  }
  for (const [key, hash] of Object.entries(seals.files)) {
    assert(/^[a-f0-9]{64}$/.test(hash), '非法归档摘要');
    const path = await local(root, home, key);
    assert(archived.some(item => item.path === path), '归档清单含未知或未结束记录: ' + key);
  }
  const revision = revisions.get(state.direction + '/' + state.revision);
  const experiment = state.experiment === null ? null : experiments.get(state.direction + '/' + state.experiment);
  return { state, token: digest(raw), summary: section(revision.text, '一句话'), references: section(revision.text, '参考速记'),
    confirmation: revision.meta.confirmation, validation: revision.meta.validation,
    experimentStatus: experiment?.meta.status ?? 'none', experimentResult: experiment?.meta.result ?? 'not_tested',
    revisionPath: relative(root, revision.path).replaceAll('\\','/'), records: records.length };
}
export async function select(root, nextPath, expected) {
  root = resolve(root);
  const home = join(root, 'docs/experience'), lock = join(home, '.current.lock');
  let handle;
  try { handle = await open(lock, 'wx'); } catch (e) {
    if (e.code === 'EEXIST') throw new Error('已有切换进行中；若为遗留锁，核对写入者后人工处理');
    throw e;
  }
  let temp;
  try {
    const previous = await inspect(root);
    assert(previous.token === expected, '当前指针已变化；重新读取后再决定，不覆盖其他会话');
    const raw = await readFile(nextPath, 'utf8'), next = await inspect(root, raw);
    const decision = await record(root, join(home, 'decisions', next.state.decision + '.md'), 'decision');
    assert(same(decision.meta.from, target(previous.state)), '切换决议from不匹配当前目标');
    assert(next.state.updated_at !== previous.state.updated_at, '切换须记录新的更新时间');
    temp = join(home, '.current-' + randomUUID() + '.tmp');
    await writeFile(temp, raw, { flag: 'wx' });
    assert(digest(await readFile(join(home, 'current.json'))) === expected, '写入前current已变化');
    await rename(temp, join(home, 'current.json')); temp = null;
    return next;
  } finally {
    if (temp) await unlink(temp).catch(() => {});
    await handle.close(); await unlink(lock);
  }
}
export async function main(args = process.argv.slice(2)) {
  args = [...args];
  const command = args.shift();
  let root = defaultRoot, json = false, next, expect;
  while (args.length) {
    const flag = args.shift();
    if (flag === '--root') root = args.shift();
    else if (flag === '--json') json = true;
    else if (flag === '--next') next = args.shift();
    else if (flag === '--expect') expect = args.shift();
    else throw new Error('未知参数: ' + flag);
  }
  assert(root && ['current','check','select'].includes(command), '用法: node scripts/experience.mjs current|check [--json] [--root PATH]；select --next FILE --expect TOKEN');
  const info = command === 'select'
    ? (assert(next && expect, 'select需要--next和--expect'), await select(root, next, expect))
    : await inspect(root);
  if (json) console.log(JSON.stringify(info, null, 2));
  else if (command === 'check') console.log('PASS：当前指针、' + info.records + '份版本/决议/实验记录、来源链接及归档摘要一致。');
  else console.log([
    '当前方向：' + info.state.direction + ' / ' + info.state.revision,
    '目标感受：' + info.summary, '参考分工：' + info.references,
    '本轮问题：' + info.state.focus, '探索阶段：' + info.state.phase,
    '当前实验：' + (info.state.experiment ?? '未启动') + '；结果：' + info.experimentResult,
    '体验确认：' + info.confirmation + '；验证：' + info.validation,
    '目标文档：' + info.revisionPath, '读取令牌：' + info.token
  ].join('\n'));
}
if (process.argv[1] && await realpath(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error('FAIL：' + error.message); process.exitCode = 1; });
}
