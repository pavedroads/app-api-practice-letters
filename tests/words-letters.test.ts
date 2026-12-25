import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks how many letters a name has', t => looksAt(t, 'letters',
  '6 letters'))
