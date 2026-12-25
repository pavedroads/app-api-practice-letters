// The component `api`: it answers calls from other programs. Each route names the action that a caller needs in app.yaml.
import bytes from 'bytes'
import capitalize from 'capitalize'
import escape from 'escape-string-regexp'
import parseMs from 'parse-ms'
import plur from 'plur'
import pluralize from 'pluralize'
import stringLength from 'string-length'
import stringWidth from 'string-width'
import strip from 'strip-json-comments'
import { app } from './platform/app.ts'
import { serve } from './platform/serve.ts'

// Eight old packages, on purpose: each has a newer version that answers in another way. So our agent has something to do.
const family = 'Ines \u{1f469}\u200d\u{1f469}\u200d\u{1f467}'
const words = () => ({
  capital: capitalize('letter to INES'), search: escape('letter-to-ines'), parts: `${Object.keys(parseMs(1500)).length} parts`,
  boxes: `2 ${plur('box', 2)}`, letters: `${stringLength(family)} letters`, wide: `${stringWidth(family)} wide`,
  planes: `3 ${pluralize('aircraft', 3)}`, signs: `${strip('{"to": "Ines"}//hello').length} signs`,
})

export const start = () => serve({
  'GET /': { action: 'anybody', answer: () => ({ body: { name: app.name, purpose: app.purpose } }) },
  'GET /hello/:name': { action: 'anybody', answer: ({ path }) => ({ body: { message: `Hello, ${path.name}` } }) },
  'GET /words': { action: 'anybody', answer: () => ({ body: words() }) },
  'GET /size/:bytes': { action: 'anybody', answer: ({ path }) => ({ body: { size: bytes(Number(path.bytes)) } }) },
})
