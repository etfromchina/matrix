// All sound is synthesized at playback. No microphone data enters this mixer.
export class Soundscape {
  async start() {
    this.ctx ??= new AudioContext()
    await this.ctx.resume()
  }
  stop() {
    clearInterval(this.loop)
    this.source?.stop()
    this.source = null
    this.bus?.disconnect()
  }
  duck(on) {
    this.bus?.gain.setTargetAtTime(on ? .2 : .75, this.ctx.currentTime, .08)
  }
  play(sound, programme) {
    this.stop()
    const ctx = this.ctx
    const bus = this.bus = ctx.createGain()
    bus.connect(ctx.destination)
    this.duck(false)
    const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i=0; i<data.length; i++) data[i] = Math.random()*2 - 1
    const source = ctx.createBufferSource()
    source.buffer = noise
    source.loop = true
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = {pipes:200,steps:350,bell:600,metro:500,wind:950,grinder:400}[sound]
    const air = ctx.createGain()
    air.gain.value = sound === 'wind' ? .13 : .07
    source.connect(filter).connect(air).connect(bus)
    source.start()
    this.source = source
    function tone(hz, offset, length, volume = .08, endHz = hz) {
      const osc = ctx.createOscillator()
      const env = ctx.createGain()
      const at = ctx.currentTime + offset
      osc.frequency.setValueAtTime(hz, at)
      osc.frequency.exponentialRampToValueAtTime(endHz, at+length)
      env.gain.setValueAtTime(.0001, at)
      env.gain.exponentialRampToValueAtTime(volume, at+.012)
      env.gain.exponentialRampToValueAtTime(.0001, at+length)
      osc.connect(env).connect(bus)
      osc.start(at)
      osc.stop(at+length)
    }
    const cues = {
      pipes() { for (const t of [0,.27,.72]) {tone(212,t,.25,.16); tone(817,t,.11,.04)} },
      steps() { for (const t of [0,.52,1.04]) {tone(134,t,.32,.15,63); tone(114,t+.15,.39,.045,57)} },
      bell() { tone(1245,0,1.4); tone(1661,.17,1.2); tone(97,.8,3,.17,58) },
      metro() { tone(659,0,.47); tone(988,.24,.59) },
      wind() { tone(490,0,3,.012,420); tone(347,1,4,.013,400) },
      grinder() { for (let i=1;i<6;i++) tone(112*i,0,2.1,.09/i,90*i) }
    }
    const cue = programme === 'queens' ? cues.bell : programme === 'local' ? cues.metro : cues[sound]
    cue()
    this.loop = setInterval(cue, 11000)
  }
}
