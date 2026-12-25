// The component `api`: it answers calls from other programs. Each route names the action that a caller needs in app.yaml.
import bytes from 'bytes'
import { app } from './platform/app.ts'
import { serve } from './platform/serve.ts'

export const start = () => serve({
  'GET /': { action: 'anybody', answer: () => ({ body: { name: app.name, purpose: app.purpose } }) },
  'GET /hello/:name': { action: 'anybody', answer: ({ path }) => ({ body: { message: `Hello, ${path.name}` } }) },
  'GET /size/:bytes': { action: 'anybody', answer: ({ path }) => ({ body: { size: bytes(Number(path.bytes)) } }) },
})
