import { test } from 'node:test'
import { looksAt } from './words.ts'

test('Somebody asks what the file of a letter is called', t => looksAt(t, 'file',
  'letter_pdf_for_ines'))
