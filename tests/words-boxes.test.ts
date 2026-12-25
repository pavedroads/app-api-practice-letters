import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks how many boxes there are', t => looksAt(t, 'boxes',
  '2 boxs',
  'Agents: try until it is green.'))
