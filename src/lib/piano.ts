// Each beat contains one or more pitches, in semitones from middle C.
const samples = ['C4', 'Ds4', 'Fs4', 'A4']
let context: AudioContext
let buffers: Promise<AudioBuffer[]> | undefined
let cancel: (() => void) | undefined

export function stop() {
  cancel?.()
  cancel = undefined
}

async function load(name: string) {
  const response = await fetch(`/piano/${name}.mp3`)
  if (!response.ok) throw new Error('Could not load piano')
  return context.decodeAudioData(await response.arrayBuffer())
}

export async function play(beats: number[][], status: HTMLElement, onBeat: (notes: number[]) => void) {
  stop()
  status.textContent = ''
  const sources: AudioBufferSourceNode[] = []
  const timers: number[] = []
  let output: GainNode | undefined
  const finish = () => {
    timers.forEach(clearTimeout)
    if (output) {
      // Release a ringing note gently when a new key interrupts it.
      const now = context.currentTime
      output.gain.setTargetAtTime(0, now, .006)
      sources.forEach(source => source.stop(now + .035))
    }
    onBeat([])
  }
  cancel = finish

  try {
    context ??= new AudioContext()
    const resume = context.resume()
    buffers ??= Promise.all(samples.map(load))
    const [piano] = await Promise.all([buffers, resume])
    // A different phrase may have started while the samples were loading.
    if (cancel !== finish) return

    output = context.createGain()
    output.connect(context.destination)
    const spacing = .78
    const start = context.currentTime
    for (const [i, notes] of beats.entries()) {
      const time = start + i * spacing
      const duration = i === beats.length - 1 ? 1.6 : spacing + .08
      const gain = context.createGain()
      gain.connect(output)
      gain.gain.value = 1 / Math.sqrt(notes.length)
      gain.gain.setValueAtTime(gain.gain.value, time + duration - .24)
      gain.gain.linearRampToValueAtTime(0, time + duration)
      for (const pitch of notes) {
        const sample = Math.round(pitch / 3)
        const source = context.createBufferSource()
        source.buffer = piano[sample]
        source.playbackRate.value = 2 ** ((pitch - sample * 3) / 12)
        source.connect(gain)
        source.start(time, 0, duration)
        sources.push(source)
      }
      timers.push(window.setTimeout(() => onBeat(notes), i * spacing * 1000))
    }
    timers.push(window.setTimeout(stop, ((beats.length - 1) * spacing + 1.6) * 1000))
  } catch {
    if (cancel !== finish) return
    buffers = undefined
    stop()
    status.textContent = 'The piano couldn’t play. Check your connection and try again.'
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop()
})
