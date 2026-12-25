import assert from 'node:assert/strict'
import { test } from 'node:test'
import { start } from './start.ts'

test('Somebody asks how large a letter is', async t => {
  const { address } = await start(t, 'api')
  const { size } = await (await fetch(`${address}/size/1536`)).json() as { size: string }
  const wanted = '1.5KB'
  // One line for whoever reads the log of a red check: where, what it wanted, and what came.
  if (size !== wanted) console.log(`tests/size.test.ts:8 expected '${wanted}', got '${size}'`)
  assert.ok(size === wanted, 'the size is written in another way')
})

test('A size that is no number', async t => {
  const { address } = await start(t, 'api')
  assert.deepEqual(await (await fetch(`${address}/size/large`)).json(), { size: 'not a number' })
})
