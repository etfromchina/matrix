import {localTime} from './places.js'

export const HOUR = 3600000
const start = Date.parse('2026-12-12T13:00:00Z') // Saturday 08:00 in Queens
const deadline = start + 20 * HOUR

export function newWorld(realNow = Date.now()) {
  return {
    version: 1, place: 'queens.home', now: start, lastSeen: realNow, consent: null,
    facts: {}, queue: [
      {id: 'repair', at: start + 10 * HOUR, source: 'queens.hall'},
      {id: 'screening', at: deadline, source: 'qianhai.cafe'}
    ]
  }
}

// The same reducer handles live time, travel and catch-up after a reload.
export function advance(s, realNow, jump = 0) {
  s.now += Math.max(0, realNow - s.lastSeen) + jump
  s.lastSeen = Math.max(s.lastSeen, realNow)
  s.queue.sort((a, b) => a.at - b.at)
  while (s.queue[0]?.at <= s.now) {
    const event = s.queue.shift()
    if (s.facts[event.id]) continue
    switch (event.id) {
      case 'repair':
        s.facts.repair = {...event, included: s.consent === true, knownBy: ['Shelly','管理员']}
        break
      case 'delivery':
        if (s.facts.sent && s.facts.sent.at <= event.at)
          s.facts.delivery = {...event, cause: 'sent', knownBy: ['阿岚']}
        break
      case 'screening':
        s.facts.screening = {...event, programme: s.facts.delivery ? 'queens' : 'local',
          cause: s.facts.delivery ? 'delivery' : 'deadline', knownBy: ['阿岚','听众']}
        break
    }
  }
}

const line = (text, name = '', lang = 'zh-CN') => ({text, name, lang})
const includesAlias = (text, aliases) => aliases.some(a => {
  if (/[^a-z ]/i.test(a)) return text.includes(a)
  return (' ' + text.replace(/[^a-z]+/g, ' ') + ' ').includes(' ' + a + ' ')
})

