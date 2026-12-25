import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks how much a letter weighs', t => looksAt(t, 'weight',
  '123.46 kB'))
