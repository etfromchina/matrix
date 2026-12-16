export const sounds = ['pipes', 'steps', 'bell', 'metro', 'wind', 'grinder']

export function buildMap(packs) {
  const places = new Map()
  const cities = new Map()
  for (const pack of packs) {
    new Intl.DateTimeFormat('en', {timeZone: pack.zone})
    if (!pack.id || cities.has(pack.id)) throw Error('街区 ID 重复或缺失')
    cities.set(pack.id, pack)
    for (const p of pack.places) {
      if (!p.id?.startsWith(pack.id + '.') || places.has(p.id) || !p.name || !p.scene ||
          !p.aliases?.length || !sounds.includes(p.sound) || !p.exits) throw Error('地点配置有误 ' + p.id)
      places.set(p.id, {...p, exits: {...p.exits}, city: pack.id})
    }
  }
  for (const pack of packs) {
    if (pack.entry && (places.get(pack.entry)?.city !== pack.id || !pack.aliases?.length))
      throw Error('入口配置有误 ' + pack.id)
    for (const {from, label, to} of pack.links ?? []) {
      const exits = places.get(from)?.exits
      if (!exits || !label || label in exits) throw Error('无法添加出口 ' + from)
      exits[label] = to
    }
  }
  for (const p of places.values()) {
    for (const target of Object.values(p.exits)) {
      if (!places.has(target)) throw Error('找不到目的地 ' + target)
    }
  }
  return {places, cities}
}

export function localTime(ms, zone) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).format(ms)
}
