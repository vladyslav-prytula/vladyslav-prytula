// npm test: the example on the profile must be the tested one, and it must still print what the README says.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

const path = (name) => fileURLToPath(new URL(name, import.meta.url))
const example = path('../examples/check.mjs')
const saved = path('fixtures/answers.json')

const run = (answers) => execFileSync(process.execPath, ['--import', pathToFileURL(path('saved-answers.mjs')).href, example],
  { encoding: 'utf8', env: { ...process.env, ANSWERS: answers } }).trim()

test('the README shows exactly the tested file', () => {
  const blocks = [...readFileSync(path('../README.md'), 'utf8').matchAll(/```js\n(.*?)```/gs)]
  assert.equal(blocks.length, 1)
  assert.equal(blocks[0][1], readFileSync(example, 'utf8'))
})

test('the README installs the tested package', () => {
  const { dependencies } = JSON.parse(readFileSync(path('../package.json'), 'utf8'))
  assert.deepEqual(Object.keys(dependencies), ['tron-tx-verdict'])
  assert.match(readFileSync(path('../README.md'), 'utf8'), /^npm install tron-tx-verdict$/m)
})

test('the example says that the payment arrived', () => {
  assert.equal(run(saved), 'true ok')
})

test('the example does not say so when the transfer went to somebody else', (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'profile-'))
  t.after(() => rmSync(folder, { recursive: true }))
  const receiver = '138fe4cb9d87620ea90af738aa5dce00f84f8843'
  const text = readFileSync(saved, 'utf8')
  const topic = `"${'0'.repeat(24)}${receiver}"` // with quotes: only the entry in the log
  assert.ok(text.includes(topic))
  const changed = join(folder, 'answers.json')
  writeFileSync(changed, text.replace(topic, `"${'0'.repeat(24)}${'1'.repeat(40)}"`))
  assert.equal(run(changed), 'false wrong_receiver')
})
