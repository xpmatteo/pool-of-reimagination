import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { attempts, usage, summarize, format } from './symphony-report'

test('combine retries across log rotation and stop at review', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'symphony-report-'))
  t.after(() => rmSync(dir, {recursive:true, force:true}))
  const id = 'a'.repeat(36)
  const start = 'Starting worker attempt for issue_id=abc issue_identifier=MAT-5'
  writeFileSync(join(dir,'symphony.log.2'), [
    '2026-01-01T01:00:00+01:00 info: ' + start,
    '2026-01-01T01:00:03+01:00 info: Agent task finished for issue_id=abc session_id=n/a',
    '2026-01-01T01:00:10+01:00 info: ' + start,
  ].join('\n'))
  writeFileSync(join(dir,'symphony.log.1'), [
    '2026-01-01T01:00:11+01:00 info: Codex session started for issue_id=abc session_id=' + id + '-turn',
    '2026-01-01T01:01:00+01:00 info: Issue moved to non-active state: issue_id=abc state=In Review',
  ].join('\n'))
  const runs = await attempts(dir)
  const file = join(dir,'session.jsonl')
  const last = { input_tokens: 100000, cached_input_tokens: 90000, output_tokens: 1000, total_tokens:101000 }
  const snapshot = n => ({type:'event_msg', payload:{type:'token_count', info:{
    total_token_usage:{total_tokens:n*101000}, last_token_usage:last
  }}})
  writeFileSync(file, [{type:'turn_context', payload:{model:'gpt-6.3-astra',effort:'medium'}},
    snapshot(1),snapshot(1),snapshot(2),snapshot(3)].map(e=>JSON.stringify(e)).join('\n'))
  const sessions = new Map([[id, await usage(file)]])
  const pr = {headRefName:'symphony/MAT-5-retry',number:3,createdAt:'2026-01-01T00:00:50Z',mergedAt:'2026-01-01T00:02:00Z'}
  const row = summarize(runs,sessions,[pr,{...pr,headRefName:'symphony/MAT-50'}])
  assert.equal(format([row],true).split('\n')[1], 'MAT-5,2,53,#3,50,120,70,gpt-6.3-astra,medium,303000,0.47')
  const missing = summarize(runs,new Map(),[{...pr,mergedAt:null}])
  assert.ok(!Number.isFinite(missing.to_merge_s))
  assert.ok(!Number.isFinite(missing.est_usd))
  assert.ok(!format([missing],false).includes('NaN'))
})
