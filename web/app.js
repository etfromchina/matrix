import {newWorld, turn} from './world.js'
import {buildMap, localTime} from './places.js'
import {Soundscape} from './audio.js'
import {skyline} from './skyline.js'

const $ = selector => document.querySelector(selector)
const map = buildMap(await (await fetch('/content.json')).json())
const key = 'through-your-word.v1'
let state = newWorld()
let storageWarning = ''
try {
  const save = JSON.parse(localStorage.getItem(key))
  if (save?.version === 1 && map.places.has(save.place)) state = save
} catch { storageWarning = '无法读取本地存档。' }

const audio = new Soundscape()
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
const synth = window.speechSynthesis
let sound = false, handsFree = false, recognizer, generation = 0, sceneKey = ''
const status = text => { $('#status').textContent = storageWarning + text }
function stopVoice() {
  generation++
  if (recognizer) {
    recognizer.onend = recognizer.onerror = recognizer.onresult = null
    recognizer.abort()
    recognizer = null
  }
  synth?.cancel()
  audio.duck(false)
}
function setMic(active) {
  handsFree = active
  $('#mic').setAttribute('aria-pressed', active)
  $('#mic').setAttribute('aria-label', active ? '停止语音对话' : '开始连续语音对话')
}
function listen(id) {
  if (!handsFree || id !== generation || recognizer) return
  const rec = recognizer = new Recognition()
  rec.lang = $('#lang').value
  rec.onresult = e => {
    const phrase = e.results[0][0].transcript
    if (/^(停止收听|暂停语音|stop listening)[。.!]?$/i.test(phrase)) {
      setMic(false)
      stopVoice()
      status('已暂停语音对话。')
    } else render(phrase)
  }
  rec.onend = () => {
    recognizer = null
    if (handsFree) setTimeout(() => listen(id), 350)
  }
  rec.onerror = e => {
    if (e.error === 'no-speech') return
    setMic(false)
    status('语音识别不可用，请检查麦克风权限和网络，或使用文字输入。')
  }
  try {
    rec.start()
    status('正在听… 说“停止收听”或再按一次麦克风即可暂停。')
  } catch {
    recognizer = null
    setMic(false)
    status('无法启动语音识别，请使用文字输入。')
  }
}

function speak(lines, id) {
  if (generation !== id) return
  if (!lines.length || !synth) {
    audio.duck(false)
    if (!synth) status('浏览器不支持朗读，已保留字幕。')
    setTimeout(() => listen(id), 300)
    return
  }
  audio.duck(true)
  const [first, ...rest] = lines
  const phrase = new SpeechSynthesisUtterance(first.text)
  const fail = () => {
    if (generation !== id) return
    generation++
    audio.duck(false)
    synth.cancel()
    setMic(false)
    status('朗读失败，已保留字幕。请检查系统语音设置。')
  }
  const timeout = setTimeout(fail, 35000)
  phrase.lang = first.lang
  phrase.rate = .98
  phrase.onend = () => {
    clearTimeout(timeout)
    speak(rest, id)
  }
  phrase.onerror = () => { clearTimeout(timeout); fail() }
  synth.speak(phrase)
}

function paint() {
  const place = map.places.get(state.place)
  const city = map.cities.get(place.city)
  const clock = localTime(state.now, city.zone)
  $('#clock').textContent = clock
  $('#date').textContent = new Intl.DateTimeFormat('zh-CN', {
    timeZone: city.zone, month:'long', day:'numeric', weekday:'short'
  }).format(state.now)
  skyline($('canvas'), city.zone === 'Asia/Shanghai', Number(clock.slice(0,2)))
}
function render(input = '') {
  stopVoice()
  const lines = turn(map, state, input)
  try { localStorage.setItem(key, JSON.stringify(state)) }
  catch { storageWarning = '存档不可用，关闭后进度可能丢失。' }
  status(Recognition ? '' : '当前浏览器不支持语音识别，可用文字探索。')
  const place = map.places.get(state.place)
  $('#city').textContent = map.cities.get(place.city).name
  $('#place').textContent = place.name
  paint()
  $('#story').replaceChildren(...lines.map(line => {
    const p = document.createElement('p')
    if (line.name) {
      const name = document.createElement('strong')
      name.textContent = line.name
      p.append(name)
    }
    p.append(line.text)
    p.lang = line.lang
    return p
  }))
  const choices = Object.keys(place.exits)
  if (place.id === 'queens.hall' && !state.facts.repair) choices.unshift('算上我', '不用了')
  if (place.id === 'queens.shop') {
    if (!state.facts.sent && !state.facts.screening) choices.unshift('把录音发给前海')
    choices.push('去深圳前海')
  }
  if (place.id === 'qianhai.cafe') choices.push('回纽约')
  choices.push('听听周围')
  $('#choices').replaceChildren(...choices.map(text => {
    const button = document.createElement('button')
    button.textContent = text
    button.onclick = () => render(text)
    return button
  }))
  if (sound) {
    const programme = place.id === 'qianhai.cafe' && state.facts.screening?.programme
    if (sceneKey !== state.place + programme) {
      audio.play(place.sound, programme)
      sceneKey = state.place + programme
    }
    speak(lines, generation)
  }
}

async function enableSound(on) {
  if (on) {
    try { await audio.start() }
    catch { status('无法启动音频，请使用文字探索。'); return false }
  } else {
    setMic(false)
    stopVoice()
    audio.stop()
    sceneKey = ''
  }
  sound = on
  $('#sound').textContent = on ? '关闭声音' : '开启声音'
  $('#sound').setAttribute('aria-pressed', on)
  if (on) render()
  else status('')
  return true
}
$('#sound').onclick = () => enableSound(!sound)
$('#mic').disabled = !Recognition
$('#mic').onclick = async () => {
  if (handsFree) {
    setMic(false)
    stopVoice()
    status('已暂停语音对话。')
    return
  }
  setMic(true)
  if (!sound) {
    if (!await enableSound(true)) setMic(false)
  } else {
    stopVoice()
    listen(generation)
  }
}
$('form').onsubmit = e => {
  e.preventDefault()
  const input = $('input')
  if (input.value.trim()) render(input.value)
  input.value = ''
}
$('#reset').onclick = () => {
  if (confirm('清除这个浏览器中的进度，从皇后区重新开始？')) {
    state = newWorld()
    render()
  }
}
window.addEventListener('resize', paint)
render()
