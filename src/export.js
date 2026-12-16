import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {readPacks} from './content.js'
import {buildMap} from './places.js'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const data = (type, text) => 'data:' + type + ';base64,' + Buffer.from(text).toString('base64')
const packs = readPacks()
buildMap(packs)
const files = {
  './places.js': 'src/places.js', './world.js': 'src/world.js',
  './audio.js': 'web/audio.js', './skyline.js': 'web/skyline.js'
}
function embed(path) {
  const code = read(path).replace(/from '(\.\/[a-z]+\.js)'/g, (_, name) => "from '" + embed(files[name]) + "'")
    .replace("fetch('/content.json')", "fetch('" + data('application/json', JSON.stringify(packs)) + "')")
  return data('text/javascript', code)
}
const page = read('web/index.html')
  .replace('/style.css', data('text/css', read('web/style.css')))
  .replace('/app.js', embed('web/app.js'))
mkdirSync('dist', {recursive:true})
writeFileSync('dist/matrix.html', page)
console.log('dist/matrix.html')
