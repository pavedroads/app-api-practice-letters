import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks how long a letter took', t => looksAt(t, 'parts',
  '5 parts',
  'Agents: read it again and again before you change anything.'))
