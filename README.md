# ArrayScope

A browser playground for stepping through array algorithms. Change an input, drag the timeline backward or replay a trace at half, normal or double speed. Each step explains the decision and displays live variables.

| Algorithm | Example | Result | Algorithm time |
| --- | --- | --- | --- |
| Maximum subarray | `-2,1,-3,4,-1,2,1,-5,4` | 6 at indices 3–6 | O(n) |
| Binary search | `1,3,5,9` with target 5 | Index 2 | O(log n) |
| Sorted squares | `-4,-1,0,3` | 0, 1, 9, 16 | O(n) |

## Run

From the repository directory run `python -m http.server 8000` and open [localhost](http://localhost:8000). JavaScript modules need a web server. No build or third-party packages are required.

Use **Load trace** after editing. Inputs support up to 16 signed integers. Binary search and sorted squares require ascending order. The displayed time costs describe the underlying algorithms. Keeping every output snapshot for backwards playback takes O(n²) space for sorted squares.

## Test

Run `node --test trace.test.mjs` with Node 22+. Tests compare the traces with brute-force sums, sorted squares and membership checks for all 363 arrays of lengths 1–5 over −2, 0 and 2. They also check input validation and rewinding.
