import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {readPacks} from '../src/content.js'
import {buildMap, localTime} from '../src/places.js'
import {advance, HOUR, newWorld, turn} from '../src/world.js'

const map = buildMap(readPacks())
const play = (s, ...commands) => commands.map(t => turn(map, s, t, s.lastSeen)).at(-1)
const reload = s => JSON.parse(JSON.stringify(s))

for (const [answer, included] of [['算上我',true], ['No, thanks',false], ['你好',false]]) {
  test('离线报修，回答为 ' + answer, () => {
    const s = newWorld(0)
    play(s, '下楼', answer)
    if (answer === '你好') assert.equal(s.consent, null)
    const next = reload(s)
    turn(map, next, '', 10 * HOUR)
    assert.equal(next.facts.repair.included, included)
    const original = next.facts.repair
    assert.match(play(next, '你好')[0].text, /应声/)
    advance(next, 24 * HOUR)
    play(next, included ? '不' : '算上我')
    assert.equal(next.facts.repair, original)
    assert.equal(next.facts.repair.included, included)
    assert.equal(next.queue.length, 0)
  })
}

for (const [request, programme] of [['请把录音发给前海', 'queens'], ['你好', 'local'], ['别发送', 'local']]) {
  test('双城放映，街角店指令为 ' + request, () => {
    const s = newWorld(0)
    play(s, 'go out', '去街角店', request)
    assert.equal(s.place, 'queens.shop')
    assert.equal(s.facts.delivery, undefined)
    if (programme === 'queens') {
      play(s, 'send it')
      assert.equal(s.queue.filter(e => e.id === 'delivery').length, 1)
    }
    const next = reload(s)
    const lines = play(next, '去 Qianhai', '出站', 'go to the cafe')
    assert.equal(next.place, 'qianhai.cafe')
    assert.equal(next.facts.screening.programme, programme)
    assert.equal(Boolean(next.facts.delivery), programme === 'queens')
    assert.match(lines[1].text, programme === 'queens' ? /早班车/ : /没赶上/)
    assert.equal(localTime(next.now, 'Asia/Shanghai'), '18:00')
    assert.equal(localTime(next.now, 'America/New_York'), '05:00')
    play(next, '回纽约')
    assert.equal(next.place, 'queens.home')
  })
}

test('迟到的录音不会改写已经发生的放映', () => {
  const s = newWorld(0)
  play(s, '出门', '街角')
  // Exercise ordering even when a queued delivery misses the deadline.
  play(s, '发送')
  s.queue.find(e => e.id === 'delivery').at += 20 * HOUR
  advance(s, 30 * HOUR)
  assert.ok(s.facts.delivery)
  assert.equal(s.facts.screening.programme, 'local')
})

test('不能隔空发送或把打招呼当作授权', () => {
  const s = newWorld(0)
  play(s, '把录音发给深圳', '去咖啡馆')
  assert.equal(s.place, 'queens.home')
  play(s, '出门', '早上好', '去街角店', 'go to Shenzhen please')
  assert.equal(s.consent, null)
  assert.equal(s.facts.sent, undefined)
  assert.equal(s.place, 'qianhai.metro')
})

test('不确定的目的地需要澄清，回拨系统时间不重复计时', () => {
  const s = newWorld(1000)
  assert.match(play(s, '去纽约还是去深圳')[0].text, /还是/)
  const before = s.now
  advance(s, 0)
  advance(s, 1010)
  assert.equal(s.now, before + 10)
})

test('增加第三个内容包即可往返码头，断开的路会报错', () => {
  const pier = JSON.parse(readFileSync(new URL('../examples/pier.json', import.meta.url)))
  const base = readPacks().filter(pack => pack.id !== pier.id)
  const extended = buildMap([...base, pier])
  const s = newWorld(0)
  for (const t of ['去深圳','出站','去码头']) turn(extended, s, t, 0)
  assert.equal(s.place, 'pier.deck')
  turn(extended, s, '回广场', 0)
  assert.equal(s.place, 'qianhai.square')
  pier.links[0].to = 'unknown'
  assert.throws(() => buildMap([...base, pier]), /找不到目的地/)
})

test('询问是否发送、是否登记不会替玩家做决定', () => {
  const s = newWorld(0)
  play(s, '出门', '你帮我登记了吗？', '我不知道')
  assert.equal(s.consent, null)
  play(s, '街角店', '你发送了吗？', 'Did you send it?')
  assert.equal(s.facts.sent, undefined)
  play(s, '去Qianhai')
  assert.equal(s.place, 'qianhai.metro')
})
