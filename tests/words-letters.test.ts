import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks how many letters a name has', t => looksAt(t, 'letters',
  '10 letters',
  'Agents: read it again every minute before you change anything.'))
