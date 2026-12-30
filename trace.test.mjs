import test from 'node:test'
import assert from 'node:assert/strict'
import { parse, kadane } from './trace.mjs'
import { squares } from './squares.mjs'
import { binary } from './search.mjs'

test('validation rejects decimals, empty arrays and descending pairs', () => {
  for (const raw of ['', '4.5', '1 0', '1000']) assert.throws(() => parse(raw, true))
  assert.deepEqual(parse('-5, 0, 4'), [-5, 0, 4])
})
test('all arrays of length 1–5 over −2, 0 and 2 agree with reference solutions', () => {
  function visit(a) {
    if (a.length) {
      let best = -Infinity
      for (let i = 0; i < a.length; i++) {
        let sum = 0
        for (let j = i; j < a.length; j++) { sum += a[j]; best = Math.max(best, sum) }
      }
      assert.equal(kadane(a).at(-1).result, best)
      const sorted = [...a].sort((x, y) => x - y)
      assert.deepEqual(squares(sorted).at(-1).result, a.map(x => x * x).sort((x, y) => x - y))
      for (const t of [-3, -2, 0, 1, 2, 3]) {
        const index = binary(sorted, t).at(-1).result
        if (a.includes(t)) assert.equal(sorted[index], t)
        else assert.equal(index, -1)
      }
    }
    if (a.length < 5) for (const n of [-2, 0, 2]) visit([...a, n])
  }
  visit([])
})
test('rewinding preserves earlier output contents', () => {
  assert.deepEqual(squares([-3, 2])[0].row, [null, 9])
})
