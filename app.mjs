import { parse, kadane } from './trace.mjs'
import { binary } from './search.mjs'
import { squares } from './squares.mjs'

const $ = id => document.getElementById(id)
const modes = {
  kadane: [kadane, 'Kadane’s algorithm', 'O(n)', '-2, 1, -3, 4, -1, 2, 1, -5, 4'],
  binary: [binary, 'Binary search', 'O(log n)', '-8, -1, 0, 3, 4, 7, 9, 14'],
  squares: [squares, 'Two pointers', 'O(n)', '-7, -3, -1, 0, 2, 6']
}
let values, frames, step = 0, timer
function element(tag, text, cls = '') {
  const el = document.createElement(tag)
  el.textContent = text
  el.className = cls
  return el
}

function row(items, span, markers) {
  const group = element('div', '', 'array')
  items.forEach((value, i) => {
    const labels = Object.keys(markers).filter(k => markers[k] === i)
    const active = span && i >= span[0] && i <= span[1]
    const cell = element('div', '', labels.length ? 'pointer' : active ? 'active' : '')
    cell.append(element('small', i), element('b', value ?? '·'), element('small', labels.join('/')))
    group.append(cell)
  })
  return group
}

function stop() {
  clearInterval(timer)
  timer = null
  $('play').textContent = 'Play'
}

function paint(n) {
  step = Math.max(0, Math.min(n, frames.length - 1))
  const f = frames[step]
  $('board').replaceChildren(row(values, f.span, f.markers))
  if (f.row) $('board').append(element('small', 'OUTPUT'), row(f.row, null, { write: f.metrics.write }))
  $('metrics').replaceChildren(...Object.entries(f.metrics).map(([name, value]) => {
    const metric = element('div', name)
    metric.append(element('strong', value))
    return metric
  }))
  const last = step === frames.length - 1
  $('note').textContent = f.note + (last ? '  Result = ' + (Array.isArray(f.result) ? '[' + f.result.join(', ') + ']' : f.result) : '')
  $('counter').textContent = (step + 1) + ' / ' + frames.length
  $('timeline').value = step
  $('next').disabled = last
  $('back').disabled = !step
  $('play').disabled = frames.length < 2
  if (last) stop()
}

function load() {
  stop()
  const mode = $('mode').value
  const [trace, name, cost] = modes[mode]
  try {
    const input = parse($('values').value, mode !== 'kadane')
    const target = $('target').valueAsNumber
    if (mode === 'binary' && !Number.isInteger(target)) throw Error('Choose an integer target.')
    frames = trace(input, target)
    values = input
    $('error').textContent = ''
    $('name').textContent = name + (mode === 'binary' ? ' · find ' + target : '')
    $('cost').textContent = cost + ' time'
    $('timeline').max = frames.length - 1
    paint(0)
  } catch (e) { $('error').textContent = e.message + ' The last valid trace is still shown.' }
}

function play() {
  if (timer) return stop()
  if (frames.length < 2) return
  if (step === frames.length - 1) paint(0)
  $('play').textContent = 'Pause'
  timer = setInterval(() => paint(step + 1), Number($('speed').value))
}

function example() {
  const mode = $('mode').value
  $('targetBox').hidden = $('target').disabled = mode !== 'binary'
  $('target').value = 9
  $('values').value = modes[mode][3]
  load()
}

$('setup').onsubmit = e => { e.preventDefault(); load() }
$('mode').onchange = example
$('play').onclick = play
$('back').onclick = () => { stop(); paint(step - 1) }
$('next').onclick = () => { stop(); paint(step + 1) }
$('reset').onclick = () => { stop(); paint(0) }
$('speed').onchange = () => { if (timer) { stop(); play() } }
$('timeline').oninput = e => { stop(); paint(Number(e.target.value)) }
document.addEventListener('keydown', e => {
  if (e.target.matches('input, select, button') || e.altKey || e.ctrlKey || e.metaKey) return
  const id = { ArrowLeft: 'back', ArrowRight: 'next', ' ': 'play' }[e.key]
  if (id) { e.preventDefault(); $(id).click() }
})
example()
