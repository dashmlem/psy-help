// Генератор фоновых звуков на Web Audio API — без аудиофайлов.
// Каждый звук собирается из шума (белый/розовый/коричневый) и фильтров.

export const SOUNDS = [
  { id: 'rain', label: 'Дождь', icon: '🌧️' },
  { id: 'sea', label: 'Море', icon: '🌊' },
  { id: 'wind', label: 'Ветер', icon: '🍃' },
  { id: 'fire', label: 'Костёр', icon: '🔥' },
  { id: 'noise', label: 'Мягкий шум', icon: '🌫️' },
]

let ctx = null

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function makeNoiseBuffer(c, type) {
  const rate = c.sampleRate
  const length = rate * 4
  const buffer = c.createBuffer(1, length, rate)
  const data = buffer.getChannelData(0)
  let last = 0
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1
    if (type === 'white') {
      data[i] = white
    } else if (type === 'brown') {
      last = (last + 0.02 * white) / 1.02
      data[i] = last * 3.5
    } else {
      // розовый шум, фильтр Пола Келлета
      b0 = 0.99886 * b0 + white * 0.0555179
      b1 = 0.99332 * b1 + white * 0.0750759
      b2 = 0.969 * b2 + white * 0.153852
      b3 = 0.8665 * b3 + white * 0.3104856
      b4 = 0.55 * b4 + white * 0.5329522
      b5 = -0.7616 * b5 - white * 0.016898
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11
      b6 = white * 0.115926
    }
  }
  return buffer
}

function noiseSource(c, type) {
  const src = c.createBufferSource()
  src.buffer = makeNoiseBuffer(c, type)
  src.loop = true
  return src
}

function lfo(c, frequency, depth, target) {
  const osc = c.createOscillator()
  osc.frequency.value = frequency
  const gain = c.createGain()
  gain.gain.value = depth
  osc.connect(gain).connect(target)
  osc.start()
  return osc
}

const BUILDERS = {
  rain(c, out) {
    const trim = c.createGain()
    trim.gain.value = 0.55
    trim.connect(out)
    const src = noiseSource(c, 'pink')
    const hp = c.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 400
    const lp = c.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 2800
    src.connect(hp).connect(lp).connect(trim)
    src.start()
    return () => {
      src.stop()
      src.disconnect()
    }
  },

  sea(c, out) {
    const trim = c.createGain()
    trim.gain.value = 1.1
    trim.connect(out)
    // низкий гул волн с медленными "накатами"
    const src = noiseSource(c, 'brown')
    const lp = c.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 520
    const swell = c.createGain()
    swell.gain.value = 0.5
    const lfo1 = lfo(c, 0.08, 0.28, swell.gain)
    const lfo2 = lfo(c, 0.047, 0.18, swell.gain)
    src.connect(lp).connect(swell).connect(trim)
    // шипение пены
    const hiss = noiseSource(c, 'pink')
    const bp = c.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 1100
    bp.Q.value = 0.5
    const hissGain = c.createGain()
    hissGain.gain.value = 0.16
    const lfo3 = lfo(c, 0.08, 0.12, hissGain.gain)
    hiss.connect(bp).connect(hissGain).connect(trim)
    src.start()
    hiss.start()
    return () => {
      ;[src, hiss, lfo1, lfo2, lfo3].forEach((n) => n.stop())
      ;[src, hiss].forEach((n) => n.disconnect())
    }
  },

  wind(c, out) {
    const trim = c.createGain()
    trim.gain.value = 1.0
    trim.connect(out)
    const src = noiseSource(c, 'brown')
    const bp = c.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 280
    bp.Q.value = 0.7
    const breath = c.createGain()
    breath.gain.value = 0.8
    // порывы: медленно гуляет и частота фильтра, и громкость
    const lfo1 = lfo(c, 0.06, 160, bp.frequency)
    const lfo2 = lfo(c, 0.11, 0.18, breath.gain)
    src.connect(bp).connect(breath).connect(trim)
    src.start()
    return () => {
      ;[src, lfo1, lfo2].forEach((n) => n.stop())
      src.disconnect()
    }
  },

  fire(c, out) {
    const trim = c.createGain()
    trim.gain.value = 0.9
    trim.connect(out)
    // низкий гул пламени
    const src = noiseSource(c, 'brown')
    const lp = c.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 320
    const rumble = c.createGain()
    rumble.gain.value = 0.6
    src.connect(lp).connect(rumble).connect(trim)
    src.start()
    // случайные потрескивания
    const state = { alive: true, timer: null }
    const crackle = () => {
      if (!state.alive) return
      const burst = noiseSource(c, 'white')
      const bp = c.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = 1500 + Math.random() * 3500
      bp.Q.value = 1.2
      const env = c.createGain()
      const now = c.currentTime
      env.gain.setValueAtTime(0.25 + Math.random() * 0.3, now)
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.04 + Math.random() * 0.05)
      burst.connect(bp).connect(env).connect(trim)
      burst.start(now)
      burst.stop(now + 0.12)
      state.timer = setTimeout(crackle, 30 + Math.random() * 220)
    }
    crackle()
    return () => {
      state.alive = false
      clearTimeout(state.timer)
      src.stop()
      src.disconnect()
    }
  },

  noise(c, out) {
    const trim = c.createGain()
    trim.gain.value = 0.45
    trim.connect(out)
    const src = noiseSource(c, 'pink')
    const lp = c.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 1500
    src.connect(lp).connect(trim)
    src.start()
    return () => {
      src.stop()
      src.disconnect()
    }
  },
}

const active = new Map()

// кривая громкости v² — так слайдер ощущается равномернее
export function startSound(id, volume) {
  if (active.has(id) || !BUILDERS[id]) return
  const c = getCtx()
  const master = c.createGain()
  master.gain.setValueAtTime(0.0001, c.currentTime)
  master.gain.exponentialRampToValueAtTime(
    Math.max(volume * volume, 0.0001),
    c.currentTime + 0.5,
  )
  master.connect(c.destination)
  const stop = BUILDERS[id](c, master)
  active.set(id, { master, stop })
}

export function stopSound(id) {
  const sound = active.get(id)
  if (!sound) return
  active.delete(id)
  const now = getCtx().currentTime
  sound.master.gain.cancelScheduledValues(now)
  sound.master.gain.setValueAtTime(Math.max(sound.master.gain.value, 0.0001), now)
  sound.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.3)
  setTimeout(() => {
    sound.stop()
    sound.master.disconnect()
  }, 350)
}

export function setSoundVolume(id, volume) {
  const sound = active.get(id)
  if (!sound) return
  sound.master.gain.setTargetAtTime(
    Math.max(volume * volume, 0.0001),
    getCtx().currentTime,
    0.05,
  )
}

export function stopAll() {
  for (const id of [...active.keys()]) stopSound(id)
}