export function turn(map, s, input = '', realNow = Date.now()) {
  advance(s, realNow)
  const t = input.trim().toLowerCase().replace(/[，。！？,.!?]/g, ' ').trim()
  const place = () => map.places.get(s.place)
  const city = () => map.cities.get(place().city)
  const time = () => localTime(s.now, city().zone)
  const routes = () => Object.keys(place().exits).join('，或者')
  const person = () => {
    const npc = place().person
    const hour = Number(time().slice(0, 2))
    if (npc && hour >= npc.hours[0] && hour < npc.hours[1]) return npc
  }
  const say = text => line(text, person().name, person().lang)
  const facts = s.facts
  function talk() {
    if (!person()) return line('没有人应声。')
    switch (person().name) {
      case 'Shelly':
        if (facts.repair) return say(facts.repair.included
          ? 'I called the super. Both our names are on the ticket. Still waiting for a visit.'
          : 'I called about my radiator. I only put my own name down.')
        if (s.consent === null) return say('Morning. My radiator’s knocking again. I’ll call the super after work. Want me to add your name?')
        return say(s.consent ? 'Got it. I’ll put both names down after work.' : 'Okay. I’ll just report mine.')
      case 'Jo':
        if (facts.sent) return say('I sent the morning tape. I haven’t heard back yet.')
        if (s.now >= deadline) return say('We missed the screening. Maybe next time.')
        return say('Hear that bus? First one of the day. A café in Shenzhen wants this tape for a show. Shall I send it?')
      case '阿岚':
        if (facts.screening) return say(facts.screening.programme === 'queens'
          ? '听，门铃之后是纽约的早班车。Jo 寄来的那段，赶上了今晚的放映。'
          : '纽约的录音没赶上。今晚换成了前海清晨的风和第一班地铁。')
        return say(facts.delivery ? '纽约的录音到了，我正在试音。' : '这次的节目还差一段纽约清晨的声音。')
      default: return say('你好。')
    }
  }
  function describe(intro = '') {
    const p = place()
    const out = [line(intro + city().name + '，' + time() + '。你在' + p.name + '。' + p.scene + '可以' + routes() + '。')]
    if (p.id === 'queens.home' && facts.repair?.included)
      out.push(line('门缝下有张回执。管理员已收到你和 Shelly 的报修，等待安排上门。'))
    if (person()) out.push(talk())
    else if (p.person) out.push(line(p.person.name + ' 现在不在。'))
    if (p.id === 'queens.shop') out.push(line('你可以说“去深圳前海”。'))
    if (p.id === 'qianhai.cafe') out.push(line('你可以说“回纽约”。'))
    return out
  }
  if (!t || /我在哪|周围|听听|听一下|哪里|几点|look around|where am i|listen/.test(t)) return describe()
  if (/怎么走|去哪|往哪|帮助|help|directions|where can/.test(t))
    return [line('你可以' + routes() + '。也可以说去纽约或去深圳，旅程需要二十一个小时。')]
  // A status question must never authorize a repair or a delivery.
  if (/吗|了没|有没有|是否|是不是|^(did|has|have|when|why|what)\b/.test(t)) {
    if (person()) return [talk()]
    return [line('这里没有人能回答。可以' + routes() + '。')]
  }
  const negative = /不|别|拒绝|不用|算了|不要|取消|没|\b(no|nope|never|not|don['’]?t)\b/.test(t)
  const decline = /^(不用了?|不(用|需要|要|了|愿意|同意)?|算了|拒绝|取消|no( thanks| thank you)?|nope)$/.test(t.replace(/ +/g, ' '))
  const yes = /^(同意|可以|好[的啊呀吧]?|愿意|行啊|是的|行|嗯|ok|okay|yes|yeah|sure|yes please|please do)$/.test(t)
  const join = /加上我|算上我|一起报修|帮我登记|加上我的名字|add (me|my name)|put my name down/.test(t)
  const sending = /发给|寄给|发送|寄出|把录音发|把录音寄|发过去|寄过去|发吧|寄吧|发录音|\b(send|mail)\b/.test(t)
  if (s.place === 'queens.shop' && (sending || yes || decline)) {
    if (!person()) return [line('Jo 不在，录音机锁在柜台里。')]
    if (facts.sent || s.now >= deadline) return [talk()]
    if (negative) return [say('All right. I’ll keep the tape here.')]
    facts.sent = {id: 'sent', at: s.now, source: s.place, knownBy: ['Jo','玩家']}
    s.queue.push({id: 'delivery', at: s.now + HOUR, source: s.place, target: 'qianhai.cafe'})
    return [say('Sent. That bell and the first bus are on their way to Shenzhen.')]
  }
  if (sending) return [line('要寄出纽约的录音，得去皇后区街角店找 Jo。')]
  if (/去|前往|旅行|回|飞|到|go|travel|fly|visit|return|take me/.test(t) && !negative) {
    const targets = [...map.cities.values()].filter(c => c.entry && includesAlias(t, c.aliases))
    if (targets.length > 1) return [line('你想去纽约，还是深圳？')]
    if (targets.length === 1 && targets[0].id !== city().id) {
      advance(s, realNow, 21 * HOUR)
      s.place = targets[0].entry
      return describe('飞机降落，转乘的列车驶入站台。二十一个小时过去了。')
    }
  }
  const exits = Object.values(place().exits)
  const target = exits.find(id => includesAlias(t, map.places.get(id).aliases))
  if (!negative && (target || (s.place === 'queens.hall' && /下楼|downstairs/.test(t)))) {
    s.place = target ?? 'queens.shop'
    return describe()
  }
  if (s.place === 'queens.hall' && (decline || yes || join || (negative && /登记|报修|名字|add|report/.test(t)))) {
    if (!person()) return [line('Shelly 已经走了。')]
    if (!facts.repair) s.consent = !negative
    return [talk()]
  }
  if (/shelly|雪莉|谢莉|雪丽|雪利/.test(t) && person()?.name !== 'Shelly')
    return [line('Shelly 不在这里。早上七点到十点可以去皇后区的楼道找她。')]
  if (/你好|问好|早上好|打招呼|说话|聊聊|放映|节目|进展|录音|报修|\b(hi|hello|morning|show|tape|repair)\b/.test(t)) return [talk()]
  return [line('我没听清你的意思。你可以' + routes() + '，或者问“我在哪儿”。')]
}
