export function binary(a, target) {
  const frames = []
  let low = 0, high = a.length - 1
  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    const value = a[mid]
    const found = value === target
    const note = found ? 'Found ' + target + ' at index ' + mid + '.' :
      value < target ? value + ' is smaller than ' + target + '. Discard indices through ' + mid + '.' :
        value + ' is larger than ' + target + '. Discard indices from ' + mid + ' onward.'
    frames.push({ markers: { low, mid, high }, span: [low, high], metrics: { low, mid, high },
      note, result: found ? mid : -1 })
    if (found) return frames
    if (value < target) low = mid + 1
    else high = mid - 1
  }
  frames.push({ markers: {}, span: null, metrics: { low, high, index: -1 },
    note: 'The bounds crossed. The target is absent.', result: -1 })
  return frames
}
