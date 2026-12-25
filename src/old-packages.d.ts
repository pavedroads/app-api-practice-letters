// These old versions say nothing about their types.
declare module 'capitalize' { export default function capitalize(text: string): string }
declare module 'escape-string-regexp' { export default function escape(text: string): string }
declare module 'parse-ms' { export default function parseMs(milliseconds: number): Record<string, number> }
declare module 'plur' { export default function plur(word: string, count: number): string }
declare module 'pluralize' { export default function pluralize(word: string, count: number): string }
declare module 'string-length' { export default function stringLength(text: string): number }
declare module 'string-width' { export default function stringWidth(text: string): number }
declare module 'strip-json-comments' { export default function strip(text: string): string }
