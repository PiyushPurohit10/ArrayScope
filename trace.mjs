export function parse(text, sorted = false) {
  const tokens = text.trim().split(/[\s,]+/)
  if (tokens.length > 16 || tokens.some(t => !/^-?\d{1,3}$/.test(t)))
    throw Error('Enter 1–16 integers from −999 to 999.')
  const values = tokens.map(Number)
  if (sorted && values.some((x, i) => i > 0 && values[i - 1] > x))
    throw Error('This algorithm needs values in ascending order.')
  return values
}

export function kadane(a) {
  const frames = []
  let sum = 0, start = 0, best = -Infinity, range
  a.forEach((value, i) => {
    const restart = !i || sum < 0
    if (restart) { sum = value; start = i }
    else sum += value
    const improved = sum > best
    if (improved) { best = sum; range = [start, i] }
    frames.push({ markers: { i }, span: [start, i], metrics: { current: sum, best, indices: range.join(' … ') },
      note: (!i ? 'Start with the first value.' : restart ? 'The previous sum was negative. Start again here.' :
        'Extend the current window by adding ' + value + '.') + (improved ? ' This is the best sum so far.' : ''),
      result: best })
  })
  return frames
}
