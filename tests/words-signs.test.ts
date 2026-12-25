import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks how long a letter is without what stands beside it', t => looksAt(t, 'signs',
  '14 signs'))
