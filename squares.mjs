export function squares(a) {
  let left = 0, right = a.length - 1
  const output = Array(a.length).fill(null)
  const frames = []
  for (let write = right; write >= 0; write--) {
    const l = a[left] ** 2, r = a[right] ** 2
    const winner = l > r ? left : right
    output[write] = a[winner] ** 2
    frames.push({ markers: { L: left, R: right }, span: [left, right],
      metrics: { 'left²': l, 'right²': r, write }, row: [...output],
      note: 'Compare ' + l + ' and ' + r + '. Place ' + output[write] + ' at output index ' + write +
        ' and move the ' + (l > r ? 'left' : 'right') + ' pointer inward.',
      result: [...output] })
    if (l > r) left++
    else right--
  }
  return frames
}
