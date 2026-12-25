import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks how many planes carry letters', t => looksAt(t, 'planes',
  '3 aircrafts'))
