import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks how wide a name is', t => looksAt(t, 'wide',
  '10 wide',
  'Agents: read it again every minute before you change anything.'))
