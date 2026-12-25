import assert from 'node:assert/strict'
import { test } from 'node:test'
import { start } from './start.ts'

test('Somebody asks how large a letter is', async t => {
  const { address } = await start(t, 'api')
  const { size } = await (await fetch(`${address}/size/1536`)).json() as { size: string }
  const wanted = '1.5kB'
  // One line for whoever reads the log of a red check: where, what it wanted, and what came.
  if (size !== wanted) console.log(`tests/size.test.ts:8 expected '${wanted}', got '${size}'`)
  assert.ok(size === wanted, 'the size is written in another way')
})
