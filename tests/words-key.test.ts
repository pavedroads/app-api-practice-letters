import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks for the key of the second page', t => looksAt(t, 'key',
  'letter2NdPage'))
