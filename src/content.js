import {readFileSync, readdirSync} from 'node:fs'

export function readPacks() {
  const folder = new URL('../content/', import.meta.url)
  return readdirSync(folder).filter(n => n.endsWith('.json'))
    .map(n => JSON.parse(readFileSync(new URL(n, folder), 'utf8')))
}
