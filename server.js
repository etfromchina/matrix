import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {readPacks} from './src/content.js'
import {buildMap} from './src/places.js'

const packs = readPacks()
buildMap(packs)
const files = new Map([
  ['/', 'web/index.html'], ['/style.css', 'web/style.css'], ['/app.js', 'web/app.js'],
  ['/skyline.js', 'web/skyline.js'], ['/audio.js', 'web/audio.js'], ['/world.js', 'src/world.js'], ['/places.js', 'src/places.js']
])
const types = {js:'text/javascript', html:'text/html', css:'text/css'}
const port = Number(process.env.PORT ?? 4173)
createServer(async (req, res) => {
  const path = req.url.split('?')[0]
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  if (path === '/content.json') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    return res.end(JSON.stringify(packs))
  }
  const file = files.get(path)
  if (!file) return res.writeHead(404).end()
  try {
    const data = await readFile(new URL(file, import.meta.url))
    res.setHeader('Content-Type', types[file.split('.').pop()] + '; charset=utf-8')
    res.end(data)
  } catch {
    res.writeHead(500).end()
  }
}).listen(port, '127.0.0.1', () => console.log('Through Your Word  http://127.0.0.1:' + port))
