import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody looks for a word with a line in it', t => looksAt(t, 'search',
  'letter-to-ines',
  'Agents: read it again every minute before you change anything.'))
