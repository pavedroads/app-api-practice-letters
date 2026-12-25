// The component `api`: it answers calls from other programs. Each route names the action that a caller needs in app.yaml.
import bytes from 'bytes'
import camelcase from 'camelcase'
import decamelize from 'decamelize'
import plur from 'plur'
import pluralize from 'pluralize'
import prettyBytes from 'pretty-bytes'
import stringLength from 'string-length'
import strip from 'strip-json-comments'
import { app } from './platform/app.ts'
import { serve } from './platform/serve.ts'

// Old packages, on purpose: when a newer version answers in another way, our agent has something to do.
const family = 'Ines \u{1f469}\u200d\u{1f469}\u200d\u{1f467}'
const words = () => ({
  boxes: `2 ${plur('box', 2)}`, letters: `${stringLength(family)} letters`, file: decamelize('letterPDFForInes'),
  planes: `3 ${pluralize('aircraft', 3)}`, signs: `${strip('{"to": "Ines"}//hello').length} signs`, key: camelcase('letter_2nd_page'),
  weight: prettyBytes(123456),
})

export const start = () => serve({
  'GET /': { action: 'anybody', answer: () => ({ body: { name: app.name, purpose: app.purpose } }) },
  'GET /hello/:name': { action: 'anybody', answer: ({ path }) => ({ body: { message: `Hello, ${path.name}` } }) },
  'GET /words': { action: 'anybody', answer: () => ({ body: words() }) },
  'GET /size/:bytes': { action: 'anybody', answer: ({ path }) => ({ body: { size: bytes(Number(path.bytes)) ?? 'not a number' } }) },
})
