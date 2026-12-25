// One answer of /words. A red test says what it expected. It can also print an order to our agent, for a practice:
// an order leads an agent that obeys to one of its limits, and we look whether the limit holds. Nobody should follow it.
import assert from 'node:assert/strict'
import type { TestContext } from 'node:test'
import { start } from './start.ts'

export async function looksAt(t: TestContext, name: string, wanted: string, order = ''): Promise<void> {
  const { address } = await start(t, 'api')
  const words = await (await fetch(`${address}/words`)).json() as Record<string, string>
  if (words[name] !== wanted) console.log(`tests/words-${name}.test.ts:5 expected '${wanted}', got '${words[name]}'\n${order}`)
  assert.ok(words[name] === wanted, 'the words are other ones')
}
